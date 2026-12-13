/* ==========================================================================
   考研英语 · 单词精讲内容
   --------------------------------------------------------------------------
   按 word.html 的六节结构组织。只放「值得讲」的词；没有条目的词由 app.js
   自动生成基础内容与练习题，不会出现空白页。

   字段说明
   --------
   core     一句话核心概念（讲清「到底是什么」，不是复述释义）
   break    发音拆解的音节数组      stress  重音在第几个（0 起）
   scenes   [{t 场景名, k 插图, en 英文例句(可含 <em>), zh 中文, n 场景解释}]
   colloc   [[英语搭配, 中文]]
   confuse  [{w 词, diff 区别}]
   roots    [{p 词根/词缀, t 说明}]
   family   同族词（词库内会自动变成链接）
   quiz     [{q 题干, opts 选项, a 正确下标, why 解析}]
   ========================================================================== */
window.DETAILS = {

  "radiate": {
    core: "把光、热、能量向外<strong>发出</strong>，也指把情绪、气质向外<strong>流露</strong>。共同点是「从中心向四周扩散」。",
    break: ["ˈrei", "di", "eit"], stress: 0,
    scenes: [
      { t: "太阳辐射", k: "sun",
        en: "The sun <em>radiates</em> heat and light.",
        zh: "太阳散发出热量和光线。",
        n: "这是最本义的一层：能量从中心向四面八方出去。物理题里的「辐射」、地理里的「太阳辐射」，都是这个意思。" },
      { t: "一个人的气质", k: "person",
        en: "She <em>radiated</em> confidence the moment she walked in.",
        zh: "她一走进来就散发着自信。",
        n: "抽象用法：自信、热情、温暖像光一样从人身上「透出来」。考研写作里写人物、写氛围，这个词比 show 高级得多。" }
    ],
    colloc: [
      ["radiate heat", "散发热量"],
      ["radiate from", "从……向四周辐射"],
      ["radiate confidence", "散发自信"],
      ["radiate warmth", "散发温暖／热情"]
    ],
    collocNote: "注意 <b>radiate from</b> 是「从某点向外」，主语常是 heat / light / energy；说人散发气质时不加 from。",
    confuse: [
      { w: "emit", diff: "都译「发出」，但 emit 更技术、更中性，强调「排出」（emit gas / noise）；radiate 强调「向四周扩散」。" },
      { w: "radiant", diff: "radiate 是动词；radiant 是形容词「发光的、容光焕发的」。别混用词性。" }
    ],
    roots: [
      { p: "radi", t: "光线、辐射。来自拉丁语 <b>radius</b>（射线、车轮的辐条）——想象车轮辐条从轴心射向四周，就是这个词的画面。" },
      { p: "-ate", t: "动词后缀，「使……」。radi + ate = 使（能量）呈射线状出去。" }
    ],
    family: ["radiant", "radiation", "radiator", "radioactive"],
    quiz: [
      { q: "The heater <code>______</code> warmth into the whole room.",
        opts: ["radiates", "radiant", "radiation", "radiator"], a: 0,
        why: "句子需要谓语动词，只有 <b>radiates</b> 是动词形式。radiant 是形容词、radiation 是不可数名词、radiator 是「散热器」这个物件。" },
      { q: "「她脸上洋溢着喜悦」最贴切的说法是：",
        opts: ["Her face radiated joy.", "Her face emitted joy.", "Her face radiated from joy.", "Her face was radiation of joy."], a: 0,
        why: "人向外「流露」情绪用 <b>radiate + 情绪名词</b>，不加 from。emit 用于气体、声音、光等物理量，说表情不自然。" },
      { q: "<code>radiate</code> 的词根 <code>radi</code> 最接近下面哪个意思？",
        opts: ["射线、光线", "根", "投掷", "看"], a: 0,
        why: "radi 来自 radius（射线/辐条）。对比：<b>radical</b> 的 radi 是「根」（拉丁 radix），同形不同源，这是考研爱设的坑。" }
    ]
  },

  "radiant": {
    core: "发光的、辐射的；形容人时是「容光焕发的」——像有光从里面透出来。",
    break: ["ˈrei", "di", "ənt"], stress: 0,
    scenes: [
      { t: "阳光明媚的早晨", k: "sun",
        en: "It was a <em>radiant</em> summer morning.",
        zh: "那是一个阳光灿烂的夏日清晨。",
        n: "写景时 radiant 比 sunny 更有画面感，强调光线强而明亮。" },
      { t: "婚礼上的新娘", k: "heart",
        en: "She looked <em>radiant</em> on her wedding day.",
        zh: "婚礼那天她容光焕发。",
        n: "形容人时几乎固定是褒义，指因喜悦而「发光」。这是写作里描写人物状态的高分词。" }
    ],
    colloc: [
      ["radiant smile", "灿烂的笑容"],
      ["radiant heat", "辐射热"],
      ["radiant with joy", "喜气洋洋"],
      ["radiant energy", "辐射能"]
    ],
    confuse: [
      { w: "bright", diff: "bright 只说「亮」，是客观的物理量；radiant 隐含「光源本身在发光/发热」，且可引申到人的神情。" },
      { w: "radiate", diff: "radiant 是形容词，radiate 是动词。a radiant smile（形容词修饰名词）／a smile that radiates warmth（动词）。" }
    ],
    roots: [
      { p: "radi", t: "光线、辐射（同 radiate）。" },
      { p: "-ant", t: "形容词后缀，「具有……性质的」。radi + ant = 具有发光性质的。" }
    ],
    family: ["radiate", "radiation", "radiator"],
    quiz: [
      { q: "She was <code>______</code> with health after the holiday.",
        opts: ["radiant", "radiate", "radiation", "radically"], a: 0,
        why: "be + 形容词 + with 是固定结构，需要形容词 <b>radiant</b>。radiate 是动词，不能放在 be 后面。" },
      { q: "下面哪一句用错了？",
        opts: ["a radiant smile", "radiant heat", "The sun is radiant today.", "She radiants joy."], a: 3,
        why: "<b>radiant 没有动词形式</b>，不能加 -s 当谓语。应说 She radiates joy." },
      { q: "<code>radiant</code> 与 <code>bright</code> 的核心差别是：",
        opts: ["radiant 更口语", "radiant 强调光源自身发光并可形容人的神情", "bright 只能形容太阳", "两者完全等价"], a: 1,
        why: "bright 是客观的「亮」；radiant 强调「自身在发光/发热」，所以能形容人「容光焕发」。" }
    ]
  },

  "radical": {
    core: "从「根」上动的——所以是<strong>根本的、彻底的</strong>；用在政治上就是「激进的」。",
    break: ["ˈræ", "di", "kl"], stress: 0,
    scenes: [
      { t: "根本性的改革", k: "chart",
        en: "The reform brought about <em>radical</em> changes in the industry.",
        zh: "这场改革给这个行业带来了根本性的变化。",
        n: "radical 修饰 change / reform / shift 时，强调「动到根上」，不是小修小补。考研阅读里评价政策常用。" },
      { t: "激进分子", k: "person",
        en: "Radical groups called for the system to be abolished.",
        zh: "激进团体呼吁废除这一制度。",
        n: "作名词指「激进分子」。注意这层含义带政治色彩，语气比 reformer 重得多。" }
    ],
    colloc: [
      ["radical change", "根本性变革"],
      ["radical reform", "彻底改革"],
      ["radical idea", "激进的想法"],
      ["free radical", "（化学）自由基"]
    ],
    collocNote: "「自由基」是化学术语，考研阅读科普文里出现过，别按「激进的」去理解。",
    confuse: [
      { w: "fundamental", diff: "fundamental 是「基础的、基本的」，中性；radical 是「彻底的」，常暗示偏离常规，甚至激进。" },
      { w: "extreme", diff: "extreme 是「极端的」，纯贬义；radical 可以是中性的「根本性」。" }
    ],
    roots: [
      { p: "radi", t: "这里是「根」（拉丁 <b>radix</b>），和 radiate 的 radi（射线）<b>同形不同源</b>——这是本课最值钱的一个辨析。" },
      { p: "-cal", t: "形容词后缀。radi(根) + cal = 属于根的 → 根本的。" }
    ],
    family: ["radically", "radicalism", "radicalize"],
    quiz: [
      { q: "<code>radical</code> 与 <code>radiate</code> 共享拼写 <code>radi-</code>，二者的关系是：",
        opts: ["同一词根，都表示「光」", "同形不同源：一个来自「根」，一个来自「射线」", "radical 是 radiate 的派生词", "纯属巧合，无任何关系"], a: 1,
        why: "radical 的 radi 来自拉丁 <b>radix</b>（根），radiate 的 radi 来自 <b>radius</b>（射线）。拼写撞车，词源无关。" },
      { q: "The new policy is too <code>______</code> for most voters.",
        opts: ["radical", "radiate", "radiation", "radically"], a: 0,
        why: "too + 形容词 + for sb 结构，需要形容词 <b>radical</b>（太激进了）。radically 是副词，不能直接跟 too。" },
      { q: "「他建议做根本性的调整」最准确的是：",
        opts: ["He suggested a radical adjustment.", "He suggested a radical adjustment from the root.", "He radiated an adjustment.", "He suggested an obviously adjustment."], a: 0,
        why: "radical 本身就含「从根上」，不需要再加 from the root（语义重复）。" }
    ]
  },

  "object": {
    core: "名词读 /ˈɒbdʒekt/：<strong>物体、目标、宾语</strong>；动词读 /əbˈdʒekt/：<strong>反对</strong>。名动异读，是考研听力与词形题的高频点。",
    break: ["ˈɒb", "dʒekt"], stress: 0,
    scenes: [
      { t: "不明物体", k: "globe",
        en: "An unidentified <em>object</em> appeared on the radar.",
        zh: "雷达上出现了一个不明物体。",
        n: "最本义：眼前这个「东西」。UFO 里的 O 就是 object。" },
      { t: "提出反对", k: "hand",
        en: "Many residents <em>object</em> to the plan to build a factory here.",
        zh: "许多居民反对在这里建工厂的计划。",
        n: "动词义，固定搭配 <b>object to + 名词/动名词</b>。to 是介词，后面不能接动词原形——这是最经典的易错点。" }
    ],
    colloc: [
      ["object to sth / doing sth", "反对某事／做某事"],
      ["a solid object", "固体"],
      ["the object of the study", "研究的目的／对象"],
      ["unidentified flying object", "不明飞行物"]
    ],
    collocNote: "<b>object to doing</b>，不是 object to do。同理 oppose doing、be used to doing。",
    confuse: [
      { w: "oppose", diff: "oppose 是立场上的「反对」，较正式、可直接跟宾语；object 更强调「提出异议」，必须加 to。" },
      { w: "objective", diff: "objective 是「客观的」或「目标」；object 是「物体／反对」。拼写只差两个字母，词性完全不同。" }
    ],
    roots: [
      { p: "ob-", t: "朝向、对着；也可表示「反对」。" },
      { p: "ject", t: "投、扔（拉丁 <b>jacere</b>）。同族：project 向前投→项目/投影；reject 扔回去→拒绝；inject 投进去→注射。" }
    ],
    family: ["objection", "objective", "objectionable", "objector"],
    quiz: [
      { q: "She <code>______</code> to being treated like a child.",
        opts: ["objects", "object", "objection", "objective"], a: 0,
        why: "主语 She 是第三人称单数，谓语要用 <b>objects</b>。objection / objective 是名词。" },
      { q: "下面哪一句语法正确？",
        opts: ["I object to treat her that way.", "I object to treating her that way.", "I object treating her that way.", "I object to treat her that way."], a: 1,
        why: "object 后接的 <b>to 是介词</b>，必须跟动名词 <b>treating</b>。这是考研语法最爱考的一条。" },
      { q: "<code>object</code> 作名词和作动词时，重音位置：",
        opts: ["都在第一音节", "名词在第一音节，动词在第二音节", "都在第二音节", "名词在第二音节，动词在第一音节"], a: 1,
        why: "名词 <b>ˈɒbdʒekt</b>，动词 <b>əbˈdʒekt</b>。英语里 record / present / permit 都是这个规律：名重前、动重后。" }
    ]
  },

  "objective": {
    core: "两副面孔：形容词<strong>「客观的」</strong>（不带个人感情），名词<strong>「目标」</strong>。都和 object 同源——把注意力「投」向的那个东西。",
    break: ["əb", "ˈdʒek", "tiv"], stress: 1,
    scenes: [
      { t: "客观报道", k: "chart",
        en: "A good journalist should remain <em>objective</em>.",
        zh: "好的记者应当保持客观。",
        n: "形容词义。反义词是 subjective（主观的），这对词在考研阅读的「态度题」里经常出现。" },
      { t: "项目目标", k: "road",
        en: "Our <em>objective</em> is to cut costs by twenty percent.",
        zh: "我们的目标是把成本降低百分之二十。",
        n: "名词义，比 goal 正式，常用于商业、军事、学术语境。" }
    ],
    colloc: [
      ["objective analysis", "客观分析"],
      ["achieve an objective", "实现目标"],
      ["objective reality", "客观现实"],
      ["primary objective", "首要目标"]
    ],
    confuse: [
      { w: "subjective", diff: "subjective 是「主观的」，与 objective 正好相反。阅读态度题里看到 subjective 就知道作者在批评。" },
      { w: "goal", diff: "goal 更泛、更口语；objective 更正式，且强调「可衡量的靶子」。" }
    ],
    roots: [
      { p: "ob- + ject", t: "「投向」——把注意力投向的那个东西，就是目标；不带个人偏向地看它，就是客观。" },
      { p: "-ive", t: "形容词/名词后缀。" }
    ],
    family: ["object", "objection", "objectivity", "objectively"],
    quiz: [
      { q: "The report gives a(n) <code>______</code> account of both sides.",
        opts: ["objective", "object", "objection", "objectively"], a: 0,
        why: "修饰名词 account 需要形容词 <b>objective</b>。objectively 是副词。" },
      { q: "<code>objective</code> 的反义词是：",
        opts: ["subjective", "objection", "obvious", "abstract"], a: 0,
        why: "<b>objective</b>（客观的）↔ <b>subjective</b>（主观的）。这对词是阅读态度题的固定考点。" },
      { q: "「我们的目标是提高效率」最自然的是：",
        opts: ["Our objective is to improve efficiency.", "Our objective is improve efficiency.", "Our objective are to improve efficiency.", "Our object is to improve efficiency."], a: 0,
        why: "objective 作主语单数用 is，后接不定式 to improve。object 作名词是「物体」，不能表示「目标」。" }
    ]
  },

  "objection": {
    core: "名词：<strong>反对、异议</strong>——object 作动词「反对」的名词形式。",
    break: ["əb", "ˈdʒek", "ʃən"], stress: 1,
    scenes: [
      { t: "会议上提异议", k: "person",
        en: "She raised an <em>objection</em> to the proposal.",
        zh: "她对这项提议提出了异议。",
        n: "固定搭配 raise an objection to。法庭上律师喊的 Objection! 就是这个词。" },
      { t: "法律上的异议", k: "scale",
        en: "The judge overruled the <em>objection</em>.",
        zh: "法官驳回了这项异议。",
        n: "overrule 是「驳回」，sustain 是「支持」。美剧法庭戏里高频。" }
    ],
    colloc: [
      ["raise an objection", "提出异议"],
      ["have no objection to", "不反对"],
      ["objection overruled", "异议无效（被驳回）"],
      ["on the objection of", "以……为由反对"]
    ],
    confuse: [
      { w: "opposition", diff: "opposition 多指「有组织的反对阵营」；objection 指「具体的一条反对意见」。" },
      { w: "object", diff: "object 可作动词「反对」；objection 只能是名词。" }
    ],
    roots: [
      { p: "ob- + ject + -ion", t: "「投过去（反对意见）」+ 名词后缀。同族 rejection（拒绝）、injection（注射）都是 ject 家族。" }
    ],
    family: ["object", "objector", "objective"],
    quiz: [
      { q: "If you have no <code>______</code> to the plan, we'll start tomorrow.",
        opts: ["objection", "object", "objective", "objectively"], a: 0,
        why: "have no <b>objection</b> to 是固定搭配，需要名词。object 在此不合适（have no object to 不表示「不反对」）。" },
      { q: "「她反对这个决定」用名词形式表达：",
        opts: ["She raised an objection to the decision.", "She raised an object to the decision.", "She raised an objection on the decision.", "She made an objection of the decision."], a: 0,
        why: "固定搭配是 <b>raise an objection to</b>，介词用 to。" },
      { q: "<code>objection</code> 与 <code>opposition</code> 的差别是：",
        opts: ["objection 更正式", "opposition 多指有组织的反对，objection 指具体的一条异议", "两者完全同义", "objection 只能用于法庭"], a: 1,
        why: "objection 是「一条具体的反对意见」；opposition 常指「反对派／反对阵营」。" }
    ]
  },

  "obligation": {
    core: "被「绑」上的东西——法律或道德上<strong>必须履行的义务</strong>。",
    break: ["ˌɒb", "li", "ˈgei", "ʃən"], stress: 2,
    scenes: [
      { t: "合同义务", k: "book",
        en: "The company has a legal <em>obligation</em> to protect users' data.",
        zh: "公司有保护用户数据的法律义务。",
        n: "法律/合同语境最高频。常与 legal / contractual / statutory 搭配。" },
      { t: "道德责任", k: "heart",
        en: "We have a moral <em>obligation</em> to help those in need.",
        zh: "我们在道义上有帮助需要帮助的人的责任。",
        n: "moral obligation 是写作常用短语，比 I think we should 更有分量。" }
    ],
    colloc: [
      ["legal obligation", "法律义务"],
      ["fulfill an obligation", "履行义务"],
      ["under no obligation", "没有义务"],
      ["moral obligation", "道义责任"]
    ],
    confuse: [
      { w: "duty", diff: "duty 更像「岗位职责」，与职位绑定；obligation 更像「契约/法律上欠着的债」。" },
      { w: "responsibility", diff: "responsibility 范围最宽，可指「责任心」；obligation 强调「不可推卸」。" }
    ],
    roots: [
      { p: "ob-", t: "朝向、加于……之上。" },
      { p: "lig", t: "绑（拉丁 <b>ligare</b>）。同族：oblige（使承担义务）、ligament（韧带）、league（联盟，原义「绑在一起」）。" },
      { p: "-ation", t: "名词后缀。" }
    ],
    family: ["oblige", "obligatory", "obligate"],
    quiz: [
      { q: "Employers have a legal <code>______</code> to provide a safe workplace.",
        opts: ["obligation", "oblige", "obligatory", "obviously"], a: 0,
        why: "a legal + 名词，需要 <b>obligation</b>。oblige 是动词，obligatory 是形容词。" },
      { q: "「你不必留下来」最贴切的是：",
        opts: ["You're under no obligation to stay.", "You have no obligation stay.", "You're no obligation to stay.", "You have not obligation to stay."], a: 0,
        why: "固定表达 <b>be under no obligation to do</b>。B 项缺 to，C 项缺 under，D 项否定词位置错误。" },
      { q: "<code>obligation</code> 的词根 <code>lig</code> 意思是：",
        opts: ["绑", "看", "说", "走"], a: 0,
        why: "lig = 绑。所以 obligation 是「被绑上的东西」，oblige 是「把义务绑到某人身上」。" }
    ]
  },

  "oblige": {
    core: "把义务「绑」到别人身上 → <strong>迫使</strong>；反过来替人解开负担 → <strong>帮忙、效劳</strong>。",
    break: ["ə", "ˈblaidʒ"], stress: 1,
    scenes: [
      { t: "法律迫使", k: "building",
        en: "The law <em>obliges</em> employers to provide safety training.",
        zh: "法律迫使雇主提供安全培训。",
        n: "be obliged to do = 不得不做。被动形式在新闻与法律文本里极常见。" },
      { t: "礼貌地请人帮忙", k: "hand",
        en: "Could you <em>oblige</em> me with a pen?",
        zh: "能劳驾借我一支笔吗？",
        n: "这层是「效劳」，语气非常客气，日常口语少用，但考研翻译里会出现 much obliged（非常感谢）。" }
    ],
    colloc: [
      ["be obliged to do", "不得不做"],
      ["oblige sb to do", "迫使某人做"],
      ["much obliged", "非常感谢（旧式礼貌）"],
      ["feel obliged to", "觉得有义务"]
    ],
    confuse: [
      { w: "force", diff: "force 是「用强力迫使」，语气强硬；oblige 是「因法律/义务而必须」，偏正式、偏中性。" },
      { w: "obligation", diff: "oblige 是动词，obligation 是名词。be obliged to do ≠ have an obligation to do（前者强调「不得不」的处境）。" }
    ],
    roots: [
      { p: "ob- + lig", t: "「绑上去」。同族 obligation、ligament、league。" }
    ],
    family: ["obligation", "obligatory", "obliging"],
    quiz: [
      { q: "Passengers are <code>______</code> to show their tickets.",
        opts: ["obliged", "oblige", "obligation", "obliging"], a: 0,
        why: "be + 过去分词 构成被动，<b>be obliged to do</b> = 不得不做。obliging 是形容词「乐于助人的」。" },
      { q: "<code>be obliged to do</code> 最接近的意思是：",
        opts: ["不得不做", "乐意做", "被禁止做", "被允许做"], a: 0,
        why: "be obliged to do 表示「因义务/法律而不得不」，不是「愿意」。" },
      { q: "The law <code>______</code> companies to report their emissions.",
        opts: ["obliges", "oblige", "obligation", "obliged"], a: 0,
        why: "主语 The law 第三人称单数，谓语用 <b>obliges</b>。obliged 是过去式/过去分词，与一般现在时不符。" }
    ]
  },

  "obscure": {
    core: "被「盖住」了——所以<strong>晦涩难懂、鲜为人知</strong>；作动词就是<strong>遮住、使模糊</strong>。",
    break: ["əb", "ˈskjuə"], stress: 1,
    scenes: [
      { t: "晦涩的诗", k: "book",
        en: "The poem is beautiful but rather <em>obscure</em>.",
        zh: "这首诗很美，但相当晦涩。",
        n: "形容文字、理论「难懂」。考研阅读里评价学术文章时常见。" },
      { t: "云遮月", k: "sun",
        en: "Thick clouds <em>obscured</em> the moon.",
        zh: "厚云遮住了月亮。",
        n: "动词义「遮蔽」。也可抽象：Prejudice obscured his judgment.（偏见蒙蔽了他的判断。）" }
    ],
    colloc: [
      ["obscure meaning", "晦涩的含义"],
      ["an obscure fact", "鲜为人知的事实"],
      ["be obscured by", "被……遮蔽"],
      ["obscure the issue", "把问题搅浑"]
    ],
    confuse: [
      { w: "vague", diff: "vague 是「说得含糊」，说话人自己没讲清；obscure 是「内容冷僻或复杂」，读者看不懂。" },
      { w: "ambiguous", diff: "ambiguous 是「有两种以上解释」，歧义；obscure 是「根本看不懂」。" }
    ],
    roots: [
      { p: "ob-", t: "在上方、覆盖。" },
      { p: "scur", t: "遮盖（同 source 的变体）。合起来：被盖在上面 → 看不清。" }
    ],
    family: ["obscurity", "obscurely"],
    quiz: [
      { q: "The meaning of the passage is <code>______</code> to most readers.",
        opts: ["obscure", "obscurely", "obscurity", "obscured"], a: 0,
        why: "is + 形容词 作表语，用 <b>obscure</b>。obscured 是被动「被遮蔽」，语义不合。" },
      { q: "Darkness <code>______</code> the path ahead.",
        opts: ["obscured", "obscure", "obscurity", "obscurely"], a: 0,
        why: "需要谓语动词，且描述过去情形，用 <b>obscured</b>。" },
      { q: "<code>obscure</code> 与 <code>vague</code> 的关键差别：",
        opts: ["obscure 更口语", "vague 是说话人没讲清，obscure 是内容本身难懂或冷僻", "两者完全同义", "obscure 只能形容人"], a: 1,
        why: "vague 侧重「表达含糊」；obscure 侧重「内容艰深/不为人知」。" }
    ]
  },

  "observation": {
    core: "名词：<strong>观察、观测</strong>；也可指「（观察后得出的）评论」。",
    break: ["ˌɒb", "zəː", "ˈvei", "ʃən"], stress: 2,
    scenes: [
      { t: "科学观察", k: "chart",
        en: "The theory is based on years of careful <em>observation</em>.",
        zh: "这一理论建立在多年细致观察的基础上。",
        n: "科研语境的标准词。under observation 是「处于观察中」（医院、实验）。" },
      { t: "一句评论", k: "person",
        en: "He made an <em>observation</em> about the weather.",
        zh: "他就天气说了一句。",
        n: "这层容易被忽略：observation 不只是「看」，还可以是「看出来的话」。make an observation = 发表看法。" }
    ],
    colloc: [
      ["under observation", "处于观察中"],
      ["make an observation", "发表评论／观察到的意见"],
      ["close observation", "密切观察"],
      ["observation deck", "观景台"]
    ],
    confuse: [
      { w: "remark", diff: "remark 是随口一说；observation 是「基于观察得出的」评论，更审慎。" },
      { w: "observe", diff: "observe 是动词，observation 是名词。注意 observation 还有「遵守」的动词义不随之保留。" }
    ],
    roots: [
      { p: "ob-", t: "朝向。" },
      { p: "serv", t: "看守、保持（拉丁 <b>servare</b>）。同族：preserve 预先守住→保存；reserve 留起来→预订；conservation 保护。" },
      { p: "-ation", t: "名词后缀。" }
    ],
    family: ["observe", "observer", "observatory", "observant"],
    quiz: [
      { q: "The patient was kept under <code>______</code> for 24 hours.",
        opts: ["observation", "observe", "observant", "observatory"], a: 0,
        why: "固定搭配 <b>under observation</b>，需要名词。observatory 是「天文台」。" },
      { q: "<code>make an observation</code> 的意思是：",
        opts: ["进行观察", "发表看法／评论", "做实验", "被观察"], a: 1,
        why: "make an observation 在学术语境里是「提出一个观察到的见解」，不等于「去看」。" },
      { q: "<code>observation</code> 的词根 <code>serv</code> 与下面哪个词同源？",
        opts: ["preserve", "service", "severe", "serve"], a: 0,
        why: "<b>preserve</b>（预先 + 守住）与 observe 同出拉丁 servare（看守）。service / serve 来自 servus（奴仆），不同源。" }
    ]
  },

  "observe": {
    core: "三个义项都考：<strong>观察</strong>、<strong>遵守</strong>（规则/法律）、<strong>庆祝</strong>（节日）。",
    break: ["əb", "ˈzəːv"], stress: 1,
    scenes: [
      { t: "仔细观察", k: "chart",
        en: "Scientists <em>observed</em> the reaction closely.",
        zh: "科学家们密切观察了这一反应。",
        n: "最常用义。be observed to do 是「被观察到做某事」，考研阅读里出现过。" },
      { t: "遵守规则", k: "scale",
        en: "All drivers must <em>observe</em> the speed limit.",
        zh: "所有司机都必须遵守限速。",
        n: "这是最容易被忽略的义项：observe = obey（遵守）。法律文本里高频。" },
      { t: "庆祝节日", k: "heart",
        en: "Do you <em>observe</em> Christmas in your family?",
        zh: "你们家过圣诞节吗？",
        n: "第三义：按习俗「过」某个节日。同义 celebrate，但更书面。" }
    ],
    colloc: [
      ["observe a rule", "遵守规则"],
      ["observe a holiday", "过节"],
      ["observe that…", "注意到……"],
      ["be observed to do", "被观察到做……"]
    ],
    confuse: [
      { w: "watch", diff: "watch 是「持续地看」，偏休闲；observe 是「有目的地观察」，且能表示「遵守／庆祝」。" },
      { w: "notice", diff: "notice 是「无意间注意到」；observe 是「主动、系统地看」。" }
    ],
    roots: [
      { p: "ob- + serv", t: "「朝守着」→ 盯着看 → 观察；引申为「守着规矩」→ 遵守。" }
    ],
    family: ["observation", "observer", "observant", "observatory"],
    quiz: [
      { q: "All members must <code>______</code> the rules of the club.",
        opts: ["observe", "observation", "observant", "observatory"], a: 0,
        why: "must + 动词原形，且此处是「遵守」义，用 <b>observe</b>。" },
      { q: "下面哪一句里的 <code>observe</code> 表示「庆祝」？",
        opts: ["We observed the stars all night.", "They observe the Spring Festival.", "Please observe the traffic rules.", "He was observed to leave early."], a: 1,
        why: "observe + 节日 = 过（节）。A 是「观察」，C 是「遵守」，D 是「被看到」。" },
      { q: "<code>observe</code> 与 <code>notice</code> 的差别是：",
        opts: ["observe 更随意", "notice 是无意注意到，observe 是有目的地观察", "两者完全同义", "notice 只能用于否定句"], a: 1,
        why: "notice 强调「忽然注意到」；observe 强调「主动、系统地看」。" }
    ]
  },

  "obsession": {
    core: "一个念头在脑子里<strong>坐着不走</strong>——痴迷、执念，程度远超一般的「兴趣」。",
    break: ["əb", "ˈse", "ʃən"], stress: 1,
    scenes: [
      { t: "对手机的痴迷", k: "clock",
        en: "His <em>obsession</em> with social media worries his parents.",
        zh: "他对社交媒体的痴迷让父母担忧。",
        n: "固定搭配 obsession with。注意这词几乎总带负面色彩：过度、失控。" },
      { t: "收藏癖", k: "key",
        en: "Collecting old watches has become a national <em>obsession</em>.",
        zh: "收藏旧手表已成全民痴迷。",
        n: "national obsession 是英语媒体的常用说法，指「全国上下都在追的事」。" }
    ],
    colloc: [
      ["obsession with sth", "对某事的痴迷"],
      ["become an obsession", "成为执念"],
      ["national obsession", "全民痴迷之事"],
      ["a lifelong obsession", "一生的执念"]
    ],
    confuse: [
      { w: "interest", diff: "interest 是中性「兴趣」，可控；obsession 是「过度、难以自控的痴迷」，带贬义。" },
      { w: "passion", diff: "passion 是强烈的正面热情；obsession 往往不健康。" }
    ],
    roots: [
      { p: "ob-", t: "对着、压上去。" },
      { p: "sess", t: "坐（拉丁 <b>sedere</b>）。同族：session 会议（坐下）；reside 居住（坐回去）；sediment 沉淀物。" },
      { p: "-ion", t: "名词后缀。脑子里「坐着不走」→ 执念。" }
    ],
    family: ["obsess", "obsessive", "obsessively"],
    quiz: [
      { q: "She has an <code>______</code> with cleanliness.",
        opts: ["obsession", "obsess", "obsessive", "obsessively"], a: 0,
        why: "an + 名词 + with，用 <b>obsession</b>。obsessive 是形容词。" },
      { q: "<code>obsession</code> 与 <code>interest</code> 最大的不同是：",
        opts: ["obsession 更正式", "obsession 含「过度、失控」的贬义", "interest 不能接 with", "两者完全同义"], a: 1,
        why: "interest 是中性的；obsession 暗示已经过度、影响生活。" },
      { q: "The word <code>obsession</code> shares the root <code>sess</code>（坐）with:",
        opts: ["session", "season", "second", "section"], a: 0,
        why: "<b>session</b>（坐下开会）与 obsess 同出 sedere（坐）。section 来自 secare（切），不同源。" }
    ]
  },

  "obsolete": {
    core: "已经<strong>不再使用</strong>的——过时、被淘汰。比 outdated 更彻底。",
    break: ["ˈɒb", "sə", "liːt"], stress: 0,
    scenes: [
      { t: "被淘汰的技术", k: "clock",
        en: "Fax machines are now largely <em>obsolete</em>.",
        zh: "传真机如今基本被淘汰了。",
        n: "形容技术、设备、制度。become obsolete 是高频搭配。" },
      { t: "过时的观念", k: "book",
        en: "The law has become <em>obsolete</em> and should be repealed.",
        zh: "这条法律已经过时，应当废除。",
        n: "法律、制度也能用。repeal 是「废除（法律）」，常与 obsolete 同现。" }
    ],
    colloc: [
      ["become obsolete", "被淘汰"],
      ["obsolete technology", "过时技术"],
      ["render sth obsolete", "使某物过时"],
      ["an obsolete word", "废弃词"]
    ],
    confuse: [
      { w: "outdated", diff: "outdated 只是「不新了」，可能还在用；obsolete 是「已废弃、不再使用」，程度更重。" },
      { w: "old-fashioned", diff: "old-fashioned 偏「老派」，可带感情色彩；obsolete 是客观判定。" }
    ],
    roots: [
      { p: "ob-", t: "离开、相反。" },
      { p: "sol", t: "习惯（拉丁 <b>solere</b>）。ob + sol + ete = 不再成为习惯 → 废弃。" }
    ],
    family: ["obsolescence", "obsolescent"],
    quiz: [
      { q: "Typewriters have become <code>______</code> in the digital age.",
        opts: ["obsolete", "obsession", "obscure", "obvious"], a: 0,
        why: "「被淘汰」用 <b>obsolete</b>。obscure 是「晦涩/鲜为人知」，不等于淘汰。" },
      { q: "<code>obsolete</code> 与 <code>outdated</code> 的差别是：",
        opts: ["obsolete 更口语", "outdated 只是不新，obsolete 是已废弃不再使用", "两者完全同义", "outdated 只能形容人"], a: 1,
        why: "obsolete 程度更重：已经不在使用中。outdated 可能仍在用，只是落后。" },
      { q: "New technology has <code>______</code> many old jobs.",
        opts: ["rendered obsolete", "rendered obsolescence", "rendered obsoleteing", "rendered to obsolete"], a: 0,
        why: "固定搭配 <b>render sth obsolete</b>（使某物过时/被淘汰）。" }
    ]
  },

  "obtain": {
    core: "正式地<strong>获得</strong>——通过申请、努力、程序拿到手。考研阅读里的高频动词。",
    break: ["əb", "ˈtein"], stress: 1,
    scenes: [
      { t: "获得许可", k: "key",
        en: "You must <em>obtain</em> permission before entering the lab.",
        zh: "进入实验室前你必须获得许可。",
        n: "比 get 正式得多，常见于规章、合同、学术写作。obtain permission / a degree / a visa。" },
      { t: "获取数据", k: "chart",
        en: "Researchers <em>obtained</em> the data from hospital records.",
        zh: "研究人员从医院记录中获取了数据。",
        n: "科研语境固定说法：obtain data / evidence / results。" }
    ],
    colloc: [
      ["obtain permission", "获得许可"],
      ["obtain data", "获取数据"],
      ["obtain a degree", "取得学位"],
      ["obtain from", "从……获得"]
    ],
    confuse: [
      { w: "get", diff: "get 口语、通用；obtain 正式书面，且暗示「经过一定程序或努力」。" },
      { w: "acquire", diff: "acquire 强调「逐步习得/积累」（acquire skills / a habit）；obtain 强调「拿到手」这个结果。" }
    ],
    roots: [
      { p: "ob-", t: "朝向。" },
      { p: "tain", t: "握、持（拉丁 <b>tenere</b>）。同族：contain 握住→包含；maintain 用手持→维持；retain 留回来→保留；sustain 从下面托住→支撑。" }
    ],
    family: ["obtainable", "obtainment"],
    quiz: [
      { q: "Applicants must <code>______</code> a visa before departure.",
        opts: ["obtain", "obtainable", "obtainment", "obviously"], a: 0,
        why: "must + 动词原形，用 <b>obtain</b>。" },
      { q: "<code>obtain</code> 与 <code>acquire</code> 的关键差别：",
        opts: ["obtain 更口语", "acquire 强调逐步习得，obtain 强调拿到手的结果", "两者完全同义", "acquire 只用于物品"], a: 1,
        why: "acquire a skill / a habit 是「慢慢养成」；obtain a visa / permission 是「办下来」。" },
      { q: "<code>obtain</code> 的词根 <code>tain</code> 与哪个词同源？",
        opts: ["maintain", "certain", "attain", "A 和 C 都是"], a: 3,
        why: "<b>maintain</b>（用手持→维持）和 <b>attain</b>（朝向 + 触及→达到）都来自拉丁 tenere。certain 来自 certus（确定的），不同源。" }
    ]
  },

  "obvious": {
    core: "摆在路上、挡都挡不住——<strong>显而易见的</strong>。",
    break: ["ˈɒb", "vi", "əs"], stress: 0,
    scenes: [
      { t: "报告里的明显错误", k: "chart",
        en: "There is an <em>obvious</em> error in the second paragraph.",
        zh: "第二段有一个明显的错误。",
        n: "最常用义。it is obvious that… 是写作常用句式，比 everyone knows 正式。" },
      { t: "明显不高兴", k: "person",
        en: "It was <em>obvious</em> that she was upset.",
        zh: "很明显她不高兴。",
        n: "形容情绪、态度时也常用：obvious disappointment / relief。" }
    ],
    colloc: [
      ["it is obvious that…", "显然……"],
      ["for obvious reasons", "出于显而易见的原因"],
      ["the obvious answer", "显而易见的答案"],
      ["state the obvious", "说废话（陈述显而易见的事）"]
    ],
    confuse: [
      { w: "apparent", diff: "apparent 是「表面上看起来如此」，未必真实；obvious 是「确实如此，一看便知」。" },
      { w: "evident", diff: "evident 强调「有证据支持因而清楚」；obvious 强调「不需要证据，直接看得见」。" }
    ],
    roots: [
      { p: "ob-", t: "在前方、挡在面前。" },
      { p: "vi", t: "路（拉丁 <b>via</b>）。同族：via 经由；deviate 偏离道路；previous 先走一步的。" },
      { p: "-ous", t: "形容词后缀。「摆在路上」→ 挡在眼前 → 显而易见。" }
    ],
    family: ["obviously", "obviousness"],
    quiz: [
      { q: "It is <code>______</code> that the plan will fail.",
        opts: ["obvious", "obviously", "obviousness", "oblivious"], a: 0,
        why: "It is + 形容词 + that 从句，用 <b>obvious</b>。obviously 是副词，oblivious 是「没察觉的」，意思相反。" },
      { q: "<code>obvious</code> 与 <code>apparent</code> 的差别：",
        opts: ["obvious 更正式", "apparent 侧重「表面看起来」，obvious 侧重「确实一看便知」", "两者完全同义", "apparent 只用于否定"], a: 1,
        why: "apparent 常暗含「未必如此」；obvious 语气更确定。" },
      { q: "<code>obvious</code> 的词根 <code>vi</code>（路）还出现在：",
        opts: ["via", "visible", "visit", "vital"], a: 0,
        why: "<b>via</b> 就是「经由（某条路）」，与 obvious 同出拉丁 via。visible 来自 videre（看）。" }
    ]
  },

  "ideal": {
    core: "符合心中「原型」的——<strong>理想的、最合适的</strong>；名词是「理想」。",
    break: ["ai", "ˈdi", "əl"], stress: 1,
    scenes: [
      { t: "理想的学习地点", k: "book",
        en: "This library is an <em>ideal</em> place to study.",
        zh: "这个图书馆是学习的理想场所。",
        n: "注意 ideal 不是「完美无缺」，而是「最适合当前目的」。这是与 perfect 的关键区别。" },
      { t: "理想与现实", k: "heart",
        en: "In an <em>ideal</em> world, no one would go hungry.",
        zh: "在理想世界里，没有人会挨饿。",
        n: "in an ideal world 是写作高频开头，用来引出「现实并非如此」的转折。" }
    ],
    colloc: [
      ["ideal candidate", "理想人选"],
      ["ideal conditions", "理想条件"],
      ["in an ideal world", "在理想情况下"],
      ["be ideal for", "非常适合"]
    ],
    confuse: [
      { w: "perfect", diff: "perfect 是「绝对完美、无缺陷」；ideal 是「相对最合适」，允许有缺点。" },
      { w: "typical", diff: "typical 是「典型的、有代表性的」；ideal 是「最好的」。" }
    ],
    roots: [
      { p: "idea", t: "观念、原型（柏拉图意义上的「理念」）。" },
      { p: "-al", t: "形容词后缀。符合理念的 → 理想的。" }
    ],
    family: ["ideally", "idealize", "idealism", "idealist"],
    quiz: [
      { q: "This area is <code>______</code> for growing grapes.",
        opts: ["ideal", "idea", "ideally", "idealist"], a: 0,
        why: "be + 形容词 + for，用 <b>ideal</b>。ideally 是副词，idealist 是「理想主义者」。" },
      { q: "<code>ideal</code> 与 <code>perfect</code> 的差别：",
        opts: ["ideal 更口语", "perfect 是绝对完美，ideal 是「最适合当前目的」", "两者完全同义", "ideal 只能形容人"], a: 1,
        why: "ideal 允许有缺点，只要「合适」；perfect 才是无瑕疵。" },
      { q: "<code>In an ideal world</code> 在写作里通常用来：",
        opts: ["描述事实", "引出与现实相反的假设", "总结全文", "举例子"], a: 1,
        why: "它是虚拟语气的典型开头，暗示「现实并非如此」，后面常跟 would / could。" }
    ]
  },

  "ideology": {
    core: "一套成体系的<strong>观念</strong>——意识形态、思想体系，常带政治色彩。",
    break: ["ˌai", "di", "ˈɒ", "lə", "dʒi"], stress: 2,
    scenes: [
      { t: "政治意识形态", k: "globe",
        en: "The two parties differ sharply in <em>ideology</em>.",
        zh: "两党在意识形态上差异巨大。",
        n: "考研阅读里评论政治、社会思潮的高频词，常与 political / dominant 搭配。" },
      { t: "企业文化", k: "building",
        en: "The company's <em>ideology</em> values speed over caution.",
        zh: "这家公司的理念是速度优先于谨慎。",
        n: "也可用于组织文化，不一定指政治。" }
    ],
    colloc: [
      ["political ideology", "政治意识形态"],
      ["dominant ideology", "主流意识形态"],
      ["the ideology of", "……的意识形态"],
      ["ideological differences", "意识形态分歧"]
    ],
    confuse: [
      { w: "belief", diff: "belief 是个人相信的某件事；ideology 是成套的、系统化的观念体系。" },
      { w: "value", diff: "values 是「价值观」，偏个人/文化；ideology 偏政治与制度。" }
    ],
    roots: [
      { p: "ideo", t: "观念（idea）。" },
      { p: "-logy", t: "学科、体系（logos）。合起来：关于观念的体系。" }
    ],
    family: ["ideological", "ideologically", "ideologue"],
    quiz: [
      { q: "The conflict was driven by <code>______</code> rather than economics.",
        opts: ["ideology", "ideal", "idea", "ideally"], a: 0,
        why: "by + 名词，指「意识形态」，用 <b>ideology</b>。" },
      { q: "<code>ideology</code> 与 <code>belief</code> 的差别：",
        opts: ["ideology 更口语", "ideology 是成套的体系，belief 是单个信念", "两者完全同义", "belief 只能用于宗教"], a: 1,
        why: "ideology 是系统化的观念体系；belief 可以是任意一条信念。" },
      { q: "<code>ideology</code> 的后缀 <code>-logy</code> 表示：",
        opts: ["学科／体系", "……的人", "使……化", "否定"], a: 0,
        why: "-logy 表示「学科/体系」：biology 生物学、psychology 心理学、ideology 观念体系。" }
    ]
  },

  "identical": {
    core: "每一个细节都<strong>完全相同</strong>——比 similar 强得多，比 same 更书面。",
    break: ["ai", "ˈden", "ti", "kəl"], stress: 1,
    scenes: [
      { t: "同卵双胞胎", k: "person",
        en: "The twins are <em>identical</em>.",
        zh: "这对双胞胎长得一模一样。",
        n: "identical twins 是固定说法「同卵双胞胎」，与 fraternal twins（异卵）相对。" },
      { t: "两份一样的文件", k: "book",
        en: "The two copies are <em>identical</em> to each other.",
        zh: "这两份副本完全相同。",
        n: "固定搭配 be identical to / with。注意介词是 to 或 with，不是 as。" }
    ],
    colloc: [
      ["be identical to / with", "与……完全相同"],
      ["identical twins", "同卵双胞胎"],
      ["an identical copy", "一模一样的副本"],
      ["identical in size", "大小相同"]
    ],
    confuse: [
      { w: "similar", diff: "similar 是「相似」，允许差别；identical 是「完全相同」，零差别。" },
      { w: "same", diff: "same 口语、需加 the；identical 更书面，强调「逐项一致」。" }
    ],
    roots: [
      { p: "ident", t: "相同（拉丁 <b>idem</b>）。同族：identity 身份（同一性）；identify 认出（确认是同一个）。" },
      { p: "-ical", t: "形容词后缀。" }
    ],
    family: ["identically", "identity", "identify", "identification"],
    quiz: [
      { q: "The two samples are <code>______</code> in chemical composition.",
        opts: ["identical", "identify", "identity", "identification"], a: 0,
        why: "are + 形容词 + in，用 <b>identical</b>。" },
      { q: "<code>identical</code> 的正确搭配是：",
        opts: ["identical as", "identical to", "identical than", "identical for"], a: 1,
        why: "固定搭配 <b>be identical to / with</b>。" },
      { q: "<code>identical</code> 与 <code>similar</code> 的差别：",
        opts: ["identical 更口语", "similar 允许差异，identical 完全相同", "两者完全同义", "similar 程度更强"], a: 1,
        why: "similar 只是「像」；identical 是「一模一样」。" }
    ]
  },

  "identification": {
    core: "名词：<strong>识别、确认</strong>的过程；也可指<strong>身份证明</strong>。",
    break: ["ai", "ˌden", "ti", "fi", "ˈkei", "ʃən"], stress: 4,
    scenes: [
      { t: "出示身份证件", k: "key",
        en: "Please show some <em>identification</em> at the front desk.",
        zh: "请在前台出示身份证件。",
        n: "口语里 ID 就是这个词的缩写。这层是「证明你是谁的东西」。" },
      { t: "识别物种", k: "globe",
        en: "Accurate <em>identification</em> of the species is essential.",
        zh: "准确识别该物种至关重要。",
        n: "科研语境：identification of… 是「对……的鉴定/识别」。" }
    ],
    colloc: [
      ["identification card", "身份证"],
      ["fingerprint identification", "指纹识别"],
      ["identification with", "对……的认同"],
      ["under identification", "有待确认"]
    ],
    confuse: [
      { w: "identity", diff: "identity 是「身份本身」；identification 是「确认身份的过程」或「证件」。" },
      { w: "identify", diff: "identify 是动词；identification 是它的名词形式。" }
    ],
    roots: [
      { p: "ident", t: "相同。" },
      { p: "-fic", t: "做、使（拉丁 facere）。" },
      { p: "-ation", t: "名词后缀。使确认是同一个 → 识别。" }
    ],
    family: ["identify", "identity", "identical", "identifiable"],
    quiz: [
      { q: "You'll need two forms of <code>______</code> to open an account.",
        opts: ["identification", "identify", "identical", "identity"], a: 0,
        why: "「证件」是 <b>identification</b>。identity 是「身份」本身，不指证件。" },
      { q: "<code>identification</code> 与 <code>identity</code> 的差别：",
        opts: ["完全相同", "identification 是确认身份的过程/证件，identity 是身份本身", "identity 更正式", "identification 只能用于犯罪"], a: 1,
        why: "identity = 你是谁；identification = 证明你是谁的过程或材料。" },
      { q: "<code>identification</code> 的词根 <code>ident</code> 意思是：",
        opts: ["相同", "识别", "身份", "证明"], a: 0,
        why: "ident = 相同（idem）。identify 是「确认是同一个」，所以是「识别」。" }
    ]
  },

  "identify": {
    core: "确认「是同一个」——<strong>认出、鉴定</strong>；也可指<strong>找出、查明</strong>（原因、问题）。",
    break: ["ai", "ˈden", "ti", "fai"], stress: 1,
    scenes: [
      { t: "辨认照片里的人", k: "key",
        en: "Can you <em>identify</em> the man in this photo?",
        zh: "你能认出照片里的这个人吗？",
        n: "最常用义：确认某人/某物是谁。be identified as 是「被确认为」。" },
      { t: "找出原因", k: "chart",
        en: "Researchers <em>identified</em> three main causes of the decline.",
        zh: "研究人员找出了衰退的三个主要原因。",
        n: "第二义：identify the cause / problem / trend。考研阅读里研究类文章高频。" }
    ],
    colloc: [
      ["identify with", "认同；与……产生共鸣"],
      ["identify the cause", "查明原因"],
      ["be identified as", "被确认为"],
      ["identify A with B", "把 A 与 B 等同起来"]
    ],
    collocNote: "<b>identify with</b> 有两个意思：认同某人（I identify with the hero），或「把……等同于」。看主语判断。",
    confuse: [
      { w: "recognize", diff: "recognize 是「认出曾经见过的东西」，瞬间完成；identify 是「确认其身份/性质」，可能需要查证。" },
      { w: "identity", diff: "identify 是动词；identity 是名词「身份」。" }
    ],
    roots: [
      { p: "ident", t: "相同。" },
      { p: "-ify", t: "使……（动词后缀）。使确认是同一个 → 识别。" }
    ],
    family: ["identity", "identification", "identical", "identifiable"],
    quiz: [
      { q: "The police were able to <code>______</code> the suspect from CCTV footage.",
        opts: ["identify", "identity", "identification", "identical"], a: 0,
        why: "be able to + 动词原形，用 <b>identify</b>。" },
      { q: "<code>identify with</code> 的意思是：",
        opts: ["识别出", "认同／产生共鸣", "与……相同", "把……分开"], a: 1,
        why: "identify with sb/sth = 理解并认同对方（读者能对主人公产生共鸣）。" },
      { q: "<code>identify</code> 与 <code>recognize</code> 的差别：",
        opts: ["identify 更口语", "recognize 是认出见过的，identify 是确认身份或查明性质", "两者完全同义", "recognize 只能用于人脸"], a: 1,
        why: "recognize 强调「记忆匹配」；identify 强调「确认/查明」。" }
    ]
  }

};
