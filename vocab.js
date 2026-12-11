(function () {
  "use strict";

  // 全站 204 个核心词 + 拓展词定制速记库（谐音/画面邪修 + 积木拆解 + 防拼错 + 保命平替）
  const WORD_MEMORY_DB = {
    // ===== 14句模板 + 6选2短语（150词）=====
    "a": {
      word: "a",
      phonetic: "/ə/",
      syllables: "a",
      zh: "art. 一个（辅音音素前）",
      homophone: "谐音「啊」：啊，一个好主意！单个字母 a 就代表“一个”。",
      breakdown: "单字母不定冠词，后接辅音音素开头的单数可数名词。",
      trap: "后面如果是元音音素开头（如 hour, issue），记得换成 an。",
      backup: "one"
    },
    "account": {
      word: "account",
      phonetic: "/əˈkaʊnt/",
      syllables: "ac · count",
      zh: "v. 解释，说明（account for）",
      homophone: "谐音「啊康特」：啊，会计(accountant)正在靠数数【解释】账目去向。",
      breakdown: "ac（一再）+ count（数数）→ 一再算清楚 = 解释说明（account for = 解释/占比例）",
      trap: "注意双写 c：a-c-c-o-u-n-t，别漏掉第二个 c。",
      backup: "explain"
    },
    "addition": {
      word: "addition",
      phonetic: "/əˈdɪʃn/",
      syllables: "ad · di · tion",
      zh: "n. 另外，此外（in addition）",
      homophone: "谐音「阿弟神」：阿弟【另外】还带了一手神操作，in addition = 此外。",
      breakdown: "add（加）+ ition（名词后缀）→ 额外加上去 = 此外（注意去掉一个 d 或记住 ad + dition）",
      trap: "add 有两个 d，addition 依然是双写 d：a-d-d-i-t-i-o-n，结尾是 -tion。",
      backup: "besides"
    },
    "advantages": {
      word: "advantages",
      phonetic: "/ədˈvɑːntɪdʒɪz/",
      syllables: "ad · van · ta · ges",
      zh: "n. 优点，好处（复数）",
      homophone: "谐音「额的旺提鸡丝」：能天天加鸡丝，这就是这家食堂的【优点/好处】！",
      breakdown: "ad（向前）+ vant（=advance 前进）+ age（名词）+ s（复数）→ 让你领先的 = 优势",
      trap: "many 后面必须加 s；注意中间是 van 不是 ven，结尾是 -tages。",
      backup: "benefits / good points"
    },
    "all": {
      word: "all",
      phonetic: "/ɔːl/",
      syllables: "all",
      zh: "pron./adv. 全部，所有（First of all 首先）",
      homophone: "谐音「奥」：奥，原来【全部】都在这里！",
      breakdown: "a + 双写 l；作文高频固定搭配：First of all（首先）。",
      trap: "结尾是双写 l（all），不要写成 al。",
      backup: "every"
    },
    "also": {
      word: "also",
      phonetic: "/ˈɔːlsəʊ/",
      syllables: "al · so",
      zh: "adv. 也，同样",
      homophone: "谐音「奥搜」：奥，我【也】搜到了这个答案！",
      breakdown: "al（all 全部）+ so（如此）→ 全都如此 = 也",
      trap: "只有一个 l，别受 all 影响写成 allso。",
      backup: "too"
    },
    "and": {
      word: "and",
      phonetic: "/ænd/",
      syllables: "and",
      zh: "conj. 和，并且",
      homophone: "谐音「俺的」：你的【和】俺的。",
      breakdown: "最基础并列连词，连接两个平行动作或名词。",
      trap: "千万别顺手写成 adn。",
      backup: ""
    },
    "authorities": {
      word: "authorities",
      phonetic: "/ɔːˈθɒrətiz/",
      syllables: "au · thor · i · ties",
      zh: "n. 权威部门，官方机构（复数）",
      homophone: "谐音「奥瑟瑞提斯」：作者(author)变身“阿sir”，和各部门【权威机构】一起管事。",
      breakdown: "author（作者/权威）+ ities（y 变 i + es 复数）→ 相关部门",
      trap: "原型 authority，复数把 y 变 i 加 es：a-u-t-h-o-r-i-t-i-e-s。",
      backup: "departments / governments"
    },
    "based": {
      word: "based",
      phonetic: "/beɪst/",
      syllables: "based",
      zh: "v./adj. 基于……（based on）",
      homophone: "谐音「贝斯特」：打好底座(base)，【基于】事实说话才是最棒的(best)。",
      breakdown: "base（基础）+ d → 以……为基础（Based on big data = 基于大数据）",
      trap: "句首作状语用过去分词 Based on，别漏掉结尾的 d。",
      backup: "according to"
    },
    "become": {
      word: "become",
      phonetic: "/bɪˈkʌm/",
      syllables: "be · come",
      zh: "v. 变得，成为（此处为过去分词）",
      homophone: "谐音「必卡姆」：只要坚持，你【必成】大器（必 come 来）。",
      breakdown: "be（是）+ come（来）→ 来到某种状态 = 变得（has become 现在完成时）",
      trap: "become 的过去分词还是 become（不是 becomed！）。",
      backup: "turn / grow"
    },
    "beneficial": {
      word: "beneficial",
      phonetic: "/ˌbenɪˈfɪʃl/",
      syllables: "ben · e · fi · cial",
      zh: "adj. 有益的，有好处的",
      homophone: "谐音「倍儿费秀」：这招【倍儿好(bene)】，特别有【益】于展示才艺！",
      breakdown: "bene（好，如 benefit）+ fic（做）+ ial（形容词）→ 做好事的 = 有益的",
      trap: "注意后面是 -ficial（f-i-c-i-a-l），不是 -fitial。",
      backup: "helpful / good"
    },
    "better": {
      word: "better",
      phonetic: "/ˈbetə(r)/",
      syllables: "bet · ter",
      zh: "adj./adv. 更好的（地）",
      homophone: "谐音「白特」：虽然皮肤白(bai)，但学习【更好】才特厉害！",
      breakdown: "good / well 的比较级；双写 t：bet + t + er。",
      trap: "中间双写 t：b-e-t-t-e-r。",
      backup: "nicer"
    },
    "big": {
      word: "big",
      phonetic: "/bɪɡ/",
      syllables: "big",
      zh: "adj. 大的（big data 大数据）",
      homophone: "谐音「逼格」：大数据(big data)听起来很有【大】格局、高逼格。",
      breakdown: "b-i-g 三字母基础词，big data = 大数据。",
      trap: "字母顺序 b-i-g，简单别写反。",
      backup: "large"
    },
    "bring": {
      word: "bring",
      phonetic: "/brɪŋ/",
      syllables: "bring",
      zh: "v. 带来（bring pressure to）",
      homophone: "谐音「不如硬」：光说不练【不如硬】核地【带来】实际成果。",
      breakdown: "br + ing → 把东西“拿/带”过来（bring sth to sb）",
      trap: "别和 begin（开始）混了，bring 是 b-r-i-n-g。",
      backup: "cause / give"
    },
    "build": {
      word: "build",
      phonetic: "/bɪld/",
      syllables: "build",
      zh: "v. 建设，构建",
      homophone: "谐音「必有的」：盖房子(【建造】)之前，砖头是“必有的”！",
      breakdown: "b + ui + ld → 记住中间是 ui（u 在 i 前，就像“先有屋 u 再住人 i”）。",
      trap: "千万别写成 biuld，是 b-u-i-l-d！",
      backup: "make / create"
    },
    "but": {
      word: "but",
      phonetic: "/bʌt/",
      syllables: "but",
      zh: "conj. 但是（Last but not least）",
      homophone: "谐音「巴特」：巴特同学很努力，【但是】还差一点。",
      breakdown: "固定短语 Last but not least（最后但并非最不重要）。",
      trap: "b-u-t，别少写或写成 bat。",
      backup: "yet"
    },
    "by": {
      word: "by",
      phonetic: "/baɪ/",
      syllables: "by",
      zh: "prep. 通过……方式",
      homophone: "谐音「拜」：拜托，【通过】这个方法才能过关！",
      breakdown: "by + doing sth = 通过做某事（第11句 by establishing）。",
      trap: "别和 buy（买）混淆。",
      backup: "through"
    },
    "can": {
      word: "can",
      phonetic: "/kæn/",
      syllables: "can",
      zh: "modal v. 能够，可以",
      homophone: "谐音「看」：你【看】，我【能】行！",
      breakdown: "情态动词，后面直接接动词原形（如 can account for / can better solve）。",
      trap: "后接动词原形，别加 to 或 s。",
      backup: "will"
    },
    "cause": {
      word: "cause",
      phonetic: "/kɔːz/",
      syllables: "cause",
      zh: "v. 导致，引起",
      homophone: "谐音「考死」：熬夜刷手机会【导致】考场“考死”！",
      breakdown: "c + au + se → 中间是 au（和 because 后半段一模一样！）。",
      trap: "记住 because 去掉 be 就是 cause：c-a-u-s-e。",
      backup: "lead to / make"
    },
    "chinese": {
      word: "Chinese",
      phonetic: "/ˌtʃaɪˈniːz/",
      syllables: "Chi · nese",
      zh: "adj. 中国的",
      homophone: "谐音「拆腻子」：把China的a换成ese，就是【中国的】。",
      breakdown: "China（中国）去 a + ese（……的）→ Chinese",
      trap: "首字母 C 必须大写！结尾是 -nese。",
      backup: "local"
    },
    "clear": {
      word: "clear",
      phonetic: "/klɪə(r)/",
      syllables: "clear",
      zh: "adj. 清晰的，明确的",
      homophone: "谐音「可怜儿」：把规则写得【清晰】，别让同学可怜兮兮地看不懂。",
      breakdown: "c + l + ear（耳朵）→ 耳朵听得清清楚楚 = 清晰的",
      trap: "中间是 ear（耳朵），c-l-e-a-r。",
      backup: "simple / strict"
    },
    "cons": {
      word: "cons",
      phonetic: "/kɒnz/",
      syllables: "cons",
      zh: "n. 弊端，反面理由（pros and cons）",
      homophone: "谐音「坑死」：一件事的【弊端】就是“坑死”人的地方（con = 坑）。",
      breakdown: "contra（反对）的缩写 con + s 复数；搭配 pros and cons（利与弊）。",
      trap: "pros and cons 两边都要加 s。",
      backup: "disadvantages"
    },
    "convenient": {
      word: "convenient",
      phonetic: "/kənˈviːniənt/",
      syllables: "con · ve · ni · ent",
      zh: "adj. 方便的，便利的",
      homophone: "谐音「肯为你恩特」：外卖小哥肯为你按门铃(enter)，生活真是太【方便】了！",
      breakdown: "con（一起）+ veni（来）+ ent（形容词）→ 想来就一起来的 = 方便的",
      trap: "高频易错词！后半段是 n-i-e-n-t（i 在 e 前面），别漏了 i。",
      backup: "easy"
    },
    "course": {
      word: "course",
      phonetic: "/kɔːs/",
      syllables: "course",
      zh: "n. 当然（of course）",
      homophone: "谐音「考死」：背完模板，【当然(of course)】不会考死啦！",
      breakdown: "cour（跑/路）+ se → 跑在正道上 = 过程/课程；of course = 当然",
      trap: "注意中间是 ou，后面是 rse，和 cause（导致）区分开。",
      backup: "surely"
    },
    "culture": {
      word: "culture",
      phonetic: "/ˈkʌltʃə(r)/",
      syllables: "cul · ture",
      zh: "n. 文化",
      homophone: "谐音「考车」：现在考驾照也算一种校园【文化】了。",
      breakdown: "cult（耕种/培养）+ ure（名词后缀）→ 精神耕耘 = 文化",
      trap: "结尾是 -ture（t-u-r-e），和 picture/future 一样。",
      backup: "history"
    },
    "daily": {
      word: "daily",
      phonetic: "/ˈdeɪli/",
      syllables: "dai · ly",
      zh: "adj. 日常的，每天的",
      homophone: "谐音「呆里」：每天【日常】都呆在宿舍里背单词。",
      breakdown: "day（天）变 y 为 i + ly → 每天的/日常的",
      trap: "是 d-a-i-l-y，不是 dayly！",
      backup: "everyday"
    },
    "data": {
      word: "data",
      phonetic: "/ˈdeɪtə/",
      syllables: "da · ta",
      zh: "n. 数据（big data 大数据）",
      homophone: "谐音「得他」：得数据(【data】)者得天下。",
      breakdown: "d-a-t-a，两个对称的 a，就像两张数据表。",
      trap: "不可数（或集合名词），不要加 s 写成 datas。",
      backup: "facts"
    },
    "development": {
      word: "development",
      phonetic: "/dɪˈveləpmənt/",
      syllables: "de · vel · op · ment",
      zh: "n. 发展，进步",
      homophone: "谐音「地歪勒扑门特」：为了搞【发展】，推土机把地都推平了。",
      breakdown: "develop（发展）+ ment（名词后缀）→ 直接拼接，千万别加 e！",
      trap: "develop 后面没有 e，所以 development 中间也没有 e，别写成 developement。",
      backup: "growth"
    },
    "dialectical": {
      word: "dialectical",
      phonetic: "/ˌdaɪəˈlektɪkl/",
      syllables: "di · a · lec · ti · cal",
      zh: "adj. 辩证的，一分为二的",
      homophone: "谐音「呆了可挑口」：看问题不能呆板，要两张嘴挑着正反说 = 【辩证的】。",
      breakdown: "dia（双/双方）+ lect（讲/说）+ ical（形容词）→ 正反两面都要讲 = 辩证的",
      trap: "拼写较长，分三段记：dia + lect + ical（注意是 lect 不是 lact）。",
      backup: "balanced / fair"
    },
    "disadvantages": {
      word: "disadvantages",
      phonetic: "/ˌdɪsədˈvɑːntɪdʒɪz/",
      syllables: "dis · ad · van · ta · ges",
      zh: "n. 缺点，弊端（复数）",
      homophone: "谐音「低思·优势」：把优势(advantages)拉“低”的，就是【弊端】。",
      breakdown: "dis（否定前缀）+ advantages（优点）→ 优点反面 = 弊端",
      trap: "前面加 dis-，结尾保留复数 s。",
      backup: "problems / drawbacks"
    },
    "doubt": {
      word: "doubt",
      phonetic: "/daʊt/",
      syllables: "doubt",
      zh: "n./v. 怀疑（there is no doubt that 毫无疑问）",
      homophone: "谐音「道特」：有“道”理又“特”别真，所以毫无疑问(no 【doubt】)！",
      breakdown: "dou（双/两可）+ b（哑巴字母）+ t → 心里打两个问号 = 怀疑",
      trap: "必考拼写坑：中间的 b 不发音但必须写！d-o-u-b-t。",
      backup: "question"
    },
    "effective": {
      word: "effective",
      phonetic: "/ɪˈfektɪv/",
      syllables: "ef · fec · tive",
      zh: "adj. 有效的",
      homophone: "谐音「一飞可踢福」：一脚踢飞烦恼，这招真【有效】！",
      breakdown: "effect（效果）+ ive（形容词后缀）→ 有效果的 = 有效的",
      trap: "注意双写 f：e-f-f-e-c-t-i-v-e，别少写一个 f。",
      backup: "useful / good"
    },
    "encourage": {
      word: "encourage",
      phonetic: "/ɪnˈkʌrɪdʒ/",
      syllables: "en · cour · age",
      zh: "v. 鼓励，号召",
      homophone: "谐音「硬扛锐志」：给别人注入勇气(courage)，让他硬扛到底 = 【鼓励】。",
      breakdown: "en（使/注入）+ courage（勇气）→ 注入勇气 = 鼓励",
      trap: "中间是 courage（c-o-u-r-a-g-e），别漏了 ou 里的 u。",
      backup: "ask / urge"
    },
    "enhance": {
      word: "enhance",
      phonetic: "/ɪnˈhɑːns/",
      syllables: "en · hance",
      zh: "v. 提高，加强，改善",
      homophone: "谐音「硬汉死」：把体能练成硬汉，实力直接【加强/提高】！",
      breakdown: "en（使）+ hance（高，同 high 谐音）→ 使变高 = 提高/加强",
      trap: "结尾是 -hance（h-a-n-c-e），不要写成 hense。",
      backup: "improve"
    },
    "enjoy": {
      word: "enjoy",
      phonetic: "/ɪnˈdʒɔɪ/",
      syllables: "en · joy",
      zh: "v. 享受，喜爱",
      homophone: "谐音「硬找乐」：把快乐(joy)硬塞进心里 = 【享受】。",
      breakdown: "en（进入/使）+ joy（快乐）→ 沉浸在快乐中 = 享受",
      trap: "en + joy，简单稳妥，注意后面接名词或动名词。",
      backup: "have / love"
    },
    "establishing": {
      word: "establishing",
      phonetic: "/ɪˈstæblɪʃɪŋ/",
      syllables: "es · tab · lish · ing",
      zh: "v. 制定，建立（动名词）",
      homophone: "谐音「一思态布里士」：把桌子(table)稳稳立起来 = 【建立/制定】。",
      breakdown: "e + stab（立稳）+ lish + ing → 稳稳立起来 = 建立/制定（规则）",
      trap: "中间是 tab（没有 e），直接 establish + ing。",
      backup: "making / setting"
    },
    "even": {
      word: "even",
      phonetic: "/ˈiːvn/",
      syllables: "e · ven",
      zh: "adv. 甚至",
      homophone: "谐音「一问」：他【甚至】连一问都不问就直接做对了。",
      breakdown: "e + ven → 两边都一样平 = 甚至（even bring pressure = 甚至带来压力）",
      trap: "别写成 evan。",
      backup: "also"
    },
    "everything": {
      word: "everything",
      phonetic: "/ˈevriθɪŋ/",
      syllables: "ev · ery · thing",
      zh: "pron. 每件事，万事",
      homophone: "谐音「爱我瑞星」：世间【万物】皆有两面性（everything has two sides）。",
      breakdown: "every（每个）+ thing（事物）→ 一切事物",
      trap: "作主语视为单数！后面谓语用 has（不是 have）。",
      backup: "all things"
    },
    "example": {
      word: "example",
      phonetic: "/ɪɡˈzɑːmpl/",
      syllables: "ex · am · ple",
      zh: "n. 例子（for example 例如）",
      homophone: "谐音「一个赞坡」：举一个【例子】，就像给文章加了一个很赞的斜坡。",
      breakdown: "ex（出来）+ ample（拿）→ 拿出来给大家看的东西 = 例子",
      trap: "注意是 ex-a-m-p-l-e，别漏了 p 或写成 exmaple。",
      backup: "instance"
    },
    "face": {
      word: "face",
      phonetic: "/feɪs/",
      syllables: "face",
      zh: "v. 面对（face the future 面对未来）",
      homophone: "谐音「费思」：脸(【face】)面朝前，动脑费思去【面对】未来。",
      breakdown: "名词是“脸”，作动词就是“脸朝向” = 面对。",
      trap: "结尾有 e，别写成 fac。",
      backup: "meet"
    },
    "first": {
      word: "first",
      phonetic: "/fɜːst/",
      syllables: "first",
      zh: "adv./num. 第一，首先（First of all）",
      homophone: "谐音「福斯特」：拿了【第一】名，福气首先就来了！",
      breakdown: "f-i-r-s-t，搭配 First of all（首先）。",
      trap: "中间是 ir，别写成 frist。",
      backup: "initially"
    },
    "following": {
      word: "following",
      phonetic: "/ˈfɒləʊɪŋ/",
      syllables: "fol · low · ing",
      zh: "adj. 以下的，接下来的",
      homophone: "谐音「佛捞英」：跟着佛祖捞起【以下】这几条金句。",
      breakdown: "follow（跟随）+ ing → 紧跟在后面的 = 以下的",
      trap: "双写 l：f-o-l-l-o-w-i-n-g。",
      backup: "below / next"
    },
    "for": {
      word: "for",
      phonetic: "/fɔː(r)/",
      syllables: "for",
      zh: "prep. 对……而言；为了",
      homophone: "谐音「佛」：佛系一点，【对】人们而言很轻松。",
      breakdown: "for people（对人们来说），for example（例如），for us（对我们）。",
      trap: "不要写成 four（4）。",
      backup: "to"
    },
    "fully": {
      word: "fully",
      phonetic: "/ˈfʊli/",
      syllables: "ful · ly",
      zh: "adv. 充分地，完全地",
      homophone: "谐音「富丽」：口袋满满(full)，才能【充分地】发挥实力。",
      breakdown: "full（满的）+ y → 双写 l 变成 fully（full 去一个 l 加 ly）。",
      trap: "只有两个 l（f-u-l-l-y），不是三个 l！",
      backup: "well"
    },
    "future": {
      word: "future",
      phonetic: "/ˈfjuːtʃə(r)/",
      syllables: "fu · ture",
      zh: "n. 未来，将来",
      homophone: "谐音「福球」：握紧手中的幸运福球，勇敢面对【未来】。",
      breakdown: "fut（将要）+ ure（名词）→ 将来；face the future = 面对未来",
      trap: "前半段是 f-u（不是 fou），后半段是 -ture。",
      backup: "tomorrow"
    },
    "guidance": {
      word: "guidance",
      phonetic: "/ˈɡaɪdns/",
      syllables: "gui · dance",
      zh: "n. 指导，引导",
      homophone: "谐音「改等死」：有了老师【指导】，不用呆等死记硬背啦！",
      breakdown: "guide（向导/指导，去 e）+ ance（名词后缀）→ 指导",
      trap: "guide 必须去掉 e 再加 ance！g-u-i-d-a-n-c-e。",
      backup: "help / advice"
    },
    "hand": {
      word: "hand",
      phonetic: "/hænd/",
      syllables: "hand",
      zh: "n. 一方面（On one hand / On the other hand）",
      homophone: "谐音「喊的」：左手右手各喊一边，On one 【hand】... On the other 【hand】...",
      breakdown: "原意“手”，左手“一方面”，另一只手“另一方面”。",
      trap: "单数 hand，不要加 s。",
      backup: "side"
    },
    "handle": {
      word: "handle",
      phonetic: "/ˈhændl/",
      syllables: "han · dle",
      zh: "v. 处理，应对",
      homophone: "谐音「喊豆」：用手(hand)把撒了一地的豆子【处理】好。",
      breakdown: "hand（手）+ le（反复动作）→ 用手操持 = 处理（handle relationships 处理关系）",
      trap: "结尾是 -dle（d-l-e），别写成 handel。",
      backup: "deal with"
    },
    "harmful": {
      word: "harmful",
      phonetic: "/ˈhɑːmfl/",
      syllables: "harm · ful",
      zh: "adj. 有害的",
      homophone: "谐音「哈姆佛」：遇到纯坏事，就换上【harmful】，充满伤害(harm)。",
      breakdown: "harm（伤害）+ ful（充满……的）→ 有害的",
      trap: "后缀 -ful 永远只有 1 个 l！",
      backup: "bad"
    },
    "harmonious": {
      word: "harmonious",
      phonetic: "/hɑːˈməʊniəs/",
      syllables: "har · mo · ni · ous",
      zh: "adj. 和谐的，融洽的",
      homophone: "谐音「哈猫你饿死」：大家一起“哈猫”不抢食，这就是【和谐的】社会。",
      breakdown: "harmony（和谐，改 y 为 i）+ ous（形容词）→ 和谐的",
      trap: "中间 y 必须变 i：h-a-r-m-o-n-i-o-u-s。",
      backup: "peaceful / friendly"
    },
    "has": {
      word: "has",
      phonetic: "/hæz/",
      syllables: "has",
      zh: "v. 有；已经（have 的三单）",
      homophone: "谐音「哈死」：单数主语（如 it / everything）配【has】。",
      breakdown: "have 的第三人称单数形式；has become = 已经变得。",
      trap: "everything / this issue 后必须用 has，不能用 have。",
      backup: "owns"
    },
    "have": {
      word: "have",
      phonetic: "/hæv/",
      syllables: "have",
      zh: "v. 有，拥有",
      homophone: "谐音「海夫」：大海里有【拥有】数不清的宝藏。",
      breakdown: "will have negative impacts = 将会产生负面影响。",
      trap: "will / should 等情态动词后面用原形 have。",
      backup: "own"
    },
    "help": {
      word: "help",
      phonetic: "/help/",
      syllables: "help",
      zh: "v. 帮助",
      homophone: "谐音「海尔普」：找海尔普【帮忙】，help sb (to) do sth。",
      breakdown: "h-e-l-p，help people enjoy = 帮助人们享受。",
      trap: "help sb do sth 中间的 to 可省。",
      backup: "assist"
    },
    "hold": {
      word: "hold",
      phonetic: "/həʊld/",
      syllables: "hold",
      zh: "v. 持有，抱有（hold the opposite view）",
      homophone: "谐音「厚德」：厚德载物，手里稳稳【握着/持有】自己的观点。",
      breakdown: "h + old → 握住老观点不放 = 持有（观点）",
      trap: "固定搭配：hold the opposite view（持相反观点）。",
      backup: "have / keep"
    },
    "impacts": {
      word: "impacts",
      phonetic: "/ˈɪmpækts/",
      syllables: "im · pacts",
      zh: "n. 影响，冲击（复数）",
      homophone: "谐音「硬拍客」：硬生生拍过来的力量 = 冲击/【影响】。",
      breakdown: "im（向内）+ pact（压紧/撞击）+ s（复数）→ 撞击到心里 = 影响",
      trap: "模板中用复数 negative impacts，别漏了词尾 s。",
      backup: "effects"
    },
    "important": {
      word: "important",
      phonetic: "/ɪmˈpɔːtnt/",
      syllables: "im · por · tant",
      zh: "adj. 重要的",
      homophone: "谐音「硬破天」：这件事【重要】到要硬破天了！",
      breakdown: "im（向内）+ port（港口/搬运）+ ant → 必须搬进港口的 = 重要的",
      trap: "结尾是 -tant（t-a-n-t），不是 -tent。",
      backup: "key / vital"
    },
    "in": {
      word: "in",
      phonetic: "/ɪn/",
      syllables: "in",
      zh: "prep. 在……里面；以……方式",
      homophone: "谐音「引」：引到【里面】去。",
      breakdown: "in addition（此外），in response to（针对），in a ... way（以……方式）。",
      trap: "短介词，注意固定搭配。",
      backup: ""
    },
    "increasingly": {
      word: "increasingly",
      phonetic: "/ɪnˈkriːsɪŋli/",
      syllables: "in · creas · ing · ly",
      zh: "adv. 日益地，越来越",
      homophone: "谐音「硬克瑞斯林」：成绩硬是每天往上涨 = 【越来越】。",
      breakdown: "in（向）+ crease（增长，increase 去 e）+ ing + ly → 越来越多地",
      trap: "高频长词！increase 去 e 加 ing 再加 ly：i-n-c-r-e-a-s-i-n-g-l-y。",
      backup: "more and more"
    },
    "insist": {
      word: "insist",
      phonetic: "/ɪnˈsɪst/",
      syllables: "in · sist",
      zh: "v. 坚称，坚持认为",
      homophone: "谐音「硬死死」：双脚硬死死站在原地不肯让步 = 【坚称/坚持】。",
      breakdown: "in（在……上）+ sist（站立）→ 一直站着不退 = 坚持/坚称",
      trap: "后面接 that 从句时不用加 on，直接 insist that。",
      backup: "say / think"
    },
    "interpersonal": {
      word: "interpersonal",
      phonetic: "/ˌɪntəˈpɜːsənl/",
      syllables: "in · ter · per · son · al",
      zh: "adj. 人际的，人与人之间的",
      homophone: "谐音「硬特·个人(person)」：把两个“个人”硬连在一起 = 【人际的】。",
      breakdown: "inter（在……之间）+ person（人）+ al（形容词）→ 人与人之间的",
      trap: "拆成 inter + person + al 三块秒拼！",
      backup: "social"
    },
    "is": {
      word: "is",
      phonetic: "/ɪz/",
      syllables: "is",
      zh: "v. 是（be 动词第三人称单数）",
      homophone: "谐音「一字」：就记住一个单数“is”。",
      breakdown: "there is no doubt / this practice is beneficial。",
      trap: "单数主语用 is。",
      backup: ""
    },
    "issue": {
      word: "issue",
      phonetic: "/ˈɪʃuː/",
      syllables: "is · sue",
      zh: "n. 问题，议题",
      homophone: "谐音「一休」：聪明的一休每天都在思考各种【问题/议题】。",
      breakdown: "is + sue → 双写 s，结尾是 ue（i-s-s-u-e）。",
      trap: "双写 s，结尾是 ue，别漏掉 s 或 u。",
      backup: "problem / topic"
    },
    "it": {
      word: "it",
      phonetic: "/ɪt/",
      syllables: "it",
      zh: "pron. 它（代指前文主题）",
      homophone: "谐音「一特」：就指前面说过的那个东西。",
      breakdown: "万能代词，考场忘了主题词怎么写就用 it 或 this practice。",
      trap: "注意不要和 it's（it is）混淆。",
      backup: "this"
    },
    "it's": {
      word: "it's",
      phonetic: "/ɪts/",
      syllables: "it's",
      zh: "abbr. 它是（= it is）",
      homophone: "谐音「一字」：it is 合体缩写，中间加撇号。",
      breakdown: "it + is 的缩写；It's quite natural for us to...（对我们来说很自然……）。",
      trap: "有撇号 it's = it is；没撇号 its = 它的。",
      backup: "It is"
    },
    "just": {
      word: "just",
      phonetic: "/dʒʌst/",
      syllables: "just",
      zh: "adv. 恰好，简直（just like 就像）",
      homophone: "谐音「扎斯特」：简直(【just】)像扎了一针一样精准。",
      breakdown: "just like a window = 简直就像一扇窗。",
      trap: "j-u-s-t，很简单。",
      backup: "really"
    },
    "knowledge": {
      word: "knowledge",
      phonetic: "/ˈnɒlɪdʒ/",
      syllables: "know · ledge",
      zh: "n. 知识，学问",
      homophone: "谐音「闹累极」：天天“闹着学得累极了”，才攒下满脑子【知识】。",
      breakdown: "know（知道）+ ledge（架子/边）→ 知道并放在脑子架子上的 = 知识",
      trap: "know 后面接 l-e-d-g-e，中间的 d 不发音但不能漏！不可数名词不加 s。",
      backup: "skills"
    },
    "last": {
      word: "last",
      phonetic: "/lɑːst/",
      syllables: "last",
      zh: "adv./adj. 最后（Last but not least）",
      homophone: "谐音「拉斯特」：拉到最后一位的就是【last】。",
      breakdown: "l-a-s-t，固定搭配 Last but not least（最后但同样重要的是）。",
      trap: "别写成 least（least 是“最少”，两个词都在第 13 句开头！）。",
      backup: "finally"
    },
    "learn": {
      word: "learn",
      phonetic: "/lɜːn/",
      syllables: "learn",
      zh: "v. 学习，学会",
      homophone: "谐音「愣」：一直发愣可学不会，要专心【学习】。",
      breakdown: "l + ear（耳朵）+ n → 用耳朵认真听 = 学习",
      trap: "中间有 ear（耳朵）：l-e-a-r-n。",
      backup: "study"
    },
    "least": {
      word: "least",
      phonetic: "/liːst/",
      syllables: "least",
      zh: "adj./adv. 最少的（Last but not least）",
      homophone: "谐音「累死他」：做【最少】的活还喊“累死他”。",
      breakdown: "little 的最高级，固定句型：Last but not least。",
      trap: "中间是 ea：l-e-a-s-t，别和 last 混写。",
      backup: "smallest"
    },
    "leveraging": {
      word: "leveraging",
      phonetic: "/ˈlevərɪdʒɪŋ/",
      syllables: "lev · er · ag · ing",
      zh: "v. 充分利用，发挥（动名词）",
      homophone: "谐音「来个杠杆」：用“杠杆(lever)”轻轻一撬，就能【充分发挥】大作用！",
      breakdown: "lever（杠杆）+ ag(e)（动词化去 e）+ ing → 用杠杆撬动 = 充分利用",
      trap: "原形 leverage 去 e 加 ing：l-e-v-e-r-a-g-i-n-g。",
      backup: "using"
    },
    "life": {
      word: "life",
      phonetic: "/laɪf/",
      syllables: "life",
      zh: "n. 生活，生命",
      homophone: "谐音「来福」：祝你【生活】幸福来福！",
      breakdown: "l-i-f-e，daily life（日常生活），better life（更好的生活）。",
      trap: "名词拼写是 life（f）；动词“居住/生活”才是 live（v）。",
      backup: "living"
    },
    "like": {
      word: "like",
      phonetic: "/laɪk/",
      syllables: "like",
      zh: "prep. 像……一样",
      homophone: "谐音「莱克」：就像(【like】)一扇窗。",
      breakdown: "just like a window = 就像一扇窗。",
      trap: "此处是介词“像”，不是动词“喜欢”。",
      backup: "as"
    },
    "long": {
      word: "long",
      phonetic: "/lɒŋ/",
      syllables: "long",
      zh: "adj. 长的（in the long run 从长远来看）",
      homophone: "谐音「龙」：中国龙的身子很【长】。",
      breakdown: "固定短语：in the long run（从长远来看）。",
      trap: "搭配 run 用 in the long run。",
      backup: "far"
    },
    "making": {
      word: "making",
      phonetic: "/ˈmeɪkɪŋ/",
      syllables: "mak · ing",
      zh: "v. 使，让（现在分词作结果状语）",
      homophone: "谐音「妹坑」：妹子做蛋糕(make)，【使得】生活更甜。",
      breakdown: "make（使/制作，去 e）+ ing → making our life better（让生活更好）",
      trap: "make 必须去掉哑巴 e 再加 ing：m-a-k-i-n-g！",
      backup: "letting"
    },
    "management": {
      word: "management",
      phonetic: "/ˈmænɪdʒmənt/",
      syllables: "man · age · ment",
      zh: "n. 管理，经营",
      homophone: "谐音「慢你治门特」：把人(man)管住(age)，慢慢治理好 = 【管理】。",
      breakdown: "manage（管理，注意保留 e！）+ ment → management",
      trap: "重要对比：development 不保留 e，但 management 必须保留 e！m-a-n-a-g-e-m-e-n-t。",
      backup: "control / rules"
    },
    "many": {
      word: "many",
      phonetic: "/ˈmeni/",
      syllables: "man · y",
      zh: "adj. 许多的（后接可数名词复数）",
      homophone: "谐音「买腻」：东西太【多】了，买都买腻了。",
      breakdown: "man + y → 许多人 = 许多（many advantages 许多优点）。",
      trap: "后面名词记得加 s。",
      backup: "a lot of"
    },
    "matter": {
      word: "matter",
      phonetic: "/ˈmætə(r)/",
      syllables: "mat · ter",
      zh: "n. 事情，问题（on this matter）",
      homophone: "谐音「卖特」：卖特产这件【事情】很重要。",
      breakdown: "mat + t + er → 双写 t（on this matter = 关于这件事）。",
      trap: "中间双写 t：m-a-t-t-e-r。",
      backup: "issue / topic"
    },
    "meaningful": {
      word: "meaningful",
      phonetic: "/ˈmiːnɪŋfl/",
      syllables: "mean · ing · ful",
      zh: "adj. 有意义的",
      homophone: "谐音「咪你福」：生活充满意义(meaning)，满满都是福(ful) = 【有意义的】。",
      breakdown: "mean（意思）+ ing（名词意义）+ ful（充满）→ 充满意义的",
      trap: "词尾 ful 只有一个 l：m-e-a-n-i-n-g-f-u-l。",
      backup: "great / rich"
    },
    "measures": {
      word: "measures",
      phonetic: "/ˈmeʒəz/",
      syllables: "mea · sures",
      zh: "n. 措施，办法（复数）",
      homophone: "谐音「买这儿死」：快买这儿的防晒【措施】，不然晒死！",
      breakdown: "mea + sure（肯定/安全）+ s → 确保安全的做法 = 措施",
      trap: "take ... measures 常用复数；注意中间是 ea 不是 e：m-e-a-s-u-r-e-s。",
      backup: "steps / ways"
    },
    "more": {
      word: "more",
      phonetic: "/mɔː(r)/",
      syllables: "more",
      zh: "adv./adj. 更加，更多的",
      homophone: "谐音「莫」：莫贪多，【更加】努力就好。",
      breakdown: "多音节形容词比较级前缀：more convenient / more harmonious / more meaningful。",
      trap: "结尾有 e：m-o-r-e。",
      backup: "much"
    },
    "most": {
      word: "most",
      phonetic: "/məʊst/",
      syllables: "most",
      zh: "adj./pron. 大多数的",
      homophone: "谐音「莫斯特」：【大多数】人都喜欢。",
      breakdown: "most people = 大多数人。",
      trap: "不要加 the，直接说 most people。",
      backup: "many"
    },
    "my": {
      word: "my",
      phonetic: "/maɪ/",
      syllables: "my",
      zh: "pron. 我的",
      homophone: "谐音「麦」：我拿的麦，【我的】观点。",
      breakdown: "my perspective = 我的观点。",
      trap: "别写成 me。",
      backup: "our"
    },
    "natural": {
      word: "natural",
      phonetic: "/ˈnætʃrəl/",
      syllables: "nat · u · ral",
      zh: "adj. 自然的，合乎情理的",
      homophone: "谐音「哪出肉」：大自然本来就是最【自然】的，哪出肉哪长草。",
      breakdown: "nature（自然，去 e）+ al（形容词）→ 自然的",
      trap: "nature 去掉 e 再加 al：n-a-t-u-r-a-l。",
      backup: "normal"
    },
    "necessary": {
      word: "necessary",
      phonetic: "/ˈnesəsəri/",
      syllables: "nec · es · sary",
      zh: "adj. 必要的，必需的",
      homophone: "口诀「一件衬衫(1个c)两个袖子(2个s)」：出门穿衬衫是【必要的】！",
      breakdown: "ne + c（1个）+ es + s（2个）+ ary → 1c 2s 黄金口诀永不错",
      trap: "四级第一高频拼写雷区！1 个 c，2 个 s：n-e-c-e-s-s-a-r-y。",
      backup: "needed"
    },
    "negative": {
      word: "negative",
      phonetic: "/ˈneɡətɪv/",
      syllables: "neg · a · tive",
      zh: "adj. 消极的，负面的",
      homophone: "谐音「哪个踢我」：哪个踢我一脚，真带来【负面】心情！",
      breakdown: "neg（否定/拒绝）+ a + tive（形容词）→ 负面的",
      trap: "中间连接字母是 a（不是 i）：n-e-g-a-t-i-v-e。",
      backup: "bad / harmful"
    },
    "new": {
      word: "new",
      phonetic: "/njuː/",
      syllables: "new",
      zh: "adj. 新的",
      homophone: "谐音「牛」：买了个【新】手机，真牛！",
      breakdown: "a new world = 一个新世界。",
      trap: "别写成 now（现在）。",
      backup: "fresh"
    },
    "no": {
      word: "no",
      phonetic: "/nəʊ/",
      syllables: "no",
      zh: "det. 没有（there is no doubt）",
      homophone: "谐音「诺」：说“No”就是没有。",
      breakdown: "there is no doubt that = 毫无疑问（没有怀疑）。",
      trap: "no 后直接接名词 doubt。",
      backup: "not any"
    },
    "not": {
      word: "not",
      phonetic: "/nɒt/",
      syllables: "not",
      zh: "adv. 不，并非",
      homophone: "谐音「闹特」：不要(【not】)闹太特。",
      breakdown: "Last but not least = 最后但并非最不重要。",
      trap: "n-o-t。",
      backup: ""
    },
    "of": {
      word: "of",
      phonetic: "/əv/",
      syllables: "of",
      zh: "prep. ……的",
      homophone: "谐音「奥夫」：A of B = B 的 A。",
      breakdown: "of society / pros and cons of / First of all / Of course。",
      trap: "只有一个 f，别写成 off。",
      backup: ""
    },
    "offering": {
      word: "offering",
      phonetic: "/ˈɒfərɪŋ/",
      syllables: "of · fer · ing",
      zh: "v. 提供（动名词）",
      homophone: "谐音「奥佛林」：收到好公司 offer，就是别人给你【提供】机会。",
      breakdown: "offer（提供）+ ing → 重音在首音节，不双写 r！",
      trap: "双写 f，但千万别双写 r：o-f-f-e-r-i-n-g。",
      backup: "giving"
    },
    "on": {
      word: "on",
      phonetic: "/ɒn/",
      syllables: "on",
      zh: "prep. 关于；在……上",
      homophone: "谐音「昂」：昂首站在上面(on)。",
      breakdown: "on this matter（关于此事），On one hand / On the other hand。",
      trap: "固定搭配：Based on（基于）。",
      backup: "about"
    },
    "one": {
      word: "one",
      phonetic: "/wʌn/",
      syllables: "one",
      zh: "num. 一（On one hand 一方面）",
      homophone: "谐音「万」：一就是万的起点，On 【one】 hand。",
      breakdown: "On one hand ... On the other hand（一方面……另一方面）。",
      trap: "o-n-e。",
      backup: ""
    },
    "opening": {
      word: "opening",
      phonetic: "/ˈəʊpənɪŋ/",
      syllables: "o · pen · ing",
      zh: "v. 打开（现在分词）",
      homophone: "谐音「欧喷宁」：打开(open)窗户，欧喷清新的空气进来。",
      breakdown: "open（打开）+ ing → 直接加 ing，不双写 n！",
      trap: "只写一个 n：o-p-e-n-i-n-g。",
      backup: "showing"
    },
    "opposite": {
      word: "opposite",
      phonetic: "/ˈɒpəzɪt/",
      syllables: "op · po · site",
      zh: "adj. 相反的，对立的",
      homophone: "谐音「奥跑贼特」：两人朝着【相反】方向各自跑开，就像对立面。",
      breakdown: "op（对着）+ po（放）+ site（位置）→ 放在对着的位置 = 相反的",
      trap: "双写 p：o-p-p-o-s-i-t-e，结尾是 site（位置）。",
      backup: "different"
    },
    "other": {
      word: "other",
      phonetic: "/ˈʌðə(r)/",
      syllables: "oth · er",
      zh: "adj. 另一边的（On the other hand）",
      homophone: "谐音「阿瑟」：另一只手。",
      breakdown: "On the other hand = 另一方面（固定两只手里的另一只，前面加 the）。",
      trap: "On the other hand 中间的 the 不能丢！",
      backup: "another"
    },
    "others": {
      word: "others",
      phonetic: "/ˈʌðəz/",
      syllables: "oth · ers",
      zh: "pron. 其他人，别人",
      homophone: "谐音「阿瑟斯」：除了自己以外的【其他人】。",
      breakdown: "other + s → 泛指其他人（help others 帮助他人）。",
      trap: "后面不再接名词时，直接用复数 others。",
      backup: "other people"
    },
    "our": {
      word: "our",
      phonetic: "/ˈaʊə(r)/",
      syllables: "our",
      zh: "pron. 我们的",
      homophone: "谐音「奥尔」：【我们的】生活 our life。",
      breakdown: "our daily life / our life。",
      trap: "别写成 are 或 hour。",
      backup: ""
    },
    "participate": {
      word: "participate",
      phonetic: "/pɑːˈtɪsɪpeɪt/",
      syllables: "par · ti · ci · pate",
      zh: "v. 参与，参加",
      homophone: "谐音「怕踢死佩特」：别怕被踢出派对(party)，勇敢【参与】进去！",
      breakdown: "part（部分）+ i + cip（拿/抓）+ ate → 抓一份进来 = 参与",
      trap: "高频长词！按四段记：par - ti - ci - pate（中间是 ci 不是 si）。",
      backup: "join / take part"
    },
    "people": {
      word: "people",
      phonetic: "/ˈpiːpl/",
      syllables: "peo · ple",
      zh: "n. 人们",
      homophone: "谐音「皮剖」：大街上全是【人们】。",
      breakdown: "peo + ple → 中间是 eo（p-e-o-p-l-e）。",
      trap: "单复同形，本身就是复数概念，不要加 s（除非表“民族”）。",
      backup: "persons"
    },
    "perspective": {
      word: "perspective",
      phonetic: "/pəˈspektɪv/",
      syllables: "per · spec · tive",
      zh: "n. 观点，视角，看法",
      homophone: "谐音「怕死派克踢福」：换个【视角】看问题，就不怕了。",
      breakdown: "per（穿透）+ spect（看）+ ive（名词）→ 看穿事物的角度 = 观点/视角",
      trap: "per + spec + tive，三块拼写很规律，别漏掉 c。",
      backup: "view / opinion"
    },
    "ponder": {
      word: "ponder",
      phonetic: "/ˈpɒndə(r)/",
      syllables: "pon · der",
      zh: "v. 仔细思考，沉思",
      homophone: "谐音「胖的 / 盘算的」：胖的人每天都在【仔细思考】晚饭吃啥，心里反复盘算。",
      breakdown: "pon（放/称重）+ der → 放在心上掂量 = 仔细思考",
      trap: "p-o-n-d-e-r，中间是 o 不是 a。",
      backup: "think about"
    },
    "positive": {
      word: "positive",
      phonetic: "/ˈpɒzətɪv/",
      syllables: "pos · i · tive",
      zh: "adj. 积极的，正面的",
      homophone: "谐音「跑贼提福」：心态【积极】向上，每天摆好 pose 迎接福气！",
      breakdown: "pos（放/摆）+ i + tive → 摆在明面上的 = 积极的/肯定的",
      trap: "只有一个 s：p-o-s-i-t-i-v-e。",
      backup: "good"
    },
    "practice": {
      word: "practice",
      phonetic: "/ˈpræktɪs/",
      syllables: "prac · tice",
      zh: "n. 做法，惯例（this practice）",
      homophone: "谐音「扑来克踢死」：反复练习就会变成一种常规【做法】。",
      breakdown: "prac（做）+ tice（名词）→ 日常做的事 = 做法/实践",
      trap: "美式名词动词都用 c（-tice），模板里用 practice 稳妥不扣分。",
      backup: "way / action"
    },
    "practices": {
      word: "practices",
      phonetic: "/ˈpræktɪsɪz/",
      syllables: "prac · ti · ces",
      zh: "n. 做法，管理方式（复数）",
      homophone: "谐音「扑来克踢死兹」：多种管理【做法】加个 s。",
      breakdown: "practice + s → management practices（管理做法）",
      trap: "直接加 s。",
      backup: "ways"
    },
    "pressure": {
      word: "pressure",
      phonetic: "/ˈpreʃə(r)/",
      syllables: "pres · sure",
      zh: "n. 压力，负担",
      homophone: "谐音「扑热雪」：大雪扑下来压在屋顶，带来巨大【压力】。",
      breakdown: "press（按压）+ ure（名词）→ 一直按着你 = 压力",
      trap: "press 双写 s，所以 pressure 也有两个 s：p-r-e-s-s-u-r-e。",
      backup: "stress"
    },
    "proactive": {
      word: "proactive",
      phonetic: "/ˌprəʊˈæktɪv/",
      syllables: "pro · ac · tive",
      zh: "adj. 积极主动的，前瞻性的",
      homophone: "谐音「破爱克踢福」：像 Pro 专业版一样【主动】出击解决问题！",
      breakdown: "pro（向前）+ active（积极的）→ 主动往前冲的 = 积极主动的",
      trap: "pro + active 直接连写，考场真忘了就写 positive 或 active。",
      backup: "active / positive"
    },
    "problems": {
      word: "problems",
      phonetic: "/ˈprɒbləmz/",
      syllables: "prob · lems",
      zh: "n. 问题，麻烦（复数）",
      homophone: "谐音「破布勒母」：破布勒住脖子，惹出大【问题】。",
      breakdown: "pro（向前）+ blem（扔）+ s → 扔到你面前的难题 = 问题",
      trap: "some / solve 后面接复数 problems。",
      backup: "issues"
    },
    "pros": {
      word: "pros",
      phonetic: "/prəʊz/",
      syllables: "pros",
      zh: "n. 优点，正面理由（pros and cons）",
      homophone: "谐音「Pro 版」：买手机买 Pro 版肯定是因为【优点】多！",
      breakdown: "pro（赞成/正向）+ s → 正面理由（pros and cons 利与弊）",
      trap: "记住 pros and cons 两头都带 s。",
      backup: "advantages"
    },
    "provide": {
      word: "provide",
      phonetic: "/prəˈvaɪd/",
      syllables: "pro · vide",
      zh: "v. 提供，供给",
      homophone: "谐音「破外得」：提前(pro)看到(vid)你需要什么，就给你【提供】什么。",
      breakdown: "pro（提前）+ vide（看）→ 提前预备好给别人 = 提供",
      trap: "结尾是 -vide（v-i-d-e），和 video 同源。",
      backup: "give / offer"
    },
    "quite": {
      word: "quite",
      phonetic: "/kwaɪt/",
      syllables: "quite",
      zh: "adv. 相当，十分（quite natural）",
      homophone: "谐音「快特」：长得快又特别自然，【相当】不错！",
      breakdown: "qu + i + t + e → e 在最外面！（对比 quiet 安静：e 在里面不吵闹）",
      trap: "极易混词！quite（相当）e 在外；quiet（安静）e 在内。",
      backup: "very"
    },
    "rapid": {
      word: "rapid",
      phonetic: "/ˈræpɪd/",
      syllables: "rap · id",
      zh: "adj. 快速的，迅速的",
      homophone: "谐音「瑞派得」：说 Rap 嘴速特别【快】！",
      breakdown: "rap（快说/抢）+ id（形容词）→ 迅速的（rapid development 快速发展）",
      trap: "只有一个 p：r-a-p-i-d。",
      backup: "fast / quick"
    },
    "rational": {
      word: "rational",
      phonetic: "/ˈræʃnəl/",
      syllables: "ra · tion · al",
      zh: "adj. 理性的，合理的",
      homophone: "谐音「瑞神闹」：就算再闹也要讲道理，保持【理性】。",
      breakdown: "ratio（比率/推理）+ n + al → 有推理依据的 = 理性的",
      trap: "ration + al，比 national 少一个 n（开头是 r）。",
      backup: "wise / calm"
    },
    "reasons": {
      word: "reasons",
      phonetic: "/ˈriːznz/",
      syllables: "rea · sons",
      zh: "n. 理由，原因（复数）",
      homophone: "谐音「瑞森斯」：要给出好几个【理由】才能说服人。",
      breakdown: "reason（原因）+ s → The following reasons（以下理由）",
      trap: "后面谓语是 can account for，the following reasons 记得加 s。",
      backup: "causes"
    },
    "relationships": {
      word: "relationships",
      phonetic: "/rɪˈleɪʃnʃɪps/",
      syllables: "re · la · tion · ships",
      zh: "n. 人际关系（复数）",
      homophone: "谐音「瑞雷神船」：关系(relation)就像一条大船(ship)，一起乘风破浪 = 【关系】。",
      breakdown: "relation（关系）+ ship（船/状态）+ s → 关系",
      trap: "长词按 relation + ship + s 三段拼，不丢一个字母。",
      backup: "ties"
    },
    "relevant": {
      word: "relevant",
      phonetic: "/ˈreləvənt/",
      syllables: "rel · e · vant",
      zh: "adj. 相关的，有关的",
      homophone: "谐音「瑞勒万特」：这事和一万个部门都【相关】（relevant authorities）。",
      breakdown: "re + lev（举起/关联）+ ant → 互相牵连的 = 相关的",
      trap: "注意中间是 e 不是 a：r-e-l-e-v-a-n-t。",
      backup: "related"
    },
    "response": {
      word: "response",
      phonetic: "/rɪˈspɒns/",
      syllables: "re · sponse",
      zh: "n. 回应，应对（in response to）",
      homophone: "谐音「瑞斯胖死」：别人喊你，你得给个【回应】啊！",
      breakdown: "re（回）+ sponse（承诺/回答）→ 回答回去 = 回应",
      trap: "名词结尾是 -se（response），动词 respond 才是 -d。",
      backup: "reply / answer"
    },
    "role": {
      word: "role",
      phonetic: "/rəʊl/",
      syllables: "role",
      zh: "n. 作用，角色（the positive role of）",
      homophone: "谐音「肉」：扮演核心【角色】就要扛起大肉盾。",
      breakdown: "r-o-l-e，固定搭配：the positive role of（……的积极作用）。",
      trap: "别写成 rule（规则）。",
      backup: "part"
    },
    "rules": {
      word: "rules",
      phonetic: "/ruːlz/",
      syllables: "rules",
      zh: "n. 规则，制度（复数）",
      homophone: "谐音「如尔斯」：一切都要按照【规则】来。",
      breakdown: "rule + s → clear rules（清晰的规则）",
      trap: "注意不要和 role 混淆。",
      backup: "laws"
    },
    "run": {
      word: "run",
      phonetic: "/rʌn/",
      syllables: "run",
      zh: "n. 时期，过程（in the long run 从长远来看）",
      homophone: "谐音「软」：长跑(long 【run】)跑久了腿会软，但【从长远来看】值得。",
      breakdown: "in the long run = 跑得长远 = 从长远来看。",
      trap: "固定搭配：in the long run。",
      backup: "term"
    },
    "should": {
      word: "should",
      phonetic: "/ʃʊd/",
      syllables: "should",
      zh: "modal v. 应该，应当",
      homophone: "谐音「舒德」：舒舒服服讲道德，咱们【应该】这样做。",
      breakdown: "sh + ould（和 would / could 兄弟同款后缀 -ould）。",
      trap: "中间有不发音的 l：s-h-o-u-l-d。",
      backup: "need to"
    },
    "sides": {
      word: "sides",
      phonetic: "/saɪdz/",
      syllables: "sides",
      zh: "n. 方面，侧面（two sides 两面性）",
      homophone: "谐音「赛兹」：硬币都有正反两【面】(two 【sides】)。",
      breakdown: "side + s；金句：everything has two sides（凡事都有两面性）。",
      trap: "two 后面记得加 s：sides。",
      backup: "parts"
    },
    "so": {
      word: "so",
      phonetic: "/səʊ/",
      syllables: "so",
      zh: "conj. 因此，所以",
      homophone: "谐音「搜」：因为前面说清楚了，【所以】搜一下结论。",
      breakdown: "s-o，连接因果结果。",
      trap: "英文里 because 和 so 不能同时用在一个句子里，模板第 14 句单用 so 很安全。",
      backup: "thus"
    },
    "society": {
      word: "society",
      phonetic: "/səˈsaɪəti/",
      syllables: "so · ci · e · ty",
      zh: "n. 社会",
      homophone: "谐音「搜赛额提」：在【社会】上搜一搜，大家都很体面。",
      breakdown: "soci（同伴/结交）+ ety（名词）→ 人们结伴生活的地方 = 社会",
      trap: "必考坑：中间是 c-i-e-t-y（i 在 e 前面），别写成 soceity！",
      backup: "world"
    },
    "solve": {
      word: "solve",
      phonetic: "/sɒlv/",
      syllables: "solve",
      zh: "v. 解决，解答",
      homophone: "谐音「扫福」：把困难像扫地一样扫除 = 【解决】。",
      breakdown: "sol（松开）+ ve → 把死结解开 = 解决（solve problems 解决问题）",
      trap: "结尾是 -lve（s-o-l-v-e）。",
      backup: "fix"
    },
    "some": {
      word: "some",
      phonetic: "/sʌm/",
      syllables: "some",
      zh: "det. 一些，有些",
      homophone: "谐音「萨姆」：有些(【some】)人持相反观点。",
      breakdown: "some people（有些人），some problems（一些问题）。",
      trap: "结尾有 e：s-o-m-e。",
      backup: "a few"
    },
    "support": {
      word: "support",
      phonetic: "/səˈpɔːt/",
      syllables: "sup · port",
      zh: "n./v. 支持，支撑",
      homophone: "谐音「撒破特」：就算摔破了也特地在下面托住你 = 【支持】。",
      breakdown: "sup（在下面）+ port（扛/运）→ 在下面扛着你 = 支持",
      trap: "双写 p：s-u-p-p-o-r-t，不可数名词不加 s。",
      backup: "help"
    },
    "take": {
      word: "take",
      phonetic: "/teɪk/",
      syllables: "take",
      zh: "v. 采取（take measures 采取措施）",
      homophone: "谐音「忒可」：采取措施(【take】 measures)忒靠谱！",
      breakdown: "固定搭配：take proactive and effective measures（采取积极有效措施）。",
      trap: "采取措施固定动词用 take。",
      backup: "use"
    },
    "that": {
      word: "that",
      phonetic: "/ðæt/",
      syllables: "that",
      zh: "conj./pron. 那个；（引导从句，无实义）",
      homophone: "谐音「扎特」：连接前后句子的螺丝钉。",
      breakdown: "there is no doubt that / They insist that。",
      trap: "引导同位语/宾语从句时别漏掉。",
      backup: ""
    },
    "the": {
      word: "the",
      phonetic: "/ðə/",
      syllables: "the",
      zh: "art. 这，那（定冠词）",
      homophone: "谐音「的/得」：特指某样东西。",
      breakdown: "最常用定冠词。",
      trap: "固定短语中别漏：On the other hand / in the long run。",
      backup: ""
    },
    "their": {
      word: "their",
      phonetic: "/ðeə(r)/",
      syllables: "their",
      zh: "pron. 他们的",
      homophone: "谐音「在那儿」：看“他们(they)”的(r)东西都在那儿。",
      breakdown: "they 的形容词性物主代词，后接名词（their management practices）。",
      trap: "千万别和 there（那里）写混！their 里面有 i（我/人）。",
      backup: ""
    },
    "there": {
      word: "there",
      phonetic: "/ðeə(r)/",
      syllables: "there",
      zh: "adv. 那里（there is 有）",
      homophone: "谐音「这儿/那儿」：here（这里）前面加个 t 就是【there（那里）】！",
      breakdown: "t + here（这里）→ 那里；there is no doubt = 毫无疑问。",
      trap: "记住 t + here = there，就不会错写成 their。",
      backup: ""
    },
    "thereby": {
      word: "thereby",
      phonetic: "/ˌðeəˈbaɪ/",
      syllables: "there · by",
      zh: "adv. 从而，因此",
      homophone: "谐音「贼白」：用了高级词【thereby】，阅卷老师一眼就看明白，从而给高分！",
      breakdown: "there（那）+ by（通过）→ 通过那样做 = 从而",
      trap: "两词合写成一个词，后面常接 doing（如 thereby fully leveraging）。",
      backup: "so / thus"
    },
    "they": {
      word: "they",
      phonetic: "/ðeɪ/",
      syllables: "they",
      zh: "pron. 他们",
      homophone: "谐音「贼」：他们(【they】)坚持认为……",
      breakdown: "They insist that = 他们坚称。",
      trap: "t-h-e-y。",
      backup: ""
    },
    "think": {
      word: "think",
      phonetic: "/θɪŋk/",
      syllables: "think",
      zh: "v. 认为，想",
      homophone: "谐音「辛克」：辛苦地克制自己去【思考】。",
      breakdown: "th + ink（墨水）→ 动笔墨去想 = 思考/认为",
      trap: "别写成 thing（事情）。",
      backup: "believe"
    },
    "this": {
      word: "this",
      phonetic: "/ðɪs/",
      syllables: "this",
      zh: "pron./det. 这，这个",
      homophone: "谐音「提思」：就指眼前提到的【这个】。",
      breakdown: "this issue / this practice。",
      trap: "单数用 this，复数才是 these。",
      backup: "it"
    },
    "through": {
      word: "through",
      phonetic: "/θruː/",
      syllables: "through",
      zh: "prep. 通过，穿过",
      homophone: "口诀：比 though 多了一根“r”管子穿过去 = 【通过】！",
      breakdown: "th + r（管子）+ ough → 穿过管子 = 通过（through which 通过它）",
      trap: "高频漏字母词：t-h-r-o-u-g-h，千万别漏掉 r！",
      backup: "by"
    },
    "to": {
      word: "to",
      phonetic: "/tuː/",
      syllables: "to",
      zh: "prep./part. 到，向；不定式符号",
      homophone: "谐音「图」：奔向目标去。",
      breakdown: "in response to（针对），bring pressure to（给……带来压力）。",
      trap: "别写成 too（也）或 two（二）。",
      backup: ""
    },
    "treat": {
      word: "treat",
      phonetic: "/triːt/",
      syllables: "treat",
      zh: "v. 对待，处理",
      homophone: "谐音「锤他」：就算想锤他，也要理性【对待】问题（treat this issue）。",
      breakdown: "t + reat → 面对面去【对待】（也可以记“请客吃饭”= 款待/对待）",
      trap: "中间是 ea：t-r-e-a-t。",
      backup: "face / handle"
    },
    "two": {
      word: "two",
      phonetic: "/tuː/",
      syllables: "two",
      zh: "num. 二，两个",
      homophone: "谐音「吐」：一吐二，【两】个。",
      breakdown: "everything has two sides = 凡事都有两面性。",
      trap: "中间有不发音的 w：t-w-o。",
      backup: "both"
    },
    "understand": {
      word: "understand",
      phonetic: "/ˌʌndəˈstænd/",
      syllables: "un · der · stand",
      zh: "v. 理解，明白",
      homophone: "谐音「俺的斯坦德」：站在(stand)事物的下面(under)托着看，才能真正【理解】。",
      breakdown: "under（在下面）+ stand（站）→ 站在底下撑住看清全貌 = 理解",
      trap: "under + stand 直接拼合，非常稳。",
      backup: "know"
    },
    "us": {
      word: "us",
      phonetic: "/ʌs/",
      syllables: "us",
      zh: "pron. 我们（宾格）",
      homophone: "谐音「阿斯」：对【我们】来说（for us）。",
      breakdown: "we 的宾格，放在介词 for 后面。",
      trap: "介词后用宾格 us，不用主格 we。",
      backup: "people"
    },
    "view": {
      word: "view",
      phonetic: "/vjuː/",
      syllables: "view",
      zh: "n. 观点，看法；视野",
      homophone: "谐音「威武」：站在山顶看风景，发表威武的【观点】。",
      breakdown: "v-i-e-w 四字母，i 在 e 前（记住和 review 复习同一家族）。",
      trap: "别写成 veiw！是 v-i-e-w。",
      backup: "opinion / idea"
    },
    "way": {
      word: "way",
      phonetic: "/weɪ/",
      syllables: "way",
      zh: "n. 方式，方法（in a ... way）",
      homophone: "谐音「喂」：喂，用这种方式(in this 【way】)最简单！",
      breakdown: "in a rational and dialectical way = 以理性且辩证的方式。",
      trap: "搭配介词用 in（in a ... way）。",
      backup: "manner"
    },
    "we": {
      word: "we",
      phonetic: "/wiː/",
      syllables: "we",
      zh: "pron. 我们（主格）",
      homophone: "谐音「喂」：喂，【我们】一起上！",
      breakdown: "主语人称代词。",
      trap: "w-e。",
      backup: "people"
    },
    "western": {
      word: "Western",
      phonetic: "/ˈwestən/",
      syllables: "Wes · tern",
      zh: "adj. 西方的",
      homophone: "谐音「外斯顿」：太阳落下去的西方(west) + ern = 【西方的】。",
      breakdown: "west（西）+ ern（……方的）→ 西方的",
      trap: "Chinese and Western culture 中 Western 首字母 W 建议大写。",
      backup: "foreign"
    },
    "which": {
      word: "which",
      phonetic: "/wɪtʃ/",
      syllables: "which",
      zh: "pron. 哪一个；指代前文事物（through which）",
      homophone: "谐音「威痴」：通过“它”(through 【which】)开启新世界。",
      breakdown: "wh + i + ch → through which = 通过这扇窗。",
      trap: "开头 wh，中间有 i，结尾 ch：w-h-i-c-h，别漏了第一个 h。",
      backup: "that"
    },
    "will": {
      word: "will",
      phonetic: "/wɪl/",
      syllables: "will",
      zh: "modal v. 将会，将要",
      homophone: "谐音「威武」：将来【会】变得威武。",
      breakdown: "双写 l（w-i-l-l），后接动词原形。",
      trap: "双写 l。",
      backup: "can"
    },
    "window": {
      word: "window",
      phonetic: "/ˈwɪndəʊ/",
      syllables: "win · dow",
      zh: "n. 窗户（比喻：开启新世界的窗）",
      homophone: "谐音「温豆」：打开【窗户】晒温暖的太阳，顺便数豆子。",
      breakdown: "wind（风）+ ow（洞/眼）→ 让风吹进来的洞 = 窗户",
      trap: "w-i-n-d-o-w，别写成 windwo。",
      backup: "door"
    },
    "with": {
      word: "with",
      phonetic: "/wɪð/",
      syllables: "with",
      zh: "prep. 随着；伴随着（With the rapid...）",
      homophone: "谐音「威斯」：【随着】时代一起前进。",
      breakdown: "句首万能伴随介词：With the rapid development of...",
      trap: "放在句首时首字母 W 务必大写！",
      backup: "along with"
    },
    "world": {
      word: "world",
      phonetic: "/wɜːld/",
      syllables: "world",
      zh: "n. 世界",
      homophone: "谐音「沃尔德」：整个【世界】都在眼前。",
      breakdown: "w + or + ld → 注意中间是 orl，和 word（单词）多了一个 l。",
      trap: "千万别漏掉 l 写成 word（单词）！",
      backup: "society"
    },

    // ===== 3篇真题范文 + 套题工坊拓展词（54词）=====
    "abide": {
      word: "abide",
      phonetic: "/əˈbaɪd/",
      syllables: "a · bide",
      zh: "v. 遵守（abide by 遵守规则）",
      homophone: "谐音「额拜的」：额们都要拜服并【遵守】规则（abide by）。",
      breakdown: "a + bide（等待/停留）→ 守在规矩里面 = 遵守",
      trap: "固定搭配 abide by（必须加 by）。",
      backup: "follow / obey"
    },
    "academic": {
      word: "academic",
      phonetic: "/ˌækəˈdemɪk/",
      syllables: "ac · a · dem · ic",
      zh: "adj. 学术的，学业的",
      homophone: "谐音「爱卡得米克」：学霸在学校【学术】界一路打卡得分。",
      breakdown: "academy（学院，去 y）+ ic（形容词）→ 学院的 = 学术的",
      trap: "只有一个 c，没有双写：a-c-a-d-e-m-i-c。",
      backup: "study / school"
    },
    "actively": {
      word: "actively",
      phonetic: "/ˈæktɪvli/",
      syllables: "ac · tive · ly",
      zh: "adv. 积极地，主动地",
      homophone: "谐音「爱克踢屋里」：积极(active)地动起来。",
      breakdown: "active（积极的，保留 e）+ ly → actively",
      trap: "active 结尾的 e 要保留！a-c-t-i-v-e-l-y。",
      backup: "wisely"
    },
    "ai": {
      word: "AI",
      phonetic: "/ˌeɪ ˈaɪ/",
      syllables: "A · I",
      zh: "abbr. 人工智能（Artificial Intelligence）",
      homophone: "谐音「爱」：考四级写作文，【人工智能 AI】是热门高频话题。",
      breakdown: "Artificial（人工）+ Intelligence（智能）首字母缩写。",
      trap: "两个字母都要大写：AI。",
      backup: "smart tools"
    },
    "assist": {
      word: "assist",
      phonetic: "/əˈsɪst/",
      syllables: "as · sist",
      zh: "v. 协助，辅助",
      homophone: "谐音「阿西斯特」：在旁边站着(sist)拉你一把 = 【协助】。",
      breakdown: "as（在旁）+ sist（站立）→ 站在旁边帮忙 = 协助",
      trap: "双写 s：a-s-s-i-s-t。",
      backup: "help"
    },
    "be": {
      word: "be",
      phonetic: "/biː/",
      syllables: "be",
      zh: "v. 是，成为（原形）",
      homophone: "谐音「比」：to be or not to be。",
      breakdown: "情态动词 should / can / will 后面直接用原形 be。",
      trap: "should be open = 应该被开放。",
      backup: ""
    },
    "campus": {
      word: "campus",
      phonetic: "/ˈkæmpəs/",
      syllables: "cam · pus",
      zh: "n. 大学校园",
      homophone: "谐音「看破死」：在【校园】里安营扎寨(camp)读书。",
      breakdown: "camp（营地/平地）+ us → 大学那片营地 = 校园（on campus 在校园里）",
      trap: "搭配介词用 on：on campus（在校园内）。",
      backup: "school"
    },
    "conveniently": {
      word: "conveniently",
      phonetic: "/kənˈviːniəntli/",
      syllables: "con · ve · ni · ent · ly",
      zh: "adv. 方便地，便利地",
      homophone: "convenient（方便的）直接加尾巴 ly。",
      breakdown: "convenient + ly → 方便地",
      trap: "注意中间是 i-e-n-t，别漏了 i。",
      backup: "easily"
    },
    "delivery": {
      word: "delivery",
      phonetic: "/dɪˈlɪvəri/",
      syllables: "de · liv · ery",
      zh: "n. 递送，外卖（food delivery）",
      homophone: "谐音「得力外瑞」：外卖员非常得力，把饭【送到】手上。",
      breakdown: "deliver（投递）+ y（名词）→ 递送（food delivery 外卖）",
      trap: "结尾是 -very（v-e-r-y），不是 -vary。",
      backup: "takeout"
    },
    "disposable": {
      word: "disposable",
      phonetic: "/dɪˈspəʊzəbl/",
      syllables: "dis · pos · a · ble",
      zh: "adj. 一次性的，用完即弃的",
      homophone: "谐音「弟撕破走博」：弟弟撕破了就扔掉，因为是【一次性的】。",
      breakdown: "dis（分开/扔掉）+ pos（放）+ able（能）→ 用完就能扔的 = 一次性的",
      trap: "dispose 去 e 加 able：d-i-s-p-o-s-a-b-l-e。",
      backup: "single-use"
    },
    "efficiently": {
      word: "efficiently",
      phonetic: "/ɪˈfɪʃntli/",
      syllables: "ef · fi · cient · ly",
      zh: "adv. 高效地",
      homophone: "谐音「一飞神特利」：效率一飞冲天，【高效地】完成。",
      breakdown: "ef（出）+ fic（做）+ ient + ly → 做得出色的 = 高效地",
      trap: "双写 f，中间是 c-i-e-n-t：e-f-f-i-c-i-e-n-t-l-y。",
      backup: "fast / well"
    },
    "excessive": {
      word: "excessive",
      phonetic: "/ɪkˈsesɪv/",
      syllables: "ex · ces · sive",
      zh: "adj. 过度的，过分的",
      homophone: "谐音「一克赛死福」：超过(ex)限度走得太远 = 【过度的】。",
      breakdown: "ex（超出）+ cess（走）+ ive → 走过头了 = 过度的",
      trap: "双写 s：e-x-c-e-s-s-i-v-e，c 后面是 e。",
      backup: "too much"
    },
    "experience": {
      word: "experience",
      phonetic: "/ɪkˈspɪəriəns/",
      syllables: "ex · pe · ri · ence",
      zh: "n. 体验，经历",
      homophone: "谐音「一克死屁人死」：亲身试过一次才知道的【体验】。",
      breakdown: "ex（出）+ peri（尝试）+ ence（名词）→ 尝试出来的 = 体验/经验",
      trap: "记住后面是 r-i-e-n-c-e（i 在 e 前），别写成 experince。",
      backup: "feeling"
    },
    "food": {
      word: "food",
      phonetic: "/fuːd/",
      syllables: "food",
      zh: "n. 食物（food delivery 外卖）",
      homophone: "谐音「福的」：能吃到美味【食物】是有福的。",
      breakdown: "f-o-o-d，两个 o 像两碗饭。",
      trap: "通常作不可数名词。",
      backup: "meals"
    },
    "helps": {
      word: "helps",
      phonetic: "/helps/",
      syllables: "helps",
      zh: "v. 帮助（help 的三单）",
      homophone: "谐音「海尔普斯」：主语是 it（单数），help 就要加 s。",
      breakdown: "help + s → 第三人称单数",
      trap: "it 后一般现在时记得加 s。",
      backup: "aids"
    },
    "independent": {
      word: "independent",
      phonetic: "/ˌɪndɪˈpendənt/",
      syllables: "in · de · pen · dent",
      zh: "adj. 独立的，自主的",
      homophone: "谐音「硬地盆等」：不依赖(depend)别人，自己硬气地站立 = 【独立的】。",
      breakdown: "in（不）+ depend（依靠）+ ent（形容词）→ 不靠别人的 = 独立的",
      trap: "全词一共 3 个 e，没有 a！记住是 -dent 不是 -dant。",
      backup: "free / own"
    },
    "integrity": {
      word: "integrity",
      phonetic: "/ɪnˈteɡrəti/",
      syllables: "in · teg · ri · ty",
      zh: "n. 诚信，正直（academic integrity 学术诚信）",
      homophone: "谐音「硬泰格瑞提」：像整数(integer)一样完整不缺斤少两 = 【诚信/正直】。",
      breakdown: "in（不）+ teg（触碰/破坏）+ rity → 完好无损的人品 = 诚信",
      trap: "中间是 g-r-i-t-y（i-n-t-e-g-r-i-t-y）。",
      backup: "honesty"
    },
    "learning": {
      word: "learning",
      phonetic: "/ˈlɜːnɪŋ/",
      syllables: "learn · ing",
      zh: "n./v. 学习（动名词）",
      homophone: "learn（学习）+ ing，可作主语或宾语。",
      breakdown: "learn + ing → assist learning（辅助学习）",
      trap: "直接加 ing。",
      backup: "study"
    },
    "libraries": {
      word: "libraries",
      phonetic: "/ˈlaɪbrəriz/",
      syllables: "li · bra · ries",
      zh: "n. 图书馆（复数）",
      homophone: "谐音「来不瑞斯」：想来读书？【图书馆】欢迎你！",
      breakdown: "library（图书馆）变 y 为 i + es → 复数 libraries",
      trap: "别写成 librarys！是 l-i-b-r-a-r-i-e-s。",
      backup: "book rooms"
    },
    "library": {
      word: "library",
      phonetic: "/ˈlaɪbrəri/",
      syllables: "li · bra · ry",
      zh: "n. 图书馆（单数）",
      homophone: "谐音「来不瑞」：书(libr)很多的地方 = 【图书馆】。",
      breakdown: "libr（书）+ ary（场所）→ 放书的地方 = 图书馆",
      trap: "中间有两个 r：l-i-b-r-a-r-y，别漏掉第一个 r！",
      backup: "reading room"
    },
    "may": {
      word: "may",
      phonetic: "/meɪ/",
      syllables: "may",
      zh: "modal v. 可能，也许",
      homophone: "谐音「妹」：可能(【may】)会发生哦。",
      breakdown: "情态动词，语气比 will 更委婉，后接动词原形。",
      trap: "m-a-y。",
      backup: "might / can"
    },
    "modern": {
      word: "modern",
      phonetic: "/ˈmɒdn/",
      syllables: "mod · ern",
      zh: "adj. 现代的，近代的",
      homophone: "谐音「摩登」：摩登时代 = 【现代的】。",
      breakdown: "mod（模式/当下）+ ern → 当下的 = 现代的（modern technology 现代科技）",
      trap: "结尾是 -ern，别写成 modren。",
      backup: "new"
    },
    "onto": {
      word: "onto",
      phonetic: "/ˈɒntu/",
      syllables: "on · to",
      zh: "prep. 通向，朝向……之上",
      homophone: "on（在……上）+ to（向）→ 通往新世界（window onto a new world）。",
      breakdown: "on + to 合写，表方向。",
      trap: "合写成一个词 onto。",
      backup: "to"
    },
    "open": {
      word: "open",
      phonetic: "/ˈəʊpən/",
      syllables: "o · pen",
      zh: "adj./v. 开放的；打开",
      homophone: "谐音「欧喷」：开门【开放】，空气喷进来。",
      breakdown: "be open to the public = 向公众开放。",
      trap: "be open to 中 open 是形容词，不要加 ed。",
      backup: "free"
    },
    "ordering": {
      word: "ordering",
      phonetic: "/ˈɔːdərɪŋ/",
      syllables: "or · der · ing",
      zh: "v. 点餐，订购（动名词）",
      homophone: "谐音「奥德林」：按顺序(order)下单点餐 = 【订购/点外卖】。",
      breakdown: "order（点单）+ ing → ordering food delivery（点外卖）",
      trap: "直接加 ing，不双写 r。",
      backup: "buying"
    },
    "over": {
      word: "over",
      phonetic: "/ˈəʊvə(r)/",
      syllables: "o · ver",
      zh: "adv./prefix 过度地，在……之上",
      homophone: "谐音「欧沃」：游戏结束 Game 【Over】，或者“过度”（over-reliance）。",
      breakdown: "作前缀表“过度/太多”，如 over-reliance（过度依赖）。",
      trap: "o-v-e-r。",
      backup: "too"
    },
    "over-reliance": {
      word: "over-reliance",
      phonetic: "/ˌəʊvə rɪˈlaɪəns/",
      syllables: "o · ver · re · li · ance",
      zh: "n. 过度依赖",
      homophone: "over（过度）+ reliance（依赖）= 过度依赖。",
      breakdown: "over（太）+ rely（依靠，变 y 为 i）+ ance（名词）",
      trap: "注意 rely 变 y 为 i 加 ance，中间连字符。",
      backup: "too much use"
    },
    "packaging": {
      word: "packaging",
      phonetic: "/ˈpækɪdʒɪŋ/",
      syllables: "pack · ag · ing",
      zh: "n. 包装，包装物",
      homophone: "谐音「派克今」：把东西打包(pack)进盒子里 = 【包装】。",
      breakdown: "pack（打包）+ age（名词，去 e）+ ing → 包装物",
      trap: "package 去 e 加 ing：p-a-c-k-a-g-i-n-g。",
      backup: "boxes / bags"
    },
    "plastic": {
      word: "plastic",
      phonetic: "/ˈplæstɪk/",
      syllables: "plas · tic",
      zh: "adj./n. 塑料的；塑料",
      homophone: "谐音「扑拉死踢克」：外卖盒扑拉一地，全是【塑料】垃圾。",
      breakdown: "plast（塑造）+ ic → 随便就能塑形的材料 = 塑料",
      trap: "p-l-a-s-t-i-c，结尾是 tic。",
      backup: "waste"
    },
    "public": {
      word: "public",
      phonetic: "/ˈpʌblɪk/",
      syllables: "pub · lic",
      zh: "n./adj. 公众；公共的",
      homophone: "谐音「怕不立克」：大庭广众【公众】面前可不能随便。",
      breakdown: "pub（大众）+ lic → 大家都能去的 = 公共的/公众（the public 公众）",
      trap: "结尾是 -lic（没有 k）：p-u-b-l-i-c。",
      backup: "people"
    },
    "reading": {
      word: "reading",
      phonetic: "/ˈriːdɪŋ/",
      syllables: "read · ing",
      zh: "n./v. 阅读（reading resources 阅读资源）",
      homophone: "read（读）+ ing。",
      breakdown: "read + ing → 阅读",
      trap: "直接加 ing。",
      backup: "book"
    },
    "reduce": {
      word: "reduce",
      phonetic: "/rɪˈdjuːs/",
      syllables: "re · duce",
      zh: "v. 减少，降低",
      homophone: "谐音「瑞丢死」：把多余的垃圾丢掉，数量就【减少】了！",
      breakdown: "re（向后/退回）+ duce（引导）→ 往回退 = 减少",
      trap: "r-e-d-u-c-e，结尾是 duce。",
      backup: "cut"
    },
    "regulations": {
      word: "regulations",
      phonetic: "/ˌreɡjuˈleɪʃnz/",
      syllables: "reg · u · la · tions",
      zh: "n. 规章制度，条例（复数）",
      homophone: "谐音「瑞格勒神斯」：定好规矩(regular)来管理大家 = 【规章制度】。",
      breakdown: "regul（规则）+ ation（名词）+ s → 规章制度",
      trap: "中间是 u-l-a，结尾 -tions。",
      backup: "rules"
    },
    "reliance": {
      word: "reliance",
      phonetic: "/rɪˈlaɪəns/",
      syllables: "re · li · ance",
      zh: "n. 依赖，依靠",
      homophone: "谐音「瑞来安思」：每天靠着别人，心里才安稳 = 【依赖】。",
      breakdown: "rely（依靠，变 y 为 i）+ ance（名词后缀）→ 依赖",
      trap: "rely 必须变 y 为 i 再加 ance：r-e-l-i-a-n-c-e。",
      backup: "use"
    },
    "resources": {
      word: "resources",
      phonetic: "/rɪˈzɔːsɪz/",
      syllables: "re · sour · ces",
      zh: "n. 资源（复数）",
      homophone: "谐音「瑞骚死斯」：一再(re)找源头(source)挖宝藏 = 【资源】。",
      breakdown: "re（一再）+ source（源头）+ s → 可重复利用的源头 = 资源",
      trap: "注意 source 里面是 our：r-e-s-o-u-r-c-e-s。",
      backup: "books / tools"
    },
    "save": {
      word: "save",
      phonetic: "/seɪv/",
      syllables: "save",
      zh: "v. 节省，节约（save time 省时间）",
      homophone: "谐音「塞福」：把钱和时间塞进保险箱存起来 = 【节省/保存】。",
      breakdown: "s-a-v-e，save time（省时间），save money（省钱）。",
      trap: "结尾有 e，别写成 sav。",
      backup: "keep"
    },
    "school": {
      word: "school",
      phonetic: "/skuːl/",
      syllables: "school",
      zh: "n. 学校（the school authorities 校方）",
      homophone: "谐音「死苦」：在【学校】苦读书。",
      breakdown: "s + ch（发 /k/）+ ool → 学校",
      trap: "别漏了 h：s-c-h-o-o-l。",
      backup: "college"
    },
    "service": {
      word: "service",
      phonetic: "/ˈsɜːvɪs/",
      syllables: "ser · vice",
      zh: "n. 服务",
      homophone: "谐音「色微思」：微笑提供优质【服务】。",
      breakdown: "serve（服务，去 e）+ ice（名词）→ service",
      trap: "结尾是 -vice（不是 -vise）。",
      backup: "help"
    },
    "services": {
      word: "services",
      phonetic: "/ˈsɜːvɪsɪz/",
      syllables: "ser · vi · ces",
      zh: "n. 服务（复数）",
      homophone: "service + s 复数形式。",
      breakdown: "food delivery services = 外卖服务。",
      trap: "直接加 s。",
      backup: "helps"
    },
    "students": {
      word: "students",
      phonetic: "/ˈstjuːdnts/",
      syllables: "stu · dents",
      zh: "n. 学生们（复数）",
      homophone: "谐音「死丢登特斯」：每天坐在课桌前学习的【学生们】。",
      breakdown: "student + s → 泛指学生群体用复数",
      trap: "作文里泛指“学生”一定要用复数 students！",
      backup: "learners"
    },
    "study": {
      word: "study",
      phonetic: "/ˈstʌdi/",
      syllables: "stud · y",
      zh: "n./v. 学习，研究",
      homophone: "谐音「死大得」：死磕大学知识 = 【学习】。",
      breakdown: "s-t-u-d-y，study experience（学习体验）。",
      trap: "别写成 studey。",
      backup: "learning"
    },
    "technology": {
      word: "technology",
      phonetic: "/tekˈnɒlədʒi/",
      syllables: "tech · nol · o · gy",
      zh: "n. 科技，技术",
      homophone: "谐音「太克脑勒鸡」：高科技产品太烧脑了 = 【科技】。",
      breakdown: "techn（技术）+ o + logy（学科）→ 技术学 = 科技",
      trap: "高频易漏 h 词！t-e-c-h-n-o-l-o-g-y，记住 tech 里面有 ch。",
      backup: "science"
    },
    "these": {
      word: "these",
      phonetic: "/ðiːz/",
      syllables: "these",
      zh: "det. 这些（this 的复数）",
      homophone: "谐音「瑞兹」：【这些】工具（these tools）。",
      breakdown: "this 变成复数就是 these。",
      trap: "后面必须接复数名词（these tools）。",
      backup: "such"
    },
    "thinking": {
      word: "thinking",
      phonetic: "/ˈθɪŋkɪŋ/",
      syllables: "think · ing",
      zh: "n. 思考，思维（independent thinking 独立思考）",
      homophone: "think（思考）+ ing 名词化。",
      breakdown: "think + ing → 思考能力",
      trap: "直接加 ing。",
      backup: "mind"
    },
    "time": {
      word: "time",
      phonetic: "/taɪm/",
      syllables: "time",
      zh: "n. 时间",
      homophone: "谐音「泰姆」：save 【time】 = 节省时间。",
      breakdown: "t-i-m-e。",
      trap: "作“时间”讲不可数，不加 s。",
      backup: "hours"
    },
    "tools": {
      word: "tools",
      phonetic: "/tuːlz/",
      syllables: "tools",
      zh: "n. 工具（复数）",
      homophone: "谐音「兔尔斯」：兔子手里拿的【工具】。",
      breakdown: "tool + s → AI tools（AI 工具）",
      trap: "两个 o：t-o-o-l-s。",
      backup: "apps"
    },
    "traffic": {
      word: "traffic",
      phonetic: "/ˈtræfɪk/",
      syllables: "traf · fic",
      zh: "n. 交通，车流",
      homophone: "谐音「踹飞客」：高峰期【交通】堵车，急得想把车踹飞。",
      breakdown: "traf + fic → 双写 f：t-r-a-f-f-i-c",
      trap: "双写 f，结尾是 c（没有 k！）；不可数名词不加 s。",
      backup: "roads"
    },
    "trend": {
      word: "trend",
      phonetic: "/trend/",
      syllables: "trend",
      zh: "n. 趋势，潮流",
      homophone: "谐音「吹恩的」：风往哪儿吹，就是当下的【趋势】。",
      breakdown: "t-r-e-n-d，this trend（这一趋势）。",
      trap: "别写成 trand。",
      backup: "habit"
    },
    "university": {
      word: "university",
      phonetic: "/ˌjuːnɪˈvɜːsəti/",
      syllables: "u · ni · ver · si · ty",
      zh: "n. 大学",
      homophone: "谐音「由你玩四年」：考上【大学】可不能由你玩四年，还要过四级！",
      breakdown: "uni（统一/一个）+ vers（转）+ ity → 万象汇聚之地 = 大学",
      trap: "u-n-i-v-e-r-s-i-t-y，注意中间是 ver 不是 var。",
      backup: "college"
    },
    "use": {
      word: "use",
      phonetic: "/juːz/",
      syllables: "use",
      zh: "v. 使用，利用",
      homophone: "谐音「优思」：用聪明的方式【使用】它。",
      breakdown: "u-s-e，use AI wisely（明智地使用 AI）。",
      trap: "作动词读 /juːz/，拼写就三个字母 u-s-e。",
      backup: "apply"
    },
    "using": {
      word: "using",
      phonetic: "/ˈjuːzɪŋ/",
      syllables: "us · ing",
      zh: "v. 使用（动名词）",
      homophone: "use 去 e 加 ing。",
      breakdown: "use（去 e）+ ing → using AI tools",
      trap: "必须去掉 e 再加 ing：u-s-i-n-g！",
      backup: "taking"
    },
    "waste": {
      word: "waste",
      phonetic: "/weɪst/",
      syllables: "waste",
      zh: "n./v. 浪费，垃圾（plastic waste 塑料垃圾）",
      homophone: "谐音「喂死他」：把好东西全喂给垃圾桶 = 【浪费】。",
      breakdown: "w-a-s-t-e，末尾有 e（不要和 waist 腰搞混了）。",
      trap: "塑料垃圾 plastic waste 不可数，不加 s。",
      backup: "trash"
    },
    "weaken": {
      word: "weaken",
      phonetic: "/ˈwiːkən/",
      syllables: "weak · en",
      zh: "v. 削弱，使变弱",
      homophone: "weak（弱的）+ en（动词化“使……”）= 使变弱 = 【削弱】。",
      breakdown: "weak（弱）+ en（使……）→ weaken independent thinking（削弱独立思考）",
      trap: "注意是 weak（w-e-a-k，弱），不是 week（星期）。",
      backup: "hurt / reduce"
    },
    "whether": {
      word: "whether",
      phonetic: "/ˈweðə(r)/",
      syllables: "wheth · er",
      zh: "conj. 是否（引导主语从句）",
      homophone: "谐音「外则」：外面天气(weather)好不好？【是否】要出门？",
      breakdown: "wh（疑问）+ ether → 表“是否”",
      trap: "高频混词！whether（是否）开头是 wh；weather（天气）是 wea。",
      backup: "if"
    },
    "wisely": {
      word: "wisely",
      phonetic: "/ˈwaɪzli/",
      syllables: "wise · ly",
      zh: "adv. 明智地，聪明地",
      homophone: "wise（聪明的）直接加 ly = 【明智地】。",
      breakdown: "wise（保留 e）+ ly → wisely",
      trap: "保留结尾 e：w-i-s-e-l-y。",
      backup: "well"
    },

    // ===== 常见多词短语组合直接入口（便于 Step 2 一键点击）=====
    "pros and cons": {
      word: "pros and cons",
      phonetic: "/ˌprəʊz ən ˈkɒnz/",
      syllables: "pros · and · cons",
      zh: "phr. 利与弊，赞成与反对的理由",
      homophone: "pro = Pro 版正面“利”，con = 坑/反面“弊”，加在一起就是【利与弊】！",
      breakdown: "pro（赞成）+ s，and，con（反对）+ s；固定搭配：ponder the pros and cons of。",
      trap: "记住两边都是复数（pros 和 cons 都要加 s）。",
      backup: "advantages and disadvantages"
    }
  };

  // ================= 生词兜底智能拆解引擎 =================
  const PREFIX_RULES = [
    { form: "inter", meaning: "在……之间 / 相互" },
    { form: "trans", meaning: "跨越 / 转变" },
    { form: "super", meaning: "超级 / 在上" },
    { form: "under", meaning: "在……之下 / 不足" },
    { form: "over", meaning: "过度 / 在上" },
    { form: "anti", meaning: "反对 / 抗" },
    { form: "auto", meaning: "自动 / 自己" },
    { form: "pro", meaning: "向前 / 支持" },
    { form: "pre", meaning: "预先 / 在前" },
    { form: "dis", meaning: "否定 / 分开" },
    { form: "mis", meaning: "错误 / 坏" },
    { form: "non", meaning: "非 / 无" },
    { form: "con", meaning: "共同 / 加强" },
    { form: "com", meaning: "共同 / 加强" },
    { form: "re", meaning: "再次 / 返回" },
    { form: "un", meaning: "不 / 相反" },
    { form: "in", meaning: "向内 / 不" },
    { form: "im", meaning: "向内 / 不" },
    { form: "en", meaning: "使……" },
    { form: "ex", meaning: "向外 / 超过" }
  ];

  const SUFFIX_RULES = [
    { form: "ization", meaning: "名词（……化）" },
    { form: "tion", meaning: "名词（动作/状态）" },
    { form: "sion", meaning: "名词（动作/状态）" },
    { form: "ment", meaning: "名词（结果/方式）" },
    { form: "ness", meaning: "名词（性质/状态）" },
    { form: "ance", meaning: "名词（性质/行为）" },
    { form: "ence", meaning: "名词（性质/行为）" },
    { form: "able", meaning: "形容词（能够……的）" },
    { form: "ible", meaning: "形容词（能够……的）" },
    { form: "ious", meaning: "形容词（充满……的）" },
    { form: "ous", meaning: "形容词（具有……的）" },
    { form: "ive", meaning: "形容词（有……倾向的）" },
    { form: "ful", meaning: "形容词（充满……的）" },
    { form: "less", meaning: "形容词（无……的）" },
    { form: "ing", meaning: "动名词 / 现在分词" },
    { form: "ity", meaning: "名词（抽象性质）" },
    { form: "al", meaning: "形容词（……的）" },
    { form: "ly", meaning: "副词（……地）" },
    { form: "ed", meaning: "过去式 / 形容词" }
  ];

  function splitSyllables(word) {
    if (word.length <= 3) return [word];
    const chunks = word.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))*|[^aeiouy]+$/gi);
    if (!chunks || chunks.length === 0) return [word];
    if (chunks.length > 1 && !/[aeiouy]/i.test(chunks[chunks.length - 1])) {
      const tail = chunks.pop();
      chunks[chunks.length - 1] += tail;
    }
    return chunks;
  }

  function detectTraps(word) {
    const tips = [];
    const doubles = word.match(/(.)\1/g);
    if (doubles) {
      tips.push(`注意双写字母：${[...new Set(doubles)].join("、")}`);
    }
    if (/ie|ei/.test(word)) tips.push("留意 ie / ei 字母先后顺序");
    if (/tion$|sion$/.test(word)) tips.push("注意词尾是 -tion 还是 -sion");
    if (/gh/.test(word)) tips.push("留意 gh 组合（常不发音）");
    if (/kn/.test(word)) tips.push("kn 组合中 k 不发音");
    if (/mb$/.test(word)) tips.push("词尾 mb 中 b 不发音");
    if (tips.length === 0) {
      tips.push(`共 ${word.length} 个字母，按音节分段拼写最不容易漏字母。`);
    }
    return tips.join("；");
  }

  function cleanWord(raw) {
    if (!raw || typeof raw !== "string") return "";
    return raw.trim().replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
  }

  function buildInflectedClone(baseEntry, actualWord, morphNote) {
    const syllables = splitSyllables(actualWord).join(" · ");
    return {
      ...baseEntry,
      word: actualWord,
      syllables: baseEntry.syllables.includes("·") && actualWord.length - baseEntry.word.length <= 3
        ? syllables
        : baseEntry.syllables,
      breakdown: `${baseEntry.breakdown}（当前变形：${morphNote}）`,
      isCustom: true
    };
  }

  function matchInflectedInDB(lower) {
    if (lower.endsWith("ies") && lower.length > 4) {
      const base = lower.slice(0, -3) + "y";
      if (WORD_MEMORY_DB[base]) return buildInflectedClone(WORD_MEMORY_DB[base], lower, `${base} 改 y 为 i + es`);
    }
    if (lower.endsWith("es") && lower.length > 3) {
      const base = lower.slice(0, -2);
      if (WORD_MEMORY_DB[base]) return buildInflectedClone(WORD_MEMORY_DB[base], lower, `${base} + es`);
    }
    if (lower.endsWith("s") && lower.length > 3 && !lower.endsWith("ss")) {
      const base = lower.slice(0, -1);
      if (WORD_MEMORY_DB[base]) return buildInflectedClone(WORD_MEMORY_DB[base], lower, `${base} + s 复数/三单`);
    }
    if (lower.endsWith("ing") && lower.length > 5) {
      const stem = lower.slice(0, -3);
      if (WORD_MEMORY_DB[stem]) return buildInflectedClone(WORD_MEMORY_DB[stem], lower, `${stem} + ing`);
      if (WORD_MEMORY_DB[stem + "e"]) return buildInflectedClone(WORD_MEMORY_DB[stem + "e"], lower, `${stem}e 去 e + ing`);
    }
    if (lower.endsWith("ed") && lower.length > 4) {
      const stem = lower.slice(0, -2);
      const stemE = lower.slice(0, -1);
      if (WORD_MEMORY_DB[stem]) return buildInflectedClone(WORD_MEMORY_DB[stem], lower, `${stem} + ed`);
      if (WORD_MEMORY_DB[stemE]) return buildInflectedClone(WORD_MEMORY_DB[stemE], lower, `${stemE} + d`);
    }
    if (lower.endsWith("ly") && lower.length > 4) {
      const stem = lower.slice(0, -2);
      if (WORD_MEMORY_DB[stem]) return buildInflectedClone(WORD_MEMORY_DB[stem], lower, `${stem} + ly`);
    }
    return null;
  }

  function buildFallbackMemory(actualWord) {
    const lower = actualWord.toLowerCase();
    let rest = lower;
    let prefixHit = null;
    let suffixHit = null;

    for (const p of PREFIX_RULES) {
      if (rest.startsWith(p.form) && rest.length - p.form.length >= 3) {
        prefixHit = p;
        rest = rest.slice(p.form.length);
        break;
      }
    }
    for (const s of SUFFIX_RULES) {
      if (rest.endsWith(s.form) && rest.length - s.form.length >= 2) {
        suffixHit = s;
        rest = rest.slice(0, -s.form.length);
        break;
      }
    }

    const syls = splitSyllables(actualWord);
    const sylText = syls.join(" · ");

    const pieces = [];
    if (prefixHit) pieces.push(`前缀 ${prefixHit.form}-（${prefixHit.meaning}）`);
    pieces.push(`核心块 ${rest}`);
    if (suffixHit) pieces.push(`后缀 -${suffixHit.form}（${suffixHit.meaning}）`);

    const hasMorpheme = Boolean(prefixHit || suffixHit);
    return {
      word: actualWord,
      phonetic: "🔊 点击下方听真人发音",
      syllables: sylText,
      zh: "拓展词汇（来自你的套题自定义或生词查询）",
      homophone: `把长词「${actualWord}」按读音节拍切分成【${sylText}】这 ${syls.length} 拍，先跟着朗读念熟节拍，闭眼按节拍一拍一拍拼出来！`,
      breakdown: hasMorpheme
        ? `词素拆解：${pieces.join(" + ")} → 记住“核心块 ${rest}”再装上前后积木。`
        : `音节积木切分：${sylText}（共 ${syls.length} 块），每块只记 2–3 个字母，绝不整词死背。`,
      trap: detectTraps(lower),
      backup: "",
      isCustom: false,
      isFallback: true
    };
  }

  function lookupWordMemory(rawWord) {
    const cleaned = cleanWord(rawWord);
    if (!cleaned) return null;
    const lower = cleaned.toLowerCase();

    // 1. 精确命中（兼容大小写，如 AI / Chinese / Western）
    if (WORD_MEMORY_DB[lower]) {
      return { ...WORD_MEMORY_DB[lower], isCustom: true, isFallback: false };
    }

    // 2. 多词或连字符词拆解尝试
    if (lower.includes("-")) {
      const subParts = lower.split("-").filter(Boolean);
      const subHits = subParts.map((p) => WORD_MEMORY_DB[p] || matchInflectedInDB(p));
      if (subHits.some(Boolean)) {
        const desc = subParts
          .map((p, idx) => `${p}${subHits[idx] ? `（${subHits[idx].zh}）` : ""}`)
          .join(" + ");
        return {
          word: cleaned,
          phonetic: "🔊 点击听整词读音",
          syllables: subParts.join(" - "),
          zh: subHits.map((h) => (h ? h.zh.replace(/^[a-z./]+\s*/i, "") : "")).filter(Boolean).join(" / ") || "复合词",
          homophone: `连字符复合词，直接拆成两块熟词记：${desc}。`,
          breakdown: subParts.map((p, i) => (subHits[i] ? `${p}: ${subHits[i].breakdown}` : p)).join("；"),
          trap: `中间用连字符“-”连接：${cleaned}。`,
          backup: "",
          isCustom: true,
          isFallback: false
        };
      }
    }

    // 3. 词尾还原命中
    const inflected = matchInflectedInDB(lower);
    if (inflected) {
      return { ...inflected, isCustom: true, isFallback: false };
    }

    // 4. 自动音节+词素兜底引擎
    return buildFallbackMemory(cleaned);
  }

  // 补充考前保命极简版高频词条
  Object.assign(WORD_MEMORY_DB, {
    "benefits": {
      word: "benefits",
      phonetic: "/ˈbenɪfɪts/",
      syllables: "ben · e · fits",
      zh: "n. 好处，益处（复数）",
      homophone: "谐音「班内菲茨」：班里人人都有【好处】分。",
      breakdown: "bene（好）+ fit（合适）+ s（复数）→ 带来好处的东西",
      trap: "many benefits 后记得加 s，中间是 e 不是 a。",
      backup: "advantages / good points"
    },
    "effects": {
      word: "effects",
      phonetic: "/ɪˈfekts/",
      syllables: "ef · fects",
      zh: "n. 影响，效果（复数）",
      homophone: "谐音「一发可刺」：这一发产生巨大【影响】。",
      breakdown: "ef（出）+ fect（做）+ s → 做出来的结果 = 影响",
      trap: "双写 f：e-f-f-e-c-t-s，注意名词用 e，动词 affect 用 a。",
      backup: "results / impacts"
    },
    "therefore": {
      word: "therefore",
      phonetic: "/ˈðeəfɔː(r)/",
      syllables: "there · fore",
      zh: "adv. 因此，所以",
      homophone: "熟词拼盘：there（那里）+ fore（前面）→ 摆在前面的理由推导到这里 = 【因此】。",
      breakdown: "there + fore（记住 e 不要漏，不是 therefor）",
      trap: "结尾有个 e：t-h-e-r-e-f-o-r-e，句首后面加逗号。",
      backup: "so"
    },
    "active": {
      word: "active",
      phonetic: "/ˈæktɪv/",
      syllables: "ac · tive",
      zh: "adj. 积极的，主动的",
      homophone: "谐音「爱可踢五」：爱运动的人就是【积极的】。",
      breakdown: "act（行动）+ ive（形容词）→ 爱行动的 = 积极的",
      trap: "比 proactive 少前缀 pro-，拼写最稳。",
      backup: "positive / good"
    },
    "government": {
      word: "government",
      phonetic: "/ˈɡʌvənmənt/",
      syllables: "gov · ern · ment",
      zh: "n. 政府",
      homophone: "谐音「嘎文门特」：官方发红头文件的大门 = 【政府】。",
      breakdown: "govern（治理）+ ment（名词后缀）",
      trap: "千万别漏掉中间的 n！g-o-v-e-r-n-m-e-n-t。",
      backup: "the country / authorities"
    },
    "proper": {
      word: "proper",
      phonetic: "/ˈprɒpə(r)/",
      syllables: "prop · er",
      zh: "adj. 恰当的，合适的",
      homophone: "谐音「扑若波」：不偏不倚扑向正中 = 【恰当的】。",
      breakdown: "prop + er，只有 6 个字母，比 dialectical 好背 10 倍。",
      trap: "只有一个 p 在中间：p-r-o-p-e-r，别和 paper 混淆。",
      backup: "right / good"
    },
    "deal": {
      word: "deal",
      phonetic: "/diːl/",
      syllables: "deal",
      zh: "v. 处理，应对（deal with）",
      homophone: "谐音「丢」：把麻烦【处理】丢掉。",
      breakdown: "d-e-a-l，固定搭配 deal with = 处理/应对。",
      trap: "后面必须跟 with：deal with this issue。",
      backup: "solve"
    },
    "worry": {
      word: "worry",
      phonetic: "/ˈwʌri/",
      syllables: "wor · ry",
      zh: "v. 担心（worry about）",
      homophone: "谐音「哇瑞」：哇，瑞雪没下完好【担心】。",
      breakdown: "wor + ry，双写 r，固定搭配 worry about。",
      trap: "双写 r：w-o-r-r-y，后面用 about。",
      backup: "fear"
    },
    "short": {
      word: "short",
      phonetic: "/ʃɔːt/",
      syllables: "short",
      zh: "adj. 短的（In short 简而言之）",
      homophone: "熟词：shorts 是短裤，In short = 用最短的话说 = 【简而言之】。",
      breakdown: "sh + ort，结尾常用短语：In short, ...",
      trap: "结尾加逗号：In short, we should make good use of its advantages...",
      backup: "all in all"
    },
    "live": {
      word: "live",
      phonetic: "/lɪv/",
      syllables: "live",
      zh: "v. 生活，居住（live a better life）",
      homophone: "熟词：动词读“立夫”，live a better life = 【过上更好的生活】。",
      breakdown: "l-i-v-e，和 life（名词）分清：live a ... life。",
      trap: "动词用 live，后面的名词用 life，别写反。",
      backup: "have / enjoy"
    },
    "avoid": {
      word: "avoid",
      phonetic: "/əˈvɔɪd/",
      syllables: "a · void",
      zh: "v. 避免，避开",
      homophone: "谐音「阿伟德」/「我喂的」：躲开空坑 → 【避免】。",
      breakdown: "a + void（空、无效）→ 远远绕开空地 = 避免。",
      trap: "后面直接接名词或动名词（avoid its disadvantages），不加 to。",
      backup: "prevent / reduce"
    }
  });

  window.WORD_MEMORY_DB = WORD_MEMORY_DB;
  window.lookupWordMemory = lookupWordMemory;
})();
