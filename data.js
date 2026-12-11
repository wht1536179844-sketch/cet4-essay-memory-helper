window.ESSAY_DATA = {
  encouragements: [
    "背不下来真的不是你的错，把大块文字拆成小积木，每次只拿稳 1 句就好。",
    "考场不需要你背得一字不差，先用「意群拼图」混个眼熟，肌肉记忆会慢慢跟上。",
    "错词不是失败，是在帮你提前排雷——现在多错一次，考场就少丢一分。",
    "每天只啃 2–5 句，剩下的交给重复和声音，不需要硬扛。",
    "就算今天只记住 1 个长词或 1 句话，你也在比昨天更稳地靠近及格线。"
  ],

  days: [
    {
      id: "day1",
      dayNum: 1,
      title: "Day 1｜今天只背这 4 句（开头 + 亮态度）",
      duration: "今日任务：4 句 · 约 25 分钟",
      reviewTip: "背诵方法：先按蓝框里的竖线节奏拍念熟 3 遍，再用黄框里的音节/谐音法把难词拼写记住。",
      sentenceIds: [1, 2, 3, 4],
      checklist: [
        "① 按竖线分拍读 3 遍",
        "② 易错词各默写 3 遍",
        "③ 盖住英文按中文默写 1 遍"
      ]
    },
    {
      id: "day2",
      dayNum: 2,
      title: "Day 2｜今天只背这 5 句（写好处 + 写坏处）",
      duration: "今日任务：5 句 · 约 35 分钟",
      reviewTip: "先花 3 分钟复习：快速回顾 Day 1 的第 1–4 句，确认不卡壳再开始今天的新句子。",
      sentenceIds: [5, 6, 7, 8, 9],
      checklist: [
        "① 按竖线分拍读 3 遍",
        "② 易错词各默写 3 遍",
        "③ 第 1–9 句连贯顺背 1 遍"
      ]
    },
    {
      id: "day3",
      dayNum: 3,
      title: "Day 3｜今天只背这 3 句（提措施建议）",
      duration: "今日任务：3 句 · 约 35 分钟",
      reviewTip: "先花 5 分钟复习：把 Day 1–2 的第 1–9 句连起来顺一遍，重点检查第 6 句和第 9 句的拼写。",
      sentenceIds: [10, 11, 12],
      checklist: [
        "① 按竖线分拍读 3 遍",
        "② 重点长词（proactive/authorities/necessary/leveraging）各默 5 遍",
        "③ 盖住英文按中文默写第 10–12 句 1 遍"
      ]
    },
    {
      id: "day4",
      dayNum: 4,
      title: "Day 4｜今天只背这 2 句（万能结尾 + 辩证金句）",
      duration: "今日任务：2 句 + 全文串联 · 约 30 分钟",
      reviewTip: "先花 5 分钟复习：快速口头过一遍 Day 1–3 的第 1–12 句，今天背完最后 2 句就全部通关！",
      sentenceIds: [13, 14],
      checklist: [
        "① 按竖线分拍读 3 遍",
        "② 易错词各默 3 遍",
        "③ 第 1–14 句从头到尾大声通背 3 遍"
      ]
    },
    {
      id: "day5",
      dayNum: 5,
      title: "Day 5｜总验收：10 分钟盲默 + 完整范文对照",
      duration: "今日任务：0 句新背 · 约 30 分钟",
      reviewTip: "今天不背新句子！用 10 分钟中文逻辑链盲默 + 蓝字套题工坊，把背下来的模板真正变成考场得分。",
      sentenceIds: [],
      checklist: [
        "① 白纸盲默 14 句并红笔纠错拼写",
        "② 另找 1 道真题（如 AI 辅助学习 / 校园外卖）练 1 遍蓝字填空"
      ]
    }
  ],

  phraseOptions: [
    { id: "p1", en: "learn knowledge", zh: "学习知识" },
    { id: "p2", en: "solve problems", zh: "解决问题" },
    { id: "p3", en: "face the future", zh: "面对未来" },
    { id: "p4", en: "help others", zh: "帮助他人" },
    { id: "p5", en: "handle interpersonal relationships", zh: "处理人际关系" },
    { id: "p6", en: "understand Chinese and Western culture", zh: "理解中西方文化" }
  ],

  sentences: [
    {
      id: 1,
      day: 1,
      paragraph: 1,
      tag: "开头段 · 引出主题",
      note: "句首 With 务必大写",
      english: "With the rapid development of society, [主题名词 / whether从句] has become increasingly important for people.",
      practiceSentence: "With the rapid development of society, this issue has become increasingly important for people.",
      chinese: "随着社会的快速发展，[某事 / 是否……] 对人们而言已变得日益重要。",
      chunks: [
        { en: "With the rapid development of society,", zh: "随着社会快速发展" },
        { en: "this issue", zh: "[主题]" },
        { en: "has become increasingly important", zh: "变得越来越重要" },
        { en: "for people.", zh: "对人们而言" }
      ],
      words: [
        { word: "development", syllables: "de-vel-op-ment", tip: "develop+ment" },
        { word: "society", syllables: "so-ci-e-ty", tip: "中间是 ie" },
        { word: "increasingly", syllables: "in-creas-ing-ly", tip: "in + creas(e)去e + ing + ly" }
      ]
    },
    {
      id: 2,
      day: 1,
      paragraph: 1,
      tag: "开头段 · 引出利弊思考",
      note: "通用写法直接用 of it；如果前文是具体做法，可用 this practice",
      english: "It's quite natural for us to ponder the pros and cons of [it / this practice].",
      practiceSentence: "It's quite natural for us to ponder the pros and cons of this practice.",
      chinese: "我们自然而然地会思考其利弊。",
      chunks: [
        { en: "It's quite natural for us to", zh: "对我们来说很自然去" },
        { en: "ponder", zh: "仔细思考" },
        { en: "the pros and cons of this practice.", zh: "它的利与弊" }
      ],
      words: [
        { word: "ponder", syllables: "pon-der", tip: "谐音“盘算的”，p-o-n-d-e-r" },
        { word: "pros and cons", syllables: "pros and cons", tip: "pro=Pro版正向“利”，con=坑/反面“弊”，都加 s" },
        { word: "practice", syllables: "prac-tice", tip: "此处意为“做法”" }
      ]
    },
    {
      id: 3,
      day: 1,
      paragraph: 1,
      tag: "开头段末尾 · 过渡到正文",
      note: "",
      english: "The following reasons can account for my perspective on this matter.",
      practiceSentence: "The following reasons can account for my perspective on this matter.",
      chinese: "以下的理由能够解释我对这件事的观点。",
      chunks: [
        { en: "The following reasons", zh: "以下理由" },
        { en: "can account for", zh: "能够解释" },
        { en: "my perspective", zh: "我的观点" },
        { en: "on this matter.", zh: "关于这件事" }
      ],
      words: [
        { word: "account", syllables: "ac-count", tip: "ac + count数数 → 解释说明" },
        { word: "perspective", syllables: "per-spec-tive", tip: "per穿过 + spect看 + ive → 观点/视角" }
      ]
    },
    {
      id: 4,
      day: 1,
      paragraph: 2,
      tag: "第 2 段开头 · 亮明态度",
      note: "零微调万能句；只遇到污染、成瘾、浪费等纯坏事时才换 harmful",
      english: "First of all, there is no doubt that [it / this practice] is beneficial.",
      practiceSentence: "First of all, there is no doubt that this practice is beneficial.",
      chinese: "首先，毫无疑问，这件事 / 这种做法是有益的。",
      chunks: [
        { en: "First of all,", zh: "首先" },
        { en: "there is no doubt that", zh: "毫无疑问" },
        { en: "this practice is beneficial.", zh: "这件事/这种做法是有益的" }
      ],
      words: [
        { word: "doubt", syllables: "doubt", tip: "注意 b 不发音：d-o-u-b-t" },
        { word: "practice", syllables: "prac-tice", tip: "此处指“做法”" },
        { word: "beneficial", syllables: "ben-e-fi-cial", tip: "bene好 + fi + cial" },
        { word: "harmful", syllables: "harm-ful", tip: "纯坏事时替换" }
      ]
    },
    {
      id: 5,
      day: 2,
      paragraph: 2,
      tag: "正方过渡 · 大数据共识",
      note: "",
      english: "Based on big data, most people think it has many advantages/disadvantages.",
      practiceSentence: "Based on big data, most people think it has many advantages.",
      chinese: "基于大数据，大多数人都觉得这件事存在诸多好处 / 弊端。",
      chunks: [
        { en: "Based on big data,", zh: "基于大数据" },
        { en: "most people think", zh: "多数人认为" },
        { en: "it has many advantages.", zh: "它有很多好处/弊端" }
      ],
      words: [
        { word: "advantages", syllables: "ad-van-ta-ges", tip: "many 后别漏复数 s" },
        { word: "disadvantages", syllables: "dis-ad-van-ta-ges", tip: "前缀 dis- 表否定" }
      ]
    },
    {
      id: 6,
      day: 2,
      paragraph: 2,
      tag: "正面论据 · 进阶万能句",
      note: "长句拆成 4 拍背最轻松",
      english: "For example, it will help people enjoy a more convenient life and build a more harmonious society, making our life better and more meaningful.",
      practiceSentence: "For example, it will help people enjoy a more convenient life and build a more harmonious society, making our life better and more meaningful.",
      chinese: "例如，它能帮助人们享受更便利的生活、构建更和谐的社会，让我们的生活更美好、更有意义。",
      chunks: [
        { en: "For example,", zh: "例如" },
        { en: "it will help people enjoy a more convenient life", zh: "帮人享受更便利生活" },
        { en: "and build a more harmonious society,", zh: "并建更和谐社会" },
        { en: "making our life better and more meaningful.", zh: "让生活更美好有意义" }
      ],
      words: [
        { word: "convenient", syllables: "con-ve-ni-ent", tip: "con + veni来 + ent，中间是 ie" },
        { word: "harmonious", syllables: "har-mo-ni-ous", tip: "harmony 改 y 为 i + ous" },
        { word: "meaningful", syllables: "mean-ing-ful", tip: "meaning + ful" }
      ]
    },
    {
      id: 7,
      day: 2,
      paragraph: 2,
      tag: "反方转折 · 引出对立面",
      note: "",
      english: "On the other hand, some people hold the opposite view.",
      practiceSentence: "On the other hand, some people hold the opposite view.",
      chinese: "另一方面，有些人持相反观点。",
      chunks: [
        { en: "On the other hand,", zh: "另一方面" },
        { en: "some people", zh: "有些人" },
        { en: "hold the opposite view.", zh: "持相反观点" }
      ],
      words: [
        { word: "opposite", syllables: "op-po-site", tip: "op + po + site位置 → 相反的，注意双写 p" }
      ]
    },
    {
      id: 8,
      day: 2,
      paragraph: 2,
      tag: "反方观点 · 长远负面影响",
      note: "",
      english: "They insist that this [XX] will have negative impacts in the long run.",
      practiceSentence: "They insist that this practice will have negative impacts in the long run.",
      chinese: "他们坚称，从长远来看，[XX] 会产生负面影响。",
      chunks: [
        { en: "They insist that", zh: "他们坚称" },
        { en: "this practice will have negative impacts", zh: "这会有负面影响" },
        { en: "in the long run.", zh: "从长远来看" }
      ],
      words: [
        { word: "insist", syllables: "in-sist", tip: "in + sist站立 → 坚持/坚称" },
        { word: "negative", syllables: "neg-a-tive", tip: "neg否定 + a + tive" },
        { word: "impacts", syllables: "im-pacts", tip: "复数加 s" }
      ]
    },
    {
      id: 9,
      day: 2,
      paragraph: 2,
      tag: "反面论据 · 进阶万能句",
      note: "",
      english: "For example, [XX] will cause some problems in our daily life and even bring pressure to the society.",
      practiceSentence: "For example, this practice will cause some problems in our daily life and even bring pressure to the society.",
      chinese: "例如，[XX] 会导致我们日常生活中出现一些问题，甚至给社会带来压力。",
      chunks: [
        { en: "For example, this practice will cause some problems", zh: "例如会造成一些问题" },
        { en: "in our daily life", zh: "在日常生活中" },
        { en: "and even bring pressure to the society.", zh: "甚至给社会带来压力" }
      ],
      words: [
        { word: "cause", syllables: "cause", tip: "c-a-u-s-e，导致" },
        { word: "pressure", syllables: "pres-sure", tip: "press按压 + ure，注意双写 s" }
      ]
    },
    {
      id: 10,
      day: 3,
      paragraph: 3,
      tag: "第 3 段开头 · 措施总起",
      note: "",
      english: "In addition, we should take proactive and effective measures in response to this issue.",
      practiceSentence: "In addition, we should take proactive and effective measures in response to this issue.",
      chinese: "此外，我们应针对这件事采取积极有效的措施。",
      chunks: [
        { en: "In addition,", zh: "此外" },
        { en: "we should take proactive and effective measures", zh: "我们应采取积极有效措施" },
        { en: "in response to this issue.", zh: "以应对这一问题" }
      ],
      words: [
        { word: "proactive", syllables: "pro-ac-tive", tip: "pro向前 + active积极的，忘词可换 positive" },
        { word: "effective", syllables: "ef-fec-tive", tip: "effect + ive，双写 f" },
        { word: "measures", syllables: "mea-sures", tip: "mea + sure + s" },
        { word: "response", syllables: "re-sponse", tip: "re + sponse" }
      ]
    },
    {
      id: 11,
      day: 3,
      paragraph: 3,
      tag: "措施一 · 相关部门/学校管理",
      note: "校园题可用 the school authorities",
      english: "On one hand, the relevant authorities should enhance their management practices and provide better support—for example, by establishing clear rules and offering necessary guidance.",
      practiceSentence: "On one hand, the relevant authorities should enhance their management practices and provide better support—for example, by establishing clear rules and offering necessary guidance.",
      chinese: "一方面，相关部门应完善管理、提供更好的支持——例如制定清晰的规则、提供必要的指导。",
      chunks: [
        { en: "On one hand, the relevant authorities", zh: "一方面相关部门" },
        { en: "should enhance their management practices and provide better support", zh: "应加强管理并提供更好支持" },
        { en: "—for example, by establishing clear rules", zh: "如制定清晰规则" },
        { en: "and offering necessary guidance.", zh: "并提供必要指导" }
      ],
      words: [
        { word: "relevant", syllables: "rel-e-vant", tip: "相关的" },
        { word: "authorities", syllables: "au-thor-i-ties", tip: "author权威 + ities → 部门" },
        { word: "enhance", syllables: "en-hance", tip: "en + hance → 加强" },
        { word: "necessary", syllables: "nec-es-sary", tip: "1 个 c、2 个 s：“一件衬衫两个袖子”" },
        { word: "guidance", syllables: "gui-dance", tip: "guide 去 e + ance" }
      ]
    },
    {
      id: 12,
      day: 3,
      paragraph: 3,
      tag: "措施二 · 号召大众共同参与",
      note: "",
      english: "On the other hand, we can also encourage more people to participate, thereby fully leveraging the positive role of [XX].",
      practiceSentence: "On the other hand, we can also encourage more people to participate, thereby fully leveraging the positive role of it.",
      chinese: "另一方面，我们还可以号召更多人共同参与，从而充分发挥 [XX] 的积极作用。",
      chunks: [
        { en: "On the other hand,", zh: "另一方面" },
        { en: "we can also encourage more people to participate,", zh: "我们也能号召更多人参与" },
        { en: "thereby fully leveraging", zh: "从而充分发挥" },
        { en: "the positive role of it.", zh: "它的积极作用" }
      ],
      words: [
        { word: "encourage", syllables: "en-cour-age", tip: "en + courage勇气 → 鼓励" },
        { word: "participate", syllables: "par-ti-ci-pate", tip: "part + i + ci + pate → 参与" },
        { word: "thereby", syllables: "there-by", tip: "there + by → 从而" },
        { word: "leveraging", syllables: "lev-er-ag-ing", tip: "lever杠杆 + ag(e)去e + ing → 充分发挥" }
      ]
    },
    {
      id: 13,
      day: 4,
      paragraph: 4,
      tag: "第 4 段开头 · 万能比喻结尾",
      note: "所有四级作文通用，下方 6 选 2 短语挑 2 个最顺手的",
      english: "Last but not least, this [XXX] is just like a window opening a new world for us, through which we can better [短语A] and [短语B].",
      practiceSentence: "Last but not least, this practice is just like a window opening a new world for us, through which we can better solve problems and face the future.",
      chinese: "最后但并非最不重要，[XXX] 就像一扇窗，为我们打开一个新世界，通过它我们可以更好地 [A] 和 [B]。",
      chunks: [
        { en: "Last but not least,", zh: "最后但并非最不重要" },
        { en: "this practice is just like a window", zh: "它就像一扇窗" },
        { en: "opening a new world for us,", zh: "为我们打开新世界" },
        { en: "through which we can better solve problems and face the future.", zh: "通过它我们能更好……" }
      ],
      words: [
        { word: "through", syllables: "through", tip: "比 though 多一个 r" },
        { word: "knowledge", syllables: "know-ledge", tip: "know + ledge" },
        { word: "interpersonal", syllables: "in-ter-per-son-al", tip: "inter相互 + person人 + al" },
        { word: "relationships", syllables: "re-la-tion-ships", tip: "relation + ship + s" }
      ]
    },
    {
      id: 14,
      day: 4,
      paragraph: 4,
      tag: "最后收尾 · 辩证凑字数金句",
      note: "背完这句就全篇通关！",
      english: "Of course, everything has two sides, so we should treat this issue in a rational and dialectical way.",
      practiceSentence: "Of course, everything has two sides, so we should treat this issue in a rational and dialectical way.",
      chinese: "当然，凡事都有两面性，因此我们应当以理性且辩证的态度来处理这一问题。",
      chunks: [
        { en: "Of course, everything has two sides,", zh: "当然凡事有两面性" },
        { en: "so we should treat this issue", zh: "所以我们应对待此问题" },
        { en: "in a rational and dialectical way.", zh: "以理性且辩证的方式" }
      ],
      words: [
        { word: "rational", syllables: "ra-tion-al", tip: "ration理性 + al" },
        { word: "dialectical", syllables: "di-a-lec-ti-cal", tip: "di双 + a + lect说 + ical → 正反两面说 = 辩证的" }
      ]
    }
  ],

  day5Chain: [
    {
      paragraph: 1,
      title: "第 1 段（开头引出 + 亮出写作目的）",
      items: [
        { id: 1, zh: "随着社会快速发展，某事变得越来越重要" },
        { id: 2, zh: "我们自然会思考它的利弊" },
        { id: 3, zh: "以下理由能解释我的观点" }
      ]
    },
    {
      paragraph: 2,
      title: "第 2 段（正方好处 + 反方坏处）",
      items: [
        { id: 4, zh: "首先，毫无疑问我认为这件事有益" },
        { id: 5, zh: "基于大数据，多数人觉得好处多" },
        { id: 6, zh: "比如帮助享受更便利生活、构建更和谐社会，让生活更美好有意义" },
        { id: 7, zh: "另一方面，有人持相反观点" },
        { id: 8, zh: "坚称长远会有负面影响" },
        { id: 9, zh: "比如造成日常问题、给社会带来压力" }
      ]
    },
    {
      paragraph: 3,
      title: "第 3 段（双边措施建议）",
      items: [
        { id: 10, zh: "此外，应采取积极有效的措施应对" },
        { id: 11, zh: "一方面相关部门加强管理、提供支持，比如定规则、给指导" },
        { id: 12, zh: "另一方面号召更多人参与，充分发挥它的积极作用" }
      ]
    },
    {
      paragraph: 4,
      title: "第 4 段（比喻结尾 + 辩证收尾）",
      items: [
        { id: 13, zh: "最后，它就像一扇通往新世界的窗，通过它能更好 [短语A] 和 [短语B]" },
        { id: 14, zh: "当然凡事有两面性，应理性辩证对待" }
      ]
    }
  ],

  sampleEssays: [
    {
      id: "library",
      title: "真题 1（PDF原版）：大学图书馆是否应对公众开放",
      prompt: "Should the university library be open to the public?",
      paragraphs: [
        [
          { t: "With the rapid development of society, " },
          { t: "whether university libraries should be open to the public", blank: true },
          { t: " has become increasingly important for people. It's quite natural for us to ponder the pros and cons of " },
          { t: "this practice", blank: true },
          { t: ". The following reasons can account for my perspective on this matter." }
        ],
        [
          { t: "First of all, there is no doubt that " },
          { t: "this practice", blank: true },
          { t: " is beneficial. Based on big data, most people think it has many advantages. For example, " },
          { t: "it helps the public conveniently use reading resources and helps build a more harmonious society, making our life better and more meaningful", blank: true },
          { t: ". On the other hand, some people hold the opposite view. They insist that " },
          { t: "this practice", blank: true },
          { t: " will have negative impacts in the long run. For example, " },
          { t: "it may cause management problems and even bring pressure to library resources", blank: true },
          { t: "." }
        ],
        [
          { t: "In addition, we should take proactive and effective measures in response to this issue. On one hand, the relevant authorities should enhance management and provide better support—for example, by establishing clear rules and offering necessary guidance. On the other hand, we can encourage more people to " },
          { t: "abide by regulations", blank: true },
          { t: ", thereby fully leveraging the positive role of " },
          { t: "university libraries", blank: true },
          { t: "." }
        ],
        [
          { t: "Last but not least, " },
          { t: "the university library", blank: true },
          { t: " is just like a window onto a new world for us, through which we can better " },
          { t: "solve problems and face the future", blank: true },
          { t: ". Of course, everything has two sides, so we should treat this issue in a rational and dialectical way." }
        ]
      ]
    },
    {
      id: "ai",
      title: "真题 2：AI 辅助学习（如 ChatGPT / AI 工具）",
      prompt: "Should college students use AI tools to assist their study?",
      paragraphs: [
        [
          { t: "With the rapid development of society, " },
          { t: "using AI tools to assist learning", blank: true },
          { t: " has become increasingly important for people. It's quite natural for us to ponder the pros and cons of " },
          { t: "this practice", blank: true },
          { t: ". The following reasons can account for my perspective on this matter." }
        ],
        [
          { t: "First of all, there is no doubt that " },
          { t: "this practice", blank: true },
          { t: " is beneficial. Based on big data, most people think it has many advantages. For example, " },
          { t: "it will help students learn more efficiently and enjoy a more convenient study experience", blank: true },
          { t: ", making our life better and more meaningful. On the other hand, some people hold the opposite view. They insist that " },
          { t: "excessive reliance on AI", blank: true },
          { t: " will have negative impacts in the long run. For example, " },
          { t: "it may weaken independent thinking and even bring pressure to academic integrity", blank: true },
          { t: "." }
        ],
        [
          { t: "In addition, we should take proactive and effective measures in response to this issue. On one hand, " },
          { t: "the school authorities", blank: true },
          { t: " should enhance their management practices and provide better support—for example, by establishing clear rules and offering necessary guidance. On the other hand, we can also encourage more people to " },
          { t: "use AI wisely", blank: true },
          { t: ", thereby fully leveraging the positive role of " },
          { t: "AI technology", blank: true },
          { t: "." }
        ],
        [
          { t: "Last but not least, " },
          { t: "this technology", blank: true },
          { t: " is just like a window opening a new world for us, through which we can better " },
          { t: "learn knowledge and solve problems", blank: true },
          { t: ". Of course, everything has two sides, so we should treat this issue in a rational and dialectical way." }
        ]
      ]
    },
    {
      id: "takeout",
      title: "真题 3：校园外卖（外卖进校园）",
      prompt: "Should food delivery be allowed on campus?",
      paragraphs: [
        [
          { t: "With the rapid development of society, " },
          { t: "ordering food delivery on campus", blank: true },
          { t: " has become increasingly important for people. It's quite natural for us to ponder the pros and cons of " },
          { t: "this practice", blank: true },
          { t: ". The following reasons can account for my perspective on this matter." }
        ],
        [
          { t: "First of all, there is no doubt that " },
          { t: "this practice", blank: true },
          { t: " is beneficial. Based on big data, most people think it has many advantages. For example, " },
          { t: "it will help students save time and enjoy a more convenient life", blank: true },
          { t: ", making our life better and more meaningful. On the other hand, some people hold the opposite view. They insist that " },
          { t: "this trend", blank: true },
          { t: " will have negative impacts in the long run. For example, " },
          { t: "it will cause plastic waste problems in our daily life and even bring pressure to campus traffic", blank: true },
          { t: "." }
        ],
        [
          { t: "In addition, we should take proactive and effective measures in response to this issue. On one hand, " },
          { t: "the school authorities", blank: true },
          { t: " should enhance their management practices and provide better support—for example, by establishing clear rules and offering necessary guidance. On the other hand, we can also encourage more people to " },
          { t: "reduce disposable packaging", blank: true },
          { t: ", thereby fully leveraging the positive role of " },
          { t: "food delivery services", blank: true },
          { t: "." }
        ],
        [
          { t: "Last but not least, " },
          { t: "this convenient service", blank: true },
          { t: " is just like a window opening a new world for us, through which we can better " },
          { t: "help others and face the future", blank: true },
          { t: ". Of course, everything has two sides, so we should treat this issue in a rational and dialectical way." }
        ]
      ]
    }
  ]
};

