#!/usr/bin/env node
// 用法: node check-html.mjs <file.html>
// 检查标签嵌套与闭合、占位符残留、外部资源引用，并统计结构数量。
import fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('用法: node check-html.mjs <file.html>'); process.exit(2); }
const raw = fs.readFileSync(file, 'utf8');

// 校验标签前先剥掉注释、script/style 正文和 svg 子树，避免其中的 "<" 干扰
const stripped = raw
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '');

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const stack = [], errors = [];
const re = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g;
let m, cursor = 0, line = 1;
while ((m = re.exec(stripped))) {
  line += (stripped.slice(cursor, m.index).match(/\n/g) || []).length;
  cursor = m.index;
  const [, slash, name, selfClose] = m;
  const tag = name.toLowerCase();
  if (VOID.has(tag) || selfClose || tag === '!doctype') continue;
  if (!slash) { stack.push({ tag, line }); continue; }
  const top = stack.pop();
  if (!top || top.tag !== tag) {
    errors.push(`行 ${line}: </${tag}> 与栈顶 ${top ? `<${top.tag}>（行 ${top.line}）` : '（空栈）'} 不匹配`);
  }
}
stack.forEach(s => errors.push(`<${s.tag}> 未闭合（行 ${s.line}）`));

const leftovers = [];
for (const p of ['<!--NEXT-->', '{{', 'TODO', '待补']) {
  const n = raw.split(p).length - 1;
  if (n) leftovers.push(`${p} × ${n}`);
}
// 外部资源只认浏览器打开页面时真会发请求的写法：src / srcset / poster、<object data>、
// <link> 与 SVG <image>/<use> 的 href、<style> 与 style 属性里的 @import 和 url()。
// <a href> 是导航不是请求；正文里转义过的代码示例（&lt;link …&gt;）不是标签；data: 与 #片段 属于内联。
const isInline = (u) => /^(?:data:|#)/i.test(u.trim());
const HREF_FETCH = new Set(['link', 'image', 'use', 'feimage']);
const external = [];
const markup = raw.replace(/<!--[\s\S]*?-->/g, '');
const cssChunks = [...markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(x => x[1]);
const tagsOnly = markup
  .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, '<script$1>')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
for (const [, name, attrs] of tagsOnly.matchAll(/<([a-zA-Z][\w-]*)((?:\s[^>]*)?)>/g)) {
  const tag = name.toLowerCase();
  for (const a of attrs.matchAll(/\s((?:xlink:)?[\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
    const attr = a[1].toLowerCase();
    const val = a[2] ?? a[3] ?? a[4];
    if (attr === 'style') { cssChunks.push(val); continue; }
    const fetches = attr === 'src' || attr === 'srcset' || attr === 'poster'
      || (attr === 'data' && tag === 'object')
      || ((attr === 'href' || attr === 'xlink:href') && HREF_FETCH.has(tag));
    if (!fetches) continue;
    // srcset 的 URL 是一段连续非空白（data: URI 自带逗号，不能按逗号拆）
    const urls = attr === 'srcset'
      ? [...val.matchAll(/[\s,]*([^\s,]\S*)(?:\s+[^,]*)?/g)].map(x => x[1].replace(/,+$/, ''))
      : [val];
    for (const u of urls) if (u && !isInline(u)) external.push(`<${tag} ${attr}="${u}">`);
  }
}
for (const css of cssChunks) {
  for (const [, u] of css.matchAll(/@import\s+['"]([^'"]+)['"]/g)) if (!isInline(u)) external.push(`@import "${u}"`);
  for (const [, , u] of css.matchAll(/url\(\s*(['"]?)([^'")]+?)\1\s*\)/g)) if (!isInline(u)) external.push(`url(${u})`);
}
const count = (re2) => (raw.match(re2) || []).length;
const stats = {
  '章节': count(/class="(?:sec|sec-head)(?:"| )/g),
  '条目': count(/<article class="(?:item|case)/g),
  '表格': count(/<table\b/g),
  '折叠': count(/<details\b/g),
  '目录链接': count(/<a href="#/g),
  '行数': raw.split('\n').length,
  '字符': raw.length,
};

const bad = errors.length || leftovers.length || external.length;
console.log(`检查 ${file}`);
console.log('标签结构 : ' + (errors.length ? `${errors.length} 处问题\n  ` + errors.slice(0, 15).join('\n  ') : '通过'));
console.log('占位符残留: ' + (leftovers.length ? leftovers.join(', ') : '无'));
console.log('外部资源 : ' + (external.length ? external.join(', ') : '无（自包含）'));
console.log('结构统计 : ' + Object.entries(stats).map(([k, v]) => `${k}=${v}`).join('  '));
if (bad) { console.log('\n未通过——修完再交付。'); process.exit(1); }
console.log('\n全部通过。');
