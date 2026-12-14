/* ==========================================================================
   考研英语 · 单词精讲内容
   --------------------------------------------------------------------------
   按 word.html 的六节结构组织。只放「值得讲」的词；没有条目的词由 app.js
   自动生成基础内容与练习题，不会出现空白页。

   字段说明
   --------
   core     一句话本质：讲清「到底是什么」，不复述词典释义
   use      用法要点 2~4 条：语法、搭配、易错、考法，每条独立成行
   break    发音拆解的音节数组        stress  重音在第几个（0 起）
   scenes   [{ t 场景名, img 配图 slug, cap 图注, en 英文例句, zh 中文, n 场景解释 }]
            img 对应 assets/img/<slug>.jpg；图注负责「画面 ↔ 词义」的连接
   colloc   [[英语搭配, 中文]]         collocNote 搭配上的坑
   confuse  [{ w 词, diff 区别 }]
   roots    [{ p 词根/词缀, t 说明 }]
   family   同族词（词库内会自动变成链接）
   quiz     [{ q 题干, opts 选项, a 正确下标, why 解析, kind 题型标签 }]
   ========================================================================== */
window.DETAILS = {

  "radiate": {
    core: "光、热、能量从中心<strong>向四周</strong>出去，是 radiate；自信、温暖从一个人身上透出来，也是 radiate。<br>两端共用一个画面：有源头，有方向，向外扩散——它不只是「发出」，而是「以中心为原点散开」。",
    use: [
      "作及物动词，直接接「被发出之物」，不加介词：<b>radiate heat / light / energy</b>。",
      "要说「从某处向外扩散」，用 <b>radiate from</b>，主语是被散发的东西，不是人。",
      "形容人时接抽象名词：<b>radiate confidence / warmth / calm</b>——写作里替换 show 的高分动作。",
      "同词根三兄弟别混：radiate 动词、radiant 形容词、radiation 名词，完形填空常在这里设空。"
    ],
    break: ["ˈrei", "di", "eit"], stress: 0,
    scenes: [
      { t: "太阳辐射", img: "radiate-1",
        cap: "光从云层缝隙里射下来，从一个方向散成许多条——radiate 的图形感都在这张图里。",
        en: "The sun <em>radiates</em> heat and light.",
        zh: "太阳散发出热量和光线。",
        n: "这是最本义的义项，主语通常是太阳、炉火、暖气片，宾语是不可数的 heat / light / energy。注意不能说 radiate out heat：radiate 本身已含「向外」，再加 out 是语义重复。" },
      { t: "一个人的气质", img: "radiate-2",
        cap: "真正有气场的人不靠表情用力，而是让人一进门就感觉到——情绪像光一样从人身上透出来。",
        en: "She <em>radiated</em> confidence the moment she walked in.",
        zh: "她一走进来就散发着自信。",
        n: "抽象用法：自信、热情、平静像光一样由内而外。写人物时 radiate calm 比 look calm 更有画面感，也比 show 少了「刻意表演」的味道。这层含义不带 from。" }
    ],
    colloc: [
      ["radiate heat / light", "散发热量／光"],
      ["radiate from", "从……向四周扩散"],
      ["radiate confidence", "散发自信"],
      ["radiate warmth", "散发暖意、热情"]
    ],
    collocNote: "<b>radiate from</b> 的主语是被散发之物：<i>Heat radiates from the stove.</i> 说人散发气质时直接用及物用法，不加 from。",
    confuse: [
      { w: "emit", diff: "都译「发出」，但 emit 强调「排出、放掉」，偏技术、中性，宾语多是气体、声音、辐射（emit gas / noise）；radiate 强调「以中心为原点向四周扩散」的图形感。说人散发的情绪不用 emit。" },
      { w: "radiant", diff: "radiant 是形容词「发光的、容光焕发的」，radiate 是动词。<i>a radiant smile</i> 是「灿烂的笑」；<i>a smile that radiates warmth</i> 才是「带出暖意的笑」。" }
    ],
    roots: [
      { p: "radi", t: "射线、辐条（拉丁 <b>radius</b>）。想象车轮的辐条从轴心射向四周——radiate 的画面就是这个。" },
      { p: "-ate", t: "动词后缀，「使……」。radi + ate = 使（能量）呈射线状向外出去。" }
    ],
    family: ["radiant", "radiation", "radiator", "radioactive"],
    quiz: [
      { q: "The old stove <code>______</code> warmth across the whole room.",
        opts: ["radiates", "radiate", "is radiated", "radiating"], a: 0, kind: "语法",
        why: "主语 <b>The old stove</b> 是第三人称单数，一般现在时谓语用 <b>radiates</b>。radiate 是原形，只配复数主语或 I / you；is radiated 变成被动，「炉子被散发热量」语义颠倒；radiating 是分词，句中无 be 动词，不能单独作谓语。" },
      { q: "「她一开口，整个房间都静了下来。」用 radiate 表达最贴切的是：",
        opts: ["Her calm radiated through the room.",
               "Her calm emitted through the room.",
               "Her calm was radiated through the room.",
               "Her calm radiated from the room."], a: 0, kind: "语境",
        why: "情绪向外扩散的抽象用法只有 radiate 成立。emit 用于气体、声音、光等可测量的物理量，说「平静」不自然；was radiated 是被动，把主动散发的主语变成受事；radiate from the room 意思反了——from 表示「从房间里往外散」，而原句是「房间内被她的平静笼罩」。" },
      { q: "下面哪个表达不成立？",
        opts: ["radiate heat", "radiate confidence", "radiate out heat", "radiate from the fireplace"], a: 2, kind: "搭配",
        why: "radiate 本身已含「向外」，再加 out 属语义重复。A 是物理义、B 是抽象义的典型搭配；D 用 from 表「从壁炉向外散」，语法与语义都成立。" }
    ]
  },

  "radiant": {
    core: "自己会<strong>发光、发热</strong>的——所以是「光芒四射的」；用在人身上，指喜悦从里面透出来的<strong>容光焕发</strong>。<br>关键在于「有光源」：它不是把环境照亮，而是自己就是那个光源。",
    use: [
      "修饰光、热、能量时是物理义：<b>radiant heat / radiant energy</b>（辐射热、辐射能）。",
      "修饰人时几乎固定褒义，指因喜悦或健康而发亮：<b>a radiant smile / she looked radiant</b>。",
      "固定搭配 <b>be radiant with</b> + 情绪名词：with joy / health / happiness。",
      "名词形式是 <b>radiance</b>（光辉、容光），不是 radiantion。"
    ],
    break: ["ˈrei", "di", "ənt"], stress: 0,
    scenes: [
      { t: "阳光明媚的早晨", img: "radiant-1",
        cap: "光斜斜地进来，屋里每样东西都跟着亮了——radiant 说的是这种「有来处的明亮」，不只是天气好。",
        en: "It was a <em>radiant</em> summer morning.",
        zh: "那是一个阳光灿烂的夏日清晨。",
        n: "写景时 radiant 比 sunny 更有画面感，因为它强调「光是从光源射出来的」。同类的还有 radiant blue sky——天空本身也像在发光。" },
      { t: "婚礼上的新娘", img: "radiant-2",
        cap: "这个场景是 radiant 在英语里最高频的画面：不是因为打扮，而是因为神情。",
        en: "She looked <em>radiant</em> on her wedding day.",
        zh: "婚礼那天她容光焕发。",
        n: "look / seem / be + radiant 是描写人物状态的高分结构。中文「容光焕发」偏书面，英文 look radiant 却是极自然的口语，写作里可以直接用。" }
    ],
    colloc: [
      ["radiant smile", "灿烂的笑容"],
      ["radiant heat", "辐射热"],
      ["radiant energy", "辐射能"],
      ["be radiant with joy", "喜气洋洋"]
    ],
    collocNote: "<b>radiant with</b> + 情绪，介词固定用 with；<b>radiant heat</b> 里的 radiant 是物理义，与人的神情无关。",
    confuse: [
      { w: "bright", diff: "bright 只说「亮」，是客观的物理量，可以说 a bright room；radiant 隐含「光源本身在发光发热」，所以房间本身不发光时用它就怪，但能形容人的神情。" },
      { w: "radiate", diff: "词性不同：radiant 是形容词，只能作定语或表语；radiate 是动词，要带宾语。<i>a radiant smile</i> ／ <i>a smile that radiates warmth</i>。" }
    ],
    roots: [
      { p: "radi", t: "射线、光线（同 radiate）。" },
      { p: "-ant", t: "形容词后缀，「具有……性质的」。radi + ant = 具有发光性质的。" }
    ],
    family: ["radiate", "radiation", "radiator", "radiance"],
    quiz: [
      { q: "After a week in the mountains she came back looking <code>______</code>.",
        opts: ["radiant", "radiate", "radiance", "radiating"], a: 0, kind: "语法",
        why: "looking 在这里是系动词，后面接形容词作表语，用 <b>radiant</b>。radiate 是动词原形；radiance 是名词；radiating 是分词，look 后面不能直接跟分词表状态。" },
      { q: "「客厅里灯很亮。」最自然的说法是：",
        opts: ["The living room was bright.",
               "The living room was radiant.",
               "The living room radiated.",
               "The living room was radiance."], a: 0, kind: "辨析",
        why: "房间本身不发光，只是被照亮，所以用 bright。radiant 要求主语是光源或有光从中透出的事物，形容房间会显得别扭；radiated 缺宾语——radiate 必须说明散发的是什么；was radiance 把名词填进表语位置，语法不通。" },
      { q: "She was radiant <code>______</code> health after the holiday.",
        opts: ["with", "of", "in", "by"], a: 0, kind: "搭配",
        why: "<b>be radiant with</b> + 情绪或状态名词是固定搭配：radiant with joy / health / happiness。其余介词在这个结构里都不成立。" }
    ]
  },

  "radical": {
    core: "从<strong>根</strong>上动手的。凡是被 radical 修饰的变化，都不是修修补补，而是连根改；用在人身上，就是「激进的」。<br>它和 radiate 共享 radi- 的拼写，却来自完全不同的词根——这是本课最值钱的一处辨析。",
    use: [
      "修饰 change / reform / shift / difference 时是「根本的、彻底的」，中性偏正式，考研阅读评价政策常用。",
      "修饰人或主张时是「激进的」，带政治立场，语气比 reformer 重得多。",
      "化学里的 <b>free radical</b> 是「自由基」，与「激进」无关，科普文中出现别按字面理解。",
      "词源陷阱：radical 的 radi 是拉丁 <b>radix</b>（根），不是 radiate 的 <b>radius</b>（射线）。"
    ],
    break: ["ˈræ", "di", "kl"], stress: 0,
    scenes: [
      { t: "根本性的改革", img: "radical-1",
        cap: "街头举起来的牌子要求的是「换一套制度」，而不是「改几个条款」——radical 的政治义就是从这种诉求里来的。",
        en: "The reform brought about <em>radical</em> changes in the industry.",
        zh: "这场改革给这个行业带来了根本性的变化。",
        n: "这里的 radical 不是「激进」，而是「动到根上」：不是调整税率，而是换一套分配方式。判断译成「根本」还是「激进」，看它修饰的对象——change / reform 中性，group / idea 带立场。" },
      { t: "激进分子", img: "radical-2",
        cap: "手里拿着扩音器的那个人：radical 作名词时，指主张彻底改变现有秩序的人。",
        en: "Radical groups called for the system to be abolished.",
        zh: "激进团体呼吁废除这一制度。",
        n: "作名词可数：a radical / radicals。它不必然贬义，但新闻报道里常带「不妥协、走极端」的暗示，比 reformer（改革者）激烈得多。" }
    ],
    colloc: [
      ["radical change", "根本性变革"],
      ["radical reform", "彻底改革"],
      ["radical idea", "激进的想法"],
      ["free radical", "（化学）自由基"]
    ],
    collocNote: "<b>free radical</b> 是化学术语，科普阅读里出现过；按「激进的」理解会读岔整句。",
    confuse: [
      { w: "fundamental", diff: "fundamental 是「基础的、根本的」，语气中立偏学术，指构成基础（fundamental principles）；radical 强调「彻底到推翻原有框架」，常暗示偏离常规。" },
      { w: "extreme", diff: "extreme 是「极端的」，指程度过头，纯贬义；radical 可以完全中性——a radical change 未必是坏事。" }
    ],
    roots: [
      { p: "radi", t: "这里是「根」（拉丁 <b>radix</b>），与 radiate 的 radi（射线）<b>同形不同源</b>。" },
      { p: "-cal", t: "形容词后缀。radi(根) + cal = 属于根的 → 根本的。" }
    ],
    family: ["radically", "radicalism", "radicalize"],
    quiz: [
      { q: "The new government introduced <code>______</code> reforms to the tax system.",
        opts: ["radical", "radiate", "radiation", "radically"], a: 0, kind: "语法",
        why: "修饰名词 reforms 需要形容词，用 <b>radical</b>。radiate 是动词；radiation 是名词「辐射」；radically 是副词，不能直接修饰名词（可说 radically reformed）。" },
      { q: "radical 与 radiate 共享拼写 <code>radi-</code>，二者真正的联系是：",
        opts: ["同源，都与「光」有关",
               "同形不同源：一个来自「根」，一个来自「射线」",
               "radical 由 radiate 派生而来",
               "纯属巧合，且两词含义也毫无关联"], a: 1, kind: "词源",
        why: "radical 的 radi 来自拉丁 <b>radix</b>（根），radiate 的 radi 来自 <b>radius</b>（射线）。拼写撞车，词源无关——所以不能靠拼写类推词义，这正是考研词汇题爱设的坑。" },
      { q: "The plan is too <code>______</code> for voters who prefer gradual change.",
        opts: ["radical", "fundamental", "radicalism", "radically"], a: 0, kind: "语境",
        why: "句中有 gradual（渐进的）作对照，需要「激进的」与之对立，用 <b>radical</b>。fundamental 是「基础的」，与 gradual 不构成对立；radicalism 是名词，前面已有 too 修饰形容词的位置；radically 是副词，不能作表语。" }
    ]
  },

  "object": {
    core: "同一个拼写，<strong>两种读法、两种身份</strong>：名词重音在前，是「物体、目标、宾语」；动词重音在后，是「反对」。<br>名词是「眼前那个东西」，动词是「把它挡回去」。",
    use: [
      "作动词「反对」必须接 <b>to</b>，且 to 是介词，后面跟名词或动名词：object to the plan / object to being treated like a child。",
      "<b>object to do</b> 是错的，这是考研语法最高频的失分点之一。",
      "名词的 <b>the object of the study</b> 是「研究对象」，不是「研究的物体」。",
      "名动异读靠重音区分：ˈɒbdʒekt（名）/ əbˈdʒekt（动）。record、present、permit 同一规律。"
    ],
    break: ["ˈɒb", "dʒekt"], stress: 0,
    scenes: [
      { t: "不明物体", img: "object-1",
        cap: "屏幕上那个没有身份的回波——UFO 的 O 就是 object，最本义的「眼前这个东西」。",
        en: "An unidentified <em>object</em> appeared on the radar.",
        zh: "雷达上出现了一个不明物体。",
        n: "最本义的义项：一个能被感知、但不一定知道是什么的「东西」。所以 unidentified flying object 直译是「未被识别的飞行物体」。" },
      { t: "提出反对", img: "object-2",
        cap: "会议桌上举起来的手：object 作动词时，动作是「当面对某事提出异议」。",
        en: "Many residents <em>object</em> to the plan to build a factory here.",
        zh: "许多居民反对在这里建工厂的计划。",
        n: "动词义的固定结构是 object to + 名词/动名词。写作里它比 I don't agree 正式，比 oppose 更强调「公开提出异议」这个动作本身。" }
    ],
    colloc: [
      ["object to sth / doing sth", "反对某事／做某事"],
      ["a solid object", "固体"],
      ["the object of the study", "研究的目的、对象"],
      ["unidentified flying object", "不明飞行物"]
    ],
    collocNote: "<b>object to doing</b>，不是 object to do。同类还有 oppose doing、be used to doing、look forward to doing——介词后面一律用 -ing。",
    confuse: [
      { w: "oppose", diff: "oppose 是立场上的「反对」，及物，直接跟宾语（oppose the plan）；object 更强调「提出异议」这个动作，必须加 to，且常用于会议、法庭等有程序的场合。" },
      { w: "objective", diff: "objective 是「客观的」或「目标」；object 是「物体／反对」。只差两个字母，词性和意思全变。" }
    ],
    roots: [
      { p: "ob-", t: "朝向、对着；也可表示「反对」。" },
      { p: "ject", t: "投、扔（拉丁 <b>jacere</b>）。同族：project 向前投→项目/投影；reject 扔回去→拒绝；inject 投进去→注射；subject 投在下面→主题/臣民。" }
    ],
    family: ["objection", "objective", "objectionable", "objector"],
    quiz: [
      { q: "She objects <code>______</code> like a child.",
        opts: ["to being treated", "to be treated", "being treated", "to treat"], a: 0, kind: "语法",
        why: "object to 的 to 是介词，后面要用动名词；且 she 与 treat 是被动关系，所以是 <b>being treated</b>。to be treated 把 to 误当不定式符号；being treated 缺了介词 to；to treat 既缺被动、又误用不定式。全句：She objects to being treated like a child." },
      { q: "<code>object</code> 作名词与作动词时，重音位置是：",
        opts: ["都在第一音节", "名词在第一音节，动词在第二音节",
               "都在第二音节", "名词在第二音节，动词在第一音节"], a: 1, kind: "语音",
        why: "名词 <b>ˈɒbdʒekt</b>，动词 <b>əbˈdʒekt</b>。英语里 record / present / permit / produce 都是「名重前、动重后」，这条规律可以整族迁移。" },
      { q: "<code>The object of the survey was to test public attitudes.</code> 句中 object 的意思是：",
        opts: ["目的", "物体", "反对", "宾语"], a: 0, kind: "语境",
        why: "the object of 在这里是「目的、目标」，等于 aim——后半句 to test public attitudes 已经把这个目的说清楚了。不是「物体」；也不是语法术语「宾语」，那要在分析句子成分的语境里才成立。" }
    ]
  },

  "objective": {
    core: "把注意力「投」向的那个东西是<strong>目标</strong>；不带私人偏向地看它，就是<strong>客观</strong>。<br>一个词两副面孔，都和 object 同源——它们的共同动作是「投」。",
    use: [
      "作形容词是「客观的、不带个人好恶的」，反义 <b>subjective</b>，阅读态度题的固定考点。",
      "作名词是「目标」，比 goal 正式：<b>achieve an objective / primary objective</b>。",
      "形容词搭配 <b>be objective about sth</b>，介词是 about，不是 to。",
      "与 object 分工清楚：object 是「物体」或动词「反对」，objective 才是「客观的／目标」。"
    ],
    break: ["əb", "ˈdʒek", "tiv"], stress: 1,
    scenes: [
      { t: "客观报道", img: "objective-1",
        cap: "记者的立场不该写进稿子里：objective 说的是「只呈现事实，不掺判断」。",
        en: "A good journalist should remain <em>objective</em>.",
        zh: "好的记者应当保持客观。",
        n: "形容词义的核心在「不掺入个人好恶」。问作者态度时，objective 是常见答案，它和 subjective（主观的）、biased（有偏见的）构成一条态度光谱。" },
      { t: "项目目标", img: "objective-2",
        cap: "拆到可以逐条执行的白板：objective 是「可衡量、要达成的靶子」，不是模糊的愿望。",
        en: "Our <em>objective</em> is to cut costs by twenty percent.",
        zh: "我们的目标是把成本降低百分之二十。",
        n: "名词义比 goal 正式，且更强调「可量化、可考核」。所以商业计划里写 objective，后面通常跟着具体数字——这句的 twenty percent 就是这个道理。" }
    ],
    colloc: [
      ["objective analysis", "客观分析"],
      ["achieve an objective", "实现目标"],
      ["objective reality", "客观现实"],
      ["primary objective", "首要目标"]
    ],
    collocNote: "形容词搭配 <b>be objective about sth</b>；名词搭配 achieve / meet / pursue an objective。两者不要混着套。",
    confuse: [
      { w: "subjective", diff: "subjective 是「主观的」，与 objective 正好相反。态度题里看到 subjective，基本等于「作者认为这样不可取」。" },
      { w: "goal", diff: "goal 更泛、更口语，可以是很远的愿望；objective 更正式，强调可衡量、可分解成步骤。" }
    ],
    roots: [
      { p: "ob- + ject", t: "「投向前方」——注意力投向的那个点就是目标；不带偏向地看它，就是客观。" },
      { p: "-ive", t: "形容词与名词后缀。objective 同时保留两种词性，靠句中位置区分。" }
    ],
    family: ["object", "objection", "objectivity", "objectively"],
    quiz: [
      { q: "The report offers a(n) <code>______</code> account of both sides of the dispute.",
        opts: ["objective", "object", "objection", "objectively"], a: 0, kind: "语法",
        why: "修饰名词 account 要用形容词，<b>objective</b> 正确。object 是名词「物体」或动词「反对」；objection 是名词「异议」；objectively 是副词，不能修饰名词。" },
      { q: "「我们的目标是明年进入三个新市场。」最自然的是：",
        opts: ["Our objective is to enter three new markets next year.",
               "Our objective is enter three new markets next year.",
               "Our objectives is to enter three new markets next year.",
               "Our object is to enter three new markets next year."], a: 0, kind: "语境",
        why: "主语 objective 为单数，be 动词用 is，后接不定式 to enter——A 完整。B 缺 to，is 后面不能直接跟动词原形；C 主谓不一致（复数 objectives 配 is）；D 用 object 表「目标」不合习惯，object 作名词指「物体」，表「目标」用 objective 或 aim。" },
      { q: "<code>objective</code> 的反义词是：",
        opts: ["subjective", "objection", "abstract", "obvious"], a: 0, kind: "语义",
        why: "<b>objective</b>（客观的）↔ <b>subjective</b>（主观的），这对词是阅读态度题的固定考点。objection 是「异议」，abstract 是「抽象的」，obvious 是「明显的」，都不构成反义。" }
    ]
  },

  "objection": {
    core: "object 的名词形式：一条<strong>被提出来的异议</strong>。它不是「反对的情绪」，而是「反对的话」——所以能 raise、能被 overrule。",
    use: [
      "固定搭配 <b>raise an objection to</b>：对某事提出异议，动词用 raise，介词用 to。",
      "<b>have no objection to</b> + 名词/动名词 = 不反对，是邮件与会议里最礼貌的同意方式。",
      "法庭场景的两个固定说法：<b>objection overruled</b>（异议被驳回）／<b>objection sustained</b>（异议成立）。",
      "与 opposition 分工：objection 是「一条具体意见」，opposition 是「成规模的反对力量」。"
    ],
    break: ["əb", "ˈdʒek", "ʃən"], stress: 1,
    scenes: [
      { t: "会议上提异议", img: "objection-1",
        cap: "会议桌上有人开口，提出一条具体的问题——objection 数的是「条数」，不是「情绪」。",
        en: "She raised an <em>objection</em> to the proposal.",
        zh: "她对这项提议提出了异议。",
        n: "注意动词是 raise，不是 make up。反对的内容用 to 引出：an objection to the proposal。会议记录里的常见句是 There were no objections.（没有异议。）" },
      { t: "法律上的异议", img: "objection-2",
        cap: "法庭上律师站起来的那一句，就是这个名词：程序性的、必须当场裁决的反对。",
        en: "The judge overruled the <em>objection</em>.",
        zh: "法官驳回了这项异议。",
        n: "这一层是程序性的：律师一喊 objection，法官当场裁决 overrule（驳回）或 sustain（支持）。美剧法庭戏高频，也曾出现在考研翻译题里。" }
    ],
    colloc: [
      ["raise an objection to", "对……提出异议"],
      ["have no objection to", "不反对……"],
      ["objection overruled", "异议被驳回"],
      ["objection sustained", "异议成立"]
    ],
    collocNote: "动词固定用 <b>raise</b>，介词固定用 <b>to</b>。写成 make an objection on 就是搭配错误。",
    confuse: [
      { w: "opposition", diff: "opposition 多指有组织的「反对阵营、反对党」；objection 指「一条具体的反对意见」，可数、可逐条回应。" },
      { w: "object", diff: "object 可作动词「反对」；objection 只能是名词，且必须由人提出——它是一句话，不是一个态度。" }
    ],
    roots: [
      { p: "ob- + ject + -ion", t: "「把（反对意见）投过去」+ 名词后缀。同族 rejection（拒绝）、injection（注射）都是 ject 家族。" }
    ],
    family: ["object", "objector", "objective"],
    quiz: [
      { q: "If you have no <code>______</code> to the plan, we will start on Monday.",
        opts: ["objection", "object", "objective", "objecting"], a: 0, kind: "语法",
        why: "have no objection to 是固定结构，需要名词 <b>objection</b>。object 作名词是「物体」，have no object to 不表示「不反对」；objective 是「目标／客观的」，语义不合；objecting 是动名词，have no objecting to 不成立。" },
      { q: "「法官驳回了异议。」用最标准的法庭说法是：",
        opts: ["The judge overruled the objection.",
               "The judge refused the objection.",
               "The judge denied the objection.",
               "The judge objected the objection."], a: 0, kind: "搭配",
        why: "法庭对异议的标准动词只有两个：<b>overrule</b>（驳回）与 <b>sustain</b>（支持）。refuse 的对象是请求、提议；deny 的对象是事实或权利；object 是不及物动词，不能带宾语，D 同时犯了两个错。" },
      { q: "<code>objection</code> 与 <code>opposition</code> 的主要区别是：",
        opts: ["objection 是可逐条回应的具体意见，opposition 常指成规模的反对力量",
               "objection 只能用于法庭，opposition 只能用于政治",
               "opposition 更口语，objection 更书面",
               "objection 指态度，opposition 指行为"], a: 0, kind: "辨析",
        why: "objection 是「一条话」，opposition 是「一股力量」——这是两者最本质的分工。B 把使用场景窄化了，两者都不限于单一领域；C 不是主要区别，两者都是正式用词；D 说反了：objection 是具体的表达，opposition 才是整体态度与阵营。" }
    ]
  },

  "obligation": {
    core: "被「绑」上的东西——法律、合同或道义上<strong>必须履行</strong>的那一份。<br>它不问你想不想，只问躲不躲得掉。",
    use: [
      "常与 <b>legal / contractual / statutory / moral</b> 搭配，说明义务的来源。",
      "动词用 <b>fulfill / meet / discharge</b> an obligation（履行义务）。",
      "<b>be under no obligation to do</b> = 没有义务做，是礼貌拒绝的标准说法。",
      "与 duty 分工：duty 绑在职位上，obligation 绑在契约与道义上。"
    ],
    break: ["ˌɒb", "li", "ˈgei", "ʃən"], stress: 2,
    scenes: [
      { t: "合同义务", img: "obligation-1",
        cap: "签下名字之后，纸面上的条款就变成了「必须做的事」——obligation 的分量全在这一笔签名里。",
        en: "The company has a legal <em>obligation</em> to protect users' data.",
        zh: "公司有保护用户数据的法律义务。",
        n: "法律与合同语境最高频。结构是 have an obligation to do，不定式说明义务的内容；换成 for doing 就不地道。" },
      { t: "道德责任", img: "obligation-2",
        cap: "没人逼你停下来帮忙，但你仍然觉得该停——这就是 moral obligation。",
        en: "We have a moral <em>obligation</em> to help those in need.",
        zh: "我们在道义上有帮助需要帮助的人的责任。",
        n: "moral obligation 是写作高频短语，比 I think we should 更有分量：它把主张说成「公认的道义」，而不是个人意见。" }
    ],
    colloc: [
      ["legal obligation", "法律义务"],
      ["fulfill an obligation", "履行义务"],
      ["under no obligation", "没有义务"],
      ["moral obligation", "道义责任"]
    ],
    collocNote: "结构是 <b>have an obligation to do</b>；表「没有义务」用 <b>be under no obligation to do</b>，不是 have not obligation。",
    confuse: [
      { w: "duty", diff: "duty 更像「岗位职责」，与职位、班次绑定（on duty）；obligation 更像「契约上欠着的债」，可被追责。" },
      { w: "responsibility", diff: "responsibility 范围最宽，还能指「责任心」这种品质；obligation 强调「不可推卸」，不带感情色彩。" }
    ],
    roots: [
      { p: "ob-", t: "加于……之上。" },
      { p: "lig", t: "绑（拉丁 <b>ligare</b>）。同族：oblige 使承担义务、ligament 韧带、league 联盟（原义「绑在一起」）。" },
      { p: "-ation", t: "名词后缀。绑上去的东西 → 义务。" }
    ],
    family: ["oblige", "obligatory", "obligate"],
    quiz: [
      { q: "Employers have a legal <code>______</code> to provide a safe workplace.",
        opts: ["obligation", "oblige", "obligatory", "obliging"], a: 0, kind: "语法",
        why: "a legal + 名词，用 <b>obligation</b>。oblige 是动词；obligatory 是形容词，a legal obligatory 两个形容词叠用不通；obliging 是形容词「乐于助人的」，语义不合。" },
      { q: "「你不必留下来。」最贴切的是：",
        opts: ["You are under no obligation to stay.",
               "You have no obligation stay.",
               "You are no obligation to stay.",
               "You have not obligation to stay."], a: 0, kind: "搭配",
        why: "固定表达 <b>be under no obligation to do</b>。B 缺 to——obligation 后面的不定式必须带 to；C 缺 under，名词不能直接作表语；D 否定词位置错误，应为 no obligation 或 not have any obligation。" },
      { q: "<code>obligation</code> 的词根 <code>lig</code> 意思是：",
        opts: ["绑（ligare）", "读、选（legere）", "看（videre）", "携带（ferre）"], a: 0, kind: "词源",
        why: "lig = 绑。所以 obligation 是「被绑上的东西」，oblige 是「把义务绑到某人身上」。另外三个都是真实词根，但属于别的词族：leg 见 legible / lecture，vid 见 vision，fer 见 transfer。" }
    ]
  },

  "oblige": {
    core: "把义务「绑」到别人身上，是<strong>迫使</strong>；反过来替人卸下负担，是<strong>帮忙、效劳</strong>。<br>同一个词，方向相反——看主语站在谁的立场上。",
    use: [
      "<b>be obliged to do</b> = 不得不做（因法律、规定或形势），新闻与法律文本高频。",
      "<b>oblige sb to do</b> = 迫使某人做，主语常是 law / rules / circumstances。",
      "表「效劳」的老式客气用法：<b>much obliged</b>（非常感谢）、Could you oblige me with a pen?",
      "别与 obligation 混：be obliged to do 是「处境上不得不」，have an obligation to do 是「名下有这项义务」。"
    ],
    break: ["ə", "ˈblaidʒ"], stress: 1,
    scenes: [
      { t: "法律迫使", img: "oblige-1",
        cap: "条文写在纸上，落到人身上就变成「不得不」——oblige 的方向是「把责任压下去」。",
        en: "The law <em>obliges</em> employers to provide safety training.",
        zh: "法律迫使雇主提供安全培训。",
        n: "结构 oblige sb to do，主语是施压的来源（law / rules / circumstances）。被动式 be obliged to do 更常见：Employers are obliged to provide training." },
      { t: "礼貌地请人帮忙", img: "oblige-2",
        cap: "替人搭把手，就是替人卸下负担——这是 oblige 的另一半含义，语气很客气。",
        en: "Could you <em>oblige</em> me with a pen?",
        zh: "能劳驾借我一支笔吗？",
        n: "这层「效劳」义在日常口语里少见，但考研翻译会出现 much obliged（非常感谢）。看到它别往「义务」上想，先看语境：是在托人办事，还是在陈述规定。" }
    ],
    colloc: [
      ["be obliged to do", "不得不做"],
      ["oblige sb to do", "迫使某人做"],
      ["much obliged", "非常感谢（旧式礼貌）"],
      ["feel obliged to", "觉得有义务"]
    ],
    collocNote: "<b>oblige sb to do</b> 里的 to 是不定式符号；<b>be obliged to sb</b> 的 to 才是介词，意思是「感激某人」。两种 to 别混。",
    confuse: [
      { w: "force", diff: "force 是「用强力迫使」，语气强硬，常含压迫感；oblige 是「因法律或义务而必须」，正式、中性。" },
      { w: "obligation", diff: "oblige 是动词，obligation 是名词。be obliged to do 强调「不得不然」的处境，have an obligation to do 强调「名下有一项义务」。" }
    ],
    roots: [
      { p: "ob- + lig", t: "「把（责任）绑上去」。同族 obligation、ligament、league。" }
    ],
    family: ["obligation", "obligatory", "obliging"],
    quiz: [
      { q: "Passengers are <code>______</code> to show their tickets at the gate.",
        opts: ["obliged", "oblige", "obligation", "obliging"], a: 0, kind: "语法",
        why: "be + 过去分词构成被动，be obliged to do = 不得不做。oblige 是原形，不能跟在 are 后面；obligation 是名词，are obligation 语法不通；obliging 是形容词「乐于助人的」，与检票的语境不符。" },
      { q: "<code>be obliged to do</code> 最接近的意思是：",
        opts: ["不得不做", "乐意做", "被禁止做", "被允许做"], a: 0, kind: "语义",
        why: "它表示「因义务、法律或形势而不得不」，不含「愿意」。表愿意用 be willing to do；be allowed to do 是「被允许」，be forbidden to do 才是「被禁止」。" },
      { q: "The law <code>______</code> companies to report their emissions annually.",
        opts: ["obliges", "oblige", "obliged", "obliging"], a: 0, kind: "语法",
        why: "主语 The law 是第三人称单数，且 annually 表明是一般性的规定，用一般现在时 <b>obliges</b>。oblige 配复数主语；obliged 是过去式或过去分词；obliging 是形容词，不能作谓语。" }
    ]
  },

  "obscure": {
    core: "被「盖住」了——所以看不清、读不懂，也没人知道。<br>形容词是<strong>晦涩、鲜为人知</strong>，动词是<strong>遮住、使模糊</strong>；两端都是「本该看见的东西看不见了」。",
    use: [
      "形容文字、理论：<b>a rather obscure poem / obscure meaning</b>，指内容艰深或冷僻，不是「写得含糊」。",
      "形容人或事物：<b>an obscure writer</b> = 默默无闻的作家。",
      "作动词是「遮蔽」，可实可虚：Clouds obscured the moon. / Prejudice obscured his judgment.",
      "三分法：vague 是说话人没讲清，ambiguous 是有两种解释，obscure 是根本看不懂或不为人知。"
    ],
    break: ["əb", "ˈskjuə"], stress: 1,
    scenes: [
      { t: "晦涩的诗", img: "obscure-1",
        cap: "字迹还在，意思却读不进去——obscure 说的是「内容本身有门槛」，不是读者水平不够。",
        en: "The poem is beautiful but rather <em>obscure</em>.",
        zh: "这首诗很美，但相当晦涩。",
        n: "它评价的是作品本身。阅读里评价学术文章、理论时常见，语气比 difficult 更书面，也暗含「本可以写清楚」的轻微批评。" },
      { t: "云遮月", img: "obscure-2",
        cap: "云飘过来，月亮还在，只是看不见了——动词义的画面就是这层「被盖上」。",
        en: "Thick clouds <em>obscured</em> the moon.",
        zh: "厚云遮住了月亮。",
        n: "动词义可实可虚。实指遮蔽物体：clouds obscure the moon；虚指蒙蔽判断：Prejudice obscured his judgment. 两种用法都是「让本该看见的东西看不见」。" }
    ],
    colloc: [
      ["obscure meaning", "晦涩的含义"],
      ["an obscure fact", "鲜为人知的事实"],
      ["be obscured by", "被……遮蔽"],
      ["obscure the issue", "把问题搅浑"]
    ],
    collocNote: "obscure 作动词是及物动词，必须带宾语；要表达「变模糊」，用被动 be obscured 或系表 become obscure。",
    confuse: [
      { w: "vague", diff: "vague 是「说得含糊」，说话人自己没讲清；obscure 是内容艰深或冷僻，读者看不懂。责任方不同。" },
      { w: "ambiguous", diff: "ambiguous 是「有两种以上解释」，属于歧义；obscure 是「连一种解释都摸不到」。" }
    ],
    roots: [
      { p: "ob-", t: "在上方、覆盖。" },
      { p: "scur", t: "遮盖。合起来：被盖在上面 → 看不清。" },
      { p: "-e", t: "形容词与动词同形，靠句中位置区分：an obscure poem / clouds obscure the moon。" }
    ],
    family: ["obscurity", "obscurely"],
    quiz: [
      { q: "The meaning of the passage is <code>______</code> to most readers.",
        opts: ["obscure", "obscurely", "obscurity", "obscured"], a: 0, kind: "语法",
        why: "is 后面接形容词作表语，用 <b>obscure</b>。obscurely 是副词；obscurity 是名词；obscured 是被动分词，指「被遮蔽」，而原句说的是「内容本身难懂」。" },
      { q: "Darkness <code>______</code> the path ahead.",
        opts: ["obscured", "obscure", "obscurity", "obscurely"], a: 0, kind: "语法",
        why: "句中需要一个谓语动词，且叙述的是已发生的情形，用过去式 <b>obscured</b>。obscure 是原形，与单数主语 Darkness 的时态不符；obscurity 与 obscurely 都不是动词。" },
      { q: "<code>obscure</code> 与 <code>vague</code> 的关键差别是：",
        opts: ["vague 是表达含糊，obscure 是内容艰深或冷僻",
               "obscure 更口语，vague 更书面",
               "两者可以完全互换",
               "vague 只能形容人，obscure 只能形容事物"], a: 0, kind: "辨析",
        why: "vague 侧重「说话人没讲清楚」，obscure 侧重「内容本身有门槛，或不为人知」。两者都表示「不清楚」，但归因不同——这正是阅读题区分近义选项的抓手。B 反了；C 忽略了责任方的差异；D 都过于绝对，vague 也能形容计划，obscure 也能形容人。" }
    ]
  },

  "observation": {
    core: "名词：<strong>观察、观测</strong>这个过程；也可以指「观察之后说出的那一句」。<br>从「看」跨到「说」，这一步是考研阅读的常考点。",
    use: [
      "不可数时指「观察」这件事：<b>under observation</b>（处于观察中）、<b>close observation</b>（密切观察）。",
      "可数时指「一条观察到的意见」：<b>make an observation</b>。",
      "<b>observation of</b> 是「对……的观察」；<b>observation on</b> 是「关于……的评论」——介词换了，意思就换。",
      "别与 <b>observance</b>（遵守、奉行）混：拼写只差几个字母，是法律与宗教语境的常考陷阱。"
    ],
    break: ["ˌɒb", "zəː", "ˈvei", "ʃən"], stress: 2,
    scenes: [
      { t: "科学观察", img: "observation-1",
        cap: "镜头下被记录下来的细节：observation 是科研的方法论，比 look 严谨一个量级。",
        en: "The theory is based on years of careful <em>observation</em>.",
        zh: "这一理论建立在多年细致观察的基础上。",
        n: "科研语境的标准词。医院里 under observation 是「留观」，实验室里是「观测」——同一个短语，两种场景，但都不含「评论」义。" },
      { t: "一句评论", img: "observation-2",
        cap: "两个人聊天时那句「我注意到……」，也是 observation：它不只是一次看，而是「看出来的话」。",
        en: "He made an <em>observation</em> about the weather.",
        zh: "他就天气说了一句。",
        n: "make an observation = 发表看法，而且是「基于观察」的看法。阅读里说 the author's observations，往往指作者的若干条论断，而不是他看了什么。" }
    ],
    colloc: [
      ["under observation", "处于观察中"],
      ["make an observation", "发表评论、提出观察意见"],
      ["close observation", "密切观察"],
      ["observation deck", "观景台"]
    ],
    collocNote: "<b>observation</b>（观察）与 <b>observance</b>（遵守）是两个词，法律与宗教语境里常考后者。",
    confuse: [
      { w: "remark", diff: "remark 是随口一说，不必有依据；observation 是「基于观察得出」的评论，更审慎、更学术。" },
      { w: "observe", diff: "observe 是动词，observation 是名词；而且 observation 并没有「遵守」这层含义——那是另一个词 observance。" }
    ],
    roots: [
      { p: "ob-", t: "朝向。" },
      { p: "serv", t: "看守、保持（拉丁 <b>servare</b>）。同族：preserve 预先守住→保存；reserve 留起来→预订；conservation 保护。" },
      { p: "-ation", t: "名词后缀。" }
    ],
    family: ["observe", "observer", "observatory", "observant"],
    quiz: [
      { q: "The patient was kept under <code>______</code> for 24 hours.",
        opts: ["observation", "observe", "observant", "observatory"], a: 0, kind: "搭配",
        why: "固定搭配 <b>under observation</b>（留观），需要名词。observe 是动词；observant 是形容词「观察力敏锐的」；observatory 是「天文台」，与病房语境无关。" },
      { q: "<code>make an observation</code> 在学术语境里的意思是：",
        opts: ["提出一条观察到的见解", "进行一次实验", "进行观察这个动作", "被别人观察"], a: 0, kind: "语义",
        why: "make an observation 是「提出一条看法」，学者用它引出论断。要表达「做观察」这个动作，用 carry out observations 或直接用动词 observe；「被观察」是 be observed。" },
      { q: "<code>observation</code> 的词根 <code>serv</code>（看守）与下面哪个词同源？",
        opts: ["preserve", "service", "severe", "servant"], a: 0, kind: "词源",
        why: "<b>preserve</b>（pre + servare，预先守住）与 observe 同出拉丁 servare。service / servant 来自拉丁 servus（奴仆），severe 来自 severus（严厉），都不同源。" }
    ]
  },

  "observe": {
    core: "三个义项都要考：<strong>观察</strong>、<strong>遵守</strong>、<strong>庆祝</strong>。<br>它们不矛盾——「守着」可以是对着一个东西看，也可以是守着规矩、守着日子。",
    use: [
      "观察义可接从句：<b>observe that…</b>（注意到……），学术写作常用。",
      "遵守义相当于 obey，宾语是 rule / law / limit / ceasefire。",
      "庆祝义是 celebrate 的书面替代，宾语是节日：<b>observe the Spring Festival</b>。",
      "被动 <b>be observed to do</b> 是「被观察到做某事」，阅读里出现过。"
    ],
    break: ["əb", "ˈzəːv"], stress: 1,
    scenes: [
      { t: "仔细观察", img: "observe-1",
        cap: "举起望远镜，把注意力钉在一个目标上——observe 是有目的的看，不是随便看看。",
        en: "Scientists <em>observed</em> the reaction closely.",
        zh: "科学家们密切观察了这一反应。",
        n: "最常用义，强调「主动、系统」。被动 be observed to do 是考点：The particle was observed to change colour.（观察到该粒子变色。）" },
      { t: "遵守规则", img: "observe-2",
        cap: "路边那块限速牌：observe 的第二个义项就是「照着它做」。",
        en: "All drivers must <em>observe</em> the speed limit.",
        zh: "所有司机都必须遵守限速。",
        n: "这是最容易被忽略的义项：observe = obey。宾语常是 rule / law / speed limit / ceasefire。阅读里看到 observe the law，绝不要译成「观察法律」。" },
      { t: "庆祝节日", img: "observe-3",
        cap: "一年里固定要过的那几天：observe 的第三义是「按习俗把日子过掉」。",
        en: "Do you <em>observe</em> Christmas in your family?",
        zh: "你们家过圣诞节吗？",
        n: "同义 celebrate，但更书面，也更强调「遵循传统」。写作里说 observe a tradition，比 follow a tradition 更正式。" }
    ],
    colloc: [
      ["observe a rule", "遵守规则"],
      ["observe a holiday", "过节"],
      ["observe that…", "注意到……"],
      ["be observed to do", "被观察到做……"]
    ],
    collocNote: "三个义项靠宾语区分：接 rule / law / limit 是「遵守」，接 festival / holiday 是「庆祝」，接现象或从句是「观察」。",
    confuse: [
      { w: "watch", diff: "watch 是「持续地看」，偏休闲，可以心不在焉；observe 是有目的的观察，且能表示遵守与庆祝。" },
      { w: "notice", diff: "notice 是「无意间注意到」，一瞬间完成；observe 是主动、系统地看，可以持续很久。" }
    ],
    roots: [
      { p: "ob- + serv", t: "「朝守着」→ 盯着看 → 观察；引申为「守着规矩」→ 遵守；再引申为「守着日子」→ 过节。三个义项是一条线拉出来的。" }
    ],
    family: ["observation", "observer", "observant", "observatory"],
    quiz: [
      { q: "All members must <code>______</code> the rules of the club.",
        opts: ["observe", "observation", "observant", "observatory"], a: 0, kind: "语法",
        why: "must 后面接动词原形，且此处是「遵守」义，用 <b>observe</b>。其余三个都不是动词：observation 是名词，observant 是形容词，observatory 是名词「天文台」。" },
      { q: "下面哪一句里的 <code>observe</code> 表示「庆祝」？",
        opts: ["We observed the stars all night.",
               "They observe the Spring Festival.",
               "Please observe the traffic rules.",
               "He was observed to leave early."], a: 1, kind: "语义",
        why: "observe + 节日 = 过节。A 接 the stars，是「观察」；C 接 rules，是「遵守」；D 是 be observed to do，「被看到」。" },
      { q: "阅读中遇到 <code>observe the ceasefire</code>，最准确的译法是：",
        opts: ["遵守停火协议", "观察停火协议", "庆祝停火协议", "注意到停火协议"], a: 0, kind: "语境",
        why: "ceasefire（停火）是需要「守着」的约定，与 rule / law 同类，所以是「遵守」。判断依据是宾语的性质，而不是 observe 本身——这正是这个词的考法：先看宾语，再定词义。" }
    ]
  },

  "obsession": {
    core: "一个念头在脑子里<strong>坐着不走</strong>——痴迷、执念。<br>它比「兴趣」重得多，且几乎总带「过度、失控」的暗示。",
    use: [
      "固定搭配 <b>obsession with sth</b>：对某事的痴迷，介词是 with。",
      "可数：an obsession / obsessions；也说 <b>become an obsession</b>（成了执念）。",
      "<b>national obsession</b> 是媒体常用说法，指「全国上下都在追的事」。",
      "中性偏贬：写「热爱」别用它，用 passion / interest。"
    ],
    break: ["əb", "ˈse", "ʃən"], stress: 1,
    scenes: [
      { t: "对手机的痴迷", img: "obsession-1",
        cap: "屏幕的光打在脸上，时间不见了——obsession 不问你喜欢不喜欢，只问你停不停得下来。",
        en: "His <em>obsession</em> with social media worries his parents.",
        zh: "他对社交媒体的痴迷让父母担忧。",
        n: "结构 obsession with + 名词或动名词。这词几乎总带负面色彩：不是「喜欢」，而是「控制不住」。写社会现象时很好用。" },
      { t: "收藏癖", img: "obsession-2",
        cap: "一排排收起来的老物件：obsession 常以「收集到停不下来」的形式出现。",
        en: "Collecting old watches has become a national <em>obsession</em>.",
        zh: "收藏旧手表已成全民痴迷。",
        n: "national obsession 是英语媒体的常用搭配，指举国热衷。它不带敬意，略含「至于吗」的语气——写评论时用得上。" }
    ],
    colloc: [
      ["obsession with sth", "对某事的痴迷"],
      ["become an obsession", "成为执念"],
      ["national obsession", "全民痴迷之事"],
      ["a lifelong obsession", "一生的执念"]
    ],
    collocNote: "介词固定用 <b>with</b>：an obsession with sth，不是 obsession on / about。",
    confuse: [
      { w: "interest", diff: "interest 是中性的「兴趣」，可控、可收放；obsession 是「过度、难以自控」，带贬义。" },
      { w: "passion", diff: "passion 是强烈的正面热情，甚至被赞美；obsession 往往暗示不健康，已经影响生活。" },
      { w: "addiction", diff: "addiction 偏生理或行为上的依赖（药物、赌博、刷屏）；obsession 偏「念头占据注意力」，不一定伴随生理依赖。" }
    ],
    roots: [
      { p: "ob-", t: "对着、压上去。" },
      { p: "sess", t: "坐（拉丁 <b>sedere</b>）。同族：session 坐下开会；reside 坐回去→居住；sediment 沉淀物。" },
      { p: "-ion", t: "名词后缀。脑子里「坐着不走」→ 执念。" }
    ],
    family: ["obsess", "obsessive", "obsessively"],
    quiz: [
      { q: "She has an <code>______</code> with cleanliness.",
        opts: ["obsession", "obsess", "obsessive", "obsessively"], a: 0, kind: "语法",
        why: "an + 名词 + with，用 <b>obsession</b>。obsess 是动词，不能跟在冠词 an 后面；obsessive 是形容词；obsessively 是副词。" },
      { q: "<code>obsession</code> 与 <code>interest</code> 最大的不同是：",
        opts: ["obsession 含「过度、失控」的贬义",
               "obsession 只能用于书面语",
               "interest 不能接 with",
               "obsession 只能形容负面人物"], a: 0, kind: "辨析",
        why: "interest 中性、可控；obsession 暗示已经过度并影响生活——这层「失控」是它最核心的附加义。B 不对，两者都可用于正式文本；C 混淆了搭配，interest 说 an interest in；D 过于绝对，它也能用于中性叙述，如 national obsession。" },
      { q: "<code>obsession</code> 的词根 <code>sess</code>（坐）还出现在：",
        opts: ["session", "season", "second", "section"], a: 0, kind: "词源",
        why: "<b>session</b>（坐下开会）与 obsess 同出拉丁 sedere（坐）。season 来自 serere（播种），second 来自 sequi（跟随），section 来自 secare（切）——三个都是真实词根，但不同族。" }
    ]
  },

  "obsolete": {
    core: "已经<strong>不再使用</strong>了——不是「旧」，而是「退场」。<br>outdated 可能还在用，obsolete 是已经被替代掉了。",
    use: [
      "高频搭配 <b>become obsolete</b>「被淘汰」、<b>render sth obsolete</b>「使某物过时」。",
      "常修饰 technology / equipment / law / skill / word。",
      "常与 <b>largely / virtually / technically</b> 连用，因为很少真的完全消失。",
      "名词 <b>obsolescence</b>：planned obsolescence（计划性淘汰）是商业话题高频词。"
    ],
    break: ["ˈɒb", "sə", "liːt"], stress: 0,
    scenes: [
      { t: "被淘汰的技术", img: "obsolete-1",
        cap: "键帽还在、机器还能转，但已经没人用了——obsolete 说的是「退场」，不是「变旧」。",
        en: "Fax machines are now largely <em>obsolete</em>.",
        zh: "传真机如今基本被淘汰了。",
        n: "常与 largely / virtually 连用，因为现实里很少「彻底消失」。become obsolete 是最高频结构，主语是被淘汰的物品或制度。" },
      { t: "过时的观念", img: "obsolete-2",
        cap: "旧报纸上的定论：obsolete 也用于制度与观念——它们不是错，只是不再适用。",
        en: "The law has become <em>obsolete</em> and should be repealed.",
        zh: "这条法律已经过时，应当废除。",
        n: "法律、制度也能用。repeal（废除法律）常与 obsolete 同现，构成「因为过时，所以废除」的因果链，是阅读里的常见逻辑衔接。" }
    ],
    colloc: [
      ["become obsolete", "被淘汰"],
      ["obsolete technology", "过时技术"],
      ["render sth obsolete", "使某物过时"],
      ["planned obsolescence", "计划性淘汰"]
    ],
    collocNote: "obsolete 是形容词，不能带宾语；要表「使……过时」必须用 <b>render sth obsolete</b>。",
    confuse: [
      { w: "outdated", diff: "outdated 只是「不新了」，可能还在用；obsolete 是「已废止、不再使用」，程度更重。" },
      { w: "old-fashioned", diff: "old-fashioned 偏「老派」，可带怀旧或调侃色彩；obsolete 是客观判定，不带感情。" }
    ],
    roots: [
      { p: "ob-", t: "离开、相反。" },
      { p: "sol", t: "习惯（拉丁 <b>solere</b>）。" },
      { p: "-ete", t: "形容词后缀。ob + sol + ete = 不再成为习惯 → 废弃。" }
    ],
    family: ["obsolescence", "obsolescent"],
    quiz: [
      { q: "Typewriters have become <code>______</code> in the digital age.",
        opts: ["obsolete", "obsession", "obscure", "obvious"], a: 0, kind: "语境",
        why: "「被淘汰」用 <b>obsolete</b>。obscure 是「晦涩／鲜为人知」，不等于淘汰——一台打字机可以很有名，却仍然 obsolete；obsession 是名词「痴迷」，不能作表语；obvious 是「明显的」。" },
      { q: "<code>obsolete</code> 与 <code>outdated</code> 的差别是：",
        opts: ["outdated 只是不新，obsolete 是已废弃不再使用",
               "obsolete 更口语",
               "两者可以完全互换",
               "outdated 通常只形容人"], a: 0, kind: "辨析",
        why: "obsolete 程度更重：已经退出使用。outdated 可能仍在用，只是落后于时代。B 反了，obsolete 更书面；C 忽略了程度差异；D outdated 主要形容事物。" },
      { q: "New technology has <code>______</code> many old jobs.",
        opts: ["rendered obsolete", "rendered obsolescence", "rendered obsoleteing", "rendered to obsolete"], a: 0, kind: "搭配",
        why: "固定结构 <b>render sth + 形容词</b>（render sth obsolete）＝使某物变得……。render 后面接形容词作宾补，不能接名词（B）或分词（C），也不与 to 连用（D）。" }
    ]
  },

  "obtain": {
    core: "正式地<strong>拿到手</strong>——通过申请、程序或努力。<br>它强调的是「取得」这个动作完成的那一刻，而不是「拥有」的状态。",
    use: [
      "比 get 正式得多，常见于规章、合同、学术写作：obtain permission / a degree / a visa / data。",
      "结构 <b>obtain sth from sth</b>：从某处取得。",
      "不用于自然发生的事：感冒是 catch a cold，不能用 obtain。",
      "派生词主要考 <b>obtainable</b>（可获得的），obtainment 极少用。"
    ],
    break: ["əb", "ˈtein"], stress: 1,
    scenes: [
      { t: "获得许可", img: "obtain-1",
        cap: "一叠盖了章的证件：obtain 的宾语通常是「走完程序才拿得到」的东西。",
        en: "You must <em>obtain</em> permission before entering the lab.",
        zh: "进入实验室前你必须获得许可。",
        n: "它比 get 正式，且暗示「走完了流程」。所以规章里写 obtain permission，不会写 get permission——后者显得随口。" },
      { t: "获取数据", img: "obtain-2",
        cap: "屏幕上的图表背后，是已经拿到手的数据：科研语境里 obtain 的宾语是 data / evidence / results。",
        en: "Researchers <em>obtained</em> the data from hospital records.",
        zh: "研究人员从医院记录中获取了数据。",
        n: "科研固定说法：obtain data / evidence / results / samples。与 from 连用时说明来源，是方法段的标准句式。" }
    ],
    colloc: [
      ["obtain permission", "获得许可"],
      ["obtain data", "获取数据"],
      ["obtain a degree", "取得学位"],
      ["obtain sth from", "从……获得"]
    ],
    collocNote: "obtain 不用于「得病、得到感受」这类自然发生的事：感冒是 <b>catch a cold</b>，得到帮助更常说 <b>get help</b>。",
    confuse: [
      { w: "get", diff: "get 口语、通用，什么都能接；obtain 正式书面，且暗示经过程序或努力。" },
      { w: "acquire", diff: "acquire 强调「逐步习得、积累」（acquire skills / a habit）；obtain 强调「拿到手」这个结果。" },
      { w: "gain", diff: "gain 强调「增加、赢得」，宾语多是抽象的好处：gain experience / weight / confidence。" }
    ],
    roots: [
      { p: "ob-", t: "朝向。" },
      { p: "tain", t: "握、持（拉丁 <b>tenere</b>）。同族：contain 握住→包含；maintain 手持→维持；retain 留回来→保留；sustain 从下面托住→支撑。" }
    ],
    family: ["obtainable", "obtainment"],
    quiz: [
      { q: "Applicants must <code>______</code> a visa before departure.",
        opts: ["obtain", "obtainable", "obtainment", "obviously"], a: 0, kind: "语法",
        why: "must 后接动词原形，用 <b>obtain</b>。obtainable 是形容词「可获得的」；obtainment 是名词；obviously 是副词。" },
      { q: "<code>obtain</code> 与 <code>acquire</code> 的关键差别是：",
        opts: ["acquire 强调逐步习得，obtain 强调拿到手的结果",
               "obtain 更口语",
               "两者可以完全互换",
               "acquire 只用于物品"], a: 0, kind: "辨析",
        why: "acquire a skill / a habit 是「慢慢养成」；obtain a visa / permission 是「办下来」。B 反了，obtain 更书面；D 也不对，acquire 恰恰多用于技能、习惯这类抽象对象。" },
      { q: "下面哪一句搭配不当？",
        opts: ["She obtained a cold last winter.",
               "He obtained a driving licence last month.",
               "They obtained the data from hospital records.",
               "You must obtain written permission."], a: 0, kind: "搭配",
        why: "感冒是自然发生的事件，英语说 <b>catch a cold</b> 或 come down with a cold，不用 obtain——obtain 的宾语必须是「经过程序或努力取得」的东西。其余三句的宾语（证照、数据、许可）都是它的典型对象。" }
    ]
  },

  "obvious": {
    core: "摆在路上、挡都挡不住——<strong>显而易见的</strong>。<br>它说的是「不需要证据，一眼就看见」，而不是「我觉得是这样」。",
    use: [
      "高频句式 <b>It is obvious that…</b>，比 everyone knows 正式。",
      "修饰情绪、错误、答案最自然：an obvious error / obvious disappointment / the obvious answer。",
      "<b>for obvious reasons</b>（出于显而易见的原因）是议论文常用插入语。",
      "<b>state the obvious</b> 是说废话，带轻微批评。"
    ],
    break: ["ˈɒb", "vi", "əs"], stress: 0,
    scenes: [
      { t: "报告里的明显错误", img: "obvious-1",
        cap: "圈出来的那处笔误：obvious 的东西不需要论证，一眼就能指出来。",
        en: "There is an <em>obvious</em> error in the second paragraph.",
        zh: "第二段有一个明显的错误。",
        n: "最常用义。它修饰的往往是「一看就知道」的具体缺陷，所以和 error / mistake / flaw 搭配最自然，也最适合用来下判断。" },
      { t: "明显不高兴", img: "obvious-2",
        cap: "不用说，脸色已经写出来了——obvious 也用来描述藏不住的情绪。",
        en: "It was <em>obvious</em> that she was upset.",
        zh: "很明显她不高兴。",
        n: "表情绪时常用 it is obvious that… 或 an obvious reluctance。这里 obvious 判断的是「别人能不能看出来」，而不是「她有多难过」——程度由 upset 承担。" }
    ],
    colloc: [
      ["it is obvious that…", "显然……"],
      ["for obvious reasons", "出于显而易见的原因"],
      ["the obvious answer", "显而易见的答案"],
      ["state the obvious", "说废话、陈述显而易见的事"]
    ],
    collocNote: "接 that 从句时要用 it 作形式主语：<b>It is obvious that…</b>，不说 That is obvious that…。",
    confuse: [
      { w: "apparent", diff: "apparent 是「表面上看起来如此」，未必真实；obvious 是「确实如此，一看便知」。" },
      { w: "evident", diff: "evident 强调「有证据支持因而清楚」；obvious 强调「不需要证据，直接看得见」。" },
      { w: "oblivious", diff: "拼写相近、意思相反：oblivious 是「没察觉到的」，搭配 be oblivious to sth。" }
    ],
    roots: [
      { p: "ob-", t: "在前方、挡在面前。" },
      { p: "vi", t: "路（拉丁 <b>via</b>）。同族：via 经由；deviate 偏离道路；previous 先走一步的。" },
      { p: "-ous", t: "形容词后缀。「摆在路上」→ 挡在眼前 → 显而易见。" }
    ],
    family: ["obviously", "obviousness"],
    quiz: [
      { q: "It is <code>______</code> that the plan will fail.",
        opts: ["obvious", "obviously", "obviousness", "oblivious"], a: 0, kind: "语法",
        why: "It is + 形容词 + that 从句，用 <b>obvious</b>。obviously 是副词，不能作表语；obviousness 是名词；oblivious 是「没察觉的」，意思正好相反。" },
      { q: "<code>obvious</code> 与 <code>apparent</code> 的差别是：",
        opts: ["apparent 侧重「表面看起来」，obvious 侧重「确实一看便知」",
               "obvious 更正式",
               "两者可以完全互换",
               "apparent 只用于否定句"], a: 0, kind: "辨析",
        why: "apparent 常暗含「未必如此，只是表面上」；obvious 语气更确定，指不需要证明。B 不是关键，两者都是正式用词；D 不成立，apparent 并不限于否定句。" },
      { q: "<code>obvious</code> 的词根 <code>vi</code>（路）还出现在：",
        opts: ["via", "visible", "visit", "vital"], a: 0, kind: "词源",
        why: "<b>via</b> 就是「经由某条路」，与 obvious 同出拉丁 via。visible 来自 videre（看），visit 是 videre + ire（去看），vital 来自 vita（生命）——三个都是真实词源，但不属于这条路。" }
    ]
  },

  "ideal": {
    core: "符合心里那个「原型」的——<strong>理想的、最合适的</strong>；名词是「理想」。<br>它不等于「完美无缺」，而是「对这件事而言刚刚好」。",
    use: [
      "作定语或表语：<b>an ideal place / be ideal for</b>，介词固定用 for。",
      "<b>in an ideal world</b> 是虚拟语气的常见开头，暗示现实并非如此。",
      "名词 <b>an ideal</b> 是「理想、理想之物」，常用复数 ideals（理想、信念）。",
      "与 perfect 分工：perfect 是绝对无瑕，ideal 是相对最合适，允许有缺点。"
    ],
    break: ["ai", "ˈdi", "əl"], stress: 1,
    scenes: [
      { t: "理想的学习地点", img: "ideal-1",
        cap: "长桌、台灯、四周书架——不是豪华，而是「刚好适合读书」。",
        en: "This library is an <em>ideal</em> place to study.",
        zh: "这个图书馆是学习的理想场所。",
        n: "注意 ideal 不是「完美无缺」，而是「最适合当前目的」。所以说 an ideal place for beginners 完全成立，哪怕这个场所有各种缺点。这是它与 perfect 的关键分工。" },
      { t: "理想与现实", img: "ideal-2",
        cap: "远山与静水：理想总是这副样子——干净、无摩擦、没有例外。",
        en: "In an <em>ideal</em> world, no one would go hungry.",
        zh: "在理想世界里，没有人会挨饿。",
        n: "in an ideal world 是写作高频开头，配合 would / could 的虚拟语气，用来引出「现实并非如此」的转折。议论文里这是很有效的一步：先给对方一个理想版本，再指出差距。" }
    ],
    colloc: [
      ["ideal candidate", "理想人选"],
      ["ideal conditions", "理想条件"],
      ["in an ideal world", "在理想情况下"],
      ["be ideal for", "非常适合"]
    ],
    collocNote: "<b>be ideal for</b> 的介词固定是 for：ideal for beginners / for growing grapes。",
    confuse: [
      { w: "perfect", diff: "perfect 是「绝对完美、无缺陷」，不容一点瑕疵；ideal 是「相对最合适」，允许有缺点。" },
      { w: "typical", diff: "typical 是「典型的、有代表性的」，与好坏无关；ideal 是「最好的那个选择」。" }
    ],
    roots: [
      { p: "idea", t: "观念、原型（柏拉图意义上的「理念」）。" },
      { p: "-al", t: "形容词后缀。符合理念的 → 理想的。" }
    ],
    family: ["ideally", "idealize", "idealism", "idealist"],
    quiz: [
      { q: "This area is <code>______</code> for growing grapes.",
        opts: ["ideal", "idea", "ideally", "idealist"], a: 0, kind: "语法",
        why: "be + 形容词 + for，用 <b>ideal</b>。idea 是名词「想法」，不能作表语；ideally 是副词，只在 Ideally, we would start now 这类句子里作状语；idealist 是名词「理想主义者」。" },
      { q: "<code>ideal</code> 与 <code>perfect</code> 的差别是：",
        opts: ["perfect 是绝对完美，ideal 是「最适合当前目的」",
               "ideal 更口语",
               "两者可以完全互换",
               "ideal 只能形容人"], a: 0, kind: "辨析",
        why: "ideal 允许有缺点，只要「合适」；perfect 才是无瑕疵。B 反了，两者都偏正式；C 忽略了程度差异；D 不成立，ideal 常修饰地点、条件、时机。" },
      { q: "<code>In an ideal world</code> 在写作里通常用来：",
        opts: ["引出与现实相反的假设", "陈述已经发生的事实", "举一个具体例子", "总结全文的数据"], a: 0, kind: "语用",
        why: "它是虚拟语气的典型开头，暗示「现实并非如此」，后面常跟 would / could。它不陈述事实（B 正相反），也不是举例或总结数据的标记。" }
    ]
  },

  "ideology": {
    core: "一套<strong>成体系的观念</strong>——意识形态、思想体系，常带政治色彩，但也能用于组织。<br>关键词是「成体系」：它不是零散看法，而是能一路推出政策与行为的一整套逻辑。",
    use: [
      "常与 <b>political / dominant / official</b> 搭配：political ideology、dominant ideology。",
      "形容词是 <b>ideological</b>：ideological differences（意识形态分歧）。",
      "也可指组织文化，不一定指政治：the company's ideology。",
      "与 belief 分工：belief 是单条信念，ideology 是成套体系。"
    ],
    break: ["ˌai", "di", "ˈɒ", "lə", "dʒi"], stress: 2,
    scenes: [
      { t: "政治意识形态", img: "ideology-1",
        cap: "集会上的旗帜与口号：ideology 就是那套能把人群组织起来的说法。",
        en: "The two parties differ sharply in <em>ideology</em>.",
        zh: "两党在意识形态上差异巨大。",
        n: "评论政治与社会思潮的高频词，常与 political / dominant 搭配。注意句式是 differ in ideology，用 in 表示「在……方面不同」。" },
      { t: "企业文化", img: "ideology-2",
        cap: "会议室里反复被提起的那几句话：组织的 ideology 往往比制度更能决定行为。",
        en: "The company's <em>ideology</em> values speed over caution.",
        zh: "这家公司的理念是速度优先于谨慎。",
        n: "用于组织文化时不带政治色彩，但仍强调「成体系、被共享」。这句里 values speed over caution 就是它的内容——说明 ideology 可以写得很具体，而不是空泛的「价值观」。" }
    ],
    colloc: [
      ["political ideology", "政治意识形态"],
      ["dominant ideology", "主流意识形态"],
      ["ideological differences", "意识形态分歧"],
      ["the ideology of", "……的意识形态"]
    ],
    collocNote: "<b>ideology</b> 是名词，<b>ideological</b> 是形容词。说「意识形态分歧」用 ideological differences，不能写 ideology differences。",
    confuse: [
      { w: "belief", diff: "belief 是个人相信的某一条；ideology 是成套的、能自我论证的观念体系。" },
      { w: "value", diff: "values 是「价值观」，偏个人与文化的取向；ideology 偏政治与制度，带解释世界的野心。" },
      { w: "doctrine", diff: "doctrine 是「教义、主义」，多由权威颁布；ideology 更接近一个群体共享的观念结构，来源更分散。" }
    ],
    roots: [
      { p: "ideo", t: "观念（idea）。" },
      { p: "-logy", t: "学科、体系（logos）。合起来：关于观念的体系。" }
    ],
    family: ["ideological", "ideologically", "ideologue"],
    quiz: [
      { q: "The conflict was driven by <code>______</code> rather than economics.",
        opts: ["ideology", "ideal", "idea", "ideally"], a: 0, kind: "语境",
        why: "by + 名词，指「意识形态」，用 <b>ideology</b>。ideal 是「理想」，idea 是「想法」，都表达不了「成套的观念体系」；ideally 是副词，不能作介词宾语。" },
      { q: "<code>ideology</code> 与 <code>belief</code> 的差别是：",
        opts: ["ideology 是成套的体系，belief 是单个信念",
               "ideology 更口语",
               "两者可以完全互换",
               "belief 只能用于宗教"], a: 0, kind: "辨析",
        why: "ideology 是系统化、能自我论证的观念结构；belief 可以是任意一条信念，不必成体系。B 反了，ideology 更学术；D 不成立，belief 的用法极广。" },
      { q: "<code>ideology</code> 的后缀 <code>-logy</code> 表示：",
        opts: ["学科、体系（logos）", "恐惧（phobos）", "……的人（-ist）", "使……化（-ize）"], a: 0, kind: "词源",
        why: "<b>-logy</b> 表示学科与体系：biology 生物学、psychology 心理学、ideology 观念体系。另外三个都是真实后缀，但分别见于 phobia、artist、modernize，与本题无关。" }
    ]
  },

  "identical": {
    core: "每一个细节都<strong>完全相同</strong>——比 similar 强得多，比 same 更书面。<br>same 说的是「同一个」，identical 说的是「两个独立的东西逐项对得上」。",
    use: [
      "固定搭配 <b>be identical to / with</b>，介词不是 as。",
      "<b>identical twins</b> 是同卵双胞胎，与 fraternal twins（异卵）相对。",
      "也可说 <b>identical in size / colour</b>：在某方面完全相同。",
      "否定常用 not identical：The two are similar but not identical."
    ],
    break: ["ai", "ˈden", "ti", "kəl"], stress: 1,
    scenes: [
      { t: "同卵双胞胎", img: "identical-1",
        cap: "两张几乎无法分辨的脸——identical 说的就是这种「逐项对得上」。",
        en: "The twins are <em>identical</em>.",
        zh: "这对双胞胎长得一模一样。",
        n: "identical twins 是固定说法「同卵双胞胎」，与 fraternal twins（异卵）相对。这里 identical 不是「很像」，而是「同一来源」——遗传学上的同一，比长相上的相似更严格。" },
      { t: "两份一样的文件", img: "identical-2",
        cap: "叠在一起的两份副本：内容、编号、日期都一致，才配叫 identical。",
        en: "The two copies are <em>identical</em> to each other.",
        zh: "这两份副本完全相同。",
        n: "固定搭配 be identical to / with。介词不是 as——中文「和……一样」容易直译成 as，这是最常见的错法。要记：the same as，但 identical to。" }
    ],
    colloc: [
      ["be identical to / with", "与……完全相同"],
      ["identical twins", "同卵双胞胎"],
      ["an identical copy", "一模一样的副本"],
      ["identical in size", "大小相同"]
    ],
    collocNote: "介词固定 <b>to / with</b>。<i>the same as</i> 才是 as，identical 后面不能用 as。",
    confuse: [
      { w: "similar", diff: "similar 是「相似」，允许差别；identical 是「完全相同」，零差别。" },
      { w: "same", diff: "same 口语，且必须加 the（the same book）；identical 更书面，强调「两个独立个体逐项一致」。" },
      { w: "alike", diff: "alike 只作表语，偏「看起来像」，不强调逐项一致：The twins look alike." }
    ],
    roots: [
      { p: "ident", t: "相同（拉丁 <b>idem</b>）。同族：identity 身份（同一性）；identify 认出（确认是同一个）。" },
      { p: "-ical", t: "形容词后缀。" }
    ],
    family: ["identically", "identity", "identify", "identification"],
    quiz: [
      { q: "The two samples are <code>______</code> in chemical composition.",
        opts: ["identical", "identify", "identity", "identification"], a: 0, kind: "语法",
        why: "are + 形容词 + in，用 <b>identical</b>。identify 是动词；identity 是名词「身份」；identification 是名词「识别、证件」——后两个都不能作表语。" },
      { q: "<code>identical</code> 的正确搭配是：",
        opts: ["identical to", "identical as", "identical than", "identical for"], a: 0, kind: "搭配",
        why: "固定搭配 <b>be identical to / with</b>。as 属于 the same as 的结构，是从中文直译最容易犯的错；than 用于比较级；for 在这个结构里不成立。" },
      { q: "<code>identical</code> 与 <code>similar</code> 的差别是：",
        opts: ["similar 允许差异，identical 完全相同",
               "identical 更口语",
               "两者程度相同",
               "similar 程度更强"], a: 0, kind: "辨析",
        why: "similar 只是「像」，允许差别；identical 是「一模一样」。B 反了，identical 更书面；C、D 与事实相反，两者程度差得很远。" }
    ]
  },

  "identification": {
    core: "名词：<strong>确认身份或性质</strong>的过程；也可指<strong>身份证明</strong>这件事物。<br>一个词同时管「过程」和「证件」，因为证件就是用来完成这个过程的东西。",
    use: [
      "口语里 <b>ID</b> 就是它的缩写：show some identification / your ID。",
      "搭配 <b>identification of</b>：对……的鉴定、识别。",
      "<b>identification with</b> 是「对……的认同」，心理学与文学批评里常见。",
      "与 identity 分工：identity 是「身份本身」，identification 是「确认身份」的过程或材料。"
    ],
    break: ["ai", "ˌden", "ti", "fi", "ˈkei", "ʃən"], stress: 4,
    scenes: [
      { t: "出示身份证件", img: "identification-1",
        cap: "前台递过去的那张卡：identification 在这里指「证明你是谁的东西」。",
        en: "Please show some <em>identification</em> at the front desk.",
        zh: "请在前台出示身份证件。",
        n: "口语里 ID 就是这个词的缩写。注意它在这种用法里不可数：show identification，不说 show an identification。" },
      { t: "识别物种", img: "identification-2",
        cap: "对着图鉴逐项比对：identification 的另一半是「鉴定」这个过程。",
        en: "Accurate <em>identification</em> of the species is essential.",
        zh: "准确识别该物种至关重要。",
        n: "科研语境：identification of… 是「对……的鉴定、识别」。这类句子里它是抽象过程，常与 accurate / positive / correct 搭配。" }
    ],
    colloc: [
      ["identification card", "身份证件"],
      ["fingerprint identification", "指纹识别"],
      ["identification with", "对……的认同"],
      ["under identification", "有待确认"]
    ],
    collocNote: "<b>identity card</b> 是「身份证」这件物品；<b>identification</b> 是「身份证明」这个类别，可说 two forms of identification。",
    confuse: [
      { w: "identity", diff: "identity 是「身份本身」——你是谁；identification 是「确认身份」的过程或所需材料。" },
      { w: "identify", diff: "identify 是动词，identification 是它的名词形式——一个说动作，一个说动作的结果或凭据。" }
    ],
    roots: [
      { p: "ident", t: "相同。" },
      { p: "-fic", t: "做、使（拉丁 <b>facere</b>）。" },
      { p: "-ation", t: "名词后缀。使确认是同一个 → 识别。" }
    ],
    family: ["identify", "identity", "identical", "identifiable"],
    quiz: [
      { q: "You will need two forms of <code>______</code> to open an account.",
        opts: ["identification", "identify", "identical", "identity"], a: 0, kind: "搭配",
        why: "「证件」用 <b>identification</b>——two forms of identification 是银行、机场的标准说法。identify 是动词；identical 是形容词；identity 是「身份」本身，不指材料。" },
      { q: "<code>identification</code> 与 <code>identity</code> 的差别是：",
        opts: ["identification 是确认身份的过程或材料，identity 是身份本身",
               "两者完全相同，只是长短不同",
               "identity 更正式",
               "identification 只能用于犯罪语境"], a: 0, kind: "辨析",
        why: "identity = 你是谁；identification = 证明你是谁的过程或材料。B 忽略了「过程」这层；C 没有依据；D 过窄，银行、机场、实验室都在用 identification。" },
      { q: "<code>identification</code> 的词根 <code>ident</code> 意思是：",
        opts: ["相同", "识别", "身份", "证明"], a: 0, kind: "词源",
        why: "ident = 相同（idem）。因为「确认是同一个」，所以作动词是「识别」——「识别」是 ident + fic 组合后的结果，不是词根本身的意思；「身份」「证明」同理。" }
    ]
  },

  "identify": {
    core: "确认「是同一个」——<strong>认出、鉴定</strong>；也可指<strong>找出、查明</strong>（原因、问题）。<br>它的动作是「对上号」：把眼前这个模糊的对象，接到一个已知的名字上。",
    use: [
      "最常用义是确认某人／某物是谁。被动 <b>be identified as</b>：被确认为。",
      "第二义：<b>identify the cause / problem / trend</b>（查明原因），研究类文章高频。",
      "<b>identify with</b> 有两义：认同某人、产生共鸣；或「把……等同于」。看主语判断。",
      "与 recognize 分工：recognize 靠记忆匹配，identify 靠确认与查证。"
    ],
    break: ["ai", "ˈden", "ti", "fai"], stress: 1,
    scenes: [
      { t: "辨认照片里的人", img: "identify-1",
        cap: "翻旧相册，指着一个人问「这是谁」——identify 的动作就是给人对上一个名字。",
        en: "Can you <em>identify</em> the man in this photo?",
        zh: "你能认出照片里的这个人吗？",
        n: "最常用义：确认某人／某物是谁。被动 be identified as 是新闻报道的标准说法：The victim was identified as a local teacher." },
      { t: "找出原因", img: "identify-2",
        cap: "拿放大镜查线索：identify 的第二义不是「认出」，而是「查出来」。",
        en: "Researchers <em>identified</em> three main causes of the decline.",
        zh: "研究人员找出了衰退的三个主要原因。",
        n: "identify the cause / problem / trend 是研究类文章的高频结构。注意这里宾语不是人，而是「需要查明的东西」——同一个动词，宾语一换，动作就从「认」变成「查」。" }
    ],
    colloc: [
      ["identify with", "认同、产生共鸣"],
      ["identify the cause", "查明原因"],
      ["be identified as", "被确认为"],
      ["identify A with B", "把 A 与 B 等同起来"]
    ],
    collocNote: "<b>identify with</b> 有两义：认同某人（I identify with the hero），或「把……等同于」。看主语：主语是人多为「认同」，主语是抽象物多为「等同」。",
    confuse: [
      { w: "recognize", diff: "recognize 是「认出曾经见过的东西」，靠记忆匹配，瞬间完成；identify 是「确认身份或性质」，可能需要查证、比对。" },
      { w: "distinguish", diff: "distinguish 是「区分开」，强调把两者分辨清楚；identify 是「对上号」，强调确定是哪一个。" },
      { w: "identity", diff: "identify 是动词，identity 是名词「身份」。写作里常见错位：把 identify 当名词用。" }
    ],
    roots: [
      { p: "ident", t: "相同。" },
      { p: "-ify", t: "使……（动词后缀）。使确认是同一个 → 识别。" }
    ],
    family: ["identity", "identification", "identical", "identifiable"],
    quiz: [
      { q: "The police were able to <code>______</code> the suspect from CCTV footage.",
        opts: ["identify", "identity", "identification", "identical"], a: 0, kind: "语法",
        why: "be able to 后面接动词原形，用 <b>identify</b>。identity 与 identification 是名词；identical 是形容词——三者都不能作谓语。" },
      { q: "<code>identify with</code> 的意思是：",
        opts: ["认同、产生共鸣", "识别出、辨认出", "与……完全相同", "把……区分开"], a: 0, kind: "语义",
        why: "identify with sb/sth = 理解并认同对方，「读者对主人公产生共鸣」就是这个用法。B 是 identify 单独使用时的意思；C 混入 identical；D 是 distinguish。" },
      { q: "<code>identify</code> 与 <code>recognize</code> 的差别是：",
        opts: ["recognize 是认出见过的，identify 是确认身份或查明性质",
               "identify 更口语",
               "两者可以完全互换",
               "recognize 只能用于人脸"], a: 0, kind: "辨析",
        why: "recognize 强调「记忆匹配」，一见面就认出来；identify 强调「确认、查明」，往往需要比对证据。B 反了；D 过窄，recognize 也用于声音、地点、问题。" }
    ]
  }

};