// ================= 双模式模板与考前套题实战数据 =================
(function () {
  const std = window.ESSAY_DATA;

  const simpleDays = [
    {
      id: "day1",
      dayNum: 1,
      title: "Day 1｜只需背这 2 句（开头 + 引出利弊）",
      duration: "今日任务：2 句 · 约 8 分钟（全都是初高中熟词）",
      reviewTip: "考前保命版砍掉了一切生僻词！先把这 2 句念顺，默写 2 遍就过，别多停留。",
      sentenceIds: [1, 2],
      checklist: [
        "① 按竖线节奏大声读 3 遍",
        "② 盖住英文按中文默写 1 遍"
      ]
    },
    {
      id: "day2",
      dayNum: 2,
      title: "Day 2｜只需背这 4 句（写好处 + 写坏处）",
      duration: "今日任务：4 句 · 约 15 分钟",
      reviewTip: "两段对称结构：On the one hand (好处+例子) / On the other hand (坏处+例子)，记住对称就不容易忘词。",
      sentenceIds: [3, 4, 5, 6],
      checklist: [
        "① 按竖线节奏大声读 3 遍",
        "② 第 1–6 句连起来顺背 1 遍"
      ]
    },
    {
      id: "day3",
      dayNum: 3,
      title: "Day 3｜只需背这 2 句（提措施建议）",
      duration: "今日任务：2 句 · 约 10 分钟",
      reviewTip: "把原版 40 多词的超长句压成了 2 句人话：先表态采取措施，再写「官方定规则 + 我们明智使用」。",
      sentenceIds: [7, 8],
      checklist: [
        "① 记牢 government / measures 拼写",
        "② 第 1–8 句连贯顺背 1 遍"
      ]
    },
    {
      id: "day4",
      dayNum: 4,
      title: "Day 4｜只需背这 1 句（万能结尾收官）",
      duration: "今日任务：1 句 + 全篇串联 · 约 10 分钟",
      reviewTip: "最后 1 句收尾，直接复用第 2 句背过的 advantages 和 disadvantages，扬长避短好背又加分。背完直接点上方「🔥 全篇速背」刷一遍！",
      sentenceIds: [9],
      checklist: [
        "① 第 1–9 句从头到尾盲背 2 遍",
        "② 去「🎯 套题实战」练 2 道真题"
      ]
    }
  ];

  const simpleSentences = [
    {
      id: 1,
      day: 1,
      paragraph: 1,
      tag: "开头第1句 · 引出主题",
      note: "句首 With 务必大写；increasingly = in + creas(e)去e + ing + ly",
      english: "With the rapid development of society, the issue of [主题] has become increasingly important.",
      practiceSentence: "With the rapid development of society, the issue of AI tools has become increasingly important.",
      chinese: "随着社会的快速发展，关于 [主题] 的问题变得越来越重要。",
      chunks: [
        { en: "With the rapid development of society,", zh: "随着社会快速发展" },
        { en: "the issue of AI tools", zh: "关于[抄题目]的问题" },
        { en: "has become increasingly important.", zh: "变得越来越重要" }
      ],
      words: [
        { word: "rapid", syllables: "ra-pid", tip: "快速的" },
        { word: "development", syllables: "de-vel-op-ment", tip: "develop + ment" },
        { word: "society", syllables: "so-ci-e-ty", tip: "中间是 ie" },
        { word: "increasingly", syllables: "in-creas-ing-ly", tip: "in + creas(e)去e + ing + ly" },
        { word: "important", syllables: "im-por-tant", tip: "重要" }
      ]
    },
    {
      id: 2,
      day: 1,
      paragraph: 1,
      tag: "开头第2句 · 引出利弊",
      note: "用 think about 替代 ponder，advantages and disadvantages 替代 pros and cons",
      english: "It is natural for us to think about its advantages and disadvantages.",
      practiceSentence: "It is natural for us to think about its advantages and disadvantages.",
      chinese: "我们很自然地会思考它的利与弊。",
      chunks: [
        { en: "It is natural for us to", zh: "对我们来说很自然去" },
        { en: "think about", zh: "思考" },
        { en: "its advantages and disadvantages.", zh: "它的优点和缺点" }
      ],
      words: [
        { word: "natural", syllables: "nat-u-ral", tip: "nature 去 e + al" },
        { word: "advantages", syllables: "ad-van-ta-ges", tip: "别漏复数 s" },
        { word: "disadvantages", syllables: "dis-ad-van-ta-ges", tip: "dis + advantages" }
      ]
    },
    {
      id: 3,
      day: 2,
      paragraph: 2,
      tag: "正文 · 亮出正面观点",
      note: "固定句型：On the one hand + there is no doubt that",
      english: "On the one hand, there is no doubt that it brings many benefits.",
      practiceSentence: "On the one hand, there is no doubt that it brings many benefits.",
      chinese: "一方面，毫无疑问它带来了很多好处。",
      chunks: [
        { en: "On the one hand,", zh: "一方面" },
        { en: "there is no doubt that", zh: "毫无疑问" },
        { en: "it brings many benefits.", zh: "它带来许多好处" }
      ],
      words: [
        { word: "doubt", syllables: "doubt", tip: "b 不发音：d-o-u-b-t" },
        { word: "benefits", syllables: "ben-e-fits", tip: "many 后加 s" }
      ]
    },
    {
      id: 4,
      day: 2,
      paragraph: 2,
      tag: "正文 · 正面例子",
      note: "考场只需把 [好处短语] 换成 3-6 个词的动宾短语",
      english: "For example, it helps people [save time] and live a better life.",
      practiceSentence: "For example, it helps people save time and live a better life.",
      chinese: "例如，它帮助人们 [节省时间] 并过上更好的生活。",
      chunks: [
        { en: "For example,", zh: "例如" },
        { en: "it helps people save time", zh: "它帮人节省时间" },
        { en: "and live a better life.", zh: "并过上更好的生活" }
      ],
      words: [
        { word: "save", syllables: "save", tip: "节省" },
        { word: "better", syllables: "bet-ter", tip: "更好的" }
      ]
    },
    {
      id: 5,
      day: 2,
      paragraph: 2,
      tag: "正文 · 转折引出反面",
      note: "与第 3 句对称：On the one hand -> On the other hand",
      english: "On the other hand, some people hold the opposite view and worry about its bad effects.",
      practiceSentence: "On the other hand, some people hold the opposite view and worry about its bad effects.",
      chinese: "另一方面，有些人持相反观点并担心它的不良影响。",
      chunks: [
        { en: "On the other hand,", zh: "另一方面" },
        { en: "some people hold the opposite view", zh: "有些人持相反观点" },
        { en: "and worry about its bad effects.", zh: "并担心它的不良影响" }
      ],
      words: [
        { word: "opposite", syllables: "op-po-site", tip: "双写 p，相反的" },
        { word: "worry", syllables: "wor-ry", tip: "双写 r，担心" },
        { word: "effects", syllables: "ef-fects", tip: "双写 f，影响" }
      ]
    },
    {
      id: 6,
      day: 2,
      paragraph: 2,
      tag: "正文 · 反面例子",
      note: "最保命的写法直接写 cause some problems",
      english: "For example, it may [cause some problems] in our daily life.",
      practiceSentence: "For example, it may cause some problems in our daily life.",
      chinese: "例如，它可能会在日常生活中 [引发一些问题]。",
      chunks: [
        { en: "For example,", zh: "例如" },
        { en: "it may cause some problems", zh: "它可能引发一些问题" },
        { en: "in our daily life.", zh: "在我们的日常生活中" }
      ],
      words: [
        { word: "cause", syllables: "cause", tip: "导致/引起" },
        { word: "problems", syllables: "prob-lems", tip: "问题（复数）" }
      ]
    },
    {
      id: 7,
      day: 3,
      paragraph: 3,
      tag: "第 3 段 · 措施总起",
      note: "用 active 替代 proactive，deal with 替代 in response to",
      english: "Therefore, we should take active measures to deal with this issue.",
      practiceSentence: "Therefore, we should take active measures to deal with this issue.",
      chinese: "因此，我们应该采取积极措施来应对这一问题。",
      chunks: [
        { en: "Therefore,", zh: "因此" },
        { en: "we should take active measures", zh: "我们应采取积极措施" },
        { en: "to deal with this issue.", zh: "来处理这个问题" }
      ],
      words: [
        { word: "therefore", syllables: "there-fore", tip: "there + fore → 因此" },
        { word: "active", syllables: "ac-tive", tip: "积极的" },
        { word: "measures", syllables: "mea-sures", tip: "措施" },
        { word: "issue", syllables: "is-sue", tip: "双写 s，问题" }
      ]
    },
    {
      id: 8,
      day: 3,
      paragraph: 3,
      tag: "第 3 段 · 双边具体措施",
      note: "一句话同时写完「官方定规则」+「个人明智使用」，不用背超长难句",
      english: "[Schools and the government] should make clear rules, and we should also [use it wisely].",
      practiceSentence: "Schools and the government should make clear rules, and we should also use it wisely.",
      chinese: "[学校/政府] 应当制定清晰的规则，我们也应当 [明智地使用它]。",
      chunks: [
        { en: "Schools and the government", zh: "学校和政府" },
        { en: "should make clear rules,", zh: "应该制定清晰规则" },
        { en: "and we should also use it wisely.", zh: "我们也应该明智地使用它" }
      ],
      words: [
        { word: "government", syllables: "gov-ern-ment", tip: "govern + ment，中间有 n" },
        { word: "rules", syllables: "rules", tip: "规则（复数）" },
        { word: "wisely", syllables: "wise-ly", tip: "wise + ly → 明智地" }
      ]
    },
    {
      id: 9,
      day: 4,
      paragraph: 4,
      tag: "第 4 段 · 万能收尾",
      note: "复用第 2 句的 advantages 和 disadvantages，好背又显扬长避短",
      english: "In short, we should make good use of its advantages and avoid its disadvantages.",
      practiceSentence: "In short, we should make good use of its advantages and avoid its disadvantages.",
      chinese: "简而言之，我们应该好好利用它的优点，避免它的缺点。",
      chunks: [
        { en: "In short,", zh: "简而言之" },
        { en: "we should make good use of", zh: "我们应该好好利用" },
        { en: "its advantages", zh: "它的优点" },
        { en: "and avoid its disadvantages.", zh: "并避免它的缺点" }
      ],
      words: [
        { word: "short", syllables: "short", tip: "In short = 简而言之" },
        { word: "advantages", syllables: "ad-van-ta-ges", tip: "优点（第2句已背）" },
        { word: "avoid", syllables: "a-void", tip: "避免（a + void 空 → 避开）" },
        { word: "disadvantages", syllables: "dis-ad-van-ta-ges", tip: "dis + advantages = 缺点" }
      ]
    }
  ];

  const simpleChain = [
    {
      paragraph: 1,
      title: "第 1 段（开头 2 句：引出主题 + 思考利弊）",
      items: [
        { id: 1, zh: "随着社会快速发展，[主题] 变得越来越重要" },
        { id: 2, zh: "我们很自然地会思考它的优点和缺点" }
      ]
    },
    {
      paragraph: 2,
      title: "第 2 段（中间 4 句：好处 + 例子 / 坏处 + 例子）",
      items: [
        { id: 3, zh: "一方面，毫无疑问它带来很多好处" },
        { id: 4, zh: "例如，它帮助人们 [好处] 并过上更好的生活" },
        { id: 5, zh: "另一方面，有些人持相反观点并担心它的不良影响" },
        { id: 6, zh: "例如，它可能在日常生活中 [坏处]" }
      ]
    },
    {
      paragraph: 3,
      title: "第 3 段（措施 2 句：积极应对 + 官方与个人）",
      items: [
        { id: 7, zh: "因此，我们应采取积极措施处理这个问题" },
        { id: 8, zh: "[管理主体] 应制定清晰规则，我们也应 [个人行动]" }
      ]
    },
    {
      paragraph: 4,
      title: "第 4 段（结尾 1 句：扬长避短收尾）",
      items: [
        { id: 9, zh: "简而言之，我们应该好好利用它的优点，避免它的缺点" }
      ]
    }
  ];

  window.TEMPLATE_MODES = {
    simple: {
      id: "simple",
      label: "⚡ 保命极简版 (9句)",
      shortDesc: "9 句 · 约 150 词 · 全是熟词 · 下周考试首选",
      days: simpleDays,
      sentences: simpleSentences,
      day5Chain: simpleChain,
      totalSentences: simpleSentences.length
    },
    standard: {
      id: "standard",
      label: "📘 原版高阶版 (14句)",
      shortDesc: "14 句 · 约 230 词 · 高阶词汇多",
      days: std.days.slice(0, 4),
      sentences: std.sentences,
      day5Chain: std.day5Chain,
      totalSentences: std.sentences.length
    }
  };

  window.APPLY_DATA = {
    stepsGuide: [
      { step: "第 1 步（只抄 1 次）", title: "从 on / about 抄到句号 .", desc: "把题目里 on / about 后面的词原封不动塞进第 1 句 the issue of [这里]" },
      { step: "第 2 步（保底背死）", title: "不会写就背死这 2 句", desc: "好处写 save time and make life easier，坏处写 cause some problems，零语法错误" },
      { step: "第 3 步（全套死）", title: "措施和结尾一字不改", desc: "主体写 Schools and the government，个人写 use it wisely，直接写完交卷" }
    ],
    topics: [
      {
        id: "cet2026_06_1",
        category: "2026年6月真题",
        title: "2026.06 卷一：强制科研",
        prompt: "Suppose it is proposed that university students should be required to participate in at least one research project. You are now to write a response by stating what you think of the proposal in terms of its necessity and practicality.",
        examTip: "【无 on 路标】直接抄第 1 句句号前最后 2 个词：a research project（或 research projects），其余 8 句一字不改！",
        slots: {
          topic: "a research project",
          benefit: "save time",
          problem: "cause some problems",
          authority: "Schools and the government",
          action: "use it wisely",
          stdObject: "doing research projects",
          stdClosing: "learn knowledge and solve problems"
        },
        options: {
          topic: [
            { text: "a research project", zh: "句尾保底照抄（最省事）" },
            { text: "research projects", zh: "科研项目（复数）" },
            { text: "university students doing research", zh: "大学生做科研" }
          ],
          benefit: [
            { text: "save time", zh: "万能保底（一字不改）" },
            { text: "learn new skills", zh: "进阶贴题：学新技能" }
          ],
          problem: [
            { text: "cause some problems", zh: "万能保底（一字不改）" },
            { text: "bring too much pressure", zh: "进阶贴题：带来太大压力" }
          ],
          authority: [
            { text: "Schools and the government", zh: "万能保底（一字不改）" },
            { text: "Universities", zh: "进阶贴题：大学" }
          ],
          action: [
            { text: "use it wisely", zh: "万能保底（一字不改）" },
            { text: "choose it freely", zh: "进阶贴题：自由选择" }
          ]
        }
      },
      {
        id: "cet2026_06_2",
        category: "2026年6月真题",
        title: "2026.06 卷二：校园机器人",
        prompt: "Suppose the university newspaper is inviting submissions from the students for its coming edition on future applications of robots on campus. You are now to write an essay for submission.",
        examTip: "【有 on 路标】找到 on，直接把 on 后面到句号整串原样抄进第 1 句：future applications of robots on campus，其余 8 句一字不改！",
        slots: {
          topic: "future applications of robots on campus",
          benefit: "save time",
          problem: "cause some problems",
          authority: "Schools and the government",
          action: "use it wisely",
          stdObject: "robots on campus",
          stdClosing: "solve problems and face the future"
        },
        options: {
          topic: [
            { text: "future applications of robots on campus", zh: "on 后面整串照抄（最稳）" },
            { text: "robots on campus", zh: "校园机器人（极简）" }
          ],
          benefit: [
            { text: "save time", zh: "万能保底（一字不改）" },
            { text: "save a lot of time", zh: "节省很多时间" }
          ],
          problem: [
            { text: "cause some problems", zh: "万能保底（一字不改）" },
            { text: "make students lazy", zh: "让学生变懒" }
          ],
          authority: [
            { text: "Schools and the government", zh: "万能保底（一字不改）" },
            { text: "Schools", zh: "学校" }
          ],
          action: [
            { text: "use it wisely", zh: "万能保底（一字不改）" },
            { text: "use them wisely", zh: "明智使用它们" }
          ]
        }
      },
      {
        id: "cet2026_06_3",
        category: "2026年6月真题",
        title: "2026.06 卷三：校园生活便利",
        prompt: "Suppose you are invited to put forward a proposal to the university on how to make students' campus life easier, you are now to write an essay to make your proposal.",
        examTip: "【有 on 路标】找到 on，直接把 on 后面到逗号整串原样抄进第 1 句：how to make students' campus life easier，其余 8 句一字不改！",
        slots: {
          topic: "how to make students' campus life easier",
          benefit: "save time",
          problem: "cause some problems",
          authority: "Schools and the government",
          action: "use it wisely",
          stdObject: "making campus life easier",
          stdClosing: "help others and face the future"
        },
        options: {
          topic: [
            { text: "how to make students' campus life easier", zh: "on 后面整串照抄（最稳）" },
            { text: "campus life", zh: "校园生活（极简）" }
          ],
          benefit: [
            { text: "save time", zh: "万能保底（一字不改）" },
            { text: "save time and study better", zh: "省时且学得更好" }
          ],
          problem: [
            { text: "cause some problems", zh: "万能保底（一字不改）" },
            { text: "cost too much money", zh: "花费太多钱" }
          ],
          authority: [
            { text: "Schools and the government", zh: "万能保底（一字不改）" },
            { text: "Universities", zh: "大学" }
          ],
          action: [
            { text: "use it wisely", zh: "万能保底（一字不改）" },
            { text: "give useful advice", zh: "提出有用建议" }
          ]
        }
      },
      {
        id: "cet2025_12_1",
        category: "2025年12月真题",
        title: "2025.12 卷一：学生会工作",
        prompt: "Suppose the student union of your university is collecting opinions on improving its work for the coming year. You are now to write a response by suggesting how it can better enrich student life.",
        examTip: "【有 on 路标】找到 on，直接把 on 后面到句号整串原样抄进第 1 句：improving its work for the coming year，其余 8 句一字不改！",
        slots: {
          topic: "improving its work for the coming year",
          benefit: "save time",
          problem: "cause some problems",
          authority: "Schools and the government",
          action: "use it wisely",
          stdObject: "improving student union work",
          stdClosing: "help others and handle interpersonal relationships"
        },
        options: {
          topic: [
            { text: "improving its work for the coming year", zh: "on 后面整串照抄（最稳）" },
            { text: "student life", zh: "学生生活（极简）" }
          ],
          benefit: [
            { text: "save time", zh: "万能保底（一字不改）" },
            { text: "enrich campus life", zh: "丰富校园生活" }
          ],
          problem: [
            { text: "cause some problems", zh: "万能保底（一字不改）" },
            { text: "waste time and money", zh: "浪费时间和金钱" }
          ],
          authority: [
            { text: "Schools and the government", zh: "万能保底（一字不改）" },
            { text: "The student union", zh: "学生会" }
          ],
          action: [
            { text: "use it wisely", zh: "万能保底（一字不改）" },
            { text: "take part in activities", zh: "积极参与活动" }
          ]
        }
      },
      {
        id: "cet2025_12_2",
        category: "2025年12月真题",
        title: "2025.12 卷二：必修学术写作",
        prompt: "Suppose it is proposed that all university students should be required to learn academic writing. You are now to write a response by stating what you think of the proposal.",
        examTip: "【无 on 路标】直接抄第 1 句句号前最后 2 个词：academic writing，其余 8 句一字不改！",
        slots: {
          topic: "academic writing",
          benefit: "save time",
          problem: "cause some problems",
          authority: "Schools and the government",
          action: "use it wisely",
          stdObject: "academic writing",
          stdClosing: "learn knowledge and solve problems"
        },
        options: {
          topic: [
            { text: "academic writing", zh: "句尾保底照抄（最稳）" },
            { text: "learning academic writing", zh: "学习学术写作" }
          ],
          benefit: [
            { text: "save time", zh: "万能保底（一字不改）" },
            { text: "write better papers", zh: "写出更好的论文" }
          ],
          problem: [
            { text: "cause some problems", zh: "万能保底（一字不改）" },
            { text: "bring too much stress", zh: "带来太大压力" }
          ],
          authority: [
            { text: "Schools and the government", zh: "万能保底（一字不改）" },
            { text: "Universities and teachers", zh: "大学和老师" }
          ],
          action: [
            { text: "use it wisely", zh: "万能保底（一字不改）" },
            { text: "practice writing often", zh: "经常练习写作" }
          ]
        }
      },
      {
        id: "cet2025_12_3",
        category: "2025年12月真题",
        title: "2025.12 卷三：校园资源利用",
        prompt: "Suppose your university is organizing a forum on how students can make the best use of on-campus resources for academic development. You are now to write an essay to express your view.",
        examTip: "【有 on 路标】找到 forum 后面的独立 on（不是行尾的 on-campus），把 on 后面到句号整串原样抄进第 1 句，其余 8 句一字不改！",
        slots: {
          topic: "how students can make the best use of on-campus resources for academic development",
          benefit: "save time",
          problem: "cause some problems",
          authority: "Schools and the government",
          action: "use it wisely",
          stdObject: "on-campus resources",
          stdClosing: "learn knowledge and face the future"
        },
        options: {
          topic: [
            { text: "how students can make the best use of on-campus resources for academic development", zh: "on 后面整串照抄（最稳）" },
            { text: "on-campus resources", zh: "校园资源（极简）" }
          ],
          benefit: [
            { text: "save time", zh: "万能保底（一字不改）" },
            { text: "study more effectively", zh: "更高效地学习" }
          ],
          problem: [
            { text: "cause some problems", zh: "万能保底（一字不改）" },
            { text: "waste public resources", zh: "浪费公共资源" }
          ],
          authority: [
            { text: "Schools and the government", zh: "万能保底（一字不改）" },
            { text: "Universities", zh: "大学" }
          ],
          action: [
            { text: "use it wisely", zh: "万能保底（一字不改）" },
            { text: "make good use of them", zh: "好好利用它们" }
          ]
        }
      },
      {
        id: "ai",
        category: "科技/学习",
        title: "真题 1：AI 辅助学习",
        prompt: "Should college students use AI tools to assist their study?",
        examTip: "题目问“大学生是否该用 AI 工具辅助学习”，直接把 using AI tools to assist study 当主题即可。",
        slots: {
          topic: "using AI tools to assist study",
          benefit: "save time and learn more efficiently",
          problem: "weaken independent thinking and cause study laziness",
          authority: "Schools and teachers",
          action: "use AI tools wisely",
          stdObject: "AI technology",
          stdClosing: "learn knowledge and solve problems"
        },
        options: {
          topic: [
            { text: "using AI tools to assist study", zh: "使用AI辅助学习" },
            { text: "using AI in college learning", zh: "在大学学习中使用AI" }
          ],
          benefit: [
            { text: "save time and learn more efficiently", zh: "省时并更高效学习" },
            { text: "solve study problems quickly", zh: "快速解决学习问题" }
          ],
          problem: [
            { text: "weaken independent thinking and cause study laziness", zh: "削弱独立思考并导致懒惰" },
            { text: "make students rely too much on technology", zh: "让学生过度依赖科技" }
          ],
          authority: [
            { text: "Schools and teachers", zh: "学校和老师" },
            { text: "The school authorities", zh: "学校相关部门" }
          ],
          action: [
            { text: "use AI tools wisely", zh: "明智使用AI工具" },
            { text: "think independently first", zh: "先独立思考" }
          ]
        }
      },
      {
        id: "takeout",
        category: "校园生活",
        title: "真题 2：校园外卖",
        prompt: "Should food delivery be allowed on campus?",
        examTip: "校园热点题！主题填 ordering food delivery on campus，好处写省时方便，坏处写塑料垃圾和交通。",
        slots: {
          topic: "ordering food delivery on campus",
          benefit: "save time and enjoy more food choices",
          problem: "produce plastic waste and cause traffic problems on campus",
          authority: "The school authorities",
          action: "reduce plastic waste and eat healthily",
          stdObject: "food delivery services",
          stdClosing: "help others and face the future"
        },
        options: {
          topic: [
            { text: "ordering food delivery on campus", zh: "校园点外卖" },
            { text: "allowing food delivery on campus", zh: "允许外卖进校园" }
          ],
          benefit: [
            { text: "save time and enjoy more food choices", zh: "省时并有更多食物选择" },
            { text: "make daily life much more convenient", zh: "让日常生活更便利" }
          ],
          problem: [
            { text: "produce plastic waste and cause traffic problems on campus", zh: "产生塑料垃圾并影响校园交通" },
            { text: "bring health and safety risks", zh: "带来健康和安全隐患" }
          ],
          authority: [
            { text: "The school authorities", zh: "学校相关部门" },
            { text: "Schools and companies", zh: "学校和外卖平台" }
          ],
          action: [
            { text: "reduce plastic waste and eat healthily", zh: "减少塑料垃圾并健康饮食" },
            { text: "follow campus safety rules", zh: "遵守校园安全规定" }
          ]
        }
      },
      {
        id: "shortvideo",
        category: "网络现象",
        title: "真题 3：短视频热潮",
        prompt: "How do short videos affect college students?",
        examTip: "社会/网络现象万能题！好处写放松和学技能，坏处写浪费时间和影响专注力。",
        slots: {
          topic: "watching short videos",
          benefit: "relax after class and learn useful skills",
          problem: "waste a lot of time and hurt students' focus",
          authority: "Parents and platforms",
          action: "control our screen time",
          stdObject: "short video platforms",
          stdClosing: "learn knowledge and understand Chinese and Western culture"
        },
        options: {
          topic: [
            { text: "watching short videos", zh: "看短视频" },
            { text: "the popularity of short videos", zh: "短视频的普及" }
          ],
          benefit: [
            { text: "relax after class and learn useful skills", zh: "课后放松并学到有用技能" },
            { text: "get new information quickly", zh: "快速获取新信息" }
          ],
          problem: [
            { text: "waste a lot of time and hurt students' focus", zh: "浪费大量时间并伤害专注力" },
            { text: "cause eye strain and poor sleep", zh: "导致用眼疲劳和睡眠变差" }
          ],
          authority: [
            { text: "Parents and platforms", zh: "家长和平台" },
            { text: "The government and platforms", zh: "政府和平台" }
          ],
          action: [
            { text: "control our screen time", zh: "控制刷手机时间" },
            { text: "choose meaningful content", zh: "选择有意义的内容" }
          ]
        }
      },
      {
        id: "parttime",
        category: "成长就业",
        title: "真题 4：大学生兼职",
        prompt: "Should college students take part-time jobs?",
        examTip: "成长类老牌真题！好处写赚零花钱和积累经验，坏处写影响学业休息。",
        slots: {
          topic: "taking part-time jobs in college",
          benefit: "gain social experience and earn pocket money",
          problem: "take up study time and make students tired",
          authority: "Schools and employers",
          action: "balance study and work properly",
          stdObject: "part-time work experience",
          stdClosing: "handle interpersonal relationships and face the future"
        },
        options: {
          topic: [
            { text: "taking part-time jobs in college", zh: "大学期间做兼职" },
            { text: "college students working part-time", zh: "大学生兼职" }
          ],
          benefit: [
            { text: "gain social experience and earn pocket money", zh: "获得社会经验并赚取零花钱" },
            { text: "improve communication skills", zh: "提升沟通能力" }
          ],
          problem: [
            { text: "take up study time and make students tired", zh: "占用学习时间并让人疲惫" },
            { text: "affect academic performance", zh: "影响学习成绩" }
          ],
          authority: [
            { text: "Schools and employers", zh: "学校和用人单位" },
            { text: "Universities and the government", zh: "高校和政府" }
          ],
          action: [
            { text: "balance study and work properly", zh: "合理平衡学习与工作" },
            { text: "choose safe and suitable jobs", zh: "选择安全合适的兼职" }
          ]
        }
      },
      {
        id: "online",
        category: "教育方式",
        title: "真题 5：在线学习",
        prompt: "Is online learning better than traditional classroom learning?",
        examTip: "线上/线下对比题，直接套“online learning”即可，不用写复杂比较级。",
        slots: {
          topic: "online learning",
          benefit: "study anytime and anywhere at low cost",
          problem: "lack face-to-face interaction and self-discipline",
          authority: "Schools and teachers",
          action: "combine online courses with classroom study",
          stdObject: "online education",
          stdClosing: "learn knowledge and solve problems"
        },
        options: {
          topic: [
            { text: "online learning", zh: "在线学习" },
            { text: "taking online courses", zh: "上网课" }
          ],
          benefit: [
            { text: "study anytime and anywhere at low cost", zh: "随时随地低成本学习" },
            { text: "review lessons repeatedly", zh: "反复回看课程" }
          ],
          problem: [
            { text: "lack face-to-face interaction and self-discipline", zh: "缺乏面对面互动和自律" },
            { text: "easily get distracted by phones", zh: "容易被手机分散注意力" }
          ],
          authority: [
            { text: "Schools and teachers", zh: "学校和老师" },
            { text: "Schools and platforms", zh: "学校和网课平台" }
          ],
          action: [
            { text: "combine online courses with classroom study", zh: "把网课和线下课堂结合" },
            { text: "stay focused during online classes", zh: "上网课时保持专注" }
          ]
        }
      },
      {
        id: "green",
        category: "环保/习惯",
        title: "真题 6：绿色出行",
        prompt: "What can we do to promote green travel in daily life?",
        examTip: "遇到“如何推广某件好事”的提建议类题目，依然可以写“做某事省钱健康（好处）+ 偶尔不便（小弊端）+ 怎么推广（措施）”。",
        slots: {
          topic: "choosing green travel",
          benefit: "protect the environment and keep healthy",
          problem: "take more time when the weather is bad",
          authority: "The government",
          action: "walk or ride bikes for short trips",
          stdObject: "green lifestyles",
          stdClosing: "help others and face the future"
        },
        options: {
          topic: [
            { text: "choosing green travel", zh: "选择绿色出行" },
            { text: "promoting green transportation", zh: "推广绿色交通" }
          ],
          benefit: [
            { text: "protect the environment and keep healthy", zh: "保护环境并保持健康" },
            { text: "save money and reduce air pollution", zh: "省钱并减少空气污染" }
          ],
          problem: [
            { text: "take more time when the weather is bad", zh: "恶劣天气时更耗时" },
            { text: "feel inconvenient for long trips", zh: "长途出行不太方便" }
          ],
          authority: [
            { text: "The government", zh: "政府" },
            { text: "Local authorities", zh: "地方有关部门" }
          ],
          action: [
            { text: "walk or ride bikes for short trips", zh: "短途步行或骑车" },
            { text: "take public transport more often", zh: "多乘公共交通" }
          ]
        }
      }
    ],
    phraseBank: [
      {
        slot: "benefit",
        label: "万能好处（直接复制套用）",
        items: [
          { text: "save time and improve efficiency", zh: "省时提效" },
          { text: "broaden their horizons and learn new skills", zh: "开阔眼界学技能" },
          { text: "reduce stress and enjoy daily life", zh: "减压享受生活" },
          { text: "communicate with others more easily", zh: "更容易与人交流" }
        ]
      },
      {
        slot: "problem",
        label: "万能坏处（考场想不出就写这几个）",
        items: [
          { text: "cause some problems in our daily life", zh: "引发日常问题（最稳）" },
          { text: "waste valuable time and energy", zh: "浪费宝贵时间精力" },
          { text: "reduce face-to-face communication", zh: "减少面对面交流" },
          { text: "bring extra stress to students", zh: "给学生带来额外压力" }
        ]
      },
      {
        slot: "authority",
        label: "万能管理主体",
        items: [
          { text: "Schools and the government", zh: "学校和政府（最稳）" },
          { text: "The school authorities", zh: "学校相关部门" },
          { text: "Parents and teachers", zh: "家长和老师" },
          { text: "The government", zh: "政府" }
        ]
      },
      {
        slot: "action",
        label: "万能个人行动",
        items: [
          { text: "use it wisely", zh: "明智使用它（最稳）" },
          { text: "make a reasonable plan", zh: "制定合理计划" },
          { text: "stay rational and self-disciplined", zh: "保持理性与自律" },
          { text: "take part in it actively", zh: "积极参与其中" }
        ]
      }
    ]
  };
})();
