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
