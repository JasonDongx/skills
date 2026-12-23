window.SKILLS_CATALOG = {
  repo: {
    owner: 'JasonDongx',
    name: 'skills',
    branch: 'main',
    repoUrl: 'https://github.com/JasonDongx/skills',
    pagesUrl: 'https://jasondongx.github.io/skills/',
    installCmd: 'git clone https://github.com/JasonDongx/skills.git ~/.agents/skills',
    claudeLinkCmd: 'ln -s ~/.agents/skills ~/.claude/skills'
  },

  showcaseCategories: [
    { id: 'all', label: '全部产物' },
    { id: 'paper-teaching', label: '论文互动精读' },
    { id: 'book-reading', label: '书籍学习版' },
    { id: 'read-full', label: '全文精译' },
    { id: 'frontend-design', label: '界面实验' }
  ],

  // 论文按 showcase/papers/<slug>/ 归档，精读页与原文 PDF 放在同一目录。
  showcase: [
    {
      id: 'resnet-2015-teaching',
      title: 'ResNet｜为什么加深了，反而更难训？',
      meta: 'Deep Residual Learning for Image Recognition · He et al., 2015 (arXiv v1)',
      category: 'paper-teaching',
      categoryLabel: '论文互动精读',
      skill: 'paper-teaching-html',
      readingTime: '主线与练习约 25–35 分钟',
      summary:
        '从「更深的普通网络为什么连训练集也学不好」出发，先让读者猜训练曲线再揭晓原图，拆解 F(x) + x 残差映射、恒等与投影捷径、瓶颈结构与 ImageNet / CIFAR-10 对照边界。',
      highlights: [
        '先判后看：基于测试误差变化先做预测，再展开训练误差证据',
        '动手算例：滑动调节残差变化量，对比普通网与残差网拟合目标',
        '代价与边界：比较零参数恒等捷径、投影捷径与 1202 层过拟合边界',
        '离线测验：带预算约束的架构选型题与「隔几天再答」延迟复习'
      ],
      entryUrl: './showcase/papers/resnet/resnet-teaching.html',
      artifacts: [
        {
          label: '打开互动精读页',
          url: './showcase/papers/resnet/resnet-teaching.html',
          kind: 'primary'
        },
        {
          label: '原文 PDF（804 KB）',
          url: './showcase/papers/resnet/resnet-2015.pdf',
          kind: 'secondary'
        },
        {
          label: 'arXiv 1512.03385v1',
          url: 'https://arxiv.org/abs/1512.03385v1',
          kind: 'external'
        }
      ],
      tags: ['单文件离线 HTML', '内嵌原图裁切', '随附原论文 PDF']
    },
    {
      id: 'alexnet-2012-teaching',
      title: 'AlexNet｜一张图，怎样变成一千个类别的概率？',
      meta: 'ImageNet Classification with Deep Convolutional Neural Networks · Krizhevsky et al., NIPS 2012',
      category: 'paper-teaching',
      categoryLabel: '论文互动精读',
      skill: 'paper-teaching-html',
      readingTime: '主线与练习约 30–40 分钟',
      summary: '从 ReLU 训练曲线入手，追踪 224 像素裁剪如何通过双 GPU 卷积网络变成分类概率，并读懂 ImageNet 冠军成绩到底来自哪个模型与哪套评估设置。',
      highlights: [
        '先猜后揭晓：区分更快达到训练误差门槛和更低的测试误差',
        '看图算参数：弄清跨卡连接与全连接层为何占大部分权重',
        '拆开比较：单模型、多裁剪、七模型集成与监督预训练'
      ],
      entryUrl: './showcase/papers/alexnet/alexnet-teaching.html',
      artifacts: [
        { label: '打开互动精读页', url: './showcase/papers/alexnet/alexnet-teaching.html', kind: 'primary' },
        { label: '原文 PDF', url: './showcase/papers/alexnet/alexnet-2012.pdf', kind: 'secondary' }
      ],
      tags: ['单文件离线 HTML', '内嵌原图裁切', '随附原论文 PDF']
    },
    {
      id: 'transformer-2017-teaching',
      title: 'Transformer｜能并行训练，为何还要逐词生成？',
      meta: 'Attention Is All You Need · Vaswani et al., NIPS 2017 (arXiv v7)',
      category: 'paper-teaching',
      categoryLabel: '论文互动精读',
      skill: 'paper-teaching-html',
      readingTime: '主线与练习约 40–55 分钟',
      summary: '手算一行 Q/K/V 注意力和遮罩，拆解编码器、解码器与交叉注意力，再用翻译、消融和句法结果检验「更快」与「更好」的边界。',
      highlights: [
        '动手改遮罩和缩放，观察同一组点积怎样改变权重与输出',
        '区分并行训练、逐步生成、长序列的二次开销和短依赖路径',
        '并列呈现英法 BLEU 的原文差异，解读附录中的注意力图'
      ],
      entryUrl: './showcase/papers/transformer/transformer-teaching.html',
      artifacts: [
        { label: '打开互动精读页', url: './showcase/papers/transformer/transformer-teaching.html', kind: 'primary' },
        { label: '原文 PDF', url: './showcase/papers/transformer/transformer-2017.pdf', kind: 'secondary' },
        { label: 'arXiv 1706.03762v7', url: 'https://arxiv.org/abs/1706.03762v7', kind: 'external' }
      ],
      tags: ['单文件离线 HTML', '内嵌原图裁切', '随附原论文 PDF']
    }
  ],

  skillCategories: [
    { id: 'all', label: '全部 Skills' },
    { id: '阅读与学习', label: '阅读与学习' },
    { id: '工程与审查', label: '工程与审查' },
    { id: '设计与推敲', label: '设计与推敲' }
  ],

  skills: [
    {
      name: 'paper-teaching-html',
      displayName: '论文互动精读',
      version: '1.0.0',
      category: '阅读与学习',
      summary: '依据可核查的论文原文，做成能替代通读的中文离线互动教学 HTML：先判后看、图解算例、对照边界与延迟复习。',
      triggers: ['把这篇 paper 做成 HTML', '做成中文互动精读页', '想用网页学这篇论文'],
      files: ['paper-teaching-html/SKILL.md'],
      relatedShowcaseIds: ['resnet-2015-teaching', 'alexnet-2012-teaching', 'transformer-2017-teaching']
    },
    {
      name: 'book-reading-html',
      displayName: '书籍学习版',
      version: '1.0.0',
      category: '阅读与学习',
      summary: '把 PDF、EPUB、Markdown 或 TXT 书籍重组为中文离线学习 HTML：全书论证地图、分章深读、边界案例与延迟测试。',
      triggers: ['帮我读这本书', '做个替代原文的书籍学习版', '把这本书做成中文互动阅读 HTML'],
      files: ['book-reading-html/SKILL.md']
    },
    {
      name: 'read-full',
      displayName: '全文精译',
      category: '阅读与学习',
      summary: '把长篇文章、报告、PDF 或网页完整精译成中文（约原文 50–80% 篇幅），保留每个观点、数字与限定语，产出单文件 HTML。',
      triggers: ['精读 / 精译这篇文章', '不要放过核心信息', '做成方便存档打印的网页'],
      files: [
        'read-full/SKILL.md',
        'read-full/assets/anthropic-article.html',
        'read-full/scripts/check-html.mjs'
      ]
    },
    {
      name: 'read-quick',
      displayName: '快读凝练',
      category: '阅读与学习',
      summary: '先判断长文值不值得读，再按信息密度压到 75% / 50% / 25% 三档之一，在对话内按论证顺序快速交付。',
      triggers: ['总结 / 凝练 / 提炼这篇', '太长了没时间读', '值不值得读'],
      files: ['read-quick/SKILL.md']
    },
    {
      name: 'cr',
      displayName: '代码审查',
      category: '工程与审查',
      summary: '审查本次改动能否正常启动与运行、正常业务是否被破坏以及安全数据风险，重点抓新增校验或限制误拒合法数据。',
      triggers: ['/cr', '/review', '帮我 review', '检查一下改动'],
      files: [
        'cr/SKILL.md',
        'cr/references/antd-rc-form.md',
        'cr/references/jsx-prop-typo.md'
      ]
    },
    {
      name: 'fix-triage',
      displayName: '修复决策',
      category: '工程与审查',
      summary: '对代码审查中「建议修复」的潜在问题做修不修的工程决策：查实触发路径与命中概率，权衡后果与维护成本。',
      triggers: ['这个值得修吗', '边缘情况要不要处理', '修复成本划不划算'],
      files: ['fix-triage/SKILL.md']
    },
    {
      name: 'frontend-design',
      displayName: 'Frontend Design',
      category: '设计与推敲',
      source: 'anthropics/skills',
      summary: '为新建或重设计的网页与组件制定有辨识度的视觉方向、排版层级与配色系统，避开千篇一律的模板默认风。',
      triggers: ['设计页面 / 组件', '重做现有界面视觉'],
      files: ['frontend-design/SKILL.md', 'frontend-design/LICENSE.txt']
    },
    {
      name: 'grill-me',
      displayName: 'Grill Me',
      category: '设计与推敲',
      summary: '通过命令入口调用 grilling，对当前计划、方案或架构设计做一轮不留情面的追问。',
      triggers: ['/grill-me'],
      files: ['grill-me/SKILL.md', 'grill-me/agents/openai.yaml']
    },
    {
      name: 'grilling',
      displayName: '压力测试追问',
      category: '设计与推敲',
      summary: '按决策树分轮次追问计划或想法的边界、前提与盲区，每轮附带推荐答案直到达成共识。',
      triggers: ['grill 我', '对我的方案做压力测试'],
      files: ['grilling/SKILL.md', 'grilling/agents/openai.yaml']
    }
  ]
};
