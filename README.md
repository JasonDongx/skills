# skills

张国栋（[@JasonDongx](https://github.com/JasonDongx)）的个人 Agent Skills 集合，遵循 [Agent Skills](https://agentskills.io) 开放标准，跨 Claude Code / Codex / Cursor / Kiro 等工具使用。

- **在线预览（GitHub Pages）**：<https://jasondongx.github.io/skills/>（可浏览全部 Skill 文档与生成的实战产物）

## 包含

| Skill | 一句话 | 触发 |
|---|---|---|
| [book-reading-html](book-reading-html/SKILL.md) | 把书籍（PDF / EPUB / Markdown / TXT）重组为中文离线学习 HTML：全书地图、分章深读、案例与边界、延迟测试 | 「帮我读这本书」「书籍学习版」 |
| [cr](cr/SKILL.md) | 审查本次改动：能否正常启动与运行、正常业务兼容性、安全与数据风险，重点抓新增校验误拒合法数据 | `/cr`、`/review` |
| [fix-triage](fix-triage/SKILL.md) | 对「建议修复」的问题做修 / 不修 / 待定的工程决策 | 「这个值得修吗」 |
| [frontend-design](frontend-design/SKILL.md) | 为新建或重设计的 UI 给出有辨识度的视觉方向 | 做页面 / 组件 / 视觉设计 |
| [grill-me](grill-me/SKILL.md) | 用 grilling 对计划做无情追问 | `/grill-me` |
| [grilling](grilling/SKILL.md) | 就计划、决策、想法做追问式压力测试 | 「grill 我」 |
| [paper-teaching-html](paper-teaching-html/SKILL.md) | 依据论文原文做成能替代通读的中文离线教学 HTML：图解、算例、迁移题、延迟复习 | 「把这篇 paper 做成 HTML」「中文互动精读页」 |
| [read-full](read-full/SKILL.md) | 长文 / 报告 / PDF / 网页完整精译成中文，产出单文件 HTML | 「精译」「完整翻译」 |
| [read-quick](read-quick/SKILL.md) | 先判断长文值不值得读，再给对应压缩版 | 「总结」「太长了」 |

## 产物展厅（`showcase/`）

`showcase/` 用于归档由本仓库 Skills 实际生成的离线学习网页及其配套原文，并在 GitHub Pages 预览页中统一展示：

| 产物 | 生成 Skill | 内容 |
|---|---|---|
| [ResNet｜为什么加深了，反而更难训？](showcase/papers/resnet/resnet-teaching.html) | `paper-teaching-html` | 互动论文精读页，同目录附原论文 [resnet-2015.pdf](showcase/papers/resnet/resnet-2015.pdf) |

新增产物时，将文件放到 `showcase/` 对应子目录，并在 `showcase/catalog.js` 追加一条记录即可。

## 约定

- 一个 skill 一个目录：`<name>/SKILL.md`，目录名 = frontmatter 的 `name`，kebab-case。
- `description` 写清「什么时候用」，模型靠它决定是否加载。
- 辅助文件放 skill 目录内：`references/`（长文档）、`scripts/`（脚本）、`assets/`（静态资源）。
- 根目录只放 GitHub Pages 入口 `index.html`、`showcase/` 与仓库说明，**不放 `SKILL.md`**，否则整个仓库会被当成一个 skill。
- 不放公司内部相关内容（内部系统、地址、流程）——这是公开仓库。

## 使用

把仓库放到 `~/.agents/skills`：

```bash
git clone https://github.com/JasonDongx/skills.git ~/.agents/skills
```

Codex、Cursor、Kiro CLI 原生读 `~/.agents/skills`；Claude Code 读 `~/.claude/skills`，再补一条软链：

```bash
ln -s ~/.agents/skills ~/.claude/skills
```

## 来源与许可

- `frontend-design` 来自 [anthropics/skills](https://github.com/anthropics/skills)（claude-plugins-official），保留原出处。
- 其余为本仓库原创。整体以 [MIT](LICENSE) 授权。
