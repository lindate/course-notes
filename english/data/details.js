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
  },

  "identity": {
    core: "「你是谁」的总和——姓名、来历、认同感。它同时是「身份」和「同一性」：哲学与数学里问 two things 是不是同一个东西，用的也是这个词。",
    use: [
      "固定说法 <b>identity theft</b>（身份盗用）、<b>national identity</b>（民族／国家认同）。",
      "学术语境指「同一性」：<b>the identity of the two samples</b> 是「两份样本是否同源」，不是「样本的身份」。",
      "抽象「认同」义常与 with 连用：identification with（对……的认同）。"
    ],
    colloc: [
      ["identity card", "身份证件"],
      ["national identity", "民族认同"],
      ["identity theft", "身份盗用"],
      ["a sense of identity", "认同感"]
    ],
    collocNote: "identity 是「身份本身」，identification 是「证明身份的过程或证件」。证件可以补办，身份不会因为没带证就消失。",
    confuse: [
      { w: "identification", diff: "identification 指「确认身份的过程」或「证件」；two forms of identification 是「两份身份证件」，不是「两种身份」。" },
      { w: "personality", diff: "personality 是性格特征的总和，偏心理；identity 偏「你是谁」的社会与自我认知，回答的是「我是谁」而不是「我什么脾气」。" }
    ],
    quiz: [
      { q: "The two samples turned out to have the same chemical <code>______</code>.",
        opts: ["identity", "identification", "identical", "identify"], a: 0, kind: "语境",
        why: "这里说的是「两者同一」，是抽象名词 <b>identity</b>。identification 是「识别过程」，填进去变成「同样的识别」，语义不通；identical 是形容词；identify 是动词。" },
      { q: "He lost a fortune to <code>______</code> theft.",
        opts: ["identity", "identification", "identical", "identify"], a: 0, kind: "搭配",
        why: "固定说法是 <b>identity theft</b>（身份盗用）。identification theft 不是英语里的固定搭配——被盗的是「身份」，不是「识别」。" }
    ]
  },

  "judge": {
    core: "依法判定是非的人或动作：名词是<strong>法官、评委</strong>，动词是<strong>判断</strong>。它判的是「对不对」，不是「多少钱」。",
    use: [
      "动词后可接从句，也可用 <b>judge by / from</b>：Judging from his tone, he was furious.",
      "<b>judge sb by sth</b> 是「以……为标准评判」，最著名的用例是 Don't judge a book by its cover.",
      "名词也指比赛评委、选秀评审，不限于法庭。"
    ],
    colloc: [
      ["judge by / from", "根据……判断"],
      ["judge a case", "审理案件"],
      ["a fair judge", "公正的法官"],
      ["judging from", "从……来看（独立结构）"]
    ],
    collocNote: "<b>judging from</b> 是固定的独立分词结构，不受主句主语影响；不要写成 Judged from，也不要与主句主语强求一致。",
    confuse: [
      { w: "referee", diff: "referee 是体育裁判，只管规则；judge 是法庭法官或比赛评审，涉及裁断与量刑。" },
      { w: "assess", diff: "assess 是「评估数量、程度、价值」，结果是分数或估值；judge 是「判定是非对错」，结果是判断。" }
    ],
    quiz: [
      { q: "<code>______</code> from her accent, she must be from the south.",
        opts: ["Judging", "Judged", "To judge", "Judge"], a: 0, kind: "语法",
        why: "judging from 是固定的独立分词结构，形式固定为 -ing，与主句主语无关。<b>Judged from</b> 在英语里不成立，因为它会被读成「她被判断」，而这里并不存在这个被动关系。" },
      { q: "下面哪个搭配不成立？",
        opts: ["judge a case", "judge by appearances", "judge from his words", "judge to his words"], a: 3, kind: "搭配",
        why: "judge 表示依据时搭配 <b>by / from</b>，不接 to。A 是「审理案件」，B 是「以貌取人」，C 是「从他的话判断」，都成立。" }
    ]
  },

  "judicial": {
    core: "与法院、审判程序有关的——<strong>司法的</strong>。它修饰的是制度与程序，不是「公正」。",
    use: [
      "高频搭配 <b>judicial system</b>（司法制度）、<b>judicial review</b>（司法审查）。",
      "与 <b>judicious</b> 只差几个字母，后者意为「明智的」——考研改错与辨析题的常客。",
      "不用于描述个人品格：说某人很公正用 fair，不用 judicial。"
    ],
    colloc: [
      ["judicial system", "司法制度"],
      ["judicial review", "司法审查"],
      ["judicial process", "司法程序"],
      ["judicial power", "司法权"]
    ],
    collocNote: "<b>judicial</b>（司法的）≠ <b>judicious</b>（明智的）。两者同出拉丁 judicium（判断），但一个指制度、一个指人。",
    confuse: [
      { w: "judicious", diff: "judicious 是「有判断力的、明智的」，修饰决定与做法；judicial 只修饰与法院、审判相关的事物。" },
      { w: "legal", diff: "legal 范围更宽，凡与法律有关或「合法的」都能用；judicial 专指法院与审判权的运作。" }
    ],
    quiz: [
      { q: "The court exercises <code>______</code> review over administrative decisions.",
        opts: ["judicial", "judicious", "juridical", "judiciary"], a: 0, kind: "搭配",
        why: "<b>judicial review</b> 是固定术语「司法审查」。judicious 意为明智的，放在这里变成「明智的审查」，术语就没了；juridical 偏「法律上的」；judiciary 是名词「司法部门」。" },
      { q: "下面哪个词表示「明智的」？",
        opts: ["judicious", "judicial", "juridical", "jurisdiction"], a: 0, kind: "辨析",
        why: "<b>judicious</b> 才是「明智的、有判断力的」。judicial 是司法的，juridical 是法律上的，jurisdiction 是管辖权——四个词同源，词性词义全不同。" }
    ]
  },

  "jury": {
    core: "被召来认定事实的一群人——<strong>陪审团</strong>；比赛里也指评审团。",
    use: [
      "集体名词，谓语单复数皆可：The jury has / have reached a verdict.",
      "习语 <b>the jury is still out</b>：尚无定论——写作里用来表示「证据还不充分」。",
      "与 judge 分工：jury 认定事实，judge 适用法律。"
    ],
    colloc: [
      ["jury trial", "陪审团审判"],
      ["serve on a jury", "担任陪审员"],
      ["the jury is still out", "尚无定论"],
      ["grand jury", "大陪审团"]
    ],
    collocNote: "<b>the jury is still out</b> 后面常接 <b>on</b> + 话题：The jury is still out on whether it works.",
    confuse: [
      { w: "panel", diff: "panel 是专家组、评审组，可由主办方任意组建；jury 是依法组成的陪审团，有法定程序。" },
      { w: "judge", diff: "judge 是法官，负责适用法律与量刑；jury 只认定事实，不判刑。" }
    ],
    quiz: [
      { q: "The <code>______</code> is still out on whether the new policy actually works.",
        opts: ["jury", "judge", "justice", "judgement"], a: 0, kind: "搭配",
        why: "the <b>jury</b> is still out 是固定习语，意为「尚无定论」。这里取的是「陪审团尚未作出裁断」的比喻义，换成 judge 或 justice 都不成话。" },
      { q: "在英美法庭上，认定事实与适用法律的分工是：",
        opts: ["陪审团认定事实，法官适用法律",
               "法官认定事实，陪审团适用法律",
               "两者都由法官完成",
               "两者都由陪审团完成"], a: 0, kind: "常识",
        why: "这是陪审制的核心设计：<b>jury 认定事实</b>（有没有做、是不是他做的），<b>judge 适用法律</b>（该定什么罪、判多少）。阅读里出现 jury 的段落，多半在讨论事实认定。" }
    ]
  },

  "justice": {
    core: "让每个人拿到应得的那一份——<strong>公正</strong>。大写 Justice 是法官的尊称，也是「司法」本身。",
    use: [
      "<b>do justice to</b> 不是「对……公正」那么生硬，日常义是「充分展现」：The photo doesn't do justice to the view.",
      "<b>bring sb to justice</b>：把某人绳之以法。",
      "抽象名词，具体「一件公正的事」要说 a just act，just 是形容词。"
    ],
    colloc: [
      ["do justice to", "公平对待；充分展现"],
      ["bring sb to justice", "将某人绳之以法"],
      ["social justice", "社会公正"],
      ["a sense of justice", "正义感"]
    ],
    collocNote: "<b>do justice to</b> 有两个常用义：公平地对待某人，以及「（照片、描述）充分展现」。考阅读时看主语：主语是照片、文字，就是后者。",
    confuse: [
      { w: "fairness", diff: "fairness 偏「不偏不倚、按规则办」，程序色彩；justice 更重「应得」，带道德与法律分量。" },
      { w: "justification", diff: "justification 是「理由、辩解」，回答 why it is right；justice 是「公正」本身，是状态与价值。" }
    ],
    quiz: [
      { q: "The photograph doesn't <code>______</code> the beauty of the valley.",
        opts: ["do justice to", "bring justice to", "make justice of", "take justice on"], a: 0, kind: "搭配",
        why: "<b>do justice to</b> 在这里是「充分展现」——照片没能把这个山谷的美拍出来。bring sb to justice 是「绳之以法」，对象必须是人，语义完全不合。" },
      { q: "<code>bring sb to justice</code> 的意思是：",
        opts: ["将某人绳之以法", "给某人带来好运", "请某人出庭作证", "公平地评价某人"], a: 0, kind: "语义",
        why: "这个短语只用于「把逃犯或嫌疑人送上法庭受审」，固定搭配 bring … to justice。C 的「作证」是 testify，D 的「公平评价」是 do justice to。" }
    ]
  },

  "justify": {
    core: "拿理由把某件事撑住——<strong>证明它有理</strong>，或为它辩解。",
    use: [
      "<b>justify doing sth</b>，后面接动名词，不接不定式。",
      "<b>justify sth to sb</b>：向某人解释某事为何正当。",
      "被动 <b>be justified in doing sth</b> = 有理由做某事。"
    ],
    colloc: [
      ["justify doing sth", "为做某事辩解"],
      ["be justified in doing", "有理由做"],
      ["justify the means", "使手段正当化"],
      ["the end justifies the means", "目的证明手段正当"]
    ],
    collocNote: "justify 后面是<b>动名词</b>：justify spending money，不是 justify to spend。这类「动词 + doing」的还有 avoid、consider、suggest。",
    confuse: [
      { w: "defend", diff: "defend 是「防守、为某人辩护」，对象是人或立场；justify 是「证明其正当」，对象是行为、决定、开支。" },
      { w: "rationalize", diff: "rationalize 是「事后给自己找理由」，带自我欺骗的贬义；justify 可以完全中性，指客观上站得住脚。" }
    ],
    quiz: [
      { q: "How can you justify <code>______</code> so much money on a car?",
        opts: ["spending", "to spend", "spend", "spent"], a: 0, kind: "语法",
        why: "justify 后接<b>动名词</b>。justify to spend 是把动名词位置误当成不定式——这是中国学生最高频的错误之一，同类还有 avoid / consider / suggest / risk。" },
      { q: "「目的证明手段正当」的英文说法是：",
        opts: ["The end justifies the means.",
               "The end judges the means.",
               "The means justify the end.",
               "The end is justified by means."], a: 0, kind: "习语",
        why: "固定说法 <b>The end justifies the means</b>，主语是目的（end），宾语是手段（means）。C 把主宾颠倒了，意思正相反——变成「手段证明目的正当」。" }
    ]
  },

  "label": {
    core: "贴在东西上、说明它是什么的那张纸——引申为<strong>给人贴标签</strong>。",
    use: [
      "动词 <b>label sb/sth as</b>：把……称为（常含武断、贴标签的意味）。",
      "被动 be labelled / labeled 在评论文章里高频：被贴上「激进」的标签。",
      "拼写：英式 labelling / labelled 双写 l，美式 labeling / labeled 单写。"
    ],
    colloc: [
      ["label sb as", "把某人称为"],
      ["a warning label", "警示标签"],
      ["designer label", "名牌标识"],
      ["be labelled", "被贴上……标签"]
    ],
    collocNote: "<b>label A as B</b> 的 as 不能省：label him a liar 也能说，但加 as 更清楚；改成 label him to be 就错了。",
    confuse: [
      { w: "tag", diff: "tag 是更小的价签、电子标签，也可指社交媒体的「话题标签」；label 是说明性质的标识，信息更完整。" },
      { w: "brand", diff: "brand 是品牌；作动词是「打烙印」，语气比 label 重得多，含污名化的意味。" }
    ],
    quiz: [
      { q: "She was <code>______</code> as a troublemaker at school.",
        opts: ["labelled", "label", "labelling", "labels"], a: 0, kind: "语法",
        why: "was + 过去分词构成被动，用 <b>labelled</b>（美式 labeled）。label 是原形；labelling 是现在分词；labels 是第三人称单数——三者都不能跟在 was 后面构成被动。" },
      { q: "label 与 brand 作动词时的差别是：",
        opts: ["brand 语气更重，含污名化的意味",
               "label 只能用于商品",
               "两者完全同义",
               "brand 只用于人"], a: 0, kind: "辨析",
        why: "brand 原义是给牲畜打烙印，作动词带强烈的污名化色彩（branded a traitor）；label 相对中性，只是「归类标注」。B 反了，label 也常用于人；D 也不对。" }
    ]
  },

  "lag": {
    core: "落在后面、跟不上——<strong>滞后</strong>。既可指速度落后，也可指时间差。",
    use: [
      "核心搭配 <b>lag behind</b>：lag behind competitors / behind inflation。",
      "名词 <b>time lag</b>（时间差）、<b>jet lag</b>（时差反应）。",
      "可接 in 指明落后的方面：lag in productivity。"
    ],
    colloc: [
      ["lag behind", "落后于"],
      ["time lag", "时间差、滞后"],
      ["jet lag", "时差反应"],
      ["lag in", "在……方面落后"]
    ],
    collocNote: "<b>lag</b> 是不及物动词，不能带宾语：说「落后于对手」必须用 <b>lag behind rivals</b>，不能写 lag rivals。",
    confuse: [
      { w: "delay", diff: "delay 是「延误」，一次性的事件；lag 是「持续落后」的状态，往往是长期的、结构性的。" },
      { w: "fall behind", diff: "fall behind 强调「掉队」这个动作与结果；lag behind 强调「一直处在后面」，后者更常与数据、指标搭配。" }
    ],
    quiz: [
      { q: "Wages have <code>______</code> behind inflation for a decade.",
        opts: ["lagged", "lag", "lagging", "lags"], a: 0, kind: "语法",
        why: "for a decade 与现在完成时搭配，用过去分词 <b>lagged</b>。lag 是原形；lagging 需要 be 动词；lags 与 have 不搭。" },
      { q: "<code>jet lag</code> 的意思是：",
        opts: ["时差反应", "喷气式飞机", "航班延误", "时间滞后"], a: 0, kind: "语义",
        why: "<b>jet lag</b> 专指跨时区飞行后生理节律紊乱的「时差反应」。D 的「时间滞后」是 time lag，两者别混——这是科普类阅读里的常见词。" }
    ]
  },

  "largely": {
    core: "在<strong>大的方面</strong>如此——「大部分地、很大程度上」。它说的是「就整体而言」，不是精确比例。",
    use: [
      "常修饰 be 动词与 due to：<b>The delay was largely due to weather.</b>",
      "比 mostly 正式，多见于说明文、评论；口语里更常说 mostly。",
      "可以修饰被动的过去分词：largely ignored / largely forgotten。"
    ],
    colloc: [
      ["largely due to", "主要由于"],
      ["largely because", "主要因为"],
      ["largely ignored", "基本被忽视"],
      ["depend largely on", "主要取决于"]
    ],
    collocNote: "<b>largely</b> 表「整体上」，<b>greatly</b> 表「程度深」。a largely rural area（大部分是农村）≠ a greatly changed area（变化巨大）。",
    confuse: [
      { w: "mostly", diff: "mostly 更口语，偏「数量上占多数」；largely 偏「在主要方面」，可以修饰抽象状态，如 largely responsible。" },
      { w: "greatly", diff: "greatly 只表程度「极大地」，不表「大部分」：greatly improved 是「大大改善」，不是「大部分改善」。" }
    ],
    quiz: [
      { q: "The delay was <code>______</code> due to bad weather.",
        opts: ["largely", "greatly", "mostly", "highly"], a: 0, kind: "搭配",
        why: "<b>largely due to</b> 是固定搭配「主要由于」。greatly 不与 due to 连用；mostly due to 语法上可通但少见，不如 largely 地道；highly 只修饰形容词或分词（highly likely），不能这样用。" },
      { q: "<code>largely</code> 与 <code>greatly</code> 的差别是：",
        opts: ["largely 表「整体上大部分」，greatly 表「程度深」",
               "largely 更口语",
               "两者完全同义",
               "greatly 只能修饰名词"], a: 0, kind: "辨析",
        why: "a largely rural area 是「大部分是农村」，说的是构成比例；a greatly changed area 是「变化巨大」，说的是程度。B 反了；D 不成立，greatly 修饰动词与分词。" }
    ]
  },

  "latter": {
    core: "两者中的<strong>后者</strong>。它与 former 严格成对，只能指两样东西里的第二样。",
    use: [
      "标准对照结构：<b>the former … the latter …</b>（前者……后者……）。",
      "三样以上不能用 latter，要说 the last one / the last of these。",
      "也可表时间「后期的」：in the latter half of the year。"
    ],
    colloc: [
      ["the former … the latter", "前者……后者"],
      ["in the latter half of", "在……的后半段"],
      ["the latter part of", "……的后期"],
      ["the latter option", "后一个选项"]
    ],
    collocNote: "<b>latter</b> 只能用于两者。写成 the latter three 是错的，因为它没有「三者中的后几个」这层意思。",
    confuse: [
      { w: "last", diff: "last 是「最后一个」，不限于两者，也可指顺序的末尾；latter 严格指「两者中的后者」。" },
      { w: "latest", diff: "latest 是「最新的」（late 的最高级），与「后者」无关。三个词拼写相近，是改错题常客。" }
    ],
    quiz: [
      { q: "Of the two proposals, the <code>______</code> seems more practical.",
        opts: ["latter", "latest", "last", "later"], a: 0, kind: "语境",
        why: "句首已有 <b>of the two</b>，明确是两者选一，用 <b>the latter</b>（后者）。latest 是「最新的」；last 是「最后一个」；later 是「更晚的」，都不能指「两者中的后者」。" },
      { q: "<code>the latter</code> 使用时必须满足的条件是：",
        opts: ["指代对象只有两个", "指代对象至少三个", "必须指人", "必须出现在句首"], a: 0, kind: "用法",
        why: "latter 的语义前提就是「两者中的第二个」。三者以上要用 the last one。B 恰好相反，C、D 都不是限制条件。" }
    ]
  },

  "law": {
    core: "由国家强制力背书的行为规则——<strong>法律</strong>；引申为「定律」，因为两者都被认为不可违。",
    use: [
      "作整体概念不可数：<b>the law</b>、<b>by law</b>；指具体条文时可数：a new law。",
      "<b>break the law</b> 违法，<b>against the law</b> 违法（形容词性短语）。",
      "学科义不加冠词：study law（学法律）、a law firm（律所）。"
    ],
    colloc: [
      ["break the law", "违法"],
      ["by law", "依法"],
      ["law enforcement", "执法"],
      ["the law of gravity", "万有引力定律"]
    ],
    collocNote: "「法律」作整体用 <b>the law</b>；作学科用 <b>law</b> 不加冠词；「一条法律」才是 <b>a law</b>。三者在同一篇文章里都可能出现。",
    confuse: [
      { w: "rule", diff: "rule 是任何组织都能定的「规则」，可松可紧；law 必须由国家立法机关制定，有强制力。" },
      { w: "regulation", diff: "regulation 是行政机关依授权制定的「规章」，层级低于 law，通常更具体。" }
    ],
    quiz: [
      { q: "Everyone is equal before the <code>______</code>.",
        opts: ["law", "rule", "regulation", "principle"], a: 0, kind: "搭配",
        why: "<b>before the law</b> 是固定表达「在法律面前」，指法律整体，必须用 the law。rule 与 regulation 都不带这种「国家强制力」的含义，也无法与 before 构成这个固定说法。" },
      { q: "下面哪一句里的 <code>law</code> 用法有误？",
        opts: ["She studies law at university.",
               "The new law takes effect next month.",
               "He broke a law and was fined.",
               "He studies the law at university."], a: 3, kind: "用法",
        why: "「学法律」作学科用 <b>law</b>，不加冠词——A 正确、D 多了一个 the。B 是「一条新法律」，可数；C 是「违反了某条法律」，也可数。" }
    ]
  },

  "lawsuit": {
    core: "向法院提起的那场<strong>民事诉讼</strong>——原被告之间的一桩官司。",
    use: [
      "标准动词是 <b>file / bring a lawsuit against sb</b>（对某人提起诉讼）。",
      "<b>settle a lawsuit</b> 庭外和解；<b>face a lawsuit</b> 面临诉讼。",
      "只用于民事；刑事用 charge / prosecution。"
    ],
    colloc: [
      ["file a lawsuit", "提起诉讼"],
      ["a lawsuit against sb", "对某人的诉讼"],
      ["settle a lawsuit", "达成和解"],
      ["face a lawsuit", "面临诉讼"]
    ],
    collocNote: "<b>lawsuit</b> 是「一件诉讼」，<b>litigation</b> 是「诉讼这件事／过程」，不可数。正式文本里两者常同现：litigation costs of the lawsuit。",
    confuse: [
      { w: "case", diff: "case 是「案件」，刑事民事都可用，也可指一次开庭；lawsuit 专指民事诉讼。" },
      { w: "charge", diff: "charge 是刑事「指控」，由检方提出；lawsuit 由当事人自己提起。" }
    ],
    quiz: [
      { q: "The company filed a <code>______</code> against its former supplier.",
        opts: ["lawsuit", "case", "charge", "complaint"], a: 0, kind: "搭配",
        why: "<b>file a lawsuit against</b> 是固定搭配「对……提起诉讼」。case 通常说 bring a case，但 file a case 不如 lawsuit 常用；charge 是刑事指控，由检方提起；complaint 是投诉，还没上升到诉讼。" },
      { q: "lawsuit 与 litigation 的差别是：",
        opts: ["lawsuit 是一件诉讼，litigation 是诉讼过程（不可数）",
               "lawsuit 更正式",
               "两者完全同义",
               "litigation 只能指刑事"], a: 0, kind: "辨析",
        why: "lawsuit 可数，指「一起官司」；litigation 不可数，指「诉讼这件事、这类活动」，如 litigation costs。C 忽略了可数性差异；D 反了，两者都指民事。" }
    ]
  },

  "magnitude": {
    core: "「有多大」——规模、数量、严重程度。地震震级、星星亮度都用这个词，因为问的都是「量级」。",
    use: [
      "<b>the magnitude of</b> + 名词：the magnitude of the problem（问题的严重程度）。",
      "<b>order of magnitude</b>：数量级——差十倍叫差一个数量级。",
      "地震与天文的专业用法：an earthquake of magnitude 6。"
    ],
    colloc: [
      ["the magnitude of", "……的规模、程度"],
      ["order of magnitude", "数量级"],
      ["an earthquake of magnitude 6", "六级地震"],
      ["of the first magnitude", "头等的、极重要的"]
    ],
    collocNote: "<b>order of magnitude</b> 常与 by 连用：costs increased by an order of magnitude（成本涨了十倍）。别按字面理解成「一个数量」。",
    confuse: [
      { w: "scale", diff: "scale 也译「规模」，但更强调范围与比例，常与 large / small 搭配；magnitude 强调绝对量的大小与重要性，更常用于灾害、影响。" },
      { w: "size", diff: "size 偏物理尺寸（衣服、房间）；magnitude 用于抽象量级，不能形容尺码。" }
    ],
    quiz: [
      { q: "The <code>______</code> of the damage became clear only weeks later.",
        opts: ["magnitude", "size", "scale", "amount"], a: 0, kind: "语境",
        why: "the magnitude of the damage 是「损失有多严重」，指程度与量级，是这里的固定说法。size 偏物理尺寸；scale 侧重范围比例，通常说 on a large scale；amount 用于不可数数量，不能与 damage 这样搭配。" },
      { q: "<code>order of magnitude</code> 的意思是：",
        opts: ["数量级", "命令等级", "排序方式", "规模的顺序"], a: 0, kind: "语义",
        why: "这是科学语境的固定术语「数量级」。by an order of magnitude 就是「相差约十倍」——这是按字面直译最容易出错的地方。" }
    ]
  },

  "magnify": {
    core: "把东西<strong>放大</strong>——光学上的放大，也指把问题、错误夸大。",
    use: [
      "物理义：显微镜、放大镜放大图像（magnify the image）。",
      "抽象义带贬义：magnify a problem / a fault（把问题、缺点夸大）。",
      "被动 be magnified by 表示「被……放大」，可用于风险、影响。"
    ],
    colloc: [
      ["magnify the image", "放大图像"],
      ["magnify a problem", "夸大问题"],
      ["magnifying glass", "放大镜"],
      ["be magnified by", "被……放大"]
    ],
    collocNote: "<b>magnify</b> 名次形式是 magnification（放大倍数）。显微镜上标 10× 就是 ten times magnification。",
    confuse: [
      { w: "enlarge", diff: "enlarge 是「使变大」，对象多是照片、房间、规模，没有「用光学设备」这层意思，也没有「夸大」的引申义。" },
      { w: "exaggerate", diff: "exaggerate 专指言语上的「夸大其词」；magnify 可以指真实的光学放大，两者只在「夸大」义上重叠。" }
    ],
    quiz: [
      { q: "A magnifying glass <code>______</code> objects so that we can see small details.",
        opts: ["magnifies", "enlarges", "exaggerates", "expands"], a: 0, kind: "语境",
        why: "主语是放大镜，动作是光学放大，只有 <b>magnifies</b> 准确。enlarges 偏「使尺寸变大」；exaggerates 只能用于言语夸大；expands 是「膨胀、扩张」，与镜头无关。" },
      { q: "<code>magnify</code> 与 <code>exaggerate</code> 的重叠义是：",
        opts: ["夸大", "放大图像", "扩展面积", "提高倍数"], a: 0, kind: "辨析",
        why: "两者都可用于「夸大」：magnify a problem / exaggerate a problem。但 magnify 还有光学放大义，exaggerate 没有——这是辨析题的考点。" }
    ]
  },

  "maintain": {
    core: "用手<strong>持住</strong>不让它掉下去——维持、保养；把某个说法「持住不放」，就是坚称。",
    use: [
      "三义常考：维持（maintain order）、保养（maintain equipment）、坚称（He maintained that he was innocent）。",
      "<b>maintain that…</b> 后接从句，是「坚持认为」，新闻里常用来转述立场。",
      "被动 well-maintained 常作形容词：a well-maintained road。"
    ],
    colloc: [
      ["maintain order", "维持秩序"],
      ["maintain that…", "坚称……"],
      ["maintain a balance", "保持平衡"],
      ["well-maintained", "保养良好的"]
    ],
    collocNote: "<b>maintain</b> 是「保持在某水平」，<b>sustain</b> 是「支撑住不垮」。sustain growth 是「支撑增长」，maintain growth 是「维持增速」——语感不同，阅读题常在此设选项。",
    confuse: [
      { w: "sustain", diff: "sustain 强调「承受住、不中断地支撑」，宾语多是生命、增长、努力；maintain 强调「保持在某个状态」。" },
      { w: "insist", diff: "insist 语气更强，常接 on doing 或 that 从句（用虚拟）；maintain 只是陈述自己的立场，不含强迫对方接受。" }
    ],
    quiz: [
      { q: "He <code>______</code> that he had never seen the document.",
        opts: ["maintained", "maintains", "sustained", "insisted"], a: 0, kind: "语境",
        why: "叙述过去的事，用过去式 <b>maintained</b>（坚称）。sustained 是「支撑、维持」，不能带 that 从句表「声称」；insisted 虽可接 that，但语义是「坚持要求」，且此处时态也不对（应为 insisted）。" },
      { q: "maintain 与 sustain 的关键差别是：",
        opts: ["maintain 是保持在某水平，sustain 是支撑住不垮",
               "maintain 更口语",
               "两者完全同义",
               "sustain 只用于人"], a: 0, kind: "辨析",
        why: "maintain order 是「让秩序维持在原样」；sustain life 是「把生命撑住」。前者讲状态保持，后者讲承重与延续。B 反了；D 不成立，sustain 常用于增长、经济、生态。" }
    ]
  },

  "majority": {
    core: "超过一半的那部分——<strong>多数</strong>。反义 minority。",
    use: [
      "<b>the majority of</b> + 可数名词复数，谓语一般用复数：The majority of students are…",
      "单独作主语时谓语常用单数：The majority has decided.",
      "选举语境：a majority vote（多数票），注意与 plurality（相对多数，未必过半）区分。"
    ],
    colloc: [
      ["the majority of", "大多数"],
      ["a majority vote", "多数票决"],
      ["the vast majority", "绝大多数"],
      ["in the majority", "占多数"]
    ],
    collocNote: "<b>the majority of students are</b>（复数）与 <b>the majority has</b>（单数）并存，取决于后面有没有 of 短语。这是主谓一致的常见考点。",
    confuse: [
      { w: "most", diff: "most 是限定词，直接修饰名词：most students；the majority of 更正式，且强调「过了半数」这个量。" },
      { w: "plurality", diff: "plurality 是「相对多数」——得票最多但未过半，美国选举报道常用；majority 要求超过一半。" }
    ],
    quiz: [
      { q: "The vast <code>______</code> of respondents supported the plan.",
        opts: ["majority", "number", "amount", "most"], a: 0, kind: "搭配",
        why: "<b>the vast majority of</b> 是固定搭配「绝大多数」。the vast number of 不地道（应为 a large number of）；amount 用于不可数；most 不能放进 the vast ___ of 这个结构里。" },
      { q: "majority 与 plurality 的差别是：",
        opts: ["majority 要求过半，plurality 只是得票最多",
               "plurality 要求过半",
               "两者完全同义",
               "majority 只用于选举"], a: 0, kind: "辨析",
        why: "majority 是「超过一半」，plurality 是「相对多数」（票最多但不到半）。美国大选报道里这两个词经常并排出现，读错会误解结论。" }
    ]
  },

  "make": {
    core: "最泛的动词——<strong>做、使得、构成</strong>。它没有单一含义，词义完全由搭配决定：make a cake 是「做」，make him angry 是「使」。",
    use: [
      "<b>make sb do sth</b>：让某人做某事，<b>do 前不带 to</b>；改成被动才补 to：He was made <b>to</b> work overtime.",
      "<b>be made of</b> 材料还看得出，<b>be made from</b> 已经看不出（Wine is made from grapes）。",
      "<b>make it</b> 不是「做它」，而是「赶上、成功」：We just made it."
    ],
    colloc: [
      ["make a difference", "产生影响、有区别"],
      ["make sense", "讲得通、有道理"],
      ["make use of", "利用"],
      ["make up for", "弥补"]
    ],
    collocNote: "<b>make sb do</b> 不带 to，但被动式 <b>be made to do</b> 必须带 to——这是主被动不对称的典型，语法题常考。",
    confuse: [
      { w: "do", diff: "do 强调「做某事」的过程（do the dishes），make 强调「造出某个结果」（make a cake）；习惯搭配要单独记，不能类推。" },
      { w: "cause", diff: "cause 更正式，直接接结果：cause damage / cause trouble；make 多接形容词或名词作补足语：make him angry。" }
    ],
    quiz: [
      { q: "The boss made him <code>______</code> overtime every day.",
        opts: ["work", "to work", "working", "worked"], a: 0, kind: "语法",
        why: "make sb 后面接<b>不带 to 的动词原形</b>。这是少数「主动省 to」的动词之一（同类还有 let、have）。B 是最常见错误——把不定式符号带进来了。" },
      { q: "改成被动：He <code>______</code> overtime every day.",
        opts: ["was made to work", "was made work", "was made working", "made to work"], a: 0, kind: "语法",
        why: "同一句改成被动后，<b>to 必须补回来</b>：be made <b>to</b> do。主动省 to、被动补 to，这一对是考研改错题的常客。" }
    ]
  },

  "theme": {
    core: "贯穿作品或讨论始终的那个「中心」——<strong>主题</strong>。它比 topic 大：topic 是一次的题目，theme 是整片内容围绕的线。",
    use: [
      "常与 <b>main / central / recurring</b> 搭配：the main theme of the novel。",
      "<b>on the theme of</b>：围绕……主题（会议、展览常用）。",
      "<b>theme park</b> 是固定说法「主题公园」，不是「主题的公园」。"
    ],
    colloc: [
      ["main theme", "主题、主旋律"],
      ["on the theme of", "围绕……的主题"],
      ["recurring theme", "反复出现的主题"],
      ["theme park", "主题公园"]
    ],
    collocNote: "<b>theme</b> 是「贯穿的线」，<b>topic</b> 是「这一次的话题」。一篇论文的 topic 可能只有一个，theme 却可以是反复出现的几个。",
    confuse: [
      { w: "topic", diff: "topic 指某次谈话、某篇文章的题目，范围小；theme 指贯穿整体的中心思想，常在文学与艺术评论里用。" },
      { w: "subject", diff: "subject 更中性宽泛：可指学科、邮件标题、实验对象；theme 专指内容的主线。" }
    ],
    quiz: [
      { q: "The <code>______</code> of this year's conference is climate change.",
        opts: ["theme", "topic", "subject", "title"], a: 0, kind: "语境",
        why: "会议有贯穿始终的中心，用 <b>theme</b>；topic 偏「一个议题」，title 是「标题」本身，subject 太泛。三者都能进这个句子，但语义侧重点不同——这正是辨析题的考法。" },
      { q: "「主题公园」的英文是：",
        opts: ["theme park", "topic park", "subject park", "themed garden"], a: 0, kind: "搭配",
        why: "固定说法是 <b>theme park</b>，用 theme 不用 topic。这类固定名词组合要整块记，不能按中文逐字替换。" }
    ]
  },

  "theory": {
    core: "一套能自圆其说的解释体系——<strong>理论</strong>；口语里也指「推测」。",
    use: [
      "<b>in theory</b> 理论上（常与 in practice 对照），是议论文的固定搭配。",
      "后接同位语从句：the theory <b>that</b> the earth is round。",
      "动词搭配 <b>put forward / advance a theory</b>（提出理论）。"
    ],
    colloc: [
      ["in theory", "理论上"],
      ["evolutionary theory", "进化论"],
      ["put forward a theory", "提出一种理论"],
      ["the theory of relativity", "相对论"]
    ],
    collocNote: "<b>in theory … in practice …</b> 是一组对照，写作里用来指出「理想与现实」的落差，比 but actually 更有分量。",
    confuse: [
      { w: "hypothesis", diff: "hypothesis 是「待验证的假设」，还没有证据支持；theory 是已经过大量证据检验的解释体系。" },
      { w: "idea", diff: "idea 是「想法」，可以很零散；theory 必须成体系、能解释一批现象。" }
    ],
    quiz: [
      { q: "<code>______</code> theory, the plan works; in practice it does not.",
        opts: ["In", "On", "At", "By"], a: 0, kind: "搭配",
        why: "固定说法是 <b>in theory</b>，与 in practice 成对。介词在这里不能替换——这是写作里最容易被改成 on theory 的固定搭配。" },
      { q: "theory 与 hypothesis 的差别是：",
        opts: ["hypothesis 是待验证的假设，theory 是已被证据支持的体系",
               "hypothesis 更正式",
               "两者完全同义",
               "theory 只用于自然科学"], a: 0, kind: "辨析",
        why: "hypothesis 是研究的起点，等你验证；theory 是终点，已经能解释一批现象。B 反了；D 也不对，theory 同样用于社会科学与人文。" }
    ]
  },

  "therapy": {
    core: "不吃药、不开刀的那种治疗——<strong>疗法</strong>，包括康复训练与心理治疗。",
    use: [
      "不可数：<b>undergo / receive therapy</b>，不说 a therapy。",
      "<b>therapy for</b> + 病症：therapy for depression。",
      "常见复合词：physical therapy（理疗）、speech therapy（语言治疗）。"
    ],
    colloc: [
      ["physical therapy", "物理治疗、康复理疗"],
      ["speech therapy", "语言治疗"],
      ["undergo therapy", "接受治疗"],
      ["therapy session", "一次治疗"]
    ],
    collocNote: "<b>therapy</b> 往往是一段持续过程，所以常与 sessions / months of 连用；<b>treatment</b> 可以是一次性的处置。",
    confuse: [
      { w: "treatment", diff: "treatment 泛指医疗处置，包含用药、手术；therapy 强调持续性的康复或心理疗程，通常不含手术。" },
      { w: "cure", diff: "cure 是「治愈」这个结果，也可作动词；therapy 是「治疗」这个过程，不保证治好。" }
    ],
    quiz: [
      { q: "After the accident she needed months of physical <code>______</code>.",
        opts: ["therapy", "cure", "treatment", "remedy"], a: 0, kind: "搭配",
        why: "<b>physical therapy</b> 是固定术语「物理治疗/康复理疗」。cure 是「治愈」的结果，months of cure 不成立；treatment 虽可搭配，但「理疗」的固定说法是 physical therapy。" },
      { q: "therapy 与 treatment 的差别是：",
        opts: ["therapy 强调持续性疗程，treatment 泛指各种医疗处置",
               "therapy 只能指心理治疗",
               "两者完全同义",
               "treatment 不能用于疾病"], a: 0, kind: "辨析",
        why: "therapy 是一段过程（几次 session、几个月），treatment 包括吃药、手术等一次性处置。B 过窄，physical therapy 就是身体康复；D 明显不对。" }
    ]
  },

  "qualify": {
    core: "让对方「够格」——<strong>取得资格</strong>；把话说得有限制，也叫 qualify（限定）。",
    use: [
      "<b>qualify for</b>：有资格参加（比赛、贷款）；<b>qualify as</b>：取得……资格（职业）。",
      "<b>be qualified to do / for</b>：具备做某事的资格。",
      "「限定」义：形容词前加副词就是在 qualify 它（extremely hot 里的 extremely）。"
    ],
    colloc: [
      ["qualify for", "取得……的资格"],
      ["qualify as", "取得……身份"],
      ["be qualified to do", "有资格做"],
      ["qualifying round", "预选赛"]
    ],
    collocNote: "<b>qualify for + 赛事/待遇</b>，<b>qualify as + 身份/职业</b>。for 和 as 不能互换：qualify as a lawyer 是成为律师，qualify for the final 是进决赛。",
    confuse: [
      { w: "be qualified for", diff: "be qualified for 是「已具备资格（状态）」；qualify for 是「取得资格（动作）」。时态与含义都不同。" },
      { w: "entitle", diff: "entitle 是「赋予权利」，主语是规则或身份：The ticket entitles you to a seat；qualify 是「自己满足条件」。" }
    ],
    quiz: [
      { q: "Only the top two teams qualify <code>______</code> the final.",
        opts: ["for", "as", "to", "in"], a: 0, kind: "搭配",
        why: "进决赛是「取得参加资格」，用 <b>qualify for</b> + 赛事。as 接的是身份（qualify as a doctor），to 与 in 都不成立。" },
      { q: "She qualified <code>______</code> a doctor in 2020.",
        opts: ["as", "for", "to", "with"], a: 0, kind: "搭配",
        why: "取得某个职业身份用 <b>qualify as</b>。for 接的是赛事或待遇，不是身份——for / as 的分工是这个词的核心考点。" }
    ]
  },

  "quality": {
    core: "好坏的程度——<strong>质量</strong>；说人时是「品质」。它回答的是「怎么样」，不是「多少」。",
    use: [
      "说物的质量不可数：<b>high quality / of good quality</b>。",
      "说人的品质可数，常用复数：<b>personal qualities</b>（诚实、耐心这些）。",
      "与 quantity 成对出现，阅读里常拿来做对比论证。"
    ],
    colloc: [
      ["high quality", "高质量"],
      ["quality of life", "生活质量"],
      ["personal qualities", "个人品质"],
      ["quality control", "质量控制"]
    ],
    collocNote: "<b>a quality</b> 单数指「一种品质」，<b>quality</b> 不可数指「质量好坏」。同一个词两种可数性，别混。",
    confuse: [
      { w: "quantity", diff: "quantity 是「多少」，quality 是「好坏」，两者常成对出现做对比论证。" },
      { w: "property", diff: "property 是事物的客观属性（如导电性），中性无评价；quality 往往隐含好坏判断。" }
    ],
    quiz: [
      { q: "Patience and honesty are the personal <code>______</code> of a good teacher.",
        opts: ["qualities", "quality", "quantity", "qualification"], a: 0, kind: "语法",
        why: "「几种品质」是可数复数，用 <b>qualities</b>。quality 作不可数时指「质量」；quantity 是数量；qualification 是资格。" },
      { q: "We should focus on the <code>______</code> of the product, not just the number of units sold.",
        opts: ["quality", "quantity", "qualification", "property"], a: 0, kind: "语境",
        why: "与 the number of units 形成对照的是「质量」，用 <b>quality</b>。quantity 恰好是同一维度，会被 number 重复；qualification 是资格；property 是属性。" }
    ]
  },

  "quantity": {
    core: "多少——<strong>数量</strong>。它只回答「几」，不评价「好不好」。",
    use: [
      "<b>a large quantity of</b> + 不可数名词；也可接可数复数（比 amount 灵活）。",
      "<b>in quantity</b>：大量地、成批地（in large quantities）。",
      "<b>an unknown quantity</b> 是习语：未知数、摸不准的人。"
    ],
    colloc: [
      ["a large quantity of", "大量的"],
      ["in quantity", "大量地"],
      ["quantity and quality", "数量与质量"],
      ["an unknown quantity", "未知数"]
    ],
    collocNote: "<b>amount</b> 只能接不可数，<b>number</b> 只接可数，<b>quantity</b> 两者都行——这是三个量词最实用的分工。",
    confuse: [
      { w: "amount", diff: "amount 只接不可数名词（amount of water）；接可数复数要用 number 或 quantity。" },
      { w: "number", diff: "number 只接可数（a number of students）；quantity 的适用范围更宽。" }
    ],
    quiz: [
      { q: "A large <code>______</code> of water was wasted during the drought.",
        opts: ["quantity", "number", "amount", "deal"], a: 0, kind: "语境",
        why: "a large <b>quantity</b> of 可接不可数名词，语法与搭配都成立。number 只接可数复数，不能接 water；amount 也接不可数，但 a large amount of 更常见，本题的固定搭配是 quantity；deal 需要 a great deal of。" },
      { q: "<code>an unknown quantity</code> 的意思是：",
        opts: ["未知数、摸不准的人或事", "未知的数量", "无法计量的物质", "数学里的未知数 x"], a: 0, kind: "语义",
        why: "这是习语，用来形容「还没证明过、不好判断的人或局面」，如 The new manager is still an unknown quantity。按字面译成「未知的数量」就丢了语用色彩。" }
    ]
  },

  "question": {
    core: "要人回答的<strong>问句</strong>；引申为「疑问、议题」；作动词是「质疑」。",
    use: [
      "<b>out of the question</b> = 不可能；<b>out of question</b> = 毫无疑问（旧式，少用）——只差一个 the，意思相反。",
      "<b>in question</b>：正在讨论的、有疑问的。",
      "<b>call sth into question</b>：对……提出质疑。"
    ],
    colloc: [
      ["out of the question", "不可能"],
      ["in question", "正在讨论的、成问题的"],
      ["call into question", "质疑"],
      ["a question of", "……的问题"]
    ],
    collocNote: "<b>out of the question</b>（不可能）与 <b>out of question</b>（无疑）只差一个 the。前者是考试高频，后者基本不用，看到别乱套。",
    confuse: [
      { w: "problem", diff: "problem 是「要解决的困难」，question 是「要回答的疑问」。solve a problem 对，answer a question 对，反过来就错。" },
      { w: "issue", diff: "issue 是「有争议的议题」，带立场分歧；question 更中性，只是待回答。" }
    ],
    quiz: [
      { q: "Another loan is out of the <code>______</code> — we simply can't afford it.",
        opts: ["question", "problem", "issue", "matter"], a: 0, kind: "搭配",
        why: "<b>out of the question</b> 是固定说法「不可能」，后半句 can't afford it 正是解释。去掉 the 变成 out of question（无疑），意思相反——这是最经典的陷阱。" },
      { q: "The evidence has been <code>______</code> into question.",
        opts: ["called", "put", "made", "taken"], a: 0, kind: "搭配",
        why: "固定搭配是 <b>call sth into question</b>（对……提出质疑）。put / make / take 都不能与 into question 搭配——这类「动词 + 介词短语」的组合只能整块记。" }
    ]
  },

  "quiet": {
    core: "没有动静——<strong>安静的</strong>。它说的是「声量低」，不是「没人在」。",
    use: [
      "形容词与名词两用：<b>keep quiet</b>（保持安静）、<b>peace and quiet</b>（安宁）。",
      "比较级 quieter / quietest；副词 quietly 常与 speak、close 连用。",
      "别与 <b>quite</b>（相当）写混——只差一个字母，意思完全不同。"
    ],
    colloc: [
      ["keep quiet", "保持安静"],
      ["a quiet street", "清静的街道"],
      ["peace and quiet", "安宁、清静"],
      ["quiet down", "安静下来"]
    ],
    collocNote: "<b>quiet</b> 是「声音小」，<b>silent</b> 是「完全无声」。考场里是 keep quiet（别出声），无声电影才是 silent film。",
    confuse: [
      { w: "silent", diff: "silent 是完全无声、一字不发；quiet 只是声音低，仍可以有轻微动静。" },
      { w: "still", diff: "still 强调「不动」，是视觉上的静止；quiet 强调「不响」，是听觉上的安静。" }
    ],
    quiz: [
      { q: "Please keep <code>______</code> while the exam is in progress.",
        opts: ["quiet", "quite", "silence", "still"], a: 0, kind: "搭配",
        why: "固定说法是 <b>keep quiet</b>（保持安静）。quite 是副词「相当」，与安静无关；silence 是名词，keep silence 不如 keep quiet 常用；still 指「不动」，考试要求的是不出声。" },
      { q: "quiet 与 silent 的差别是：",
        opts: ["quiet 是声音小，silent 是完全无声",
               "quiet 更正式",
               "两者完全同义",
               "silent 只能形容人"], a: 0, kind: "辨析",
        why: "quiet 允许有轻微声响（a quiet street 仍有车过），silent 是一点声音都没有（a silent room）。B 反了；D 不成立，silent film、silent protest 都常用。" }
    ]
  },

  "quit": {
    core: "主动「不干了」——<strong>辞职、停止、戒掉</strong>。三个义项的共同点是：由自己主动断开。",
    use: [
      "后面接<b>动名词</b>：<b>quit smoking</b>（戒烟），不是 quit to smoke。",
      "过去式与原形同形：quit - quit - quit（quitted 少见）。",
      "比 stop 决绝：stop 可以只是暂时停下，quit 是彻底退出。"
    ],
    colloc: [
      ["quit smoking", "戒烟"],
      ["quit one's job", "辞职"],
      ["quit doing sth", "停止做某事"],
      ["call it quits", "就此罢手、两清"]
    ],
    collocNote: "<b>quit doing</b>，不接 to do。同类还有 stop doing（停止做）与 stop to do（停下来去做别的，含义相反）。",
    confuse: [
      { w: "stop", diff: "stop 是「停下」，可以暂停后继续；quit 是「退出、不再干」，带决心与终局感。" },
      { w: "resign", diff: "resign 专指正式辞去职务，要递交辞呈，语域比 quit 正式得多。" }
    ],
    quiz: [
      { q: "My father quit <code>______</code> ten years ago and never touched a cigarette since.",
        opts: ["smoking", "to smoke", "smoke", "smoked"], a: 0, kind: "语法",
        why: "quit 后接<b>动名词</b>。quit to smoke 是把动名词位置误当不定式，与 stop to do（停下来去做另一件事）一样会改变句意——这里要表达的是「戒掉抽烟」。" },
      { q: "quit 与 stop 的差别是：",
        opts: ["quit 是彻底退出，stop 可以只是暂停",
               "quit 更口语",
               "两者完全同义",
               "stop 只能用于机器"], a: 0, kind: "辨析",
        why: "quit 带「不再继续」的终局感（quit a job / quit smoking），stop 可以是暂时的（stop at the red light）。B 反了，quit 更口语化；D 明显不对。" }
    ]
  },

  "quote": {
    core: "把别人的话<strong>原样搬过来</strong>——引用；名词是「引文」，商业场景里是「报价」。",
    use: [
      "<b>quote sb as saying</b>：引述某人说……（新闻高频）。",
      "<b>quote from</b>：引自某处，介词固定 from。",
      "名词形式 quotation 更正式；形容词 quotation marks 就是「引号」。"
    ],
    colloc: [
      ["quote from", "引自……"],
      ["quote sb as saying", "引述某人说"],
      ["a quote from", "一段……的引文"],
      ["get a quote", "取得报价"]
    ],
    collocNote: "<b>quote</b> 必须原样照抄；只注明出处而不照抄，是 <b>cite</b>。写论文时这两个动作经常并存，但性质不同。",
    confuse: [
      { w: "cite", diff: "cite 是「列出出处」的学术动作，可以只给作者与年份；quote 必须逐字引用原话。" },
      { w: "paraphrase", diff: "paraphrase 是「改写成自己的话」，刻意不照抄；quote 恰恰要求一字不改。" }
    ],
    quiz: [
      { q: "She <code>______</code> a line from Shakespeare in her speech.",
        opts: ["quoted", "cited", "mentioned", "referred"], a: 0, kind: "语境",
        why: "引一整行原文用 <b>quote</b>。cite 只需注明出处，不强调照抄；mention 是「提到」；refer 要接 to，且不涉及原话。四个选项都能进句子，差别正在这里。" },
      { q: "quote 与 cite 的关键差别是：",
        opts: ["quote 必须原样引用，cite 只需注明出处",
               "cite 更口语",
               "两者完全同义",
               "quote 只用于法律文书"], a: 0, kind: "辨析",
        why: "quote 要求逐字复制并加引号；cite 是学术上的「标注来源」，可以配合改写一起用。B 反了；D 过窄。" }
    ]
  },

  "race": {
    core: "争谁先到——<strong>赛跑、竞赛</strong>；也指「种族、人种」，因为原义是「同一血统的一群人」。",
    use: [
      "<b>a race against time</b>：与时间赛跑，抢救场景的固定说法。",
      "<b>the human race</b>：人类（整体），不用复数。",
      "动词可及物：race sb（和某人比赛），也可不及物：race home（飞奔回家）。"
    ],
    colloc: [
      ["a race against time", "与时间赛跑"],
      ["win the race", "赢得比赛"],
      ["the human race", "人类"],
      ["race relations", "种族关系"]
    ],
    collocNote: "<b>race</b> 与 <b>game / match</b> 分工：race 比「谁先到」，match 是一局对垒，game 是球类等有规则胜负的活动。",
    confuse: [
      { w: "match", diff: "match 是一场具体的对阵（a football match）；race 侧重比速度，有明确终点。" },
      { w: "competition", diff: "competition 泛指竞争，可以是长期的、没有固定终点的；race 有起点与终点。" }
    ],
    quiz: [
      { q: "Doctors were in a <code>______</code> against time to save the child.",
        opts: ["race", "match", "game", "contest"], a: 0, kind: "搭配",
        why: "<b>a race against time</b> 是固定说法「与时间赛跑」，专用于争分夺秒的场景。match / game 都需要对手，与 against time 不搭；contest 是「竞赛」，但没有这个固定搭配。" },
      { q: "<code>the human race</code> 的意思是：",
        opts: ["人类", "人类赛跑", "种族歧视", "人类历史"], a: 0, kind: "语义",
        why: "the human race 是「人类」这一整体的固定说法，race 在这里取「血统、人种」义。按字面译成「人类赛跑」就完全跑偏了。" }
    ]
  },

  "raise": {
    core: "把东西<strong>举高、抬高</strong>——所以是举起、提高、筹集。它是及物动词，必须带宾语。",
    use: [
      "<b>raise 及物、rise 不及物</b>：raise prices（提价）／prices rise（涨价）。",
      "养育义：<b>raise children</b>（美式；英式多说 bring up）。",
      "提出义：<b>raise a question</b>（提出问题），比 ask 更正式。"
    ],
    colloc: [
      ["raise money", "筹款"],
      ["raise a question", "提出问题"],
      ["raise prices", "提价"],
      ["raise children", "抚养孩子"]
    ],
    collocNote: "<b>raise / rose / raised</b> 三个形式最容易混：raise 规则变化，rise 是不规则的 rise-rose-risen。看到句型先判断后面有没有宾语。",
    confuse: [
      { w: "rise", diff: "rise 不及物，后面不能有宾语：The sun rises. 说「太阳升起」绝不能用 raises。" },
      { w: "lift", diff: "lift 强调用体力把重物「抬起」；raise 可以完全是抽象的（raise awareness）。" }
    ],
    quiz: [
      { q: "The government decided to <code>______</code> taxes on tobacco.",
        opts: ["raise", "rise", "arise", "arouse"], a: 0, kind: "语法",
        why: "后面有宾语 taxes，必须用及物动词 <b>raise</b>。rise 不及物（prices rise），arise 多指问题「出现」，arouse 是「唤起情绪」，都不能接 taxes。" },
      { q: "下面哪一句是错的？",
        opts: ["The sun raises in the east.",
               "They raised money for the school.",
               "She raised her hand.",
               "Prices have risen sharply."], a: 0, kind: "语法",
        why: "「太阳升起」是 <b>The sun rises</b>——rise 不及物，没有宾语，不能加 s 变成 raises。B、C 都是 raise 带宾语，D 是 rise 的过去分词，全部正确。" }
    ]
  },

  "random": {
    core: "结果<strong>无法预测</strong>——随机的。它说的是「没有规律」，不是「随便」。",
    use: [
      "<b>at random</b>：随机地、任意地（介词固定 at）。",
      "<b>a random sample</b>：随机样本，统计与实验设计的核心术语。",
      "口语里修饰人时有「莫名其妙的」义：a random guy asked me."
    ],
    colloc: [
      ["at random", "随机地"],
      ["a random sample", "随机样本"],
      ["random access", "随机存取"],
      ["random selection", "随机抽取"]
    ],
    collocNote: "<b>at random</b> 是固定介词搭配；<b>by random</b> 是错的，<b>in random</b> 也不成立。",
    confuse: [
      { w: "arbitrary", diff: "arbitrary 是「凭个人意志随意定的」，带专断色彩（arbitrary decision）；random 指结果无规律。" },
      { w: "casual", diff: "casual 是「随便、非正式」，与概率无关：casual clothes。" }
    ],
    quiz: [
      { q: "Names were chosen at <code>______</code> from the list.",
        opts: ["random", "arbitrary", "casual", "accident"], a: 0, kind: "搭配",
        why: "<b>at random</b> 是固定搭配「随机地」。at arbitrary / at casual 都不成立；by accident 才是「偶然」，且介词是 by。" },
      { q: "random 与 arbitrary 的差别是：",
        opts: ["random 指无规律，arbitrary 指凭个人意志专断",
               "random 更正式",
               "两者完全同义",
               "arbitrary 只用于数学"], a: 0, kind: "辨析",
        why: "random 是统计概念（每个个体机会均等），arbitrary 是权力概念（我说了算）。B 反了；D 不成立，arbitrary 常用于描述决策与规则。" }
    ]
  },

  "range": {
    core: "一排、一段、一片——<strong>范围、幅度、山脉</strong>。共同点是「从一端到另一端」。",
    use: [
      "<b>range from A to B</b>：从……到……不等，说明幅度。",
      "<b>a wide range of</b>：各种各样的，写作高频。",
      "山脉义用复数常见：a mountain range（一条山脉）。"
    ],
    colloc: [
      ["range from … to …", "从……到……不等"],
      ["a wide range of", "各种各样的"],
      ["within range", "在范围内、在射程内"],
      ["mountain range", "山脉"]
    ],
    collocNote: "<b>range from A to B</b> 的主语是「有幅度的东西」（价格、年龄、话题），不能是人。",
    confuse: [
      { w: "scope", diff: "scope 偏「涉及的领域、权限」，抽象；range 强调上下限之间的跨度。" },
      { w: "extent", diff: "extent 强调「程度、广度」，常与 to some extent 连用；range 强调区间。" }
    ],
    quiz: [
      { q: "Prices range <code>______</code> ten to fifty dollars.",
        opts: ["from", "between", "of", "in"], a: 0, kind: "搭配",
        why: "固定结构 <b>range from A to B</b>。between 要与 and 搭配（between ten and fifty），不能与 to 连用；of / in 都不成立。" },
      { q: "<code>a wide range of</code> 的意思是：",
        opts: ["各种各样的、范围很广的", "一大片山脉", "很远的距离", "高频的范围"], a: 0, kind: "语义",
        why: "这是写作高频短语，指「种类多、覆盖面广」：a wide range of options。按字面拆成「宽范围」会丢掉「种类多」这层。" }
    ]
  },

  "rank": {
    core: "排在第几行——<strong>等级、军衔、行列</strong>。动词是「把……排位、位列」。",
    use: [
      "<b>rank among</b>：位列……之中；<b>rank first</b>：排名第一。",
      "<b>the ranks</b>：普通士兵或组织中的普通成员（与 officers 相对）。",
      "作动词时要说明排序依据：rank second in the world。"
    ],
    colloc: [
      ["rank among", "位列……之中"],
      ["rank first", "排名第一"],
      ["high rank", "高阶、高层"],
      ["the ranks", "普通成员、士兵"]
    ],
    collocNote: "<b>rank</b> 强调「在序列中的位次」，<b>grade</b> 强调「按质量分的等第」（钢材、成绩）。考试排名用 rank。",
    confuse: [
      { w: "grade", diff: "grade 是按质量标准划分的等级（grade A）；rank 是在同一序列里的名次。" },
      { w: "class", diff: "class 偏「类别、社会阶层」，也可以是班级；rank 专指位次与军衔。" }
    ],
    quiz: [
      { q: "She <code>______</code> among the best writers of her generation.",
        opts: ["ranks", "rank", "ranking", "ranked"], a: 0, kind: "语法",
        why: "主语 She 是第三人称单数，且描述的是一般性评价，用一般现在时 <b>ranks</b>。rank 配复数主语；ranking 需要 be 动词；ranked 是过去式，与「至今仍属最佳」的语境不符。" },
      { q: "rank 与 grade 的差别是：",
        opts: ["rank 是在序列中的名次，grade 是按质量分的等第",
               "rank 只能用于军队",
               "两者完全同义",
               "grade 只能用于成绩"], a: 0, kind: "辨析",
        why: "rank 回答「第几名」，grade 回答「什么档次」。B 过窄，rank 也用于大学排名；D 也不对，grade 还用于商品与材料分级。" }
    ]
  },

  "rapid": {
    core: "连续不断地快——<strong>迅速的</strong>。它修饰的是一个过程，不是单个动作。",
    use: [
      "多修饰抽象过程：<b>rapid growth / rapid change / rapid development</b>。",
      "副词 <b>rapidly</b> 在说明文里高频：has grown rapidly。",
      "形容具体物体（车、跑者）时更常用 fast，不用 rapid。"
    ],
    colloc: [
      ["rapid growth", "快速增长"],
      ["rapid change", "迅速变化"],
      ["rapid development", "快速发展"],
      ["rapid response", "快速反应"]
    ],
    collocNote: "<b>rapid</b> 修饰「过程」，<b>fast</b> 修饰「移动的东西」。说 a rapid car 很怪，说 rapid economic growth 才自然。",
    confuse: [
      { w: "fast", diff: "fast 是「速度高」，可形容人、车、跑；rapid 几乎只修饰抽象过程与变化。" },
      { w: "quick", diff: "quick 强调「用时短」（a quick reply）；rapid 强调「短时间内持续发生」，所以接 growth 而不接 reply。" }
    ],
    quiz: [
      { q: "The country has seen <code>______</code> economic growth over the past decade.",
        opts: ["rapid", "fast", "quick", "swift"], a: 0, kind: "搭配",
        why: "修饰 economic growth 这个抽象过程，标准搭配是 <b>rapid growth</b>。fast 主要形容移动物的速度；quick 强调用时短，不接 growth；swift 可以但不如 rapid 在这种固定搭配里常见。" },
      { q: "rapid 与 quick 的差别是：",
        opts: ["rapid 强调短时间内持续发生，quick 强调用时短",
               "rapid 更口语",
               "两者完全同义",
               "quick 只能形容人"], a: 0, kind: "辨析",
        why: "rapid growth 是一段持续的高速增长，a quick reply 是一次简短快速的反应。B 反了，rapid 更书面；D 不成立，quick look、quick decision 都常用。" }
    ]
  },

  "rare": {
    core: "稀少到<strong>难得一见</strong>——稀有的。注意它不表示「奇怪」，奇怪是 strange。",
    use: [
      "<b>It is rare for sb to do sth</b>：某人很少做某事，形式主语结构。",
      "<b>rare species</b>：珍稀物种；<b>a rare opportunity</b>：难得的机会。",
      "牛排「半熟的」也用 rare：I'd like my steak rare."
    ],
    colloc: [
      ["rare species", "珍稀物种"],
      ["a rare opportunity", "难得的机会"],
      ["it is rare to", "很少见"],
      ["rare earth", "稀土"]
    ],
    collocNote: "<b>rare</b> 是「这种东西本身就少」，<b>scarce</b> 是「当前供应不足」。稀有物种是 rare，战时缺粮是 scarce。",
    confuse: [
      { w: "scarce", diff: "scarce 指「供不应求、短缺」，是相对需求而言；rare 指「本身数量稀少」。" },
      { w: "uncommon", diff: "uncommon 只是「不常见」，语气比 rare 弱；rare 带「难得、珍贵」的意味。" }
    ],
    quiz: [
      { q: "It is <code>______</code> for him to be late — he is usually the first to arrive.",
        opts: ["rare", "scarce", "strange", "seldom"], a: 0, kind: "语境",
        why: "It is rare for sb to do 是固定结构「某人很少……」。scarce 用于物资短缺；strange 是「奇怪」，与后面的「通常最早到」不构成对比；seldom 是副词，不能放在 is 后面。" },
      { q: "rare 与 scarce 的差别是：",
        opts: ["rare 指本身稀少，scarce 指当前供应不足",
               "scarce 更正式",
               "两者完全同义",
               "rare 只能形容动物"], a: 0, kind: "辨析",
        why: "珍稀物种是 rare（数量本来就少），干旱时的水是 scarce（需求大、供给少）。B 无依据；D 过窄，rare book、rare opportunity 都常用。" }
    ]
  },

  "rate": {
    core: "按某个基准算出来的<strong>比率、速度</strong>；作动词是「评价、评级」。",
    use: [
      "<b>at a rate of</b> + 数字：以……的速度／比率。",
      "<b>at any rate</b>：无论如何（= in any case），议论文常用插入语。",
      "动词义：<b>rate sth highly</b>（高度评价）。"
    ],
    colloc: [
      ["at a rate of", "以……的速率"],
      ["exchange rate", "汇率"],
      ["birth rate", "出生率"],
      ["at any rate", "无论如何"]
    ],
    collocNote: "<b>rate</b> 含「某基准下每单位」的意思（每小时、每千人），<b>ratio</b> 只是两个量的比（3:1）。速度是 rate，配比是 ratio。",
    confuse: [
      { w: "ratio", diff: "ratio 是两个量之间的倍数关系，不带时间；rate 通常带基准单位（每小时、每百人）。" },
      { w: "speed", diff: "speed 只表示快慢；rate 可以表示各种比率——利率、出生率、成功率。" }
    ],
    quiz: [
      { q: "The unemployment <code>______</code> rose to eight percent last quarter.",
        opts: ["rate", "ratio", "speed", "percentage"], a: 0, kind: "搭配",
        why: "<b>unemployment rate</b> 是固定术语「失业率」。ratio 指两个量的比（如 3:1）；speed 只说快慢；percentage 后面不能再接「%」，会重复。" },
      { q: "rate 与 ratio 的差别是：",
        opts: ["rate 通常带基准单位，ratio 是两个量的比",
               "ratio 更正式",
               "两者完全同义",
               "rate 只能用于经济"], a: 0, kind: "辨析",
        why: "60 km/h 是 rate（每小时的公里数），3:1 是 ratio（两个量的倍数关系）。B 无依据；D 过窄，birth rate、success rate 都常用。" }
    ]
  },

  "reach": {
    core: "伸手<strong>够到</strong>——所以是到达、达到、联系上。核心动作是「够得着」。",
    use: [
      "<b>reach 是及物动词</b>，直接接地点，不加介词：reach the airport。",
      "<b>reach for</b>：伸手去拿；<b>within reach</b>：触手可及。",
      "抽象义：reach an agreement（达成协议）、reach a conclusion（得出结论）。"
    ],
    colloc: [
      ["reach an agreement", "达成协议"],
      ["reach a conclusion", "得出结论"],
      ["within reach", "触手可及、在能力范围内"],
      ["reach for", "伸手去拿"]
    ],
    collocNote: "<b>reach</b> 后面直接跟宾语，<b>arrive</b> 必须加 at / in。这是写作改错里出现率最高的一处，因为中文「到达」不需要介词。",
    confuse: [
      { w: "arrive", diff: "arrive 是不及物动词，必须加 at（小地方）或 in（大地方）：arrive at the airport。" },
      { w: "achieve", diff: "achieve 强调「经过努力实现目标」，宾语多是成果；reach 可以只是物理上「到达」。" }
    ],
    quiz: [
      { q: "下面哪一句是正确的？",
        opts: ["We reached the airport at noon.",
               "We reached to the airport at noon.",
               "We arrived the airport at noon.",
               "We reached at the airport at noon."], a: 0, kind: "语法",
        why: "<b>reach 及物</b>，后面直接跟地点，不加 to 或 at。B、D 多加介词；C 错在 arrive 是不及物动词，必须写 arrive <b>at</b> the airport。" },
      { q: "reach 与 achieve 的差别是：",
        opts: ["reach 可指物理到达，achieve 强调经努力实现目标",
               "achieve 更口语",
               "两者完全同义",
               "reach 只能接地点"], a: 0, kind: "辨析",
        why: "reach the airport 是物理到达，achieve success 是努力达成。B 反了，achieve 更正式；D 不成立，reach an agreement 就是抽象用法。" }
    ]
  },

  "react": {
    core: "对刺激<strong>作出反应</strong>；化学里是「起反应」。两个义项都是「A 碰到 B 之后有变化」。",
    use: [
      "<b>react to sth</b>：对……作出反应，介词固定 to。",
      "<b>react against</b>：反抗、抵制；<b>react with</b>：与……发生化学反应。",
      "名词 reaction 高频：in reaction to、chain reaction。"
    ],
    colloc: [
      ["react to", "对……作出反应"],
      ["react against", "反抗、抵制"],
      ["react with", "与……发生化学反应"],
      ["chain reaction", "连锁反应"]
    ],
    collocNote: "<b>react to</b> 是被动接受刺激，<b>react against</b> 是主动抵制。介词一换，态度就反了。",
    confuse: [
      { w: "respond", diff: "respond 偏「回应」，多用于言语与正式场合（respond to an email）；react 更本能、更即时。" },
      { w: "reply", diff: "reply 专指口头或书面的答复，必须针对某个问题或来信。" }
    ],
    quiz: [
      { q: "How did she react <code>______</code> the news?",
        opts: ["to", "for", "with", "on"], a: 0, kind: "搭配",
        why: "对消息作出反应用 <b>react to</b>。react with 是化学上的「与……反应」，放在这里是「她和消息发生化学反应」，语义不通。" },
      { q: "react 与 respond 的差别是：",
        opts: ["react 更本能即时，respond 偏正式回应",
               "respond 只能用于化学",
               "两者完全同义",
               "react 必须带宾语"], a: 0, kind: "辨析",
        why: "react 常用于情绪与本能反应（react angrily），respond 更常用于正式回应（respond to a request）。B 反了；D 不成立，react 常作不及物动词。" }
    ]
  },

  "ready": {
    core: "<strong>已经准备好</strong>——是状态，不是「将要」。",
    use: [
      "<b>be ready to do sth</b>：准备好做某事；<b>be ready for sth</b>：为……做好准备。",
      "<b>get ready</b>：做准备（动作），与 be ready（状态）成对。",
      "也可表「现成的」：ready-made（现成的、老一套的）。"
    ],
    colloc: [
      ["be ready to do", "准备好做"],
      ["get ready", "做准备"],
      ["ready for", "为……做好准备"],
      ["ready-made", "现成的"]
    ],
    collocNote: "<b>ready for + 名词</b>，<b>ready to + 动词</b>。写成 ready for go 或 ready to the exam 都是把两个结构拼错了。",
    confuse: [
      { w: "prepare", diff: "prepare 是「做准备」的动作，ready 是「准备好」的状态；试题常把两者放在同一句里对照。" },
      { w: "willing", diff: "willing 是「愿意」，涉及意愿；ready 是「就绪」，涉及条件。" }
    ],
    quiz: [
      { q: "Are you ready <code>______</code> the final exam?",
        opts: ["for", "to", "with", "on"], a: 0, kind: "搭配",
        why: "<b>be ready for + 名词</b>。若是动词则用 be ready to do（ready to take the exam）。to 后面不能直接跟名词 the exam——这是 ready 最常见的错法。" },
      { q: "ready 与 willing 的差别是：",
        opts: ["ready 是条件就绪，willing 是意愿上愿意",
               "ready 更正式",
               "两者完全同义",
               "willing 只能用于否定句"], a: 0, kind: "辨析",
        why: "I'm ready 是「我准备好了」，I'm willing 是「我愿意」。B 无依据；D 不成立，willing 肯定句很常见。" }
    ]
  },

  "relax": {
    core: "把绷紧的<strong>松开</strong>——身体放松，也可以是规则放宽。",
    use: [
      "既可不及物（Just relax.），也可及物：<b>relax the rules</b>（放宽规定）。",
      "不说 relax yourself——relax 本身就含「使自己松弛」，加 yourself 是多余的。",
      "名词 <b>relaxation</b>；形容词 relaxed（人）与 relaxing（事）。"
    ],
    colloc: [
      ["relax the rules", "放宽规定"],
      ["relax at home", "在家放松"],
      ["feel relaxed", "感到放松"],
      ["a relaxing evening", "轻松的一晚"]
    ],
    collocNote: "<b>relaxed</b> 形容人（I felt relaxed），<b>relaxing</b> 形容事（a relaxing bath）。用错就变成「我很轻松地泡了个澡」。",
    confuse: [
      { w: "rest", diff: "rest 是「停下来休息」，强调停止活动；relax 强调紧张状态解除，可以边活动边放松。" },
      { w: "loosen", diff: "loosen 是物理上「弄松」（loosen a screw）；relax 用于身体与规定，不用于螺丝。" }
    ],
    quiz: [
      { q: "The school agreed to <code>______</code> the rules on uniforms.",
        opts: ["relax", "loosen", "rest", "release"], a: 0, kind: "搭配",
        why: "「放宽规定」的固定说法是 <b>relax the rules</b>。loosen 指物理松开（螺丝、绳结）；rest 是休息；release 是「释放、发布」。" },
      { q: "relaxed 与 relaxing 的差别是：",
        opts: ["relaxed 形容人感到放松，relaxing 形容事物令人放松",
               "两者完全同义",
               "relaxed 只能形容天气",
               "relaxing 只能形容人"], a: 0, kind: "辨析",
        why: "这是 -ed / -ing 形容词的通用规律：I was relaxed（我感到放松）／The music was relaxing（音乐让人放松）。B、C、D 都不成立。" }
    ]
  },

  "remain": {
    core: "<strong>仍然留在那里</strong>——剩下、保持。它强调状态的延续，不含「剩下多少」的量。",
    use: [
      "作系动词时接形容词：<b>remain silent / remain unchanged</b>。",
      "<b>It remains to be seen</b>：尚待观察——议论文结尾的常用句式。",
      "<b>remain to be done</b>：还有待完成。"
    ],
    colloc: [
      ["remain silent", "保持沉默"],
      ["remain unchanged", "保持不变"],
      ["it remains to be seen", "尚待观察"],
      ["remain in", "留在……"]
    ],
    collocNote: "<b>remain</b> 比 stay 正式，且能接抽象状态（remain a mystery）；<b>stay</b> 多指人「停留、暂住」。",
    confuse: [
      { w: "stay", diff: "stay 偏口语，指人停留、暂住；remain 更书面，可指事物状态延续（remain a problem）。" },
      { w: "leave", diff: "leave 是「离开／留下」，方向与 remain 相反：leave the city 是走，remain in the city 是留。" }
    ],
    quiz: [
      { q: "It remains <code>______</code> whether the new policy will work.",
        opts: ["to be seen", "to see", "seeing", "seen"], a: 0, kind: "搭配",
        why: "固定句式 <b>It remains to be seen</b>（尚待观察），用被动不定式，因为「被看见」的是结果。to see 主动、seeing、seen 都不符合这个固定结构。" },
      { q: "remain 与 stay 的差别是：",
        opts: ["remain 更书面，可指抽象状态延续；stay 多指人停留",
               "stay 更正式",
               "两者完全同义",
               "remain 只能用于否定"], a: 0, kind: "辨析",
        why: "remain a mystery（仍是个谜）、remain silent 都是状态延续，用 remain 更自然；stay at a hotel 是人停留。B 反了；D 不成立。" }
    ]
  },
  "remark": {
    core: "<strong>顺口说一句</strong>——评论、谈论。它比 say 正式，比 statement 轻；可以先是一个念头，再是一句出声的话。",
    use: [
      "作名词最常用复数：<b>opening remarks</b>（开场致辞）、<b>closing remarks</b>（闭幕辞）。",
      "<b>remark on / upon sth</b>：就某事发表看法，介词不能省。",
      "<b>remark that…</b>：接从句，多是「注意到之后说出来」，译作「他指出」比「他评论」更贴。"
    ],
    colloc: [
      ["make a remark", "说一句话／发表看法"],
      ["opening remarks", "开场致辞"],
      ["remark on sth", "就某事发表看法"],
      ["a casual remark", "随口一说"]
    ],
    collocNote: "<b>remark</b> 的动作有两步：先注意到，再说出来。所以 remark that 常译成「他指出／他注意到」，而不是「他评论」——评论是 comment，带评价色彩。",
    confuse: [
      { w: "comment", diff: "comment 更偏「公开评价」，常带立场（comment on the decision）；remark 更轻，只是「说了一句」。" },
      { w: "state", diff: "state 是正式、完整地陈述（state one's position），不含「随口」；remark 往往是即兴的一句。" }
    ],
    quiz: [
      { q: "The minister remarked <code>______</code> the poor turnout at the rally.",
        opts: ["on", "at", "to", "for"], a: 0, kind: "搭配",
        why: "固定搭配 <b>remark on / upon sth</b>，表示「就某事发表看法」。at、to、for 都不能与 remark 构成这个意思；to 只有 remark to sb（对某人说）这一种用法，后面接人。" },
      { q: "remark 与 comment 的差别是：",
        opts: ["remark 更轻，只是「说了一句」；comment 偏公开评价，常带立场",
               "comment 只能作名词",
               "两者完全同义",
               "remark 只能用于否定句"], a: 0, kind: "辨析",
        why: "remark 的核心是「说」，comment 的核心是「评」。新闻里 comment on the issue 是「就议题表态」，remark 更像「他顺口提到」。B 错，comment 也作动词；C 错，语义与语域都不同；D 是编造的。" }
    ]
  },

  "remember": {
    core: "<strong>把过去的画面调回来</strong>——记得、想起。它不负责「存进去」，只负责「取得出」。",
    use: [
      "<b>remember doing</b>：记得做过（动作已发生）；<b>remember to do</b>：记得要去做（动作还没做）。这一对是最高频考点。",
      "接从句可以省略 that：<b>I remember he was there.</b>",
      "否定式 <b>I don't remember doing</b> 比 I forget doing 更自然——「不记得」是状态，「忘了」是事件。"
    ],
    colloc: [
      ["remember to do", "记得去做（未做）"],
      ["remember doing", "记得做过（已做）"],
      ["remember sb doing", "记得某人做过"],
      ["as far as I remember", "据我所记得"]
    ],
    collocNote: "与 <b>memorize</b> 分工明确：memorize 是「背进去」（过程），remember 是「取得出」（结果）。所以「我背了但记不住」= I memorized it but can't remember it. 两个词不能互换。",
    confuse: [
      { w: "memorize", diff: "memorize 是输入过程（背单词、背号码）；remember 是提取结果。背了不等于记得，记得也不一定背过。" },
      { w: "remind", diff: "方向相反：remember 是自己想起来，remind 是让别人想起来。remember 不带「被提醒的人」这个宾语。" }
    ],
    quiz: [
      { q: "I clearly remember <code>______</code> the door before I left.",
        opts: ["locking", "to lock", "lock", "locked"], a: 0, kind: "语法",
        why: "「记得做过某事」用 <b>remember doing</b>，动作已发生，用动名词。to lock 是「记得要去锁」，与 before I left（已离开）矛盾；lock 缺主语标记；locked 是过去分词，不能作 remember 的宾语。" },
      { q: "下面哪句是「提醒别人」，而不是「自己想起」？",
        opts: ["Please remind me to call her.", "I remember calling her.",
               "I remember to call her.", "As far as I remember, she called."], a: 0, kind: "辨析",
        why: "只有 remind 是「让别人想起来」，且结构为 remind sb to do。B 是「我记得给她打过电话」；C 是「我记得要去打」；D 是「据我记得」——三句主语都是「我」，都是自己想起来。" }
    ]
  },

  "remind": {
    core: "<strong>让某个人想起来</strong>——提醒。它必须有一个「被提醒的人」，所以后面不能直接跟事情。",
    use: [
      "<b>remind sb of sth</b>：使某人想起（因为相似而联想到），不是「提醒某人某事」。",
      "<b>remind sb to do sth</b>：提醒某人去做（还没做）。",
      "<b>remind sb that…</b>：提醒某人某事。不能说 remind sb sth。"
    ],
    colloc: [
      ["remind sb of sth", "使某人想起"],
      ["remind sb to do", "提醒某人去做"],
      ["remind sb that…", "提醒某人……"],
      ["a gentle reminder", "礼貌的提醒（邮件常用）"]
    ],
    collocNote: "remind sb of 是「联想」，remind sb to do 是「催办」，中文都叫「提醒」，英文分得很清。反例：This song reminds me of my school days 是「这首歌让我想起学生时代」，不是「提醒我去上学」。",
    confuse: [
      { w: "remember", diff: "remember 是自己想起来，不需要「被提醒的人」；remind 必须有宾语人，且方向是从别人到自己。" },
      { w: "warn", diff: "warn 是警告，带后果（warn sb of danger）；remind 只是让人记起，不含威胁。" }
    ],
    quiz: [
      { q: "This song reminds me <code>______</code> my hometown.",
        opts: ["of", "to", "about", "with"], a: 0, kind: "搭配",
        why: "「使某人想起」固定用 <b>remind sb of sth</b>。to 只用于 remind sb to do（提醒去做）；about 与 with 都不能与 remind 搭配出这个意思。这一题的关键是分清 of（联想）和 to（催办）。" },
      { q: "「请提醒我明天给她打电话」最准确的表达是：",
        opts: ["Please remind me to call her tomorrow.",
               "Please remind me of calling her tomorrow.",
               "Please remind me calling her tomorrow.",
               "Please remember me to call her tomorrow."], a: 0, kind: "语法",
        why: "「提醒某人去做」用 <b>remind sb to do</b>。of calling 变成「让我想起打过电话」，时态与语义都不对；calling 缺 to，remind 不能接 doing 作宾语补足；remember me to 是「代我向……问好」，完全另一个意思。" }
    ]
  },

  "remote": {
    core: "<strong>隔得远</strong>——空间上远，也可以指关系远、可能性小。同一个词，参照系不同。",
    use: [
      "<b>a remote village / remote area</b>：偏远地区——重点是不可达，不是荒凉。",
      "<b>a remote possibility / chance</b>：极小的可能——这里的「远」是离「会发生」很远。",
      "<b>remote control</b>（遥控）、<b>remote work</b>（远程办公）——现代用法的主流。"
    ],
    colloc: [
      ["remote area", "偏远地区"],
      ["remote control", "遥控器／遥控"],
      ["a remote possibility", "极小的可能"],
      ["remote from", "远离……"]
    ],
    collocNote: "remote 的「远」永远是相对的：remote area 相对城市而言；a remote possibility 相对「会发生」而言。所以它不能单独说「远」，必须有个隐含的对照点。",
    confuse: [
      { w: "distant", diff: "distant 是中性距离，也可形容人冷淡（a distant manner）；remote 更强调「难以到达、难以联系」。" },
      { w: "far", diff: "far 多作副词或表语（far away / how far）；remote 作定语修饰名词，不能说 a far village 表示「偏远村庄」。" }
    ],
    quiz: [
      { q: "The chances of finding survivors are <code>______</code>.",
        opts: ["remote", "far", "distant", "apart"], a: 0, kind: "搭配",
        why: "「可能性极小」的固定说法是 <b>a remote chance / possibility</b>。far 不能直接修饰 chance；distant 指空间或时间上的远，不用于概率；apart 表示「相隔」，需要具体距离。" },
      { q: "下面哪句里的 remote 表示「可能性小」？",
        opts: ["There is a remote chance of rain tomorrow.",
               "She lives in a remote village.",
               "He works by remote control.",
               "The station is remote from the town."], a: 0, kind: "语义",
        why: "只有 A 的 remote 修饰 chance，指概率低。B 是地理偏远，C 是遥控，D 是空间距离——同一个词四种参照系，靠搭配对象判断意思。" }
    ]
  },

  "remove": {
    core: "<strong>把东西从原位拿开</strong>——去掉、移走。重点是「离开原来的位置」，不是「消灭」。",
    use: [
      "<b>remove sth from sth</b>：从……移除，from 不能省。",
      "<b>remove one's hat / shoes</b>：脱下（比 take off 正式）。",
      "<b>be removed from office</b>：被免职——remove 也能用于「把人挪走」。"
    ],
    colloc: [
      ["remove sth from sth", "从……移除"],
      ["remove a barrier", "消除障碍"],
      ["remove doubts", "消除疑虑"],
      ["be removed from office", "被免职"]
    ],
    collocNote: "remove 与 delete 不同：remove 是「挪开」，东西还在（文件从列表移除，仍可恢复）；delete 是彻底删掉。软件界面里这两个词的分工就是照这个来的。",
    confuse: [
      { w: "delete", diff: "delete 是永久删除，不可恢复；remove 只是移出原位，对象往往还在。" },
      { w: "move", diff: "move 强调「搬到别处」（有目的地）；remove 强调「从这里拿掉」（不关心去哪）。" }
    ],
    quiz: [
      { q: "The stain can be removed <code>______</code> the fabric with vinegar.",
        opts: ["from", "off", "out", "away"], a: 0, kind: "搭配",
        why: "「从某物上去除」用 <b>remove sth from sth</b>，from 引出原来的位置。off 是副词（take off 才用它）；out、away 表示方向，不能引出「从哪儿」。" },
      { q: "remove 与 delete 的差别是：",
        opts: ["remove 是移出原位、东西还在；delete 是彻底删除",
               "delete 更口语",
               "两者完全同义",
               "remove 只能用于文件"], a: 0, kind: "辨析",
        why: "这是软件界面里两个词的固定分工，也是本义：remove 只改变位置，delete 消灭存在。B 错，delete 反而更技术化；C 错；D 错，remove 的典型对象是帽子、障碍、职务。" }
    ]
  },

  "repeat": {
    core: "<strong>再来一遍</strong>——重复。它只说「又一次」，不说「更好」，也不说「更强调」。",
    use: [
      "<b>repeat sth</b> 是及物动词，后面直接跟被重复的内容。",
      "不能再加 again：<b>repeat again</b> 是冗余，因为 repeat 本身已含「再一次」。",
      "<b>repeat oneself</b>：重复自己说过的话（含轻微贬义）。"
    ],
    colloc: [
      ["repeat oneself", "重复自己说过的话"],
      ["repeat after me", "跟我读"],
      ["repeat a mistake", "重犯错误"],
      ["history repeats itself", "历史重演"]
    ],
    collocNote: "repeat twice 可以（twice 说的是次数），repeat again 不行（again 与 repeat 重复）。日常口语里 Could you repeat again? 是最常见的口误，规范说法是 Could you repeat that?",
    confuse: [
      { w: "reiterate", diff: "reiterate 是「重申」，正式，带「再强调一次」的意图；repeat 只是动作重复，不含强调。" },
      { w: "copy", diff: "copy 的结果与原物相同（复制）；repeat 只是把动作再做一次，结果未必一样。" }
    ],
    quiz: [
      { q: "下面哪一句有冗余？",
        opts: ["Could you repeat again?", "Could you repeat that?",
               "Could you say that again?", "Could you repeat the question?"], a: 0, kind: "语用",
        why: "<b>repeat</b> 已含「再一次」，再加 again 就重复了。B、D 只用 repeat 加宾语，正确；C 用 say … again，因为 say 本身不含「再一次」，所以 again 必需。判断标准是动词有没有「重复」这层意思。" },
      { q: "repeat 与 reiterate 的差别是：",
        opts: ["reiterate 是正式的重申，带强调意图；repeat 只是动作重复",
               "repeat 更正式",
               "两者完全同义",
               "reiterate 只能用于否定句"], a: 0, kind: "辨析",
        why: "reiterate 多出现在公文与新闻里（The minister reiterated his support），强调「再说一遍以表明立场」；repeat 是中性动作。B 反了；C 错；D 是编造的。" }
    ]
  },

  "replace": {
    core: "<strong>以新替旧</strong>——把旧的取出来，把新的放进去。核心是替换，不是修理。",
    use: [
      "<b>replace A with B</b>：用 B 替换 A。注意 A 是被换掉的那个。",
      "<b>replace sb as…</b>：接替某人的职位（replace him as chairman）。",
      "<b>be replaced by</b>：被……取代——被动式里 by 后面是新的。"
    ],
    colloc: [
      ["replace A with B", "用 B 替换 A"],
      ["be replaced by", "被……取代"],
      ["replace sb as", "接替某人担任……"],
      ["replace the old system", "替换旧系统"]
    ],
    collocNote: "方向是最容易错的地方：<b>replace A with B</b> 里 A 是旧的、B 是新的。很多人把它读成「用 A 换 B」，正好反了。对照 substitute A for B（用 A 代替 B）——两个短语的主客位置相反。",
    confuse: [
      { w: "substitute", diff: "substitute A for B 是「用 A 代替 B」，A 是新的；replace A with B 是「把 A 换成 B」，A 是旧的。方向相反，考试常拿这一对设陷阱。" },
      { w: "repair", diff: "repair 是修好再用，没有新件进场；replace 一定有新旧交替。" }
    ],
    quiz: [
      { q: "We replaced the old printer <code>______</code> a laser one.",
        opts: ["with", "by", "for", "to"], a: 0, kind: "搭配",
        why: "主动式用 <b>replace A with B</b>，with 引出新件。by 只用于被动 be replaced by；for 是 substitute A for B 的介词，不能配 replace；to 与 replace 不搭。" },
      { q: "substitute A for B 与 replace A with B 的关系是：",
        opts: ["前者 A 是新的，后者 A 是旧的——方向相反",
               "两者完全同义",
               "前者 A 是旧的，后者 A 是新的",
               "substitute 只能用于人"], a: 0, kind: "辨析",
        why: "substitute A for B = 用 A 顶替 B（A 上场）；replace A with B = 把 A 换成 B（A 下场）。同一个 A，一个进来一个出去，方向正好相反。这是这对词最值钱的区分点。" }
    ]
  },

  "represent": {
    core: "<strong>替某个东西出场</strong>——代表、象征、描绘。三种「代表」共用一个词，中文要分开译。",
    use: [
      "<b>represent sb / sth</b>：代表某人、团体、国家（律师代表当事人、议员代表选区）。",
      "也可表示「占、相当于」：<b>This represents 30% of the total.</b>",
      "<b>be represented by</b>：由……代表——被动式里 by 后面是代表者。"
    ],
    colloc: [
      ["represent a country", "代表国家"],
      ["represent an idea", "象征一种理念"],
      ["be represented by", "由……代表"],
      ["represent a change", "标志着一种变化"]
    ],
    collocNote: "represent 的宾语可以是人（律师）、概念（鸽子代表和平）、数量（占 30%）——三种完全不同的「代表」。读文章时要靠宾语判断是哪种，不能一律译成「代表」。",
    confuse: [
      { w: "stand for", diff: "stand for 多指符号、缩写的「表示」（UN stands for the United Nations）；represent 可以是人代表人或数量占比，范围更宽。" },
      { w: "on behalf of", diff: "on behalf of 是介词短语，「代表某人」做事（I speak on behalf of the team），不能作谓语动词。" }
    ],
    quiz: [
      { q: "Women <code>______</code> only 12% of the workforce in this sector.",
        opts: ["represent", "stand for", "present", "replace"], a: 0, kind: "语义",
        why: "「占（比例）」用 <b>represent</b>。stand for 指符号或缩写的「表示」，不能接百分比；present 是「呈现、颁发」；replace 是替换。这一题考的是 represent 的第三种意思。" },
      { q: "represent 与 stand for 的差别是：",
        opts: ["stand for 多指符号或缩写的「表示」；represent 还可指人代表人或数量占比",
               "stand for 更正式",
               "两者完全同义",
               "represent 只能用于人"], a: 0, kind: "辨析",
        why: "stand for 的典型场景是字母缩写（WHO stands for…）或旗号象征；represent 的范围包括「议员代表选民」「占 30%」。B 反了；C 错；D 错，represent 也能接概念与数量。" }
    ]
  },
  "require": {
    core: "<strong>缺了就不成立</strong>——要求、需要。它说的是前提条件，不是请求，所以没有商量的余地。",
    use: [
      "<b>require sb to do sth</b>：要求某人做某事。不能说 require sb do。",
      "<b>sth requires doing</b>：某物需要被……（主动形式表被动）：The car requires servicing.",
      "<b>as required</b>（按要求）、<b>be required for</b>（是……所必需的）。"
    ],
    colloc: [
      ["require sb to do", "要求某人做"],
      ["be required to", "被要求（规定）"],
      ["require attention", "需要关注"],
      ["as required", "按要求"]
    ],
    collocNote: "require 与 request 的差别在强制力：request 是「请求」，对方可以拒绝；require 是「规定／必需」，不能拒绝。所以 Masks Required 是硬规定，Masks Requested 只是建议——标志牌上差一个词，性质完全不同。",
    confuse: [
      { w: "request", diff: "request 是礼貌请求，允许拒绝（request permission）；require 是必需或规定，没有选择余地。" },
      { w: "demand", diff: "demand 语气强硬，主语多是人（demand an explanation）；require 的主语常是规则、职位、情况。" }
    ],
    quiz: [
      { q: "All passengers are required <code>______</code> seat belts.",
        opts: ["to wear", "wearing", "wear", "worn"], a: 0, kind: "语法",
        why: "被动式 <b>be required to do</b>，用不定式。wearing 是主动进行，与被动结构冲突；wear 缺 to；worn 是过去分词，不能作宾语补足语。" },
      { q: "The car requires <code>______</code> every 10,000 kilometres.",
        opts: ["servicing", "to service", "service", "serviced"], a: 0, kind: "语法",
        why: "<b>require doing</b> 用主动形式表被动，意思等于 require to be done。同类动词还有 need、want（The floor needs cleaning）。to service 在 require 后不能用；service 与 serviced 都不符合这个结构。" }
    ]
  },

  "research": {
    core: "<strong>反复找并留下记录</strong>——研究。search 是找一次，research 是系统地找很多次。",
    use: [
      "作名词通常不可数：<b>do / conduct research on sth</b>。说「一项研究」要用 a study 或 a piece of research。",
      "<b>research into / on sth</b>：对……的研究，两个介词都可用。",
      "也可作动词且及物：<b>research the market</b>（调研市场）。"
    ],
    colloc: [
      ["conduct research", "开展研究"],
      ["research on / into", "关于……的研究"],
      ["a research project", "研究项目"],
      ["market research", "市场调研"]
    ],
    collocNote: "research 作名词不可数，所以「他做了一项研究」不能说 He carried out a research——这是中国学生写作里出现率最高的错误之一。改成 a study 或 a piece of research。",
    confuse: [
      { w: "study", diff: "study 可数，指具体一项研究（a study of 500 patients）；research 不可数，指研究活动整体。" },
      { w: "search", diff: "search 是「找」这个动作（search for the key）；research 是有方法、有记录的系统性探究。" }
    ],
    quiz: [
      { q: "下面哪一句正确？",
        opts: ["She is conducting research on memory loss.",
               "She is conducting a research on memory loss.",
               "She is conducting researches on memory loss.",
               "She is conducting the research on memory loss."], a: 0, kind: "语法",
        why: "<b>research</b> 作名词不可数，不能加 a，也不用 researches 表示「一项」。B、C 都把它当可数；D 的 the 会让读者以为指某项已知研究，但句中并无上下文。要强调「一项」就说 a study。" },
      { q: "research 与 search 的差别是：",
        opts: ["search 是找的动作；research 是有方法的系统探究",
               "research 更口语",
               "两者完全同义",
               "search 只能用于人"], a: 0, kind: "辨析",
        why: "search 的核心是「搜寻」（search for survivors），可以是几分钟的事；research 需要设计、取样、记录，是长期活动。B 反了，research 更学术；C 错；D 是编造的。" }
    ]
  },

  "reserve": {
    core: "<strong>事先把它留出来</strong>——预订、保留。核心是「先占住」，不让别人用。",
    use: [
      "<b>reserve a table / a room / seats</b>：预订餐桌、房间、座位。",
      "<b>reserve sth for sb</b>：为某人留出某物，for 引出受益人。",
      "<b>nature reserve</b>（自然保护区）、<b>without reserve</b>（毫无保留地）。"
    ],
    colloc: [
      ["reserve a table", "订一张桌"],
      ["reserve the right to", "保留……的权利"],
      ["nature reserve", "自然保护区"],
      ["in reserve", "留作备用"]
    ],
    collocNote: "reserve 与 keep 分工不同：reserve 是「替你留着，别人不能用」；keep 是「我拿着」。所以「我给你留了座位」说 I reserved a seat for you，说 I kept a seat for you 会显得像「我替你保管着」。",
    confuse: [
      { w: "book", diff: "book 是日常口语的「订」（book a flight / a hotel），偏交易；reserve 更正式，也用于「保留权利」这类抽象义。" },
      { w: "keep", diff: "keep 是持有、不放手；reserve 是为某个对象预先留出，暗含「别人不能用」。" }
    ],
    quiz: [
      { q: "I'd like to reserve a table <code>______</code> two at seven o'clock.",
        opts: ["for", "to", "with", "of"], a: 0, kind: "搭配",
        why: "「为几个人预留」用 <b>reserve sth for sb</b>，for 引出受益人。to 与 reserve 不构成这个意思；with 表示伴随；of 表所属，都不对。" },
      { q: "reserve 与 keep 的差别是：",
        opts: ["reserve 是为某人预先留出、别人不能用；keep 是自己持有",
               "keep 更正式",
               "两者完全同义",
               "reserve 只能用于餐厅"], a: 0, kind: "辨析",
        why: "reserve 的动作发生在使用之前（先占位），keep 的动作是持有不放。B 反了；C 错；D 错，reserve 还用于房间、座位、权利、自然保护区。" }
    ]
  },

  "resist": {
    core: "<strong>顶住不退</strong>——抵抗、抵制，也可以是「忍住」。三种用法共有一个内核：不让外力推动你。",
    use: [
      "<b>resist sth / doing sth</b>：resist 后接名词或动名词，不接不定式（can't resist laughing）。",
      "<b>resist the temptation</b>：抵挡诱惑——考试高频。",
      "形容词形式 <b>be resistant to</b>：对……有抵抗力（be resistant to antibiotics）。"
    ],
    colloc: [
      ["resist the temptation", "抵挡诱惑"],
      ["resist change", "抵制变革"],
      ["can't resist doing", "忍不住做"],
      ["be resistant to", "对……有抵抗力"]
    ],
    collocNote: "resist 后面只能跟名词或动名词：resist laughing，不能 resist to laugh。结构相同的还有 can't help doing、avoid doing——这一族动词是语法题的高发区。",
    confuse: [
      { w: "oppose", diff: "oppose 多是立场上的「反对」（oppose the plan），可以只是表态；resist 是实际顶住，含行动。" },
      { w: "withstand", diff: "withstand 是承受住外力而不损坏（withstand heat / pressure），对象多为物理条件；resist 的对象可以是诱惑、变革、感染。" }
    ],
    quiz: [
      { q: "She couldn't resist <code>______</code> at his joke.",
        opts: ["laughing", "to laugh", "laugh", "laughed"], a: 0, kind: "语法",
        why: "<b>resist</b> 后接动名词，resist doing = 忍住不做。to laugh 是不定式，resist 不接；laugh 缺形式标记；laughed 是过去式，不能作宾语。" },
      { q: "resist 与 withstand 的差别是：",
        opts: ["withstand 多指承受住物理外力；resist 的对象可以是诱惑、变革、疾病",
               "withstand 更口语",
               "两者完全同义",
               "resist 只能用于人"], a: 0, kind: "辨析",
        why: "withstand 的典型宾语是 heat、pressure、attack，强调「不损坏」；resist 的范围宽得多：resist temptation / change / infection。B 反了，withstand 更技术；C 错；D 错，细菌也能 resist antibiotics。" }
    ]
  },

  "resource": {
    core: "<strong>可以调用的东西</strong>——资源。书在架上、能力在人身上、水在地下，都叫 resource。",
    use: [
      "常用复数指具体资源：<b>natural resources</b>（自然资源）、<b>human resources</b>（人力资源）。",
      "<b>a resource for</b>：……的来源或依靠（a resource for teachers）。",
      "抽象义「足智多谋」：<b>a man of great resource</b>——考研阅读里偶见。"
    ],
    colloc: [
      ["natural resources", "自然资源"],
      ["human resources", "人力资源"],
      ["resource allocation", "资源分配"],
      ["a valuable resource", "宝贵的资源"]
    ],
    collocNote: "resource 的可数性看意思：指具体资源（矿产、水、资金）时可数，多用复数；指「资源」这个总体概念时不可数（lack of resource）。看到 resources 一般就是「多种具体资源」。",
    confuse: [
      { w: "source", diff: "source 是「来源、出处」（the source of the river / a source of income）；resource 是「可被利用的东西」。一个指向起点，一个指向可用物。" },
      { w: "resort", diff: "resort 是「度假地」或「手段」（a last resort）；拼写相近但语义无关。" }
    ],
    quiz: [
      { q: "Clean water is a precious <code>______</code> in dry regions.",
        opts: ["resource", "source", "resort", "reason"], a: 0, kind: "辨析",
        why: "「可被利用的宝贵东西」是 <b>resource</b>。source 指来源（the source of the water），这里水本身不是来源；resort 是度假地或手段；reason 是原因。四个词拼写近似，靠语义分辨。" },
      { q: "resource 与 source 的差别是：",
        opts: ["source 指出处或起点；resource 指可被利用的东西",
               "resource 更抽象",
               "两者完全同义",
               "source 只能用于水"], a: 0, kind: "辨析",
        why: "source 回答「从哪来」（the source of the Nile），resource 回答「能拿来用什么」（mineral resources）。B 错，两者抽象程度相当；C 错；D 错，source 也用于信息、收入。" }
    ]
  },

  "respond": {
    core: "<strong>对着刺激给出反应</strong>——回应。它比 answer 宽：不必是回答问题，可以是任何回应。",
    use: [
      "不及物，必须带 to：<b>respond to sth</b>，to 不能省。",
      "<b>respond by doing</b>：以……方式回应。",
      "医疗语境：<b>respond to treatment</b>：对治疗有反应（有好转）。"
    ],
    colloc: [
      ["respond to", "对……作出回应"],
      ["respond by doing", "以……方式回应"],
      ["respond to treatment", "对治疗有反应"],
      ["respond positively", "积极回应"]
    ],
    collocNote: "respond 是不及物动词，必须带 to：respond to the question。answer 是及物，直接跟宾语：answer the question。中文「回应问题」不带介词，所以这一处最容易被写成 respond the question。",
    confuse: [
      { w: "answer", diff: "answer 及物，专指「回答问题、接电话」；respond 不及物，范围更宽（回应投诉、对药物有反应）。" },
      { w: "react", diff: "react 偏本能或情绪反应（react angrily），也用于化学反应；respond 更中性，常含「有意识地回应」。" }
    ],
    quiz: [
      { q: "The company has not yet responded <code>______</code> our complaint.",
        opts: ["to", "for", "with", "at"], a: 0, kind: "搭配",
        why: "<b>respond to sth</b> 是固定搭配，to 引出回应的对象。for 表原因、with 表手段、at 表目标，都不能与 respond 组成「回应」。" },
      { q: "respond 与 answer 的语法差别是：",
        opts: ["respond 不及物，要加 to；answer 及物，直接跟宾语",
               "answer 必须加 to",
               "两者用法完全相同",
               "respond 只能用于书面"], a: 0, kind: "语法",
        why: "respond to the email / answer the email，一个带介词一个不带。B 反了；C 错，这正是改错题常考处；D 错，口头也能 respond。" }
    ]
  },

  "response": {
    core: "<strong>一次具体的回应</strong>——答复、反应。它是 respond 的名词，可数，指「某一次」的回应。",
    use: [
      "<b>in response to</b>：作为对……的回应——最常用的短语，写作里很好用。",
      "<b>make no response</b>：没有回应（response 前不加冠词时表「任何回应」）。",
      "<b>response rate</b>：回复率——问卷、邮件场景的固定说法。"
    ],
    colloc: [
      ["in response to", "作为对……的回应"],
      ["make no response", "不作回应"],
      ["response rate", "回复率"],
      ["a positive response", "积极的回应"]
    ],
    collocNote: "词性必须分清：「他的回应」是 his response，不能写 his respond。中文「回应」不分词性，英文里 respond 是动词、response 是名词，混用是写作扣分点。",
    confuse: [
      { w: "reply", diff: "reply 偏「回话」，多为口头或书面答复（a reply to my letter）；response 范围更宽，可以是行动、情绪或生理反应。" },
      { w: "reaction", diff: "reaction 偏本能或化学层面的反应（allergic reaction）；response 更常指有意识的回应。" }
    ],
    quiz: [
      { q: "<code>______</code> response to the survey, over 2,000 readers wrote in.",
        opts: ["In", "On", "At", "For"], a: 0, kind: "搭配",
        why: "固定短语 <b>in response to</b>，表示「作为对……的回应」。on、at、for 都不能构成这个搭配；这一句是范文里的常用开头，值得整块记住。" },
      { q: "下面哪一句有词性错误？",
        opts: ["His respond to the question was vague.",
               "His response to the question was vague.",
               "He responded to the question vaguely.",
               "The response rate was low."], a: 0, kind: "语法",
        why: "respond 是动词，不能受 his 修饰、也不能作主语——应改为 response。B 用了名词，C 用了动词，D 用了名词修饰名词，三句都对。中文「回应」不分词性，是这类错误的根源。" }
    ]
  },

  "responsible": {
    core: "<strong>责任落在这人身上</strong>——负责的。既可指「该负责」，也可指「是造成……的原因」。",
    use: [
      "<b>be responsible for sth</b>：对……负责；也指「是……的原因」（Smoking is responsible for many deaths）。",
      "<b>be responsible to sb</b>：向某人（上级）负责——for 对事，to 对人。",
      "<b>hold sb responsible for</b>：要某人为……负责。"
    ],
    colloc: [
      ["be responsible for", "对……负责／是……的原因"],
      ["hold sb responsible", "要某人负责"],
      ["responsible to sb", "向某人负责"],
      ["a responsible position", "责任重大的职位"]
    ],
    collocNote: "for 与 to 分工清楚：be responsible for the budget（对预算负责），be responsible to the board（向董事会负责）。写成 responsible to the budget 就错了——这类介词错误在写作里很显眼。",
    confuse: [
      { w: "accountable", diff: "accountable 强调「要作出交代」（be accountable to the public），偏问责制度；responsible 更宽，还包含「是成因」。" },
      { w: "liable", diff: "liable 是法律上的赔偿责任（be liable for damages），范围窄且带法律色彩。" }
    ],
    quiz: [
      { q: "Who is responsible <code>______</code> the delay?",
        opts: ["for", "to", "of", "with"], a: 0, kind: "搭配",
        why: "对「事情」负责用 <b>responsible for</b>。to 用于对「人／机构」负责（responsible to the board）；of 与 with 都不能与 responsible 搭配。" },
      { q: "responsible for 与 responsible to 的分工是：",
        opts: ["for 接负责的事，to 接负责的对象（上级）",
               "for 接人，to 接事",
               "两者可以互换",
               "to 只能用于否定句"], a: 0, kind: "辨析",
        why: "be responsible for the budget（对预算负责）／be responsible to the board（向董事会负责），一个管「管什么」，一个管「向谁交代」。B 正好反了；C 错，混用会改变句意；D 是编造的。" }
    ]
  },
  "rest": {
    core: "<strong>停下来歇</strong>——也可以指「剩下的部分」。两个意思毫不相干，靠搭配分辨。",
    use: [
      "作动词不及物：<b>rest for a while</b>；<b>rest on sth</b> 指「靠在、落在」某物上。",
      "<b>the rest of</b> + 名词：剩下的……。谓语单复数看 of 后面的名词，不看 rest。",
      "<b>rest assured</b>（放心）、<b>rest with sb</b>（取决于某人、由某人负责）——两个高频固定表达。"
    ],
    colloc: [
      ["take a rest", "休息一下"],
      ["the rest of", "其余的"],
      ["rest on", "靠在……上／取决于"],
      ["rest assured", "请放心"]
    ],
    collocNote: "rest 的两个意思必须靠搭配分开：have a rest 是「歇一会儿」，the rest of 是「其余」。而 rest on 还分两种——书 rest on the table 是「放在」，决定 rest on him 是「取决于」。",
    confuse: [
      { w: "relax", diff: "relax 是「放松身心」，可以是躺着听音乐，不必停下手中的事；rest 是「停止活动、恢复体力」。" },
      { w: "remain", diff: "remain 是「仍然留在某处／某种状态」；表示「剩下的部分」的名词是 the rest，不是 remain。" }
    ],
    quiz: [
      { q: "The rest of the students <code>______</code> still waiting outside.",
        opts: ["are", "is", "was", "has been"], a: 0, kind: "语法",
        why: "<b>the rest of</b> 作主语时，谓语跟 of 后面的名词一致：students 是复数，所以用 are。若说 the rest of the water，就用 is。这是主谓一致的经典考法。" },
      { q: "rest 与 relax 的差别是：",
        opts: ["rest 是停止活动恢复体力；relax 是放松身心，不必停下",
               "relax 更正式",
               "两者完全同义",
               "rest 只能用于人躺下"], a: 0, kind: "辨析",
        why: "rest 的核心是「停下来」，所以 rest your eyes 是让眼睛歇一歇；relax 的核心是「不紧张」，坐着聊天也可以是 relaxing。B 反了；C 错；D 错，物也能 rest（The book rests on the shelf）。" }
    ]
  },

  "restore": {
    core: "<strong>回到原来的样子</strong>——修复、恢复。核心是「复原」，不是「换新」，也不是「修好能用」。",
    use: [
      "<b>restore sth to sth</b>：把……恢复到（restore the building to its former glory）。",
      "抽象宾语很常见：<b>restore order / confidence / calm</b>（恢复秩序、信心、平静）。",
      "计算机语境：<b>restore a file / a backup</b>（还原文件、恢复备份）。"
    ],
    colloc: [
      ["restore order", "恢复秩序"],
      ["restore confidence", "恢复信心"],
      ["restore sth to", "把……恢复到"],
      ["restore a backup", "恢复备份"]
    ],
    collocNote: "restore 与 repair 不同：repair 是「修到能用」（修水管、修车），restore 是「修回原样」（修复古画、修复教堂）。前者关心功能，后者关心原貌。",
    confuse: [
      { w: "repair", diff: "repair 关注功能恢复，东西修好能用即可；restore 关注原貌恢复，常用于文物、建筑、秩序。" },
      { w: "recover", diff: "recover 多不及物，指「自己恢复」（He recovered quickly）；restore 是及物，指「使某物恢复」。" }
    ],
    quiz: [
      { q: "The old painting was restored <code>______</code> its original condition.",
        opts: ["to", "in", "into", "for"], a: 0, kind: "搭配",
        why: "固定结构 <b>restore sth to sth</b>，to 引出恢复到的状态。in 只表示「处于某状态」，不能表示「恢复到」这个变化方向；into 用于 turn into 这类转变；for 表目的。" },
      { q: "restore 与 recover 的差别是：",
        opts: ["restore 是及物，使某物恢复；recover 多不及物，自己恢复",
               "recover 更正式",
               "两者完全同义",
               "restore 只能用于建筑"], a: 0, kind: "辨析",
        why: "He recovered from the illness（自己好起来）与 The doctor restored his sight（使视力恢复），一个自动一个使动。B 反了；C 错；D 错，restore 还用于秩序、信心、数据。" }
    ]
  },

  "restrict": {
    core: "<strong>划一条边界</strong>——限制。它说的是「范围收窄」，不是「一律禁止」。",
    use: [
      "<b>restrict sth to sth</b>：把……限制在某个范围（restrict access to staff）。",
      "<b>restrict oneself to</b>：自我约束，只做……（I'll restrict myself to three points）。",
      "常用被动 <b>be restricted to</b>：仅限于——阅读里出现频率最高。"
    ],
    colloc: [
      ["restrict access", "限制进入"],
      ["restrict sth to", "把……限制在"],
      ["be restricted to", "仅限于"],
      ["restrict freedom", "限制自由"]
    ],
    collocNote: "restrict 与 forbid 力度不同：restricted area 是「限制区」（有许可就能进），forbidden area 是「禁区」（谁都不能进）。阅读题里把 restricted 读成「禁止」，会误判政策的松紧。",
    confuse: [
      { w: "limit", diff: "limit 多指数量或程度的上限（limit the number to 50）；restrict 强调范围与条件（restrict access to staff）。" },
      { w: "forbid", diff: "forbid 是完全不许（forbid smoking）；restrict 是缩小范围但仍允许。" }
    ],
    quiz: [
      { q: "The laboratory is restricted <code>______</code> senior students.",
        opts: ["to", "for", "with", "on"], a: 0, kind: "搭配",
        why: "被限制在某个范围用 <b>be restricted to</b>，to 引出被允许的那部分对象。for 表目的、with 表伴随、on 表关涉，都不能构成「仅限于」这个意思。" },
      { q: "restrict 与 forbid 的差别是：",
        opts: ["restrict 缩小范围但仍允许；forbid 是完全不许",
               "forbid 更温和",
               "两者完全同义",
               "restrict 只能用于法律"], a: 0, kind: "辨析",
        why: "restricted 是「有条件的开放」，forbidden 是「彻底关闭」。B 反了；C 错，力度差一个量级；D 错，restrict 用于权限、饮食、自由等各种范围。" }
    ]
  },

  "result": {
    core: "<strong>事情落下来的那个点</strong>——结果。它可数，一次一个；as a result 是「因此」。",
    use: [
      "<b>result in</b>：导致（主语是原因）；<b>result from</b>：由……造成（主语是结果）。方向最容易错。",
      "<b>as a result</b>（因此）、<b>as a result of</b>（由于）——写作连接词，位置不同。",
      "具体结果常用复数：<b>the results of the survey</b>（调查结果）。"
    ],
    colloc: [
      ["result in", "导致"],
      ["result from", "由……造成"],
      ["as a result", "因此"],
      ["the results of", "……的结果"]
    ],
    collocNote: "result in 与 result from 是反的：The accident resulted in three deaths（事故导致三人死亡）；Three deaths resulted from the accident（三人死亡由事故造成）。同一件事，主语一换，介词就得换——这是因果题最爱设的陷阱。",
    confuse: [
      { w: "consequence", diff: "consequence 多带负面色彩，指「后果」；result 中性，好坏都可用。" },
      { w: "outcome", diff: "outcome 指最终的结局（the outcome of the election），偏一次性、已定型；result 可以是任何阶段的结果。" }
    ],
    quiz: [
      { q: "The delay resulted <code>______</code> a loss of two million dollars.",
        opts: ["in", "from", "of", "to"], a: 0, kind: "搭配",
        why: "主语 the delay 是原因，后面是结果，用 <b>result in</b>（导致）。若主语是 loss，才用 result from（由……造成）。of 与 to 都不能与 result 组成这个意思。" },
      { q: "「三人死亡由这场事故造成」应说：",
        opts: ["Three deaths resulted from the accident.",
               "Three deaths resulted in the accident.",
               "The accident resulted from three deaths.",
               "Three deaths were resulted from the accident."], a: 0, kind: "语法",
        why: "主语是结果（deaths），原因在后面，用 <b>result from</b>。B 把方向弄反了；C 也反了，变成「事故由死亡造成」；D 错在 result 是不及物动词，没有被动语态。" }
    ]
  },

  "retain": {
    core: "<strong>让东西留在手里不流失</strong>——保留、留住、记住。比 keep 更正式，也更强调「不失去」。",
    use: [
      "<b>retain control / heat / water</b>：保留控制权、保温、保水——宾语多为抽象物或物理属性。",
      "<b>retain information</b>：记住信息（强调「保持住」而非「想起来」）。",
      "法律与商务义：<b>retain a lawyer</b>（聘请律师）、<b>retain staff</b>（留住员工）。"
    ],
    colloc: [
      ["retain control", "保留控制权"],
      ["retain heat", "保温"],
      ["retain information", "记住信息"],
      ["retain staff", "留住员工"]
    ],
    collocNote: "retain 与 keep 的分量不同：retain employees 含「防止他们流失」的意味，是企业年报里的标准说法；keep 只是「保持拥有」。所以谈人才、客户、市场份额时用 retain。",
    confuse: [
      { w: "keep", diff: "keep 是一般意义的保持，中性；retain 更正式，暗含「本来可能失去，但守住了」。" },
      { w: "maintain", diff: "maintain 强调持续投入以维持水平（maintain quality）；retain 强调不丢失（retain talent）。" }
    ],
    quiz: [
      { q: "The company is struggling to retain <code>______</code> experienced staff.",
        opts: ["its", "their", "them", "they"], a: 0, kind: "语法",
        why: "主语 the company 是单数集合名词，指代它自己的员工用 <b>its</b>。their 会与单数主语不一致；them 是宾格，不能修饰名词；they 是主格，同样不能作定语。" },
      { q: "retain 与 maintain 的差别是：",
        opts: ["retain 强调不丢失；maintain 强调持续投入以维持水平",
               "maintain 更口语",
               "两者完全同义",
               "retain 只能用于物"], a: 0, kind: "辨析",
        why: "retain talent 是「把人才留住」，maintain quality 是「把质量维持在某个水平」。一个防流失，一个保水准。B 反了，maintain 更技术；C 错；D 错，retain 也用于权利、记忆。" }
    ]
  },

  "reveal": {
    core: "<strong>把挡着的东西揭开</strong>——揭示、透露。它一定有个前提：原先看不见。",
    use: [
      "<b>reveal that…</b>：揭示出——研究报告的标准句式（The survey revealed that…）。",
      "<b>reveal sth to sb</b>：向某人透露某事。",
      "也可指物理上的「露出」：The dress revealed her shoulders."
    ],
    colloc: [
      ["reveal that", "揭示出……"],
      ["reveal the truth", "揭露真相"],
      ["reveal a secret", "泄露秘密"],
      ["reveal sth to sb", "向某人透露"]
    ],
    collocNote: "reveal 与 show 的差别就在那个前提：reveal 一定是「原本藏着的东西被揭开」，所以研究揭示规律、调查揭露真相都用它；show 只是中性展示，没有「隐藏」的含义。",
    confuse: [
      { w: "show", diff: "show 是中性展示（show the way），不含「原先隐藏」；reveal 一定暗示此前的遮蔽。" },
      { w: "disclose", diff: "disclose 更正式，多用于信息披露、财务公开（disclose the figures）；reveal 范围更宽，可用于物理与抽象。" }
    ],
    quiz: [
      { q: "The survey revealed <code>______</code> most students sleep less than seven hours.",
        opts: ["that", "what", "which", "whether"], a: 0, kind: "语法",
        why: "后面是一个完整的陈述句（主谓齐全），用 <b>reveal that</b> 引导宾语从句。what 要在从句里充当成分；which 需要有选择范围；whether 表「是否」，与句意不符。" },
      { q: "reveal 与 show 的差别是：",
        opts: ["reveal 暗示原先被遮住；show 是中性展示",
               "show 更正式",
               "两者完全同义",
               "reveal 只能用于秘密"], a: 0, kind: "辨析",
        why: "reveal 的语义里带着「揭开」这个动作，所以 the survey revealed 才成立；show me the way 只是指路，没有任何隐藏前提。B 反了；C 错；D 错，reveal 也用于露出肩膀这类物理场景。" }
    ]
  },

  "reverse": {
    core: "<strong>把方向掉过来</strong>——倒转、相反。倒车只是其中一种，核心是「反过来」。",
    use: [
      "<b>in reverse</b>：相反地、倒着（Do the steps in reverse）。",
      "<b>reverse a decision / a trend</b>：推翻决定、扭转趋势——抽象宾语很常见。",
      "作形容词：<b>the reverse side</b>（反面）；作名词：<b>the reverse is true</b>（反过来也成立）。"
    ],
    colloc: [
      ["in reverse", "相反地／倒着"],
      ["reverse the trend", "扭转趋势"],
      ["reverse a decision", "推翻决定"],
      ["the reverse is true", "反之亦然"]
    ],
    collocNote: "reverse 与 opposite 不同：reverse 是动态的「掉转方向」（reverse the car / reverse a policy），opposite 是静态的「相对位置或性质」（the opposite side）。所以「反之亦然」说 the reverse is true。",
    confuse: [
      { w: "opposite", diff: "opposite 是静态的相对（the opposite direction）；reverse 含「把它反过来」的动作或结果。" },
      { w: "invert", diff: "invert 多指物理或数学上的上下颠倒（invert the image）；reverse 可用于方向、顺序、决定。" }
    ],
    quiz: [
      { q: "The government has reversed its decision <code>______</code> the tax rise.",
        opts: ["on", "of", "for", "to"], a: 0, kind: "搭配",
        why: "「推翻关于某事的决定」用 <b>reverse a decision on sth</b>，on 引出决定所针对的事项。of 表所属、for 表目的、to 表方向，都不能这样搭配。" },
      { q: "reverse 与 opposite 的差别是：",
        opts: ["reverse 含「掉转」的动作；opposite 是静态的相对",
               "opposite 只能作名词",
               "两者完全同义",
               "reverse 只能用于车辆"], a: 0, kind: "辨析",
        why: "reverse 有「把方向拧过来」的动感，所以能说 reverse the trend；opposite 只是位置或性质相对。B 错，opposite 也作形容词；C 错；D 错，reverse 还用于决定、趋势、顺序。" }
    ]
  },

  "review": {
    core: "<strong>再看一遍</strong>——复习、审查、评论。三个中文意思，其实是同一个动作。",
    use: [
      "及物：<b>review the notes</b>（复习笔记）、<b>review the case</b>（复审案件）。",
      "<b>under review</b>：正在审查中——政策、提案的常见状态。",
      "名词：<b>a book review</b>（书评）、<b>a review of the year</b>（年度回顾）。"
    ],
    colloc: [
      ["review the evidence", "审查证据"],
      ["under review", "正在审查中"],
      ["a book review", "书评"],
      ["peer review", "同行评议"]
    ],
    collocNote: "「复习」这个词英式用 revise、美式用 review：revise for an exam（英）／review for an exam（美）。考研阅读两种都会出现，别把 revise 只当成「修订」。",
    confuse: [
      { w: "revise", diff: "revise 在英式英语里是「复习」，也指「修订」（revise the draft）；美式里「复习」多用 review。" },
      { w: "comment", diff: "comment 是发表意见（comment on），不必通读；review 是先通看再给判断。" }
    ],
    quiz: [
      { q: "The policy is currently <code>______</code> review.",
        opts: ["under", "in", "on", "at"], a: 0, kind: "搭配",
        why: "固定表达 <b>under review</b>（正在审查中），与 under discussion、under construction 同属「under + 名词」表进行中的结构。in review 不表示这个意思。" },
      { q: "review 与 revise 在「复习」上的关系是：",
        opts: ["英式多用 revise，美式多用 review",
               "revise 只能表示修订",
               "两者在英美都不表示复习",
               "review 只能表示评论"], a: 0, kind: "辨析",
        why: "revise for an exam 是英式说法，review for an exam 是美式说法，两者都指复习。B 错，revise 在英式里就是复习；C 错；D 错，review 还有审查、复审义。" }
    ]
  },
  "revolution": {
    core: "<strong>转一整圈</strong>——「革命」是引申义。天文里 revolution 就是公转一圈，机械里就是转一圈。",
    use: [
      "<b>the Industrial Revolution</b>：工业革命——历史事件，习惯大写。",
      "<b>a revolution in sth</b>：在……方面的革命性变化（a revolution in medicine）。",
      "物理义仍在使用：<b>one revolution per minute</b>（每分钟一转）。"
    ],
    colloc: [
      ["the Industrial Revolution", "工业革命"],
      ["a revolution in", "在……方面的变革"],
      ["bring about a revolution", "带来一场变革"],
      ["per revolution", "每转一圈"]
    ],
    collocNote: "revolution 的「转」义没死：the revolution of the earth around the sun 是地球公转。所以看到这个词别条件反射译成「革命」，要看主语是机器、星球还是社会。",
    confuse: [
      { w: "reform", diff: "reform 是体制内的改良，不推翻原有框架（economic reform）；revolution 是根本性的推翻与重建。" },
      { w: "rotation", diff: "rotation 是纯物理的「旋转」动作（the rotation of the wheel）；revolution 既有「转一圈」也有「变革」，看语境。" }
    ],
    quiz: [
      { q: "The Internet brought <code>______</code> a revolution in communication.",
        opts: ["about", "in", "up", "out"], a: 0, kind: "搭配",
        why: "<b>bring about</b> 意为「引起、带来」，是固定短语动词。bring in 是「引入、收入」，bring up 是「抚养、提出」，bring out 是「推出、使显现」——四个短语方向完全不同，靠宾语判断。" },
      { q: "revolution 与 reform 的差别是：",
        opts: ["revolution 是根本性推翻重建；reform 是体制内改良",
               "reform 更激烈",
               "两者完全同义",
               "revolution 只能指政治"], a: 0, kind: "辨析",
        why: "reform 承认原有框架、只做调整（tax reform）；revolution 要换掉框架本身。而且 revolution 还能指技术、观念上的剧变（the computer revolution），不止政治。B 反了；C 错；D 错。" }
    ]
  },

  "reward": {
    core: "<strong>因做到了某事而得到回报</strong>——奖励。它是「回报」这个动作或结果，不是「奖品」本身。",
    use: [
      "<b>reward sb for sth</b>：因某事奖励某人，for 引出原因。",
      "<b>as a reward for</b>：作为对……的回报——写作里很好用。",
      "<b>be rewarded with</b>：得到……作为回报（She was rewarded with a smile）。"
    ],
    colloc: [
      ["reward sb for", "因……奖励某人"],
      ["as a reward", "作为回报"],
      ["be rewarded with", "得到……的回报"],
      ["financial reward", "经济回报"]
    ],
    collocNote: "reward 与 prize 分工清楚：prize 是竞赛评出来的奖品（the Nobel Prize），reward 是因付出或提供帮助而得到的回报（a reward for finding the dog）。一个靠竞争，一个靠贡献。",
    confuse: [
      { w: "prize", diff: "prize 是竞赛、评奖的结果；reward 是对某种行为或付出的回报，不必有比赛。" },
      { w: "award", diff: "award 多指正式评选授予的奖项（an award for best actor）；reward 更强调「应得」，也可是钱。" }
    ],
    quiz: [
      { q: "She was rewarded <code>______</code> her honesty with a promotion.",
        opts: ["for", "with", "by", "to"], a: 0, kind: "搭配",
        why: "「因某事而奖励」用 <b>reward sb for sth</b>，for 引出原因。with 是「以……作为回报」（be rewarded with a promotion），这一句里 with 已经被后面的 with a promotion 占用，所以前面必须是 for。" },
      { q: "reward 与 prize 的差别是：",
        opts: ["prize 是竞赛评出的奖品；reward 是对付出或帮助的回报",
               "reward 更正式",
               "两者完全同义",
               "prize 只能用于金钱"], a: 0, kind: "辨析",
        why: "诺贝尔奖是 prize，寻回走失宠物的酬金是 reward——一个由评委会给，一个由受益人给。B 错，两者正式程度相当；C 错；D 错，prize 也可是实物、荣誉。" }
    ]
  },

  "rich": {
    core: "<strong>拥有得多</strong>——富有。引申为丰富、浓郁、油腻，共同点是「含量高」。",
    use: [
      "<b>be rich in</b>：富含（rich in vitamins）——介词固定为 in。",
      "<b>the rich</b>：富人，作复数名词用（The rich are getting richer）。",
      "<b>a rich source of</b>：……的丰富来源。"
    ],
    colloc: [
      ["be rich in", "富含"],
      ["the rich", "富人（群体）"],
      ["a rich source of", "……的丰富来源"],
      ["rich soil", "肥沃的土壤"]
    ],
    collocNote: "rich in 是固定搭配，不能写 rich of 或 rich with。「富含维生素 C」= rich in vitamin C，这是写作里最常被改错的一处介词。",
    confuse: [
      { w: "wealthy", diff: "wealthy 专指「有钱」，对象多是人或家庭；rich 的适用范围宽得多，可指土壤肥沃、食物油腻、色彩浓艳。" },
      { w: "abundant", diff: "abundant 只讲数量多（abundant evidence），不能形容人有钱。" }
    ],
    quiz: [
      { q: "Oranges are rich <code>______</code> vitamin C.",
        opts: ["in", "of", "with", "on"], a: 0, kind: "搭配",
        why: "「富含」的固定搭配是 <b>be rich in</b>。of 会让人联想到 be full of（充满），但 rich 不用 of；with 与 on 都不能与 rich 组成这个意思。" },
      { q: "rich 与 wealthy 的差别是：",
        opts: ["rich 适用范围宽，可指土壤、食物、色彩；wealthy 专指有钱",
               "wealthy 更口语",
               "两者完全同义",
               "rich 只能形容人"], a: 0, kind: "辨析",
        why: "rich soil（肥沃）、rich cake（油腻）、rich colors（浓艳）都不能换成 wealthy。wealthy 只覆盖「财富」这一条线。B 反了，wealthy 更书面；C 错；D 错。" }
    ]
  },

  "rid": {
    core: "<strong>摆脱</strong>——清掉不想要的东西。它几乎不单独作谓语，总要带 get 或 be。",
    use: [
      "<b>get rid of</b>：摆脱、处理掉——最常用，口语书面都行。",
      "<b>be rid of</b>：已经摆脱（I'm glad to be rid of it）。",
      "<b>rid A of B</b>：使 A 摆脱 B（rid the house of rats）。"
    ],
    colloc: [
      ["get rid of", "摆脱／处理掉"],
      ["be rid of", "已摆脱"],
      ["rid A of B", "使 A 摆脱 B"],
      ["rid oneself of", "使自己摆脱"]
    ],
    collocNote: "rid 的过去式和过去分词都是 rid（不是 ridded），与 put、cost、quit 同类。而且它极少单独作谓语——「我把它扔了」说 I got rid of it，不说 I rid it。",
    confuse: [
      { w: "remove", diff: "remove 是把东西从原位移开，中性，不必是「不想要的」；rid 一定带「想摆脱」的态度。" },
      { w: "eliminate", diff: "eliminate 是彻底消除，正式，多用于问题、对手、隐患；rid 更日常，常与 get 连用。" }
    ],
    quiz: [
      { q: "It took years to get rid <code>______</code> the smell.",
        opts: ["of", "off", "from", "out"], a: 0, kind: "搭配",
        why: "固定短语 <b>get rid of</b>，of 不能换成 off——off 是副词（get off the bus），而这里需要一个介词引出被摆脱的对象。from、out 也都不构成这个短语。" },
      { q: "rid 的过去式是：",
        opts: ["rid", "ridded", "rode", "ridden"], a: 0, kind: "语法",
        why: "rid 是「AAA 型」动词，原形、过去式、过去分词同形：rid - rid - rid。rode、ridden 是 ride 的变化，属于另一组。同类还有 put、cut、cost、quit、hit。" }
    ]
  },

  "rise": {
    core: "<strong>自己往上升</strong>——不及物。这是它与 raise 的全部分界。",
    use: [
      "不及物，后面不接宾语：Prices are rising. 不能说 rise prices。",
      "<b>rise by / rise to</b>：上升了／上升到——by 是幅度，to 是终点。",
      "<b>give rise to</b>：引起（= cause）——这里的 rise 是名词，整个短语固定。"
    ],
    colloc: [
      ["rise by", "上升了（幅度）"],
      ["rise to", "上升到（某数值）"],
      ["a rise in", "……的上升"],
      ["give rise to", "引起"]
    ],
    collocNote: "give rise to 是「引起」，不是「上升」，常出现在因果句里（The policy gave rise to widespread criticism）。把 rise 换成 raise 就错了——raise 没有这个短语。",
    confuse: [
      { w: "raise", diff: "raise 是及物动词，必须带宾语（raise prices）；rise 不及物，自己升。中文都译「提高」，英文一个要宾语一个不要。" },
      { w: "arise", diff: "arise 指「发生、出现」，主语多是问题、机会、需求（Problems arise）；rise 指位置或数值上升。" }
    ],
    quiz: [
      { q: "The sun <code>______</code> in the east.",
        opts: ["rises", "raises", "is raised", "rose up"], a: 0, kind: "语法",
        why: "太阳自己升起，用不及物动词 <b>rise</b>，第三人称单数加 s。raise 是及物，后面必须有宾语，raise in the east 讲不通；is raised 是被动，等于「被抬起来」；rose up 时态与一般真理不符。" },
      { q: "下面哪一句是错的？",
        opts: ["The government decided to rise taxes.",
               "Prices have risen sharply.",
               "The sun rises at six.",
               "He raised his hand."], a: 0, kind: "辨析",
        why: "rise 不及物，不能带宾语 taxes，应改为 raise taxes。B 的 risen 是不及物完成式；C 的 rises 不及物；D 的 raised 及物带宾语。判断标准只有一个：后面有没有宾语。" }
    ]
  },

  "risk": {
    core: "<strong>明知可能失去，仍然去做</strong>——冒险。它是承担不确定性，不是「危险」本身。",
    use: [
      "<b>at risk</b>：处于危险中；<b>at the risk of</b>：冒着……的风险。",
      "<b>risk doing sth</b>：冒险做某事（risk losing everything）——接动名词。",
      "<b>take a risk</b>：承担风险——名词用法最常见。"
    ],
    colloc: [
      ["at risk", "处于危险中"],
      ["at the risk of", "冒着……的风险"],
      ["risk doing", "冒险做"],
      ["take a risk", "承担风险"]
    ],
    collocNote: "risk 后面只接动名词：risk losing，不接不定式。同族还有 avoid、consider、suggest、mind、practise——这一串动词是语法题的高发区，要成组记。",
    confuse: [
      { w: "danger", diff: "danger 是客观存在的危险（in danger of collapse）；risk 是人主动承担的不确定性（take a risk）。" },
      { w: "hazard", diff: "hazard 指具体的危害源，多用于安全、环境语境（fire hazard / health hazard）。" }
    ],
    quiz: [
      { q: "He risked <code>______</code> his job to tell the truth.",
        opts: ["losing", "to lose", "lose", "lost"], a: 0, kind: "语法",
        why: "<b>risk doing</b> 是固定结构，后面接动名词。to lose 是不定式，risk 不接；lose 缺形式标记；lost 是过去式，不能作宾语。这类动词（avoid / consider / suggest / mind）都只接 doing。" },
      { q: "risk 与 danger 的差别是：",
        opts: ["risk 是主动承担的不确定性；danger 是客观存在的危险",
               "danger 更口语",
               "两者完全同义",
               "risk 只能用于金钱"], a: 0, kind: "辨析",
        why: "take a risk 说明风险是人主动选的；in danger 说明危险已经在那里，与意愿无关。B 反了；C 错；D 错，risk 也用于健康、声誉、机会。" }
    ]
  },

  "role": {
    core: "<strong>演员扮演的那个人物</strong>——角色，引申为「作用、职能」。",
    use: [
      "<b>play a role in</b>：在……中起作用，in 后接名词或动名词。",
      "<b>the role of</b>：……的作用／角色（the role of the state）。",
      "<b>role model</b>：榜样——固定搭配，不加冠词时泛指。"
    ],
    colloc: [
      ["play a role in", "在……中起作用"],
      ["a key role", "关键作用"],
      ["the role of", "……的角色／作用"],
      ["role model", "榜样"]
    ],
    collocNote: "冠词看结构：play a key role（有形容词，泛指一个角色）与 play the role of Hamlet（特指某个角色，用 the）。写成 play a role of 就不自然——要么 a role in，要么 the role of。",
    confuse: [
      { w: "part", diff: "play a part in 与 play a role in 几乎同义，part 更口语；但 part 还有「部分」义，阅读里要注意区分。" },
      { w: "position", diff: "position 指职位、位置（apply for the position），不含「扮演」的动作感。" }
    ],
    quiz: [
      { q: "Parents play a vital role <code>______</code> shaping a child's habits.",
        opts: ["in", "on", "at", "for"], a: 0, kind: "搭配",
        why: "固定搭配 <b>play a role in doing sth</b>，in 后接动名词。on、at、for 都不能与 play a role 组成这个意思；role 后面跟介词时，永远是 in。" },
      { q: "role 与 part 的关系是：",
        opts: ["play a part in 与 play a role in 基本同义，part 更口语",
               "part 不能表示「起作用」",
               "两者完全同义且可互换所有义项",
               "role 只能用于戏剧"], a: 0, kind: "辨析",
        why: "两个短语都能表示「起作用」，差别在语域：part 更口语，role 更书面。但 part 还有「部分」义项，role 没有——所以不能说「完全同义」。B 错；C 错；D 错，role 也用于社会职能。" }
    ]
  },

  "rough": {
    core: "<strong>表面不平、过程不顺</strong>——粗糙、粗略、艰难。共同点是「不精细」。",
    use: [
      "<b>a rough estimate</b>：粗略估计——这个「粗」说的是不精确。",
      "<b>rough sea / rough road</b>：波涛汹涌的海面、颠簸的路面。",
      "<b>have a rough time</b>：过得很艰难——口语常用。"
    ],
    colloc: [
      ["a rough estimate", "粗略估计"],
      ["rough sea", "波涛汹涌的海面"],
      ["a rough draft", "草稿"],
      ["have a rough time", "过得很艰难"]
    ],
    collocNote: "rough 的「粗」有两条线：物理表面（rough skin）与精确程度（a rough estimate）。同一个词，一个说手感，一个说精度，翻译时要分开处理。",
    confuse: [
      { w: "coarse", diff: "coarse 指质地的颗粒粗（coarse sand），也可指言语粗俗；rough 的范围更宽，还指路况、海况、估算。" },
      { w: "tough", diff: "tough 强调「难对付、需要承受力」（a tough decision）；rough 强调「不平顺、不精细」。" }
    ],
    quiz: [
      { q: "Could you give me a rough <code>______</code> of the cost?",
        opts: ["estimate", "estimation", "estimating", "estimated"], a: 0, kind: "搭配",
        why: "「粗略的估计」是 <b>a rough estimate</b>，用名词 estimate。estimation 多指「判断、评价」（in my estimation）；estimating 是动名词，不能受 a rough 修饰；estimated 是形容词/过去分词，结构不通。" },
      { q: "rough 与 tough 的差别是：",
        opts: ["rough 强调不平顺、不精细；tough 强调难对付、要硬扛",
               "tough 只用于食物",
               "两者完全同义",
               "rough 只能形容表面"], a: 0, kind: "辨析",
        why: "a rough road 是路面颠簸，a tough decision 是决策难做——一个说「不平」，一个说「不易」。B 错，tough 还指强硬、艰难；C 错；D 错，rough 还指估算、海况、日子难过。" }
    ]
  },
  "rub": {
    core: "<strong>来回蹭</strong>——摩擦。它是「贴住并施力移动」，洗不洗都行：搓手取暖、揉眼睛、擦亮银器都是 rub。",
    use: [
      "<b>rub sth on / into sth</b>：把……涂上去并揉（rub the cream into your skin）——into 强调揉进去。",
      "<b>rub it in</b>：反复揭人短处（口语，贬义）。",
      "<b>rub shoulders with sb</b>：与某人打交道、来往（习语，不是「擦肩」）。"
    ],
    colloc: [
      ["rub your hands", "搓手"],
      ["rub sth into", "把……揉进去"],
      ["rub it in", "哪壶不开提哪壶"],
      ["rub shoulders with", "与……有来往"]
    ],
    collocNote: "rub 与 wipe 不同：rub 是「来回用力蹭」，有摩擦；wipe 是「抹一遍擦掉」，方向单一、以清洁为目的。所以 rub your eyes 是揉眼睛，wipe your eyes 是擦掉眼泪。",
    confuse: [
      { w: "wipe", diff: "wipe 是单向擦掉（wipe the table），以清洁为目的；rub 是来回摩擦，可以是为了取暖、涂抹、抛光。" },
      { w: "polish", diff: "polish 是「擦到发亮」，含打磨；rub 只描述摩擦动作，不保证结果。" }
    ],
    quiz: [
      { q: "She rubbed the cream <code>______</code> her skin.",
        opts: ["into", "on", "at", "with"], a: 0, kind: "搭配",
        why: "把膏体「揉进去」用 <b>rub sth into sth</b>，into 表示进入。on 只是「涂在表面」，与「揉进去」的语义不符；at 表目标点；with 表工具。" },
      { q: "rub 与 wipe 的差别是：",
        opts: ["rub 是来回用力摩擦；wipe 是单向擦掉、以清洁为目的",
               "wipe 更用力",
               "两者完全同义",
               "rub 只能用于手"], a: 0, kind: "辨析",
        why: "rub your hands together 是搓手取暖，没有任何清洁目的；wipe the table 是抹一遍桌子。B 反了；C 错；D 错，rub 用于皮肤、金属、布料都行。" }
    ]
  },

  "ruin": {
    core: "<strong>毁到只剩残骸</strong>——毁灭、破产。比 damage 重，比 destroy 多一层「废墟留下来了」。",
    use: [
      "<b>ruin sth</b>：毁掉（ruin the plan / one's health / one's reputation）——宾语常是抽象的好东西。",
      "复数名词 <b>ruins</b>：废墟、遗址（the ruins of the temple）。",
      "<b>be in ruins</b>：成了废墟、彻底垮掉（The economy is in ruins）。"
    ],
    colloc: [
      ["be in ruins", "成为废墟／彻底垮掉"],
      ["ancient ruins", "古代遗址"],
      ["ruin one's career", "毁掉前程"],
      ["be ruined by", "被……毁掉"]
    ],
    collocNote: "damage / destroy / ruin 是三级：damage 是「可修复的损坏」（damage the car），destroy 是「彻底消灭、不留」（destroy the files），ruin 介于两者之间，常带「价值或前途毁掉」的意味（ruin his reputation）。",
    confuse: [
      { w: "damage", diff: "damage 指损坏，通常还能修（damage the roof）；ruin 往往不可挽回，且多指价值、名声、计划。" },
      { w: "destroy", diff: "destroy 是彻底消灭，强调「不存在了」；ruin 强调「还剩个烂摊子」。" }
    ],
    quiz: [
      { q: "The ancient city now lies <code>______</code> ruins.",
        opts: ["in", "on", "at", "under"], a: 0, kind: "搭配",
        why: "固定表达 <b>be / lie in ruins</b>（成为废墟），in 表示处于某种状态，与 in danger、in trouble 同构。on ruins 只表示「在废墟上面」，不是这个意思。" },
      { q: "ruin 与 damage 的差别是：",
        opts: ["ruin 往往不可挽回，多指名声、前程、计划；damage 通常可修",
               "damage 更严重",
               "两者完全同义",
               "ruin 只能用于建筑"], a: 0, kind: "辨析",
        why: "damage the roof 修一修还能用；ruin his reputation 基本无法复原。B 反了；C 错；D 错，ruin 的常见宾语是事业、健康、心情。" }
    ]
  },

  "rule": {
    core: "<strong>划出「可以做什么」</strong>——规则；作动词是「统治、裁定」。同族的 ruler 是尺子，因为尺子也在划界。",
    use: [
      "<b>as a rule</b>：通常、一般说来（= usually），放句首。",
      "<b>rule out</b>：排除（rule out the possibility）——阅读里几乎每篇都可能出现。",
      "<b>rule that…</b>：裁定（法庭、委员会作出裁决）。"
    ],
    colloc: [
      ["as a rule", "通常"],
      ["rule out", "排除"],
      ["rule on", "就……作出裁定"],
      ["the rules of", "……的规则"]
    ],
    collocNote: "rule out 是「排除」，不是「不管」——它常出现在否定和结论句里（We cannot rule out the possibility），语气是「还不能否定」，不是「已经否定」。",
    confuse: [
      { w: "regulation", diff: "regulation 是可数的具体条文，多为官方发布（safety regulations）；rule 可以是明文，也可以是约定俗成的。" },
      { w: "law", diff: "law 是国家层面的法律，有强制力；rule 范围更宽，游戏、语法、家规都算。" }
    ],
    quiz: [
      { q: "We cannot rule <code>______</code> the possibility of a second wave.",
        opts: ["out", "off", "up", "away"], a: 0, kind: "搭配",
        why: "短语动词 <b>rule out</b> 意为「排除（可能性）」。rule off 是「划线隔开」，rule up 不成立，away 也不能与 rule 组成这个意思。" },
      { q: "rule 与 regulation 的差别是：",
        opts: ["regulation 是可数的官方具体条文；rule 可以是明文也可以是惯例",
               "rule 只用于法律",
               "两者完全同义",
               "regulation 不能作名词"], a: 0, kind: "辨析",
        why: "safety regulations 是安监部门发的条文；the rules of chess 是游戏约定。B 错，rule 覆盖面更广；C 错；D 错，regulation 就是名词。" }
    ]
  },

  "run": {
    core: "<strong>自己跑</strong>——也可指「运转、经营」。一个词管「跑」和「管」，靠宾语分辨。",
    use: [
      "<b>run out of</b>：把……用完（run out of money）——of 后面是被用完的东西。",
      "<b>run a business / a machine</b>：经营企业、操作机器。",
      "<b>in the long run</b>：从长远看——议论文常用。"
    ],
    colloc: [
      ["run out of", "用完"],
      ["run a business", "经营企业"],
      ["in the long run", "从长远看"],
      ["run into", "遇到（困难、某人）"]
    ],
    collocNote: "run out of 与 run out 主宾相反：We ran out of money（我们把钱用完了，主语是人）／The money ran out（钱用完了，主语是钱）。写作时主语一换，of 就必须去掉。",
    confuse: [
      { w: "operate", diff: "operate 是「操作」机器或系统，正式、技术化；run 更口语，还能指经营一家公司。" },
      { w: "manage", diff: "manage 偏管理人与流程（manage a team）；run 偏「让它转起来」（run the shop）。" }
    ],
    quiz: [
      { q: "We have run out <code>______</code> paper for the printer.",
        opts: ["of", "off", "from", "with"], a: 0, kind: "搭配",
        why: "<b>run out of sth</b> 表示「把某物用完」，of 引出被消耗的对象。run out 单独用时主语是被用完的东西（The paper ran out），不能带宾语。off、from、with 都不构成这个短语。" },
      { q: "下面哪一句是正确的？",
        opts: ["Our supply of paper has run out.",
               "We have run out the paper.",
               "Our supply of paper has run out of.",
               "We have run out from paper."], a: 0, kind: "语法",
        why: "不及物的 run out 主语是「被用完的东西」，不加 of——A 对。B 缺 of；C 多了一个悬空的 of（后面没宾语）；D 介词错。这一组题的核心就是「主语是人还是物」。" }
    ]
  },

  "sacrifice": {
    core: "<strong>为了别的什么，舍掉这个</strong>——牺牲。核心是取舍，不是单纯的损失。",
    use: [
      "<b>sacrifice sth for sth</b>：为……牺牲……（sacrifice sleep for study）。",
      "<b>at the sacrifice of</b>：以牺牲……为代价。",
      "<b>make sacrifices</b>：作出牺牲——可数，常用复数。"
    ],
    colloc: [
      ["sacrifice sth for", "为……牺牲"],
      ["at the sacrifice of", "以牺牲……为代价"],
      ["make sacrifices", "作出牺牲"],
      ["personal sacrifice", "个人牺牲"]
    ],
    collocNote: "sacrifice 一定含「自愿」：士兵牺牲、父母为孩子放弃事业都是 sacrifice；车祸造成的伤亡只能叫 loss，不能叫 sacrifice——差别就在有没有「主动选择」。",
    confuse: [
      { w: "cost", diff: "cost 是客观代价（the cost of the decision），不含意愿；sacrifice 是主动舍弃。" },
      { w: "loss", diff: "loss 是损失，可以是意外造成的；sacrifice 必须是自愿付出的。" }
    ],
    quiz: [
      { q: "She sacrificed her career <code>______</code> her family.",
        opts: ["for", "to", "with", "at"], a: 0, kind: "搭配",
        why: "「为……而牺牲」用 <b>sacrifice sth for sth</b>，for 引出目的。to 用于 sacrifice sth to sb（献给神、献给某人），语义不同；with 表伴随；at 只出现在 at the sacrifice of 这个名词短语里。" },
      { q: "sacrifice 与 loss 的差别是：",
        opts: ["sacrifice 必须出于自愿；loss 可以是意外造成的",
               "loss 更庄重",
               "两者完全同义",
               "sacrifice 只能用于战争"], a: 0, kind: "辨析",
        why: "sacrifice 的关键是「主动选择舍弃」；地震造成的伤亡是 loss，不是 sacrifice。B 反了；C 错；D 错，父母为孩子放弃事业也是 sacrifice。" }
    ]
  },

  "safe": {
    core: "<strong>不会出事</strong>——安全。也可以指「有把握」（a safe bet）；作名词是保险箱。",
    use: [
      "<b>safe from</b>：免受……侵害（safe from harm / attack）。",
      "<b>it is safe to say that…</b>：可以肯定地说——写作里的稳妥句式。",
      "<b>play it safe</b>：求稳、不冒险（口语）。"
    ],
    colloc: [
      ["safe from", "不受……侵害"],
      ["safe and sound", "安然无恙"],
      ["play it safe", "求稳"],
      ["a safe bet", "十拿九稳的选择"]
    ],
    collocNote: "safe 与 secure 不同：safe 说「不会受到伤害」（safe from attack），secure 说「牢固、有保障」（a secure job / secure against burglary）。一个讲风险高低，一个讲稳固程度。",
    confuse: [
      { w: "secure", diff: "secure 强调「牢固、有保障」，也指心理上的安全感；safe 强调「不会受伤、不会出事」。" },
      { w: "harmless", diff: "harmless 指「本身无害」（a harmless snake）；safe 指「处于不会受害的状态」。" }
    ],
    quiz: [
      { q: "Keep the medicine safe <code>______</code> children.",
        opts: ["from", "of", "for", "with"], a: 0, kind: "搭配",
        why: "「不让……碰到、免于……」用 <b>safe from</b>。of 会让人想到 afraid of，但 safe 不用 of；for 表目的；with 表伴随，都不合。药瓶上的英文警示常写 keep out of reach of children，也是同一思路。" },
      { q: "safe 与 secure 的差别是：",
        opts: ["safe 说不会受伤出事；secure 说牢固、有保障",
               "secure 更口语",
               "两者完全同义",
               "safe 只能形容人"], a: 0, kind: "辨析",
        why: "a safe place 是「待着不会出事的地方」；a secure place 是「不容易被闯入的地方」。B 反了，secure 更正式；C 错；D 错，place、drug、bet 都能用 safe。" }
    ]
  },

  "sake": {
    core: "<strong>为了……的缘故</strong>——只活在固定短语里，几乎不单独使用。",
    use: [
      "<b>for the sake of</b>：为了……（for the sake of convenience）。",
      "<b>for sb's sake</b>：为了某人（for God's sake 表强烈情绪）。",
      "<b>for its own sake</b>：为其本身（art for art's sake）。"
    ],
    colloc: [
      ["for the sake of", "为了……的缘故"],
      ["for sb's sake", "为了某人"],
      ["for its own sake", "为其本身"],
      ["for the sake of argument", "姑且这么说"]
    ],
    collocNote: "for the sake of argument 是「姑且这么说、假定如此」，不是「为了辩论」。这个短语在议论文里用来引入假设，读成「为了吵架」就全错了。",
    confuse: [
      { w: "benefit", diff: "benefit 是实际的利益、好处，可数；for the sake of 说的是「目的」，不保证有好处。" },
      { w: "purpose", diff: "purpose 是意图本身（the purpose of the study）；sake 只出现在 for … sake 结构里，不能单说 the sake of the plan。" }
    ],
    quiz: [
      { q: "He moved to the countryside <code>______</code> the sake of his health.",
        opts: ["for", "on", "at", "in"], a: 0, kind: "搭配",
        why: "固定短语 <b>for the sake of</b>，for 表目的。on、at、in 都不能与 the sake of 搭配——这个短语是整块记的，拆开就没有意义。" },
      { q: "for the sake of argument 的意思是：",
        opts: ["姑且这么说、假定如此", "为了赢得辩论", "为了吵架", "为了论证清楚"], a: 0, kind: "语用",
        why: "这是议论文里的固定说法，用来引入一个假设（For the sake of argument, let us assume he is right）。B、C 都把它理解成「争胜负」，D 看似合理但偏离——它的功能是「先假设」，不是「把道理讲清」。" }
    ]
  },

  "sample": {
    core: "<strong>从整体里取出的一小份</strong>——样本。靠它推断整体。",
    use: [
      "<b>a sample of</b>：……的样本（a sample of 500 adults）——of 后是总体。",
      "<b>free sample</b>：试用装、赠品——商业语境最常见。",
      "作动词：<b>sample the food</b>（尝一尝）。"
    ],
    colloc: [
      ["a sample of", "……的样本"],
      ["free sample", "试用装"],
      ["blood sample", "血样"],
      ["sample size", "样本量"]
    ],
    collocNote: "sample 与 example 拼写相近但无关：sample 是「取样」（从整体里取一份用于检验），example 是「例子」（用来说明观点）。sample size（样本量）是研究方法里的固定术语。",
    confuse: [
      { w: "example", diff: "example 用来说明观点（give an example）；sample 用于检验或推断，强调「代表整体」。" },
      { w: "specimen", diff: "specimen 是标本，多用于生物、医学、地质（a blood specimen）；sample 更通用。" }
    ],
    quiz: [
      { q: "The study was based on a sample <code>______</code> 500 adults.",
        opts: ["of", "from", "in", "with"], a: 0, kind: "搭配",
        why: "<b>a sample of + 数量</b> 是固定说法，of 引出总体。from 会说成「从某处取来」（a sample from the river），但接数量时用 of；in、with 都不合。" },
      { q: "sample 与 example 的差别是：",
        opts: ["sample 用于检验、代表整体；example 用来说明观点",
               "example 更学术",
               "两者完全同义",
               "sample 只能用于血液"], a: 0, kind: "辨析",
        why: "a sample of 500 adults 是为了推断总体；give an example 是为了把话说清。B 反了；C 错；D 错，sample 还用于商品、数据、音乐。" }
    ]
  },
  "satisfy": {
    core: "<strong>达到对方的要求</strong>——满足。不是「让他高兴」（那是 please）：要求达到了，人未必笑。",
    use: [
      "<b>satisfy the requirements / conditions</b>：符合要求、条件——合同与考试里高频。",
      "<b>be satisfied with</b>：对……满意——介词固定为 with。",
      "<b>satisfy oneself that…</b>：亲自核实后确信（satisfy yourself that the door is locked）。"
    ],
    colloc: [
      ["satisfy the requirements", "符合要求"],
      ["be satisfied with", "对……满意"],
      ["satisfy a need", "满足需求"],
      ["satisfy oneself", "亲自核实确信"]
    ],
    collocNote: "satisfied 与 satisfying 方向相反：人 satisfied（感到满意），事物 satisfying（令人满意）。a satisfied customer 是满意的顾客，a satisfying meal 是令人满足的一餐——形容词题常在这里设选项。",
    confuse: [
      { w: "please", diff: "please 是「让人高兴」，偏情绪；satisfy 是「达到要求」，偏标准。合同用 satisfy，服务体验用 please。" },
      { w: "meet", diff: "meet the requirements 与 satisfy the requirements 同义，meet 更中性简洁；satisfy 稍正式。" }
    ],
    quiz: [
      { q: "The manager was satisfied <code>______</code> the result of the trial.",
        opts: ["with", "to", "for", "of"], a: 0, kind: "搭配",
        why: "「对……感到满意」固定用 <b>be satisfied with</b>。to 只出现在 satisfied to do（乐意做某事）这个结构里；for、of 都不能与 satisfied 搭配出「满意」。" },
      { q: "satisfied 与 satisfying 的分工是：",
        opts: ["人 satisfied（感到满意）；事物 satisfying（令人满意）",
               "两者完全同义",
               "satisfying 只能修饰人",
               "satisfied 只能修饰物"], a: 0, kind: "辨析",
        why: "-ed 形容词描述「人的感受」，-ing 描述「引起感受的东西」：a satisfied look（满意的神色）／a satisfying answer（令人满意的答复）。B 错；C、D 正好颠倒。" }
    ]
  },

  "save": {
    core: "<strong>留到以后用</strong>——也可指「救」。一个词三条线：存、省、救，靠宾语分辨。",
    use: [
      "<b>save sb from</b>：把某人从……中救出（save him from drowning）。",
      "<b>save time / money / energy</b>：省时间、省钱、省力。",
      "<b>save up for</b>：为……攒钱（save up for a car）。"
    ],
    colloc: [
      ["save sb from", "把某人从……中救出"],
      ["save time", "省时间"],
      ["save up for", "为……攒钱"],
      ["save on", "在……上省（开支）"]
    ],
    collocNote: "save 的三个意思靠宾语判断：save money（省钱或存钱）、save a life（救）、save the file（保存）。看到 save 后面跟 from，一定是「救」。",
    confuse: [
      { w: "rescue", diff: "rescue 是「营救」，多指从危险现场把人救出来（rescue survivors）；save 范围更宽，也可以指省钱、保存。" },
      { w: "store", diff: "store 是物理存放（store the boxes），不含「留着以后用」的目的性；save 带明确的未来用途。" }
    ],
    quiz: [
      { q: "He saved the child <code>______</code> drowning.",
        opts: ["from", "of", "off", "out"], a: 0, kind: "搭配",
        why: "「把某人从危险中救出」用 <b>save sb from doing</b>，from 引出危险。of 是「剥夺」义（rob sb of sth）的介词；off、out 都不能这样搭配 save。" },
      { q: "save 与 rescue 的差别是：",
        opts: ["rescue 多指从危险现场营救；save 还能指省钱、保存",
               "save 更专业",
               "两者完全同义",
               "rescue 只能用于火灾"], a: 0, kind: "辨析",
        why: "rescue survivors from the rubble 是现场营救；save money / save the file 与救人无关。B 反了，rescue 更专门；C 错；D 错，rescue 也用于海上、山区。" }
    ]
  },

  "scale": {
    core: "<strong>刻度、比例、规模</strong>——三条线都跟「分级丈量」有关，靠搭配分辨。",
    use: [
      "<b>on a scale of 1 to 10</b>：按 1 到 10 打分。",
      "<b>large-scale / small-scale</b>：大规模的／小规模的（连字符形容词，放名词前）。",
      "<b>scale up / scale down</b>：按比例扩大／缩小。"
    ],
    colloc: [
      ["on a scale of", "按……的等级"],
      ["large-scale", "大规模的"],
      ["scale up", "扩大规模"],
      ["economies of scale", "规模经济"]
    ],
    collocNote: "scale 的「规模」义只看搭配：at scale（大规模地）、large-scale（大规模的）、economies of scale（规模经济）。作「秤」时是可数名词（a kitchen scale）——靠冠词与语境分开。",
    confuse: [
      { w: "size", diff: "size 是单件东西的大小（shoe size）；scale 是整体规模或比例，常指相对关系。" },
      { w: "range", diff: "range 是「从…到…」的跨度（a wide range of prices）；scale 是分级的刻度或整体规模。" }
    ],
    quiz: [
      { q: "Participants rated their pain <code>______</code> a scale of 1 to 10.",
        opts: ["on", "in", "at", "by"], a: 0, kind: "搭配",
        why: "「按某个量表」用 <b>on a scale of</b>，on 表示「依据某个刻度」。in、at、by 都不能与 scale 组成这个意思——问卷、实验报告里这句几乎是模板。" },
      { q: "scale 与 size 的差别是：",
        opts: ["scale 指整体规模或分级比例；size 指单件东西的大小",
               "size 更抽象",
               "两者完全同义",
               "scale 只能用于地图"], a: 0, kind: "辨析",
        why: "the scale of the disaster 是灾难的规模；the size of the shoes 是鞋的尺码。B 反了；C 错；D 错，scale 还用于量表、比例尺、规模经济。" }
    ]
  },

  "scarce": {
    core: "<strong>相对需求不够</strong>——稀缺。不是「总数很少」（那是 rare）：少不少要看有多少人要。",
    use: [
      "<b>scarce resources</b>：稀缺资源——经济学的固定说法。",
      "<b>be scarce</b>：稀少、难找（Jobs are scarce in the region）。",
      "<b>make oneself scarce</b>：溜走、避开（口语，别直译「让自己稀缺」）。"
    ],
    colloc: [
      ["scarce resources", "稀缺资源"],
      ["become scarce", "变得稀缺"],
      ["scarce water", "紧缺的水"],
      ["make oneself scarce", "溜走"]
    ],
    collocNote: "scarce 与 rare 不同：rare 是「客观上少见」（a rare bird），scarce 是「相对需求不足」（water is scarce in the region）。前者讲稀有，后者讲不够用——经济学只用 scarce。",
    confuse: [
      { w: "rare", diff: "rare 强调出现频率低、珍贵；scarce 强调供给满足不了需求，可以总量不少但仍然 scarce。" },
      { w: "insufficient", diff: "insufficient 是「数量不足」的中性判断（insufficient evidence）；scarce 是供给面的紧缺状态。" }
    ],
    quiz: [
      { q: "Clean water is becoming <code>______</code> in many regions.",
        opts: ["scarce", "rare", "few", "little"], a: 0, kind: "辨析",
        why: "水「不够用」是 <b>scarce</b>（供给满足不了需求）。rare 指「罕见、珍贵」，水并不罕见；few 只能修饰可数名词复数；little 修饰不可数名词但表示「量少」，不表示「紧缺」这个状态。" },
      { q: "scarce 与 rare 的差别是：",
        opts: ["scarce 是供不应求；rare 是客观少见、珍贵",
               "rare 更常用于经济学",
               "两者完全同义",
               "scarce 只能修饰水"], a: 0, kind: "辨析",
        why: "rare bird、rare book 都在说「少见」；scarce resources 说的是「不够分」。B 反了；C 错；D 错，scarce 可修饰 jobs、housing、labour。" }
    ]
  },

  "scene": {
    core: "<strong>眼前这一幕</strong>——场景、现场。戏剧、电影、事故现场都用它。",
    use: [
      "<b>on the scene</b>：在现场（police arrived on the scene）。",
      "<b>the scene of the crime</b>：犯罪现场——固定说法。",
      "<b>behind the scenes</b>：在幕后（也指不公开的运作）。"
    ],
    colloc: [
      ["on the scene", "在现场"],
      ["the scene of", "……的现场"],
      ["behind the scenes", "在幕后"],
      ["set the scene", "铺垫背景"]
    ],
    collocNote: "scene 与 scenery 不同：scene 是可数的一个场景（a scene in the film），scenery 是不可数的「风景总体」（The scenery is beautiful）。同一词根，一个数得清，一个数不清。",
    confuse: [
      { w: "scenery", diff: "scenery 是不可数的自然风景总体；scene 是可数的具体场面或现场。" },
      { w: "sight", diff: "sight 指景象、景点（a tourist sight），也指视力；scene 强调「发生事情的现场」。" }
    ],
    quiz: [
      { q: "Police arrived <code>______</code> the scene within minutes.",
        opts: ["on", "in", "at", "to"], a: 0, kind: "搭配",
        why: "固定说法 <b>on the scene</b>（在现场），与 on the spot 同义。in the scene 是「在场景之中」（用于电影分析）；at、to 都不能与 scene 组成这个短语。" },
      { q: "scene 与 scenery 的差别是：",
        opts: ["scene 可数、指具体场面；scenery 不可数、指风景总体",
               "scenery 可数",
               "两者完全同义",
               "scene 只能用于戏剧"], a: 0, kind: "辨析",
        why: "a scene in the film 可以数；the scenery of the valley 不能加 a、也不加 s。B 反了；C 错；D 错，scene 还指事故现场、争吵场面。" }
    ]
  },

  "schedule": {
    core: "<strong>把时间排定</strong>——日程、时刻表。作动词是「安排」，重点是「排进时间里」。",
    use: [
      "<b>on schedule</b>：按计划（= on time）。",
      "<b>be scheduled to do</b>：定于……（The train is scheduled to arrive at six）。",
      "<b>ahead of / behind schedule</b>：提前／落后于计划。"
    ],
    colloc: [
      ["on schedule", "按计划"],
      ["be scheduled to", "定于"],
      ["ahead of schedule", "提前"],
      ["a tight schedule", "日程很紧"]
    ],
    collocNote: "schedule 与 plan 不同：plan 是「打算做什么」（内容），schedule 是「把它排进时间」（时间表）。所以 be scheduled to 后面一定是确定的时间安排，不是意向。",
    confuse: [
      { w: "plan", diff: "plan 是计划的内容与目标；schedule 是时间上的排定，可以只是执行细节。" },
      { w: "timetable", diff: "timetable 多指交通、课程的时刻表（a bus timetable）；schedule 范围更宽，可指个人日程、项目进度。" }
    ],
    quiz: [
      { q: "The project is running two weeks ahead <code>______</code> schedule.",
        opts: ["of", "on", "in", "to"], a: 0, kind: "搭配",
        why: "「提前」的固定说法是 <b>ahead of schedule</b>，of 不能省。on schedule 是「按计划」，与 ahead 不能叠用；in、to 都不合。" },
      { q: "schedule 与 plan 的差别是：",
        opts: ["schedule 是把事情排进时间；plan 是打算做什么",
               "plan 更具体到时刻",
               "两者完全同义",
               "schedule 只能用于交通"], a: 0, kind: "辨析",
        why: "be scheduled to arrive at six 有明确时刻；plan to arrive 只是意向。B 反了；C 错；D 错，schedule 也用于项目、会议、个人日程。" }
    ]
  },

  "scheme": {
    core: "<strong>一套安排好的结构</strong>——方案、体系，也可以指阴谋。同一词，褒贬看语境。",
    use: [
      "<b>a scheme to do / for doing</b>：做……的方案。",
      "<b>pension scheme / insurance scheme</b>：养老金计划、保险方案（英式常用，美式多说 plan）。",
      "<b>the scheme of things</b>：事物的格局（in the grand scheme of things）。"
    ],
    colloc: [
      ["a scheme for", "关于……的方案"],
      ["pension scheme", "养老金计划"],
      ["a clever scheme", "巧妙的方案／狡诈的计谋"],
      ["the scheme of things", "事物的格局"]
    ],
    collocNote: "scheme 的褒贬全靠语境：政府文件里的 scheme 是「方案」（a training scheme），社会新闻里的 scheme 常是「骗局、阴谋」（a get-rich-quick scheme）。不要一律译成「阴谋」。",
    confuse: [
      { w: "plan", diff: "plan 中性、最常用，不带褒贬；scheme 在英式里可指官方方案，在新闻里常含算计。" },
      { w: "plot", diff: "plot 贬义明确，多指故事里的情节或犯罪阴谋；scheme 可以是完全正当的方案。" }
    ],
    quiz: [
      { q: "The government launched a new training <code>______</code> for young workers.",
        opts: ["scheme", "plot", "trick", "trap"], a: 0, kind: "语义",
        why: "官方推出的培训「方案」用 <b>scheme</b>（英式英语的标准说法）。plot 是阴谋或情节；trick 是花招；trap 是陷阱——三个都带贬义，与 launched a new training 不搭。" },
      { q: "scheme 与 plot 的差别是：",
        opts: ["scheme 可以是正当方案；plot 贬义明确，指阴谋或情节",
               "plot 更正式",
               "两者完全同义",
               "scheme 只能表示阴谋"], a: 0, kind: "辨析",
        why: "a pension scheme 完全正当；a plot to overthrow the government 一定是阴谋。B 反了；C 错；D 错，正是本词条要纠正的误解。" }
    ]
  },

  "scope": {
    core: "<strong>能看到多远、能覆盖多少</strong>——范围。强调「界限之内」。",
    use: [
      "<b>within / beyond the scope of</b>：在……范围内／超出……范围。",
      "<b>scope for</b>：……的余地（scope for improvement）。",
      "<b>broaden / narrow the scope</b>：扩大／缩小范围。"
    ],
    colloc: [
      ["within the scope of", "在……范围内"],
      ["beyond the scope of", "超出……范围"],
      ["scope for", "……的余地"],
      ["broaden the scope", "扩大范围"]
    ],
    collocNote: "scope 与 range 近义但不同：range 是「从…到…的跨度」（a wide range of products），scope 是「一项工作、研究覆盖的界限」（the scope of the study）。说「超出范围」用 beyond the scope。",
    confuse: [
      { w: "range", diff: "range 强调跨度的两端与多样性；scope 强调边界，回答「管到哪儿为止」。" },
      { w: "extent", diff: "extent 是「程度」（to some extent），回答「到什么地步」，不指覆盖范围。" }
    ],
    quiz: [
      { q: "This question is beyond the <code>______</code> of our study.",
        opts: ["scope", "scopes", "scoping", "scoped"], a: 0, kind: "语法",
        why: "the scope of sth 是固定名词结构，scope 在这里不可数、不加 s——A 对。scopes 是动词第三人称单数形式；scoping、scoped 都是动词形态，不能受 the 修饰。" },
      { q: "scope 与 range 的差别是：",
        opts: ["scope 强调边界、管到哪儿；range 强调跨度与多样性",
               "range 只能用于价格",
               "两者完全同义",
               "scope 只能用于研究"], a: 0, kind: "辨析",
        why: "the scope of the inquiry 是调查的边界；a wide range of products 是品类跨度。B 错，range 用于温度、价格、产品、话题；C 错；D 错，scope 也用于项目、法律、职责。" }
    ]
  },
  "score": {
    core: "<strong>记下多少</strong>——分数、得分。音乐里的 score 是总谱，也是因为「把音符记下来」。",
    use: [
      "可数：<b>the final score</b>（最终比分）、<b>a high score</b>（高分）。",
      "<b>scores of</b>：许多（= many）——与分数无关，看到复数加 of 要想到「大量」。",
      "动词：<b>score a goal</b>（进球）、<b>score well in the test</b>（考得好）。"
    ],
    colloc: [
      ["the final score", "最终比分"],
      ["score a goal", "进球"],
      ["scores of", "许多"],
      ["score well", "考得好"]
    ],
    collocNote: "scores of 是「许多」，与得分无关：scores of people 是「很多人」。这个义项在阅读里出现率不低，别一看到 score 就往「分数」上想。",
    confuse: [
      { w: "point", diff: "point 是得分的单位，也指「要点、观点」（make a point）；score 指整场的比分或成绩。" },
      { w: "grade", diff: "grade 是等级评价（A grade / grade 5），偏档次；score 是数值化的得分。" }
    ],
    quiz: [
      { q: "<code>______</code> of volunteers helped with the clean-up after the storm.",
        opts: ["Scores", "Score", "Scoring", "Scored"], a: 0, kind: "搭配",
        why: "<b>scores of</b> 是固定说法，意为「许多」，用复数形式且首字母大写（句首）。score 单数不表示这个意思；scoring、scored 是动词形态，不能作主语。" },
      { q: "score 与 point 的差别是：",
        opts: ["score 指整场比分或成绩；point 是得分单位，也指观点",
               "point 只能用于考试",
               "两者完全同义",
               "score 只能作名词"], a: 0, kind: "辨析",
        why: "the final score 是 3:1 这样的总比分；a point 是其中一分，而 make a point 又是「提出一个观点」。B 错，point 用于比赛、考试、讨论；C 错；D 错，score a goal 就是动词。" }
    ]
  },

  "scratch": {
    core: "<strong>用尖锐的东西划</strong>——刮、抓、划痕。from scratch 是「从零开始」，原指从地上划出的起跑线起跑。",
    use: [
      "<b>from scratch</b>：从零开始（build it from scratch）。",
      "<b>scratch the surface</b>：只触及表面、浅尝辄止。",
      "<b>scratch one's head</b>：挠头，表示困惑。"
    ],
    colloc: [
      ["from scratch", "从零开始"],
      ["scratch the surface", "只触及皮毛"],
      ["scratch one's head", "挠头（困惑）"],
      ["without a scratch", "毫发无损"]
    ],
    collocNote: "from scratch 不是「抓一下」，是「从零做起」；scratch the surface 也不是真的刮表面，是「只涉及皮毛」。两个短语都不能按字面译。",
    confuse: [
      { w: "scrape", diff: "scrape 是用力刮掉表层（scrape the paint off），强调去除；scratch 是划出痕迹，强调留下划痕。" },
      { w: "carve", diff: "carve 是有意图地雕刻造型（carve a statue）；scratch 只是无意或随手的划。" }
    ],
    quiz: [
      { q: "We had to rebuild the database <code>______</code> scratch.",
        opts: ["from", "at", "on", "in"], a: 0, kind: "搭配",
        why: "固定短语 <b>from scratch</b>，意为「从零开始」。at、on、in 都不能与 scratch 组成这个意思——这个短语只能整块记。" },
      { q: "scratch 与 scrape 的差别是：",
        opts: ["scratch 留下划痕；scrape 用力刮掉表层",
               "scrape 更轻",
               "两者完全同义",
               "scratch 只能用于皮肤"], a: 0, kind: "辨析",
        why: "钥匙划车门是 scratch（留下痕），铲掉墙皮是 scrape（去掉层）。B 反了；C 错；D 错，地板、唱片、镜头都能 scratch。" }
    ]
  },

  "screen": {
    core: "<strong>挡在前面的一层</strong>——屏幕、纱窗；作动词是「遮挡、筛查、放映」。三个动作都从「挡一层」来。",
    use: [
      "<b>screen sth from sth</b>：把……遮挡住（screen the sun from the room）。",
      "<b>screen for</b>：筛查（screen patients for cancer）。",
      "<b>on screen</b>：在屏幕上、在影视中。"
    ],
    colloc: [
      ["on screen", "在屏幕上"],
      ["screen for", "筛查"],
      ["screen out", "筛除"],
      ["a computer screen", "电脑屏幕"]
    ],
    collocNote: "screen 的三个动词义都从「挡一层」来：遮挡（screen from）、筛查（把不合格的挡掉）、放映（把影像投到幕上）。看介词判断是哪个：from 是遮挡，for 是筛查，out 是筛除。",
    confuse: [
      { w: "filter", diff: "filter 是逐步过滤掉杂质（filter the water）；screen 强调「按条件过一遍」，多用于人、数据。" },
      { w: "monitor", diff: "monitor 是持续监视、记录（monitor the patient）；screen 是一次性的排查。" }
    ],
    quiz: [
      { q: "All applicants are screened <code>______</code> criminal records.",
        opts: ["for", "of", "with", "on"], a: 0, kind: "搭配",
        why: "「筛查某类问题」用 <b>screen for</b>，for 引出要找的东西。screen out 是「筛除」，语义相反；of、with、on 都不能与 screen 组成筛查义。" },
      { q: "screen 与 filter 的差别是：",
        opts: ["screen 是按条件把人或数据过一遍；filter 是过滤掉杂质",
               "filter 只能用于人",
               "两者完全同义",
               "screen 只能作名词"], a: 0, kind: "辨析",
        why: "screen applicants for a job 是「筛人」，filter the water 是「滤水」。B 错，filter 多用于物与数据；C 错；D 错，screen for 就是动词。" }
    ]
  },

  "search": {
    core: "<strong>有方法地找</strong>——搜索。比 look for 正式，比 seek 具体：找的是具体东西。",
    use: [
      "<b>search for sth</b>：寻找某物（search for the key）。",
      "<b>search sth</b>：搜查某处（search the room）——及物时宾语是「被搜的地方」。",
      "<b>in search of</b>：寻找（介词短语，作状语）。"
    ],
    colloc: [
      ["search for", "寻找"],
      ["search the room", "搜查房间"],
      ["in search of", "为了寻找"],
      ["a search engine", "搜索引擎"]
    ],
    collocNote: "search for sth 与 search sth 只差一个介词，意思完全不同：search for the room 是「找那个房间」，search the room 是「搜查那个房间」。这是语法题里最经典的陷阱之一。",
    confuse: [
      { w: "seek", diff: "seek 更书面，宾语多为抽象目标（seek advice / seek to do）；search 找的是具体东西或地点。" },
      { w: "look for", diff: "look for 最口语、最通用；search 强调系统性、费时费力。" }
    ],
    quiz: [
      { q: "Police searched the house <code>______</code> evidence.",
        opts: ["for", "of", "with", "after"], a: 0, kind: "搭配",
        why: "search 的宾语是「被搜的场所」（the house），要找的东西用 <b>search … for …</b> 引出。of、with、after 都不能这样搭配；注意 after 只用于 be after sb（追捕某人）。" },
      { q: "下面哪一句是「找那个房间」？",
        opts: ["She searched for the room.", "She searched the room.",
               "She searched in the room.", "She searched with the room."], a: 0, kind: "语法",
        why: "search for 是「寻找」（目标未知），search + 地点是「搜查那个地点」。B 是搜查房间，C 的 in 多余且语义含糊，D 的 with 表工具。一个介词之差，动作对象完全反过来。" }
    ]
  },

  "secure": {
    core: "<strong>固定住、确保不失去</strong>——安全的、牢固的；作动词是「获得、固定住」。",
    use: [
      "<b>secure against / from</b>：防住……（secure against attack）。",
      "<b>secure a job / a deal / funding</b>：拿到工作、谈成交易、争取到资金——动词义很常用。",
      "<b>be secure in the knowledge that…</b>：确信……而安心（书面）。"
    ],
    colloc: [
      ["secure against", "防住……"],
      ["secure a job", "拿到工作"],
      ["a secure job", "稳定的工作"],
      ["secure the door", "把门固定好"]
    ],
    collocNote: "secure 与 safe 不同：secure 强调「固定住、有保障」（a secure job / secure the door），safe 强调「不会受伤」。而 secure 作动词的「获得」义（secure funding）在阅读里很常见，别只记形容词。",
    confuse: [
      { w: "safe", diff: "safe 说「不会出事」（safe place）；secure 说「锁住、有保障」（secure against burglary）。" },
      { w: "obtain", diff: "obtain 是中性「获得」；secure 含「费力争取到、终于拿下」的意味。" }
    ],
    quiz: [
      { q: "The company has <code>______</code> $20 million in funding for the project.",
        opts: ["secured", "safe", "saved", "screened"], a: 0, kind: "语义",
        why: "「争取到资金」用动词 <b>secure</b>。safe 是形容词，不能带宾语；saved 是「省下、救」，与「拿到投资」不符；screened 是「筛查」，语义不通。" },
      { q: "secure 与 safe 的差别是：",
        opts: ["secure 强调固定住、有保障；safe 强调不会出事",
               "safe 更正式",
               "两者完全同义",
               "secure 只能作形容词"], a: 0, kind: "辨析",
        why: "a secure job 是有保障的工作，a safe job 是「不会受伤的工作」；secure the door 是把门锁牢。B 反了；C 错；D 错，secure funding 就是动词用法。" }
    ]
  },

  "seek": {
    core: "<strong>主动去求</strong>——寻求。比 look for 书面，比 search 更强调「目标是什么」。",
    use: [
      "<b>seek to do sth</b>：试图、力求做某事（seek to improve）——正式写作极常用。",
      "<b>seek sth from sb</b>：向某人寻求（seek advice from a lawyer）。",
      "<b>be sought after</b>：抢手、受欢迎。"
    ],
    colloc: [
      ["seek to do", "试图做"],
      ["seek advice", "寻求建议"],
      ["be sought after", "很抢手"],
      ["seek refuge", "寻求庇护"]
    ],
    collocNote: "seek to do 是「试图、力求」，不是「寻找做某事」。这个结构在报告、论文里几乎随处可见（The report seeks to explain…），读成「找」会误解立场。",
    confuse: [
      { w: "search", diff: "search 强调「找的过程」，常带 for；seek 强调「所求之物」，且可接 to do 表意图。" },
      { w: "pursue", diff: "pursue 是持续追求（pursue a career），含长期投入；seek 可以是一次性的。" }
    ],
    quiz: [
      { q: "The report seeks <code>______</code> explain the sudden fall in demand.",
        opts: ["to", "for", "at", "that"], a: 0, kind: "语法",
        why: "固定结构 <b>seek to do sth</b>，意为「试图做」。seek 后面直接接不定式，不加 for；at、that 都不能构成这个结构——这类「动词 + to do」在正式文体里要成组记。" },
      { q: "seek to do 的意思是：",
        opts: ["试图、力求做某事", "寻找做某事的人", "寻找做某事的方法", "要求别人去做"], a: 0, kind: "语义",
        why: "seek to explain 是「试图解释」，主语自己就是行动者。B、C 都把它理解成「找人／找方法」，D 变成了「要求别人」——三者都是把 seek 误读成 search for。" }
    ]
  },

  "seize": {
    core: "<strong>突然抓住</strong>——抓住、夺取、查封。动作快而有力。",
    use: [
      "<b>seize sth</b>：抓住（seize the chance / seize power）。",
      "<b>seize on / upon sth</b>：抓住并利用（seize on the idea）。",
      "<b>be seized by / with</b>：被情绪、疾病攫住（seized with panic）。"
    ],
    colloc: [
      ["seize the opportunity", "抓住机会"],
      ["seize on", "抓住并利用"],
      ["be seized with", "被……攫住"],
      ["seize power", "夺取政权"]
    ],
    collocNote: "seize 与 grab 都译「抓」，但 seize 更正式，且能用于抽象（seize power / seize the chance）；grab 偏物理、口语（grab a sandwich）。",
    confuse: [
      { w: "grab", diff: "grab 是随手一把抓，口语；seize 更正式，可指夺取权力、抓住机会、查封财产。" },
      { w: "capture", diff: "capture 是捕获（人、动物）或捕捉（影像、注意力）；seize 强调「突然用力抓住」这个动作。" }
    ],
    quiz: [
      { q: "She seized <code>______</code> the chance to work abroad.",
        opts: ["on", "at", "for", "to"], a: 0, kind: "搭配",
        why: "「抓住并利用」用 <b>seize on / upon sth</b>。seize sth 也可以（seize the chance），但后面不能接 at、for、to——这一题考的是「有介词时用哪个」。" },
      { q: "seize 与 grab 的差别是：",
        opts: ["seize 更正式，可用于夺取权力、抓住机会；grab 偏口语、物理",
               "grab 更正式",
               "两者完全同义",
               "seize 只能用于人"], a: 0, kind: "辨析",
        why: "seize power 不能换成 grab power（后者太随意）；grab a coffee 也不宜换成 seize。B 反了；C 错；D 错，seize 的宾语可以是机会、财产、注意力。" }
    ]
  },

  "seldom": {
    core: "<strong>频率「很少」</strong>——不是「从不」（never）。它说的是出现得少，但仍有出现。",
    use: [
      "置于句首要部分倒装：<b>Seldom have I seen…</b>（助动词提前）。",
      "<b>seldom if ever</b>：几乎从不（比 seldom 更强）。",
      "不能与 never 混用：seldom 是「偶尔」，never 是「零次」。"
    ],
    colloc: [
      ["seldom seen", "很少见到"],
      ["seldom if ever", "几乎从不"],
      ["seldom have I", "我很少……（倒装）"],
      ["rarely or seldom", "很少或几乎不"]
    ],
    collocNote: "seldom 是否定副词，置于句首必须部分倒装：Seldom have I seen such courage。写成 Seldom I have seen 就错了。同类的还有 rarely、hardly、never、not only。",
    confuse: [
      { w: "rarely", diff: "rarely 与 seldom 基本同义，rarely 更常用、语域略宽；两者都触发倒装。" },
      { w: "hardly", diff: "hardly 是「几乎不」，含程度意味，常与 any / ever 连用（hardly any money）。" }
    ],
    quiz: [
      { q: "Seldom <code>______</code> such a generous offer.",
        opts: ["have I received", "I have received", "I received", "did I received"], a: 0, kind: "语法",
        why: "否定副词置于句首要部分倒装：助动词 + 主语 + 过去分词。B 没有倒装；C 时态与结构都不对；D 的 did 后面必须接原形 receive，不能接 received。" },
      { q: "seldom 与 never 的差别是：",
        opts: ["seldom 是「很少」，仍会发生；never 是「从不」，零次",
               "never 程度更轻",
               "两者完全同义",
               "seldom 只能用于书面"], a: 0, kind: "辨析",
        why: "seldom 保留「偶尔有一次」的余地；never 是彻底否定。B 反了；C 错；D 错，口语里 I seldom go there 很自然。" }
    ]
  },
  "select": {
    core: "<strong>在多个里挑出</strong>——选择。比 choose 更强调「按标准筛选」。",
    use: [
      "<b>select sb / sth from</b>：从……中选出（selected from 200 applicants）。",
      "<b>be selected to do / for</b>：被选去做／入选。",
      "形容词 <b>a select group</b>：精选的一小群，含「精英」意味。"
    ],
    colloc: [
      ["select from", "从……中选出"],
      ["be selected for", "入选"],
      ["a select group", "精选的一小群"],
      ["carefully selected", "精心挑选的"]
    ],
    collocNote: "select 与 choose 的差别在「标准」：choose 只是决定要哪个（可以凭喜好），select 是按条件从一堆里筛出来（select candidates from 200 applicants）。",
    confuse: [
      { w: "choose", diff: "choose 最通用，凭偏好决定即可；select 含「有标准地筛选」的意味。" },
      { w: "elect", diff: "elect 是投票选举产生（elect a president）；select 不必投票。" }
    ],
    quiz: [
      { q: "Candidates are selected <code>______</code> a shortlist of five.",
        opts: ["from", "in", "with", "at"], a: 0, kind: "搭配",
        why: "「从……中选出」用 <b>select from</b>，from 引出候选范围。in 只表示范围之内，不含「从这一堆里挑出」的方向；with、at 都不合。" },
      { q: "select 与 choose 的差别是：",
        opts: ["select 强调按标准筛选；choose 凭偏好决定即可",
               "choose 更正式",
               "两者完全同义",
               "select 只能用于人"], a: 0, kind: "辨析",
        why: "select 常出现在招聘、选拔、抽样里（randomly selected），背后有标准；choose a colour 只是凭喜好。B 反了，select 更正式；C 错；D 错，还能 select a file。" }
    ]
  },

  "sense": {
    core: "<strong>感官接收到的信息</strong>——感觉；也指「判断力、意义」。这三层都靠搭配分辨。",
    use: [
      "<b>a sense of</b>：……感（a sense of humour / direction / responsibility）。",
      "<b>make sense</b>：讲得通；<b>make sense of</b>：理解、弄懂。",
      "<b>in a sense</b>：在某种意义上（= in one way）。"
    ],
    colloc: [
      ["a sense of", "……感"],
      ["make sense", "讲得通"],
      ["make sense of", "理解"],
      ["in a sense", "在某种意义上"]
    ],
    collocNote: "make sense 是「有道理」（主语是事），make sense of 是「弄懂」（主语是人）：The sentence makes sense / I can't make sense of the sentence。差一个 of，主客正好颠倒。",
    confuse: [
      { w: "feeling", diff: "feeling 偏情绪与身体感受（a feeling of sadness）；sense 可以是判断力、意义，抽象层更多。" },
      { w: "meaning", diff: "meaning 是内容上的「意思」；sense 在 in a sense 里是「角度、意义层面」。" }
    ],
    quiz: [
      { q: "I couldn't make sense <code>______</code> his explanation.",
        opts: ["of", "from", "with", "out"], a: 0, kind: "搭配",
        why: "「弄懂」是 <b>make sense of sth</b>，of 引出被理解的对象。make sense 单独用时是「有道理」，不能带宾语；from、with、out 都不构成这个短语（make out 才是「辨认出」）。" },
      { q: "make sense 与 make sense of 的分工是：",
        opts: ["前者主语是「事」，表示讲得通；后者主语是「人」，表示弄懂",
               "两者完全同义",
               "前者主语必须是人",
               "后者不能带宾语"], a: 0, kind: "辨析",
        why: "The plan makes sense（这计划说得通）／I can make sense of the plan（我能看懂这计划）。B 错；C 正好相反；D 错，make sense of 必须带宾语。" }
    ]
  },

  "sensitive": {
    core: "<strong>能感知细微变化</strong>——敏感的；也可指「体贴、易受伤」。",
    use: [
      "<b>be sensitive to</b>：对……敏感（sensitive to light / criticism）。",
      "<b>a sensitive issue</b>：敏感话题（易引发争议）。",
      "<b>sensitive data</b>：敏感数据（需保护）——技术与合规语境常用。"
    ],
    colloc: [
      ["sensitive to", "对……敏感"],
      ["a sensitive issue", "敏感话题"],
      ["sensitive data", "敏感数据"],
      ["highly sensitive", "高度敏感"]
    ],
    collocNote: "sensitive 与 sensible 形近义远：sensitive 是「敏感」，sensible 是「明智的、合情理的」。这一对是词汇题的常客，靠词尾分辨：-tive 是「能感受」，-ble 是「可被接受」。",
    confuse: [
      { w: "sensible", diff: "sensible 是「明智的」（a sensible decision）；sensitive 是「敏感的」。拼写只差几个字母。" },
      { w: "susceptible", diff: "susceptible 是「易受影响的」，偏被动易感（susceptible to colds）；sensitive 更中性，也含「体贴」义。" }
    ],
    quiz: [
      { q: "Her skin is very sensitive <code>______</code> sunlight.",
        opts: ["to", "for", "with", "at"], a: 0, kind: "搭配",
        why: "「对……敏感」固定用 <b>be sensitive to</b>。for 表目的、with 表伴随、at 表目标，都不能与 sensitive 组成这个意思。" },
      { q: "sensitive 与 sensible 的差别是：",
        opts: ["sensitive 是「敏感的」；sensible 是「明智的」",
               "sensible 是「敏感的」",
               "两者完全同义",
               "sensitive 只能形容皮肤"], a: 0, kind: "辨析",
        why: "a sensitive person 是心思细腻的人，a sensible person 是办事明理的人——两个完全不同的评价。B 正好反了；C 错；D 错，还能说 sensitive issue、sensitive data。" }
    ]
  },

  "sentence": {
    core: "<strong>一句话</strong>——语法里的句子；法律语境里是「判决」。同一个词，两个场景。",
    use: [
      "<b>be sentenced to</b>：被判处（sentenced to five years）。",
      "<b>a life sentence</b>：无期徒刑。",
      "语法义：<b>a simple / complex sentence</b>（简单句、复合句）。"
    ],
    colloc: [
      ["be sentenced to", "被判处"],
      ["a life sentence", "无期徒刑"],
      ["pass sentence", "宣判"],
      ["a simple sentence", "简单句"]
    ],
    collocNote: "sentence 作动词只用于「判刑」，固定搭配 be sentenced to + 刑期。说「判他罚款」不能用 sentence him a fine，要用 fine him——这是法律英语里的一条硬规矩。",
    confuse: [
      { w: "verdict", diff: "verdict 是陪审团或法官的「裁决」（有罪／无罪），sentence 是随后的「量刑」。" },
      { w: "judgment", diff: "judgment 可指判决，也指判断力；sentence 专指刑罚的宣判。" }
    ],
    quiz: [
      { q: "He was sentenced <code>______</code> three years in prison.",
        opts: ["to", "for", "with", "at"], a: 0, kind: "搭配",
        why: "「被判处……刑」固定用 <b>be sentenced to</b>，to 引出刑期。for 会读成「因为某罪判刑」（sentenced for fraud），与刑期搭配时用 to。" },
      { q: "sentence 与 verdict 的差别是：",
        opts: ["verdict 是有罪无罪的裁决；sentence 是随后的量刑",
               "sentence 由陪审团作出",
               "两者完全同义",
               "verdict 只能用于民事案件"], a: 0, kind: "辨析",
        why: "先有 verdict（guilty），后有 sentence（five years）。B 错，量刑由法官作出；C 错；D 错，刑事民事都用 verdict。" }
    ]
  },

  "separate": {
    core: "<strong>把连在一起的分开</strong>——分开、隔开；形容词是「分开的、不同的」。",
    use: [
      "<b>separate A from B</b>：把 A 与 B 分开。",
      "<b>separate into</b>：分成（separate into groups）。",
      "读音随词性变：动词 /ˈsepəreɪt/，形容词 /ˈseprət/——重音与词尾都不同。"
    ],
    colloc: [
      ["separate from", "与……分开"],
      ["separate into", "分成"],
      ["keep separate", "分开保存"],
      ["a separate issue", "另一个问题"]
    ],
    collocNote: "separate 作动词与形容词读音不同：动词重音在前、词尾读 /reɪt/；形容词词尾读 /rət/。听力里靠这一点分辨词性，阅读里靠位置分辨。",
    confuse: [
      { w: "divide", diff: "divide 是把整体切成几份（divide the cake into six）；separate 是把原本在一起的东西分开（separate the two teams）。" },
      { w: "split", diff: "split 强调「裂开、劈开」，含断裂感（split the log）；separate 只是分开，不必破坏。" }
    ],
    quiz: [
      { q: "The teacher separated the class <code>______</code> four groups.",
        opts: ["into", "in", "to", "with"], a: 0, kind: "搭配",
        why: "「分成几组」用 <b>separate into</b>，into 表示进入某种划分结果。in 表位置；to 表方向；with 表伴随，都不能表示「分成」。" },
      { q: "separate 与 divide 的差别是：",
        opts: ["separate 把在一起的东西分开；divide 把整体切成几份",
               "divide 更口语",
               "两者完全同义",
               "separate 只能用于人"], a: 0, kind: "辨析",
        why: "separate the two teams 是把两队分开（都还完整）；divide the cake into six 是把整体切开。B 错，divide 同样常用；C 错；D 错，separate waste 也常见。" }
    ]
  },

  "sequence": {
    core: "<strong>先后顺序</strong>——一步接一步，不能打乱。",
    use: [
      "<b>in sequence</b>：按顺序。",
      "<b>a sequence of events</b>：一连串事件——叙事、调查里常用。",
      "生物学：<b>gene sequence</b>（基因序列）。"
    ],
    colloc: [
      ["in sequence", "按顺序"],
      ["a sequence of", "一连串"],
      ["the sequence of events", "事件的先后"],
      ["gene sequence", "基因序列"]
    ],
    collocNote: "sequence 与 series 不同：sequence 强调「先后次序」（顺序不能换），series 强调「同类一串」（可以并列）。所以 in sequence 是「按顺序」，a series of 是「一系列」。",
    confuse: [
      { w: "series", diff: "series 是同类事物的一串，彼此并列；sequence 强调先后，换顺序就变意思。" },
      { w: "order", diff: "order 也指顺序，但还可指命令、订单；sequence 专指相继的顺序。" }
    ],
    quiz: [
      { q: "The film tells the story <code>______</code> sequence.",
        opts: ["in", "on", "at", "by"], a: 0, kind: "搭配",
        why: "「按顺序」用 <b>in sequence</b>，与 in order 同构。on、at、by 都不能与 sequence 组成这个意思——这类「in + 抽象名词」表方式的短语要整块记。" },
      { q: "sequence 与 series 的差别是：",
        opts: ["sequence 强调先后次序；series 强调同类并列的一串",
               "series 强调先后",
               "两者完全同义",
               "sequence 只能用于基因"], a: 0, kind: "辨析",
        why: "the sequence of events 换了顺序就说不通；a series of lectures 是并列的几场。B 反了；C 错；D 错，sequence 也用于电影镜头、操作步骤。" }
    ]
  },

  "series": {
    core: "<strong>同类事物的连续一串</strong>——系列。彼此并列，按序排列。",
    use: [
      "<b>a series of</b>：一系列（a series of tests）——series 单复数同形。",
      "<b>a TV series</b>：电视剧（可数，但形式不变）。",
      "电学 <b>in series</b>：串联。"
    ],
    colloc: [
      ["a series of", "一系列"],
      ["a TV series", "电视剧"],
      ["in series", "串联"],
      ["a lecture series", "系列讲座"]
    ],
    collocNote: "series 单复数同形：one series / two series，不能写 serieses。谓语看 of 后面的名词，但整体常作单数：A series of tests was carried out。",
    confuse: [
      { w: "sequence", diff: "sequence 强调先后次序；series 强调同类并列的一串。" },
      { w: "succession", diff: "succession 强调一个接一个、不间断（in quick succession），含紧凑感。" }
    ],
    quiz: [
      { q: "A series of experiments <code>______</code> carried out last year.",
        opts: ["was", "were", "are", "have"], a: 0, kind: "语法",
        why: "a series of + 复数名词作主语时，整体视为单数，谓语用 was。这一题的关键是「a series」是中心词，of 短语只是修饰。B 会被 of 后面的复数名词带偏。" },
      { q: "series 与 sequence 的差别是：",
        opts: ["series 是同类并列的一串；sequence 强调先后次序",
               "sequence 是同类并列的一串",
               "两者完全同义",
               "series 只能用于电视"], a: 0, kind: "辨析",
        why: "a series of lectures 几场讲座可以调换顺序；the sequence of events 一换就讲不通。B 反了；C 错；D 错，series 还用于实验、文章、电路。" }
    ]
  },

  "serious": {
    core: "<strong>不轻浮</strong>——认真、严重。中文要按所修饰的对象分开译。",
    use: [
      "<b>a serious problem / injury / threat</b>：严重的问题、重伤、严重威胁（不是「严肃的」）。",
      "<b>be serious about</b>：对……认真（serious about changing career）。",
      "<b>be serious about doing</b>：认真要做某事。"
    ],
    colloc: [
      ["a serious problem", "严重的问题"],
      ["be serious about", "对……认真"],
      ["a serious threat", "严重威胁"],
      ["serious injury", "重伤"]
    ],
    collocNote: "serious 修饰「问题、伤害、威胁」时是「严重」，修饰「人、态度」时是「认真」。一律译成「严肃」会把 a serious injury 译成「严肃的伤」——这是中式英语的典型。",
    confuse: [
      { w: "severe", diff: "severe 指程度剧烈或惩罚严厉（severe pain / severe punishment），不带「认真」义。" },
      { w: "earnest", diff: "earnest 是「真诚热切」，偏态度恳切（an earnest young man），不含「严重」义。" }
    ],
    quiz: [
      { q: "She is serious <code>______</code> becoming a doctor.",
        opts: ["about", "on", "in", "for"], a: 0, kind: "搭配",
        why: "「认真对待、真心想做」用 <b>be serious about</b>，about 引出对象。on、in、for 都不能与 serious 组成这个意思。" },
      { q: "serious 与 severe 的差别是：",
        opts: ["serious 可指「严重」也可指人「认真」；severe 只指程度剧烈或惩罚严厉",
               "severe 可以指人认真",
               "两者完全同义",
               "serious 只能修饰问题"], a: 0, kind: "辨析",
        why: "a serious student 是「认真的学生」，a severe student 讲不通；severe pain 是剧痛，serious pain 也说得通但语感不同。B 错；C 错；D 错，serious 还能修饰 injury、threat、attempt。" }
    ]
  },
  "serve": {
    core: "<strong>为别人提供</strong>——服务、供应、服役。核心是「为某个对象做事」，对象常省略。",
    use: [
      "<b>serve sb / serve sb sth</b>：为某人服务／给某人端上（serve the guests / serve him tea）。",
      "<b>serve as</b>：充当、起…作用（The room serves as a study）。",
      "<b>serve on</b>：在（委员会、陪审团）任职；<b>serve time</b>：服刑。"
    ],
    colloc: [
      ["serve as", "充当"],
      ["serve the community", "服务社区"],
      ["serve on a jury", "担任陪审员"],
      ["serve time", "服刑"]
    ],
    collocNote: "serve 与 service 不同：serve 是动词「为…服务／端上」，service 是名词「服务」；而 service 作动词是「维修保养」（service the car），不是「为…服务」。",
    confuse: [
      { w: "provide", diff: "provide 的宾语是「被提供的东西」（provide food）；serve 的宾语是「服务对象」（serve the guests）。" },
      { w: "supply", diff: "supply 是批量供应物资（supply water to the city）；serve 的范围更宽，也可指「服役、任职」。" }
    ],
    quiz: [
      { q: "The old barn now serves <code>______</code> a museum.",
        opts: ["as", "for", "like", "to"], a: 0, kind: "搭配",
        why: "「充当、起…作用」用 <b>serve as</b>。for 表目的、like 是介词「像」、to 表方向，都不能与 serve 组成「作为」这个意思。" },
      { q: "serve 与 service 的差别是：",
        opts: ["serve 是动词「为…服务」；service 作动词是「维修保养」",
               "service 是动词「为…服务」",
               "两者完全同义",
               "serve 只能用于餐厅"], a: 0, kind: "辨析",
        why: "serve customers 是服务顾客，service the car 是保养汽车——两个词作动词时意思不重合。B 正好反了；C 错；D 错，serve as 还表示「充当」。" }
    ]
  },

  "service": {
    core: "<strong>服务</strong>——名词；作动词是「维修保养」。",
    use: [
      "不可数：<b>customer service</b>（客户服务）；<b>be of service to sb</b>（对某人有帮助）。",
      "可数：<b>a service</b>（一次服务）、<b>public services</b>（公共服务）、服务业用复数。",
      "动词：<b>service the car</b>（保养汽车）、<b>service the debt</b>（按期付息）——不是「服务顾客」。"
    ],
    colloc: [
      ["customer service", "客户服务"],
      ["be of service", "有帮助"],
      ["public services", "公共服务"],
      ["service the car", "保养汽车"]
    ],
    collocNote: "service 作动词是「保养、维修」（service the car），不能写成 service customers——这是中国学生最常见的动词误用。要表示「为客户服务」用 serve customers。",
    confuse: [
      { w: "serve", diff: "serve 是「为…服务」的动词；service 名词是「服务」，动词是「保养」。" },
      { w: "maintenance", diff: "maintenance 是保养这个工作或状态（regular maintenance），名词；service 可作动词。" }
    ],
    quiz: [
      { q: "The car needs to be <code>______</code> every 10,000 kilometres.",
        opts: ["serviced", "served", "service", "servicing"], a: 0, kind: "语法",
        why: "「保养汽车」用动词 service 的被动式 <b>be serviced</b>。served 是 serve 的过去分词，意思是「被服务」，与汽车保养不符；service 原形不能作被动；servicing 是现在分词，缺助动词。" },
      { q: "service 作动词时的意思是：",
        opts: ["维修保养", "为…服务", "供应", "服役"], a: 0, kind: "语义",
        why: "service the car 是「保养汽车」，service the debt 是「按期还息」。B 是 serve 的意思，service 作动词没有「服务顾客」这一义；C、D 也都是 serve 的义项。" }
    ]
  },

  "session": {
    core: "<strong>坐下来的一段时间</strong>——会期、一场会议、一节课。",
    use: [
      "<b>in session</b>：正在开会／开庭（The court is in session）。",
      "<b>a training session</b>：一场培训；<b>a question-and-answer session</b>：问答环节。",
      "也指「学期的一段」或「一届会议」（the next session）。"
    ],
    colloc: [
      ["in session", "正在开会"],
      ["a training session", "一场培训"],
      ["a session of", "……的一次会议"],
      ["the next session", "下一届会议"]
    ],
    collocNote: "session 与 meeting 不同：meeting 是一次「聚集」，session 是一段「坐下来进行的时间」——议会开一次会可以有好几场 session，健身课也叫 a session。",
    confuse: [
      { w: "meeting", diff: "meeting 更通用，指一次会面或会议；session 强调「进行中的那段时间」，可指会议、培训、诊疗。" },
      { w: "conference", diff: "conference 是正式大会，多天、多人；session 只是其中一场或一段。" }
    ],
    quiz: [
      { q: "The court is now <code>______</code> session.",
        opts: ["in", "on", "at", "under"], a: 0, kind: "搭配",
        why: "固定说法 <b>in session</b>，表示「正在开会／开庭」。on、at、under 都不能与 session 组成这个意思——与 in progress 同属「in + 抽象名词」表进行。" },
      { q: "session 与 meeting 的差别是：",
        opts: ["meeting 是一次聚集；session 是一段进行中的时间",
               "session 指短期会面",
               "两者完全同义",
               "meeting 只用于法庭"], a: 0, kind: "辨析",
        why: "一场培训是 a training session（有起止时间的一段）；一次碰头是 a meeting。B 错；C 错；D 错，meeting 用于各种场合。" }
    ]
  },

  "set": {
    core: "<strong>把…放到该在的位置</strong>——动词；名词是「一套」；形容词是「固定的」。",
    use: [
      "<b>set the table</b>：摆餐具；<b>set fire to</b>：放火烧。",
      "<b>set off</b>：出发、引爆；<b>set up</b>：建立、安排；<b>set aside</b>：留出、搁置。",
      "<b>a set of</b>：一套（a set of rules）；<b>set</b> 形容词：固定的（a set menu）。"
    ],
    colloc: [
      ["set the table", "摆餐具"],
      ["a set of", "一套"],
      ["set off", "出发／引爆"],
      ["set up", "建立"]
    ],
    collocNote: "set 是英语里义项最多的动词之一：set the table（摆）、set the price（定）、set a record（创）、set off（出发／引爆）、set up（建立）。靠宾语与介词判断，不要只记「设置」。",
    confuse: [
      { w: "put", diff: "put 只是「放」，通用而中性；set 含「摆好、安排妥当」的意味（set the table）。" },
      { w: "lay", diff: "lay 是「平放」，也可说 lay the table（摆桌），但 lay 还有「下蛋、铺设」义，且要接宾语。" }
    ],
    quiz: [
      { q: "They set <code>______</code> at dawn for the mountains.",
        opts: ["off", "up", "aside", "in"], a: 0, kind: "搭配",
        why: "「出发」用 <b>set off</b>（set out 也同义，但不在选项里）。set up 是「建立」，set aside 是「留出」，set in 是「（雨季等）开始」——四个短语方向全不同。" },
      { q: "set 与 put 的差别是：",
        opts: ["set 含「摆好、安排妥当」；put 只是「放」",
               "put 更强调安排",
               "两者完全同义",
               "set 只能用于餐桌"], a: 0, kind: "辨析",
        why: "set the table 是摆好餐具（有目的、成套）；put the plate on the table 只是放上去。B 反了；C 错；D 错，set a record、set a price 都是它。" }
    ]
  },

  "settle": {
    core: "<strong>落定</strong>——安顿、定居、解决。都含「停稳、定下来」。",
    use: [
      "<b>settle down</b>：安顿下来、安定下来（也可指「结婚安定」）。",
      "<b>settle a dispute / a bill</b>：解决纠纷、结账。",
      "<b>settle in / into</b>：安顿进、适应（settle into a routine）。"
    ],
    colloc: [
      ["settle down", "安顿下来"],
      ["settle a dispute", "解决纠纷"],
      ["settle a bill", "结账"],
      ["settle into", "适应、进入"]
    ],
    collocNote: "settle 的三条线都从「落定」来：坐下安顿（settle down）、把事情定下来（settle the matter）、定居（settle in a city）。多与 down / in / into 连用。",
    confuse: [
      { w: "solve", diff: "solve 只指「求解、解决」问题（solve the problem），不含「安顿、定居」；settle 两者兼有。" },
      { w: "resolve", diff: "resolve 是正式地「解决（冲突）、下决心」，语气更硬；settle 更日常，可指「了结、结账」。" }
    ],
    quiz: [
      { q: "After graduation she settled <code>______</code> a small town near her parents.",
        opts: ["in", "on", "at", "to"], a: 0, kind: "搭配",
        why: "「安顿在、定居于」用 <b>settle in + 地点</b>。settle on 是「选定」（settle on a plan），settle at 不用于地点，to 与 settle 不构成这个意思。" },
      { q: "settle 与 solve 的差别是：",
        opts: ["settle 既可指解决也可指安顿定居；solve 只指解决问题",
               "solve 更口语",
               "两者完全同义",
               "settle 只能用于纠纷"], a: 0, kind: "辨析",
        why: "solve the problem 是解出问题；settle in the city 是定居，solve in the city 讲不通。B 错；C 错；D 错，settle a bill 是结账。" }
    ]
  },

  "severe": {
    core: "<strong>程度剧烈、态度严厉</strong>——比 serious 更偏客观的强度与惩罚。",
    use: [
      "<b>severe weather / pain / damage</b>：恶劣天气、剧痛、严重破坏。",
      "<b>severe punishment / criticism</b>：严厉惩罚、猛烈批评。",
      "<b>be severe on / with sb</b>：对某人严厉（The judge was severe on him）。"
    ],
    colloc: [
      ["severe weather", "恶劣天气"],
      ["severe pain", "剧痛"],
      ["severe punishment", "严厉惩罚"],
      ["be severe on", "对……严厉"]
    ],
    collocNote: "severe 与 serious 不同：serious 可指人「认真」（a serious student），severe 不能；severe 指程度（severe pain）或态度严厉（severe penalty），语感更冷、更客观。",
    confuse: [
      { w: "serious", diff: "serious 可修饰人表「认真」，也可指「严重」；severe 只指程度或严厉，不指人的态度认真。" },
      { w: "strict", diff: "strict 多指规则、要求严格（strict rules / a strict teacher）；severe 可指天气、疼痛、惩罚的程度。" }
    ],
    quiz: [
      { q: "The region was hit by <code>______</code> weather last winter.",
        opts: ["severe", "strict", "hard", "sharply"], a: 0, kind: "搭配",
        why: "「恶劣天气」的固定说法是 <b>severe weather</b>。strict 只修饰规则、人；hard 修饰 weather 不自然（hard winter 有，但 weather 不用）；sharply 是副词，不能修饰名词。" },
      { q: "severe 与 serious 的差别是：",
        opts: ["severe 指程度剧烈或严厉；serious 还可指人「认真」",
               "serious 不能指程度",
               "两者完全同义",
               "severe 只能修饰天气"], a: 0, kind: "辨析",
        why: "a serious student 是认真的学生，a severe student 讲不通；a serious injury 与 a severe injury 都可，但 severe 更强调程度。B 错；C 错；D 错，severe pain、severe criticism 都常见。" }
    ]
  },

  "shade": {
    core: "<strong>挡掉阳光的那片阴</strong>——阴凉处；也可指色调、细微差别。",
    use: [
      "<b>in the shade</b>：在阴凉处。",
      "<b>a shade of</b>：一种（颜色深浅）；<b>shades of meaning</b>：意义的细微差别。",
      "<b>shade ... from</b>：遮挡（shade your eyes from the sun）。"
    ],
    colloc: [
      ["in the shade", "在阴凉处"],
      ["a shade of", "一种（色调）"],
      ["shades of meaning", "意义的细微差别"],
      ["shade from", "遮挡……免受"]
    ],
    collocNote: "shade 与 shadow 不同：shade 是「避开阳光的阴凉地」（in the shade，不可数），shadow 是物体投下的「影子轮廓」（a shadow，可数）。",
    confuse: [
      { w: "shadow", diff: "shadow 是具体的影子形状（cast a shadow）；shade 是「不被太阳晒」的那片空间。" },
      { w: "shelter", diff: "shelter 是遮蔽处、避难所（take shelter），多指躲风雨；shade 只针对阳光。" }
    ],
    quiz: [
      { q: "We sat <code>______</code> the shade of a large tree.",
        opts: ["in", "on", "at", "under"], a: 0, kind: "搭配",
        why: "固定说法 <b>in the shade</b>（在阴凉处），与 in the sun 相对。under 会与 under the tree（在树下）混淆，但 the shade 前用 in。on、at 都不合。" },
      { q: "shade 与 shadow 的差别是：",
        opts: ["shade 是避光的阴凉地；shadow 是物体投下的影子轮廓",
               "shadow 是不可数的",
               "两者完全同义",
               "shade 只能指颜色"], a: 0, kind: "辨析",
        why: "in the shade of the tree 是躲到树荫里；cast a shadow 是投下影子（有形状）。B 错；C 错；D 错，shade 还指色调（a shade of blue）。" }
    ]
  },

  "shadow": {
    core: "<strong>物体投出的轮廓</strong>——影子。只有形状，没有温度。",
    use: [
      "<b>cast a shadow</b>：投下影子。",
      "<b>in the shadow of</b>：在…的阴影下（也可指「受…笼罩」）。",
      "<b>without a shadow of a doubt</b>：毫无疑问（固定短语）。"
    ],
    colloc: [
      ["cast a shadow", "投下影子"],
      ["in the shadow of", "在……的阴影下"],
      ["without a shadow of a doubt", "毫无疑问"],
      ["shadows lengthen", "影子变长（天色渐晚）"]
    ],
    collocNote: "shadow 是可数的「影子」（a shadow），shade 是不可数的「阴凉」（in the shade）。「站在树荫里」说 in the shade of the tree；说 in the shadow 则强调被影子笼罩（也常引喻「笼罩」。）",
    confuse: [
      { w: "shade", diff: "shade 是避光的阴凉空间；shadow 是投下的具体影子形状。" },
      { w: "silhouette", diff: "silhouette 是逆光下的黑色剪影（轮廓），常指人或物的整体外形；shadow 是物体挡住光形成的投影。" }
    ],
    quiz: [
      { q: "Without a shadow <code>______</code> doubt, he is the best candidate.",
        opts: ["of", "in", "on", "for"], a: 0, kind: "搭配",
        why: "固定表达 <b>without a shadow of a doubt</b>（毫无疑问），两个 of 都不能省。这是整块记的短语，介词一换就散架。" },
      { q: "shadow 与 shade 的差别是：",
        opts: ["shadow 是投下的影子；shade 是避光的阴凉处",
               "shade 是可数的影子",
               "两者完全同义",
               "shadow 只能指夜晚"], a: 0, kind: "辨析",
        why: "a shadow 可以数（two shadows on the wall）；the shade 指空间（sit in the shade）。B 反了；C 错；D 错，白天也有影子。" }
    ]
  },
  "shake": {
    core: "<strong>来回摇</strong>——抖动、握手、动摇。",
    use: [
      "<b>shake hands with sb</b>：与某人握手——hands 必须复数。",
      "<b>shake one's head</b>：摇头（表否定）；<b>shake off</b>：抖掉、摆脱。",
      "<b>be shaken by</b>：被…震动（情绪、信念）。"
    ],
    colloc: [
      ["shake hands", "握手"],
      ["shake one's head", "摇头"],
      ["shake off", "抖掉／摆脱"],
      ["be shaken by", "被……震动"]
    ],
    collocNote: "shake hands 里 hands 必须复数（双方各一只手合握），不能说 shake hand。shake one's head 是否定，nod 是肯定——阅读动作描写常靠这个判断态度。",
    confuse: [
      { w: "tremble", diff: "tremble 是「发抖」，多因冷、恐惧、虚弱，不及物；shake 可主动摇，也可及物（shake the bottle）。" },
      { w: "shiver", diff: "shiver 是「打哆嗦」，专指寒冷或恐惧引起的短促颤抖，不及物。" }
    ],
    quiz: [
      { q: "She shook <code>______</code> with the visiting professor.",
        opts: ["hands", "hand", "her hands", "the hands"], a: 0, kind: "语法",
        why: "「握手」固定说 <b>shake hands (with sb)</b>，hands 用复数且不加冠词。shake hand 不成词组；her hands 会变成「摇她自己的手」；the hands 多此一举。" },
      { q: "shake 与 tremble 的差别是：",
        opts: ["shake 可主动摇、可及物；tremble 是发抖，不及物",
               "tremble 更常用作及物",
               "两者完全同义",
               "shake 只能用于手"], a: 0, kind: "辨析",
        why: "shake the bottle 是「摇瓶子」；The child trembled with fear 是「吓得发抖」，不能带宾语。B 反了；C 错；D 错，shake one's head、shake the ground 都成立。" }
    ]
  },

  "shame": {
    core: "<strong>羞愧</strong>——这个情绪；也可指「丢人的事」或「可惜」。",
    use: [
      "<b>a sense of shame</b>：羞耻感；<b>be ashamed of</b>（形容词）：对…羞愧。",
      "<b>What a shame!</b>：真可惜（= What a pity）。",
      "<b>put sb to shame</b>：使某人相形见绌；<b>shame sb into doing</b>：使某人羞愧而做。"
    ],
    colloc: [
      ["a sense of shame", "羞耻感"],
      ["What a shame", "真可惜"],
      ["put sb to shame", "使某人相形见绌"],
      ["be ashamed of", "对……感到羞愧"]
    ],
    collocNote: "shame（名词）与 ashamed（形容词）不同：feel shame 是感到羞耻，be ashamed of 是「对…羞愧」——不能说 be shame of。shame 作动词是「使羞愧」。",
    confuse: [
      { w: "embarrassment", diff: "embarrassment 是「尴尬」，程度轻，多指不自在；shame 更重，涉及自我否定。" },
      { w: "pity", diff: "pity 是「可惜、怜悯」，What a pity 与 What a shame 同义；pity 另有「同情」义。" }
    ],
    quiz: [
      { q: "He was deeply ashamed <code>______</code> his behaviour.",
        opts: ["of", "for", "at", "with"], a: 0, kind: "搭配",
        why: "「对…感到羞愧」用形容词结构 <b>be ashamed of</b>，of 不能省也不能换成 for、at、with。名词 shame 才用于 feel shame about / at sth。" },
      { q: "shame 与 embarrassment 的差别是：",
        opts: ["shame 是羞耻，程度更重、涉及自我否定；embarrassment 只是尴尬不自在",
               "embarrassment 更重",
               "两者完全同义",
               "shame 只能指丢人的事"], a: 0, kind: "辨析",
        why: "在众人面前说错话是 embarrassment；做了违背良心的事才是 shame。B 反了；C 错；D 错，shame 还指「羞愧」的情绪和「可惜」（What a shame）。" }
    ]
  },

  "shape": {
    core: "<strong>外形</strong>——形状；作动词是「塑造」。",
    use: [
      "<b>in the shape of</b>：呈…的形状（a gift in the shape of money）。",
      "<b>out of shape</b>：变形、走样；也指「身体状态不好」。",
      "<b>shape up</b>：成形、改进；<b>in good shape</b>：状况良好。"
    ],
    colloc: [
      ["in the shape of", "呈……的形状"],
      ["out of shape", "变形／状态差"],
      ["shape up", "成形／改进"],
      ["in good shape", "状况良好"]
    ],
    collocNote: "shape 与 form 不同：shape 指可见的外轮廓（round shape）；form 更抽象（form of government / in the form of）。in the shape of 与 in the form of 常可互换，但 the form of the letter 是「信的形式」，不是「形状」。",
    confuse: [
      { w: "form", diff: "form 更抽象，指形式、形态（a form of energy）；shape 是眼看得见的外轮廓。" },
      { w: "figure", diff: "figure 指体形、数字、人物（a slim figure / a public figure），不泛指形状。" }
    ],
    quiz: [
      { q: "The swimming pool is built <code>______</code> the shape of a heart.",
        opts: ["in", "of", "at", "on"], a: 0, kind: "搭配",
        why: "固定结构 <b>in the shape of</b>（呈…形状），in 表示「以某种样态」。of 只出现在 a shape of 这种所有格结构里，不与 in 组合成这个短语；at、on 都不合。" },
      { q: "shape 与 form 的差别是：",
        opts: ["shape 指可见的外轮廓；form 更抽象，指形式、形态",
               "form 指外轮廓",
               "两者完全同义",
               "shape 只能作名词"], a: 0, kind: "辨析",
        why: "a heart-shaped cake 说的是轮廓（shape）；a form of government 是抽象形式（form）。B 反了；C 错；D 错，shape a policy 是动词「塑造」。" }
    ]
  },

  "share": {
    core: "<strong>把一份分开</strong>——分享、分担、共有；也可指「股份」。",
    use: [
      "<b>share sth with sb</b>：与某人分享（share the news with friends）。",
      "<b>share in</b>：分担（share in the cost）、共享（share in the profits）。",
      "<b>a share of</b>：一份、份额；<b>market share</b>：市场份额。"
    ],
    colloc: [
      ["share with", "与……分享"],
      ["share in", "分担／共享"],
      ["a fair share", "应得的一份"],
      ["market share", "市场份额"]
    ],
    collocNote: "share 与 divide 不同：share 强调「一起用、分着享用」（share the pizza），divide 强调「切开分开」（divide into halves）。share a room 是「共用一间房」，不是「把房间分开」。",
    confuse: [
      { w: "divide", diff: "divide 是「切开、划分」，结果各归各的；share 是「分着用、共同拥有」。" },
      { w: "spare", diff: "spare 是「腾出、让出」（spare time / spare a seat），不含「共有」义。" }
    ],
    quiz: [
      { q: "Employees <code>______</code> in the company's profits through a bonus scheme.",
        opts: ["share", "spare", "divide", "split"], a: 0, kind: "搭配",
        why: "「分担、共享」用 <b>share in sth</b>，in 引出所共享的东西。spare 是「腾出」，与 in 不搭；divide、split 都表示「切分」，不能带 in 表示「参与分配」。" },
      { q: "share 与 divide 的差别是：",
        opts: ["share 是分着用、共同拥有；divide 是切开划分，各归各的",
               "divide 更强调一起用",
               "两者完全同义",
               "share 只能用于金钱"], a: 0, kind: "辨析",
        why: "share a room 是两人同住一间（都还完整）；divide the room into two 是把它隔成两半。B 反了；C 错；D 错，share an idea、share a taxi 都常见。" }
    ]
  },

  "sharp": {
    core: "<strong>锋利</strong>——物理上的「快」；抽象义是「陡、急剧、鲜明」。",
    use: [
      "<b>a sharp knife / pencil</b>：锋利的刀、尖铅笔。",
      "<b>a sharp rise / drop / turn</b>：急剧上升、陡降、急转弯。",
      "<b>at 8 o'clock sharp</b>：整八点；<b>keep a sharp eye on</b>：密切关注。"
    ],
    colloc: [
      ["a sharp rise", "急剧上升"],
      ["sharp contrast", "鲜明对比"],
      ["at eight sharp", "整八点"],
      ["a sharp turn", "急转弯"]
    ],
    collocNote: "sharp 的抽象义都是「角度大、变化陡、感知强」：sharp rise（陡）、sharp contrast（鲜明）、sharp turn（急转）。翻译时要换词，不能一律译「锋利」。",
    confuse: [
      { w: "acute", diff: "acute 是「尖锐的、敏锐的」，也指「急性的」（acute pain）；sharp 更口语，还可指整点、急剧。" },
      { w: "keen", diff: "keen 是「敏锐、热衷」（a keen sense of smell / keen on sport）；sharp 更强调刀刃般的「利」。" }
    ],
    quiz: [
      { q: "Prices rose <code>______</code> last month.",
        opts: ["sharply", "sharp", "sharpen", "sharpness"], a: 0, kind: "语法",
        why: "修饰动词 rose 要用副词 <b>sharply</b>（急剧地）。sharp 是形容词，不能修饰动词；sharpen 是动词；sharpness 是名词。" },
      { q: "sharp 与 acute 的差别是：",
        opts: ["sharp 更口语，可指急剧、整点；acute 偏正式，也指「急性的」",
               "acute 只能形容声音",
               "两者完全同义",
               "sharp 只能形容刀"], a: 0, kind: "辨析",
        why: "a sharp rise 是「陡升」，at eight sharp 是「整八点」，acute 都不能用；acute pain 是「急性疼痛」，acute sense 是「敏锐的感觉」。B 错；C 错；D 错，sharp turn、sharp contrast 很常见。" }
    ]
  },

  "shift": {
    core: "<strong>一段一段地换</strong>——轮班、转变、移动。",
    use: [
      "<b>the night shift</b>：夜班；<b>work in shifts</b>：轮班工作。",
      "<b>a shift in</b>：…的转变（a shift in public opinion）。",
      "<b>shift ... to</b>：把…移到（shift the blame to sb）。"
    ],
    colloc: [
      ["the night shift", "夜班"],
      ["a shift in", "……的转变"],
      ["shift the blame", "推卸责任"],
      ["shift focus", "转移重点"]
    ],
    collocNote: "shift 的「班」与「转变」都含「挪动、换位」：shift the blame 是「推卸」，shift focus 是「转移重点」，a shift in policy 是「政策转向」。",
    confuse: [
      { w: "change", diff: "change 是一般变化，最通用；shift 更强调「位置或方向的挪动、转移」，也指具体的班次。" },
      { w: "transfer", diff: "transfer 是「调动、转移」（transfer money / staff），偏正式与行政；shift 更口语，可指转变。" }
    ],
    quiz: [
      { q: "There has been a marked shift <code>______</code> public opinion against the plan.",
        opts: ["in", "on", "of", "at"], a: 0, kind: "搭配",
        why: "「在…方面的转变」用 <b>a shift in sth</b>，in 引出发生变化的领域（in public opinion / in policy）。on 用于 opinion on sth（对某事的看法），但 shift 后不用；of、at 都不合。" },
      { q: "shift 与 change 的差别是：",
        opts: ["shift 强调位置或方向的挪动、转移；change 是一般变化",
               "change 不能表示转变",
               "两者完全同义",
               "shift 只能指班次"], a: 0, kind: "辨析",
        why: "shift the blame to sb 是把责任挪到别人身上；shift 还可指具体的班（night shift）。B 错；C 错；D 错，shift focus 也是它。" }
    ]
  },

  "shine": {
    core: "<strong>自己有光</strong>——发光；及物时是「把…擦亮」。",
    use: [
      "不及物：<b>The sun is shining.</b>（太阳在发光）。",
      "及物：<b>shine your shoes</b>（擦亮皮鞋）——过去式 shined，表「擦亮」。",
      "<b>shine through</b>：显现出来；<b>shine a light on</b>：把光打向、揭示。"
    ],
    colloc: [
      ["the sun shines", "太阳照耀"],
      ["shine your shoes", "擦亮皮鞋"],
      ["shine a light on", "照亮／揭示"],
      ["shine through", "显现出来"]
    ],
    collocNote: "shine 的过去式两种：shone 指「发光」（The moon shone）；shined 指「擦亮」（He shined his shoes）。这是语法细节题会考的。",
    confuse: [
      { w: "polish", diff: "polish 是「打磨擦亮」，强调擦的动作和光亮结果（polish the floor）；shine 作「擦亮」义就是使发亮。" },
      { w: "glitter", diff: "glitter 是「闪烁」，碎光闪闪（stars glitter），不及物且不含擦亮。" }
    ],
    quiz: [
      { q: "The moon <code>______</code> brightly over the lake last night.",
        opts: ["shone", "shined", "shine", "shining"], a: 0, kind: "语法",
        why: "「发光」义的过去式是 <b>shone</b>（不规则变化）。shined 只用于「擦亮」（He shined his shoes）。shine 是原形，时态不符；shining 是现在分词，不能单独作谓语。" },
      { q: "shine 与 polish 的差别是：",
        opts: ["shine 侧重「发光、擦亮」的结果；polish 侧重打磨的动作与过程",
               "polish 只能形容太阳",
               "两者完全同义",
               "shine 只作名词"], a: 0, kind: "辨析",
        why: "The sun shines 是「太阳发光」；polish the floor 是「打磨地板」，要出力、有工序。B 错；C 错；D 错，shine 是动词（shine a light）。" }
    ]
  },

  "shortage": {
    core: "<strong>短缺</strong>——供给满足不了需求。",
    use: [
      "<b>a shortage of</b>：…的短缺（a shortage of water）。",
      "<b>food / labour / housing shortage</b>：粮食、劳动力、住房短缺。",
      "<b>be short of</b>（形容词短语）：缺——不能说 be shortage of。"
    ],
    colloc: [
      ["a shortage of", "……的短缺"],
      ["food shortage", "粮食短缺"],
      ["labour shortage", "劳动力短缺"],
      ["be short of", "缺少"]
    ],
    collocNote: "shortage（名词）与 short of（形容词短语）结构不同：a shortage of water / be short of water。不能说 be shortage of，也不能说 a short of water。",
    confuse: [
      { w: "lack", diff: "lack 是「缺乏」，可作名词也可作动词（lack evidence），语气更泛；shortage 指供给量上的「不够」。", },
      { w: "scarcity", diff: "scarcity 是「稀缺」，经济学术语（scarcity of resources），比 shortage 更学术。" }
    ],
    quiz: [
      { q: "The region is facing a serious shortage <code>______</code> clean water.",
        opts: ["of", "in", "for", "with"], a: 0, kind: "搭配",
        why: "固定结构 <b>a shortage of sth</b>，of 引出短缺的东西。与 be short of 同源，介词都是 of。in、for、with 都不合。" },
      { q: "shortage 与 short of 的用法区别是：",
        opts: ["shortage 是名词，前有 a 后用 of；short of 是形容词短语，前有 be",
               "两者可以互换",
               "shortage 只能用于水",
               "short of 后不能带宾语"], a: 0, kind: "语法",
        why: "a shortage of water（名词）／be short of water（形容词）。B 错，写 be shortage of 就是错的；C 错；D 错，short of 后面正需要宾语。" }
    ]
  },
  "shortcoming": {
    core: "<strong>没达到标准的地方</strong>——缺点、不足。可数，常作复数。",
    use: [
      "<b>the shortcomings of sth</b>：…的缺点（常用复数）。",
      "<b>a minor shortcoming</b>：小缺点。",
      "近义替换：<b>drawback / weakness / fault</b>。"
    ],
    colloc: [
      ["the shortcomings of", "……的缺点"],
      ["a minor shortcoming", "小缺点"],
      ["overcome shortcomings", "克服缺点"],
      ["merits and shortcomings", "优缺点"]
    ],
    collocNote: "shortcoming 与 shortage 开头一样但无关：shortcoming 是「缺点」（可数，a shortcoming），shortage 是「短缺」（a shortage of）。两者不要混。",
    confuse: [
      { w: "drawback", diff: "drawback 是不利条件、缺点，多指事物或方案的不足（the drawback of the plan）；shortcoming 多指人、制度、方法上的欠缺。" },
      { w: "weakness", diff: "weakness 是弱点，也可指「虚弱、软弱」；shortcoming 更偏「没达到应有标准」。" }
    ],
    quiz: [
      { q: "The report lists the main <code>______</code> of the current system.",
        opts: ["shortcomings", "shortages", "shortfalls", "shortcoming"], a: 0, kind: "语义",
        why: "「缺点」是 <b>shortcoming</b>，main 列出多条，用复数 shortcomings。shortages 是「短缺」，shortfalls 是「缺口、差额」，都不是「缺点」；单数 shortcoming 与 main…of the system 的多条语义不合。" },
      { q: "shortcoming 与 shortage 的差别是：",
        opts: ["shortcoming 是缺点；shortage 是短缺",
               "shortage 是缺点",
               "两者完全同义",
               "shortcoming 不可数"], a: 0, kind: "辨析",
        why: "the shortcomings of the system 是「制度的缺点」；a shortage of food 是「食品短缺」。B 反了；C 错；D 错，shortcoming 可数（a shortcoming）。" }
    ]
  },

  "shot": {
    core: "<strong>一次发射、一次尝试</strong>——打一枪是一 shot，试一次也是一 shot。",
    use: [
      "<b>give it a shot</b>：试一试（= try）；<b>a shot at</b>：争夺…的机会。",
      "<b>a flu shot</b>：流感疫苗针；<b>a shot of</b>：一小杯（酒）。",
      "<b>like a shot</b>：立刻、毫不犹豫（口语）。"
    ],
    colloc: [
      ["give it a shot", "试一试"],
      ["a shot at", "……的机会"],
      ["a flu shot", "流感疫苗"],
      ["like a shot", "立刻"]
    ],
    collocNote: "shot 与 shoot 不同：shoot 是动词（shoot a goal），shot 是它的过去式，也是名词。a shot at the title 是「夺冠的机会」，不是「打冠军一枪」。",
    confuse: [
      { w: "attempt", diff: "attempt 是「尝试」，中性、正式（an attempt to do）；shot 口语，常带「机会」义。" },
      { w: "try", diff: "try 可作动词或名词（have a try），最口语；shot 更口语化，多用于 Give it a shot。" }
    ],
    quiz: [
      { q: "She was not <code>______</code> a shot at the final, but she trained hard.",
        opts: ["given", "give", "giving", "gave"], a: 0, kind: "语法",
        why: "被动语态 <b>be given a shot</b>（被给一次机会），用过去分词 given。give 是原形，被动中不能用；giving、gave 都不能构成被动结构。" },
      { q: "shot 与 shoot 的关系是：",
        opts: ["shoot 是动词，shot 是它的过去式和名词",
               "shot 是动词",
               "两者完全同义",
               "shoot 只是名词"], a: 0, kind: "辨析",
        why: "He shot the ball（过去式）／a shot at goal（名词）。B 错，shot 可作动词的过去式但不作原形动词；C 错；D 错，shoot 也是动词原形（shoot the ball）。" }
    ]
  },

  "shoulder": {
    core: "<strong>肩膀</strong>——也指「用肩扛」、承担责任。",
    use: [
      "<b>on one's shoulders</b>：在肩上；<b>shoulder to shoulder</b>：并肩。",
      "<b>shoulder the blame / responsibility</b>：承担责任。",
      "<b>a shoulder to cry on</b>：可以依靠的人。"
    ],
    colloc: [
      ["shoulder the blame", "承担责任"],
      ["shoulder to shoulder", "并肩"],
      ["on one's shoulders", "由……承担"],
      ["a shoulder to cry on", "可依靠的人"]
    ],
    collocNote: "shoulder 作动词是「承担」（shoulder the blame），不是「耸肩」——「耸肩」是 shrug。这两个词不要混。",
    confuse: [
      { w: "bear", diff: "bear 是「承受、忍受」（bear the pain），更通用；shoulder 强调「把重量扛在肩上」，形象感强。" },
      { w: "shrug", diff: "shrug 是「耸肩」，动作词；shoulder 作动词是「承担」。" }
    ],
    quiz: [
      { q: "He refused to shoulder the <code>______</code> for the failure.",
        opts: ["blame", "blames", "blaming", "blamed"], a: 0, kind: "搭配",
        why: "固定搭配 <b>shoulder the blame</b>（承担责任），blame 不可数，用单数。blames 是动词第三人称；blaming、blamed 是分词形态，都不能直接作 the 的宾语。" },
      { q: "shoulder 与 shrug 的差别是：",
        opts: ["shoulder 作动词是「承担」；shrug 是「耸肩」",
               "shrug 能指承担",
               "两者完全同义",
               "shoulder 只能作名词"], a: 0, kind: "辨析",
        why: "shoulder the blame 是承担责任；shrug one's shoulders 是耸耸肩。B 错；C 错；D 错，shoulder 作动词的「承担」义很常见。" }
    ]
  },

  "shout": {
    core: "<strong>大声喊</strong>——不是说话。",
    use: [
      "<b>shout at sb</b>：冲某人吼（带怒气）；<b>shout to sb</b>：向远处喊。",
      "<b>shout out</b>：大声喊出。",
      "<b>a shout</b>：一声喊（可数）。"
    ],
    colloc: [
      ["shout at", "冲……吼"],
      ["shout to", "向远处喊"],
      ["shout out", "大声喊出"],
      ["a shout of joy", "一声欢呼"]
    ],
    collocNote: "shout at 与 shout to 不同：at 对人生气，to 让对方听见（距离远）。介词换了，态度就变了。",
    confuse: [
      { w: "cry", diff: "cry 是「哭泣」，也可指「呼喊」（cry for help），但多指喊出声；shout 是「大声喊」，不含哭。" },
      { w: "yell", diff: "yell 是「大叫」，美式口语，语气比 shout 更尖。" }
    ],
    quiz: [
      { q: "The mother told the children not to shout <code>______</code> each other.",
        opts: ["at", "to", "with", "for"], a: 0, kind: "搭配",
        why: "「冲某人大声吼」用 <b>shout at sb</b>，带怒气。shout to 是「向远处喊人」，不含责怪；with 表伴随；for 表目的（shout for help）。题意是别冲对方吼，用 at。" },
      { q: "shout at 与 shout to 的差别是：",
        opts: ["shout at 冲人生气吼；shout to 向远处喊让对方听见",
               "两者完全同义",
               "shout to 更生气",
               "shout at 只能用于狗"], a: 0, kind: "辨析",
        why: "He shouted at me 是发火；He shouted to me 是隔着街喊我（我可能听不清）。B 错；C 反了；D 错，人、孩子都能用。" }
    ]
  },

  "show": {
    core: "<strong>让人看见</strong>——展示；也可指一场演出。",
    use: [
      "<b>show sb sth / show sth to sb</b>：把…给某人看。",
      "<b>show off</b>：炫耀；<b>show up</b>：出现、露面。",
      "<b>a show</b>：演出、节目；<b>show that…</b>：表明（研究、数据）。"
    ],
    colloc: [
      ["show off", "炫耀"],
      ["show up", "出现／露面"],
      ["a TV show", "电视节目"],
      ["show that", "表明"]
    ],
    collocNote: "show 与 demonstrate 不同：show 通用，可直接跟人（show me the map）；demonstrate 更正式，多指「演示、证明」（demonstrate the technique / demonstrate that）。",
    confuse: [
      { w: "display", diff: "display 是「陈列、展示」（display the paintings），物为主；show 可以主动给人看，也可指演出。" },
      { w: "demonstrate", diff: "demonstrate 是「演示、证明」，更正式；也指「示威」（demonstrate against the plan）。" }
    ],
    quiz: [
      { q: "The results show <code>______</code> the new drug reduces pain significantly.",
        opts: ["that", "what", "which", "whether"], a: 0, kind: "语法",
        why: "后面是完整的陈述句（主谓齐全），用 <b>show that</b> 引导宾语从句。what 要在从句里充当成分；which 需要有选项范围；whether 表「是否」，与句意不符。" },
      { q: "show 与 demonstrate 的差别是：",
        opts: ["show 通用、直接；demonstrate 更正式，多指演示、证明",
               "demonstrate 更口语",
               "两者完全同义",
               "show 只能作名词"], a: 0, kind: "辨析",
        why: "show me how to do it 是随口；demonstrate the method 是正式演示。demonstrate 还可指游行示威。B 反了；C 错；D 错，show me 是动词。" }
    ]
  },

  "shrink": {
    core: "<strong>变小、缩水</strong>——也可指「退缩」。",
    use: [
      "不及物：<b>The sweater shrank in the wash.</b>",
      "<b>shrink from</b>：退缩、不愿面对（shrink from responsibility）。",
      "名词 <b>a shrink</b>：心理医生（口语）。"
    ],
    colloc: [
      ["shrink from", "退缩、回避"],
      ["shrink by", "缩了……"],
      ["shrink to", "缩到……"],
      ["shrink away", "缩回去"]
    ],
    collocNote: "shrink 的过去式是 shrank、过去分词 shrunk（不是 shrinked）。另一条线 shrink from danger 是「退缩」，与「缩水」同源：往后退。",
    confuse: [
      { w: "contract", diff: "contract 是「收缩」，也指「签合同」，偏正式技术（metal contracts when cooled）；shrink 更日常。" },
      { w: "condense", diff: "condense 是「浓缩」，多指液体、气体体积或文章精简（condense the report）；shrink 指物体大小变小。" }
    ],
    quiz: [
      { q: "She did not shrink <code>______</code> the difficult task.",
        opts: ["from", "off", "out", "away"], a: 0, kind: "搭配",
        why: "「退缩、回避」用 <b>shrink from sth</b>。away 只出现在 shrink away（往后退），后不接宾语；off、out 都不能与 shrink 构成「回避」义。" },
      { q: "下面哪一句的过去式正确？",
        opts: ["The shirt shrank after washing.", "The shirt shrink after washing.",
               "The shirt shrinked after washing.", "The shirt has shrank after washing."], a: 0, kind: "语法",
        why: "shrink 的三态是 shrink–shrank–shrunk。A 用 shrank 正确；B 缺时态；C 的 shrinked 是错误形式；D 的 has 后要接过去分词 shrunk，不能用 shrank。" }
    ]
  },

  "shrug": {
    core: "<strong>耸耸肩</strong>——表示不知道、不在乎。",
    use: [
      "<b>shrug one's shoulders</b>：耸肩。",
      "<b>shrug off</b>：不以为意、轻描淡写地打发（shrug off criticism）。",
      "<b>with a shrug</b>：耸耸肩（状语）。"
    ],
    colloc: [
      ["shrug one's shoulders", "耸肩"],
      ["shrug off", "对……不以为意"],
      ["with a shrug", "耸耸肩"],
      ["shrug away", "甩开"]
    ],
    collocNote: "shrug off 是「不把…当回事」，不是「抖掉」——shrug off criticism 是耸耸肩把批评甩开。",
    confuse: [
      { w: "sigh", diff: "sigh 是「叹气」，发声音、表无奈；shrug 是「耸肩」，动作、不出声。" },
      { w: "nod", diff: "nod 是「点头」，表同意；shrug 表不知或不在乎。" }
    ],
    quiz: [
      { q: "The minister shrugged <code>______</code> the criticism and carried on.",
        opts: ["off", "out", "away", "up"], a: 0, kind: "搭配",
        why: "「对…不以为意」用 <b>shrug off</b>。shrug away 是「甩开、抖掉」（实物），不接抽象批评；out、up 都不能与 shrug 组成这个意思。" },
      { q: "shrug 与 sigh 的差别是：",
        opts: ["shrug 是耸肩（动作）；sigh 是叹气（出声）",
               "sigh 是耸肩",
               "两者完全同义",
               "shrug 只能作名词"], a: 0, kind: "辨析",
        why: "He shrugged and said nothing 是耸肩不说话；She sighed with relief 是松了口气——一个不出声、一个出声。B 反了；C 错；D 错，shrug 是动词（shrug his shoulders）。" }
    ]
  },

  "shut": {
    core: "<strong>关上</strong>——与 close 同义，更口语、更强调动作。",
    use: [
      "<b>shut the door</b>：关门；<b>shut down</b>：关停（工厂、系统）。",
      "<b>shut up</b>：闭嘴（不礼貌）。",
      "<b>be shut</b>：关着（The shop is shut）。"
    ],
    colloc: [
      ["shut down", "关停"],
      ["shut up", "闭嘴"],
      ["shut the door", "关门"],
      ["shut off", "关掉（供水、电源）"]
    ],
    collocNote: "shut 与 close 同义：shut 更口语、动作感更强；close 更正式，也用于抽象（close a meeting）。管道短语 shut down / shut off 只能用 shut。",
    confuse: [
      { w: "close", diff: "close 更正式，可指结束（close the meeting）；shut 更口语，强调「合上」。而 shut down、shut off 是固定短语，用 shut 更自然。" },
      { w: "lock", diff: "lock 是「上锁」，不一定关上；shut 只是关上，不一定锁。" }
    ],
    quiz: [
      { q: "The plant shut <code>______</code> last year because of falling demand.",
        opts: ["down", "off", "up", "in"], a: 0, kind: "搭配",
        why: "「（工厂）关停」用 <b>shut down</b>。shut off 是「关掉水电」，shut up 是「闭嘴」，shut in 是「把…关在里面」，四者方向不同。" },
      { q: "shut 与 close 的差别是：",
        opts: ["shut 更口语、强调动作；close 更正式，也用于结束会议",
               "close 更口语",
               "两者完全同义",
               "shut 只能用于门"], a: 0, kind: "辨析",
        why: "Shut the door 是随口说的；close the meeting 是正式结束；shut down 是关停。B 反了；C 错；D 错，shut one's eyes、shut down 都常见。" }
    ]
  },
  "shy": {
    core: "<strong>怕生、不敢往前</strong>——害羞；shy of 还有「不足」。",
    use: [
      "<b>be shy of sb / of doing</b>：怕…、不愿…（shy of speaking in public）。",
      "<b>be shy of + 数量</b>：还差、不足（just shy of 40）。",
      "<b>shy away from</b>：回避（shy away from the question）。"
    ],
    colloc: [
      ["be shy of", "怕……／差一点到"],
      ["shy away from", "回避"],
      ["just shy of", "差点不到"],
      ["a shy smile", "腼腆的笑"]
    ],
    collocNote: "shy away from 是「回避某事」，不是「害羞地走开」；be shy of 数量是「差点不到」（just shy of $1 million），这两个义项在阅读里比「害羞」更常见。",
    confuse: [
      { w: "timid", diff: "timid 是「胆怯」，更偏害怕、缺乏勇气；shy 偏「怕生、腼腆」，不一定胆小。" },
      { w: "introverted", diff: "introverted 是「内向」，性格类型描述，中性；shy 带「不自在」的意味。" }
    ],
    quiz: [
      { q: "The company is still shy <code>______</code> its sales target for the year.",
        opts: ["of", "off", "from", "at"], a: 0, kind: "搭配",
        why: "「差一点不到」用 <b>be shy of + 数量/目标</b>，of 不能换。off、from、at 都不能与 shy 组成「不足」义——这个用法和「害羞」无关。" },
      { q: "shy 与 timid 的差别是：",
        opts: ["shy 偏怕生、腼腆；timid 偏胆怯、缺乏勇气",
               "timid 更常用作褒义",
               "两者完全同义",
               "shy 只能形容孩子"], a: 0, kind: "辨析",
        why: "a shy smile 是腼腆的笑；a timid animal 是胆小的动物（易受惊）。B 错，timid 常带贬义；C 错；D 错，成人也 shy。" }
    ]
  },

  "sight": {
    core: "<strong>看见</strong>——也可指「看到的东西、景象」。",
    use: [
      "<b>at first sight</b>：初见时；<b>lose sight of</b>：看不见、忘记。",
      "<b>catch sight of</b>：看见（一眼瞥见）。",
      "<b>a sight</b>：景象（可数）；<b>sightseeing</b>：观光。"
    ],
    colloc: [
      ["at first sight", "初见时"],
      ["catch sight of", "看见"],
      ["lose sight of", "看不见／忘记"],
      ["a tourist sight", "旅游景点"]
    ],
    collocNote: "sight 与 view 不同：sight 是「被看见」的东西或行为（catch sight of），view 是「从某处看到的视野、观点」（a view of the lake / in my view）。",
    confuse: [
      { w: "view", diff: "view 是从某处看到的景象或看法（in my view）；sight 是看见的动作或被看见的景象。" },
      { w: "scene", diff: "scene 是「现场、场面」（the scene of the crime）；sight 更偏「看到的东西」，也可指视力。" }
    ],
    quiz: [
      { q: "I caught sight <code>______</code> her just as she was leaving.",
        opts: ["of", "for", "at", "in"], a: 0, kind: "搭配",
        why: "固定短语 <b>catch sight of</b>（看见），of 不能省。lose sight of 也同构。for、at、in 都不能与 sight 组成这个意思。" },
      { q: "sight 与 view 的差别是：",
        opts: ["sight 是看见的动作或所见之物；view 是从某处看到的视野或看法",
               "view 是看见的动作",
               "两者完全同义",
               "sight 只能指视力"], a: 0, kind: "辨析",
        why: "catch sight of 是「瞥见」（动作）；a fine view of the valley 是「从这儿看出去的风景」；in my view 是「在我看来」。B 错；C 错；D 错，sight 还指景点、景象。" }
    ]
  },

  "sign": {
    core: "<strong>标记</strong>——标志、征兆、签名。",
    use: [
      "<b>a sign of</b>：…的迹象（a sign of recovery）。",
      "<b>sign up for</b>：报名参加；<b>sign for</b>：签收。",
      "<b>sign the agreement</b>：签署协议。"
    ],
    colloc: [
      ["a sign of", "……的迹象"],
      ["sign up for", "报名参加"],
      ["sign for", "签收"],
      ["a road sign", "路牌"]
    ],
    collocNote: "sign 与 signal 不同：sign 是静态的「标志、征兆」（a road sign / a sign of stress），signal 是「发出的信号」（a signal to start）。一个是标志牌，一个是信号。",
    confuse: [
      { w: "signal", diff: "signal 是发出的信号（可数，a signal），也可作动词「示意」；sign 是标志牌、迹象、签名。" },
      { w: "mark", diff: "mark 是「记号、分数、痕迹」（a question mark / full marks）；sign 更偏「指示性标记」。" }
    ],
    quiz: [
      { q: "There are signs <code>______</code> recovery in the housing market.",
        opts: ["of", "for", "in", "at"], a: 0, kind: "搭配",
        why: "「…的迹象」用 <b>a sign of sth</b>，of 引出所显示的内容。for 会读成「给…的牌子」；in、at 都不构成这个意思。" },
      { q: "sign 与 signal 的差别是：",
        opts: ["sign 是静态的标志、征兆；signal 是发出的信号",
               "signal 是路牌",
               "两者完全同义",
               "sign 只能指签名"], a: 0, kind: "辨析",
        why: "a road sign 是立在路边的牌子；a signal to start 是发出的出发信号（灯、声音、手势）。B 反了；C 错；D 错，sign 还指征兆、标记。" }
    ]
  },

  "signal": {
    core: "<strong>发出的信号</strong>——可数；作动词是「示意、标志着」。",
    use: [
      "<b>send / give a signal</b>：发信号。",
      "<b>signal to sb to do</b>：示意某人做。",
      "<b>signal that…</b>：表明、预示着（This signals a change）。"
    ],
    colloc: [
      ["send a signal", "发信号"],
      ["signal to", "向……示意"],
      ["signal that", "表明"],
      ["a warning signal", "警告信号"]
    ],
    collocNote: "signal 作动词是「标志着、预示」（This signals a change），比 show 正式，且常指「发出一个明确信号」。",
    confuse: [
      { w: "sign", diff: "sign 是标志、征兆，静态；signal 是「发出来的信号」，可指灯、声、手势，也作动词。" },
      { w: "gesture", diff: "gesture 是「手势、姿态」，多指肢体动作；signal 可以是任何形式的信号（电、声、光）。" }
    ],
    quiz: [
      { q: "The officer signaled <code>______</code> us to stop.",
        opts: ["to", "for", "at", "with"], a: 0, kind: "搭配",
        why: "「向某人示意」用 <b>signal to sb to do</b>，to 引出对象。for 表目的；at 表目标点；with 表工具，都不能与 signal 组成这个结构。" },
      { q: "signal 与 sign 的差别是：",
        opts: ["signal 是发出的信号，可作动词「示意」；sign 是标志、征兆",
               "sign 是发出的信号",
               "两者完全同义",
               "signal 只能作名词"], a: 0, kind: "辨析",
        why: "a traffic signal 是红绿灯（发出信号）；a sign 是路牌、迹象。B 反了；C 错；D 错，signal to sb 就是动词。" }
    ]
  },

  "significant": {
    core: "<strong>分量够重、值得注意</strong>——重要的、显著的。",
    use: [
      "<b>a significant difference / increase</b>：显著差异、明显增长。",
      "<b>be significant for</b>：对…有重要意义。",
      "<b>it is significant that…</b>：值得注意的是。"
    ],
    colloc: [
      ["a significant difference", "显著差异"],
      ["a significant increase", "明显增长"],
      ["be significant for", "对……有意义"],
      ["it is significant that", "值得注意的是"]
    ],
    collocNote: "significant 与 important 不同：significant 更偏「统计上、客观上值得注意」（a significant difference），important 偏「重要程度」。论文里 significant 常指显著性。",
    confuse: [
      { w: "important", diff: "important 是「重要」，偏价值判断；significant 偏「显著、值得注意」，可用于数据与统计。" },
      { w: "considerable", diff: "considerable 是「相当大的」，偏数量、程度（a considerable sum）；significant 偏「有意义、显著」。" }
    ],
    quiz: [
      { q: "The study found a statistically <code>______</code> difference between the two groups.",
        opts: ["significant", "important", "serious", "considerable"], a: 0, kind: "搭配",
        why: "「统计上显著」固定说 <b>statistically significant</b>。important 是「重要」，不用于统计学术语；serious 偏严重；considerable 偏数量大。这一题考的是学术语境的固定搭配。" },
      { q: "significant 与 important 的差别是：",
        opts: ["significant 偏「显著、值得注意」，可用于数据；important 偏「重要」的价值判断",
               "important 可用于统计显著",
               "两者完全同义",
               "significant 只能修饰数字"], a: 0, kind: "辨析",
        why: "a significant difference 是「有显著性差异」（a statistically significant difference）；an important difference 是「重要的差别」，语气不同。B 错；C 错；D 错，significant for sb 也常见。" }
    ]
  },

  "silence": {
    core: "<strong>没有声音</strong>——这个状态；也可指一段沉默。",
    use: [
      "<b>in silence</b>：沉默地（They walked in silence）。",
      "<b>break the silence</b>：打破沉默。",
      "<b>a moment of silence</b>：默哀；<b>dead silence</b>：死一般的寂静。"
    ],
    colloc: [
      ["in silence", "沉默地"],
      ["break the silence", "打破沉默"],
      ["a moment of silence", "默哀"],
      ["dead silence", "死寂"]
    ],
    collocNote: "silence 是名词，silent 是形容词：in silence（状语）与 keep silent（表语）。不能说 in silent，也不能说 keep silent 变 keep silence。",
    confuse: [
      { w: "quiet", diff: "quiet 是「安静、不吵」，偏环境；silence 是「没有声音」这个状态，也可指沉默不语。" },
      { w: "calm", diff: "calm 是「平静」，偏情绪与风浪；silence 只讲声音。" }
    ],
    quiz: [
      { q: "They walked home <code>______</code> silence after the meeting.",
        opts: ["in", "at", "with", "on"], a: 0, kind: "搭配",
        why: "固定结构 <b>in silence</b>（沉默地），in 表状态，与 in tears、in anger 同类。at、with、on 都不能与 silence 组成这个状语。" },
      { q: "silence 与 silent 的词性分工是：",
        opts: ["silence 是名词（in silence）；silent 是形容词（keep silent）",
               "silent 是名词",
               "两者完全同义",
               "silence 只能指「沉默」"], a: 0, kind: "语法",
        why: "in silence 中要名词作介词宾语；keep silent 中 silent 作形容词补语。B 反了；C 错；D 错，silence 也指「寂静、一段无声的时间」。" }
    ]
  },

  "silent": {
    core: "<strong>不出声的</strong>——沉默的、无声的。",
    use: [
      "<b>keep / remain silent</b>：保持沉默。",
      "<b>silent film</b>：默片；<b>the silent majority</b>：沉默的大多数。",
      "<b>be silent on</b>：对…不加说明（The report is silent on costs）。"
    ],
    colloc: [
      ["keep silent", "保持沉默"],
      ["a silent film", "默片"],
      ["the silent majority", "沉默的大多数"],
      ["be silent on", "对……避而不谈"]
    ],
    collocNote: "silent 与 quiet 不同：silent 是「零声音」（silent film / keep silent），quiet 是「声音小、不吵」（a quiet room）。a silent room 是「一点声都没有」，a quiet room 是「很安静」。",
    confuse: [
      { w: "quiet", diff: "quiet 是「安静、不吵」，程度较轻；silent 是「完全不出声」。" },
      { w: "mute", diff: "mute 是「哑的、静音的」（a mute button），偏设备或生理；silent 是「不出声」。" }
    ],
    quiz: [
      { q: "The report was strangely silent <code>______</code> the cost of the plan.",
        opts: ["on", "of", "for", "at"], a: 0, kind: "搭配",
        why: "「对…未作说明、避而不谈」用 <b>be silent on sth</b>。of、for、at 都不能与 silent 组成这个意思。这句是阅读里常见的评价句。" },
      { q: "silent 与 quiet 的差别是：",
        opts: ["silent 是完全不出声；quiet 是声音小、不吵",
               "quiet 是完全不出声",
               "两者完全同义",
               "silent 只能形容人"], a: 0, kind: "辨析",
        why: "a silent film 是默片（没有声音）；a quiet street 是安静的街（仍有人车声）。B 反了；C 错；D 错，silent room、silent majority 都常见。" }
    ]
  },

  "silly": {
    core: "<strong>傻气、不明智</strong>——语气轻，不是骂人。",
    use: [
      "<b>a silly mistake / question</b>：愚蠢的错误、傻问题。",
      "<b>it is silly of sb to do</b>：某人做…很傻。",
      "<b>don't be silly</b>：别傻了（口语，多含亲昵）。"
    ],
    colloc: [
      ["a silly mistake", "愚蠢的错误"],
      ["a silly question", "傻问题"],
      ["it is silly of sb", "某人真傻"],
      ["don't be silly", "别傻了"]
    ],
    collocNote: "silly 与 stupid 程度不同：silly 是「犯傻、可笑」，语气轻、常用在 It was silly of me；stupid 是「愚蠢」，骂人重得多。",
    confuse: [
      { w: "stupid", diff: "stupid 是「愚蠢的」，语气重、带侮辱；silly 轻，常用来自嘲或开玩笑。" },
      { w: "foolish", diff: "foolish 是「不明智的」，偏书面（a foolish decision）；silly 更口语、更轻。" }
    ],
    quiz: [
      { q: "It was silly <code>______</code> me to leave my keys in the car.",
        opts: ["of", "for", "to", "with"], a: 0, kind: "语法",
        why: "「某人做某事真傻」用 <b>it is silly of sb to do</b>，of 引出评价的对象（人）。for 用于「对某人来说做某事如何」（it is important for me to…）；to、with 都不合。" },
      { q: "silly 与 stupid 的差别是：",
        opts: ["silly 语气轻，可自嘲；stupid 语气重，带侮辱",
               "stupid 更轻",
               "两者完全同义",
               "silly 只能形容孩子"], a: 0, kind: "辨析",
        why: "It was silly of me 是自嘲（我真是犯傻）；You're stupid 是骂人。B 反了；C 错；D 错，成人也会说 silly mistake。" }
    ]
  },
  "similar": {
    core: "<strong>像，但不是同一个</strong>——相似的。核心是「有共同点」，不是「完全相同」。",
    use: [
      "<b>be similar to</b>：与…相似，介词固定为 to。",
      "<b>be similar in</b>：在…方面相似（in size / in style）——in 引出相似的点。",
      "<b>similarly</b>：同样地（副词，写作里的衔接词）。"
    ],
    colloc: [
      ["be similar to", "与……相似"],
      ["be similar in", "在……方面相似"],
      ["a similar case", "类似的案例"],
      ["similarly", "同样地"]
    ],
    collocNote: "similar to 与 similar in 不同：similar to 引出比较对象（similar to mine），similar in 引出相似点（similar in size）。一个比「跟谁」，一个比「哪方面」。",
    confuse: [
      { w: "same", diff: "same 是「完全相同」，前面必须有 the（the same as）；similar 只是「像」，可以差不少。" },
      { w: "alike", diff: "alike 是表语形容词，只能后置（They look alike），不能作定语；similar 可放名词前。" }
    ],
    quiz: [
      { q: "The two designs are similar <code>______</code> size but different in colour.",
        opts: ["in", "to", "with", "at"], a: 0, kind: "搭配",
        why: "「在某方面相似」用 <b>be similar in sth</b>，in 引出相似点（size、style）；similar to 是「与…相似」，后面要接比较对象（similar to the old one）。这题的关键是别混这两个介词。" },
      { q: "similar 与 same 的差别是：",
        opts: ["similar 是「像」；same 是「完全相同」，前必加 the",
               "same 是「像」",
               "两者完全同义",
               "similar 只能形容东西"], a: 0, kind: "辨析",
        why: "the same size 是「尺寸一模一样」；similar in size 是「尺寸相近」。B 反了；C 错；D 错，similar opinions、similar conditions 都常见。" }
    ]
  },

  "simple": {
    core: "<strong>只有一层</strong>——简单的、朴素的。没有外加的东西。",
    use: [
      "<b>a simple question / a simple life</b>：简单问题、简朴生活。",
      "<b>it is simple to do</b>：做…很简单。",
      "语法术语：<b>the simple past / present</b>（一般过去时、一般现在时）。"
    ],
    colloc: [
      ["a simple question", "简单的问题"],
      ["a simple life", "简朴的生活"],
      ["simple to do", "容易做"],
      ["the simple past", "一般过去时"]
    ],
    collocNote: "simple 与 simplified 不同：simple 是「本来就简单」，simplified 是「被人简化过的」（simplified Chinese 简体中文）。a simple plan 与 a simplified plan 不是一回事。",
    confuse: [
      { w: "easy", diff: "easy 是「容易做到」，偏难度、偏主观；simple 是「不复杂、朴素」，偏结构。" },
      { w: "plain", diff: "plain 是「朴素无装饰」，也指「明白的」（in plain English）；simple 更偏结构简单。" }
    ],
    quiz: [
      { q: "The instructions are simple <code>______</code> follow.",
        opts: ["to", "for", "in", "with"], a: 0, kind: "搭配",
        why: "「做…很简单」用 <b>simple to do</b>，不定式 to 不能省。for 表对象（for beginners），不接动词原形；in、with 都不构成这个结构。" },
      { q: "simple 与 easy 的差别是：",
        opts: ["simple 是「不复杂、朴素」；easy 是「容易做到」，偏难度",
               "easy 更正式",
               "两者完全同义",
               "simple 只能用于句子"], a: 0, kind: "辨析",
        why: "a simple recipe 是「做法不复杂」（步骤少、材料少）；an easy recipe 是「做起来容易」。B 反了；C 错；D 错，simple life、simple question。" }
    ]
  },

  "simply": {
    core: "<strong>只有一个</strong>——仅仅；也可指「简单地、简直」。",
    use: [
      "<b>simply + 形容词</b>：简直、仅仅（simply impossible / simply a matter of time）。",
      "<b>put simply / to put it simply</b>：简单说。",
      "方式副词：<b>explain simply</b>（简单地解释）。"
    ],
    colloc: [
      ["simply put", "简单说"],
      ["simply because", "仅仅因为"],
      ["simply impossible", "简直不可能"],
      ["simply a question of", "只是个……的问题"]
    ],
    collocNote: "simply 有两个方向：一是「仅仅」（simply a coincidence = 只是巧合），二是加强语气「简直」（simply wonderful = 简直太棒了）。看语气分量判断，别一律译「简单地」。",
    confuse: [
      { w: "only", diff: "only 是「只有」，数量或范围上的限定；simply 是「不过是」，语气上淡化。" },
      { w: "just", diff: "just 更口语，还兼「刚刚、正好」；simply 更书面、语气更强。" }
    ],
    quiz: [
      { q: "She is not <code>______</code> a good teacher; she is an inspiration.",
        opts: ["simply", "simple", "simplest", "simplify"], a: 0, kind: "语法",
        why: "修饰后面的名词短语、表示「不仅仅是」要用副词 <b>simply</b>。simple 是形容词，不能修饰 a good teacher 这个名词短语；simplest 是最高级形容词；simplify 是动词。" },
      { q: "simply 的「仅仅」与「简直」怎么分？",
        opts: ["修饰名词短语时多为「仅仅」；修饰形容词表极大程度时是「简直」",
               "两者完全一样",
               "simply 只有「简单地」义",
               "simply 只能用在句首"], a: 0, kind: "语义",
        why: "simply a coincidence 是「只是巧合」（仅仅）；simply wonderful 是「简直太棒了」（简直）。B 错；C 错，方式义（explain simply）也存在；D 错。" }
    ]
  },

  "simulate": {
    core: "<strong>做出一个像真的</strong>——模拟。不是「假装」（那是 pretend）。",
    use: [
      "<b>simulate conditions / the effects</b>：模拟条件、模拟效果（研究、实验）。",
      "<b>simulate flight / conversation</b>：模拟飞行、模拟对话。",
      "名词 <b>simulation</b>：仿真、模拟；<b>simulator</b>：模拟器。"
    ],
    colloc: [
      ["simulate conditions", "模拟条件"],
      ["a flight simulator", "飞行模拟器"],
      ["simulate the effects", "模拟效果"],
      ["computer simulation", "计算机仿真"]
    ],
    collocNote: "simulate 与 pretend 不同：simulate 是「造一个真的系统或条件」用于研究、训练（simulate zero gravity）；pretend 是「假装」（pretend to be asleep）。一个是逼真系统，一个是嘴上不认。",
    confuse: [
      { w: "imitate", diff: "imitate 是「模仿」别人的样子或声音（imitate his accent）；simulate 是「复现一种条件或过程」。" },
      { w: "pretend", diff: "pretend 是「假装」，明知是假而装成真的；simulate 往往是为了研究而造出仿真环境。" }
    ],
    quiz: [
      { q: "The experiment <code>______</code> zero gravity to study bone loss in astronauts.",
        opts: ["simulated", "pretended", "imitated", "faked"], a: 0, kind: "语义",
        why: "科研中「模拟条件」用 <b>simulate</b>。pretend 是「假装」（pretend that…），不接条件作宾语这种用法；imitate 是「模仿」声音或动作；fake 是「伪造」，含欺骗意味。" },
      { q: "simulate 与 pretend 的差别是：",
        opts: ["simulate 是造出逼真的条件或系统；pretend 是假装，明知是假",
               "pretend 更科学",
               "两者完全同义",
               "simulate 只能用于飞行"], a: 0, kind: "辨析",
        why: "a flight simulator 是训练用的真实系统；The child pretended to be asleep 是装睡。B 反了；C 错；D 错，simulate conversation、simulate conditions 都常见。" }
    ]
  },

  "simultaneous": {
    core: "<strong>同一时刻</strong>——同时发生的。",
    use: [
      "<b>simultaneous interpretation</b>：同声传译（边说边译）。",
      "<b>be simultaneous with</b>：与…同时。",
      "数学：<b>simultaneous equations</b>（联立方程）。"
    ],
    colloc: [
      ["simultaneous interpretation", "同声传译"],
      ["simultaneous with", "与……同时"],
      ["simultaneous equations", "联立方程"],
      ["simultaneous release", "同步发布"]
    ],
    collocNote: "simultaneous 与 consecutive 别混：simultaneous 是「同时」（差不多一个时刻发生），consecutive 是「连续」（一个接一个不中断，three consecutive days）。时间表类题目里两个词都出现。",
    confuse: [
      { w: "concurrent", diff: "concurrent 是「并发、同时存在」，偏法律、计算机（concurrent sentences / concurrent processes）；simultaneous 更日常。" },
      { w: "consecutive", diff: "consecutive 是「连续的」，逐个相接；simultaneous 是「同刻的」，叠在一起。" }
    ],
    quiz: [
      { q: "<code>______</code> translation requires interpreters to speak while listening.",
        opts: ["Simultaneous", "Consecutive", "Simultaneousness", "Simulative"], a: 0, kind: "搭配",
        why: "「同声传译」固定说 <b>simultaneous interpretation</b>（或 simultaneous translation），特点是边听边译。consecutive 是「交替传译」（讲一段、译一段），与此句「speak while listening」矛盾；另两项是生造形式。" },
      { q: "simultaneous 与 consecutive 的差别是：",
        opts: ["simultaneous 是同时发生；consecutive 是逐个相接、连续不断",
               "consecutive 是同时",
               "两者完全同义",
               "simultaneous 只能形容人"], a: 0, kind: "辨析",
        why: "two simultaneous explosions 是两声同时的爆炸；three consecutive days 是连续三天。B 反了；C 错；D 错，simultaneous release、simultaneous equations 都常见。" }
    ]
  },

  "sincere": {
    core: "<strong>不掺杂念</strong>——真诚的。核心是「没有私心、不装」。",
    use: [
      "<b>a sincere apology / thanks</b>：真诚的道歉、感谢。",
      "<b>be sincere about (doing) sth</b>：对…是真心认真的。",
      "名词 <b>sincerity</b>；副词 <b>sincerely</b>（信件结尾 Yours sincerely）。"
    ],
    colloc: [
      ["a sincere apology", "真诚的道歉"],
      ["sincere thanks", "由衷的感谢"],
      ["be sincere about", "对……是真心"],
      ["in all sincerity", "完全真诚地"]
    ],
    collocNote: "sincere 与 honest 不同：honest 是「不说谎」（事实层面），sincere 是「不装、不掺假」（意图层面）。一句道歉可以 sincere（真心悔过）但其中仍有事实错误。",
    confuse: [
      { w: "honest", diff: "honest 关乎真假（He was honest about his mistakes）；sincere 关乎心意是否真诚。" },
      { w: "genuine", diff: "genuine 是「真的、非伪造」（genuine leather），也可指感情真实；sincere 专指人/态度真诚。" }
    ],
    quiz: [
      { q: "Please accept my <code>______</code> apologies for the delay.",
        opts: ["sincere", "honest", "sincerity", "genuine"], a: 0, kind: "搭配",
        why: "「诚挚的道歉」固定搭配 <b>sincere apologies</b>。honest 说「诚实」，修饰道歉不地道；sincerity 是名词，不能修饰 apologies；genuine 多修饰物（genuine leather），用于道歉不如 sincere 常见。" },
      { q: "sincere 与 honest 的差别是：",
        opts: ["sincere 关心意是否真，honest 关事实是否真",
               "honest 更偏感情",
               "两者完全同义",
               "sincere 只能修饰道歉"], a: 0, kind: "辨析",
        why: "a sincere apology 是「真心实意地道歉」；an honest answer 是「如实回答」。B 反了；C 错；D 错，sincere thanks、sincere friend 都常见。" }
    ]
  },

  "single": {
    core: "<strong>只有一个</strong>——单一的；也指「单身」。",
    use: [
      "<b>a single + 名词</b>：一个（强调只有一个）；否定句里加强语气（not a single mistake）。",
      "<b>single out</b>：挑出（single sb out for praise）。",
      "<b>single-handed</b>：独自（= alone）；<b>single parent</b>：单亲家长。"
    ],
    colloc: [
      ["not a single", "一个也没有"],
      ["single out", "挑出"],
      ["single parent", "单亲家长"],
      ["single-handed", "独自地"]
    ],
    collocNote: "single 作定语多是「唯一的一个」：not a single mistake = 一个错都没有——否定句里加强语气，别译成「单独」。要表「单独的」用 alone 或 on one's own。",
    confuse: [
      { w: "only", diff: "only 是「只有」，位置灵活（only one / only he）；single 强调「数量为一」，常带情感强调。" },
      { w: "sole", diff: "sole 是「唯一的」，正式，多指权利或责任（the sole owner）。" }
    ],
    quiz: [
      { q: "Not a <code>______</code> mistake was found in the whole report.",
        opts: ["single", "only", "sole", "one"], a: 0, kind: "搭配",
        why: "<b>not a single + 名词</b> 是加强否定的固定说法，意为「连一个…都没有」。only 不与 not a 连用加强；sole 多指法律上的「唯一」（sole owner）；one 在 not a one 里语法不通。" },
      { q: "single 与 only 的差别是：",
        opts: ["single 强调数量仅为一，常用于否定加强；only 是「只有」，位置灵活",
               "single 只能用于否定句",
               "两者完全同义",
               "only 不能作形容词"], a: 0, kind: "辨析",
        why: "not a single word 是「一个字都没有」；only two words 是「只有两个词」。B 错，a single room 是「单人间」；C 错；D 错，only child 是「独生子女」。" }
    ]
  },

  "sink": {
    core: "<strong>向下沉</strong>——下沉；也是厨房的「水槽」。",
    use: [
      "不及物：<b>The ship sank.</b>；及物：<b>sink the ship</b>（击沉）。",
      "<b>sink into</b>：陷入（sink into silence / despair）。",
      "名词 <b>kitchen sink</b>：厨房水槽（因为凹下去）。"
    ],
    colloc: [
      ["sink into", "陷入"],
      ["sink or swim", "成败在此一举"],
      ["kitchen sink", "厨房水槽"],
      ["sink below", "沉到……以下"]
    ],
    collocNote: "sink 的三态是 sink–sank–sunk（不是 sinked）。名词「水槽」与动词「下沉」同形：水槽就是「凹下去」的地方；a sinking feeling 是「不安的预感」。",
    confuse: [
      { w: "drop", diff: "drop 是「掉下」，可指物体自由落体（drop the key）；sink 是「沉入液体或陷下去」。" },
      { w: "descend", diff: "descend 是「下降」，正式，偏高度或谱系（descend the stairs）；sink 强调沉没或下陷。" }
    ],
    quiz: [
      { q: "The ship <code>______</code> to the bottom within minutes.",
        opts: ["sank", "sunk", "sink", "sinking"], a: 0, kind: "语法",
        why: "sink 的三态是 sink–sank–sunk，过去式用 <b>sank</b>。sunk 是过去分词，需配 have 或 be；sink 是原形，时态不合；sinking 是现在分词，不能单独作谓语。" },
      { q: "sink 与 drop 的差别是：",
        opts: ["sink 是沉入液体或下陷；drop 是掉下，可及物可不及物",
               "drop 只能用于液体",
               "两者完全同义",
               "sink 只能作名词"], a: 0, kind: "辨析",
        why: "The ship sank 是「沉没」；He dropped the keys 是「把钥匙掉了」（drop 有及物用法）。B 错；C 错；D 错，sink the ship 是动词「击沉」。" }
    ]
  },
  "site": {
    core: "<strong>地点</strong>——一块具体的地方；也指网站（a site）。",
    use: [
      "<b>a construction site</b>：工地；<b>the site of the battle</b>：战场遗址。",
      "<b>on site</b>：在现场；<b>a web site</b>：网站。",
      "作动词：<b>site the factory</b>（选址）——较正式。"
    ],
    colloc: [
      ["construction site", "建筑工地"],
      ["on site", "在现场"],
      ["the site of", "……的地点"],
      ["a web site", "网站"]
    ],
    collocNote: "site 与 sight 同音不同义：site 是地点（building site），sight 是看见/景象（catch sight of）。拼写只差一个字母，是词汇题常客。",
    confuse: [
      { w: "location", diff: "location 是地理上的「位置」，也指影视拍摄地（on location）；site 多指被使用的一块地（工地、遗址、站点）。" },
      { w: "spot", diff: "spot 是口语的「地点」，尤指小地方（a quiet spot）；site 更正式，偏功能性（work site）。" }
    ],
    quiz: [
      { q: "All equipment on the <code>______</code> must be checked daily.",
        opts: ["site", "sight", "cite", "seat"], a: 0, kind: "辨析",
        why: "「工地」是 <b>construction site</b>，句中说 on the site 指现场。sight 是「景象、视力」；cite 是动词「引用」；seat 是「座位」。四词同音或近形，靠语义和搭配区分。" },
      { q: "site 与 sight 的差别是：",
        opts: ["site 是地点；sight 是看见／景象",
               "sight 是地点",
               "两者完全同义",
               "site 只能指网站"], a: 0, kind: "辨析",
        why: "a building site 是一块地；a beautiful sight 是一处景。B 反了；C 错；D 错，site 还有考古遗址、军事用地等。" }
    ]
  },

  "situation": {
    core: "<strong>所处的局面</strong>——情况、处境。",
    use: [
      "<b>in a difficult situation</b>：处于困境。",
      "<b>a situation where / in which</b>：…的局面（定语从句常用 where）。",
      "<b>the current situation</b>：当前局势。"
    ],
    colloc: [
      ["in a difficult situation", "处于困境"],
      ["the current situation", "当前局势"],
      ["a situation where", "……的局面"],
      ["save the situation", "挽回局面"]
    ],
    collocNote: "situation 与 condition 不同：situation 是「局面、处境」（what's happening），condition 是「条件、状态」（under these conditions / in good condition）。谈事态用 situation，谈条件与健康状态用 condition。",
    confuse: [
      { w: "condition", diff: "condition 指条件或身体状态（working conditions / in bad condition）；situation 指正在发生的局面。" },
      { w: "circumstance", diff: "circumstance 是「环境、情形」，多用复数（under the circumstances）；situation 更强调眼下的处境。" }
    ],
    quiz: [
      { q: "We are in a situation <code>______</code> every hour counts.",
        opts: ["where", "which", "that", "what"], a: 0, kind: "语法",
        why: "先行词 situation 在定语从句里作「抽象地点」，用 <b>where</b>（= in which）。从句 every hour counts 主谓齐全，缺的是状语；which 要在从句里充当主宾；that 同理；what 不引导定语从句。" },
      { q: "situation 与 condition 的差别是：",
        opts: ["situation 是局面、处境；condition 是条件或（健康）状态",
               "condition 是局面",
               "两者完全同义",
               "situation 只能指经济"], a: 0, kind: "辨析",
        why: "The situation is getting worse 是「局势变糟」；The car is in good condition 是「车况良好」。B 反了；C 错；D 错，situation 可用于个人处境、谈判、危机。" }
    ]
  },

  "size": {
    core: "<strong>有多大</strong>——大小、尺码、规模。",
    use: [
      "<b>the size of</b>：…的大小；<b>medium size</b>：中号。",
      "<b>size up</b>：估计、打量（size up the situation）。",
      "<b>a shoe size</b>：鞋码。"
    ],
    colloc: [
      ["the size of", "……的大小"],
      ["medium size", "中号"],
      ["size up", "打量／判断"],
      ["a shoe size", "鞋码"]
    ],
    collocNote: "size 与 scale 不同：size 看单个物体的尺寸（shoe size），scale 看整体规模或比例（the scale of the disaster）。只说「多大」用 size，说「规模、比例」用 scale。",
    confuse: [
      { w: "scale", diff: "scale 是规模、比例（on a scale of 1 to 10）；size 是具体尺寸、码数。" },
      { w: "measure", diff: "measure 是度量或措施（take measures）；size 是既成的尺寸。" }
    ],
    quiz: [
      { q: "What is the <code>______</code> of the largest room in the hotel?",
        opts: ["size", "scale", "measure", "extent"], a: 0, kind: "辨析",
        why: "问房间「多大」用 <b>size</b>。scale 指规模或比例（the scale of the project）；measure 指措施或度量单位；extent 指程度（to some extent）。四词都跟「量」有关，问尺寸只能用 size。" },
      { q: "size 与 scale 的差别是：",
        opts: ["size 是具体尺寸；scale 是整体规模或比例",
               "scale 是具体尺寸",
               "两者完全同义",
               "size 只能用于衣服"], a: 0, kind: "辨析",
        why: "the size of the box 是箱子的尺寸；the scale of the disaster 是灾难的规模；a scale of 1 to 10 是量表。B 反了；C 错；D 错，size 用于房间、文件、公司。" }
    ]
  },

  "sketch": {
    core: "<strong>几笔勾出个大概</strong>——素描、草稿；也可指「简短描述」。",
    use: [
      "<b>make a sketch of</b>：画…的素描。",
      "<b>sketch out</b>：草拟、概述（sketch out a plan）。",
      "<b>a brief sketch of</b>：…的简述。"
    ],
    colloc: [
      ["make a sketch", "画素描"],
      ["sketch out", "草拟轮廓"],
      ["a rough sketch", "草图"],
      ["a sketch of", "……的速写"]
    ],
    collocNote: "sketch 与 draft 不同：sketch 是「画出或勾出轮廓」（视觉或概要），draft 是「文书的初稿」（draft a letter）。sketch out a plan 是用几句话描出计划大致轮廓。",
    confuse: [
      { w: "draft", diff: "draft 多指文字初稿（the first draft）；sketch 偏画面或思路轮廓。" },
      { w: "drawing", diff: "drawing 是「图画」，更完整；sketch 是快速的速写、草图。" }
    ],
    quiz: [
      { q: "She <code>______</code> out the main points of the talk in five minutes.",
        opts: ["sketched", "sketch", "sketching", "sketches"], a: 0, kind: "语法",
        why: "句中缺谓语动词，且描述过去的事，用过去式 <b>sketched</b>。sketch 是原形；sketching 是现在分词，缺助动词；sketches 是第三人称单数，与过去时态不合。" },
      { q: "sketch 与 draft 的差别是：",
        opts: ["sketch 偏画面或轮廓；draft 偏文字初稿",
               "draft 偏画面",
               "两者完全同义",
               "sketch 只能作名词"], a: 0, kind: "辨析",
        why: "a pencil sketch 是铅笔速写；the first draft of the essay 是文章的初稿。B 反了；C 错；D 错，sketch out 就是动词。" }
    ]
  },

  "skill": {
    core: "<strong>练出来的本事</strong>——技能。",
    use: [
      "<b>a skill</b>：一项技能（可数：a practical skill）。",
      "<b>the skill of doing / skill in doing</b>：做…的技能。",
      "<b>be skilled at / in</b>：擅长（形容词）；<b>skilled workers</b>：技术工人。"
    ],
    colloc: [
      ["a practical skill", "实用技能"],
      ["skill in", "在……方面的技能"],
      ["be skilled at", "擅长"],
      ["people skills", "人际交往能力"]
    ],
    collocNote: "skill 可数指「一种技能」（language skills），不可数指「熟练度」（He played with skill）。skilled 是形容词「熟练的、有技术的」（skilled workers），不能写成 skill workers。",
    confuse: [
      { w: "ability", diff: "ability 是「能力」，偏天赋或总体水平（the ability to do sth）；skill 是练出来的具体本事，可数。" },
      { w: "technique", diff: "technique 是具体「技巧、方法」（a new technique for teaching），偏做法；skill 偏综合本领。" }
    ],
    quiz: [
      { q: "Good managers need strong communication <code>______</code>.",
        opts: ["skills", "skill", "skilled", "skilling"], a: 0, kind: "语法",
        why: "communication skills 泛指多种沟通本事，用复数 <b>skills</b>。skill 单数也可说 a communication skill，但与 strong 搭配泛指通常用复数；skilled 是形容词，不能作宾语；skilling 不是名词形式。" },
      { q: "skill 与 ability 的差别是：",
        opts: ["skill 是练出来的具体本事，可数；ability 是能力，偏总体或天赋",
               "ability 是可数的具体技能",
               "两者完全同义",
               "skill 只能用于体育"], a: 0, kind: "辨析",
        why: "cooking skills 是「做菜的本事」（可数、练出来）；the ability to learn 是「学习能力」（偏总体、不可数）。B 错，ability 虽也可数，但多指总体或天赋能力，不是具体技能；C 错；D 错，skills 用于语言、管理、社交。" }
    ]
  },

  "skip": {
    core: "<strong>一蹦一蹦地越过</strong>——跳、跳过、略过。",
    use: [
      "<b>skip breakfast / a class</b>：不吃早饭、翘课（略过）。",
      "<b>skip rope</b>：跳绳（美式）。",
      "<b>skip over</b>：略过（skip over the details）。"
    ],
    colloc: [
      ["skip breakfast", "不吃早饭"],
      ["skip rope", "跳绳"],
      ["skip over", "略过"],
      ["skip a class", "翘课"]
    ],
    collocNote: "skip 的「跳过」有两层：物理的轻跳（The child skipped along），抽象的略过（skip the details）。与 omit 同义时更口语，与 jump 同义时更轻快。",
    confuse: [
      { w: "jump", diff: "jump 是「跳跃」，用力、通用（jump over the fence）；skip 是轻快的蹦跳或略过。" },
      { w: "omit", diff: "omit 是「省略、遗漏」，正式（omit a detail）；skip 是「主动略过」，口语。" }
    ],
    quiz: [
      { q: "You shouldn't <code>______</code> breakfast before an exam.",
        opts: ["skip", "skips", "skipping", "skipped"], a: 0, kind: "语法",
        why: "shouldn't 后接动词原形 <b>skip</b>。skips 是第三人称单数；skipping 是现在分词，不能单独接在情态动词后；skipped 是过去式，也不合。" },
      { q: "skip 与 omit 的差别是：",
        opts: ["skip 是主动略过，口语；omit 是省略、遗漏，正式",
               "omit 更口语",
               "两者完全同义",
               "skip 只能用于跳绳"], a: 0, kind: "辨析",
        why: "She skipped the meeting 是她没去（主动）；The report omitted the figures 是报告漏了数字（可能无意）。B 反了；C 错；D 错，skip a meal、skip a chapter 都常见。" }
    ]
  },

  "slight": {
    core: "<strong>很小的一点</strong>——轻微的；也指「纤细」（人）。",
    use: [
      "<b>a slight difference / increase</b>：轻微差异、小幅增长。",
      "<b>not in the slightest</b>：一点也不（否定加强）。",
      "作动词 <b>slight sb</b>：冷落、轻视。"
    ],
    colloc: [
      ["a slight difference", "细微差别"],
      ["not in the slightest", "一点也不"],
      ["a slight increase", "小幅增长"],
      ["feel slighted", "觉得被冷落"]
    ],
    collocNote: "slight 作形容词是「轻微的」，作动词是「冷落」（He felt slighted）。slight 与 light 形近：light rain 是「小雨」，slight rain 也小，但 light 还管重量与光线。",
    confuse: [
      { w: "minor", diff: "minor 是「次要的、较小的」，偏「不重要」（a minor issue）；slight 是「程度轻」。" },
      { w: "light", diff: "light 是「轻的、淡的」，也指光线；slight 只表程度轻微。" }
    ],
    quiz: [
      { q: "There has been a <code>______</code> increase in the number of applicants.",
        opts: ["slight", "slightly", "slightness", "light"], a: 0, kind: "语法",
        why: "修饰名词 increase 要用形容词 <b>slight</b>。slightly 是副词，不能修饰名词；slightness 是名词，不能作定语；light increase 不地道。" },
      { q: "slight 与 minor 的差别是：",
        opts: ["slight 指程度轻；minor 指次要、不重要",
               "minor 指程度轻",
               "两者完全同义",
               "slight 只能修饰数字"], a: 0, kind: "辨析",
        why: "a slight cold 是「轻微感冒」；a minor issue 是「无关紧要的问题」。B 反了；C 错；D 错，slight problem、slight injury 都常用。" }
    ]
  },

  "slip": {
    core: "<strong>滑一下</strong>——滑倒、滑落；也可指小纸条、口误。",
    use: [
      "<b>slip on the ice</b>：在冰上滑倒。",
      "<b>slip out / away</b>：溜出去、悄悄离开。",
      "<b>a slip of paper</b>：一张纸条；<b>a slip of the tongue</b>：口误。"
    ],
    colloc: [
      ["slip on the ice", "在冰上滑倒"],
      ["slip away", "悄悄离开"],
      ["a slip of paper", "一张纸条"],
      ["slip of the tongue", "口误"]
    ],
    collocNote: "slip 与 slide 不同：slip 是「失去平衡滑倒」（意外），slide 是「顺着表面滑动」（可控，slide on the ice 是滑着玩）。slip of the tongue 是口误，slip out 是「说漏嘴」。",
    confuse: [
      { w: "slide", diff: "slide 是「滑动」，可控动作（slide the door open）；slip 是意外滑倒或悄悄溜走。" },
      { w: "fall", diff: "fall 是「摔倒」，是结果；slip 是「打滑」这个原因，也可不倒下（slip away）。" }
    ],
    quiz: [
      { q: "He slipped <code>______</code> the ice and hurt his wrist.",
        opts: ["on", "in", "over", "at"], a: 0, kind: "搭配",
        why: "「在冰上滑倒」用 <b>slip on + 表面</b>（on the ice / on the wet floor）。in、at、over 都不能与 slip 组成「在…上滑倒」这个意思。" },
      { q: "slip 与 slide 的差别是：",
        opts: ["slip 是失去平衡意外滑倒；slide 是可控地滑动",
               "slide 是意外滑倒",
               "两者完全同义",
               "slip 只能用于纸"], a: 0, kind: "辨析",
        why: "He slipped on the stairs 是失足；The children slid on the ice 是滑着玩。B 反了；C 错；D 错，slip away、slip of the tongue 都不指纸。" }
    ]
  },
  "slow": {
    core: "<strong>速度低</strong>——慢的。",
    use: [
      "<b>slow down / slow up</b>：放慢。",
      "<b>be slow to do</b>：不急于做、反应慢（He was slow to react）。",
      "副词 <b>slowly</b>：比较级 slower / more slowly。"
    ],
    colloc: [
      ["slow down", "放慢"],
      ["be slow to do", "不急于做／反应慢"],
      ["slow progress", "进展缓慢"],
      ["a slow train", "慢车"]
    ],
    collocNote: "slow 与 late 不同：slow 说速度（a slow train），late 说时间点（a late train 晚点的车）。中文都译「慢/晚」，英文管的东西不一样。",
    confuse: [
      { w: "late", diff: "late 是「迟到、晚的」，针对时间点；slow 是「速度慢」，与用时有关。" },
      { w: "gradual", diff: "gradual 是「逐渐的」，针对变化过程（a gradual change）；slow 只表速度。" }
    ],
    quiz: [
      { q: "Traffic is very heavy; please <code>______</code> down.",
        opts: ["slow", "slowly", "slowness", "slowest"], a: 0, kind: "语法",
        why: "please 后面是祈使句，要用动词原形 <b>slow</b>（slow down 是短语动词）。slowly 是副词，不能作谓语；slowness 是名词；slowest 是最高级形容词/副词。" },
      { q: "slow 与 late 的差别是：",
        opts: ["slow 说速度；late 说时间点（迟到、晚点）",
               "late 说速度",
               "两者完全同义",
               "slow 只能形容人"], a: 0, kind: "辨析",
        why: "a slow train 是「慢车」；a late train 是「晚点的车」。B 反了；C 错；D 错，slow reader、slow internet 都常用。" }
    ]
  },

  "smart": {
    core: "<strong>反应快、机灵</strong>——聪明的；英式还指「利落」，现代义是「智能」。",
    use: [
      "<b>a smart student</b>：机灵的学生（美式）。",
      "英式 <b>look smart</b>：显得利落/精神；<b>a smart suit</b>：挺括的西装。",
      "<b>smartphone / smart home</b>：智能手机、智能家居（smart = 智能）。"
    ],
    colloc: [
      ["a smart student", "机灵的学生"],
      ["look smart", "显得精神利落"],
      ["a smart suit", "挺括的西装"],
      ["a smartphone", "智能手机"]
    ],
    collocNote: "smart 与 clever 不同：clever 更偏「脑子灵、会做题」（英式常用），smart 美式更常用；英式 smart 还能指「衣着利落」（a smart outfit）。看语境判断是「聪明」还是「利落」。",
    confuse: [
      { w: "clever", diff: "clever 偏智力、机智（英式）；smart 美式常用，另外还有「利落、智能」义。" },
      { w: "wise", diff: "wise 是「明智、有智慧」，偏判断与经验（a wise decision）；smart 偏反应快。" }
    ],
    quiz: [
      { q: "He was wearing a <code>______</code> dark suit at the interview.",
        opts: ["smart", "clever", "wise", "bright"], a: 0, kind: "搭配",
        why: "形容衣着「挺括、利落」用 <b>smart</b>（英式常见用法）。clever 只指人聪明；wise 指明智；bright 指聪慧或明亮，都不修饰衣服。" },
      { q: "smart 与 clever 的差别是：",
        opts: ["smart 美式常用，还指「利落、智能」；clever 偏智力、机智",
               "clever 指衣着利落",
               "两者完全同义",
               "smart 只能形容设备"], a: 0, kind: "辨析",
        why: "a smart suit 是「挺括的西装」（clever suit 不通）；a clever answer 是「巧妙的回答」。B 反了；C 错；D 错，smart student 很常见。" }
    ]
  },

  "smell": {
    core: "<strong>用鼻子感受</strong>——闻；也是「气味」。",
    use: [
      "系动词：<b>smell nice / smell of smoke</b>（后接形容词，不接副词）。",
      "<b>a smell of</b>：一股…的气味；smell 作名词可数（a smell）。",
      "<b>smell bad</b>：变质／难闻。"
    ],
    colloc: [
      ["smell of", "有……的气味"],
      ["smell nice", "闻起来香"],
      ["a smell of", "一股……气味"],
      ["smell out", "嗅出"]
    ],
    collocNote: "smell 后接形容词不接副词：The soup smells good（不是 well）。同类的系动词还有 taste、sound、feel、look——感官动词都是「后接形容词」。",
    confuse: [
      { w: "scent", diff: "scent 是「气味、香气」，偏香；smell 中性，可香可臭。" },
      { w: "odor", diff: "odor 是「气味」，多指不好的（body odor），偏书面。" }
    ],
    quiz: [
      { q: "The kitchen smelled <code>______</code> fresh bread.",
        opts: ["of", "with", "about", "by"], a: 0, kind: "搭配",
        why: "「有…的气味」用 <b>smell of sth</b>（The room smelled of smoke）。with 只表示带着，不表气味来源；about、by 都不合。" },
      { q: "下面哪一句正确？",
        opts: ["The soup smells good.", "The soup smells well.",
               "The soup smells nicely.", "The soup smells goodly."], a: 0, kind: "语法",
        why: "smell 是系动词，后接形容词 <b>good</b> 作表语。well 作形容词只表「身体好」；nicely、goodly 都是副词，不作表语。同类：taste、sound、feel、look 后都用形容词。" }
    ]
  },

  "smile": {
    core: "<strong>嘴角上扬</strong>——微笑；不出声。",
    use: [
      "<b>smile at sb</b>：对某人微笑。",
      "<b>with a smile</b>：面带微笑。",
      "<b>smile back</b>：回以微笑。"
    ],
    colloc: [
      ["smile at", "对……微笑"],
      ["a warm smile", "温暖的微笑"],
      ["smile back", "回以微笑"],
      ["with a smile", "面带微笑"]
    ],
    collocNote: "smile 与 laugh 不同：smile 无声、只是表情（smile at sb），laugh 出声（laugh at 还有「嘲笑」义）。fortune smiles on him 是「运气眷顾他」。",
    confuse: [
      { w: "laugh", diff: "laugh 是「出声笑」；laugh at 还有「嘲笑」义（Don't laugh at him）。" },
      { w: "grin", diff: "grin 是「露齿笑」，幅度大；smile 可含蓄。" }
    ],
    quiz: [
      { q: "As the saying goes, fortune smiles <code>______</code> those who are prepared.",
        opts: ["on", "at", "to", "for"], a: 0, kind: "搭配",
        why: "习语 <b>fortune smiles on sb</b>（命运眷顾某人），on 引出受眷顾者。smile at 是「对…微笑」（态度），不表眷顾；to、for 都不合。" },
      { q: "smile 与 laugh 的差别是：",
        opts: ["smile 不出声；laugh 出声，laugh at 还可指嘲笑",
               "laugh 不出声",
               "两者完全同义",
               "smile 只能用于照片"], a: 0, kind: "辨析",
        why: "She smiled at the baby 是「对孩子微笑」；They laughed at the joke 是「听了笑话笑出声」，laugh at him 则可能是「笑他」。B 反了；C 错；D 错，smile back、smile to oneself 都常见。" }
    ]
  },

  "smoke": {
    core: "<strong>燃烧冒出的烟</strong>——不可数；动词是「抽烟、冒烟」。",
    use: [
      "不可数：<b>thick smoke</b>（浓烟）。",
      "动词：<b>smoke a cigarette</b>（抽一支烟）；<b>smoke heavily</b>（烟瘾大）。",
      "<b>go up in smoke</b>：化为乌有。"
    ],
    colloc: [
      ["thick smoke", "浓烟"],
      ["smoke heavily", "抽烟很凶"],
      ["go up in smoke", "化为乌有"],
      ["a cloud of smoke", "一团烟"]
    ],
    collocNote: "smoke（烟，不可数）、smoking（吸烟这个行为）——不能说 a smoke 表示「一支烟」（那是 a cigarette）。smoker 是「吸烟者」，smoking section 是吸烟区。",
    confuse: [
      { w: "fog", diff: "fog 是「雾」，由水汽形成（thick fog）；smoke 由燃烧产生。" },
      { w: "steam", diff: "steam 是「蒸汽」，水受热变成的气体；smoke 含颗粒物、通常有色。" }
    ],
    quiz: [
      { q: "The room was filled with <code>______</code> smoke from the fire.",
        opts: ["thick", "strongly", "much heavy", "thickly"], a: 0, kind: "搭配",
        why: "「浓烟」固定说 <b>thick smoke</b>，用形容词 thick。strongly、thickly 是副词，不能修饰名词 smoke；much heavy 语序与搭配都不对。" },
      { q: "下面哪一句正确？",
        opts: ["He went outside for a cigarette.", "He went outside for a smoke.",
               "He went outside for smokes.", "He went outside for the smoking."], a: 0, kind: "语法",
        why: "英语里「一支烟」是 <b>a cigarette</b>；smoke 作名词指「烟」这个物质，不可数，不说 a smoke / smokes。D 的 the smoking 更不通（smoking 表行为）。这一题考的是可数性。" }
    ]
  },

  "smooth": {
    core: "<strong>表面平滑</strong>——光滑；过程顺利；说话圆滑。",
    use: [
      "<b>smooth surface / skin</b>：平滑表面、光滑皮肤。",
      "<b>a smooth flight / process</b>：顺利的航班、顺利的过程。",
      "<b>smooth over / smooth out</b>：缓和、消除（smooth over the differences）。"
    ],
    colloc: [
      ["a smooth surface", "平滑的表面"],
      ["a smooth process", "顺利的过程"],
      ["smooth over", "缓和／抹平"],
      ["smooth out", "弄平／消除"]
    ],
    collocNote: "smooth 与 flat 不同：flat 是「平的、扁的」（a flat surface 不一定滑），smooth 是「平整无摩擦感」（silk is smooth）。smooth 也可作动词「使平顺」。",
    confuse: [
      { w: "flat", diff: "flat 是「平的、扁的」（a flat tyre 瘪胎），也指公寓；smooth 是光滑、顺滑。" },
      { w: "even", diff: "even 是「平坦／均匀／偶数」，书面；smooth 更口语，也指过程顺。" }
    ],
    quiz: [
      { q: "The negotiations went <code>______</code> than expected.",
        opts: ["smoothly", "smooth", "smoothness", "smoothing"], a: 0, kind: "语法",
        why: "修饰动词 went，要用副词 <b>smoothly</b>。smooth 是形容词；smoothness 是名词；smoothing 是动名词/分词，都不能修饰 went。" },
      { q: "smooth 与 flat 的差别是：",
        opts: ["smooth 是光滑、顺滑；flat 是平的、扁的",
               "flat 是光滑的",
               "两者完全同义",
               "smooth 只能形容布"], a: 0, kind: "辨析",
        why: "silk is smooth 是「丝绸滑」；a flat roof 是「平屋顶」（可能很粗糙）。B 反了；C 错；D 错，smooth skin、smooth talk 都常见。" }
    ]
  },

  "social": {
    core: "<strong>跟人打交道的</strong>——社交的、社会的（形容词）。",
    use: [
      "<b>social skills / social life</b>：社交技能、社交生活。",
      "<b>social media</b>：社交媒体。",
      "<b>social worker</b>：社工；<b>social problems</b>：社会问题。"
    ],
    colloc: [
      ["social skills", "社交技能"],
      ["social media", "社交媒体"],
      ["social life", "社交生活"],
      ["a social worker", "社工"]
    ],
    collocNote: "social 与 society 不同：social 是形容词（social problems 社会问题），society 是名词（modern society 现代社会）。social 也指「社交」（social life），society 不能当形容词用。",
    confuse: [
      { w: "society", diff: "society 是名词「社会；协会」，不能修饰名词；形容词用 social。" },
      { w: "societal", diff: "societal 也是形容词「社会的」，学术用，极少；日常一律 social。" }
    ],
    quiz: [
      { q: "The study examines the <code>______</code> causes of crime.",
        opts: ["social", "society", "socially", "society's"], a: 0, kind: "语法",
        why: "修饰名词 causes 要用形容词 <b>social</b>。society 是名词，不能作定语修饰 causes（two nouns 相叠在此不成立）；socially 是副词；society's 是所有格，含义变成「社会的…」但结构与语义都不自然。" },
      { q: "social 与 society 的差别是：",
        opts: ["social 是形容词；society 是名词（社会/协会）",
               "social 是名词",
               "两者完全同义",
               "society 只能作形容词"], a: 0, kind: "辨析",
        why: "social media 是「社交媒体」；modern society 是「现代社会」。B 反了；C 错；D 错，society 是名词。" }
    ]
  },

  "society": {
    core: "<strong>社会</strong>——整体，不可数；也可指「社团、协会」，可数。",
    use: [
      "<b>modern / human society</b>：现代社会（泛指时不加 the）。",
      "<b>a member of society</b>：社会一员。",
      "<b>a literary society</b>：文学社（可数，协会）。"
    ],
    colloc: [
      ["modern society", "现代社会"],
      ["in society", "在社会中"],
      ["a member of society", "社会一员"],
      ["a learned society", "学术团体"]
    ],
    collocNote: "society 表「社会」时泛指不加冠词（In modern society），表「社团」时可数（found a society）。别把两者混为一谈：the society of 常指「…的社团」。",
    confuse: [
      { w: "community", diff: "community 是「社区、群体」，规模较小、有共同地域或身份（the local community）；society 是整体社会。" },
      { w: "association", diff: "association 是「协会」，偏组织（the football association）；society 可指协会，也可指社会。" }
    ],
    quiz: [
      { q: "Education plays a key role in <code>______</code> society.",
        opts: ["modern", "the modern", "a modern", "some modern"], a: 0, kind: "语法",
        why: "society 泛指「社会」时不加冠词，<b>in modern society</b>（在现代社会）。the modern society 会指某个特定的社会；a modern society 是「一个现代社会」（可接受但改变了泛指语气）；some modern society 不合。" },
      { q: "society 与 community 的差别是：",
        opts: ["society 是社会整体；community 是社区、群体",
               "community 是社会整体",
               "两者完全同义",
               "society 只能指协会"], a: 0, kind: "辨析",
        why: "Education shapes society 是「教育塑造社会」；the local community 是「本地社区」。B 反了；C 错；D 错，society 也指协会，但更常指社会。" }
    ]
  },
  "soft": {
    core: "<strong>按下去会陷</strong>——软的；也可指声音轻、光柔和、态度软。",
    use: [
      "<b>a soft bed / voice</b>：软床、轻声。",
      "<b>soft drink</b>：软饮料（不含酒精）；<b>soft landing</b>：软着陆。",
      "<b>be soft on</b>：对…心软（be soft on crime）。"
    ],
    colloc: [
      ["a soft voice", "轻声"],
      ["soft drink", "软饮料"],
      ["soft light", "柔和的光"],
      ["be soft on", "对……心软"]
    ],
    collocNote: "soft 与 gentle 不同：soft 偏触感与强度弱（soft voice / soft light），gentle 偏动作温柔（a gentle touch）或性格温和。be soft on crime 是「对犯罪软弱」。",
    confuse: [
      { w: "gentle", diff: "gentle 是「温柔的」，偏动作与性格（a gentle smile）；soft 偏触感、声音、光线。" },
      { w: "tender", diff: "tender 是「嫩的、温柔的」，偏食物与情意（tender meat / tender words）。" }
    ],
    quiz: [
      { q: "Could you speak in a <code>______</code> voice? The baby is asleep.",
        opts: ["soft", "softly", "soften", "softness"], a: 0, kind: "语法",
        why: "修饰名词 voice 要用形容词 <b>soft</b>。softly 是副词（speak softly，不用 in a）；soften 是动词「使变软」；softness 是名词，不能作定语。" },
      { q: "soft 与 gentle 的差别是：",
        opts: ["soft 偏触感与强度弱；gentle 偏动作温柔或性格温和",
               "gentle 偏触感",
               "两者完全同义",
               "soft 只能形容床"], a: 0, kind: "辨析",
        why: "a soft voice 说音量小、音色柔；a gentle voice 说语气温柔（不一定小声）。B 反了；C 错；D 错，soft light、soft drink 都常见。" }
    ]
  },

  "soil": {
    core: "<strong>土壤</strong>——能栽种的那层；不是「脏」（那是 dirt）。",
    use: [
      "<b>fertile soil</b>：肥沃土壤；<b>soil erosion</b>：水土流失。",
      "多不可数：<b>The soil here is poor.</b>",
      "<b>native soil</b>：故土（比喻）。"
    ],
    colloc: [
      ["fertile soil", "肥沃的土壤"],
      ["soil erosion", "水土流失"],
      ["the soil here", "这里的土壤"],
      ["native soil", "故土"]
    ],
    collocNote: "soil 与 dirt 不同：soil 是「可耕种的土」（农业与科学用词），dirt 是「脏东西、泥垢」（His shoes were covered with dirt）。不是 soil = dirt。",
    confuse: [
      { w: "earth", diff: "earth 是「泥土、大地」的泛称，也指地球；soil 偏可耕种的土壤层。" },
      { w: "dirt", diff: "dirt 是「污垢、泥」，带「脏」的意味；soil 中性，是植物生长的那层。" }
    ],
    quiz: [
      { q: "The area is known for its rich, fertile <code>______</code>.",
        opts: ["soil", "soils", "soiling", "soiled"], a: 0, kind: "语法",
        why: "soil 作「土壤」是不可数名词，用 <b>soil</b>。soils 是复数，用于指不同类型土壤（soil types）时可以，但此处「肥沃的土壤」泛指用不可数；soiling 是动名词「弄脏」；soiled 是形容词/过去分词。" },
      { q: "soil 与 dirt 的差别是：",
        opts: ["soil 是可耕种的土壤，中性；dirt 是污垢、泥，带「脏」意",
               "dirt 是可耕种的土壤",
               "两者完全同义",
               "soil 只能指故土"], a: 0, kind: "辨析",
        why: "The soil here is good for rice 是「这里适合种稻」；His shoes were covered with dirt 是「鞋上全是泥」。B 反了；C 错；D 错，soil erosion、fertile soil 都常用。" }
    ]
  },

  "solid": {
    core: "<strong>固态的、坚固的</strong>——也可指「确凿的」「整体一致的」。",
    use: [
      "<b>solid evidence / support</b>：确凿证据、坚定支持。",
      "<b>solid wood / gold</b>：实木、纯金。",
      "<b>solid fuel / ice</b>：固体燃料、冰块。"
    ],
    colloc: [
      ["solid evidence", "确凿的证据"],
      ["solid support", "坚定的支持"],
      ["solid wood", "实木"],
      ["a solid foundation", "坚实的基础"]
    ],
    collocNote: "solid 与 firm 不同：solid 偏「结实、实心」（solid wood table），firm 偏「稳固、坚定」（a firm decision / stand firm）。solid evidence 是「站得住的证据」。",
    confuse: [
      { w: "firm", diff: "firm 是「坚固的、坚定的」，偏稳固与决心；solid 偏实心、可靠。" },
      { w: "hard", diff: "hard 是「硬的」（偏硬度）；solid 是「固态、结实」，与 liquid/gas 相对。" }
    ],
    quiz: [
      { q: "The table is made of <code>______</code> wood, not a thin veneer.",
        opts: ["solid", "firm", "hard", "strong"], a: 0, kind: "搭配",
        why: "「实木」固定说 <b>solid wood</b>（不是空心或贴皮的）。firm wood、hard wood（hardwood 是「硬木」树种）语义不同；strong 说结实，不表实心。" },
      { q: "solid 与 firm 的差别是：",
        opts: ["solid 偏实心、可靠；firm 偏稳固、坚定",
               "firm 偏实心",
               "两者完全同义",
               "solid 只能用于冰"], a: 0, kind: "辨析",
        why: "solid wood 是实木；a firm decision 是坚定的决定。B 反了；C 错；D 错，solid evidence、solid support 都常用。" }
    ]
  },

  "solution": {
    core: "<strong>化开</strong>——溶液；也是「问题的解」。",
    use: [
      "<b>a solution to</b>：…的解决办法（介词固定 to）。",
      "<b>a salt solution</b>：盐溶液。",
      "<b>find / come up with a solution</b>：找到办法。"
    ],
    colloc: [
      ["a solution to", "……的解决办法"],
      ["find a solution", "找到办法"],
      ["a chemical solution", "化学溶液"],
      ["come up with a solution", "想出办法"]
    ],
    collocNote: "solution to 是「…的解决办法」——介词固定 to（与 key to、answer to 同类），不是 of。a solution of salt and water 才用 of，指的是「溶液」的成分。",
    confuse: [
      { w: "answer", diff: "answer 是「回答、答案」，对应 question；solution 是「解决办法」，对应 problem。" },
      { w: "approach", diff: "approach 是「方法、途径」，偏思路（a new approach to teaching）；solution 偏最终解决。" }
    ],
    quiz: [
      { q: "We need to find a practical solution <code>______</code> the problem.",
        opts: ["to", "of", "for", "with"], a: 0, kind: "搭配",
        why: "「…的解决办法」用 <b>a solution to sth</b>，to 是介词（同 key to、answer to）。of 只用于溶液成分（a solution of salt and water）；for 会读成「为…而解救」；with 不合。" },
      { q: "solution 与 answer 的差别是：",
        opts: ["solution 对应 problem（解决办法）；answer 对应 question（答案）",
               "answer 对应 problem",
               "两者完全同义",
               "solution 只能指化学溶液"], a: 0, kind: "辨析",
        why: "a solution to the problem 是解决问题；an answer to the question 是回答问题。B 反了；C 错；D 错，solution 最常用义就是「解决办法」。" }
    ]
  },

  "solve": {
    core: "<strong>解开</strong>——解决（问题、谜题、方程）。",
    use: [
      "<b>solve a problem / a puzzle / a mystery</b>：解决问题、谜题、谜团。",
      "数学：<b>solve for x</b>（解出 x）。",
      "名词 <b>solver</b>：解题者。"
    ],
    colloc: [
      ["solve a problem", "解决问题"],
      ["solve a puzzle", "解谜"],
      ["solve a mystery", "揭开谜团"],
      ["solve for", "解出（某未知数）"]
    ],
    collocNote: "solve 的宾语是「问题、谜题、方程」，不接「人」；answer 的宾语是「问题、电话、门」（answer the question / phone / door）。problem 用 solve，question 用 answer。",
    confuse: [
      { w: "answer", diff: "answer 是「回答」，用于 question、电话、门；solve 用于 problem、puzzle。" },
      { w: "resolve", diff: "resolve 是「解决（冲突、争议）」，正式（resolve the dispute）；solve 偏解出问题。" }
    ],
    quiz: [
      { q: "Staff worked through the night to <code>______</code> the technical problem.",
        opts: ["solve", "answer", "reply", "respond"], a: 0, kind: "搭配",
        why: "「解决技术问题」用 <b>solve the problem</b>。answer 用于 answer the question / the phone；reply 是不及物（reply to）；respond 也不及物（respond to）。四个词里只有 solve 能直接带 problem 作宾语。" },
      { q: "solve 与 answer 的差别是：",
        opts: ["solve 用于 problem / puzzle；answer 用于 question / phone",
               "solve 用于 question",
               "两者完全同义",
               "answer 只能用于数学"], a: 0, kind: "辨析",
        why: "solve the problem 是「解决问题」；answer the question 是「回答问题」。B 反了；C 错；D 错，answer 用于问答、电话、门铃。" }
    ]
  },

  "somewhat": {
    core: "<strong>某种程度上</strong>——有点、稍微（书面）。",
    use: [
      "<b>somewhat + 形容词／副词</b>：有点（somewhat surprised / somewhat better）。",
      "<b>somewhat of a + 名词</b>：有点像个…（somewhat of a mystery）。",
      "修饰名词不能直接用 somewhat。"
    ],
    colloc: [
      ["somewhat surprised", "有点惊讶"],
      ["somewhat of a", "有点像个……"],
      ["somewhat better", "稍好一些"],
      ["somewhat different", "有些不同"]
    ],
    collocNote: "somewhat 修饰形容词或副词，不修饰名词（不能说 somewhat problem）；要修饰名词用 some 或 a little。「somewhat of a + 名词」是固定结构（somewhat of a surprise）。",
    confuse: [
      { w: "a little", diff: "a little 可修饰名词（a little money）和形容词；somewhat 更书面，只修饰形容词/副词。" },
      { w: "rather", diff: "rather 是「相当」，偏口语，语气更强（rather good）；somewhat 更含蓄、正式。" }
    ],
    quiz: [
      { q: "The results were <code>______</code> better than we had expected.",
        opts: ["somewhat", "somewhat of", "somewhatness", "some"], a: 0, kind: "语法",
        why: "修饰比较级 better 用副词 <b>somewhat</b>。somewhat of 后要接名词（somewhat of a surprise）；somewhatness 不是常用词；some 是限定词，不能修饰比较级。" },
      { q: "somewhat 与 a little 的差别是：",
        opts: ["somewhat 更书面，只修饰形容词/副词；a little 还能修饰名词",
               "somewhat 可以修饰名词",
               "两者完全同义",
               "a little 更正式"], a: 0, kind: "辨析",
        why: "somewhat tired 可以；somewhat money 不行（要用 a little money）。B 反了；C 错；D 反了，a little 更口语。" }
    ]
  },

  "soon": {
    core: "<strong>不久之后</strong>——时间点近。",
    use: [
      "<b>soon after</b>：不久之后；<b>as soon as</b>：一…就…。",
      "<b>sooner or later</b>：迟早。",
      "<b>no sooner … than</b>：一…就…（主句部分倒装）。"
    ],
    colloc: [
      ["as soon as", "一……就……"],
      ["sooner or later", "迟早"],
      ["soon after", "不久之后"],
      ["no sooner than", "一……就……"]
    ],
    collocNote: "no sooner … than 里主句要倒装：No sooner had he left than it began to rain。soon 与 fast 不同：soon 是「不久之后」（时间点），fast 是「快」（速度）。",
    confuse: [
      { w: "fast", diff: "fast 是「快」，指速度；soon 是「不久」，指时间上的即将到来。" },
      { w: "early", diff: "early 是「早」，指比预期时间提前；soon 是「过不久」。" }
    ],
    quiz: [
      { q: "No sooner had the bell rung <code>______</code> the students rushed out.",
        opts: ["than", "when", "then", "as"], a: 0, kind: "语法",
        why: "固定结构 <b>no sooner … than</b>（一…就…），主句用过去完成时并倒装（had the bell rung）。when 只用于 hardly/scarcely … when；then、as 都不构成这个搭配。" },
      { q: "soon 与 fast 的差别是：",
        opts: ["soon 指时间上「不久之后」；fast 指速度「快」",
               "fast 指时间上不久",
               "两者完全同义",
               "soon 只能作形容词"], a: 0, kind: "辨析",
        why: "He will come soon 是「他很快就来」（时间点近）；He runs fast 是「跑得快」（速度）。B 反了；C 错；D 错，soon 是副词（也可作形容词如 the soon arrival? 不常用）。" }
    ]
  },

  "sophisticated": {
    core: "<strong>老练、精致、复杂先进</strong>——词根是「智慧」。",
    use: [
      "<b>sophisticated equipment / technology</b>：精密、先进的设备。",
      "<b>a sophisticated person / taste</b>：老练的人、高雅的品味。",
      "<b>a sophisticated argument</b>：精妙复杂的论证。"
    ],
    colloc: [
      ["sophisticated equipment", "精密设备"],
      ["a sophisticated technique", "精巧的技术"],
      ["sophisticated tastes", "高雅品味"],
      ["a sophisticated argument", "精妙论证"]
    ],
    collocNote: "sophisticated 与 complex 不同：complex 是「复杂」（中性客观），sophisticated 含「高级、老练」（褒义或中性评判）。a sophisticated system 不仅复杂，而且精密先进。",
    confuse: [
      { w: "complex", diff: "complex 是「复杂的」，中性描述结构；sophisticated 含「精致、老练」评价。" },
      { w: "refined", diff: "refined 是「精炼的、有修养的」，偏品味与工艺；sophisticated 还指技术先进与老练。" }
    ],
    quiz: [
      { q: "The lab is equipped with <code>______</code> instruments for gene analysis.",
        opts: ["sophisticated", "complication", "sophisticate", "sophisticating"], a: 0, kind: "语法",
        why: "修饰 instruments 要用形容词 <b>sophisticated</b>（精密的）。complication 是名词「并发症、复杂化」；sophisticate 是名词「老于世故的人」；sophisticating 是动词分词。" },
      { q: "sophisticated 与 complex 的差别是：",
        opts: ["sophisticated 含「精密、老练、高级」评价；complex 只表复杂，中性",
               "complex 含「高级」义",
               "两者完全同义",
               "sophisticated 只能形容机器"], a: 0, kind: "辨析",
        why: "a complex problem 是「复杂的问题」（可能很麻烦）；sophisticated equipment 是「精密设备」（先进、精良）。B 反了；C 错；D 错，sophisticated tastes、sophisticated argument 都常见。" }
    ]
  },
  "sound": {
    core: "<strong>耳朵听到的</strong>——声音；也可作系动词「听起来」，形容词「健全的、合理的」。",
    use: [
      "系动词：<b>sound + 形容词</b>（It sounds good. 不能说 sounds well）。",
      "<b>safe and sound</b>：安然无恙（sound = 完好的）；<b>sound asleep</b>：酣睡。",
      "形容词「合理的」：<b>a sound argument / a sound mind</b>。"
    ],
    colloc: [
      ["sound like", "听起来像"],
      ["safe and sound", "安然无恙"],
      ["a sound argument", "合理的论点"],
      ["sound asleep", "熟睡"]
    ],
    collocNote: "sound 有四个身份：名词「声音」、系动词「听起来」、形容词「健全/合理」、副词「酣睡」（sound asleep）。靠搭配和位置分辨，不能一律译「声音」。",
    confuse: [
      { w: "noise", diff: "noise 是「噪音」，刺耳、不想听的声音；sound 中性，任何被听到的声音。" },
      { w: "voice", diff: "voice 是「人声、嗓音」（in a loud voice）；sound 是声音的总称。" }
    ],
    quiz: [
      { q: "His plan sounds <code>______</code> to me.",
        opts: ["reasonable", "reasonably", "reason", "reasonableness"], a: 0, kind: "语法",
        why: "sound 是系动词，后面接形容词 <b>reasonable</b> 作表语。reasonably 是副词；reason 是名词；reasonableness 是名词。同类的 look、feel、taste、smell 后都接形容词。" },
      { q: "sound 与 noise 的差别是：",
        opts: ["sound 是声音的总称，中性；noise 是刺耳的噪音",
               "noise 是声音总称",
               "两者完全同义",
               "sound 只能用于音乐"], a: 0, kind: "辨析",
        why: "Sound travels faster in water 是「声音在水中传得快」；The engine makes a strange noise 是「发动机有怪响」。B 反了；C 错；D 错，sound 也指语音、象征义（safe and sound）。" }
    ]
  },

  "source": {
    core: "<strong>水的源头</strong>——来源、出处、消息人士。",
    use: [
      "<b>the source of</b>：…的来源（the source of the river / of income）。",
      "<b>a source of income / information</b>：收入来源、信息来源。",
      "<b>sources say…</b>：消息人士称——新闻报道常用。"
    ],
    colloc: [
      ["the source of", "……的来源"],
      ["a source of income", "收入来源"],
      ["reliable sources", "可靠的消息源"],
      ["renewable energy sources", "可再生能源"]
    ],
    collocNote: "source 与 resource 别混：source 是「从哪来」（the source of the river / a source of income），resource 是「能拿来用的东西」（natural resources）。一个指出处，一个指可用物。",
    confuse: [
      { w: "origin", diff: "origin 是「起源」，多指人种、语言、事物的起点（the origin of the species）；source 更常指具体来源、消息源。" },
      { w: "resource", diff: "resource 是「资源」（可被利用的东西）；source 是「来源、出处」。" }
    ],
    quiz: [
      { q: "Tourism is an important source <code>______</code> income for the region.",
        opts: ["of", "for", "in", "to"], a: 0, kind: "搭配",
        why: "「…的来源」固定用 <b>the / a source of sth</b>。for 会读成「为…提供」，但 source 与 of 搭配才是标准；in、to 都不构成这个结构。" },
      { q: "source 与 resource 的差别是：",
        opts: ["source 是来源、出处；resource 是可被利用的资源",
               "resource 是来源",
               "两者完全同义",
               "source 只能用于水"], a: 0, kind: "辨析",
        why: "the source of the Nile 是「尼罗河的源头」；natural resources 是「自然资源」。B 反了；C 错；D 错，source 也指消息源、收入来源。" }
    ]
  },

  "space": {
    core: "<strong>空的地方</strong>——空间、太空。",
    use: [
      "不可数「空间/太空」：<b>outer space</b>（太空）；<b>in space</b>（在太空中）。",
      "可数「一个空位」：<b>a parking space</b>（车位）；<b>two spaces</b>。",
      "作动词：<b>space out the visits</b>（把访问间隔开）。"
    ],
    colloc: [
      ["outer space", "外太空"],
      ["a parking space", "停车位"],
      ["space out", "隔开、拉开距离"],
      ["the space between", "……之间的空隙"]
    ],
    collocNote: "space 作「空间/太空」一般不可数（in space / no space），作「一个空位」可数（a parking space / two spaces）。看有没有 a、有没有复数就知道指哪种。",
    confuse: [
      { w: "room", diff: "room 作「空间」不可数，常指「余量」（There's room for improvement）；space 更强调面积、容积或宇宙空间。" },
      { w: "area", diff: "area 是「区域、面积」（a rural area / 50 square metres in area）；space 是「空处、太空」。" }
    ],
    quiz: [
      { q: "There are only two parking <code>______</code> left in front of the building.",
        opts: ["spaces", "space", "spacial", "spacing"], a: 0, kind: "语法",
        why: "「停车位」是可数的 <b>a parking space</b>，两个用复数 <b>spaces</b>。space 单数不可数，不能与 two 连用；spacial 是形容词（空间的）；spacing 是「间隔」。" },
      { q: "space 与 room 的差别是：",
        opts: ["space 泛指空间、太空或空位；room 作空间时多指余量，不可数",
               "room 指宇宙空间",
               "两者完全同义",
               "space 不可数"], a: 0, kind: "辨析",
        why: "in outer space 是「在太空」；There's no room for doubt 是「没有怀疑的余地」。B 反了；C 错；D 错，space 也可数（a parking space）。" }
    ]
  },

  "spare": {
    core: "<strong>留出来不用</strong>——备用的；动词是「抽出、省得」。",
    use: [
      "<b>a spare key / tyre</b>：备用钥匙、备胎。",
      "<b>spare time</b>：空闲时间；<b>spare sb sth</b>：为某人抽出（Can you spare me a minute?）。",
      "<b>spare sb the trouble</b>：免得某人麻烦；<b>no expense spared</b>：不惜工本。"
    ],
    colloc: [
      ["a spare key", "备用钥匙"],
      ["spare time", "空闲时间"],
      ["spare me a minute", "给我一分钟"],
      ["spare sb the trouble", "免得某人麻烦"]
    ],
    collocNote: "spare 的核心是「留着不用」：spare key 是备用的钥匙；spare me the details 是「细节免了」；而 spare time 是「空闲时间」（不用工作的时间）。三种都从「空出来」来。",
    confuse: [
      { w: "extra", diff: "extra 是「额外的」，中性（extra charge 额外收费）；spare 强调「留作备用的」。" },
      { w: "reserve", diff: "reserve 是「预订、保留」（reserve a table）；spare 是形容词「备用的」或动词「抽出」。" }
    ],
    quiz: [
      { q: "Could you <code>______</code> me a few minutes to discuss the plan?",
        opts: ["spare", "save", "spend", "keep"], a: 0, kind: "语义",
        why: "「给我抽出几分钟」用 <b>spare sb some time</b>。save 是「节省/救」；spend 是「花掉」（主语要花钱的人）；keep 是「保留」，不与 me a few minutes 搭配出「抽出」。" },
      { q: "spare 与 extra 的差别是：",
        opts: ["spare 强调留作备用；extra 是额外的、中性的",
               "extra 强调备用",
               "两者完全同义",
               "spare 只能形容钥匙"], a: 0, kind: "辨析",
        why: "a spare key 是「后备钥匙」（平时不用）；an extra charge 是「额外收费」（多出来的）。B 反了；C 错；D 错，spare time、spare tyre、spare room 都常用。" }
    ]
  },

  "spark": {
    core: "<strong>一点火星</strong>——火花；动词是「引发」。",
    use: [
      "<b>a spark</b>：一点火星；<b>a spark of hope</b>：一线希望。",
      "<b>spark a debate / interest</b>：引发争论/兴趣。",
      "<b>spark off</b>：点燃、激起（spark off a protest）。"
    ],
    colloc: [
      ["a spark of hope", "一线希望"],
      ["spark a debate", "引发争论"],
      ["spark off", "激起"],
      ["sparks fly", "火星四溅（也指激烈争吵）"]
    ],
    collocNote: "spark 与 fire 不同：fire 是「火」本身，spark 是「一点火星」——所以引申为「引发」（spark a debate），小火星点起大火。",
    confuse: [
      { w: "flame", diff: "flame 是「火焰」，可见且持续燃烧；spark 是瞬间迸出的火星。" },
      { w: "flash", diff: "flash 是「闪光」，一瞬间的光（a flash of lightning）；spark 是飞溅的小火星。" }
    ],
    quiz: [
      { q: "The controversial remark sparked <code>______</code> a heated nationwide debate.",
        opts: ["off", "out", "up", "in"], a: 0, kind: "搭配",
        why: "「激起、引爆」用 <b>spark off sth</b>。spark out、spark up 都不是这个意思；spark in 不成短语——这一题的介词是固定搭配。" },
      { q: "spark 与 fire 的差别是：",
        opts: ["spark 是一点火星，常引申为「引发」；fire 是火本身",
               "fire 是一点火星",
               "两者完全同义",
               "spark 只能用于汽车"], a: 0, kind: "辨析",
        why: "The remark sparked a debate 是「这番话引发了争论」（一点火星）；The fire spread quickly 是「火势蔓延」。B 反了；C 错；D 错，spark 也用于 hope、interest。" }
    ]
  },

  "speak": {
    core: "<strong>开口说话</strong>——发言；比 talk 更强调「发出话语」。",
    use: [
      "<b>speak to / with sb</b>：与某人交谈（to 偏单向，with 偏双向）。",
      "<b>speak up</b>：大声说、直言；<b>speak out against</b>：公开反对。",
      "<b>speak English</b>：说英语（直接接语言）；<b>speak on / about sth</b>：就…发言。"
    ],
    colloc: [
      ["speak to", "对……说"],
      ["speak up", "大声说／直言"],
      ["speak out against", "公开反对"],
      ["speak fluent English", "说流利的英语"]
    ],
    collocNote: "speak 后直接接语言（speak English），不与语言加 in（in English 是状语：It's written in English）。talk 是「与人交谈」，speak 是「说」这个动作，更正式。",
    confuse: [
      { w: "talk", diff: "talk 是「交谈」，偏双向、口语（talk with friends）；speak 更正式，可指单向发言。" },
      { w: "say", diff: "say 强调「所说的内容」（say hello），常带直接引语；speak 强调「说」这个动作或语言能力。" }
    ],
    quiz: [
      { q: "She speaks English fluently, but she never <code>______</code> up in meetings.",
        opts: ["speaks", "spoke", "speaking", "spoked"], a: 0, kind: "语法",
        why: "主语 she 第三人称单数，与前面的 speaks 平行，用 <b>speaks</b>。spoke 是过去式，与一般现在时的人设描述不合（never 不改变时态）；speaking 缺助动词；spoked 不是这个词的形态（spoke 的过去式就是 spoke）。" },
      { q: "speak 与 talk 的差别是：",
        opts: ["speak 更正式，可指单向发言；talk 偏双向、口语交谈",
               "talk 更正式",
               "两者完全同义",
               "speak 不能接语言"], a: 0, kind: "辨析",
        why: "speak English / speak at the conference 都偏正式；talk with a friend 是聊天。B 反了；C 错；D 错，speak 后正可直接跟语言。" }
    ]
  },

  "special": {
    core: "<strong>特意对待的</strong>——特别的、专门的。",
    use: [
      "<b>a special occasion / offer</b>：特别场合、特价。",
      "「专门的」：<b>special equipment / special training</b>。",
      "<b>nothing special</b>：没什么特别；派生 <b>specialize in</b>：专攻。"
    ],
    colloc: [
      ["a special occasion", "特别的场合"],
      ["a special offer", "特价优惠"],
      ["special training", "专门培训"],
      ["nothing special", "没什么特别"]
    ],
    collocNote: "special 与 particular 不同：special 是「特别的、专门安排的」（a special day），particular 是「特定的、某一个」（a particular day）。「今天很特别」→ special；「某一天」→ a particular day。",
    confuse: [
      { w: "particular", diff: "particular 是「特定的」，从许多里挑出某一个（in this particular case）；special 是「特别的」，与普通不同。" },
      { w: "specific", diff: "specific 是「具体明确的」（specific details）；special 是「特别的」。两词都有「专门」义，但 specific 与 general 相对。" }
    ],
    quiz: [
      { q: "Is there anything <code>______</code> about today's menu?",
        opts: ["special", "particular", "especial", "specially"], a: 0, kind: "搭配",
        why: "「没什么特别 / 有什么特别」的固定说法是 <b>anything special / nothing special</b>。particular 通常与 in this particular… 搭配，不与 anything 连用表「特别」；especial 现代英语基本不用；specially 是副词。" },
      { q: "special 与 particular 的差别是：",
        opts: ["special 是特别的、专门安排的；particular 是特定的某一个",
               "particular 是特别的",
               "两者完全同义",
               "special 只能修饰日子"], a: 0, kind: "辨析",
        why: "a special day 是「特别的一天」；on that particular day 是「就在那一天」（特定的）。B 反了；C 错；D 错，special offer、special training 都常用。" }
    ]
  },

  "species": {
    core: "<strong>生物的一类</strong>——物种。单复数同形。",
    use: [
      "<b>a species / many species</b>：单复数同形（two species，不能说 specieses）。",
      "<b>species of</b>：…的物种（a rare species of bird）。",
      "<b>the human species</b>：人类（整体）。"
    ],
    colloc: [
      ["a species of", "一种……"],
      ["an endangered species", "濒危物种"],
      ["many species", "许多物种"],
      ["the human species", "人类"]
    ],
    collocNote: "species 单复数同形：one species / two species，不能说 specieses。谓语看限定词：This species is… / These species are…。",
    confuse: [
      { w: "kind", diff: "kind 是「种类」，最口语（a kind of fruit）；species 是生物学的「物种」，只用于动植物。" },
      { w: "breed", diff: "breed 是「品种」，多指家畜、狗、猫等人工培育的。" }
    ],
    quiz: [
      { q: "Many <code>______</code> are threatened by habitat loss.",
        opts: ["species", "specieses", "specie", "a species"], a: 0, kind: "语法",
        why: "species 单复数同形，many 后直接跟 <b>species</b>。specieses 是错误复数；specie 是「硬币」义且极少用；a species 与 many 数量冲突。" },
      { q: "species 与 kind 的差别是：",
        opts: ["species 是生物学的物种，单复数同形；kind 是口语的种类",
               "kind 只用于动物",
               "两者完全同义",
               "species 可加 s 变复数"], a: 0, kind: "辨析",
        why: "a species of bird 是「一种鸟」；a kind of fruit 是「一种水果」。B 错，kind 也用于人、事物；C 错；D 错，species 无复数形式。" }
    ]
  },
  "specific": {
    core: "<strong>明确指出来的</strong>——具体的、特定的。",
    use: [
      "<b>a specific example</b>：具体的例子（与 general 相对）。",
      "<b>be specific about</b>：对…说得具体（Be specific about the time）。",
      "<b>specific to</b>：为…特有的（a disease specific to the region）。"
    ],
    colloc: [
      ["a specific example", "具体例子"],
      ["be specific about", "对……作具体说明"],
      ["specific to", "为……所特有"],
      ["for specific purposes", "用于特定目的"]
    ],
    collocNote: "specific 与 special 不同：specific 是「具体明确的」（a specific example），与 general 相对；special 是「特别的、与众不同的」。",
    confuse: [
      { w: "general", diff: "general 是「一般的、笼统的」（a general idea），是 specific 的反义；specific 要的是细节明确。" },
      { w: "particular", diff: "particular 是「特定的、某一个」（in this particular case），偏挑选；specific 偏明确具体。" }
    ],
    quiz: [
      { q: "Could you be more <code>______</code> about what you want?",
        opts: ["specific", "special", "speculative", "species"], a: 0, kind: "辨析",
        why: "「说得更具体、更明确」用 <b>be specific about sth</b>。special 是「特别的」，与「要细节」无关；speculative 是「推测的」；species 是名词「物种」。" },
      { q: "specific 与 special 的差别是：",
        opts: ["specific 是具体明确的，与 general 相对；special 是特别的",
               "special 是具体明确的",
               "两者完全同义",
               "specific 只能用于科学"], a: 0, kind: "辨析",
        why: "Give me a specific example 是「给个具体例子」；It's a special day 是「特别的一天」。B 反了；C 错；D 错，specific 也用于要求、目的、地点。" }
    ]
  },

  "specimen": {
    core: "<strong>取出来给人看的一样东西</strong>——标本、样品。",
    use: [
      "<b>a specimen of</b>：…的标本（specimens of rare plants）。",
      "<b>a blood / urine specimen</b>：血样、尿样。",
      "也指「（某类人的）一个典型」：<b>a fine specimen of a man</b>。"
    ],
    colloc: [
      ["a specimen of", "……的标本"],
      ["a blood specimen", "血样"],
      ["a rock specimen", "岩石标本"],
      ["a fine specimen", "一个典型"]
    ],
    collocNote: "specimen 与 sample 不同：specimen 是「留作展示或检验的单件」（植物标本、地质标本、血样），sample 是「从整体取出供分析的小样」（a sample of 500 people）。展示与统计取样是两种用途。",
    confuse: [
      { w: "sample", diff: "sample 偏统计、市场抽样（a random sample）；specimen 偏自然史、医学的实体标本。" },
      { w: "example", diff: "example 是「例子」，用来说明观点；specimen 是「实物样本」。" }
    ],
    quiz: [
      { q: "The museum holds a collection of plant <code>______</code> from the 19th century.",
        opts: ["specimens", "samples", "species", "specimen"], a: 0, kind: "搭配",
        why: "博物馆收藏的植物「标本」用 <b>specimens</b>（复数）。samples 偏抽样分析用的小样；species 是「物种」；specimen 单数与 a collection of 的复数语义不合。" },
      { q: "specimen 与 sample 的差别是：",
        opts: ["specimen 是展示或检验用的实物标本；sample 是从整体取出的分析小样",
               "sample 是博物馆标本",
               "两者完全同义",
               "specimen 只能用于血液"], a: 0, kind: "辨析",
        why: "a butterfly specimen 是「蝴蝶标本」（放在展柜里）；a sample of 500 adults 是「500 人的抽样」（做统计）。B 反了；C 错；D 错，specimen 也指植物、岩石。" }
    ]
  },

  "spectacle": {
    core: "<strong>眼前的大场面</strong>——壮观的景象；复数 spectacles 还可指眼镜。",
    use: [
      "<b>a spectacle</b>：壮观的场面（可数）。",
      "<b>make a spectacle of oneself</b>：出丑、闹笑话。",
      "<b>spectacles</b>（复数）：眼镜（英式旧）；<b>spectacular</b>：壮观的。"
    ],
    colloc: [
      ["a grand spectacle", "盛大的场面"],
      ["make a spectacle of oneself", "出丑"],
      ["a pair of spectacles", "一副眼镜"],
      ["a spectacular view", "壮丽的景色"]
    ],
    collocNote: "spectacle（可数，壮观的场面）、spectacles（复数，眼镜）、spectacular（形容词，壮观的）三个词同源：词根 spec- 是「看」，看出来的「大场面」还是那副「眼镜」靠单复数分。",
    confuse: [
      { w: "view", diff: "view 是视野、风景或看法（in my view）；spectacle 偏「壮观的场面」，带戏剧性。" },
      { w: "sight", diff: "sight 是看见的动作或景象（catch sight of）；spectacle 更强调「值得围观的大场面」。" }
    ],
    quiz: [
      { q: "The opening ceremony was a magnificent <code>______</code>.",
        opts: ["spectacle", "spectator", "spectacles", "spectacular"], a: 0, kind: "搭配",
        why: "「壮观的场面」用可数名词 <b>a spectacle</b>。spectator 是「观众」（人）；spectacles 是「眼镜」；spectacular 是形容词，不能受 a magnificent 修饰作名词。" },
      { q: "spectacle 与 sight 的差别是：",
        opts: ["spectacle 指壮观的大场面；sight 指看见的动作或一般景象",
               "sight 指眼镜",
               "两者完全同义",
               "spectacle 只能作动词"], a: 0, kind: "辨析",
        why: "Fireworks over the harbour are a spectacle 是「港口烟花是壮观场面」；I caught sight of her 是「我看到她了」。B 错，眼镜是 spectacles；C 错；D 错，spectacle 是名词。" }
    ]
  },

  "speech": {
    core: "<strong>说出来的成品</strong>——演说；也是「言语能力」。",
    use: [
      "<b>make / deliver a speech</b>：发表演讲。",
      "<b>a speech on / about sth</b>：关于…的演说。",
      "<b>freedom of speech</b>：言论自由；<b>loss of speech</b>：失语。"
    ],
    colloc: [
      ["make a speech", "发表演讲"],
      ["an acceptance speech", "获奖感言"],
      ["freedom of speech", "言论自由"],
      ["a speech on", "关于……的演说"]
    ],
    collocNote: "speech 与 talk 不同：speech 是「准备好的正式演说」（deliver a speech），talk 是「讲话、讲座」更随意（give a talk）；speak 是动词。",
    confuse: [
      { w: "talk", diff: "talk 是讲话、讲座，相对随意（give a talk on history）；speech 更正式、有讲稿。" },
      { w: "lecture", diff: "lecture 是大学讲课或专题演讲，偏学术（attend a lecture）；speech 不限场合。" }
    ],
    quiz: [
      { q: "The minister delivered a short <code>______</code> at the ceremony.",
        opts: ["speech", "speak", "speaking", "speeching"], a: 0, kind: "搭配",
        why: "「发表（一篇）演讲」用 <b>deliver / make a speech</b>，speech 是名词。speak 是动词；speaking 是动名词；speeching 不是词。" },
      { q: "speech 与 talk 的差别是：",
        opts: ["speech 是有讲稿的正式演说；talk 是较随意的讲话或讲座",
               "talk 更正式",
               "两者完全同义",
               "speech 不能作名词"], a: 0, kind: "辨析",
        why: "an acceptance speech 是「获奖感言」（正式、有准备）；give a talk to students 是「给学生讲一讲」（偏交流）。B 反了；C 错；D 错，speech 就是名词。" }
    ]
  },

  "speed": {
    core: "<strong>有多快</strong>——速度。",
    use: [
      "<b>at a speed of</b>：以…速度；<b>at full speed</b>：全速。",
      "<b>speed up / slow down</b>：加速／减速。",
      "作动词：<b>speed up</b>（加速）、<b>speed off</b>（疾驰离开）。"
    ],
    colloc: [
      ["at a speed of", "以……速度"],
      ["at high speed", "高速地"],
      ["speed up", "加速"],
      ["a speed limit", "限速"]
    ],
    collocNote: "speed 作动词是「加速」（speed up），作名词是「速度」；at a speed of 120 km/h 是固定结构（at 不能换成 in）。speed of light 是光速。",
    confuse: [
      { w: "rate", diff: "rate 是「比率」（birth rate / interest rate），按单位时间算的比例；speed 是「速度」。" },
      { w: "pace", diff: "pace 是「步伐、节奏」（a slow pace of life）；speed 偏物理速度。" }
    ],
    quiz: [
      { q: "The car was travelling <code>______</code> a speed of 120 kilometres per hour.",
        opts: ["at", "in", "on", "with"], a: 0, kind: "搭配",
        why: "「以…速度」固定用 <b>at a speed of</b>，介词 at 不能换。in、on、with 都不能与 speed 组成这个结构——与 at a rate of 同构。" },
      { q: "speed 与 rate 的差别是：",
        opts: ["speed 是速度（快慢）；rate 是比率（单位时间的比例）",
               "rate 是速度",
               "两者完全同义",
               "speed 只能用于汽车"], a: 0, kind: "辨析",
        why: "at a speed of 60 km/h 是「时速 60 公里」；the birth rate 是「出生率」。B 反了；C 错；D 错，speed of sound、reading speed 都常用。" }
    ]
  },

  "spell": {
    core: "<strong>认字母拼出词</strong>——拼写；也可指「一段时间、咒语」。",
    use: [
      "<b>spell a word</b>：拼一个词；<b>spell out</b>：拼出来、说清楚。",
      "<b>a spell of</b>：一阵（a spell of bad weather）。",
      "<b>under a spell</b>：着迷、被施了魔法。"
    ],
    colloc: [
      ["spell a word", "拼单词"],
      ["spell out", "拼出／讲清楚"],
      ["a spell of", "一阵……"],
      ["under a spell", "着迷"]
    ],
    collocNote: "spell 三义：拼写（spell a word）、一段时间（a spell of bad weather）、咒语（under a spell）。过去式拼写用 spelled / spelt，「一段时间」也可数（a short spell）。",
    confuse: [
      { w: "write", diff: "write 是「写」，不管拼法；spell 专指「按顺序说出/写出字母」。" },
      { w: "pronounce", diff: "pronounce 是「发音」；spell 是「拼写」，两者分别是读音与字母。" }
    ],
    quiz: [
      { q: "Could you <code>______</code> your name for me, please?",
        opts: ["spell", "spelling", "spelled", "spells"], a: 0, kind: "语法",
        why: "Could you 后接动词原形 <b>spell</b>。spelling 是动名词/名词；spelled 是过去式/分词；spells 是第三人称单数，都不能接在 could you 后面。" },
      { q: "spell 在 a spell of bad weather 里的意思是：",
        opts: ["一阵（持续的一段时间）", "拼写", "咒语", "魔力"], a: 0, kind: "语义",
        why: "a spell of bad weather 是「一阵坏天气」——「一阵持续的时间」。拼写义（spell a word）和咒语义（under a spell）同样存在，靠搭配判断：a spell of + 天气/ illness 是「一阵」。" }
    ]
  },

  "spend": {
    core: "<strong>花掉</strong>——钱和时间都能花。主语必须是人或机构。",
    use: [
      "<b>spend money / time on sth</b>：在…上花钱/时间。",
      "<b>spend time (in) doing sth</b>：花时间做某事（doing 不能换成 to do）。",
      "<b>spend a fortune</b>：花一大笔钱。"
    ],
    colloc: [
      ["spend money on", "在……上花钱"],
      ["spend time doing", "花时间做"],
      ["spend a fortune", "花大钱"],
      ["spend the night", "过夜"]
    ],
    collocNote: "spend 后接动名词（spend time doing）——不能接 to do；主语必须是人（I spent two hours reading），物不能 spend 时间（It took two hours 才是物作主语）。",
    confuse: [
      { w: "cost", diff: "cost 的物作主语（It cost me ten dollars），指「花费某人多少钱」；spend 是人作主语。" },
      { w: "take", diff: "take 也用于物作主语 + 时间（It took me an hour to finish），后接不定式；spend 接 doing。" }
    ],
    quiz: [
      { q: "She spends two hours <code>______</code> the piano every day.",
        opts: ["practising", "to practise", "practise", "practised"], a: 0, kind: "语法",
        why: "<b>spend time doing sth</b> 用动名词，选 practising。to practise 不对，spend 不接不定式；practise 是原形，缺介词/形式标记；practised 是过去式/分词。" },
      { q: "spend 与 cost 的差别是：",
        opts: ["spend 以人作主语；cost 以物作主语，指花某人多少钱",
               "cost 以人作主语",
               "两者完全同义",
               "spend 只能指钱"], a: 0, kind: "辨析",
        why: "I spent 20 dollars on a book 是人作主语；The book cost me 20 dollars 是物作主语。B 反了；C 错；D 错，spend 也指时间（spend time）。" }
    ]
  },

  "sphere": {
    core: "<strong>一个球</strong>——球体；也指「领域、范围」。",
    use: [
      "<b>a sphere</b>：球体；<b>in the sphere of</b>：在…领域。",
      "<b>sphere of influence</b>：势力范围；<b>the public sphere</b>：公共领域。",
      "社会圈层：<b>the domestic sphere</b>（家庭领域）。"
    ],
    colloc: [
      ["sphere of influence", "势力范围"],
      ["the public sphere", "公共领域"],
      ["in the sphere of", "在……领域"],
      ["a social sphere", "社会圈层"]
    ],
    collocNote: "sphere 与 circle 不同：sphere 是立体球（3D），circle 是平面圆（2D）；抽象用法 sphere 指「势力或活动的范围」（sphere of influence），circle 指「圈子、社交圈」（a wide circle of friends）。",
    confuse: [
      { w: "globe", diff: "globe 是「地球仪、地球」（the globe）；sphere 是任何球体或抽象范围。" },
      { w: "ball", diff: "ball 是具体的「球」（a tennis ball）；sphere 更学术，也指抽象领域。" }
    ],
    quiz: [
      { q: "The two countries agreed to respect each other's sphere <code>______</code> influence.",
        opts: ["of", "in", "for", "on"], a: 0, kind: "搭配",
        why: "固定说法 <b>sphere of influence</b>（势力范围），of 不能换。in、for、on 都不能与 sphere 组成这个短语——这是一个固定名词词组。" },
      { q: "sphere 与 circle 的差别是：",
        opts: ["sphere 是立体球体或抽象领域；circle 是平面圆或社交圈",
               "circle 是立体球体",
               "两者完全同义",
               "sphere 只能指几何"], a: 0, kind: "辨析",
        why: "the sphere of the earth 是「地球的球体」；a circle of friends 是「朋友圈」。B 反了；C 错；D 错，the public sphere 是抽象用法。" }
    ]
  },
  "spill": {
    core: "<strong>洒出来</strong>——液体溢出、泄漏。",
    use: [
      "及物：<b>spill the milk / water</b>（洒出牛奶、水）；不及物：<b>The water spilled.</b>",
      "<b>spill over</b>：溢出、波及（The conflict spilled over into neighbouring countries）。",
      "<b>an oil spill</b>：漏油（名词）；<b>spill the beans</b>：泄密（习语）。"
    ],
    colloc: [
      ["spill the milk", "洒出牛奶"],
      ["spill over", "溢出／波及"],
      ["an oil spill", "漏油事件"],
      ["spill the beans", "泄密"]
    ],
    collocNote: "spill 的过去式与过去分词是 spilled 或 spilt。spill over 是「溢出到别处」（也指冲突蔓延到他国）；spill the beans 是「说漏嘴」，不能按字面译。",
    confuse: [
      { w: "pour", diff: "pour 是「倒」，有意、可控地让液体流下；spill 是「不小心洒出」。" },
      { w: "leak", diff: "leak 是「渗漏」，从小孔慢慢漏（the roof leaks）；spill 是大量洒出或溢出。" }
    ],
    quiz: [
      { q: "The conflict spilled <code>______</code> into the neighbouring countries.",
        opts: ["over", "out", "off", "in"], a: 0, kind: "搭配",
        why: "「溢出、波及」用 <b>spill over into</b>。spill out 是「倒出来」（实物）；spill off 不成短语；spill in 也不构成这个意思。" },
      { q: "spill 与 pour 的差别是：",
        opts: ["spill 是不小心洒出；pour 是有意、可控地倒",
               "pour 是意外洒出",
               "两者完全同义",
               "spill 只能用于油"], a: 0, kind: "辨析",
        why: "I spilled my coffee 是「把咖啡洒了」；She poured the tea 是「她把茶倒上」。B 反了；C 错；D 错，spill water、spill the beans 都常用。" }
    ]
  },

  "spin": {
    core: "<strong>转圈</strong>——旋转；也可指「编故事」。",
    use: [
      "及物/不及物：<b>spin a wheel</b>（转轮子）；<b>The earth spins.</b>",
      "<b>spin a story / a tale</b>：编故事、编一套说法。",
      "<b>spin out of control</b>：失去控制；<b>a spin doctor</b>：公关顾问。"
    ],
    colloc: [
      ["spin around", "转身、旋转"],
      ["spin a story", "编故事"],
      ["spin out of control", "失控"],
      ["a spin doctor", "公关顾问"]
    ],
    collocNote: "spin 的三态是 spin–spun–spun（过去式多作 spun）。spin a story 是「编出一套说法」（不是转故事）；spin out of control 是「失控打转」。",
    confuse: [
      { w: "rotate", diff: "rotate 是「绕轴旋转」，正式（The earth rotates on its axis）；spin 更口语，转得快。" },
      { w: "turn", diff: "turn 是「转、转向」，最通用（turn left / turn the page）；spin 是快速转圈。" }
    ],
    quiz: [
      { q: "The car spun <code>______</code> of control on the icy road.",
        opts: ["out", "off", "away", "over"], a: 0, kind: "搭配",
        why: "「失控」固定说 <b>spin out of control</b>。spill/spin 的 out of 表示「从控制中出去」；off、away、over 都不合这个短语。" },
      { q: "spin 与 rotate 的差别是：",
        opts: ["spin 转得快、口语；rotate 是绕轴旋转，正式",
               "rotate 转得快",
               "两者完全同义",
               "spin 只能用于地球"], a: 0, kind: "辨析",
        why: "The earth rotates on its axis 是「地球自转」；The dancer spun around 是「舞者转圈」。B 反了；C 错；D 错，spin a wheel、spin a story 都很常见。" }
    ]
  },

  "spirit": {
    core: "<strong>气</strong>——精神、士气；复数也可指「情绪、烈酒」。",
    use: [
      "<b>team / fighting spirit</b>：团队精神、斗志。",
      "<b>in high / good spirits</b>：情绪好；<b>in low spirits</b>：消沉。",
      "也指「鬼魂、灵魂」（the Holy Spirit 圣灵）。"
    ],
    colloc: [
      ["team spirit", "团队精神"],
      ["in high spirits", "情绪高涨"],
      ["the spirit of", "……的精神"],
      ["a kindred spirit", "意气相投的人"]
    ],
    collocNote: "spirit 单数是「精神、灵魂」（不可数），复数 spirits 是「情绪」或「烈酒」。in good spirits 是「情绪好」（不是「好精神」）；spirits 作烈酒时也是复数。",
    confuse: [
      { w: "soul", diff: "soul 是「灵魂」，偏宗教、个体；spirit 更宽，可指精神、士气、鬼魂。" },
      { w: "mind", diff: "mind 是「心智、头脑」（keep in mind）；spirit 是「精神、心态」。" }
    ],
    quiz: [
      { q: "The team showed great <code>______</code> in the second half.",
        opts: ["spirit", "spirits", "spiritual", "spirited"], a: 0, kind: "语法",
        why: "「斗志、精神」作不可数名词用单数 <b>spirit</b>（great spirit）。spirits 是「情绪、烈酒」；spiritual 是形容词；spirited 是形容词/分词。" },
      { q: "spirit 与 soul 的差别是：",
        opts: ["spirit 可指精神、士气、鬼魂；soul 偏灵魂（宗教、个体）",
               "soul 是团队精神",
               "两者完全同义",
               "spirit 只能指烈酒"], a: 0, kind: "辨析",
        why: "team spirit 是「团队精神」；the soul 是「灵魂」（宗教）。B 反了；C 错；D 错，spirit 最常义就是「精神」。" }
    ]
  },

  "spite": {
    core: "<strong>恶意</strong>——也可用于 in spite of = 尽管。",
    use: [
      "<b>in spite of</b>：尽管（介词短语，后接名词/动名词）。",
      "<b>out of spite</b>：出于恶意。",
      "不能接从句：<b>in spite of the fact that…</b>（加 the fact that 才可以）。"
    ],
    colloc: [
      ["in spite of", "尽管"],
      ["out of spite", "出于恶意"],
      ["in spite of oneself", "不由自主地"],
      ["despite", "尽管（介词）"]
    ],
    collocNote: "in spite of 后接名词或动名词，不接从句；要接从句用 although 或 in spite of the fact that。despite 与 in spite of 同义，但 despite 后不能加 of。",
    confuse: [
      { w: "despite", diff: "despite 是「尽管」，与 in spite of 同义但不能加 of（despite the rain）；in spite of 必须带 of。" },
      { w: "although", diff: "although 是连词，后接从句（Although it rained…）；in spite of 是介词短语，后接名词。" }
    ],
    quiz: [
      { q: "<code>______</code> spite of the heavy rain, the match went ahead.",
        opts: ["In", "On", "At", "With"], a: 0, kind: "搭配",
        why: "固定短语 <b>in spite of</b>（尽管），介词固定用 in。on、at、with 都不能与 spite 构成这个意思——这个短语要整块记。" },
      { q: "in spite of 与 although 的用法差别是：",
        opts: ["in spite of 接名词或动名词；although 接从句",
               "although 接名词",
               "两者用法完全相同",
               "in spite of 只能接动词"], a: 0, kind: "语法",
        why: "in spite of the rain 是介词短语；Although it rained 是连词接从句。B 反了；C 错；D 错，in spite of 后正是接名词或动名词，不接动词原形。" }
    ]
  },

  "split": {
    core: "<strong>劈开、裂开</strong>——分开、分摊。",
    use: [
      "<b>split the bill</b>：分摊账单；<b>split up</b>：分开、分手。",
      "<b>split into</b>：分成（The group split into two）。",
      "<b>a split second</b>：一刹那；<b>split the difference</b>：折中。"
    ],
    colloc: [
      ["split the bill", "分摊账单"],
      ["split up", "分手／拆开"],
      ["split into", "分成"],
      ["a split second", "一刹那"]
    ],
    collocNote: "split 的三态是 split–split–split（不是 splitted）。split up 是「分开/分手」（不及物），split sth 是「劈开」（及物）。",
    confuse: [
      { w: "tear", diff: "tear 是「撕」，偏软物（tear the paper）；split 是「劈开、裂开」，偏硬物或组织分裂。" },
      { w: "divide", diff: "divide 是「划分」，按比例或规则切成几份；split 更强调「裂成两半或分开」。" }
    ],
    quiz: [
      { q: "The class was split <code>______</code> four discussion groups.",
        opts: ["into", "in", "to", "with"], a: 0, kind: "搭配",
        why: "「分成几组」用 <b>split into</b>，into 引出划分的结果。in 表位置；to 表方向；with 表伴随，都不能表示「分成」。" },
      { q: "split 的过去式和过去分词是：",
        opts: ["split / split", "splitted / splitted", "split / splitted", "spat / spat"], a: 0, kind: "语法",
        why: "split 是「AAA 型」动词，原形、过去式、过去分词同形：split–split–split。splitted 是错误形式（受规则动词影响的误写）；spat 是 spit（吐）的过去式，不是 split 的。同类还有 put、cut、hit。" }
    ]
  },

  "spoil": {
    core: "<strong>糟蹋</strong>——食物坏掉，孩子被宠坏，计划被搞砸。",
    use: [
      "<b>spoil the food</b>：食物变坏（The milk spoiled）；<b>spoil sb</b>：宠坏某人。",
      "<b>spoil the fun / the surprise</b>：扫兴、破坏惊喜。",
      "<b>be spoiled</b>：被宠坏（spoiled / spoilt）。"
    ],
    colloc: [
      ["spoil the fun", "扫兴"],
      ["spoil sb", "宠坏某人"],
      ["spoiled food", "变质的食物"],
      ["be spoiled rotten", "被惯坏了"]
    ],
    collocNote: "spoil 两义都含「糟蹋」：食物「变质」（The milk spoiled）、孩子「被宠坏」（a spoiled child）、计划「搞砸」（spoil the plan）。主语一换，译法一换。",
    confuse: [
      { w: "ruin", diff: "ruin 是「毁掉」（ruin one's career），程度更重，常指不可挽回；spoil 偏「坏了、扫兴」。" },
      { w: "damage", diff: "damage 是「损坏」（可修）；spoil 指食物变质或事情被破坏。" }
    ],
    quiz: [
      { q: "The milk <code>______</code> quickly if you leave it out of the fridge.",
        opts: ["spoils", "spoil", "spoilt", "spoiling"], a: 0, kind: "语法",
        why: "主语 the milk 是第三人称单数，一般现在时用 <b>spoils</b>。spoil 是原形（主语复数才用）；spoilt 是过去式/过去分词；spoiling 是现在分词，都不能单独作谓语。" },
      { q: "spoil 与 ruin 的差别是：",
        opts: ["spoil 偏食物变坏、扫兴；ruin 是毁掉，程度更重",
               "ruin 偏食物变坏",
               "两者完全同义",
               "spoil 只能用于孩子"], a: 0, kind: "辨析",
        why: "The milk spoiled 是「牛奶坏了」；The scandal ruined his career 是「丑闻毁了他的前程」。B 反了；C 错；D 错，spoil the surprise 也常用。" }
    ]
  },

  "sponsor": {
    core: "<strong>出钱支持</strong>——赞助商、赞助人；动词是「赞助、发起」。",
    use: [
      "<b>sponsor a team / an event</b>：赞助球队、活动。",
      "<b>a sponsor of</b>：…的赞助商。",
      "也指「发起人、提案人」（议会）：<b>the sponsor of the bill</b>。"
    ],
    colloc: [
      ["sponsor a team", "赞助球队"],
      ["a sponsor of", "……的赞助商"],
      ["an event sponsor", "活动赞助商"],
      ["corporate sponsor", "企业赞助商"]
    ],
    collocNote: "sponsor 与 donor 不同：donor 是「捐赠者」（多为善款、器官），sponsor 是「出钱换曝光」（商业赞助）或「发起人」。一个不求回报，一个求曝光。",
    confuse: [
      { w: "donor", diff: "donor 是「捐赠者」，多指慈善捐款、器官捐献；sponsor 是商业赞助或活动发起。" },
      { w: "investor", diff: "investor 是「投资者」，求投资回报、股权；sponsor 求品牌曝光或支持。" }
    ],
    quiz: [
      { q: "The marathon is sponsored <code>______</code> a local bank.",
        opts: ["by", "with", "from", "on"], a: 0, kind: "搭配",
        why: "被动语态「由…赞助」用 <b>be sponsored by</b>，by 引出赞助方。with、from、on 都不构成这个被动结构。" },
      { q: "sponsor 与 donor 的差别是：",
        opts: ["sponsor 是商业赞助或活动发起；donor 是捐赠者（善款、器官）",
               "donor 是商业赞助",
               "两者完全同义",
               "sponsor 只能指钱"], a: 0, kind: "辨析",
        why: "a sponsor of the football team 是「足球队赞助商」（换曝光）；a blood donor 是「献血者」（不图回报）。B 反了；C 错；D 错，sponsor 可指活动发起人。" }
    ]
  },

  "spot": {
    core: "<strong>一个点</strong>——斑点、地点；动词是「看见、发现」。",
    use: [
      "<b>a spot</b>：斑点、地点；<b>on the spot</b>：当场、立即。",
      "动词：<b>spot sb / sth</b>（看见、认出：spot the difference）。",
      "<b>a scenic spot</b>：景点；<b>a spot of</b>：一点（a spot of tea）。"
    ],
    colloc: [
      ["on the spot", "当场"],
      ["a scenic spot", "景点"],
      ["spot the difference", "找不同"],
      ["be spotted", "被发现"]
    ],
    collocNote: "spot 作动词是「发现、认出」（I spotted him in the crowd），不是「给…点斑点」。spot 作名词：「斑点」（可数）或「地点」（a quiet spot），两义都常见。",
    confuse: [
      { w: "notice", diff: "notice 是「注意到」，中性，可以不经意；spot 是「一眼发现、认出」，偏主动、快速。" },
      { w: "place", diff: "place 是「地方」，最泛；spot 是「一个具体的地点、点」，更口语。" }
    ],
    quiz: [
      { q: "I <code>______</code> him among the crowd at once.",
        opts: ["spotted", "spot", "spotting", "spots"], a: 0, kind: "语法",
        why: "叙述过去的事用过去式 <b>spotted</b>（双写 t）。spot 是原形；spotting 是现在分词；spots 是第三人称单数，与过去时态不合。" },
      { q: "spot 与 notice 的差别是：",
        opts: ["spot 是快速发现、认出；notice 是注意到，中性",
               "notice 更强调一眼认出",
               "两者完全同义",
               "spot 只能用于斑点"], a: 0, kind: "辨析",
        why: "The police spotted the stolen car 是「警方发现了赃车」（快、准）；I noticed a letter on the table 是「注意到桌上有封信」。B 反了；C 错；D 错，spot 作动词也常用。" }
    ]
  },
  "spread": {
    core: "<strong>铺开、伸开</strong>——传播、蔓延。",
    use: [
      "及物/不及物：<b>spread the map</b>（铺开地图）；<b>The news spread fast.</b>",
      "<b>spread over / through</b>：遍布、传遍。",
      "也指「涂抹」：<b>spread butter on bread</b>（把黄油涂在面包上）。"
    ],
    colloc: [
      ["spread the news", "传播消息"],
      ["spread over", "遍布"],
      ["spread out", "铺开／散开"],
      ["spread butter on", "把黄油涂在……上"]
    ],
    collocNote: "spread 的三态同形（spread–spread–spread）；作动词的「展开」（spread the map）、「涂抹」（spread butter）、「传播」（spread the news）都用一个词。",
    confuse: [
      { w: "expand", diff: "expand 是「扩大」，指尺寸、规模变大（expand the business）；spread 是「铺开、传开」。" },
      { w: "distribute", diff: "distribute 是「分发」，把东西分给别人（distribute leaflets）；spread 是「铺开、扩散」。" }
    ],
    quiz: [
      { q: "The news spread <code>______</code> the whole village within an hour.",
        opts: ["through", "over", "into", "onto"], a: 0, kind: "搭配",
        why: "「传遍某地」用 <b>spread through</b>（穿过各处），through 表示遍及。spread over 是「延伸到……上方」（铺开），spread into 是「蔓延进」，都不表「传遍」这个程度。" },
      { q: "spread 与 expand 的差别是：",
        opts: ["spread 是铺开、传播；expand 是扩大（尺寸、规模）",
               "expand 是传播",
               "两者完全同义",
               "spread 只能用于地图"], a: 0, kind: "辨析",
        why: "The fire spread quickly 是「火势蔓延」；The company expanded rapidly 是「公司迅速扩张」。B 反了；C 错；D 错，spread butter、spread the news 都常用。" }
    ]
  },

  "spring": {
    core: "<strong>春天</strong>——也是「泉水、弹簧、跳起」。",
    use: [
      "<b>in spring</b>：在春天（季节前不加 the）。",
      "<b>a hot spring</b>：温泉；<b>spring up</b>：突然出现、涌现。",
      "作动词：<b>spring out of bed</b>（一跃而起）；<b>spring from</b>：起源于。"
    ],
    colloc: [
      ["in spring", "在春天"],
      ["a hot spring", "温泉"],
      ["spring up", "涌现"],
      ["spring from", "起源于"]
    ],
    collocNote: "spring 的季节义无冠词（in spring），名词「泉」「弹簧」可数（a hot spring / a spring mattress），动词「跳跃」（spring up = 跳起、涌现）要靠搭配分辨。",
    confuse: [
      { w: "jump", diff: "jump 是「跳」，最通用（jump over the fence）；spring 是「弹跳、一跃」，更有力、更突然。" },
      { w: "fountain", diff: "fountain 是「喷泉」，人工水池；spring 是「泉」，天然涌出的水。" }
    ],
    quiz: [
      { q: "New businesses sprang <code>______</code> all over the city in the 1990s.",
        opts: ["up", "out", "off", "in"], a: 0, kind: "搭配",
        why: "「涌现、突然出现」用 <b>spring up</b>，spring 的过去式是 sprang。spring out 是「跳出来」，spring off 是「弹开」，都不表「批量涌现」。" },
      { q: "spring 与 jump 的差别是：",
        opts: ["spring 是一跃而起、有弹性；jump 是跳，最通用",
               "jump 更有力",
               "两者完全同义",
               "spring 只能指季节"], a: 0, kind: "辨析",
        why: "He sprang to his feet 是「他一跃而起」（带突然性）；The child jumped over the puddle 是「跳过水坑」。B 反了；C 错；D 错，spring 也指泉、弹簧。" }
    ]
  },

  "square": {
    core: "<strong>四条边等长的方形</strong>——正方形、广场；也指「平方」。",
    use: [
      "<b>a square</b>：正方形、广场（Times Square）。",
      "<b>square metres</b>：平方米（面积）。",
      "<b>fair and square</b>：光明正大；<b>square up to</b>：摆开架势面对。"
    ],
    colloc: [
      ["a public square", "公共广场"],
      ["square metres", "平方米"],
      ["fair and square", "光明正大"],
      ["square up to", "勇敢面对"]
    ],
    collocNote: "square 作「广场」是可数的公共场所（Trafalgar Square 特拉法加广场），作面积单位常写 square metres（平方米）。中文「广场」与「方形」同词，英文也同形，靠语境。",
    confuse: [
      { w: "plaza", diff: "plaza 是「广场」，多指商业区、建筑前的开阔地（a shopping plaza）；square 更常指城市广场。" },
      { w: "block", diff: "block 是「街区」（美式），也指积木、方块；square 是几何方形或广场。" }
    ],
    quiz: [
      { q: "The new office covers 2,000 <code>______</code> metres.",
        opts: ["square", "squared", "squaring", "squarer"], a: 0, kind: "搭配",
        why: "面积「平方米」固定说 <b>square metres</b>，square 作定语修饰 metres。squared 是「平方的」动词分词（2 squared is 4）；squaring、squarer 都不修饰 metres。" },
      { q: "square 与 plaza 的差别是：",
        opts: ["square 是城市广场或正方形；plaza 多指商业区、建筑前的开阔地",
               "plaza 是正方形",
               "两者完全同义",
               "square 只能指面积"], a: 0, kind: "辨析",
        why: "Trafalgar Square 是「特拉法加广场」；a shopping plaza 是「购物广场」（前有停车场、商铺）。B 反了；C 错；D 错，square 也指正方形、平方。" }
    ]
  },

  "squeeze": {
    core: "<strong>用力挤</strong>——挤出汁来、挤进去。",
    use: [
      "<b>squeeze the juice</b>：挤汁；<b>squeeze into</b>：挤进（squeeze into a crowded bus）。",
      "也可指「紧缩」：<b>squeeze spending</b>（压缩开支）。",
      "<b>a squeeze</b>：挤一下（give sb a squeeze）；<b>a tight squeeze</b>：挤得紧。"
    ],
    colloc: [
      ["squeeze the juice", "挤汁"],
      ["squeeze into", "挤进"],
      ["squeeze out", "挤出／榨干"],
      ["a tight squeeze", "很挤"]
    ],
    collocNote: "squeeze 与 press 不同：squeeze 是「用手挤、压出内容物」（squeeze an orange），press 是「按、压平」（press the button）。squeeze into 是「硬挤进」。",
    confuse: [
      { w: "press", diff: "press 是「按、压」（press the button / press clothes）；squeeze 是「挤出内容物」。" },
      { w: "crush", diff: "crush 是「压碎、压扁」（crush the can）；squeeze 是「挤压出水/内容」。" }
    ],
    quiz: [
      { q: "She managed to squeeze <code>______</code> the crowded bus just before the doors closed.",
        opts: ["into", "in", "onto", "to"], a: 0, kind: "搭配",
        why: "「挤进（某空间）」用 <b>squeeze into</b>，into 表进入内部。in 作介词要具体容器（squeeze in the box）但少用；onto 是到表面上；to 表方向，都不合。" },
      { q: "squeeze 与 press 的差别是：",
        opts: ["squeeze 是挤、压出内容物；press 是按、压平",
               "press 是挤出内容物",
               "两者完全同义",
               "squeeze 只能用于橙子"], a: 0, kind: "辨析",
        why: "She squeezed the lemon 是「挤柠檬汁」；Press the green button 是「按绿色按钮」。B 反了；C 错；D 错，squeeze into a bus、squeeze spending 都常用。" }
    ]
  },

  "stable": {
    core: "<strong>站得稳的</strong>——稳定的；名词是「马厩」。",
    use: [
      "<b>a stable economy / relationship</b>：稳定的经济、关系。",
      "<b>remain / keep stable</b>：保持稳定。",
      "名词 <b>a stable</b>：马厩（a horse stable）。"
    ],
    colloc: [
      ["a stable relationship", "稳定的关系"],
      ["remain stable", "保持稳定"],
      ["a stable economy", "稳定的经济"],
      ["a horse stable", "马厩"]
    ],
    collocNote: "stable 与 steady 不同：stable 是「不易变动、稳固」（stable prices），steady 是「匀速、有规律」（a steady increase），也可指人可靠。",
    confuse: [
      { w: "steady", diff: "steady 偏匀速、持续、可靠（a steady job / a steady pace）；stable 偏「稳固不变」。" },
      { w: "firm", diff: "firm 是「坚固的、坚定的」（a firm decision）；stable 更系统，与 unstable 相对。" }
    ],
    quiz: [
      { q: "Prices have remained <code>______</code> for the past six months.",
        opts: ["stable", "stably", "stability", "stabilize"], a: 0, kind: "语法",
        why: "remain 是系动词，后接形容词 <b>stable</b> 作表语。stably 是副词；stability 是名词；stabilize 是动词，都不能作 remain 的表语。" },
      { q: "stable 与 steady 的差别是：",
        opts: ["stable 是不易变动、稳固；steady 偏匀速、持续、可靠",
               "steady 是不易变动",
               "两者完全同义",
               "stable 只能用于马厩"], a: 0, kind: "辨析",
        why: "stable prices 是「价格稳定」（没有大波动）；a steady increase 是「稳步上升」（匀速）。B 反了；C 错；D 错，stable economy、stable relationship 都常用。" }
    ]
  },

  "staff": {
    core: "<strong>一根杖</strong>——全体职员（集合名词）。",
    use: [
      "<b>a staff</b>：全体职工（集合名词，英式谓语可单可复，美式多单数）。",
      "复数「员工们」用 <b>members of staff</b>（不说 staffs）。",
      "作动词：<b>be staffed by volunteers</b>（由志愿者充当工作人员）。"
    ],
    colloc: [
      ["a member of staff", "一名员工"],
      ["staff training", "员工培训"],
      ["staff turnover", "人员流动率"],
      ["be staffed by", "由……担任工作人员"]
    ],
    collocNote: "staff 是集合名词：说「两名员工」用 two members of staff 或 two staff members，不用 two staffs（staves 是「手杖／五线谱」）。",
    confuse: [
      { w: "employee", diff: "employee 是个体可数名词（three employees）；staff 是「全体员工」集合名词。" },
      { w: "personnel", diff: "personnel 指人事部门或全体人员，更正式、偏管理语境（personnel department）。" }
    ],
    quiz: [
      { q: "The hospital is short of <code>______</code> at night.",
        opts: ["staff", "staffs", "the staffs", "staff's"], a: 0, kind: "语法",
        why: "「人手、员工」是不可数性质的集合名词 <b>staff</b>，用单数形式。staffs 是错误复数（staves 才指手杖）；the staffs、staff's 都不合。" },
      { q: "staff 与 employee 的差别是：",
        opts: ["staff 是集合名词「全体员工」；employee 是个体员工，可数",
               "employee 是集合名词",
               "两者完全同义",
               "staff 的复数是 staffs"], a: 0, kind: "辨析",
        why: "The staff are friendly 是「员工都很友好」（整体）；He is a new employee 是「他是新员工」（个体）。B 反了；C 错；D 错，复数说 members of staff。" }
    ]
  },

  "stage": {
    core: "<strong>站的地方</strong>——舞台；也是「阶段」。",
    use: [
      "<b>on stage</b>：在台上（演出中）；<b>at this stage</b>：在这个阶段。",
      "<b>the early / final stage</b>：早期／最后阶段。",
      "作动词：<b>stage a protest / an exhibition</b>（举行抗议、举办展览）。"
    ],
    colloc: [
      ["on stage", "在台上"],
      ["at this stage", "在这个阶段"],
      ["the early stage", "早期阶段"],
      ["stage a protest", "举行抗议"]
    ],
    collocNote: "stage 两义：舞台（on stage 演出中）、阶段（at this stage 到这一步）。作动词是「组织、举行」（stage a protest / an exhibition）。",
    confuse: [
      { w: "phase", diff: "phase 是「阶段」，偏过程的一个时期（the first phase of the project）；stage 更常指发展步骤，也指舞台。" },
      { w: "platform", diff: "platform 是「站台、平台」（a train platform）；stage 是演出舞台。" }
    ],
    quiz: [
      { q: "The project is still <code>______</code> an early stage.",
        opts: ["at", "in", "on", "during"], a: 0, kind: "搭配",
        why: "「在某个阶段」固定用 <b>at + 阶段</b>（at an early stage / at this stage），不是 in。on 用于 on stage（舞台上）；during 后接时间段（during the war）。" },
      { q: "stage 与 phase 的差别是：",
        opts: ["stage 指发展阶段，也指舞台；phase 指过程的一个时期",
               "phase 是舞台",
               "两者完全同义",
               "stage 只能作动词"], a: 0, kind: "辨析",
        why: "The project is at an early stage 是「项目处于早期」；The first phase of the trial 是「试验的第一阶段」（偏时期划分）。B 反了；C 错；D 错，stage 是名词也作动词。" }
    ]
  },

  "stain": {
    core: "<strong>渗进材料里的污迹</strong>——污渍；动词是「弄脏、玷污」。",
    use: [
      "<b>a stain on</b>：…上的污渍；<b>remove a stain</b>：去渍。",
      "作动词：<b>stain the shirt</b>（弄脏衬衫）；<b>stain one's reputation</b>（玷污名声）。",
      "<b>stained glass</b>：彩色玻璃（stained 过去分词作形容词）。"
    ],
    colloc: [
      ["a stain on", "……上的污渍"],
      ["remove a stain", "去除污渍"],
      ["stained glass", "彩色玻璃"],
      ["stain one's reputation", "玷污名声"]
    ],
    collocNote: "stain 与 spot 不同：stain 是「渗进去、难去掉的渍」（ink stain / rust stain），spot 是「小点、斑点」（a spot of paint）。stain 也可作动词「染色」（stained glass 彩色玻璃）。",
    confuse: [
      { w: "spot", diff: "spot 是「斑点、小点」，未必渗入；stain 是「渗开的污渍」，更难清除。" },
      { w: "mark", diff: "mark 是「记号、痕迹」，泛指（a mark on the wall）；stain 偏污渍、染色。" }
    ],
    quiz: [
      { q: "Can you get this coffee <code>______</code> out of the carpet?",
        opts: ["stain", "spot", "dirt", "mark"], a: 0, kind: "搭配",
        why: "「咖啡渍」固定说 <b>a coffee stain</b>（渗进布里的渍）。spot 是「小点」（a spot of coffee 不指渍）；dirt 是「污垢」不可数；mark 是「记号」，与咖啡的渍不搭。" },
      { q: "stain 与 spot 的差别是：",
        opts: ["stain 是渗进去的污渍，难去除；spot 是小点、斑点",
               "spot 是渗进去的污渍",
               "两者完全同义",
               "stain 只能用于衣服"], a: 0, kind: "辨析",
        why: "a red wine stain on the tablecloth 是「桌布上的红酒渍」（渗进去）；a leopard's spots 是「豹子的斑点」。B 反了；C 错；D 错，stain one's reputation 也常用。" }
    ]
  },
  "stake": {
    core: "<strong>钉在地上的「桩」</strong>——由此引申出「赌注、股份、利害关系」；作动词是「拿…冒险、以…担保」。",
    use: [
      "名词三义：<b>木桩</b>（drive a stake into the ground）；<b>股份、利害关系</b>（have a stake in the company）；<b>赌注</b>（play for high stakes）。",
      "介词短语 <b>at stake</b>「处于危险中、关系到…」，常作表语或后置定语：The future of the town is at stake.",
      "动词 <b>stake sth on sth</b>「拿…在…上下注、以…担保」：He staked his reputation on the deal."
    ],
    colloc: [
      ["at stake", "处于危险中；关系到"],
      ["have a stake in", "在…中有利害关系"],
      ["stake a claim", "声明所有权"],
      ["stake ... on", "拿…在…上下注"]
    ],
    collocNote: "stake 由「木桩」到「赌注」再到「股份」：桩子钉进地里就是划界宣示，押上去的便是赌注。at stake 永远不放名词前作定语，要说 The issue at stake is…",
    confuse: [
      { w: "bet", diff: "bet 是「打赌」这一动作（bet on a horse）；stake 更强调押上的「本钱、赌注」，也指「股份、利害关系」。" },
      { w: "stock", diff: "stock 是「股票、存货」的总称（shares of stock）；stake 是具体的「持股份额、利害关系」（a 40% stake in the firm）。" }
    ],
    quiz: [
      { q: "Thousands of jobs are <code>______</code> if the factory closes.",
        opts: ["at stake", "in stake", "on stake", "with stake"], a: 0, kind: "搭配",
        why: "at stake 是固定搭配「处于危险中、生死攸关」，作表语放在 be 动词之后；其余三个介词搭配不成立。" },
      { q: "The two sides <code>______</code> their reputation on the deal.",
        opts: ["bet", "stood", "staked", "stocked"], a: 2, kind: "搭配",
        why: "stake sth on sth「拿…在…上下注、以…担保」，这里用过去式 staked，选 C。stand 是「站立、忍受」；stock 是「备货」。" }
    ]
  },
  "stand": {
    core: "<strong>站直、立住</strong>——由「站立」引申出「坐落、忍受、摊位、看台、立场」。",
    use: [
      "不规则动词 stand–stood–stood。短语：<b>stand for</b> 代表、主张、容忍；<b>stand out</b> 显眼、突出；<b>stand by</b> 支持、袖手旁观、待命。",
      "<b>can't stand</b> + 名词/代词/doing「无法忍受」（I can't stand waiting.）。此义多用于否定句或疑问句。",
      "名词：<b>摊位</b>（a fruit stand）；<b>看台</b>（the stands，常用复数）；<b>立场</b>（take a stand on the issue）。"
    ],
    colloc: [
      ["stand for", "代表；支持；容忍"],
      ["stand out", "显眼；突出"],
      ["stand by", "支持；袖手旁观；待命"],
      ["take a stand", "表明立场"]
    ],
    collocNote: "stand 作「忍受」只用于否定或疑问：I can't stand it；作「代表」必须用 stand for；作「立场」是 take a stand（on sth），介词用 on。",
    confuse: [
      { w: "bear", diff: "bear 与 stand 都可译「忍受」，但 bear 更书面，可用于肯定句（She bore the pain bravely）；stand 的「忍受」多出现在否定句。" },
      { w: "sit", diff: "sit 是「坐」，stand 是「站」；表「坐落」两者都可用（The house stands/sits on a hill），stand 更强调高耸醒目。" }
    ],
    quiz: [
      { q: "I can't <code>______</code> people who talk loudly in the library.",
        opts: ["to stand", "stand", "standing", "stood"], a: 1, kind: "语法",
        why: "can't 是情态动词，后接动词原形，can't stand 意为「无法忍受」，选 B。can't 后不加 to do；standing 是分词，不能单独作谓语；stood 是过去式。" },
      { q: "What does the abbreviation UN <code>______</code>?",
        opts: ["stand by", "stand out", "stand up", "stand for"], a: 3, kind: "搭配",
        why: "stand for「代表、表示」，UN 代表 United Nations，选 D。stand by 是「支持、待命」；stand out 是「显眼」；stand up 是「起立」。" }
    ]
  },
  "standard": {
    core: "<strong>立起来的标杆</strong>——「标准、规格、水准」；原指军旗，也作形容词「标准的、普通的」。",
    use: [
      "名词：<b>standard of living</b> 生活水平；<b>set/meet/raise a standard</b> 设定/达到/提高标准；<b>by any standard</b> 无论按什么标准。",
      "形容词：<b>standard English</b> 标准英语；<b>the standard model</b> 标准型号；<b>the standard practice</b> 惯常做法。作定语时一般不用比较级。",
      "复数 <b>standards</b> 常指「道德水准、行为准则」：moral standards、standards of behaviour。"
    ],
    colloc: [
      ["standard of living", "生活水平"],
      ["meet the standard", "达到标准"],
      ["standard practice", "惯常做法"],
      ["standards of behaviour", "行为准则"]
    ],
    collocNote: "standard 作「标准、水准」可数：a high standard / high standards；作形容词「标准的」一般不作比较，与 normal（正常的）不同。",
    confuse: [
      { w: "criterion", diff: "criterion 是「据以判断的准则」，单数 criterion、复数 criteria，偏学术判断；standard 是公认可衡量的「标准、水准」。" },
      { w: "level", diff: "level 是「水平、层次、高度」，说高低；standard 是「应达到的规格、规范」，带有要求意味。" }
    ],
    quiz: [
      { q: "The pay is low by any <code>______</code>.",
        opts: ["level", "criterion", "standard", "average"], a: 2, kind: "搭配",
        why: "by any standard「无论按什么标准」是固定说法，选 C。level 说高低（at a high level）；criterion 是可数的判断准则，无 by any criterion 这种说法；average 是「平均」。" },
      { q: "The application must meet certain <code>______</code>.",
        opts: ["criteria", "criterions", "criterion", "standard"], a: 0, kind: "语法",
        why: "certain 后接复数名词，criterion 的复数是 criteria，选 A。criterions 不是规范形式；criterion 是单数；standard 单数与 certain 连用不自然。" }
    ]
  },
  "stare": {
    core: "<strong>瞪大眼睛盯着看</strong>——长时间不动眼珠地「凝视」，常带惊讶、好奇或无礼的意味。",
    use: [
      "不及物：<b>stare at sb/sth</b>（He stared at the screen.）；<b>stare into the distance</b> 凝视远方；<b>stare in disbelief</b> 难以置信地瞪着眼。",
      "<b>stare sb in the face</b>「（危险、事实）就在某人眼前、迫在眉睫」：The answer was staring me in the face.",
      "名词：<b>a blank stare</b> 木然的凝视；<b>give sb a dirty stare</b> 恶狠狠地瞪某人一眼。"
    ],
    colloc: [
      ["stare at", "盯着…看"],
      ["stare into the distance", "凝视远方"],
      ["stare in disbelief", "难以置信地盯着"],
      ["be staring sb in the face", "就在眼前；迫在眉睫"]
    ],
    collocNote: "stare 后必须加 at 才能带宾语：stare at the stranger；不带宾语时是 stare into the distance。名词 stare 可数，常用 a blank stare。",
    confuse: [
      { w: "glance", diff: "glance 是「快速看一眼」（glance at one's watch），有目的但不持续；stare 是「长时间盯着看」，往往失礼。" },
      { w: "gaze", diff: "gaze 是「出神地凝视、凝望」（gaze at the stars），带赞美或沉思色彩；stare 强调瞪大眼睛，多因惊讶或不礼貌。" }
    ],
    quiz: [
      { q: "It is rude to <code>______</code> at people in public.",
        opts: ["glance", "peep", "notice", "stare"], a: 3, kind: "辨析",
        why: "公共场合「盯着人看」是失礼的，用 stare at，选 D。glance 是飞快一瞥；peep 是「偷看、窥视」；notice 是「注意到」。" },
      { q: "The answer was staring me <code>______</code> the face.",
        opts: ["at", "in", "on", "to"], a: 1, kind: "搭配",
        why: "stare sb in the face / be staring sb in the face 是固定搭配，「就在眼前」，介词只能用 in，选 B。" }
    ]
  },
  "startle": {
    core: "<strong>使（人）突然一惊</strong>——一瞬间的受惊；「吓了一跳」说 be startled，不说 I startled。",
    use: [
      "及物动词：<b>startle sb</b>（The noise startled the baby.）；<b>be startled at/by sth</b>；<b>be startled to do</b>：She was startled to hear her name.",
      "形容词分工：<b>startled</b>「（人）受了惊的」（a startled look）；<b>startling</b>「令人吃惊的」（startling news）。",
      "辨析：startle 是一瞬间的「惊一下」；frighten 是「使害怕」（程度重、可持久）；surprise 是「使意外」（中性）。"
    ],
    colloc: [
      ["startle sb awake", "把某人惊醒"],
      ["be startled by", "被…吓了一跳"],
      ["a startled look", "受惊的表情"],
      ["startling news", "惊人的消息"]
    ],
    collocNote: "startle 是及物动词，主语是「吓人的东西」：The noise startled me；人作主语要说 I was startled by the noise。",
    confuse: [
      { w: "frighten", diff: "frighten 是「吓唬、使恐惧」，程度更重也更持久（frighten the birds away）；startle 只是突然的「惊一下」。" },
      { w: "surprise", diff: "surprise 是「使意外」，可喜可惊，语气中性；startle 只指受惊的生理反应，与高兴无关。" }
    ],
    quiz: [
      { q: "The sudden knock at the door <code>______</code> me.",
        opts: ["startled", "was startled", "startled at", "was startling"], a: 0, kind: "语法",
        why: "startle 是及物动词，直接接宾语 me，主语是敲门声，选 A。B 把主被动搞反（受惊的是 me）；C 多了介词 at；D 进行时不合语境。" },
      { q: "She gave a <code>______</code> look when she heard the news.",
        opts: ["startling", "startle", "startled", "startlingly"], a: 2, kind: "辨析",
        why: "人「受惊的表情」用过去分词 startled，选 C。startling 是「令人吃惊的」，修饰事物或消息；startle 是动词；startlingly 是副词。" }
    ]
  },
  "starve": {
    core: "<strong>饿得没有东西吃</strong>——「挨饿、饿死」；也引申为「强烈渴望、极度缺乏」。",
    use: [
      "不及物：<b>starve to death</b> 饿死；<b>be starving / be starved</b> 口语「饿坏了」；<b>starve oneself</b> 节食挨饿（此时及物）。",
      "引申：<b>be starved of / starve for</b>「极度缺乏、渴望」（be starved of attention 极缺关注）。",
      "名词 <b>starvation</b> 饥饿、饿死（die of starvation）；形容词 <b>starving</b> 常作表语「饿极了的」。"
    ],
    colloc: [
      ["starve to death", "饿死"],
      ["be starving", "饿坏了"],
      ["be starved of", "极度缺乏"],
      ["starve for attention", "渴望关注"]
    ],
    collocNote: "starve 是不及物动词，「我饿坏了」说 I'm starving（现在分词表义，不表示「正在死」）；「使…挨饿」才作及物：starve oneself。",
    confuse: [
      { w: "hungry", diff: "hungry 是形容词「饿的」，指日常那种「饿」；starve 是动词「挨饿、饿得要死」，程度重得多。" },
      { w: "famine", diff: "famine 是名词「饥荒」，指大范围粮食短缺；starve 是动词，指人或动物挨饿。" }
    ],
    quiz: [
      { q: "The plants in the corner are <code>______</code> of light.",
        opts: ["starving", "starved", "starvation", "starve"], a: 1, kind: "搭配",
        why: "be starved of「极度缺乏」用过去分词作形容词，选 B。starving 表「饿极了」，不接 of 表缺乏；starvation、starve 词性或形式不对。" },
      { q: "Which sentence is correct?",
        opts: ["I'm hungry to death.",
               "I'm famine.",
               "I'm starve.",
               "I'm starving—let's eat now."], a: 3, kind: "语义",
        why: "I'm starving 是「饿坏了」的地道说法，选 D。A 表示「饿得要死」应说 starving to death，hungry 不与 to death 搭配；B famine 是名词「饥荒」；C 缺了表语，不能直接用动词原形。" }
    ]
  },
  "state": {
    core: "<strong>摆在那里的样子</strong>——名词「状态、国家、州」；作动词是「正式陈述、声明」。",
    use: [
      "名词：<b>in a state of</b>…（in a state of crisis 处于危机之中）；<b>the state</b> 国家、政府（state-owned 国有的）；<b>a state</b>（美国的）州。",
      "动词：<b>state (that) …</b>「陈述、写明」，较正式：state one's views / The contract states that…。",
      "state / country / nation：state 侧重政权、政治实体；country 侧重国土；nation 侧重人民、民族。"
    ],
    colloc: [
      ["in a state of", "处于…状态"],
      ["state-owned", "国有的"],
      ["the United States", "美国"],
      ["state one's opinion", "陈述观点"]
    ],
    collocNote: "state 作动词只表「正式地说、写明」，日常「说」用 say；「提到」用 mention；「宣称」用 declare。",
    confuse: [
      { w: "condition", diff: "condition 侧重「条件、所处的状况（好坏）」（in good condition）；state 泛指「状态、状况」，还可指「州、国家」。" },
      { w: "country", diff: "country 是「国土、国家（地理意义）」；state 是「政权、政治实体」，或美国的「州」。" }
    ],
    quiz: [
      { q: "Please <code>______</code> your reasons clearly in writing.",
        opts: ["say", "tell", "state", "mention"], a: 2, kind: "搭配",
        why: "state 较正式，意为「陈述、写明」，后面直接接 reasons，选 C。say 接说话内容；tell 须先接人（tell me）；mention 是「顺便提到」，语气太轻。" },
      { q: "state 与 country 的主要差别是：",
        opts: ["state 侧重政权与政治实体，country 侧重国土与地理意义",
               "state 只能指「州」，不能指国家",
               "country 侧重政权，state 侧重人民",
               "两者完全同义"], a: 0, kind: "辨析",
        why: "state 强调政权、政治实体（the state, state-owned），country 强调国土与地理意义，选 A。B 错，state 可指国家；C 把两者说反；D 错。" }
    ]
  },
  "statement": {
    core: "<strong>说出来的正式话</strong>——「声明、陈述」；也指「账单、对账单、报表」。",
    use: [
      "<b>make / issue a statement</b> 发表声明；<b>a joint statement</b> 联合声明；<b>a written statement</b> 书面陈述。",
      "<b>a bank statement</b> 银行对账单；<b>a false statement</b> 虚假陈述（法律用语）。",
      "<b>make a statement</b> 也可指「表明态度、说明问题」：The dress makes a statement. 时尚语境说 a fashion statement。"
    ],
    colloc: [
      ["issue a statement", "发表声明"],
      ["make a statement", "作出陈述；表明态度"],
      ["bank statement", "银行对账单"],
      ["a joint statement", "联合声明"]
    ],
    collocNote: "statement 可数，「发表声明」用 make/issue a statement，不用 say a statement；日常「说一句」用 remark 或 comment。",
    confuse: [
      { w: "announcement", diff: "announcement 是「公告、通知」，面向公众发布消息；statement 是「声明、陈述」，重点在表明立场或事实。" },
      { w: "account", diff: "account 泛指「账户、账目」；statement 是列明每一笔明细的「对账单」（a bank statement）。" }
    ],
    quiz: [
      { q: "The company <code>______</code> a statement denying the rumours.",
        opts: ["said", "did", "took", "made"], a: 3, kind: "搭配",
        why: "make a statement（也可 issue a statement）是固定搭配，选 D。said 要直接接所说的内容；did、took 不与 statement 搭配。" },
      { q: "Your bank <code>______</code> shows every transaction last month.",
        opts: ["bill", "statement", "account", "claim"], a: 1, kind: "辨析",
        why: "bank statement 是「银行对账单」，选 B。bill 是「待付款的账单」；account 是「账户」；claim 是「索赔、声称」。" }
    ]
  },
  "status": {
    core: "<strong>站的位置</strong>——「地位、身份」；也指「（官方认定的）状况、状态」。",
    use: [
      "常见搭配：<b>social status</b> 社会地位；<b>status symbol</b> 身份的象征；<b>marital status</b> 婚姻状况；<b>legal status</b> 法律地位。",
      "<b>the status quo</b> 现状（不可数，前面加 the）；<b>raise / lower one's status</b> 提高/降低地位。",
      "不可数名词：不说 a status；「（暂时的）状态」多用可数的 state（in a state of shock）。"
    ],
    colloc: [
      ["social status", "社会地位"],
      ["status symbol", "身份的象征"],
      ["marital status", "婚姻状况"],
      ["the status quo", "现状"]
    ],
    collocNote: "status 偏「身份、地位、官方认定的资格状态」（legal status, marital status）；state 是「（一时的）状态」（in a poor state）。",
    confuse: [
      { w: "state", diff: "state 是可数的「状态、状况」（in a poor state）；status 多指「身份、地位」或官方认定的「资格状态」。" },
      { w: "rank", diff: "rank 是军队、警界、职场的「军衔、等级」（the rank of colonel）；status 是「社会地位、身份」。" }
    ],
    quiz: [
      { q: "Owning a luxury car is often seen as a <code>______</code> symbol.",
        opts: ["status", "state", "statement", "statue"], a: 0, kind: "搭配",
        why: "status symbol「身份的象征」是固定说法，选 A。state 是「状态、州」；statement 是「声明」；statue 是「雕像」。" },
      { q: "The <code>______</code> quo should not be changed lightly.",
        opts: ["statue", "statute", "status", "state"], a: 2, kind: "搭配",
        why: "status quo 是拉丁短语「现状」，选 C。statue 是「雕像」；statute 是「法规」；state 是「状态、州」。" }
    ]
  },
  "steady": {
    core: "<strong>立得稳、不晃</strong>——「稳定的、平稳的、稳步的」；作动词是「使平稳、扶稳」。",
    use: [
      "形容词：<b>steady progress/growth</b> 稳步的进展/增长；<b>a steady job/income</b> 稳定的工作/收入；<b>a steady pace</b> 均匀的步速。",
      "副词 <b>steadily</b>：Prices rose steadily. 动词：<b>steady oneself</b> 站稳；<b>steady the ladder</b> 扶稳梯子；<b>Steady!</b> 别急、沉着点。",
      "辨析：steady 强调「不忽快忽慢、持续平稳」（steady speed / steady rain）；stable 强调「不容易变动、结构牢固」（stable economy）。"
    ],
    colloc: [
      ["steady progress", "稳步的进展"],
      ["a steady job", "稳定的工作"],
      ["steady growth", "稳步增长"],
      ["hold steady", "保持稳定"]
    ],
    collocNote: "steady 指「均匀、不抖、持续」；stable 指「不易变、牢固」。表「稳步增长」用 steady growth，用 stable growth 会偏向「增长率本身很固定」。",
    confuse: [
      { w: "stable", diff: "stable 是「坚固的、不易动摇的」（a stable economy/government）；steady 是「均匀、不抖、持续稳定的」（a steady pace）。" },
      { w: "firm", diff: "firm 是「结实的、坚定的」（a firm handshake / firm decision）；steady 强调持续而平稳。" }
    ],
    quiz: [
      { q: "He has made <code>______</code> progress in English this term.",
        opts: ["steadily", "steady", "stability", "stable"], a: 1, kind: "语法",
        why: "修饰名词 progress 要用形容词 steady，选 B。steadily 是副词；stability 是名词；stable 侧重「稳固」，不与 progress 搭配表「稳步」。" },
      { q: "She <code>______</code> herself against the wall as the ship rolled.",
        opts: ["stayed", "stood", "stabled", "steadied"], a: 3, kind: "语法",
        why: "steady 作动词意为「使稳住」，steady oneself「站稳」，过去式 steadied，选 D。stayed 是「停留」；stood 是「站」；stabled 是「把马牵进马厩」。" }
    ]
  },
  "steep": {
    core: "<strong>坡度大得近乎垂直</strong>——「陡的」；引申「（价格）高得吓人、（升降）急剧的」。",
    use: [
      "物理：<b>a steep hill/slope/climb</b> 陡峭的山坡/斜坡/攀登；<b>steep stairs</b> 很陡的楼梯。",
      "引申：<b>a steep rise/increase/fall</b> 急剧的升降；<b>a steep price</b> 高得离谱的价格（＝too high，带抱怨口吻）。",
      "副词 <b>steeply</b>：fall steeply 急剧下降；名词 <b>steepness</b> 陡度。"
    ],
    colloc: [
      ["a steep slope", "陡坡"],
      ["a steep rise in prices", "价格飞涨"],
      ["steep stairs", "很陡的楼梯"],
      ["steeply rising", "急剧上升的"]
    ],
    collocNote: "steep 是「坡陡」，high 是「高度大」：a high mountain 山高、a steep mountain 山陡。「价格高」说 a steep price，不说 expensive price。",
    confuse: [
      { w: "high", diff: "high 指「高度大」（a high wall）；steep 指「坡度大」（a steep wall 陡壁）。" },
      { w: "sharp", diff: "sharp 侧重变化的「幅度大、急剧」（a sharp rise）；steep 既可指坡陡，也可搭配 rise/fall 表急剧。" }
    ],
    quiz: [
      { q: "The path climbs <code>______</code> through the forest.",
        opts: ["steep", "steepness", "steeply", "steeped"], a: 2, kind: "语法",
        why: "修饰动词 climbs 要用副词 steeply，选 C。steep 是形容词；steepness 是名词；steeped 是动词「浸泡」的过去式。" },
      { q: "There has been a <code>______</code> rise in house prices.",
        opts: ["steep", "steeply", "height", "high"], a: 0, kind: "搭配",
        why: "a steep rise「猛涨」是固定搭配，选 A。steeply 是副词，不能修饰名词 rise；height 是名词「高度」；high 不与 rise 搭配。" }
    ]
  },
  "steer": {
    core: "<strong>掌舵</strong>——「驾驶、掌方向」；引申「引导、带领（避开危险）」。",
    use: [
      "驾驶：<b>steer a car/boat</b>；<b>steer through</b>（在车流中）穿行；<b>steering wheel</b> 方向盘；<b>power steering</b> 助力转向。",
      "引申：<b>steer sb away from trouble</b> 引导某人避开麻烦；<b>steer the conversation</b> 把握谈话方向；<b>steer clear of</b> 避开、远离。",
      "辨析：drive 是「开车」的通用词；steer 侧重「把握方向、避开障碍」，也用于比喻「引导走向」。"
    ],
    colloc: [
      ["steer clear of", "避开；远离"],
      ["steer through", "（在…中）穿行"],
      ["steer the conversation", "引导谈话"],
      ["steering wheel", "方向盘"]
    ],
    collocNote: "「开车」日常说 drive a car；steer 更强调掌握方向（steer the boat / steer clear of obstacles）。steer clear of 是固定短语，clear 前不加 to。",
    confuse: [
      { w: "drive", diff: "drive 是「开车、驾驭」的通用动词（drive to work）；steer 强调掌握方向、避开障碍，也用于比喻「引导」。" },
      { w: "guide", diff: "guide 是「引领、指导」（guide sb through the museum）；steer 侧重「把控走向」，常指把方向从危险处扳开。" }
    ],
    quiz: [
      { q: "He tried to <code>______</code> the conversation away from politics.",
        opts: ["drive", "guide", "move", "steer"], a: 3, kind: "搭配",
        why: "steer sth away from「把…引开」是固定搭配，选 D。drive 是「驾驶」；guide 是「引领参观、指导」；move 不表「把控方向」。" },
      { q: "Cyclists should <code>______</code> clear of parked cars.",
        opts: ["keep", "steer", "stay", "move"], a: 1, kind: "搭配",
        why: "steer clear of「避开、远离」是固定短语，选 B。keep clear of 虽也成立，但本题考 steer clear of 这一搭配，且 keep 后不接此处的 clear of 结构作「掌方向」义。" }
    ]
  },
  "stem": {
    core: "<strong>植物长叶开花的支撑轴</strong>——「茎、秆、柄」；也指「词干、干细胞」；作动词是「源自、遏止」。",
    use: [
      "名词：<b>flower stems</b> 花茎；<b>stem cells</b> 干细胞；<b>the stem of a word</b> 词干（the stem of running is run）。",
      "动词 <b>stem from</b>「源于、由…造成」：Errors stem from carelessness. 此短语不用被动。",
      "动词 <b>stem the flow/tide</b>「堵住、遏止」（stem the flow of illegal goods；stem the tide of protest）。"
    ],
    colloc: [
      ["stem from", "源于；由…造成"],
      ["stem the flow", "遏止流动"],
      ["stem the tide", "遏止潮流；扭转局面"],
      ["stem cell", "干细胞"]
    ],
    collocNote: "stem from 的主语是「结果」，from 后是「原因」：The problem stems from a lack of funds.（不说 was stemmed from）。",
    confuse: [
      { w: "root", diff: "root 是地下「根」，找根源常用 root（get to the root of the problem）；stem 是地面以上的「茎」，用于短语 stem from「源于」。" },
      { w: "branch", diff: "branch 是「树枝、分支」（公司分部、学科分支）；stem 是「主干、茎」，也指词干。" }
    ],
    quiz: [
      { q: "His fear of dogs <code>______</code> from a childhood accident.",
        opts: ["stems", "steams", "is stemmed", "stemming"], a: 0, kind: "语法",
        why: "stem from「源于」不用被动，主语 His fear 是单数第三人称，选 stems，选 A。steams 是「冒蒸汽」；is stemmed 是被动，不成立；stemming 是非谓语，句子缺谓语。" },
      { q: "The <code>______</code> of the word running is run.",
        opts: ["branch", "root", "stem", "leaf"], a: 2, kind: "语义",
        why: "语言学中「词干」叫 stem，选 C。branch 是「分支、树枝」；root 是「词根」（run 也正是词根，但本句说去掉 -ing 剩下的部分，教材术语为 stem）；leaf 是「叶子」。" }
    ]
  },
  "step": {
    core: "<strong>迈出的一步</strong>——「脚步、台阶、步骤」；作动词是「迈步、踩」。",
    use: [
      "名词：<b>take a step</b> 迈一步、采取措施；<b>step by step</b> 一步步；<b>the first step towards</b>…；<b>watch your step</b> 小心脚下（也指说话行事小心）。",
      "动词：<b>step forward/back/aside</b>；<b>step on</b> 踩到；<b>step up</b> 加快、加大、挺身而出；<b>step down</b> 辞职、下台；<b>step in</b> 介入。",
      "合成词：<b>footstep</b> 脚步声；<b>doorstep</b> 门阶；<b>stepmother</b> 继母（step- 表「继」）。"
    ],
    colloc: [
      ["take steps to do", "采取措施做"],
      ["step by step", "一步一步地"],
      ["step up", "加快；加大；站出来"],
      ["step down", "辞职；下台"]
    ],
    collocNote: "表「措施」时 step 可数、常复数：take steps to reduce pollution，动词用 take，不用 make。",
    confuse: [
      { w: "stair", diff: "stair 是「（一段）楼梯」的一级，常用复数 stairs 指整段楼梯；step 是「台阶、一步」，更强调一级级踩的地方或「步骤」。" },
      { w: "pace", diff: "pace 是「步速、步伐的节奏」（at a fast pace）；step 是具体的「一步、台阶、步骤」。" }
    ],
    quiz: [
      { q: "The government has <code>______</code> steps to reduce air pollution.",
        opts: ["made", "taken", "done", "got"], a: 1, kind: "搭配",
        why: "take steps to do sth「采取措施」是固定搭配，选 B。make、done 不与 steps 这样搭配；got 不规范。" },
      { q: "step 与 pace 的差别是：",
        opts: ["step 只指台阶，pace 只指脚步",
               "step 指步速，pace 指一步",
               "两者完全同义",
               "step 是可数的一步、台阶或步骤；pace 多指步速、节奏"], a: 3, kind: "辨析",
        why: "step 是可数名词「一步、台阶、步骤」，pace 多指「步速、节奏」（at a steady pace），选 D。A、B 把两者说反或说窄；C 错。" }
    ]
  },
  "stick": {
    core: "<strong>细长的木棍</strong>——「棍、棒、手杖」；作动词是「刺、插、粘住、坚持」。",
    use: [
      "动词不规则 stick–stuck–stuck。<b>stick to</b>「坚持（决定、原则）、忠于」；<b>stick out</b>「伸出、显眼」；<b>stick at</b>「死磕（工作）」；<b>stick with</b>「继续支持、继续用」。",
      "名词：<b>a walking stick</b> 手杖；<b>chopsticks</b> 筷子；<b>a stick of chalk/butter</b> 一根粉笔/一块黄油。",
      "<b>be stuck in</b>「被困在、卡在」（stuck in traffic）；<b>get stuck</b> 卡住。注意 stick to 的 to 是介词，后接名词或 doing。"
    ],
    colloc: [
      ["stick to", "坚持；忠于"],
      ["stick out", "伸出；显眼"],
      ["be stuck in", "被困于；卡在"],
      ["stick with", "继续支持；坚持使用"]
    ],
    collocNote: "stick to 的 to 是介词：stick to the plan / stick to doing（不能说 stick to do）；stuck 是 stick 的过去式和过去分词，不是 sticked。",
    confuse: [
      { w: "adhere", diff: "adhere to 更正式，指「遵守（规定、原则）」；stick to 更口语，可用于「坚持计划、说到做到」。" },
      { w: "paste", diff: "paste 指用浆糊「粘贴」（paste a photo onto the page）；stick 是「粘住」的通用词（stick a stamp on），也是名词「棍」。" }
    ],
    quiz: [
      { q: "He <code>______</code> to his decision despite the criticism.",
        opts: ["sticked", "sticked with", "stuck", "sticking"], a: 2, kind: "语法",
        why: "stick 的过去式是 stuck（不规则变化），选 C。sticked 不是规范形式；sticking 是非谓语，句子缺谓语。" },
      { q: "We were <code>______</code> in traffic for two hours.",
        opts: ["stuck", "sticked", "sticky", "sticking"], a: 0, kind: "语法",
        why: "be stuck in「被堵在、困在」，用过去分词 stuck，选 A。sticked 不是词；sticky 是形容词「黏的」；sticking 表主动进行，不合。" }
    ]
  },
  "stiff": {
    core: "<strong>硬得不容易弯</strong>——「硬的、僵的」；引申「生硬的、严厉的、激烈的、高得离谱的」。",
    use: [
      "物理：<b>a stiff brush</b> 硬毛刷；<b>a stiff collar</b> 硬领；<b>feel stiff</b>（运动后浑身发僵）；<b>stiff cardboard</b> 硬纸板。",
      "程度引申：<b>a stiff price</b> 高得离谱的价格；<b>a stiff penalty/fine</b> 严厉的处罚；<b>stiff competition</b> 激烈的竞争；<b>a stiff warning</b> 严正警告。",
      "态度/人：<b>a stiff manner</b> 生硬的举止；<b>stiff upper lip</b>（遇事）坚忍不外露；<b>bore sb stiff</b> 把某人无聊死。"
    ],
    colloc: [
      ["stiff competition", "激烈的竞争"],
      ["a stiff penalty", "严厉的处罚"],
      ["feel stiff", "浑身发僵"],
      ["stiff upper lip", "坚忍克制"]
    ],
    collocNote: "stiff 与 hard：hard 是「质地坚硬」（a hard stone）；stiff 是「难弯、难动、发僵」（stiff brush / stiff neck），引申指价格高、处罚重、竞争激烈。",
    confuse: [
      { w: "hard", diff: "hard 强调「硬度大、不易碎」（a hard stone）；stiff 强调「不易弯折、发僵」（a stiff neck, stiff cardboard）。" },
      { w: "rigid", diff: "rigid 指「严格固定、不可弯、不灵活」（rigid rules / rigid plastic）；stiff 更日常，还带「生硬、拘谨」的意味。" }
    ],
    quiz: [
      { q: "After the long run, my legs felt <code>______</code>.",
        opts: ["hard", "rigid", "stiffly", "stiff"], a: 3, kind: "辨析",
        why: "运动后腿「发僵」用 feel stiff，选 D。hard 指质地硬；rigid 指不可弯、死板；stiffly 是副词，不能接在 feel 后作表语。" },
      { q: "The company faces <code>______</code> competition from overseas rivals.",
        opts: ["hardly", "stiff", "rigid", "stiffly"], a: 1, kind: "搭配",
        why: "stiff competition「激烈的竞争」是固定说法，选 B。hardly 是「几乎不」；rigid 不与 competition 搭配；stiffly 是副词。" }
    ]
  },
  "stimulate": {
    core: "<strong>拿鞭子轻轻抽一下让人动起来</strong>——「刺激、激发、促进」。",
    use: [
      "及物动词，直接带宾语：<b>stimulate the economy/growth/demand</b> 刺激经济/增长/需求；<b>stimulate interest in science</b> 激发对科学的兴趣。",
      "<b>stimulate sb to do</b>：The teacher stimulated the students to think for themselves.；<b>stimulate sb's curiosity</b> 激发好奇心。",
      "派生：<b>stimulus</b> n. 刺激（物），复数 stimuli；<b>stimulating</b> adj. 令人振奋的（a stimulating lecture）；<b>stimulant</b> n. 兴奋剂。"
    ],
    colloc: [
      ["stimulate the economy", "刺激经济"],
      ["stimulate interest in", "激发对…的兴趣"],
      ["a stimulus to growth", "对增长的刺激"],
      ["a stimulating discussion", "令人兴奋的讨论"]
    ],
    collocNote: "stimulate 是及物动词，直接接宾语（stimulate growth），不说 stimulate for growth；名词 stimulus 的复数是 stimuli（拉丁语）。",
    confuse: [
      { w: "simulate", diff: "simulate 是「模拟、假装」（simulate a flight in a simulator）；stimulate 是「刺激、促进」——只差中间两个字母。" },
      { w: "inspire", diff: "inspire 是「激励、启发」（给人灵感或信心）；stimulate 侧重「促进活动、引起反应」，宾语多为经济、兴趣、思考。" }
    ],
    quiz: [
      { q: "The government cut interest rates to <code>______</code> the economy.",
        opts: ["stimulate", "simulate", "simultaneous", "stipulate"], a: 0, kind: "辨析",
        why: "stimulate the economy「刺激经济」，选 A。simulate 是「模拟」；simultaneous 是形容词「同时的」；stipulate 是「规定」。" },
      { q: "The lecture was so <code>______</code> that students stayed to ask questions.",
        opts: ["stimulated", "stimulant", "stimulating", "stimulus"], a: 2, kind: "语法",
        why: "主语 lecture 是「令人振奋的」，用现在分词转化来的形容词 stimulating，选 C。stimulated 是「被刺激的」；stimulant、stimulus 是名词。" }
    ]
  },
  "stir": {
    core: "<strong>搅动</strong>——「搅拌、搅动」；引申「激起（情绪）、挑起（事端）」，也指「轰动、骚动」。",
    use: [
      "及物动词：<b>stir the soup</b> 搅汤；<b>stir in</b> 拌入；<b>stir up</b> 激起、挑起（stir up trouble / memories）；<b>stir sb to do</b> 促使某人做。",
      "被动 <b>be deeply stirred/moved</b> 深受触动；名词 <b>cause/make a stir</b> 引起轰动；<b>give sth a stir</b> 搅一搅。",
      "辨析：stir 是「搅动」（让东西动起来）；mix 是「混合」（把几样合成一体）；whisk 是用打蛋器「快速搅打」。"
    ],
    colloc: [
      ["stir up", "激起；挑起"],
      ["stir in", "拌入"],
      ["make a stir", "引起轰动"],
      ["be deeply stirred", "深受触动"]
    ],
    collocNote: "stir up 带「惹出（麻烦、情绪）」的倾向：stir up trouble/hatred/memories；「激起兴趣」多说 arouse/stimulate interest。",
    confuse: [
      { w: "mix", diff: "mix 是「混合、拌匀」，强调把几样东西合成一体；stir 是「搅动」，只让液体或食物动起来。" },
      { w: "whisk", diff: "whisk 是用打蛋器「快速搅打」（whisk eggs）；stir 是普通「搅拌」，动作慢得多。" }
    ],
    quiz: [
      { q: "The story of the old man <code>______</code> up memories of my childhood.",
        opts: ["stirs", "stirred", "stirring", "stir"], a: 1, kind: "语法",
        why: "叙述过去的事用过去式 stirred，选 B。stir up memories「勾起回忆」；stirs 是现在时单三；stirring 是非谓语。" },
      { q: "stir 与 mix 的差别是：",
        opts: ["stir 指把几种东西混合成一体",
               "mix 只用于液体",
               "stir 只能表示「激起情绪」",
               "stir 是搅动（让东西动起来）；mix 是混合（让几样东西融在一起）"], a: 3, kind: "辨析",
        why: "stir 强调搅动、让东西动起来，mix 强调混合、融成一体，选 D。A 把定义给了 stir；B 太绝对；C 错，stir 也可指搅拌、轰动。" }
    ]
  },
  "stock": {
    core: "<strong>储备在那里的货</strong>——「库存、存货、股票、家畜」；作动词「备货、囤积」，形容词「常用的、老一套的」。",
    use: [
      "名词：<b>in stock</b> 有现货；<b>out of stock</b> 缺货；<b>keep a large stock of</b> 大量备有；<b>stocks and shares</b> 股票与股份；<b>the stock market</b> 股市。",
      "<b>take stock of</b>「盘点、评估」（take stock of the situation）；<b>stock up on</b>「囤积、备足」；<b>stock a shop with</b>「给店铺上货」。",
      "形容词（只作定语）：<b>a stock answer/response</b> 老一套的回答；<b>stock size</b> 标准尺寸。"
    ],
    colloc: [
      ["in stock", "有现货"],
      ["out of stock", "缺货"],
      ["stock up on", "囤积；备足"],
      ["take stock of", "盘点；评估"]
    ],
    collocNote: "stock 作「股票」在美式多用复数 stocks，也统称 the stock market；作「库存」可说 a stock of goods。out of stock 的 stock 不加 s。",
    confuse: [
      { w: "share", diff: "share 是「一股股份」（buy 100 shares）；stock 是「股票」的总称，也指「库存、家畜」。" },
      { w: "inventory", diff: "inventory 是「存货清单、盘点清单」，偏会计用语；stock 是「现货、库存」的日常说法。" }
    ],
    quiz: [
      { q: "Sorry, that size is out of <code>______</code> at the moment.",
        opts: ["stocks", "store", "stock", "storage"], a: 2, kind: "搭配",
        why: "out of stock「缺货」是固定说法，stock 不加 s，选 C。store 是「商店」；storage 是「储存、仓储」；stocks 不与 out of 搭配表缺货。" },
      { q: "People rushed to <code>______</code> up on bottled water before the storm.",
        opts: ["stock", "store", "keep", "save"], a: 0, kind: "搭配",
        why: "stock up on「囤积、备足」是固定搭配，选 A。store up 是「储存（情感、能量）」，不接 on；keep/save up 也不接 on 表囤货。" }
    ]
  },
  "stomach": {
    core: "<strong>肚子里的胃</strong>——「胃、腹部」；作动词是「忍受、吃得下」（多用于否定）。",
    use: [
      "名词：<b>on an empty stomach</b> 空着肚子；<b>have a stomach ache</b> 胃疼/肚子疼；<b>stomach flu</b> 胃肠型感冒；<b>a full stomach</b> 吃饱的肚子。",
      "动词：<b>can't stomach sth</b>「无法容忍、看不下去」（I can't stomach violence.），多用于否定句或疑问句。",
      "<b>a strong stomach</b> 能承受恶心场面；<b>turn one's stomach</b> 令人作呕。"
    ],
    colloc: [
      ["on an empty stomach", "空着肚子"],
      ["have a stomach ache", "胃疼；肚子疼"],
      ["can't stomach", "无法忍受"],
      ["turn one's stomach", "使某人恶心"]
    ],
    collocNote: "「肚子疼」说 have a stomach ache / a pain in the stomach；stomach 作动词「忍受」与 stand、bear 同义，只用于否定或疑问句。",
    confuse: [
      { w: "belly", diff: "belly 是口语「肚子、腹部」（外部），也指动物的肚子；stomach 是「胃」这一器官或腹部。" },
      { w: "abdomen", diff: "abdomen 是医学用语「腹部」，正式、书面；stomach 是日常词，偏重「胃」。" }
    ],
    quiz: [
      { q: "You shouldn't take this medicine <code>______</code> an empty stomach.",
        opts: ["in", "at", "with", "on"], a: 3, kind: "搭配",
        why: "on an empty stomach「空着肚子」固定用介词 on，选 D。" },
      { q: "I can't <code>______</code> the way he treats his staff.",
        opts: ["stomachs", "stomach", "stomachache", "stomaching"], a: 1, kind: "语法",
        why: "stomach 作动词意为「忍受」，can't 后接动词原形，选 B。stomachache 是名词「胃疼」；stomachs 是名词复数或单三；stomaching 不能直接跟在 can't 后单独作谓语。" }
    ]
  },
  "storage": {
    core: "<strong>存放起来</strong>——「储存、贮藏；储藏空间、存储容量」。",
    use: [
      "不可数名词：<b>in storage</b> 存放着（furniture in storage）；<b>storage space/capacity</b> 储存空间/容量；<b>data storage</b> 数据存储；<b>energy storage</b> 能量储存。",
      "<b>storage tank/warehouse</b> 储罐/仓库；<b>put sth into storage</b> 把…收起来存放；<b>cold storage</b> 冷藏。",
      "词性区分：store 作动词「储存」、名词「商店、储备」（a store of food）；storage 只作名词「储存（这一功能）、存储空间」。"
    ],
    colloc: [
      ["in storage", "存放着"],
      ["storage space", "储存空间"],
      ["data storage", "数据存储"],
      ["put into storage", "收起来存放"]
    ],
    collocNote: "storage 是不可数名词，不说 a storage；「一个仓库」是 a warehouse / a storeroom，不是 a storage。",
    confuse: [
      { w: "store", diff: "store 是动词「储存」或名词「商店、储备」（a store of food）；storage 是名词「储存（这一功能）、存储空间」。" },
      { w: "warehouse", diff: "warehouse 是「仓库」这一建筑；storage 指「储存、储藏空间」这一抽象概念。" }
    ],
    quiz: [
      { q: "We keep our winter clothes <code>______</code> storage during the summer.",
        opts: ["in", "on", "at", "under"], a: 0, kind: "搭配",
        why: "in storage「存放着」是固定说法，选 A。" },
      { q: "The phone has 128 GB of internal <code>______</code>.",
        opts: ["store", "storing", "storage", "storages"], a: 2, kind: "辨析",
        why: "名词「存储容量」用不可数 storage，选 C。store 是「商店/储备」；storing 是动名词；storage 不可数，不加 s。" }
    ]
  },
  "storm": {
    core: "<strong>狂风暴雨</strong>——「暴风雨、风暴」；引申「（愤怒、抗议的）风暴、风波」；作动词「猛攻、怒气冲冲地冲」。",
    use: [
      "名词：<b>a thunderstorm/snowstorm/sandstorm</b>；<b>take sth by storm</b> 迅速征服、轰动（The play took Broadway by storm.）；<b>weather the storm</b> 渡过难关；<b>the calm before the storm</b> 暴风雨前的宁静。",
      "引申：<b>a storm of protest/applause</b> 抗议/掌声的风暴；<b>a storm in a teacup</b> 小题大做。",
      "动词：<b>storm out</b> 怒气冲冲地离开；<b>storm into</b> 闯入；<b>storm off</b> 拂袖而去。"
    ],
    colloc: [
      ["a storm of protest", "抗议风暴"],
      ["take ... by storm", "迅速征服；轰动"],
      ["weather the storm", "渡过难关"],
      ["storm out", "愤然离去"]
    ],
    collocNote: "storm 可数：a storm / storms；「在暴风雨中」说 in a storm；「暴风雨般的掌声」是 a storm of applause。",
    confuse: [
      { w: "hurricane", diff: "hurricane 是「飓风」，特指热带气旋，风力极强、有名字；storm 是「暴风雨」的泛称。" },
      { w: "rainstorm", diff: "rainstorm 侧重「暴雨」；storm 泛指风暴，可带雷电、雪、沙，也用于比喻。" }
    ],
    quiz: [
      { q: "The new musical took the city <code>______</code> storm.",
        opts: ["in", "by", "with", "on"], a: 1, kind: "搭配",
        why: "take … by storm「迅速征服、轰动」是固定搭配，选 B。" },
      { q: "storm 与 hurricane 的差别是：",
        opts: ["storm 特指热带气旋",
               "hurricane 是暴风雨的泛称",
               "storm 只指雪暴",
               "storm 是暴风雨的泛称；hurricane 特指热带气旋（飓风）"], a: 3, kind: "辨析",
        why: "storm 是暴风雨、风暴的泛称，hurricane 特指热带气旋，选 D。A、B 把两者说反；C 太窄，storm 也可指雷暴、沙暴。" }
    ]
  },
  "straight": {
    core: "<strong>不弯的</strong>——「直的、笔直的」；也指「直率的、正直的」；副词「径直、直接」。",
    use: [
      "形容词：<b>a straight line/road</b>；<b>straight hair</b> 直发；<b>a straight answer</b> 直截了当的回答；<b>get sth straight</b> 把某事弄清楚；<b>straight A's</b> 全优。",
      "副词（同形，不加 -ly）：<b>go straight home</b> 直接回家；<b>come straight to the point</b> 开门见山；<b>straight away</b> 立刻；<b>keep straight on</b> 一直往前走。",
      "同音异形词：<b>strait</b> n. 海峡（the Strait of Dover），也指「困境」（in dire straits）；拼写只差一个字母。"
    ],
    colloc: [
      ["straight ahead", "正前方"],
      ["go straight home", "直接回家"],
      ["get sth straight", "把某事弄清楚"],
      ["come straight to the point", "开门见山"]
    ],
    collocNote: "straight 的副词形式也是 straight，不加 -ly：go straight home；straightly 几乎不用。注意与 strait（海峡）区分。",
    confuse: [
      { w: "strait", diff: "strait 是名词「海峡」（the Malacca Strait），也指「困境」（in dire straits）；straight 是形容词/副词「直的」。" },
      { w: "direct", diff: "direct 强调「直接的、不绕弯的」（a direct flight）；straight 指形态「直」，也可表「直率、径直」。" }
    ],
    quiz: [
      { q: "Go <code>______</code> ahead and you'll see the station on your left.",
        opts: ["straightly", "strait", "straight", "straighten"], a: 2, kind: "语法",
        why: "go straight ahead「一直往前」用 straight 作副词，不加 -ly，选 C。strait 是「海峡」；straighten 是动词「弄直」。" },
      { q: "Let me get this <code>______</code>: you want to leave early.",
        opts: ["straight", "strait", "straighten", "straightly"], a: 0, kind: "搭配",
        why: "get sth straight「把某事弄明白」是固定搭配，选 A。strait 是「海峡」；straighten 是动词；straightly 几乎不用。" }
    ]
  },
  "strain": {
    core: "<strong>把东西绷紧、拉满</strong>——「拉紧、绷紧」；引申「（身心的）压力、重负」「拉伤、扭伤」「（动植物的）品种、品系」。",
    use: [
      "动词：<b>strain a muscle</b> 拉伤肌肉；<b>strain to hear/see</b> 使劲听/看；<b>strain one's eyes/ears</b> 用眼/耳过度；<b>strain the relationship</b> 使关系紧张。",
      "名词：<b>put a strain on</b> 给…造成压力（The extra work put a strain on her health.）；<b>under strain</b> 处于压力之下；<b>a strain of virus/wheat</b> 一种病毒株/小麦品种。",
      "辨析：strain（拉紧、压力、拉伤）vs stress（精神压力、强调、重音）vs tension（紧张局势、张力）。"
    ],
    colloc: [
      ["put a strain on", "给…造成压力"],
      ["strain a muscle", "拉伤肌肉"],
      ["under great strain", "承受巨大压力"],
      ["a strain of flu", "一种流感病毒"]
    ],
    collocNote: "strain 作名词「压力」可数：a strain on…；作「紧张状态」不可数（under strain）。动词「拉伤」直接接身体部位：strain one's back。",
    confuse: [
      { w: "stress", diff: "stress 侧重精神「压力」，也指「强调、重音」；strain 侧重「绷紧、负荷过重」，可指身体拉伤和关系紧张。" },
      { w: "sprain", diff: "sprain 专指「扭伤关节」（sprain one's ankle 崴脚）；strain 是「拉伤肌肉」（strain a muscle）。" }
    ],
    quiz: [
      { q: "The extra workload put a great <code>______</code> on the team.",
        opts: ["strainer", "sprain", "restraint", "strain"], a: 3, kind: "搭配",
        why: "put a strain on「给…造成压力」是固定搭配，选 D。strainer 是「滤网」；sprain 是「扭伤」；restraint 是「克制、约束」。" },
      { q: "He <code>______</code> his back lifting the heavy box.",
        opts: ["sprained", "strained", "stressed", "straitened"], a: 1, kind: "辨析",
        why: "拉伤肌肉用 strain，选 B。sprain 是扭伤关节（sprain one's ankle）；stress 作动词是「强调」；straitened 是形容词「拮据的」。" }
    ]
  },
  "strange": {
    core: "<strong>别处来的→陌生的</strong>——「奇怪的、陌生的、不熟悉的」。",
    use: [
      "形容词：<b>a strange noise/person</b> 奇怪的声响/陌生人；<b>be strange to sb</b>「对某人来说陌生、不习惯」（The customs are strange to me.）。",
      "<b>strange to say</b> 说来奇怪（插入语）：Strange to say, he won easily.；<b>feel strange</b> 觉得不自在、身体不对劲。",
      "派生：<b>stranger</b> n. 陌生人；<b>strangely</b> adv.（strangely enough 说来奇怪）。注意别把 -r 丢了。"
    ],
    colloc: [
      ["a strange noise", "奇怪的声响"],
      ["be strange to", "对…陌生"],
      ["strange to say", "说来奇怪"],
      ["feel strange", "觉得不对劲"]
    ],
    collocNote: "strange 是形容词「奇怪的、陌生的」，stranger 是名词「陌生人」；「对某人陌生」用 be strange to sb，介词是 to。",
    confuse: [
      { w: "stranger", diff: "stranger 是名词「陌生人」；strange 是形容词「奇怪的、陌生的」。" },
      { w: "foreign", diff: "foreign 是「外国的、外来的、陌生的」，较正式；strange 更日常，也指「奇怪、不寻常」。" }
    ],
    quiz: [
      { q: "It's <code>______</code> that he didn't say goodbye before leaving.",
        opts: ["strange", "stranger", "strangely", "strangeness"], a: 0, kind: "语法",
        why: "It's strange that… 用形容词 strange 作表语，选 A。strangely 是副词；stranger、strangeness 是名词。" },
      { q: "strange 与 foreign 的差别是：",
        opts: ["两者完全同义",
               "foreign 只指「奇怪的」",
               "strange 是日常的「奇怪、陌生」；foreign 是「外国的、外来的」，较正式",
               "strange 只能修饰人"], a: 2, kind: "辨析",
        why: "strange 日常用词，既指「奇怪」也指「陌生」；foreign 强调「外国的、外来的」，较正式，选 C。A、B、D 都不对。" }
    ]
  },
  "strategic": {
    core: "<strong>关乎全局的</strong>——「战略（上）的、有战略意义的、关键的」。",
    use: [
      "作定语/表语：<b>strategic planning/decision</b> 战略规划/决策；<b>a strategic position/location</b> 战略要地；<b>strategic weapons</b> 战略武器。",
      "对比：<b>strategic</b> 是「战略的、宏观布局的」；<b>tactical</b> 是「战术的、短期执行层面的」。",
      "副词 <b>strategically</b>：strategically located 处于战略要冲；名词 <b>strategy</b> 战略。"
    ],
    colloc: [
      ["strategic planning", "战略规划"],
      ["a strategic location", "战略要地"],
      ["strategic decision", "战略决策"],
      ["strategic weapons", "战略武器"]
    ],
    collocNote: "strategic 是 strategy 的形容词，修饰名词；「战略性地」是 strategically；不要用 strategical。",
    confuse: [
      { w: "tactical", diff: "tactical 是「战术的」，指具体、短期的取胜手段；strategic 是「战略的」，指全局、长远的布局。" },
      { w: "strategy", diff: "strategy 是名词「战略」；strategic 是形容词「战略（上）的」——词性不同，不能互换。" }
    ],
    quiz: [
      { q: "The company is making a <code>______</code> decision about entering the Asian market.",
        opts: ["strategy", "strategic", "strategically", "tactic"], a: 1, kind: "语法",
        why: "修饰名词 decision 要用形容词 strategic，选 B。strategy、tactic 是名词；strategically 是副词。" },
      { q: "The port occupies a <code>______</code> location at the mouth of the river.",
        opts: ["strategy", "strategically", "strategy's", "strategic"], a: 3, kind: "搭配",
        why: "a strategic location「战略要地」用形容词修饰 location，选 D。其余是名词或副词。" }
    ]
  },
  "strategy": {
    core: "<strong>将帅的全局谋划</strong>——「战略、策略、计谋」。",
    use: [
      "可数/不可数：<b>a strategy for doing/to do</b> 做…的策略；<b>develop/adopt/pursue a strategy</b> 制定/采取/推行战略；<b>marketing/business strategy</b> 营销/商业战略。",
      "搭配 <b>a strategy for</b>（a strategy for winning）或 to do（a strategy to win），不用 of；复数 <b>strategies</b>。",
      "辨析：<b>strategy</b>（全局战略）vs <b>tactic</b>（具体战术、手段）vs <b>plan</b>（步骤明确的计划）。派生 <b>strategist</b> n. 战略家。"
    ],
    colloc: [
      ["a strategy for", "…的策略"],
      ["adopt a strategy", "采取策略"],
      ["marketing strategy", "营销策略"],
      ["a change of strategy", "改变策略"]
    ],
    collocNote: "strategy 后接 for doing 或 to do；「采取策略」用 adopt/develop/pursue，不用 make a strategy。",
    confuse: [
      { w: "tactic", diff: "tactic 是「战术、具体手段」（delaying tactics 拖延战术）；strategy 是「战略、长远的全局安排」。" },
      { w: "plan", diff: "plan 是「计划」，具体到步骤与时间表；strategy 是「战略、思路」，先定方向。" }
    ],
    quiz: [
      { q: "The team needs a new <code>______</code> for winning away games.",
        opts: ["strategic", "strategically", "strategy", "strategist"], a: 2, kind: "语法",
        why: "冠词 a + 形容词 new + 名词 strategy 作 needs 的宾语，选 C。strategic 是形容词，不能作中心词；strategically 是副词；strategist 指「战略家」。",
      },
      { q: "Cutting prices is only a short-term <code>______</code>; we need a long-term strategy.",
        opts: ["tactic", "strategic", "strategist", "strategically"], a: 0, kind: "辨析",
        why: "与 long-term strategy 对比，短期的具体手段是 tactic，选 A。其余是形容词、指人的名词或副词。" }
    ]
  },
  "stream": {
    core: "<strong>不断往前流的水</strong>——「小溪、水流」；引申「一连串、流」；作动词「流动、流出、在线播放」。",
    use: [
      "名词：<b>a mountain stream</b> 山间小溪；<b>a stream of people/cars</b> 人流/车流；<b>a stream of consciousness</b> 意识流；<b>live stream</b> 直播。",
      "动词：<b>water streamed down the wall</b> 水顺着墙往下淌；<b>light streamed in</b> 光线照进来；<b>tears streamed down her face</b> 泪水滑落。",
      "辨析：<b>stream</b>（小溪、水流）vs <b>river</b>（大河）vs <b>brook</b>（小溪，偏文学）。注意与 <b>steam</b>（蒸汽）拼写只差一个字母。"
    ],
    colloc: [
      ["a mountain stream", "山间小溪"],
      ["a stream of", "一连串的…"],
      ["stream down", "（水、泪）流下"],
      ["live stream", "直播"]
    ],
    collocNote: "stream 可数；「一连串」用 a stream of（a stream of complaints）；stream 是水，steam 是汽。",
    confuse: [
      { w: "steam", diff: "steam 是「蒸汽、水汽」（hot steam）；stream 是「溪流、水流」——少一个字母意思全变。" },
      { w: "brook", diff: "brook 是「小溪」，偏文学、书面；stream 更常用，还可指「水流、一连串」。" }
    ],
    quiz: [
      { q: "Tears <code>______</code> down her face as she read the letter.",
        opts: ["steamed", "streams", "streaming", "streamed"], a: 3, kind: "语法",
        why: "as she read 表过去，主句谓语用过去式 streamed，选 D。steamed 是「冒蒸汽/蒸」；streams 是现在时单三；streaming 是非谓语，本句缺谓语。" },
      { q: "A <code>______</code> of visitors came through the gate.",
        opts: ["steam", "stream", "streams", "streaming"], a: 1, kind: "搭配",
        why: "a stream of「一连串、川流不息的」用单数，选 B。steam 是「蒸汽」；streams 复数不与 a 连用；streaming 是分词。" }
    ]
  },
  "strengthen": {
    core: "<strong>使变强</strong>——「加强、巩固、增强」。",
    use: [
      "<b>strengthen the economy/relationship/bond</b>；<b>strengthen one's position</b> 巩固地位；<b>strengthen the argument</b> 使论点更有力；<b>strengthen ties with</b> 加强与…的联系。",
      "词形链：形容词 <b>strong</b> → 名词 <b>strength</b> → 动词 <b>strengthen</b>；反义 <b>weaken</b>。拼写没有 a。",
      "注意：strengthen 是及物动词，直接接宾语（strengthen the team），不加 up；名词 strength 复数 strengths 指「优点、长处」。"
    ],
    colloc: [
      ["strengthen the economy", "增强经济"],
      ["strengthen ties with", "加强与…的联系"],
      ["strengthen one's position", "巩固地位"],
      ["strengthen the argument", "使论点更有力"]
    ],
    collocNote: "strengthen 不能写 strength up；名词 strength 复数 strengths 常指「长处」（strengths and weaknesses）。",
    confuse: [
      { w: "strength", diff: "strength 是名词「力量、长处」；strengthen 是动词「加强」——注意拼写中间没有 a。" },
      { w: "reinforce", diff: "reinforce 是「加固、增援」（reinforce the wall/troops），偏物理或军事；strengthen 用途更广，可用于关系、论点、经济。" }
    ],
    quiz: [
      { q: "The training course helped <code>______</code> her confidence.",
        opts: ["strengthen", "strength", "strong", "strongly"], a: 0, kind: "语法",
        why: "help (to) do sth 后接动词原形 strengthen，选 A。strength 是名词；strong 是形容词；strongly 是副词。" },
      { q: "The two countries agreed to <code>______</code> ties through trade.",
        opts: ["strengthen up", "strength", "strengthen", "reinforcement"], a: 2, kind: "搭配",
        why: "strengthen ties「加强联系」，strengthen 及物不加 up，选 C。strength 是名词；reinforcement 是名词「加固、增援」。" }
    ]
  },
  "stress": {
    core: "<strong>拉紧→压力</strong>——「压力、紧张」；也指「强调、重音」；作动词「强调、重读」。",
    use: [
      "名词：<b>under stress</b> 处于压力之下；<b>be under a lot of stress</b>；<b>lay/place stress on sth</b> 强调某事；<b>word stress</b> 单词重音。",
      "动词：<b>stress the importance of</b> 强调…的重要性；<b>stress that…</b> 强调说；<b>stress a syllable</b> 重读一个音节。",
      "辨析：stress（精神压力；强调）vs pressure（外界施压、物理压强）vs strain（负荷、拉伤）。"
    ],
    colloc: [
      ["under stress", "处于压力之下"],
      ["stress the importance of", "强调…的重要性"],
      ["lay stress on", "强调"],
      ["stress-related illness", "与压力有关的疾病"]
    ],
    collocNote: "stress 作「压力」不可数（a lot of stress）；作「强调」可说 lay stress on sth；作动词直接跟宾语或 that 从句，不说 stress on sth。",
    confuse: [
      { w: "pressure", diff: "pressure 侧重外界施加的「压强、督促、逼迫」（under pressure to do）；stress 侧重内心的紧张，也指「强调、重音」。" },
      { w: "strain", diff: "strain 是「绷紧、负荷过重、拉伤」（put a strain on）；stress 是「精神压力、强调」。" }
    ],
    quiz: [
      { q: "The coach <code>______</code> the importance of teamwork at every meeting.",
        opts: ["stress", "stressed", "was stressed", "stressing"], a: 1, kind: "语法",
        why: "句子缺谓语，用过去式 stressed「强调」，选 B。was stressed 是「感到有压力」；stress 原形不合时态；stressing 是非谓语。" },
      { q: "Many students are <code>______</code> a lot of stress before the exam.",
        opts: ["in", "on", "at", "under"], a: 3, kind: "搭配",
        why: "be under stress「处于压力之下」用介词 under，选 D。" }
    ]
  },
  "stretch": {
    core: "<strong>把东西拉长</strong>——「伸展、拉长、张开」；也指「一段（路、时间）」「弹性」。",
    use: [
      "动词：<b>stretch one's arms/legs</b> 伸展胳膊/腿；<b>stretch the rope tight</b> 把绳拉紧；<b>stretch out</b> 伸开、平躺；<b>stretch the truth</b> 夸大事实；<b>stretch to</b> 延伸到。",
      "名词：<b>a stretch of road/river</b> 一段路/河；<b>at a stretch</b> 连续地（for hours at a stretch）；<b>by a stretch of the imagination</b> 发挥想象。",
      "形容词（定语）：<b>stretch fabric</b> 弹力面料。辨析：stretch（拉伸、绷紧）vs extend（延伸、扩大范围）vs expand（膨胀、扩大）。"
    ],
    colloc: [
      ["stretch one's legs", "活动活动腿脚"],
      ["stretch out", "伸展开；平躺"],
      ["a stretch of road", "一段路"],
      ["at a stretch", "连续地"]
    ],
    collocNote: "stretch 强调「用力拉长、绷开」（有弹性意味）；extend 是「延长、扩展」（extend the deadline）。「连续地」用 at a stretch。",
    confuse: [
      { w: "extend", diff: "extend 是「延长、扩展」（extend the deadline/road），不一定用力；stretch 强调「拉伸、撑开」，带用力或弹性意味。" },
      { w: "expand", diff: "expand 是「膨胀、扩大」（expand the business/volume）；stretch 是「拉长、伸展」。" }
    ],
    quiz: [
      { q: "After the long flight, she stood up to <code>______</code> her legs.",
        opts: ["stretching", "stretched", "stretch", "stretcher"], a: 2, kind: "搭配",
        why: "stretch one's legs「活动腿脚」，to 后接动词原形，选 C。stretcher 是「担架」；其余形式不对。" },
      { q: "He can work for ten hours <code>______</code> a stretch without a break.",
        opts: ["at", "in", "on", "for"], a: 0, kind: "搭配",
        why: "at a stretch「连续地」是固定短语，选 A。" }
    ]
  },
  "strict": {
    core: "<strong>把规则勒得紧紧的</strong>——「严格的、严厉的；精确的、完全的」。",
    use: [
      "<b>be strict with sb</b> 对某人严格；<b>be strict about/in sth</b> 对某事严格（strict about punctuality）；<b>strict rules/standards</b> 严格的规定/标准。",
      "<b>in the strict sense</b> 严格意义上；<b>a strict vegetarian</b> 严格的素食者（完全不吃蛋奶）；<b>give strict instructions</b> 下达明确指令。",
      "副词 <b>strictly</b>：strictly speaking 严格来说；strictly forbidden 严禁。"
    ],
    colloc: [
      ["be strict with sb", "对某人严格"],
      ["be strict about sth", "对某事严格"],
      ["in the strict sense", "严格意义上"],
      ["strictly speaking", "严格来说"]
    ],
    collocNote: "strict 的介词分工：对人严格用 with（be strict with children）；对行为、纪律严格用 about/in（be strict about lateness）。",
    confuse: [
      { w: "stern", diff: "stern 是「严厉的、板着脸的」，多形容人的表情、态度或手段（a stern warning）；strict 强调遵守规则、要求严格。" },
      { w: "rigid", diff: "rigid 指「死板的、僵硬的、不肯变通的」（rigid rules）；strict 是「要求严格」，仍是合理的。" }
    ],
    quiz: [
      { q: "Our teacher is very strict <code>______</code> us, but she is fair.",
        opts: ["to", "for", "on", "with"], a: 3, kind: "搭配",
        why: "be strict with sb「对某人严格」用介词 with，选 D。对行为、纪律严格用 about/in。" },
      { q: "Smoking is <code>______</code> forbidden in the building.",
        opts: ["strict", "strictly", "strictness", "stricter"], a: 1, kind: "语法",
        why: "修饰过去分词 forbidden 要用副词 strictly「严禁」，选 B。其余为形容词或名词。" }
    ]
  },
  "strike": {
    core: "<strong>猛力一击</strong>——「打击、敲击」；由「打」引申出「罢工」「（钟）敲响」「划（火柴）」「（想法）突然想到」。",
    use: [
      "动词不规则 strike–struck–struck：<b>strike sb</b> 打某人；<b>strike a match</b> 划火柴；<b>strike a balance</b> 取得平衡；<b>be struck by</b>「被…打动/击中」。",
      "名词：<b>go on strike</b> 举行罢工；<b>be on strike</b> 在罢工中；<b>a missile strike</b> 导弹袭击。",
      "引申句型：<b>It struck me that…</b>「我突然想到…」；<b>strike sb as</b>「给某人…的印象」（He strikes me as honest.）。"
    ],
    colloc: [
      ["go on strike", "举行罢工"],
      ["be struck by", "被…打动；被…击中"],
      ["strike a balance", "取得平衡"],
      ["It struck me that", "我突然想到"]
    ],
    collocNote: "strike 的过去式、过去分词都是 struck（不是 striked）。「我突然想到」说 It struck me that…，不说 I struck that…。",
    confuse: [
      { w: "beat", diff: "beat 是「连续地打、击败」（beat the drum / beat the opponent）；strike 是「一次有力的打、击中」，也指「罢工、敲钟、划火柴」。" },
      { w: "attack", diff: "attack 是「进攻、袭击」的通用词（attack the enemy）；strike 作名词可指「空袭、突袭」，也可指「罢工」。" }
    ],
    quiz: [
      { q: "The workers voted to go on <code>______</code> for higher pay.",
        opts: ["strike", "striking", "struck", "striker"], a: 0, kind: "搭配",
        why: "go on strike「举行罢工」是固定搭配，on 是介词，后面接名词 strike，选 A。striking 是分词、struck 是过去式、striker 指「罢工者」，都不合。" },
      { q: "It <code>______</code> me that I had left my keys at home.",
        opts: ["was struck", "has struck by", "struck", "strikes at"], a: 2, kind: "语法",
        why: "It struck me that…「我突然想到」用过去式 struck，选 C。A 把主被动搞反；B 多了 by；D strike at 是「向…打去」，不接 that 从句。" }
    ]
  },
  "string": {
    core: "<strong>细长的绳、线</strong>——「细绳、线、弦」；也指「一串、一系列」；动词「串起、绷紧」。",
    use: [
      "名词：<b>a piece of string</b> 一根细绳（泛指时不可数）；<b>guitar strings</b> 吉他弦；<b>a string of pearls/questions</b> 一串珍珠/一连串问题。",
      "动词不规则 string–strung–strung：<b>string beads</b> 串珠子；<b>be strung with</b> 挂满（彩灯）；<b>string sb along</b> 吊着某人的胃口。",
      "短语：<b>no strings attached</b> 不附带条件；<b>pull strings</b> 走关系、托人情；<b>string orchestra</b> 弦乐队。"
    ],
    colloc: [
      ["a string of", "一串；一连串"],
      ["no strings attached", "不附带条件"],
      ["pull strings", "走后门、托关系"],
      ["guitar strings", "吉他弦"]
    ],
    collocNote: "string 作「细绳」多不可数（a piece of string）；作「一串」可数（a string of…）；作「琴弦」可数，多用复数 strings。",
    confuse: [
      { w: "rope", diff: "rope 是较粗的「绳子、缆绳」（a thick rope）；string 是细的「线、细绳」；thread 是缝衣的「线」。" },
      { w: "series", diff: "series 指「系列」（a series of lectures 系列讲座，单复同形）；string 是「一串、一连串」，更口语、更有「一个接一个」的画面感。" }
    ],
    quiz: [
      { q: "She bought a <code>______</code> of pearls at the market.",
        opts: ["rope", "string", "thread", "line"], a: 1, kind: "搭配",
        why: "a string of pearls「一串珍珠」是固定说法，选 B。rope 是粗绳；thread 是缝衣线；line 是线、队列，都不与 pearls 这样搭配。" },
      { q: "They lent us the money with no strings <code>______</code>.",
        opts: ["attaching", "to attach", "attach", "attached"], a: 3, kind: "搭配",
        why: "no strings attached「不附带任何条件」是固定说法，用过去分词 attached 作后置定语，选 D。" }
    ]
  },
  "strip": {
    core: "<strong>撕/剥成细长的一条</strong>——动词「剥去、脱掉、拆卸」；名词「条、带、狭长地带」。",
    use: [
      "动词（双写 p）：<b>strip off</b> 脱掉、剥下；<b>strip sb of sth</b> 剥夺某人某物（He was stripped of his title.）；<b>strip A from B</b> 从 B 剥去 A。",
      "名词：<b>a strip of paper/cloth/land</b> 一条纸/布/地；<b>a landing strip</b> 简易跑道；<b>comic strip</b> 连环画。",
      "词形区分：<b>strip</b>（条、剥去）vs <b>stripe</b>（条纹）——后者多一个 e，名词。"
    ],
    colloc: [
      ["strip off", "脱掉；剥去"],
      ["be stripped of", "被剥夺"],
      ["a strip of paper", "一条纸"],
      ["landing strip", "简易跑道"]
    ],
    collocNote: "strip 双写 p：stripped / stripping；别与 stripe 的派生词 striped「带条纹的」混。strip 是「条、剥去」，stripe 是「条纹」。",
    confuse: [
      { w: "stripe", diff: "stripe 是「条纹」（a shirt with stripes 条纹衫）；strip 是「一条、剥去」——多一个 e，词性、意思都变。" },
      { w: "peel", diff: "peel 指「削、剥（果皮）」（peel an apple）；strip 指「把覆盖物成条地去掉、剥夺」，可用于 land、title 等抽象对象。" }
    ],
    quiz: [
      { q: "The court <code>______</code> him of his right to drive.",
        opts: ["stripped off", "stripped from", "stripped", "strips"], a: 2, kind: "搭配",
        why: "strip sb of sth「剥夺某人某物」用过去式 stripped，选 C。strip off 是「脱掉衣物」；strip from 结构不成立；strips 时态不对。" },
      { q: "A narrow <code>______</code> of land runs along the river.",
        opts: ["strip", "stripe", "striping", "strips"], a: 0, kind: "辨析",
        why: "a strip of land「一条狭长的地」用 strip，选 A。stripe 是「条纹」；striping 是「条纹装饰」；strips 复数与 a 不搭。" }
    ]
  },
  "stripe": {
    core: "<strong>一条一条的颜色带</strong>——「条纹、斑纹」；引申「（军服上的）臂章、级别」「类型」。",
    use: [
      "名词：<b>a zebra's stripes</b> 斑马的条纹；<b>stars and stripes</b> 星条旗（美国国旗）；形容词 <b>striped</b> 带条纹的（a striped shirt）。",
      "引申：<b>of all stripes</b>「各种各样的、各色各样的」（politicians of all stripes）；<b>earn one's stripes</b> 凭本事取得资格。",
      "构词：<b>stripe</b> n. → <b>striped</b> adj. 有条纹的 → <b>stripy</b> adj.（口语）条纹的。"
    ],
    colloc: [
      ["a zebra's stripes", "斑马的条纹"],
      ["striped shirt", "条纹衬衫"],
      ["stars and stripes", "星条旗"],
      ["of all stripes", "各色各样的"]
    ],
    collocNote: "stripe「条纹」是名词；「带条纹的」用形容词 striped（stripe 去 e 加 d）：a striped shirt，不是 a stripe shirt。",
    confuse: [
      { w: "strip", diff: "strip 是「细长的一条、狭长地带」，也作动词「剥去」；stripe 是名词「条纹、斑纹」。" },
      { w: "line", diff: "line 是最泛的「线、界线、排队」；stripe 是画在或长在表面的「色带、条纹」，较宽且成组出现。" }
    ],
    quiz: [
      { q: "The flag has thirteen <code>______</code> and fifty stars.",
        opts: ["strips", "lines", "striped", "stripes"], a: 3, kind: "辨析",
        why: "国旗上的「条纹」用 stripes，选 D。strip 是一条带子；line 太泛；striped 是形容词。" },
      { q: "He wore a <code>______</code> shirt to the party.",
        opts: ["stripe's", "striped", "stripe", "stripes"], a: 1, kind: "语法",
        why: "修饰名词 shirt 用形容词 striped「带条纹的」，选 B。stripe 是名词；stripe's 是所有格；stripes 是复数名词。" }
    ]
  },
  "strive": {
    core: "<strong>使出浑身劲去争</strong>——「努力、奋斗、力争」，语气比 try 更庄重、更强调付出。",
    use: [
      "<b>strive to do</b>：We must strive to improve.；<b>strive for sth</b>：strive for perfection 追求完美；<b>strive against/with</b> 与…斗争。",
      "不规则动词 strive–strove–striven（也可作规则变化 strived）：strive hard to succeed。",
      "派生：<b>striving</b> n. 努力、奋斗（常用复数 strivings）。辨析：strive（长期奋力）vs try（尝试）vs struggle（挣扎）。"
    ],
    colloc: [
      ["strive to do", "努力做"],
      ["strive for perfection", "追求完美"],
      ["strive against", "与…斗争"],
      ["strive for success", "为成功而奋斗"]
    ],
    collocNote: "strive 后接 to do 或 for sth，不接 doing：strive to improve（不说 strive improving）。",
    confuse: [
      { w: "try", diff: "try 是「尝试」的通用词，不一定拼命；strive 强调「付出巨大努力、长期奋斗」，多用于书面、正式语境。" },
      { w: "struggle", diff: "struggle 强调「在困境中挣扎、搏斗」（struggle against poverty）；strive 强调「朝着目标奋力争取」。" }
    ],
    quiz: [
      { q: "The company <code>______</code> to improve its environmental record.",
        opts: ["strives", "strives for", "strived at", "is strive"], a: 0, kind: "语法",
        why: "strive to do「努力做」用 strives，选 A。strive for 后接名词不接 to do；strived at 搭配不成立；is strive 词形错误。" },
      { q: "strive 与 try 的差别是：",
        opts: ["两者完全相同",
               "strive 只用于口语",
               "strive 强调长期奋力、庄重；try 是一般性的尝试",
               "try 比 strive 更正式"], a: 2, kind: "辨析",
        why: "strive 强调付出巨大努力、长期奋斗，语气庄重；try 是一般性的尝试，选 C。A 错；B 反了；D 反了。" }
    ]
  },
  "stroke": {
    core: "<strong>手轻轻一抹</strong>——作动词「轻抚、抚摸」；名词「中风」「笔画」「一击」「（游泳的）一划」。",
    use: [
      "动词：<b>stroke a cat/one's hair</b> 抚摸猫/头发；<b>stroke one's chin</b> 摸着下巴（思考）。",
      "名词：<b>have/suffer a stroke</b> 中风；<b>a stroke of luck/genius/lightning</b> 运气/天才之举/一道闪电；<b>breaststroke/backstroke</b> 蛙泳/仰泳。",
      "短语：<b>at a stroke</b> 一下子、一举（= at one stroke）；<b>with a stroke of the pen</b> 大笔一挥。"
    ],
    colloc: [
      ["have a stroke", "中风"],
      ["a stroke of luck", "一次好运"],
      ["stroke a cat", "抚摸猫"],
      ["at a stroke", "一举；一下子"]
    ],
    collocNote: "stroke 作动词「轻抚」直接接宾语（stroke the dog）；作名词「中风」可数，说 have a stroke。注意 stroke 与 strike 的过去式 struck 拼写不同、词义无关。",
    confuse: [
      { w: "strike", diff: "strike 是「打击、罢工」；stroke 是「轻抚、中风、一笔、一划」——形近但义远，别把 a stroke 当「一次打击」。" },
      { w: "touch", diff: "touch 是「碰到、接触」的泛词；stroke 是「用手掌来回轻抚」，动作更温柔、连贯。" }
    ],
    quiz: [
      { q: "My grandfather <code>______</code> a stroke last year but has recovered.",
        opts: ["struck", "had", "stroke", "stroked"], a: 1, kind: "搭配",
        why: "have a stroke「中风」是固定搭配，选 B。struck 是 strike 的过去式；C 是名词，不能作谓语；stroked 是动词「抚摸」。" },
      { q: "She sat by the fire, <code>______</code> the sleeping cat.",
        opts: ["striking", "strokes", "stroke", "stroking"], a: 3, kind: "语法",
        why: "句子已有谓语 sat，用现在分词 stroking 作伴随状语「抚摸着猫」，选 D。其余形式不能这样连用。" }
    ]
  },
  "strong": {
    core: "<strong>力气大、hold 得住</strong>——「强壮的、牢固的、强烈的、浓的」。",
    use: [
      "物理/人：<b>a strong man/arm</b>；<b>strong coffee/tea</b> 浓咖啡/浓茶；<b>a strong smell</b> 浓烈的气味；<b>strong winds</b> 大风。",
      "抽象：<b>strong evidence/argument</b> 有力的证据/论据；<b>strong opinion/feelings</b> 强烈的看法/感情；<b>a strong chance</b> 很大的可能；<b>be strong on</b> 擅长（She's strong on grammar.）。",
      "派生/对比：<b>strength</b> n. 力量、长处；<b>strongly</b> adv.；反义 <b>weak</b>。"
    ],
    colloc: [
      ["strong evidence", "有力的证据"],
      ["strong coffee", "浓咖啡"],
      ["strong winds", "大风"],
      ["be strong on", "擅长；在…方面强"]
    ],
    collocNote: "「浓茶、浓咖啡」用 strong（strong tea），不用 thick；「大风」用 strong winds，不用 big wind。",
    confuse: [
      { w: "powerful", diff: "powerful 强调「有权势、有威力、马力大」（a powerful nation/engine）；strong 强调「力气、强度、浓度」，适用范围更广。" },
      { w: "heavy", diff: "heavy 是「重的、大量的」（heavy rain 大雨、heavy traffic 拥堵）；strong 是「强壮的、浓烈的、有力的」。" }
    ],
    quiz: [
      { q: "Would you like some <code>______</code> coffee? It'll wake you up.",
        opts: ["thick", "big", "strong", "heavy"], a: 2, kind: "搭配",
        why: "「浓咖啡」说 strong coffee，选 C。thick 指浓稠（soup）；big 指体积大；heavy 指重、量大。" },
      { q: "There is <code>______</code> evidence that exercise prevents disease.",
        opts: ["strong", "strongly", "strength", "stronger"], a: 0, kind: "语法",
        why: "修饰名词 evidence 用形容词 strong「有力的」，选 A。strongly 是副词；strength 是名词；stronger 是比较级，本句无比较对象。" }
    ]
  },
  "structure": {
    core: "<strong>搭建起来的架子</strong>——「结构、构造」；也指「建筑物、组织体系」；动词「系统安排、组织」。",
    use: [
      "名词：<b>the structure of the sentence/company</b> 句子/公司的结构；<b>a steel/wooden structure</b> 钢结构/木结构建筑；<b>social/power structure</b> 社会/权力结构。",
      "动词：<b>structure an essay/argument</b> 把文章/论点组织起来；<b>well-structured</b> 结构清晰的。",
      "派生：<b>structural</b> adj. 结构的、结构性的（structural changes）；<b>infrastructure</b> 基础设施。"
    ],
    colloc: [
      ["social structure", "社会结构"],
      ["steel structure", "钢结构"],
      ["structure an essay", "组织文章结构"],
      ["structural change", "结构性变化"]
    ],
    collocNote: "structure 作名词可数（a structure）也可不可数（the structure of DNA）；作动词表「系统组织」，不说 structure up。",
    confuse: [
      { w: "building", diff: "building 是「建筑物」的日常词（a tall building）；structure 更强调「构造、架起来的结构」，也可指抽象的组织结构。" },
      { w: "framework", diff: "framework 是「框架、体系」（the legal framework 法律框架）；structure 是「结构、构造」，强调各部分如何组成整体。" }
    ],
    quiz: [
      { q: "The <code>______</code> of the building was damaged by the earthquake.",
        opts: ["structuring", "structured", "structural", "structure"], a: 3, kind: "语法",
        why: "the + 空格 + of 短语需要名词作主语，选 structure。structuring 是动名词；structured、structural 是形容词。" },
      { q: "You should <code>______</code> your essay more clearly.",
        opts: ["structure for", "structure", "structure with", "structuring"], a: 1, kind: "语法",
        why: "structure 作动词「组织、安排」直接接宾语 your essay，选 B，不加介词。" }
    ]
  },
  "struggle": {
    core: "<strong>手脚并用、拼力挣脱</strong>——「挣扎、奋斗、斗争」；名词「斗争、奋斗」。",
    use: [
      "<b>struggle to do</b>：He struggled to get to his feet.；<b>struggle for/against/with</b>：为…/与…斗争（struggle against poverty；struggle with a problem）。",
      "名词：<b>a struggle for survival/freedom</b> 为生存/自由的斗争；<b>the struggle to do sth</b>；<b>a struggle with cancer</b>。",
      "辨析：struggle（挣扎、搏斗、艰难地做）vs try（尝试）vs strive（朝着目标长期奋力，多书面）。"
    ],
    colloc: [
      ["struggle to do", "挣扎着、艰难地做"],
      ["struggle against", "与…斗争"],
      ["a struggle for freedom", "争取自由的斗争"],
      ["struggle with", "与…搏斗；苦于"]
    ],
    collocNote: "struggle 后接 to do 表「艰难地设法做」；struggle with 可带人或物（with a heavy bag / with maths）；struggle against 多接抽象对手（poverty, injustice）。",
    confuse: [
      { w: "fight", diff: "fight 是「打架、战斗」的泛词，也可指拳脚相加；struggle 强调「身处困境、拼力挣脱或奋斗」。" },
      { w: "strive", diff: "strive 是「为追求目标而长期努力」，语气庄重；struggle 多了「艰难、吃力、对抗阻力」的意味。" }
    ],
    quiz: [
      { q: "She <code>______</code> to keep her eyes open during the lecture.",
        opts: ["struggled", "struggle", "struggling", "struggles for"], a: 0, kind: "语法",
        why: "叙述过去用过去式 struggled，struggle to do「艰难地设法做」，选 A。B 时态不合；C 不能单独作谓语；D 时态与介词都不对。" },
      { q: "struggle 与 strive 的差别是：",
        opts: ["struggle 只指体力挣扎",
               "strive 更强调吃力和艰难",
               "struggle 多了艰难、对抗阻力的意味；strive 强调为目标的长期奋力",
               "两者语气、位置完全相同"], a: 2, kind: "辨析",
        why: "struggle 带「艰难、吃力、对抗阻力」的意味，strive 强调为目标的长期奋力，选 C。A 太绝对；B 说反；D 错。" }
    ]
  },
  "study": {
    core: "<strong>埋头弄懂</strong>——「学习、研读、研究」；也指「书房」「研究报告」。",
    use: [
      "学习：<b>study English/medicine</b>（直接接学科）；<b>study for a degree/exam</b> 攻读学位/为考试而学；<b>study under sb</b> 师从某人。",
      "研究：<b>a study of/on…</b> 一项关于…的研究（a study of 500 patients）；<b>case study</b> 案例研究。",
      "名词：<b>in my study</b> 在我的书房里。辨析：study（埋头钻研）vs learn（学会、学到）；study 可数指「研究、论文」，research 不可数。"
    ],
    colloc: [
      ["study for an exam", "备考"],
      ["study at university", "上大学"],
      ["a study of / on", "一项关于…的研究"],
      ["case study", "案例研究"]
    ],
    collocNote: "study 后直接接学科（study history）；为考试而学用 study for the exam；「学会」是 learn（learn to swim），不是 study。",
    confuse: [
      { w: "learn", diff: "learn 侧重「学会、掌握」的结果（learn to swim）；study 强调「花时间研读、钻研」的过程。" },
      { w: "research", diff: "research 不可数，指系统的研究活动（do research on…）；study 可数，指一项具体的研究，也指「书房」。" }
    ],
    quiz: [
      { q: "She is <code>______</code> her final exams this week.",
        opts: ["studying", "studying for", "studying to", "learning for"], a: 1, kind: "搭配",
        why: "study for an exam「为考试复习」用介词 for，选 B。learn 不与 for 搭配表备考。" },
      { q: "He is working on a <code>______</code> of 500 patients.",
        opts: ["research", "researches", "studying", "study"], a: 3, kind: "辨析",
        why: "a study of 500 patients「对 500 名患者的一项研究」可数，选 D。research 不可数，不能加 a；researches 不是规范名词复数；studying 是动名词。" }
    ]
  },
  "stuff": {
    core: "<strong>叫不出名字的一堆东西</strong>——口语「东西、物品」；作动词「塞满、填塞」。",
    use: [
      "名词（不可数）：<b>stuff</b> 泛指杂物（Where's all my stuff?）；<b>know one's stuff</b> 懂行；<b>the same old stuff</b> 老一套。",
      "动词：<b>stuff A into/with B</b> 把…塞进…（stuff clothes into a bag）；<b>be stuffed with</b> 塞满；<b>feel stuffed</b> 吃撑了。",
      "辨析：stuff（口语的「东西」）vs thing（可数、具体的「东西/事情」）vs material（材料）。"
    ],
    colloc: [
      ["all my stuff", "我所有的东西"],
      ["stuff A into/with B", "把…塞满…"],
      ["be stuffed with", "塞满"],
      ["know one's stuff", "懂行、内行"]
    ],
    collocNote: "stuff 作「东西」不可数，不说 a stuff；「一件东西」说 a thing。作动词「塞」强调胡乱填满，方向用 into/with。",
    confuse: [
      { w: "thing", diff: "thing 是可数的「东西、事情」（three things）；stuff 是不可数的口语总称，指一堆杂七杂八的东西。" },
      { w: "material", diff: "material 是「材料、原料、素材」（reading material 阅读材料）；stuff 是口语「东西」，随意、泛指。" }
    ],
    quiz: [
      { q: "Please <code>______</code> your clothes into that bag.",
        opts: ["stuff to", "stuff with", "stuff", "stuffs"], a: 2, kind: "搭配",
        why: "stuff A into B「把…塞进…」，这里用动词原形 stuff，选 C。stuff with 后接塞进去的东西，不接 into。" },
      { q: "Where's all my <code>______</code>? I can't find my keys.",
        opts: ["stuff", "stuffs", "a stuff", "thing"], a: 0, kind: "语法",
        why: "stuff 作「东西」不可数，用 all my stuff，选 A。thing 可数，要说 all my things。" }
    ]
  },
  "stumble": {
    core: "<strong>脚下被绊、踉跄一下</strong>——「绊倒、踉跄」；引申「结结巴巴地说」「（偶然）发现」。",
    use: [
      "<b>stumble over/on sth</b> 被某物绊到；<b>stumble and fall</b> 跌跌撞撞摔倒；<b>stumble to one's feet</b> 踉跄着站起来。",
      "引申：<b>stumble over one's words</b> 结结巴巴；<b>stumble across/on/upon sth</b>「偶然发现」（I stumbled on a rare book.）。",
      "名词：<b>take a stumble</b> 绊了一下；<b>a stumbling block</b> 绊脚石、障碍。"
    ],
    colloc: [
      ["stumble over", "被…绊到；结巴"],
      ["stumble across / on", "偶然发现"],
      ["stumble to one's feet", "踉跄着站起来"],
      ["a stumbling block", "绊脚石；障碍"]
    ],
    collocNote: "「被石头绊到」用 stumble over a stone；「偶然发现」用 stumble across / on / upon，介词不能省；stumbling block 是固定合成词。",
    confuse: [
      { w: "trip", diff: "trip 是「用脚勾到东西而绊倒」，也作名词「旅程」；stumble 强调「踉跄、差点摔倒」，不一定被勾到。" },
      { w: "slip", diff: "slip 是「脚下打滑、滑倒」（slip on the ice）；stumble 是「绊到、踉跄」，原因是脚被挡住而非地面滑。" }
    ],
    quiz: [
      { q: "He <code>______</code> over a stone and nearly fell.",
        opts: ["tripped over", "slipped", "stumbled for", "stumbled"], a: 3, kind: "搭配",
        why: "stumble over sth「被…绊到、踉跄」用 stumbled，选 D。A 会与后面的 over 重复；slipped 是「滑」；stumbled for 搭配不成立。" },
      { q: "Researchers <code>______</code> across an ancient tomb in the desert.",
        opts: ["stumbled into", "stumbled", "stumbles", "stumble upon"], a: 1, kind: "搭配",
        why: "stumble across「偶然发现」，与后面 across 搭配，选 stumbled（过去式）。stumbled into 不搭 across；stumbles 时态不合；stumble upon 与 across 重复。" }
    ]
  },
  "stun": {
    core: "<strong>一下打懵</strong>——「打昏、使晕厥」；引申「使震惊、使目瞪口呆」。",
    use: [
      "动词（双写 n）：<b>stun sb</b>（The blow stunned him.）；<b>be stunned by/at sth</b> 被…惊呆（We were stunned by the news.）。",
      "形容词：<b>stunning</b>「令人惊艳的、极美的」（a stunning view）——由「把你看呆」引申，是褒义赞美。",
      "相关：<b>stun gun</b> 电击枪；<b>in a stunned silence</b> 震惊得沉默。"
    ],
    colloc: [
      ["be stunned by", "被…惊呆"],
      ["stun the audience", "使观众震惊"],
      ["a stunning view", "惊艳的景色"],
      ["stunned silence", "震惊的沉默"]
    ],
    collocNote: "stun 的「震惊」是短时间内「把人镇住、说不出话」；stunning 现多作褒义「美极了」（a stunning dress），不要译成「震惊的裙子」。",
    confuse: [
      { w: "astonish", diff: "astonish 是「使惊讶」，语气比 stun 轻，不含「打昏」本义；stun 更强烈，像被当头一棒「震住」。" },
      { w: "stunning", diff: "stunning 是形容词「令人赞叹的、极美的」；stun 是动词「打昏、使震惊」——不要漏掉 -ning 直接拿去形容景色。" }
    ],
    quiz: [
      { q: "We were <code>______</code> by the beauty of the valley.",
        opts: ["stunned", "stunning", "stun", "stuns"], a: 0, kind: "语法",
        why: "be stunned by「被…惊呆、震撼」用过去分词作表语，选 A。stunning 是「令人惊艳的」，主语是物或景色时才用它。" },
      { q: "She looked <code>______</code> in her wedding dress.",
        opts: ["stun", "stunned", "stunning", "stuningly"], a: 2, kind: "辨析",
        why: "形容人「美极了、惊艳」用 stunning，选 C。stunned 是「被惊呆的」；stun 是动词；stuningly 拼写错误（应为 stunningly）。" }
    ]
  },
  "submit": {
    core: "<strong>把东西递上去、把腰弯下去</strong>——「提交、呈递」；也指「服从、屈服」。",
    use: [
      "提交（双写 t）：<b>submit sth to sb</b> 把某物提交给某人；<b>submit an application/form/essay</b> 递交申请/表格/论文；<b>submit that…</b> 正式提出（法律：认为…）。",
      "屈服：<b>submit to sb/sth</b> 服从、屈服于（submit to authority）；<b>submission</b> n. 提交；屈服。",
      "辨析：submit（正式提交、呈递）vs hand in（交作业的口语说法）；屈服义 vs surrender（投降）。"
    ],
    colloc: [
      ["submit an application", "提交申请"],
      ["submit sth to sb", "把…呈交给某人"],
      ["submit to authority", "服从权威"],
      ["submission deadline", "截止提交时间"]
    ],
    collocNote: "submit 表「提交」是及物：submit the report (to the committee)；表「屈服」是不及物，必须带 to：submit to pressure。",
    confuse: [
      { w: "hand in", diff: "hand in 是「上交（作业）」的口语说法（hand in homework）；submit 更正式，多用于申请、文件、论文。" },
      { w: "surrender", diff: "surrender 是「投降、交出（武器）」，带战争、被迫的意味；submit 是「服从、屈服」或中性「提交」。" }
    ],
    quiz: [
      { q: "All applicants must <code>______</code> their forms before Friday.",
        opts: ["submit to", "submit", "submits", "submitting"], a: 1, kind: "语法",
        why: "must 后用动词原形 submit，直接接宾语 their forms，选 B。submit to 后接服从的对象，不接提交物；其余形式不合语法。" },
      { q: "He refused to submit <code>______</code> the unfair rules.",
        opts: ["with", "for", "at", "to"], a: 3, kind: "搭配",
        why: "submit to sth「服从、屈服于」用介词 to，选 D。" }
    ]
  },
  "subordinate": {
    core: "<strong>排在下位的</strong>——形容词「下级的、次要的、从属的」；名词「下属」；动词「把…置于次要地位」。",
    use: [
      "形容词：<b>a subordinate officer/role</b>；<b>be subordinate to</b> 从属于、次于（Everything else is subordinate to safety.）。",
      "名词：<b>a subordinate</b> 下属、部下（可数：his subordinates）。",
      "动词：<b>subordinate A to B</b>「把 A 置于 B 之下、使服从」（subordinate one's interests to the public good）。"
    ],
    colloc: [
      ["be subordinate to", "从属于；次于"],
      ["subordinate staff", "下属员工"],
      ["a subordinate role", "次要角色"],
      ["subordinate A to B", "使 A 服从 B"]
    ],
    collocNote: "subordinate 作形容词、名词重音在 -bor- 音节；作动词重音后移到 -nate。「次于…」用 be subordinate to，介词是 to。",
    confuse: [
      { w: "secondary", diff: "secondary 是「次要的、中等的、第二的」（secondary school 中学）；subordinate 强调「层级上下级、从属」，含权力关系。" },
      { w: "inferior", diff: "inferior 是「质量差的、低等的」（inferior goods）；subordinate 只讲层级位置「下级的」，不带质量贬义。" }
    ],
    quiz: [
      { q: "In the army, a captain is <code>______</code> to a major.",
        opts: ["subordinate for", "inferior", "subordinate", "subordinated"], a: 2, kind: "搭配",
        why: "be subordinate to「级别低于、从属于」用形容词 subordinate，选 C。inferior 是质量差、低等，不表军衔层级；A 介词错；D 过去分词表被动不合。" },
      { q: "She delegates tasks to her <code>______</code>.",
        opts: ["subordinates", "subordinate", "subordinating", "subordinated"], a: 0, kind: "语法",
        why: "名词「下属」可数，物主代词 her 后接复数 subordinates，选 A。其余词性或单复数不对。" }
    ]
  },
  "subscribe": {
    core: "<strong>在下面写名、签字认同</strong>——「订阅（报刊、服务）」；也指「认同、支持（主张）」。",
    use: [
      "订阅：<b>subscribe to a magazine/channel</b> 订阅杂志/频道；<b>subscribe for shares</b> 认购股份。",
      "认同：<b>subscribe to the view/theory</b> 赞同某观点/学说（I don't subscribe to that theory.）。",
      "派生：<b>subscriber</b> n. 订户、订阅者；<b>subscription</b> n. 订阅（费）（take out a subscription）。"
    ],
    colloc: [
      ["subscribe to a magazine", "订阅杂志"],
      ["subscribe to a view", "赞同某观点"],
      ["subscription fee", "订阅费"],
      ["cancel a subscription", "取消订阅"]
    ],
    collocNote: "subscribe 表「订阅」和「赞同」都要带 to：subscribe to a newspaper / to that view；口语「关注频道」也说 subscribe to a channel。",
    confuse: [
      { w: "order", diff: "order 是「订购（一次性的商品或餐食）」（order a book/meal）；subscribe 是「长期订阅（报刊、服务）」，按周期付费。" },
      { w: "agree", diff: "agree 是「同意（意见、提议）」，后接 with/to/on 各有分工；subscribe to 更正式，指「认同某种学说、主张」。" }
    ],
    quiz: [
      { q: "I <code>______</code> to two science magazines.",
        opts: ["subscribe with", "order to", "subscribing", "subscribe"], a: 3, kind: "搭配",
        why: "subscribe to a magazine「订阅杂志」用 subscribe，选 D。order 是一次性订购，不加 to；A 介词错；C 不能单独作谓语。" },
      { q: "Most economists do not <code>______</code> to this theory.",
        opts: ["agree with on", "subscribe", "subscribe with", "subscription"], a: 1, kind: "搭配",
        why: "subscribe to a theory「认同某理论」，选 B。agree 不与 with on 连用；subscribe with 介词错；subscription 是名词。" }
    ]
  },
  "subsequent": {
    core: "<strong>紧跟在后面的</strong>——「随后的、接着发生的」；副词 subsequently。",
    use: [
      "定语：<b>subsequent events/chapters</b> 后来发生的事/后面的章节；<b>in subsequent years</b> 在随后几年。",
      "搭配：<b>subsequent to sth</b>（正式）在…之后：Subsequent to the meeting, a statement was issued.",
      "辨析：subsequent（时间上紧跟其后的）vs consequent（作为结果的）vs following（紧接着的、以下的）。"
    ],
    colloc: [
      ["subsequent events", "随后发生的事"],
      ["in subsequent years", "在随后几年里"],
      ["subsequent to", "在…之后"],
      ["subsequently", "随后、后来"]
    ],
    collocNote: "subsequent 是形容词，不能单独作状语：说 He subsequently left，不说 He subsequent left；作状语用 subsequently。",
    confuse: [
      { w: "consequent", diff: "consequent 是「作为结果的、由之引起的」（consequent changes）；subsequent 只是「时间上随后的」，不含因果。" },
      { w: "following", diff: "following 是「紧接着的、以下的」（the following day）；subsequent 更正式，常指事件之后的后续阶段。" }
    ],
    quiz: [
      { q: "The first report was published in May; <code>______</code> reports followed.",
        opts: ["subsequent", "subsequently", "subsequence", "subsequent to"], a: 0, kind: "语法",
        why: "修饰名词 reports 用形容词 subsequent，选 A。subsequently 是副词；subsequence 是名词「子序列」；subsequent to 是介词短语，不能直接作定语。" },
      { q: "He was arrested and <code>______</code> released on bail.",
        opts: ["subsequent", "subsequence", "subsequently", "subsequent to"], a: 2, kind: "语法",
        why: "修饰动词 released 用副词 subsequently「随后」，选 C，其余词性不对。" }
    ]
  },
  "substance": {
    core: "<strong>底下的实质、构成的东西</strong>——「物质；实质、主旨、要义」。",
    use: [
      "物质：<b>a chemical/harmful/illegal substance</b> 化学/有害/违禁物质（可数）；<b>in substance</b> 实质上。",
      "实质/要义：<b>the substance of the argument/report</b> 论点/报告的要点；<b>a man of substance</b> 有财产、有地位的人。",
      "派生：<b>substantial</b> adj. 大量的、实质性的、坚固的（a substantial increase）；<b>substantially</b> adv.。"
    ],
    colloc: [
      ["chemical substance", "化学物质"],
      ["harmful substances", "有害物质"],
      ["in substance", "实质上；基本上"],
      ["substance of the report", "报告的要点"]
    ],
    collocNote: "substance 作「物质」可数（a substance）；作「实质、要点」不可数（the substance of his speech）。",
    confuse: [
      { w: "matter", diff: "matter 作「物质」是不可数的物理、哲学用语（states of matter）；substance 可数，指某种具体的物质，也指「实质」。" },
      { w: "material", diff: "material 是「材料、原料、素材」（building materials 建材）；substance 是「物质」，偏科学、化学语境，也指「主旨」。" }
    ],
    quiz: [
      { q: "The lab detected a harmful <code>______</code> in the water.",
        opts: ["matter", "substance", "material", "substantial"], a: 1, kind: "搭配",
        why: "a harmful substance「一种有害物质」可数，选 B。matter 不可数；material 是材料；substantial 是形容词。" },
      { q: "The <code>______</code> of his argument was that education should be free.",
        opts: ["substantial", "matter", "material", "substance"], a: 3, kind: "语义",
        why: "the substance of his argument「他论点的实质、要点」，选 D。其余是形容词或词义不对。" }
    ]
  },
  "substitute": {
    core: "<strong>站到原来位置上顶替的人或物</strong>——「替代品、替补队员」；动词「代替、替换」。",
    use: [
      "名词：<b>a substitute (for sb/sth)</b> 替代者/替代品（There is no substitute for hard work.）；<b>a substitute teacher/player</b> 代课老师/替补球员。",
      "动词：<b>substitute A for B</b>「用 A 代替 B」（substitute honey for sugar）；<b>substitute for sb</b> 代替某人值班/代课。",
      "辨析：substitute（顶替者/用 A 顶替 B）vs replace（用 B 换掉 A，方向相反：replace B with A）。"
    ],
    colloc: [
      ["a substitute for", "…的替代品"],
      ["substitute A for B", "用 A 代替 B"],
      ["substitute player", "替补球员"],
      ["no substitute for", "…无可替代"]
    ],
    collocNote: "substitute A for B 的方向最容易反：for 后面是「被换掉的」B（substitute oil for butter 用油代替黄油）；replace 则是 replace B with A。",
    confuse: [
      { w: "replace", diff: "replace 是「取代、更换」（replace A with B，用 B 换 A）；substitute 是「用 A 替换 B」（substitute A for B），介词方向相反。" },
      { w: "alternative", diff: "alternative 是「可供选择的另一方案/事物」（an alternative to plastic）；substitute 是「顶替上场的替代品或替补」。" }
    ],
    quiz: [
      { q: "You can <code>______</code> honey for sugar in this recipe.",
        opts: ["replace", "substitute honey with", "substitute", "substituting"], a: 2, kind: "搭配",
        why: "substitute A for B「用 A 代替 B」，honey 已在句中作宾语，选 C。replace 要用 with 且方向相反（replace sugar with honey）；B 重复了 honey。" },
      { q: "There is no <code>______</code> for hard work.",
        opts: ["substitute", "substitution", "alternative of", "replace"], a: 0, kind: "搭配",
        why: "no substitute for「…的替代品」是固定说法，选 A。substitution 是动作「替换」；alternative 后接 to；replace 是动词。" }
    ]
  },
  "subtle": {
    core: "<strong>细得要用放大镜看</strong>——「微妙的、细微的、不易察觉的」；也指「巧妙的、柔和的、淡淡的」。",
    use: [
      "细微：<b>a subtle difference/change</b> 微妙的差别/细微的变化；<b>a subtle hint</b> 含蓄的暗示；<b>subtle shades of blue</b> 淡淡的蓝调。",
      "人的机智：<b>a subtle mind/argument</b> 敏锐的头脑/巧妙的论证；<b>the subtle fragrance of flowers</b> 淡淡花香。",
      "发音/拼写：b 不发音 /ˈsʌtl/；反义 <b>obvious</b>；派生 <b>subtly</b> adv.、<b>subtlety</b> n.。"
    ],
    colloc: [
      ["a subtle difference", "微妙的差别"],
      ["a subtle hint", "含蓄的暗示"],
      ["subtle shades", "淡淡的色调"],
      ["a subtle mind", "敏锐的头脑"]
    ],
    collocNote: "subtle 的 b 不发音（/ˈsʌtl/，与 title 押韵）；副词是 subtly（不是 subtlly），名词 subtlety（复数 subtleties）。",
    confuse: [
      { w: "delicate", diff: "delicate 是「精致、易碎、需要小心处理的」（delicate china/balance）；subtle 是「细微、不易察觉、含蓄的」。" },
      { w: "slight", diff: "slight 指程度「轻微的、少量的」（a slight cold）；subtle 强调「不张扬、深层的、要细品才能觉察的」。" }
    ],
    quiz: [
      { q: "subtle 与 slight 的差别是：",
        opts: ["两者完全同义",
               "subtle 只用于形容气味",
               "slight 强调「深层的、不易察觉的」",
               "subtle 强调细微、含蓄、不易察觉；slight 侧重程度「轻微的、少量的」"], a: 3, kind: "辨析",
        why: "subtle 是「细微、含蓄、要细品才觉察」；slight 指程度「轻微的、少量的」（a slight cold），选 D。A 错；B 太窄；C 把两者说反。" },
      { q: "She made a <code>______</code> hint that she wanted to go home.",
        opts: ["subtlety", "subtle", "subtly", "obvious"], a: 1, kind: "语法",
        why: "修饰名词 hint 用形容词 subtle「含蓄的」，选 B。subtlety 是名词；subtly 是副词；obvious 是反义。" }
    ]
  },
  "subtract": {
    core: "<strong>从整体里往下抽走</strong>——「减去、扣除」。",
    use: [
      "<b>subtract A from B</b>「从 B 中减去 A」（Subtract 3 from 10, and you get 7.）；<b>subtract sth</b> 直接接宾语。",
      "反义：<b>add</b>（add A to B）；名词 <b>subtraction</b> 减法；形近词 <b>abstract</b>（抽象的、摘要）。",
      "引申：<b>subtract (from)</b>「降低、减损」（His criticism subtracted little from her enthusiasm.）。"
    ],
    colloc: [
      ["subtract A from B", "从 B 中减去 A"],
      ["subtract three from ten", "十减三"],
      ["subtraction problem", "减法题"],
      ["add and subtract", "加减"]
    ],
    collocNote: "subtract 的方向：subtract 3 from 10 = 10 − 3 = 7，介词只能用 from。动词拼写中间是 -tract（subtract），不是 -stract。",
    confuse: [
      { w: "deduct", diff: "deduct 是「扣除（费用）」（deduct tax from wages）；subtract 是数学上的「减去」，用途更广、更中性。" },
      { w: "abstract", diff: "abstract 是「抽象的」或「摘要」；subtract 是「减去」——形近易混，注意前者以 abs- 开头。" }
    ],
    quiz: [
      { q: "If you <code>______</code> 3 from 10, you get 7.",
        opts: ["subtract", "abstract", "deduct from", "subtracts"], a: 0, kind: "搭配",
        why: "subtract A from B「从 B 减 A」用 subtract，选 A。abstract 是「抽象的/摘要」；deduct 多指扣费，不用于数学句；D 形式不对。" },
      { q: "subtract 与 deduct 的差别是：",
        opts: ["两者完全相同",
               "deduct 用于数学减法",
               "subtract 是数学上「减去」；deduct 多指「扣除费用」",
               "subtract 只能用于分数"], a: 2, kind: "辨析",
        why: "subtract 是数学上的「减去」；deduct 多指从款项中「扣除费用」，选 C。其余都错。" }
    ]
  },
  "suburb": {
    core: "<strong>城外的居住区</strong>——「郊区、近郊」；复数 suburbs 泛指郊区；形容词 suburban。",
    use: [
      "名词：<b>in the suburbs</b> 在郊区；<b>a suburb of Shanghai</b> 上海的一个郊区；<b>the inner/outer suburbs</b> 近郊/远郊。",
      "派生：<b>suburban</b> adj. 郊区的、郊外的（suburban life）；<b>suburbanite</b> n. 郊区居民。",
      "对比：<b>urban</b> 城市的；<b>rural</b> 农村的；<b>countryside</b> 乡村；<b>outskirts</b> 城郊边缘。"
    ],
    colloc: [
      ["in the suburbs", "在郊区"],
      ["a suburb of", "…的一个郊区"],
      ["suburban area", "郊区地带"],
      ["inner suburbs", "近郊"]
    ],
    collocNote: "in the suburbs 用复数泛指郊区；具体说某一郊区用 a suburb of + 城市（a suburb of Beijing）；suburb 是城外住人的地方，不是市中心。",
    confuse: [
      { w: "outskirts", diff: "outskirts 是「城郊边缘」（on the outskirts of the city），多用复数、偏边缘地带；suburb 是「郊区居住区」，有社区、住宅的意味。" },
      { w: "countryside", diff: "countryside 是「乡村、乡下」，以农田、自然为主；suburb 是紧挨城市的住宅区，居民多在城市上班。" }
    ],
    quiz: [
      { q: "They moved to a quiet <code>______</code> of London.",
        opts: ["suburb's", "suburb", "suburbs", "suburban"], a: 1, kind: "语法",
        why: "a suburb of + 城市「…的一个郊区」用单数，选 B。suburbs 复数不与 a 连用；suburban 是形容词；suburb's 是所有格。" },
      { q: "More and more families are choosing to live <code>______</code> the suburbs.",
        opts: ["on", "at", "of", "in"], a: 3, kind: "搭配",
        why: "in the suburbs「在郊区」用介词 in，选 D。" }
    ]
  },
  "succeed": {
    core: "<strong>接着走、顺顺当当走成</strong>——「成功」；也指「继任、接替」。",
    use: [
      "成功：<b>succeed in (doing) sth</b>：He succeeded in passing the exam.；<b>succeed as a writer</b> 作为作家获得成功。",
      "接替：<b>succeed sb as…</b> 接替某人任…（She succeeded him as chairman.）；<b>succeed to the throne</b> 继承王位。",
      "派生：<b>success</b> n.；<b>successful</b> adj.；<b>succession</b> n. 连续、继位。"
    ],
    colloc: [
      ["succeed in doing", "成功做成"],
      ["succeed as", "作为…获得成功"],
      ["succeed sb as", "接替某人任…"],
      ["succeed to the throne", "继承王位"]
    ],
    collocNote: "「成功做某事」用 succeed in doing（不是 succeed to do）；「继承王位」用 succeed to the throne，两种用法的介词不同。",
    confuse: [
      { w: "manage", diff: "manage to do 是「设法做成（有难度的事）」，等于 succeed in doing；manage 不能与 in doing 搭配。" },
      { w: "achieve", diff: "achieve 是及物动词「取得、达到（目标、成绩）」（achieve success）；succeed 是不及物动词，要说 succeed in sth。" }
    ],
    quiz: [
      { q: "They finally succeeded <code>______</code> finding a cure.",
        opts: ["to", "for", "in", "at"], a: 2, kind: "搭配",
        why: "succeed in doing sth「成功做成」介词是 in，选 C。" },
      { q: "She <code>______</code> her father as chairman last year.",
        opts: ["succeeded", "succeeded to", "succeeded in", "success"], a: 0, kind: "搭配",
        why: "succeed sb as…「接替某人任…」直接接人，选 A。succeed to 用于王位、财产；succeed in 后接 doing；success 是名词。" }
    ]
  },
  "success": {
    core: "<strong>顺顺当当走成了</strong>——「成功、胜利」；也指「成功的人或事」。",
    use: [
      "不可数：<b>achieve/win success</b> 取得成功；<b>the key to success</b> 成功的关键；<b>wish sb success</b> 祝某人成功。",
      "可数：<b>a great success</b>「一件大获成功的事、一个成功的人」（The party was a great success.）；<b>make a success of sth</b> 使…获得成功。",
      "派生/搭配：<b>successful</b> adj.；<b>successfully</b> adv.；<b>without success</b> 没有成功。"
    ],
    colloc: [
      ["achieve success", "取得成功"],
      ["the key to success", "成功的关键"],
      ["a great success", "非常成功的人或事"],
      ["make a success of", "使…获得成功"]
    ],
    collocNote: "success 作抽象「成功」不可数（success in life）；指「一次成功、一个成功的人/事」可数（a great success）。「成功的关键」用 the key to success。",
    confuse: [
      { w: "achievement", diff: "achievement 是「成就、成绩」，强调通过努力取得的具体成果；success 是「成功」这一状态或结果，也可指成功的人或事。" },
      { w: "victory", diff: "victory 是「胜利」，多用于比赛、战争（win a victory）；success 适用于事业、计划等广泛领域。" }
    ],
    quiz: [
      { q: "The charity concert was <code>______</code> great success.",
        opts: ["the", "a success of", "of", "a"], a: 3, kind: "语法",
        why: "a great success「一件大获成功的事」用不定冠词 a，选 D。其余搭配不成立。" },
      { q: "Hard work is the key <code>______</code> success.",
        opts: ["of", "to", "for", "in"], a: 1, kind: "搭配",
        why: "the key to success「成功的关键」，key 后固定用 to，选 B。" }
    ]
  },
  "successful": {
    core: "<strong>做成了的</strong>——「成功的、有成效的」；修饰人、事、行动均可。",
    use: [
      "定语/表语：<b>a successful businessman/career</b>；<b>be successful in (doing) sth</b> 在…方面成功；<b>successfully</b> adv.：The operation was successfully performed.",
      "搭配：<b>successful in doing</b>；<b>highly successful</b> 非常成功；<b>a successful attempt/experiment</b>。",
      "词族：succeed v. → success n. → successful adj. → successfully adv.。"
    ],
    colloc: [
      ["be successful in", "在…方面成功"],
      ["a successful career", "成功的事业"],
      ["highly successful", "非常成功的"],
      ["successfully complete", "成功完成"]
    ],
    collocNote: "successful 后接 in (doing) sth：successful in passing the test；副词 successfully 修饰动词，不修饰名词。",
    confuse: [
      { w: "success", diff: "success 是名词「成功」；successful 是形容词「成功的」，修饰名词或作表语——注意词性，不要说 a success business。" },
      { w: "efficient", diff: "efficient 是「效率高的、不浪费的」（an efficient method）；successful 是「结果成功的」，不一定省时省力。" }
    ],
    quiz: [
      { q: "She runs a highly <code>______</code> online business.",
        opts: ["successful", "success", "succeed", "successfully"], a: 0, kind: "语法",
        why: "修饰名词 business 用形容词 successful，选 A。success 是名词；succeed 是动词；successfully 是副词。" },
      { q: "He was <code>______</code> in persuading the board to invest.",
        opts: ["success", "succeed", "successful", "successfully"], a: 2, kind: "搭配",
        why: "be successful in doing「在…方面成功」，用形容词作表语，选 C。" }
    ]
  },
  "succession": {
    core: "<strong>一个接一个排下去</strong>——「连续、一连串」；也指「继位、继承」。",
    use: [
      "连续：<b>a succession of + 复数名词</b>「一连串的…」（a succession of victories）；<b>in succession</b> 连续地（three times in succession）。",
      "继承：<b>the succession to the throne</b> 王位继承；<b>the line of succession</b> 继承顺序。",
      "辨析：succession（一连串/继位，名词）vs series（系列）vs sequence（顺序、连续）。"
    ],
    colloc: [
      ["a succession of", "一连串的…"],
      ["in succession", "连续地"],
      ["the succession to the throne", "王位继承"],
      ["line of succession", "继承顺序"]
    ],
    collocNote: "a succession of「一连串」后接复数名词；「连续三次」是 three times in succession（用 in，不用 on）。succession 与 success 拼写只差 -ion，意思却从「成功」变成「连续、继位」。",
    confuse: [
      { w: "success", diff: "success 是「成功」；succession 是「连续、一连串」或「继位」——拼写相近，含义无关，是阅读里的高频陷阱。" },
      { w: "series", diff: "series 是「系列」，指一组相关的事物（a TV series），单复同形；succession 强调「一个接一个」的连续、接替。" }
    ],
    quiz: [
      { q: "The team has won five games <code>______</code> succession.",
        opts: ["on", "in", "at", "by"], a: 1, kind: "搭配",
        why: "in succession「连续地」是固定短语，选 B。" },
      { q: "succession 与 success 的差别是：",
        opts: ["两者同义",
               "success 是「继位」",
               "succession 只指成功",
               "success 是「成功」；succession 是「一连串、继位」"], a: 3, kind: "辨析",
        why: "success 是「成功」；succession 是「一连串、继位」，选 D。其余都错。" }
    ]
  },
  "successive": {
    core: "<strong>一个接一个的</strong>——「连续的、接连的」，修饰名词，通常指时间上相连的多个事物。",
    use: [
      "定语：<b>successive governments</b> 历届政府；<b>for the third successive year</b> 连续第三年；<b>successive layers of paint</b> 一层又一层的漆。",
      "副词 <b>successively</b>：He won the title three times successively.",
      "辨析：successive（接连的，修饰多个事物）vs consecutive（连续不断的，时间顺序上毫无间隔）vs successful（成功的）。"
    ],
    colloc: [
      ["successive governments", "历届政府"],
      ["for the third successive year", "连续第三年"],
      ["successive days", "接连几天"],
      ["successively", "接连地"]
    ],
    collocNote: "successive 后面接复数名词（successive years 连年）；「连续三天」是 three successive days / three days in succession。successive 强调「一个接一个」，不是「成功的」。",
    confuse: [
      { w: "successful", diff: "successful 是「成功的」；successive 是「接连的、连续的」——形近但词根含义不同。" },
      { w: "consecutive", diff: "consecutive 强调「紧挨着、连号、无间隔」（three consecutive days 连续三天）；successive 强调序列中一个接一个，常修饰届、次。" }
    ],
    quiz: [
      { q: "The country has had four <code>______</code> years of economic growth.",
        opts: ["successful", "succeeding", "successive", "succession"], a: 2, kind: "辨析",
        why: "successive years「接连几年」用形容词 successive，选 C。successful 是「成功的」，语义不合；succeeding 是「随后的」；succession 是名词。" },
      { q: "successive 与 successful 的差别是：",
        opts: ["successive 是「接连的」；successful 是「成功的」",
               "两者同义",
               "successive 是「成功的」",
               "successful 是「接连的」"], a: 0, kind: "辨析",
        why: "successive 是「接连的」，successful 是「成功的」，选 A。其余都错。" }
    ]
  },
  "suck": {
    core: "<strong>用嘴或泵把东西吸上来</strong>——「吸、吮吸、抽吸」；口语里 be terrible 也说 suck「糟透了」。",
    use: [
      "吸：<b>suck milk through a straw</b> 用吸管喝奶；<b>a baby sucking its thumb</b> 吮拇指的婴儿；<b>suck in</b> 吸入；<b>suck up</b> 吸起。",
      "比喻：<b>suck sb into</b> 把某人卷入（be sucked into the war）；<b>suck up to sb</b> 拍马屁。",
      "口语：<b>This movie sucks.</b>「这电影烂透了」；<b>suck it up</b> 忍了吧。"
    ],
    colloc: [
      ["suck through a straw", "用吸管吸"],
      ["suck in", "吸入"],
      ["be sucked into", "被卷入"],
      ["suck up to", "拍…马屁"]
    ],
    collocNote: "suck 表「吸」时及物（suck the juice），或加 through/from 说明来源；「用吸管喝」说 drink through a straw 或 suck … through a straw，不是 suck with a straw。",
    confuse: [
      { w: "drink", diff: "drink 是「喝」的泛词（drink water）；suck 强调「靠吸力把液体吸上来」，常与 straw 搭配，也可指婴儿吮吸。" },
      { w: "absorb", diff: "absorb 是「吸收（水分、知识、热量）」，主语多为海绵、植物、人；suck 是「吸、抽」，强调吸力、负压。" }
    ],
    quiz: [
      { q: "The baby was <code>______</code> milk through a straw.",
        opts: ["drinking up", "absorbing", "sucking in", "sucking"], a: 3, kind: "搭配",
        why: "suck … through a straw「用吸管吸」用 sucking，选 D。suck in 是吸入空气；absorb 是吸收；drink up 是喝光。" },
      { q: "He was <code>______</code> into the scandal without knowing it.",
        opts: ["sucking", "sucked", "suck", "sucks"], a: 1, kind: "语法",
        why: "be sucked into「被卷入」用过去分词，选 B。其余形式不能构成被动。" }
    ]
  },
  "sudden": {
    core: "<strong>说来就来、毫无预兆</strong>——「突然的、意外的」；副词 suddenly；固定短语 all of a sudden。",
    use: [
      "定语：<b>a sudden change/noise/decision</b>；<b>all of a sudden</b>（= suddenly）突然；<b>sudden death</b>（比赛）突然死亡加时。",
      "副词 <b>suddenly</b>：Suddenly, the lights went out.；<b>a sudden rush of…</b>。",
      "辨析：sudden（突然的）vs abrupt（唐突的、生硬的）vs quick（快的）。"
    ],
    colloc: [
      ["all of a sudden", "突然"],
      ["a sudden change", "突然的变化"],
      ["a sudden noise", "突如其来的声响"],
      ["sudden death", "突然死亡（加时赛）"]
    ],
    collocNote: "all of a sudden 是固定短语，用 a，不说 all of sudden；sudden 是形容词，修饰动词要用副词 suddenly。",
    confuse: [
      { w: "abrupt", diff: "abrupt 是「唐突的、突然的、生硬的」（an abrupt end/answer），常带不礼貌、不自然的意味；sudden 是中性的「突然的」。" },
      { w: "sharp", diff: "sharp 指「急剧的、锋利的」（a sharp fall 急跌）；sudden 指「时间上突然」，不含幅度意味。" }
    ],
    quiz: [
      { q: "The car came to a <code>______</code> stop at the red light.",
        opts: ["sudden", "suddenly", "suddenness", "all of a sudden"], a: 0, kind: "语法",
        why: "修饰名词 stop 用形容词 sudden，选 A。suddenly 是副词；suddenness 是名词「突然」；all of a sudden 是副词短语，不能放在 a 后修饰名词。" },
      { q: "All of <code>______</code> sudden, the lights went out.",
        opts: ["the", "the very", "a", "much"], a: 2, kind: "搭配",
        why: "all of a sudden「突然」是固定短语，用 a，选 C。" }
    ]
  },
  "suffer": {
    core: "<strong>在下面扛着</strong>——「遭受（痛苦、损失）、受苦、患（病）」。",
    use: [
      "及物：<b>suffer pain/loss/damage</b> 遭受痛苦/损失/损害；<b>suffer a defeat</b> 遭到失败。",
      "不及物 + from：<b>suffer from</b>「患…病、受…之苦」（suffer from headaches）；<b>suffer for</b> 因…而受罚。",
      "名词：<b>suffering</b> n. 痛苦；<b>sufferer</b> n. 患者、受苦者。"
    ],
    colloc: [
      ["suffer from", "患…病；受…之苦"],
      ["suffer pain", "遭受痛苦"],
      ["suffer a loss", "遭受损失"],
      ["suffer a defeat", "遭受失败"]
    ],
    collocNote: "suffer 后接「病、痛苦」必须用 from（suffer from a cold）；接「损失、失败、疼痛」等是及物（suffer great pain / a defeat），不加 from。",
    confuse: [
      { w: "sustain", diff: "sustain 是「遭受（伤害、损失）」，较正式（sustain injuries），也指「维持、支撑」；suffer 更常用，还指「受苦」。" },
      { w: "tolerate", diff: "tolerate 是「容忍、忍受」（tolerate noise）；suffer 是「遭受、受苦」，不是主动容忍。" }
    ],
    quiz: [
      { q: "She has been <code>______</code> from severe headaches for years.",
        opts: ["suffered", "suffering", "suffer", "suffers"], a: 1, kind: "语法",
        why: "现在完成进行时 has been suffering from「一直饱受…之苦」，选 B。A 缺 been；C 缺助动词；D 形式不对。" },
      { q: "The company <code>______</code> heavy losses in the first quarter.",
        opts: ["suffered from", "suffering", "suffer from", "suffered"], a: 3, kind: "搭配",
        why: "suffer losses「遭受损失」是及物用法，不加 from，用过去式 suffered，选 D。" }
    ]
  },
  "sufficient": {
    core: "<strong>够用、够分量</strong>——「足够的、充分的」；名词 sufficiency；反义 insufficient。",
    use: [
      "表语：<b>be sufficient for sb/sth</b>（The water is sufficient for all of us.）；<b>be sufficient to do</b>（sufficient to prove his point）。",
      "定语：<b>sufficient evidence/time/funds</b>；<b>self-sufficient</b> 自给自足的。",
      "辨析：sufficient（正式，量上够用）vs enough（口语通用）vs adequate（达到最低要求）；副词 sufficiently。"
    ],
    colloc: [
      ["be sufficient for", "对…足够"],
      ["sufficient evidence", "充分的证据"],
      ["sufficient funds", "足够的资金"],
      ["self-sufficient", "自给自足的"]
    ],
    collocNote: "sufficient 后接 for sth 或 to do（sufficient for daily use / to make a decision），不接 of。名词 sufficiency 是「充足」。",
    confuse: [
      { w: "enough", diff: "enough 是日常口语的「足够」，可作形容词、副词、代词（enough money / good enough）；sufficient 较正式，多作定语或表语。" },
      { w: "adequate", diff: "adequate 是「足够的、勉强够的、符合要求的」，常带「刚达标」意味；sufficient 偏重「足量、充足」，程度更正面。" }
    ],
    quiz: [
      { q: "The evidence is not <code>______</code> to convict him.",
        opts: ["sufficiently", "sufficiency", "sufficient", "enough of"], a: 2, kind: "语法",
        why: "be sufficient to do「足以…」用形容词，选 C。sufficiently 是副词；sufficiency 是名词；enough of 后接带限定词的名词，不接 to do。" },
      { q: "The village is now <code>______</code> sufficient in food.",
        opts: ["self", "by", "for", "selfly"], a: 0, kind: "搭配",
        why: "self-sufficient「自给自足」是固定合成词，选 A。" }
    ]
  },
  "suggestion": {
    core: "<strong>往你脑子里递个主意</strong>——「建议、提议」；也指「暗示、迹象」。",
    use: [
      "建议：<b>make a suggestion</b> 提出建议；<b>at sb's suggestion</b> 按某人的建议；<b>suggestion box</b> 意见箱。",
      "虚拟语气：suggestion 后的从句用 <b>(should) + 动词原形</b>（His suggestion was that we (should) start early.）。",
      "暗示：<b>a suggestion of a smile</b> 一丝笑意；<b>There is no suggestion that…</b> 没有迹象表明…。"
    ],
    colloc: [
      ["make a suggestion", "提出建议"],
      ["at sb's suggestion", "按某人的建议"],
      ["suggestion box", "意见箱"],
      ["a suggestion of", "一丝；微微的"]
    ],
    collocNote: "suggestion 后接同位语从句或表语从句时用虚拟语气 (should) do：the suggestion that he (should) resign；但作「暗示、迹象」时不用（There is no suggestion that he lied. 用陈述语气）。",
    confuse: [
      { w: "advice", diff: "advice 是不可数名词「忠告」，不能加 a 或复数；suggestion 可数，指「一条建议、提议」（two suggestions）。" },
      { w: "proposal", diff: "proposal 是「（正式提交的）提案、建议书」，比 suggestion 更正式、更书面；suggestion 是随口或书面的一般建议。" }
    ],
    quiz: [
      { q: "May I make a <code>______</code>? Let's postpone the meeting.",
        opts: ["advices", "suggestion that", "suggest", "suggestion"], a: 3, kind: "语法",
        why: "make a suggestion「提个建议」，suggestion 可数，选 D。advice 不可数（不说 advices）；suggest 是动词；suggestion that 后应接从句，此处不接。" },
      { q: "His suggestion was that the report <code>______</code> rewritten.",
        opts: ["is", "should be", "will be", "must being"], a: 1, kind: "语法",
        why: "suggestion 后的表语从句用虚拟语气 (should) + 动词原形，report 是被改写的对象，用 should be rewritten，选 B。" }
    ]
  },
  "suicide": {
    core: "<strong>把自己杀掉</strong>——「自杀」；也指「自毁的行为」（political suicide）。",
    use: [
      "固定搭配：<b>commit suicide</b> 自杀；<b>suicide attempt</b> 自杀未遂；<b>suicide prevention</b> 自杀预防；<b>suicide note</b> 遗书。",
      "引申：<b>political/career suicide</b> 政治/职业生涯上的自毁；<b>suicidal</b> adj. 有自杀倾向的、自毁的。",
      "用法提醒：suicide 是名词，不说 He suicided；动词说 commit suicide 或 take one's own life。"
    ],
    colloc: [
      ["commit suicide", "自杀"],
      ["suicide attempt", "自杀未遂"],
      ["suicide prevention", "自杀预防"],
      ["political suicide", "政治上的自毁"]
    ],
    collocNote: "「自杀」固定说 commit suicide（或 take one's own life），不说 do/make suicide；suicide 也可作定语：a suicide bomb/note。",
    confuse: [
      { w: "murder", diff: "murder 是「谋杀、杀害他人」；suicide 是「自杀」——杀的对象不同：homicide 才是「他杀」。" },
      { w: "sacrifice", diff: "sacrifice 是「牺牲、献出」（sacrifice one's life for others）；suicide 是「自杀」——拼写相近，含义不同。" }
    ],
    quiz: [
      { q: "The campaign aims to prevent <code>______</code> among teenagers.",
        opts: ["suicide", "suicidal", "suiciding", "suicides"], a: 0, kind: "搭配",
        why: "prevent suicide「预防自杀」用名词 suicide 泛指这一行为，选 A。suicidal 是形容词；suiciding 不是词；suicides 指多起事件，此处泛指用单数。" },
      { q: "He was deeply depressed and <code>______</code> after losing his job.",
        opts: ["commit", "committed", "suicidal", "suicide"], a: 2, kind: "语法",
        why: "be suicidal「有自杀倾向的」用形容词，选 C。commit 是动词原形/过去式，不能直接作表语；suicide 是名词。" }
    ]
  },
  "suit": {
    core: "<strong>配得上、对得上</strong>——作动词「适合、适宜」；名词「西装、套装」「诉讼」。",
    use: [
      "动词：<b>suit sb</b>（The colour suits you. 这颜色适合你）；<b>be suited to/for sth</b> 适合于；<b>suit oneself</b> 随自己的便。",
      "名词：<b>a business suit</b> 西装；<b>a suit of clothes</b> 一套衣服；<b>a lawsuit</b> 诉讼；纸牌的「花色」也是 suit（cards of one suit）。",
      "辨析：suit（款式、颜色、场合对路）vs fit（尺寸合身）vs match（相配、搭配）。"
    ],
    colloc: [
      ["suit sb fine", "很适合某人"],
      ["be suited to", "适合于"],
      ["suit oneself", "请便、随意"],
      ["a business suit", "一套西装"]
    ],
    collocNote: "「这衣服合身」说 It fits me（尺寸）；「这颜色/款式适合我」说 It suits me（气质、场合）。suit oneself 常用于口头「随你便」。",
    confuse: [
      { w: "fit", diff: "fit 指尺寸、大小「合身」（The shoes fit well.）；suit 指款式、颜色、场合「适合」（The colour suits you.）。" },
      { w: "match", diff: "match 是「相配、配套」（The tie matches the shirt.），强调两者协调；suit 强调对单方合适。" }
    ],
    quiz: [
      { q: "That colour really <code>______</code> you—you look great.",
        opts: ["fits", "suits", "matches", "suiting"], a: 1, kind: "辨析",
        why: "颜色、款式适合人用 suit，选 B。fit 指尺寸合身，不用于颜色；match 要接相配的对象（matches your coat），不能直接接人；suiting 形式不对。" },
      { q: "If you want to stay, stay—<code>______</code> yourself.",
        opts: ["suiting", "to suit", "suited", "suit"], a: 3, kind: "搭配",
        why: "suit yourself「随你的便」是固定祈使句，用动词原形 suit，选 D。" }
    ]
  },
  "suitable": {
    core: "<strong>能对得上用途的</strong>——「合适的、适宜的、相配的」。",
    use: [
      "<b>suitable for sb/sth</b>：Is this film suitable for children?；<b>suitable to do</b>：a room suitable for meetings。",
      "派生：<b>suit</b> v. 适合 → <b>suitable</b> adj. → <b>suitability</b> n.；反义 <b>unsuitable</b>（be unsuitable for）。",
      "辨析：suitable（符合需要、用途）vs proper（恰当、合乎体统）vs fit（体健/合适，be fit for）。"
    ],
    colloc: [
      ["be suitable for", "适合于"],
      ["suitable for children", "适合儿童"],
      ["suitable candidate", "合适人选"],
      ["suitable for the job", "适合这份工作"]
    ],
    collocNote: "suitable 后常用 for（suitable for the job / for children）或 to do（suitable to use）；名词形式是 suitability（Its suitability for the job）。",
    confuse: [
      { w: "proper", diff: "proper 是「适当的、合乎规范的、体面的」（the proper way/medicine）；suitable 强调「与用途、对象相称」。" },
      { w: "convenient", diff: "convenient 是「方便的」（a convenient time/place，省事）；suitable 是「合适的、合用的」。" }
    ],
    quiz: [
      { q: "Is this film <code>______</code> for young children?",
        opts: ["suitable to", "fit to", "suitable", "suited with"], a: 2, kind: "搭配",
        why: "be suitable for sb「适合某人」用 suitable + for，选 C。suited to 多接事物、职位；fit to 搭配不对；with 错。" },
      { q: "We need to find a <code>______</code> person for the position.",
        opts: ["suitable", "suitably", "suit", "suitability"], a: 0, kind: "语法",
        why: "修饰名词 person 用形容词 suitable，选 A。suitably 是副词；suit 是动词/名词；suitability 是名词。" }
    ]
  },
  "suite": {
    core: "<strong>一套配齐的</strong>——「套房、一套家具」；也指音乐「组曲」。",
    use: [
      "<b>a hotel suite</b> 酒店套房；<b>a suite of rooms</b> 一套房间；<b>a three-piece suite</b> 三件套沙发。",
      "音乐/技术：<b>a suite for orchestra</b> 管弦乐组曲；<b>software suite</b> 软件套件（office suite）。",
      "同音词：<b>sweet</b> /swiːt/（甜的）；辨析 suite（套房）vs suit（西装）。"
    ],
    colloc: [
      ["a hotel suite", "酒店套房"],
      ["a suite of rooms", "一套房间"],
      ["three-piece suite", "三件套沙发"],
      ["software suite", "软件套件"]
    ],
    collocNote: "suite 与 sweet 同音（/swiːt/），与 suit 拼写只差一个 e、意思不同：suite 是「套房、套件」，suit 是「西装、适合」。",
    confuse: [
      { w: "suit", diff: "suit 是「西装、套装」或动词「适合」；suite 是「套房、一套（家具/软件）、组曲」——注意词尾 e。" },
      { w: "flat", diff: "flat 是「一套公寓住房」（英式）；suite 是酒店或楼内「套间」，设备更全、更独立的成套房间。" }
    ],
    quiz: [
      { q: "They booked the presidential <code>______</code> for the summit.",
        opts: ["suit", "sweet", "sweat", "suite"], a: 3, kind: "辨析",
        why: "总统套房是 presidential suite，选 D。suit 是西装；sweet 是甜；sweat 是汗。" },
      { q: "The hotel offers a <code>______</code> of rooms with a private pool.",
        opts: ["suit", "suite", "suite's", "sweet"], a: 1, kind: "搭配",
        why: "a suite of rooms「一套房间」用 suite，选 B。" }
    ]
  },
  "sum": {
    core: "<strong>加起来的总数</strong>——「总和、总数、金额」；作动词「合计、总结」。",
    use: [
      "名词：<b>the sum of</b>「…的总和」（the sum of 5 and 3 is 8）；<b>a large/small sum of money</b> 一大笔/一小笔钱；<b>in sum</b> 总之。",
      "动词：<b>sum up</b>「总结、概括；算出总数」（To sum up, the plan is practical.）；<b>sum to</b> 总计达。",
      "固定表达：<b>to sum up / in sum</b> 总而言之。"
    ],
    colloc: [
      ["the sum of", "…的总和"],
      ["a large sum of money", "一大笔钱"],
      ["sum up", "总结；概括"],
      ["in sum", "总之"]
    ],
    collocNote: "sum of 后接并列成分：the sum of A and B；「总结」用 sum up（及物或插入语 To sum up），in sum 是介词短语作状语。",
    confuse: [
      { w: "amount", diff: "amount 是「数量、数额」，常接不可数名词（a large amount of water/money）；sum 是加起来的「总数」，也指一笔钱。" },
      { w: "total", diff: "total 是「总数、合计」，强调全部加起来的结果（a total of 50）；sum 更常指数额本身或数学上的和。" }
    ],
    quiz: [
      { q: "The <code>______</code> of 5 and 3 is 8.",
        opts: ["sum", "amount", "total of", "sums"], a: 0, kind: "搭配",
        why: "the sum of A and B「A 与 B 的和」用 sum，选 A。amount 是数量（不可数）；total of 多了 of；sums 数不对。" },
      { q: "<code>______</code> up, the plan has more advantages than disadvantages.",
        opts: ["In sum", "To summing", "To sum", "Sum"], a: 2, kind: "搭配",
        why: "To sum up「总而言之」是固定插入语，选 C。In sum 不加 up；Summing up 作状语需另说；Sum up 祈使式不合。" }
    ]
  },
  "summarize": {
    core: "<strong>把一大段抓成几句</strong>——「总结、概括、概述」。",
    use: [
      "<b>summarize sth (in a sentence)</b>；<b>summarize the main points</b> 概括要点；<b>summarize the findings/report</b>。",
      "常见句型：<b>To summarize, …</b>「总而言之」（= To sum up）；<b>In summary</b>。",
      "词族：<b>summary</b> n. 摘要 → <b>summarize</b> v.；英式也拼 summarise。"
    ],
    colloc: [
      ["summarize the main points", "概括要点"],
      ["summarize the findings", "总结研究结果"],
      ["To summarize", "总而言之"],
      ["briefly summarize", "简要概述"]
    ],
    collocNote: "summarize 是及物动词，直接带宾语：summarize the article；表示「把…总结为」用 summarize A as B。名词是 summary。",
    confuse: [
      { w: "conclude", diff: "conclude 是「得出结论、推断」或「结束」；summarize 是「把内容要点压缩复述」，不一定是结论。" },
      { w: "summary", diff: "summary 是名词「总结、摘要」（write a summary）；summarize 是动词「总结、概括」——别把名词当动词用。" }
    ],
    quiz: [
      { q: "Please <code>______</code> the article in no more than 100 words.",
        opts: ["summary", "summarize", "summaries", "summarizing"], a: 1, kind: "语法",
        why: "Please 后是祈使句，用动词原形 summarize，选 B。summary/summaries 是名词；summarizing 不能单独作谓语。" },
      { q: "<code>______</code>, the report argues that housing costs are rising too fast.",
        opts: ["Summarize", "Summarizing", "Summary", "To summarize"], a: 3, kind: "搭配",
        why: "To summarize「总而言之」是独立插入语，选 D。Summary 是名词；其余形式不能这样放在句首作状语。" }
    ]
  },
  "summary": {
    core: "<strong>提炼后的要点</strong>——「总结、摘要、概要」；形容词「简略的、概括的」。",
    use: [
      "名词：<b>a summary of the report</b>；<b>write/give a summary</b>；<b>in summary</b> 总之；<b>executive summary</b> 内容提要。",
      "形容词：<b>summary justice</b> 即决裁判、<b>a summary report</b> 简明报告。",
      "辨析：summary（摘要，可数）vs abstract（学术论文摘要）vs outline（提纲）。"
    ],
    colloc: [
      ["in summary", "总之"],
      ["a summary of", "…的摘要"],
      ["executive summary", "内容提要"],
      ["write a summary", "写摘要"]
    ],
    collocNote: "summary 可数：a summary of the report；也可作形容词「简略的」。in summary 与 in sum 同义。",
    confuse: [
      { w: "abstract", diff: "abstract 专指学术论文、专著的「摘要」（an abstract of the thesis），也作形容词「抽象的」；summary 用途更广，任何内容的总结。" },
      { w: "outline", diff: "outline 是「提纲、大纲」，按顺序列出框架（an outline of the essay）；summary 是已经浓缩成文的概要。" }
    ],
    quiz: [
      { q: "The first page of the paper contains a short <code>______</code> of the main findings.",
        opts: ["summarize", "summarizing", "summary", "summaries"], a: 2, kind: "语法",
        why: "冠词 a + 形容词 short + 空格 + of 需要单数名词 summary，选 C。其余词性或数不对。" },
      { q: "<code>______</code> summary, the two sides have reached a basic agreement.",
        opts: ["In", "On", "At", "For"], a: 0, kind: "搭配",
        why: "in summary「总之」固定用 in，选 A。" }
    ]
  },
  "summer": {
    core: "<strong>一年中最热的季节</strong>——「夏天、夏季」。",
    use: [
      "名词：<b>in summer</b> 在夏天；<b>in the summer of 2024</b>；<b>this/next/last summer</b>；<b>summer holiday/vacation</b> 暑假。",
      "作定语：<b>summer camp</b> 夏令营、<b>summer dress</b> 夏装；<b>summer time</b>（英）夏令时。",
      "注意：季节前用 in；「在某个夏天」in the summer；「过夏天」spend the summer。"
    ],
    colloc: [
      ["in summer", "在夏天"],
      ["summer holiday", "暑假"],
      ["summer camp", "夏令营"],
      ["summer vacation", "暑假（美）"]
    ],
    collocNote: "季节前一般用 in：in summer / in the summer；「今年夏天」说 this summer，不加 in。",
    confuse: [
      { w: "summit", diff: "summit 是「顶峰、峰会」；summer 是「夏天」——形近，别混。" },
      { w: "season", diff: "season 是「季节」的统称（spring, summer, autumn, winter）；summer 是具体的「夏季」。" }
    ],
    quiz: [
      { q: "We usually go swimming <code>______</code> summer.",
        opts: ["at", "on", "of", "in"], a: 3, kind: "搭配",
        why: "在夏天用 in summer，选 D。" },
      { q: "The children are away at <code>______</code> camp for two weeks.",
        opts: ["summer's", "summer", "summers", "summery"], a: 1, kind: "搭配",
        why: "summer camp「夏令营」用名词作定语 summer，选 B，不用所有格或复数；summery 是形容词「夏天般的」。" }
    ]
  },
  "summit": {
    core: "<strong>山的最高点</strong>——「顶峰、顶点」；引申「峰会、最高级会议」。",
    use: [
      "地理：<b>reach the summit</b> 登顶；<b>at the summit</b> 在山顶；<b>the summit of a mountain</b>。",
      "引申：<b>a summit meeting/conference</b> 峰会（a summit of world leaders）；<b>the summit of one's career</b> 事业的巅峰。",
      "辨析：summit（山顶、峰会）vs peak（山峰、峰值）vs top（顶部，最泛）。"
    ],
    colloc: [
      ["reach the summit", "登顶"],
      ["a summit meeting", "峰会"],
      ["the summit of one's career", "事业巅峰"],
      ["at the summit", "在顶峰"]
    ],
    collocNote: "summit 指「山顶、顶峰」也指「最高级峰会」；peak 指数值的「峰值」或尖峰；top 是「顶部」的通用词。",
    confuse: [
      { w: "peak", diff: "peak 是「山峰、峰值、尖顶」（traffic peak 交通高峰）；summit 是「最高点」，也可指政治「峰会」。" },
      { w: "climax", diff: "climax 是「高潮、极点」，多指故事、事件发展的高潮；summit 是实指「山顶」或最高级会议。" }
    ],
    quiz: [
      { q: "The climbers finally reached the <code>______</code> at dawn.",
        opts: ["summit", "summit's", "summer", "summon"], a: 0, kind: "辨析",
        why: "reach the summit「登顶」用名词 summit，选 A。summer 是夏天；summon 是动词「传唤」；所有格不对。" },
      { q: "World leaders gathered for a climate <code>______</code> in Paris.",
        opts: ["summit's", "peak", "summit", "top"], a: 2, kind: "搭配",
        why: "climate summit「气候峰会」用 summit，选 C。peak 指峰值；top 指顶部。" }
    ]
  },
  "summon": {
    core: "<strong>喊人来</strong>——「召唤、传唤、召集」；也指「鼓起（勇气）」（summon up）。",
    use: [
      "<b>summon sb</b> 召唤某人；<b>summon a meeting</b> 召集会议；<b>be summoned to court</b> 被传唤到庭；<b>summon help</b> 求援。",
      "短语：<b>summon up courage/strength</b> 鼓起勇气/力气；<b>summon up a smile</b> 勉强挤出笑容。",
      "派生：<b>summons</b> n. 传票（a court summons，复数 summonses）。"
    ],
    colloc: [
      ["summon sb to court", "传唤某人出庭"],
      ["summon a meeting", "召集会议"],
      ["summon up courage", "鼓起勇气"],
      ["a court summons", "法庭传票"]
    ],
    collocNote: "summon 是「正式召见、传唤、召集」；日常「叫某人来」用 call。summons 是名词「传票」（复数 summonses）。",
    confuse: [
      { w: "call", diff: "call 是「叫、呼叫」的日常词（call a taxi）；summon 强调「以权力或正式命令召来」，语气正式。" },
      { w: "remind", diff: "remind 是「提醒」（remind sb to do）；summon 是「召唤、传唤」——形近但义不同。" }
    ],
    quiz: [
      { q: "He was <code>______</code> to appear in court as a witness.",
        opts: ["summoned up", "summoned", "summoning", "summons"], a: 1, kind: "语法",
        why: "be summoned to court「被传唤出庭」用过去分词 summoned，选 B。summoned up 是「鼓起」；summons 是名词；summoning 不能作被动谓语。" },
      { q: "She <code>______</code> up all her courage before walking on stage.",
        opts: ["calling", "rose", "picked", "summoned"], a: 3, kind: "搭配",
        why: "summon up courage「鼓起勇气」是固定搭配，选 D。" }
    ]
  },
  "sun": {
    core: "<strong>天上的太阳</strong>——「太阳、阳光」。",
    use: [
      "名词：<b>the sun rises/sets</b> 日出/日落；<b>in the sun</b> 在阳光下；<b>under the sun</b> 普天之下、世上。",
      "不可数「阳光」：<b>sit in the sun</b> 晒太阳；形容词 <b>sunny</b> 晴朗的（a sunny day）。",
      "合成词：sunrise 日出、sunset 日落、sunshine 阳光、sunburn 晒伤。"
    ],
    colloc: [
      ["in the sun", "在阳光下"],
      ["the sun rises", "太阳升起"],
      ["under the sun", "天底下；世上"],
      ["sunny day", "晴天"]
    ],
    collocNote: "sun 作「太阳」这一唯一天体要加 the（the sun）；泛指「阳光」不可数：sit in the sun。形容词是 sunny。",
    confuse: [
      { w: "sunshine", diff: "sunshine 是「阳光」，不可数名词（bright sunshine）；sun 是「太阳」这一天体，也泛指阳光。" },
      { w: "sum", diff: "sum 是「总数、金额」；sun 是「太阳」——拼写只差一个字母。" }
    ],
    quiz: [
      { q: "The cat loves lying <code>______</code> the sun in the afternoon.",
        opts: ["under", "on", "in", "at"], a: 2, kind: "搭配",
        why: "in the sun「在阳光下」用介词 in，选 C。" },
      { q: "It was a <code>______</code> day, so we went to the beach.",
        opts: ["sunny", "sun", "sunny's", "sunning"], a: 0, kind: "语法",
        why: "修饰名词 day 用形容词 sunny，选 A。sun 是名词；sunning 是分词；所有格不对。" }
    ]
  },
  "sunrise": {
    core: "<strong>太阳升起的时刻</strong>——「日出、拂晓」。",
    use: [
      "名词：<b>at sunrise</b> 在日出时；<b>watch the sunrise</b> 看日出；<b>from sunrise to sunset</b> 从早到晚。",
      "可数：<b>a beautiful sunrise</b>；<b>before sunrise</b>。",
      "反义 <b>sunset</b> 日落；对比 sunrise（日出这一时刻）vs dawn（黎明时分）。"
    ],
    colloc: [
      ["at sunrise", "日出时"],
      ["watch the sunrise", "看日出"],
      ["from sunrise to sunset", "从早到晚"],
      ["the sunrise over the sea", "海上日出"]
    ],
    collocNote: "sunrise 是「日出」这一事件/时刻，可数（a nice sunrise）；dawn 更指「天刚亮的那段时间」。at sunrise 用 at。",
    confuse: [
      { w: "dawn", diff: "dawn 是「黎明、破晓」，指天开始亮的时段，也比喻「开端」；sunrise 是「日出」，指太阳升起的时刻，更具体。" },
      { w: "sunset", diff: "sunset 是「日落、傍晚」；sunrise 是「日出」——方向相反，注意 rise/set。" }
    ],
    quiz: [
      { q: "We got up early to watch the <code>______</code> over the sea.",
        opts: ["sunset", "dawn's", "sunrising", "sunrise"], a: 3, kind: "辨析",
        why: "watch the sunrise「看日出」用 sunrise，选 D。sunset 是日落；dawn 不构成 dawn's 这样用；sunrising 不是词。" },
      { q: "The fisherman sets out <code>______</code> sunrise every day.",
        opts: ["in", "at", "on", "to"], a: 1, kind: "搭配",
        why: "at sunrise「在日出时」用 at，选 B。" }
    ]
  },
  "sunset": {
    core: "<strong>太阳落下的时刻</strong>——「日落、傍晚、晚霞」。",
    use: [
      "名词：<b>at sunset</b> 在日落时；<b>watch the sunset</b> 看日落；<b>a red/golden sunset</b> 红霞/金色晚霞。",
      "引申：<b>the sunset of one's life</b> 晚年；<b>sunset industry</b> 夕阳产业（反义 sunrise industry 朝阳产业）。",
      "对比 sunrise / sunset；dawn / dusk（黎明 / 黄昏）。"
    ],
    colloc: [
      ["at sunset", "日落时"],
      ["watch the sunset", "看日落"],
      ["a golden sunset", "金色晚霞"],
      ["sunset industry", "夕阳产业"]
    ],
    collocNote: "sunset 可数（a beautiful sunset）；「在日落时」用 at sunset；「夕阳产业」译为 sunset industry，对应 sunrise industry。",
    confuse: [
      { w: "dusk", diff: "dusk 是「黄昏、暮色」，指日落之后天色变暗的时段；sunset 是「日落」的时刻和景象。" },
      { w: "sunrise", diff: "sunrise 是「日出」；sunset 是「日落」——一升一落，注意 rise/set。" }
    ],
    quiz: [
      { q: "We watched the sun go down and stayed on the beach until after <code>______</code>.",
        opts: ["sunset", "sunrise", "dawn", "sunny"], a: 0, kind: "辨析",
        why: "after sunset「日落后」用 sunset，选 A。sunrise 是日出；dawn 是黎明；sunny 是形容词。" },
      { q: "Coal mining is often regarded as a <code>______</code> industry.",
        opts: ["sunrise", "sunny", "sunset", "sun"], a: 2, kind: "搭配",
        why: "sunset industry「夕阳产业」是固定说法，选 C。" }
    ]
  },
  "superb": {
    core: "<strong>好得没话说</strong>——「极好的、卓越的、一流的」。",
    use: [
      "定语/表语：<b>a superb view/performance/meal</b>；<b>The weather was superb.</b>；副词 <b>superbly</b>（superbly organized）。",
      "辨析：superb（极好的，比 excellent 还强，带赞叹）vs excellent（优秀的）vs supreme（至高的）。",
      "读音 /suːˈpɜːb/；与 superficial（表面的、肤浅的）同以 super- 开头，别混。"
    ],
    colloc: [
      ["a superb view", "绝佳的景色"],
      ["superb performance", "精彩的表演"],
      ["superb food", "极好的食物"],
      ["superbly organized", "组织得极好"]
    ],
    collocNote: "superb 是形容词「极好的」，修饰名词或作表语；副词用 superbly（superbly done），不是 superb 直接修饰动词。",
    confuse: [
      { w: "superficial", diff: "superficial 是「表面的、肤浅的」；superb 是「极好的」——同以 super- 开头但意思不同。" },
      { w: "excellent", diff: "excellent 是「优秀的、极好的」常用词；superb 程度更高、更带赞叹，常形容景色、表演、水准。" }
    ],
    quiz: [
      { q: "The mountain trail offers <code>______</code> views of the valley.",
        opts: ["superficial", "superb", "superbly", "supreme"], a: 1, kind: "语法",
        why: "修饰名词 views 用形容词 superb，选 B。superficial 是肤浅的/表面的；superbly 是副词；supreme 是至高的。" },
      { q: "The team was <code>______</code> organized for the event.",
        opts: ["superb", "supreme", "superficial", "superbly"], a: 3, kind: "语法",
        why: "修饰过去分词 organized 用副词 superbly「极好地」，选 D。" }
    ]
  },
  "superior": {
    core: "<strong>位置更高的</strong>——「（级别）更高的、上级的；更好的、更优的」；名词「上级、上司」。",
    use: [
      "表语 + to：<b>be superior to</b>「比…好/强、高于」（This model is superior to that one.）；反义 <b>inferior to</b>。",
      "定语/名词：<b>a superior officer</b> 上级军官；<b>one's superior</b> 上司（可数：my superiors）；<b>superior quality</b> 优质。",
      "注意：superior 比较用 to，不用 than；也不与 more 连用（本身已含比较义）。"
    ],
    colloc: [
      ["be superior to", "比…好；高于"],
      ["superior officer", "上级军官"],
      ["superior quality", "优质"],
      ["one's superiors", "上司"]
    ],
    collocNote: "superior 已含比较义：说 superior to，不说 more superior than；反义词 inferior（inferior to）。",
    confuse: [
      { w: "better", diff: "better 是 good 的比较级，一般用 better than；superior 是「更高档、更优的」，用 superior to，语气更正式。" },
      { w: "senior", diff: "senior 是「年长的、资深的、高级的」（senior manager / senior to me）；superior 强调「层级更高、品质更优」。" }
    ],
    quiz: [
      { q: "This new model is far <code>______</code> to the old one.",
        opts: ["superior", "more superior", "superior than", "senior than"], a: 0, kind: "搭配",
        why: "be superior to「优于」用 superior，不加 more，不接 than，选 A。" },
      { q: "He was always respectful to his <code>______</code> in the company.",
        opts: ["superior's", "superiority", "superiors", "superb"], a: 2, kind: "语法",
        why: "名词「上司」可数，用复数 superiors，选 C。superiority 是「优越性」；superb 是形容词；所有格不对。" }
    ]
  },
  "supermarket": {
    core: "<strong>自助选购的大商店</strong>——「超级市场、超市」。",
    use: [
      "名词：<b>go to the supermarket</b>；<b>a supermarket chain</b> 连锁超市；<b>at the supermarket</b>。",
      "对比：<b>grocery store</b>（美式食品杂货店）vs <b>supermarket</b>（大型自选超市）vs <b>mall</b>（购物中心，含多店铺）。",
      "合成：super- 表「超大、超级」；supermarket 可作定语：supermarket shelves。"
    ],
    colloc: [
      ["go to the supermarket", "去超市"],
      ["supermarket chain", "连锁超市"],
      ["at the supermarket", "在超市"],
      ["supermarket shelves", "超市货架"]
    ],
    collocNote: "去超市用 go to the supermarket；购物中心是 shopping mall，不是 supermarket。",
    confuse: [
      { w: "mall", diff: "mall 是「购物中心」，由许多商店组成；supermarket 是单一的大型自选食品超市。" },
      { w: "grocery", diff: "grocery（store）是美式「食品杂货店」，规模较小；supermarket 规模大、品类全、自助选购。" }
    ],
    quiz: [
      { q: "I need to stop by the <code>______</code> to buy some milk and bread.",
        opts: ["mall", "supermarket", "marketplace", "warehouse"], a: 1, kind: "辨析",
        why: "买牛奶面包去 supermarket，选 B。mall 是购物中心；marketplace 集市；warehouse 仓库。" },
      { q: "The <code>______</code> chain plans to open ten new stores this year.",
        opts: ["supermarket's", "supermarkets", "supermarket of", "supermarket"], a: 3, kind: "语法",
        why: "supermarket chain「连锁超市」用单数名词作定语，选 D。" }
    ]
  },
  "supervise": {
    core: "<strong>站在上面看着</strong>——「监督、管理、指导」。",
    use: [
      "及物：<b>supervise children/workers</b>；<b>supervise the operation</b>；<b>be supervised by…</b> 由…监督。",
      "派生：<b>supervisor</b> n. 主管、监督人；<b>supervision</b> n. 监督（under the supervision of…）；<b>supervisory</b> adj.。",
      "辨析：supervise（监督、指导过程）vs monitor（监控、监测）vs oversee（监管、俯瞰）。"
    ],
    colloc: [
      ["supervise the work", "监督工作"],
      ["be supervised by", "由…监督"],
      ["under the supervision of", "在…监督下"],
      ["a site supervisor", "现场主管"]
    ],
    collocNote: "supervise 是及物动词，直接接宾语（supervise the staff）；名词 supervision 常用 under the supervision of sb。",
    confuse: [
      { w: "monitor", diff: "monitor 是「监控、监测」（monitor progress/heart rate），偏观察记录；supervise 是「监督、主管工作」，含指导、负责。" },
      { w: "manage", diff: "manage 是「经营、管理」（manage a company），偏事务、经营；supervise 偏「在现场看着、指导」。" }
    ],
    quiz: [
      { q: "Student teachers are <code>______</code> by an experienced mentor.",
        opts: ["supervised", "supervising", "supervision", "supervisor"], a: 0, kind: "语法",
        why: "be supervised by「由…指导」用过去分词，选 A。supervising 表主动；supervision、supervisor 是名词。" },
      { q: "The experiment was carried out under the <code>______</code> of Professor Li.",
        opts: ["supervise", "supervisor", "supervision", "supervisory"], a: 2, kind: "搭配",
        why: "under the supervision of「在…监督下」用名词 supervision，选 C。supervisor 指人；supervise 是动词。" }
    ]
  },
  "supplement": {
    core: "<strong>补上去让它完整</strong>——名词「补充（物）、补充剂、增刊、附录」；动词「补充、增补」。",
    use: [
      "名词：<b>a vitamin/dietary supplement</b> 维生素/膳食补充剂；<b>a supplement to the magazine</b> 杂志增刊；<b>a supplement to one's income</b> 收入的补充。",
      "动词：<b>supplement A with/by B</b>「用 B 补充 A」（He supplements his income by teaching.）；<b>supplement one's diet</b>。",
      "派生：<b>supplementary</b> adj. 补充的、附加的（supplementary materials）。"
    ],
    colloc: [
      ["vitamin supplement", "维生素补充剂"],
      ["supplement one's income", "补贴收入"],
      ["a supplement to", "…的补充/增刊"],
      ["supplementary materials", "补充材料"]
    ],
    collocNote: "supplement 作动词是及物：supplement one's income with a part-time job（用兼职补贴收入）；名词常接 to：a supplement to the book。",
    confuse: [
      { w: "complement", diff: "complement 是「补足、使完整、相得益彰」（The wine complements the meal.）；supplement 是「额外补充、增补」，添在原有之外。" },
      { w: "supply", diff: "supply 是「供应、供给（所需物资）」；supplement 是「补充不足、额外添加」。" }
    ],
    quiz: [
      { q: "Many office workers take a <code>______</code> to make up for a poor diet.",
        opts: ["complement", "supplement", "supply", "supplementary"], a: 1, kind: "辨析",
        why: "膳食补充剂用 supplement，选 B。complement 是「补足使完整」；supply 是供应；supplementary 是形容词。" },
      { q: "He <code>______</code> his income by teaching evening classes.",
        opts: ["supplemented with", "supplied", "complemented", "supplemented"], a: 3, kind: "搭配",
        why: "supplement one's income「补贴收入」用及物动词，选 D。supplied 是「供应」；complemented 是「补足使完整」，不这样搭配 income。" }
    ]
  },
  "supply": {
    core: "<strong>把需要的东西送上去</strong>——动词「供应、供给」；名词「供应（量）；supplies 物资」。",
    use: [
      "动词：<b>supply sb with sth</b> / <b>supply sth to sb</b>「向某人提供某物」；<b>supply the demand</b> 满足需求。",
      "名词：<b>a supply of</b>（a supply of food）；<b>supply and demand</b> 供给与需求；<b>in short supply</b> 供应不足、短缺；<b>medical supplies</b> 医疗物资。",
      "派生：<b>supplier</b> n. 供应商。"
    ],
    colloc: [
      ["supply sb with sth", "向某人提供某物"],
      ["supply and demand", "供求关系"],
      ["in short supply", "供应不足、短缺"],
      ["medical supplies", "医疗物资"]
    ],
    collocNote: "supply 的双宾语结构：supply sb with sth（= supply sth to sb）；「短缺」in short supply；「供求」supply and demand。",
    confuse: [
      { w: "provide", diff: "provide 也接 with：provide sb with sth；supply 更强调「持续供给、供应物资」，宾语常是货物、材料。" },
      { w: "offer", diff: "offer 是「主动给予、提供（帮助、机会）」，不一定实际交付；supply 是按需求持续供货。" }
    ],
    quiz: [
      { q: "The company <code>______</code> the hospital with medical equipment.",
        opts: ["supplied to", "provided to", "supplied", "offered with"], a: 2, kind: "搭配",
        why: "supply sb with sth「向…供应…」，用过去式 supplied，选 C。supplied to/provided to 结构不接 with；offered 不与 with 这样搭配。" },
      { q: "Fresh vegetables are often <code>______</code> short supply in winter.",
        opts: ["in", "on", "at", "for"], a: 0, kind: "搭配",
        why: "in short supply「供应不足」固定用 in，选 A。" }
    ]
  },
  "support": {
    core: "<strong>从下面托住</strong>——「支撑、托住」；引申「支持、拥护、供养」；名词「支持（者）、支撑物」。",
    use: [
      "动词：<b>support a family</b> 养家；<b>support a team/plan</b> 支持；<b>be supported by</b> 由…支撑/支持；<b>support oneself</b> 自食其力。",
      "名词：<b>in support of</b> 支持、为了…；<b>support for</b>（public support for the reform）；<b>financial support</b> 经济资助；<b>a support</b> 支撑物、支柱。",
      "派生：<b>supporter</b> n. 支持者；<b>supportive</b> adj. 支持的、体贴的。"
    ],
    colloc: [
      ["in support of", "支持；为了…"],
      ["support a family", "养家"],
      ["financial support", "经济资助"],
      ["supportive of", "支持…的"]
    ],
    collocNote: "support 及物：support the plan（不说 support to the plan）；「支持某人做某事」说 support sb in doing sth；名词 support for 接支持对象。",
    confuse: [
      { w: "endorse", diff: "endorse 是「（公开）背书、赞同、为…代言」（endorse a candidate/product）；support 是通用的「支持、支撑」。" },
      { w: "uphold", diff: "uphold 是「维护、支持（法律、原则、判决）」（uphold the law）；support 更宽泛，可实可虚。" }
    ],
    quiz: [
      { q: "The workers went on strike <code>______</code> support of higher pay.",
        opts: ["for", "at", "on", "in"], a: 3, kind: "搭配",
        why: "in support of「支持、声援」固定用 in，选 D。" },
      { q: "Her parents fully <code>______</code> her decision to study abroad.",
        opts: ["supported to", "supported", "supported for", "supporting"], a: 1, kind: "语法",
        why: "support 及物，直接接宾语，用过去式 supported，选 B，不加 to/for；supporting 是非谓语。" }
    ]
  },
  "suppose": {
    core: "<strong>先在脑子里放个假设</strong>——「假设、设想、猜想、认为」。",
    use: [
      "<b>suppose (that) …</b>：I suppose he's right.；<b>be supposed to do</b>「应该、理应、据说」（You're supposed to be here at 8.）。",
      "<b>Suppose/Supposing (that) …</b>「假设…」（Suppose you had ten million dollars, what would you do?），常用于虚拟语气。",
      "<b>I don't suppose…</b> 否定前移；<b>not supposed to do</b> 不允许做。"
    ],
    colloc: [
      ["be supposed to do", "应该；理应"],
      ["Suppose that…", "假设…"],
      ["I suppose so", "我想是吧"],
      ["be supposed to be", "应该是；据说是"]
    ],
    collocNote: "be supposed to do 有两个高频义：「按理应该」（You are supposed to wear a seatbelt）和「据说/被认为」（He is supposed to be rich）；否定式 not supposed to do 常表「不许」。",
    confuse: [
      { w: "assume", diff: "assume 是「假定、想当然地认为」，常指未经证实地接受；suppose 是「猜想、设想」，语气更轻，也用于假设句型。" },
      { w: "guess", diff: "guess 是「猜测」，凭直觉或信息不足；suppose 可以是基于推理的「认为」，也用于正式的假设 Suppose that…。" }
    ],
    quiz: [
      { q: "You <code>______</code> to hand in the report by Friday.",
        opts: ["are supposed", "suppose", "are supposing", "were suppose"], a: 0, kind: "语法",
        why: "be supposed to do「应该、理应」固定结构，选 A。其余形式不构成该结构。" },
      { q: "<code>______</code> you had a million dollars—what would you do?",
        opts: ["Supposed", "To suppose", "Suppose", "Supposing to"], a: 2, kind: "语法",
        why: "Suppose (that)… 引导条件句用动词原形，选 C。Supposed 是过去分词；supposing to 结构不对。" }
    ]
  },
  "supreme": {
    core: "<strong>高到没有比它更高</strong>——「最高的、至高的、极度的」。",
    use: [
      "定语：<b>the Supreme Court</b> 最高法院；<b>supreme leader/commander</b> 最高领导人/统帅；<b>supreme power</b> 最高权力。",
      "程度：<b>a matter of supreme importance</b> 极其重要的事；<b>with supreme confidence</b> 极其自信；<b>make the supreme effort</b> 尽最大努力。",
      "派生：<b>supremacy</b> n. 最高地位、霸权（military supremacy）。"
    ],
    colloc: [
      ["the Supreme Court", "最高法院"],
      ["supreme leader", "最高领导人"],
      ["a matter of supreme importance", "极其重要的事"],
      ["military supremacy", "军事霸权"]
    ],
    collocNote: "Supreme Court 是专名，首字母大写；supreme 作「至高的」通常作定语，不用 more supreme 比较。",
    confuse: [
      { w: "superb", diff: "superb 是「极好的、出色的」（a superb meal）；supreme 是「最高的、至高的」，讲地位、程度、权力。" },
      { w: "superior", diff: "superior 是「更高的、更优的、上级的」（superior to）；supreme 是「至高无上的」，程度最高。" }
    ],
    quiz: [
      { q: "The case was finally decided by the <code>______</code> Court.",
        opts: ["Superb", "Supreme", "Superior", "Super"], a: 1, kind: "搭配",
        why: "最高法院是 the Supreme Court，选 B。" },
      { q: "It is a matter of <code>______</code> importance that we finish on time.",
        opts: ["superb", "superior", "supremacy", "supreme"], a: 3, kind: "搭配",
        why: "of supreme importance「极其重要」用形容词 supreme，选 D。supremacy 是名词「霸权」。" }
    ]
  },
  "sure": {
    core: "<strong>心里有底、肯定</strong>——「确信的、肯定的、一定的」；口语「当然」。",
    use: [
      "<b>be sure of/about sth</b> 确信；<b>be sure (that) …</b>；<b>be sure to do</b>「一定会、务必」（Be sure to lock the door.）；<b>make sure (that) …</b> 确保。",
      "口语：<b>Sure!</b> 当然；<b>for sure</b> 肯定地；<b>to be sure</b> 诚然。",
      "辨析：sure（确信，主语多为人）vs certain（确定，也可用 It is certain that…）。"
    ],
    colloc: [
      ["make sure", "确保；查明"],
      ["be sure of", "确信"],
      ["be sure to do", "务必；一定会"],
      ["for sure", "肯定地"]
    ],
    collocNote: "「一定要做」用 be sure to do 或 make sure (that)；「确信某事」用 be sure of/about sth；make sure 后接从句或 to do。",
    confuse: [
      { w: "certain", diff: "certain 与 sure 近义，但 It is certain that… 很常见，而 It is sure that… 较少；certain 更正式。" },
      { w: "confident", diff: "confident 是「自信的、有把握的」（confident of success），强调信心；sure 强调「确定、不怀疑」。" }
    ],
    quiz: [
      { q: "<code>______</code> sure you turn off the lights before you leave.",
        opts: ["Be", "Being", "Make", "Do"], a: 2, kind: "搭配",
        why: "make sure「确保、务必」用 Make，后接从句，选 C。Be sure to do 后面要接不定式，不接从句。" },
      { q: "I'm not <code>______</code> whether he will come to the party.",
        opts: ["sure", "surely", "certainty", "sureness"], a: 0, kind: "语法",
        why: "be not sure whether…「不确定是否…」用形容词 sure，选 A。surely 是副词；certainty、sureness 是名词。" }
    ]
  },
  "surface": {
    core: "<strong>最外面那一层</strong>——「表面、水面、地面」；形容词「表面的、肤浅的」；动词「浮出水面、显露」。",
    use: [
      "名词：<b>on the surface</b> 在表面上、表面上看起来（On the surface, all seems well.）；<b>the surface of the water/earth</b>；<b>water surface</b>。",
      "动词：<b>surface</b>「浮出水面；显露、被公开」（New evidence has surfaced.）；<b>resurface</b> 重新出现。",
      "形容词：<b>surface mail</b> 平信（陆运/海运）；<b>surface tension</b> 表面张力；辨析 surface（表面）vs face（脸/正面）。"
    ],
    colloc: [
      ["on the surface", "表面上；从表面看"],
      ["the surface of the water", "水面"],
      ["surface area", "表面积"],
      ["surface tension", "表面张力"]
    ],
    collocNote: "surface 作名词可数（the Earth's surface）；「表面上看起来」是 on the surface；作动词「显露」是不及物：Doubts began to surface。",
    confuse: [
      { w: "face", diff: "face 是「脸」或物体的「正面」；surface 是「最外层表面」，可指水、地、材料（the surface of the moon）。" },
      { w: "superficial", diff: "superficial 是形容词「表面的、肤浅的」；surface 是名词「表面」——注意词性。" }
    ],
    quiz: [
      { q: "The submarine rose to the <code>______</code> to recharge its batteries.",
        opts: ["face", "top", "front", "surface"], a: 3, kind: "搭配",
        why: "rise to the surface「浮出水面」用 surface，选 D。face 是脸/正面；top 顶部；front 前部。" },
      { q: "<code>______</code> the surface, the plan looks perfect, but it has hidden risks.",
        opts: ["In", "On", "At", "For"], a: 1, kind: "搭配",
        why: "on the surface「表面上看起来」用 on，选 B。" }
    ]
  },
  "surgeon": {
    core: "<strong>拿手术刀的医生</strong>——「外科医生」。",
    use: [
      "名词：<b>a heart/brain/plastic surgeon</b> 心脏/脑/整形外科医生；<b>consultant surgeon</b> 主任外科医生。",
      "搭配：<b>the surgeon operated on the patient</b> 外科医生给病人做手术；<b>dental surgeon</b> 牙科医师。",
      "辨析：surgeon（外科医生，动手术）vs physician（内科医生，用药诊治）vs doctor（医生统称）。"
    ],
    colloc: [
      ["heart surgeon", "心脏外科医生"],
      ["plastic surgeon", "整形外科医生"],
      ["surgeon general", "卫生署长；军医总监"],
      ["operating surgeon", "主刀医生"]
    ],
    collocNote: "surgeon 专指「外科医生」，内科医生是 physician；「主刀医生」the surgeon who performed the operation。",
    confuse: [
      { w: "physician", diff: "physician 是「内科医生」，以诊查、用药为主；surgeon 是「外科医生」，以手术治疗为主。" },
      { w: "surgery", diff: "surgery 是「外科手术、手术室」；surgeon 是「外科医生」——一个是事或场所，一个是人。" }
    ],
    quiz: [
      { q: "The <code>______</code> performed a five-hour operation on the boy's heart.",
        opts: ["surgeon", "surgery", "physician", "surplus"], a: 0, kind: "辨析",
        why: "做手术的人是 surgeon，选 A。surgery 是「手术」；physician 是内科医生；surplus 是「剩余」。" },
      { q: "She is a famous <code>______</code> who specializes in brain operations.",
        opts: ["surgery", "physician", "surgeon", "surgical"], a: 2, kind: "辨析",
        why: "特指做脑外科手术的大夫用 surgeon，选 C。surgery 是手术；surgical 是形容词。" }
    ]
  },
  "surgery": {
    core: "<strong>用手术刀治疗</strong>——「外科手术、外科」；英式也指「诊所」。",
    use: [
      "不可数「外科手术」：<b>have/undergo surgery</b> 做手术；<b>major/minor surgery</b> 大/小手术；<b>cardiac surgery</b> 心脏手术。",
      "英式 <b>the doctor's surgery</b> 诊所；<b>plastic surgery</b> 整形外科。",
      "派生：<b>surgical</b> adj. 外科的（surgical instruments）；<b>surgeon</b> n. 外科医生。"
    ],
    colloc: [
      ["undergo surgery", "接受手术"],
      ["major surgery", "大手术"],
      ["cardiac surgery", "心脏手术"],
      ["surgical instruments", "外科器械"]
    ],
    collocNote: "「做手术」用 have/undergo surgery（不可数，不加 a）；「手术室」是 theatre / operating room，不是 surgery room。",
    confuse: [
      { w: "operation", diff: "operation 是可数的「一次手术」（have an operation on one's knee）；surgery 泛指「外科手术」不可数，也可指外科这一学科。" },
      { w: "surgeon", diff: "surgeon 是「外科医生」；surgery 是「外科手术、外科」。" }
    ],
    quiz: [
      { q: "He will <code>______</code> surgery on his knee next week.",
        opts: ["do", "undergo", "take", "make"], a: 1, kind: "搭配",
        why: "undergo surgery「接受手术」是固定搭配，选 B。" },
      { q: "The hospital has invested in new <code>______</code> instruments.",
        opts: ["surgeon", "surgery's", "surgical to", "surgical"], a: 3, kind: "语法",
        why: "surgical instruments「外科器械」用形容词 surgical，选 D。" }
    ]
  },
  "surplus": {
    core: "<strong>用不完多出来的</strong>——「过剩、剩余、盈余」；形容词「过剩的、剩余的」。",
    use: [
      "名词：<b>a surplus of</b>（a surplus of grain 粮食过剩）；<b>trade surplus</b> 贸易顺差；<b>budget surplus</b> 预算盈余（反义 deficit 赤字）。",
      "形容词：<b>surplus grain/oil</b> 余粮/过剩的石油；<b>surplus value</b> 剩余价值（马克思）；<b>surplus labor</b> 剩余劳动力。",
      "反义：<b>shortage / deficit</b>。"
    ],
    colloc: [
      ["trade surplus", "贸易顺差"],
      ["budget surplus", "预算盈余"],
      ["a surplus of grain", "粮食过剩"],
      ["surplus value", "剩余价值"]
    ],
    collocNote: "surplus 可数（a trade surplus / surpluses）；形容词 surplus 放名词前（surplus grain）；反义是 deficit（赤字、逆差）。",
    confuse: [
      { w: "excess", diff: "excess 是「超过、过量」（in excess of 超过；excess sugar 糖分过量，偏贬义）；surplus 是「剩余、盈余」，中性或正面。" },
      { w: "deficit", diff: "deficit 是「赤字、短缺、逆差」；surplus 是「盈余、顺差」——方向相反。" }
    ],
    quiz: [
      { q: "The country recorded a trade <code>______</code> of $20 billion last year.",
        opts: ["deficit", "shortage", "surplus", "surplus of"], a: 2, kind: "搭配",
        why: "trade surplus「贸易顺差」用 surplus，选 C。deficit 是逆差；shortage 是短缺；surplus of 多了 of。" },
      { q: "Farmers stored the <code>______</code> grain in case of a poor harvest.",
        opts: ["surplus", "deficit", "surpluses", "excessive"], a: 0, kind: "搭配",
        why: "surplus grain「余粮」用形容词 surplus，选 A。deficit 是赤字；excessive 是过度的（贬义）。" }
    ]
  },
  "surprise": {
    core: "<strong>没料到的撞见</strong>——「惊讶、意外；惊喜」；动词「使惊讶」。",
    use: [
      "名词：<b>to one's surprise</b> 令某人惊讶的是；<b>in surprise</b> 惊讶地；<b>a surprise party</b> 惊喜派对；<b>take sb by surprise</b> 使措手不及。",
      "动词：<b>surprise sb</b>（It surprised me that…）；<b>be surprised at/by</b> 对…感到惊讶；<b>be surprised to do</b>。",
      "派生：<b>surprised</b> adj. 感到惊讶的；<b>surprising</b> adj. 令人惊讶的。"
    ],
    colloc: [
      ["to one's surprise", "令某人惊讶的是"],
      ["take sb by surprise", "使某人措手不及"],
      ["be surprised at", "对…感到惊讶"],
      ["a surprise party", "惊喜派对"]
    ],
    collocNote: "surprised 修饰人（a surprised look）；surprising 修饰事物（a surprising result）；to one's surprise 用抽象所有格，不用 to one's surprising。",
    confuse: [
      { w: "astonish", diff: "astonish 是「使大为惊讶」，程度比 surprise 重、更书面；surprise 可大可小，也指「惊喜」。" },
      { w: "amaze", diff: "amaze 是「使惊叹、使深感惊奇」，强调不可思议；surprise 只是一时没料到。" }
    ],
    quiz: [
      { q: "<code>______</code> my surprise, the little boy solved the puzzle in seconds.",
        opts: ["For", "At", "With", "To"], a: 3, kind: "搭配",
        why: "to one's surprise「令某人惊讶的是」用 To，选 D。" },
      { q: "The news was so <code>______</code> that everyone fell silent.",
        opts: ["surprised", "surprising", "surprise", "surprisingly"], a: 1, kind: "语法",
        why: "主语 the news 是事物，用 surprising「令人惊讶的」，选 B。surprised 修饰人；surprisingly 是副词。" }
    ]
  },
  "surround": {
    core: "<strong>一圈圈围在旁边</strong>——「环绕、包围、围绕」。",
    use: [
      "及物：<b>be surrounded by/with</b>「被…环绕」（a lake surrounded by forest）；<b>surround sb with sth</b>。",
      "名词：<b>surroundings</b> n.（复数）周围环境（live in pleasant surroundings）；<b>surrounding</b> adj. 周围的（the surrounding villages）。",
      "被动高频：<b>surrounded by</b> 侧重四周环绕；<b>surrounded with</b> 侧重「身边围满、四周摆满」。"
    ],
    colloc: [
      ["be surrounded by", "被…环绕"],
      ["surrounding area", "周边地区"],
      ["pleasant surroundings", "宜人的环境"],
      ["surrounded with", "四周摆满…"]
    ],
    collocNote: "surroundings 恒用复数表「周围环境」（in beautiful surroundings）；surrounding 作形容词（the surrounding villages）。",
    confuse: [
      { w: "enclose", diff: "enclose 是「把…围起来、装入信封」（enclose the garden with a fence）；surround 是「环绕在四周」，可指自然环境、人群包围。" },
      { w: "envelop", diff: "envelop 是「笼罩、包裹住」（fog enveloped the town）；surround 是「环绕在周围」，宾语多为人或物。" }
    ],
    quiz: [
      { q: "The small village is <code>______</code> by mountains on three sides.",
        opts: ["surrounded", "surrounding", "surround", "surroundings"], a: 0, kind: "语法",
        why: "be surrounded by「被…环绕」用过去分词，选 A。surrounding 是形容词；surroundings 是名词。" },
      { q: "They moved to a quiet house in pleasant <code>______</code>.",
        opts: ["surrounding", "surround", "surroundings", "surrounds"], a: 2, kind: "搭配",
        why: "surroundings「周围环境」恒用复数，选 C。" }
    ]
  },
  "survey": {
    core: "<strong>从上面把整体看一遍</strong>——「调查、民意调查」；动词「测量、勘测、审视」。",
    use: [
      "名词：<b>carry out/conduct a survey</b> 开展调查；<b>a survey of public opinion</b> 民意调查；<b>a survey shows/found that…</b>。",
      "动词（重音在后 /səˈveɪ/）：<b>survey the area</b> 测量、勘察；<b>survey the scene</b> 环视现场；<b>survey the market</b> 调查市场。",
      "派生：<b>surveyor</b> n. 测量员、勘测员。"
    ],
    colloc: [
      ["carry out a survey", "开展调查"],
      ["a survey of public opinion", "民意调查"],
      ["survey the market", "调查市场"],
      ["land surveyor", "土地测量员"]
    ],
    collocNote: "survey 作名词重音在前（/ˈsɜːveɪ/），作动词重音在后（/səˈveɪ/）；「开展调查」用 carry out / conduct a survey。",
    confuse: [
      { w: "investigation", diff: "investigation 是「调查、侦查」，多指为查清问题、罪行而进行的正式调查；survey 多指问卷式、抽样式的了解或现场测绘。" },
      { w: "inspect", diff: "inspect 是「检查、视察」（inspect the goods），看有没有问题；survey 是「总体审视、测量、调查」。" }
    ],
    quiz: [
      { q: "The researchers <code>______</code> a survey of 2,000 adults last month.",
        opts: ["carry out", "carrying out", "carried out", "carries out"], a: 2, kind: "语法",
        why: "carry out a survey「开展调查」，last month 表过去用过去式 carried out，选 C。carry out 原形、carrying out 现在分词、carries out 单三现在时都不合时态。" },
      { q: "The <code>______</code> showed that most people support the new policy.",
        opts: ["surveyor", "survey", "surveying", "survive"], a: 1, kind: "辨析",
        why: "主语是「调查」用 survey，选 B。surveyor 是测量员；surveying 是测量学；survive 是动词「幸存」。" }
    ]
  },
  "survive": {
    core: "<strong>从要命的事里活下来</strong>——「幸存、活下来、挺过」；及物可接「经历（灾难）」。",
    use: [
      "不及物：<b>survive on sth</b>「靠…活下来、维生」（survive on bread and water）；<b>survive from…</b> 从…留存下来。",
      "及物：<b>survive the accident/war/earthquake</b> 在事故/战争/地震中幸存；<b>survive sb</b> 比某人活得长。",
      "派生：<b>survival</b> n. 幸存、生存（survival skills）；<b>survivor</b> n. 幸存者。"
    ],
    colloc: [
      ["survive the accident", "在事故中幸存"],
      ["survive on", "靠…活下来"],
      ["survival skills", "生存技能"],
      ["the only survivor", "唯一的幸存者"]
    ],
    collocNote: "survive 作及物动词直接接「灾难、病」：survive a heart attack（不说 survive from a heart attack）；「靠…维生」用 survive on。",
    confuse: [
      { w: "live", diff: "live 是「居住、活着」的日常词；survive 强调「经历危险、灾难而活下来」。" },
      { w: "exist", diff: "exist 是「存在、生存」，强调存在状态；survive 强调「在恶劣条件下挺过来、继续存活」。" }
    ],
    quiz: [
      { q: "Only three passengers <code>______</code> the plane crash.",
        opts: ["survived", "survived from", "survival", "surviving"], a: 0, kind: "语法",
        why: "survive 作及物动词直接接 the plane crash，选 A，不加 from；survival 是名词；surviving 是非谓语。" },
      { q: "Many plants can <code>______</code> on very little water.",
        opts: ["live on with", "stay", "survive", "exist with"], a: 2, kind: "搭配",
        why: "survive on「靠…活下来」是固定搭配，选 C。live on with 结构不对；exist 不与 on 这样搭配；stay 语义不合。" }
    ]
  },
  "suspect": {
    core: "<strong>从下面偷看→起疑</strong>——动词「怀疑、猜想」；名词「嫌疑人、可疑分子」。",
    use: [
      "动词：<b>suspect sb of (doing) sth</b>「怀疑某人（做了）某事」：He was suspected of theft.；<b>suspect that…</b> 猜想、觉得（I suspect he's lying.）。",
      "名词：<b>a murder suspect</b> 谋杀案嫌疑人；<b>the main suspect</b> 主要嫌疑人；<b>suspect</b> 形容词「可疑的」（a suspect package）。",
      "辨析：suspect（怀疑是真的、某人有罪）vs doubt（怀疑是假的、不相信）。"
    ],
    colloc: [
      ["suspect sb of", "怀疑某人（做了…）"],
      ["the main suspect", "主要嫌疑人"],
      ["suspect that", "猜想；觉得"],
      ["a suspect package", "可疑包裹"]
    ],
    collocNote: "suspect sb of sth 用 of；I suspect he's right（觉得他对）/ I doubt he's right（觉得他不对），含义相反。",
    confuse: [
      { w: "doubt", diff: "doubt 是「怀疑（不相信、认为不真）」（I doubt the story.）；suspect 是「怀疑（觉得可能、有罪）」，两者倾向相反。" },
      { w: "suspicion", diff: "suspicion 是名词「怀疑、嫌疑」（under suspicion）；suspect 是动词「怀疑」或名词「嫌疑人」。" }
    ],
    quiz: [
      { q: "The police <code>______</code> him of setting fire to the warehouse.",
        opts: ["suspected", "doubted", "suspicion", "suspects of"], a: 0, kind: "搭配",
        why: "suspect sb of doing sth「怀疑某人做某事」用过去式 suspected，选 A。doubt 不接 of doing；suspicion 是名词。" },
      { q: "I <code>______</code> that he knows more than he says.",
        opts: ["doubt", "wonder", "question", "suspect"], a: 3, kind: "辨析",
        why: "suspect that「猜想、觉得（可能是真的）」选 D。doubt 表「不相信、怀疑不真」；wonder 是「想知道」；question 是「质疑」。" }
    ]
  },
  "suspend": {
    core: "<strong>从下面托着挂起来 / 把事暂时挂起</strong>——「悬挂、吊」；引申「暂停、中止、停职、停学」。",
    use: [
      "悬挂：<b>be suspended from</b>（a lamp suspended from the ceiling）；<b>suspend sth in the air</b> 把某物悬在空中。",
      "暂停/中止：<b>suspend the service/talks/construction</b>；<b>be suspended from school/work</b> 被停学/停职；<b>suspend a player</b> 对球员禁赛。",
      "派生：<b>suspension</b> n. 暂停、停职；悬挂（suspension bridge 吊桥）。辨析 suspend（暂时中止）vs stop（完全停止）。"
    ],
    colloc: [
      ["suspend the service", "暂停服务"],
      ["be suspended from school", "被停学"],
      ["suspend a player", "对球员禁赛"],
      ["suspension bridge", "吊桥"]
    ],
    collocNote: "suspend 表「暂停」多为暂时性、有恢复可能（suspend the game/talks）；「被停职、停学」用 be suspended from + 地点；「禁赛」suspend a player。",
    confuse: [
      { w: "stop", diff: "stop 是「停止」的通用词，可指彻底停下；suspend 是「暂停、暂时中止」，通常暗示还会恢复。" },
      { w: "hang", diff: "hang 是「挂、悬挂」的日常词；suspend 更正式、书面，还指「暂停、停职」。" }
    ],
    quiz: [
      { q: "The school <code>______</code> two students for fighting on campus.",
        opts: ["suspended", "stopped", "hung", "delayed"], a: 0, kind: "辨析",
        why: "停学处分用 suspend，选 A。stop 是一般「停止」；hung 是「挂」；delayed 是「延误」。" },
      { q: "The ferry service was <code>______</code> because of the storm.",
        opts: ["stopped to", "hang", "suspended", "suspense"], a: 2, kind: "语法",
        why: "轮渡因风暴「暂停」用 be suspended，选 C。stopped to 后面要接动词；hang 形式不对；suspense 是名词「悬念」。" }
    ]
  },
  "suspicion": {
    core: "<strong>心里冒出的一丝不信任</strong>——「怀疑、嫌疑；一点儿、些许」。",
    use: [
      "<b>have suspicions about</b> 对…有怀疑；<b>under suspicion</b> 受怀疑；<b>arouse suspicion</b> 引起怀疑；<b>above suspicion</b> 无可置疑；<b>with suspicion</b> 怀疑地。",
      "可数用法：<b>a suspicion of</b>「一点、少许」（a suspicion of a smile 一丝笑意）。",
      "派生：<b>suspicious</b> adj. 怀疑的、可疑的；<b>suspect</b> v./n.。"
    ],
    colloc: [
      ["under suspicion", "受怀疑"],
      ["arouse suspicion", "引起怀疑"],
      ["above suspicion", "无可置疑"],
      ["with suspicion", "怀疑地"]
    ],
    collocNote: "suspicion 后接 of/about：have suspicions about the plan；「受怀疑」under suspicion（不加 a）；「一丝笑意」a suspicion of a smile。",
    confuse: [
      { w: "doubt", diff: "doubt 是「怀疑（认为不真、不相信）」（I doubt his story.）；suspicion 是「怀疑（觉得有问题、有罪）」，两者指向相反。" },
      { w: "suspect", diff: "suspect 是动词「怀疑」或名词「嫌疑人」；suspicion 是名词「怀疑、嫌疑」。" }
    ],
    quiz: [
      { q: "The official is <code>______</code> suspicion of taking bribes.",
        opts: ["in", "under", "on", "below"], a: 1, kind: "搭配",
        why: "under suspicion「受怀疑」是固定说法，选 B。" },
      { q: "He looked at the stranger <code>______</code> suspicion.",
        opts: ["on", "at", "for", "with"], a: 3, kind: "搭配",
        why: "with suspicion「怀疑地」用介词 with，选 D。" }
    ]
  },
  "suspicious": {
    core: "<strong>满肚子狐疑的 / 令人起疑的</strong>——「多疑的、怀疑的；可疑的」。",
    use: [
      "人「多疑、起疑」：<b>be suspicious of/about sb/sth</b>（The police are suspicious of his story.）；<b>a suspicious look</b> 狐疑的神色。",
      "物「可疑」：<b>a suspicious package/behaviour</b> 可疑包裹/行为；<b>It is suspicious that…</b>。",
      "副词 <b>suspiciously</b>；对比 suspicious（起疑/可疑）vs doubtful（不确定）。"
    ],
    colloc: [
      ["be suspicious of", "怀疑…"],
      ["a suspicious package", "可疑包裹"],
      ["a suspicious look", "狐疑的神色"],
      ["suspicious behaviour", "可疑行为"]
    ],
    collocNote: "人「对…起疑」用 be suspicious of；物「可疑」直接修饰名词（a suspicious man/package/behaviour）。",
    confuse: [
      { w: "doubtful", diff: "doubtful 是「不确定的、值得怀疑的」（It is doubtful whether…）；suspicious 是「起疑的、显得可疑的」。" },
      { w: "suspicion", diff: "suspicion 是名词「怀疑」；suspicious 是形容词「多疑的、可疑的」。" }
    ],
    quiz: [
      { q: "The guards became <code>______</code> of the man's nervous behaviour.",
        opts: ["suspicion", "suspiciously", "suspicious", "suspect"], a: 2, kind: "语法",
        why: "become suspicious of「对…起疑」用形容词，选 C。suspicion 是名词；suspiciously 是副词；suspect 是动词/名词。" },
      { q: "A <code>______</code> package was found near the station entrance.",
        opts: ["suspicious", "suspicion", "suspiciously", "suspecting"], a: 0, kind: "语法",
        why: "修饰名词 package 用形容词 suspicious「可疑的」，选 A。" }
    ]
  },
  "sustain": {
    core: "<strong>从下面一直托住</strong>——「支撑、承受」；引申「维持、保持、遭受（伤害/损失）」。",
    use: [
      "支撑/承受：<b>sustain the roof</b> 撑住屋顶；<b>sustain injuries/losses</b> 遭受伤害/损失（正式）。",
      "维持：<b>sustain growth/interest/life</b>；<b>sustain economic development</b>；<b>sustainable</b> adj. 可持续的（sustainable development）。",
      "派生：<b>sustained</b> adj. 持续的（sustained effort）；<b>sustainability</b> n. 可持续性。"
    ],
    colloc: [
      ["sustain economic growth", "维持经济增长"],
      ["sustain injuries", "遭受伤害"],
      ["sustained effort", "持续的努力"],
      ["sustainable development", "可持续发展"]
    ],
    collocNote: "sustain 表「遭受（伤、损失）」是正式用法（sustain serious injuries）；表「维持」直接接 growth/life；形容词 sustainable 是「可持续的」。",
    confuse: [
      { w: "maintain", diff: "maintain 是「维持、保养、坚持认为」（maintain the machine）；sustain 更强调「在外力、消耗下长期撑住」（sustain life/growth）。" },
      { w: "support", diff: "support 是「支撑、支持」的通用词（support a family）；sustain 多指承受重量、损失或使持续。" }
    ],
    quiz: [
      { q: "The driver sustained serious <code>______</code> in the crash.",
        opts: ["damage", "wounds", "losses", "injuries"], a: 3, kind: "搭配",
        why: "sustain injuries「遭受伤害」是固定搭配，选 D。wound 多指刀伤、枪伤；damage 多修饰物；losses 是损失。" },
      { q: "The country is trying to <code>______</code> rapid economic growth.",
        opts: ["support", "sustain", "suffer", "remain"], a: 1, kind: "搭配",
        why: "sustain growth「维持增长」，选 B。support 是支撑、支持；suffer 是遭受；remain 是保持（系动词，后接形容词）。" }
    ]
  },
  "swallow": {
    core: "<strong>把东西吞下去</strong>——「吞、咽」；引申「忍受、轻信」「抑制（情绪）」；名词「燕子」。",
    use: [
      "吞咽：<b>swallow the medicine/food</b>；<b>swallow hard</b> 咽了口唾沫（紧张）。",
      "引申：<b>swallow one's pride</b> 放下架子、忍辱；<b>swallow one's words</b> 收回前言；<b>swallow a story</b> 轻信说法。",
      "名词：<b>a barn swallow</b> 家燕；<b>one swallow does not make a summer</b> 一燕不成夏。"
    ],
    colloc: [
      ["swallow one's pride", "放下自尊"],
      ["swallow the medicine", "把药吞下"],
      ["swallow a story", "轻信说法"],
      ["a barn swallow", "家燕"]
    ],
    collocNote: "swallow 表「轻信」常用于否定或疑问：I don't swallow that story.；表「咽下」是及物动词，直接接宾语（swallow the pill）。",
    confuse: [
      { w: "eat", diff: "eat 是「吃」的泛词（慢慢咀嚼）；swallow 是「吞下、咽下」，指不嚼就咽或吞咽这个动作。" },
      { w: "spit", diff: "spit 是「吐、吐出」（spit out）；swallow 是「吞下」，方向相反。" }
    ],
    quiz: [
      { q: "He was so nervous that he could hardly <code>______</code> his food.",
        opts: ["swallow", "swallowed", "swallowing", "swam"], a: 0, kind: "语法",
        why: "could hardly 后接动词原形，swallow 及物直接接 food，选 A。swallowed 时态不对；swallowing 是非谓语；swam 是 swim 的过去式。" },
      { q: "She had to <code>______</code> her pride and ask for help.",
        opts: ["swallow up", "eat", "swallow", "swallowing"], a: 2, kind: "搭配",
        why: "swallow one's pride「放下自尊」是固定搭配，选 C。" }
    ]
  },
  "swamp": {
    core: "<strong>长满草的水洼地</strong>——「沼泽、湿地」；作动词「淹没、使应接不暇」。",
    use: [
      "名词：<b>a swamp</b> 沼泽；<b>swamp land</b> 沼泽地；<b>drain the swamp</b> 排干沼泽（也作政治口号）。",
      "动词：<b>be swamped with/by</b>「被…淹没、忙得不可开交」（We were swamped with orders.）；<b>swamp the boat</b> 淹没小船。",
      "辨析：swamp（长树、长草的沼泽）vs marsh（草泽、湿地）；<b>overwhelm</b> 使不堪承受。"
    ],
    colloc: [
      ["be swamped with", "被…淹没；忙于应付"],
      ["swamp land", "沼泽地"],
      ["drain the swamp", "排干沼泽"],
      ["swamp sb with questions", "向某人连珠炮似的发问"]
    ],
    collocNote: "swamp 作动词最常考被动 be swamped with work/orders「被…压得喘不过气」；swamp sb with questions 连珠炮似的问。",
    confuse: [
      { w: "marsh", diff: "marsh 是「草沼、湿地」，常是河岸软地或盐沼；swamp 是长有树木（如落羽杉）的沼泽，也可作动词「淹没」。" },
      { w: "overwhelm", diff: "overwhelm 是「压倒、使不堪承受」（感情、任务）；swamp 更形象，像被水淹了一样「应接不暇」。" }
    ],
    quiz: [
      { q: "For weeks the small office was <code>______</code> with complaints.",
        opts: ["swam", "swamped", "swamping", "swamp"], a: 1, kind: "语法",
        why: "be swamped with「被…淹没、忙于应付」用过去分词，选 B。swam 是 swim 的过去式；swamping 表主动；swamp 是原形。" },
      { q: "Tourists <code>______</code> the small town every summer.",
        opts: ["swamp with", "are swamped", "swamping", "swamp"], a: 3, kind: "语法",
        why: "swamp the town「涌向并挤满小镇」，主语 Tourists 是复数，用原形 swamp，选 D。" }
    ]
  },
  "swap": {
    core: "<strong>你拿我的、我拿你的</strong>——「交换、互换、调换」。",
    use: [
      "动词（双写 p）：<b>swap A for B</b>「用 A 换 B」；<b>swap places/seats with sb</b> 与某人换位子；<b>swap stories/ideas</b> 交流故事/想法。",
      "名词：<b>a swap</b>（a book/clothes swap）；<b>swap meet</b> 交换集市。",
      "辨析：swap（互换，口语）vs exchange（交换，较正式）vs trade（买卖、交易）。"
    ],
    colloc: [
      ["swap A for B", "用 A 换 B"],
      ["swap places with", "与…换位置"],
      ["swap ideas", "交换想法"],
      ["book swap", "图书交换"]
    ],
    collocNote: "swap A for B 方向：for 后面是换来的东西（swap my bike for a laptop）；swap sth with sb 是与某人交换。英式也拼 swop。",
    confuse: [
      { w: "exchange", diff: "exchange 是「交换、兑换」的正式词（exchange ideas / currency）；swap 更口语、随意，常指临时互换。" },
      { w: "trade", diff: "trade 是「买卖、交易」（trade with other countries）；swap 不涉及钱，只是互相换。" }
    ],
    quiz: [
      { q: "I <code>______</code> my old bike for a laptop last week.",
        opts: ["swapped with", "swapped to", "swapped", "swapping"], a: 2, kind: "搭配",
        why: "swap A for B「用 A 换 B」用过去式 swapped，选 C。with 后接人；to 不对；swapping 是非谓语。" },
      { q: "Let's <code>______</code> places—I want to sit by the window.",
        opts: ["swap", "swapping", "swapped", "swaps"], a: 0, kind: "语法",
        why: "Let's 后接动词原形 swap；swap places「换位置」，选 A。" }
    ]
  },
  "swear": {
    core: "<strong>郑重说出口</strong>——「发誓、宣誓」；也指「咒骂、说脏话」。",
    use: [
      "发誓/宣誓：<b>swear to do</b>；<b>swear that…</b>；<b>swear an oath</b> 宣誓；<b>be sworn in</b> 宣誓就职（The new president was sworn in.）。",
      "咒骂：<b>swear at sb</b> 骂某人；<b>swear like a trooper</b> 满口脏话；<b>I swear!</b> 我发誓（口语表强调）。",
      "不规则 swear–swore–sworn；派生 <b>swearing</b> n. 脏话。"
    ],
    colloc: [
      ["swear to do", "发誓要做"],
      ["swear an oath", "宣誓"],
      ["be sworn in", "宣誓就职"],
      ["swear at sb", "咒骂某人"]
    ],
    collocNote: "swear 两义：宣誓（swear to do / swear that / swear in）与咒骂（swear at sb）；过去式 swore、过去分词 sworn，be sworn in 用过去分词。",
    confuse: [
      { w: "promise", diff: "promise 是「答应、承诺」的日常词；swear 是「发誓」，语气更重，常用于法庭、就职等正式宣誓。" },
      { w: "curse", diff: "curse 是「诅咒、咒骂」（curse sb/at sb），可指咒人来祸；swear 的咒骂义多指说粗话、骂人。" }
    ],
    quiz: [
      { q: "The new prime minister will be <code>______</code> in at the ceremony tomorrow.",
        opts: ["swore", "swearing", "swear", "sworn"], a: 3, kind: "搭配",
        why: "be sworn in「宣誓就职」用过去分词 sworn，选 D。" },
      { q: "I <code>______</code> I didn't take your phone—I've never seen it.",
        opts: ["promise to", "swear", "swore to", "swearing"], a: 1, kind: "语法",
        why: "口语 I swear (that)…「我发誓」表强调，用一般现在时 swear，选 B。promise to 后接动词；swore to 后面缺成分；swearing 是非谓语。" }
    ]
  },
  "sweat": {
    core: "<strong>热出来的汗</strong>——「汗、汗水」；也指「出汗、焦虑、苦干」。",
    use: [
      "名词：<b>in a sweat</b> 满身大汗；sweat 多不可数（sweat on his forehead）；<b>a cold sweat</b> 一身冷汗。",
      "动词：<b>sweat</b> 出汗；<b>sweat over sth</b> 为…苦干/焦心；<b>sweat it out</b> 硬着头皮等；<b>no sweat</b> 没问题（口语）。",
      "口语：<b>don't sweat it</b> 别担心；<b>sweat and tears</b> 汗水与泪水。"
    ],
    colloc: [
      ["in a sweat", "满身大汗"],
      ["a cold sweat", "一身冷汗"],
      ["sweat over", "为…苦干；为…发愁"],
      ["no sweat", "没问题；小菜一碟"]
    ],
    collocNote: "sweat 作名词多不可数：drops of sweat；作动词 sweat over sth「为…操心、埋头苦干」。",
    confuse: [
      { w: "sweater", diff: "sweater 是「毛衣、针织衫」；sweat 是「汗」——别把 sweater 当「出汗的人」。" },
      { w: "sweet", diff: "sweet 是「甜的、可爱的」；sweat 是「汗、出汗」——拼写只差一个字母。" }
    ],
    quiz: [
      { q: "He wiped the <code>______</code> from his forehead after the race.",
        opts: ["sweat", "sweater", "sweet", "swim"], a: 0, kind: "辨析",
        why: "额头的「汗」用 sweat，选 A。sweater 是毛衣；sweet 是甜的；swim 是游泳。" },
      { q: "Don't <code>______</code> over the test—you've prepared well.",
        opts: ["sweep", "sweet", "sweat", "swear"], a: 2, kind: "搭配",
        why: "sweat over「为…焦虑、苦干」用 sweat，选 C。sweep 是扫；sweet 是甜的；swear 是发誓、咒骂。" }
    ]
  },
  "sweep": {
    core: "<strong>用扫帚一带而过</strong>——「扫、打扫」；引申「席卷、掠过、横扫」。",
    use: [
      "打扫：<b>sweep the floor/street</b>；<b>sweep up</b> 扫干净；<b>sweep away</b> 扫走。",
      "引申：<b>be swept away by</b> 被（洪水、情感）卷走/迷住；<b>sweep the country</b>（风暴、潮流）席卷全国；<b>a clean sweep</b> 全胜、大清洗。",
      "不规则 sweep–swept–swept；名词 <b>sweeper</b> 清扫工、扫路机；<b>chimney sweep</b> 烟囱清理工。"
    ],
    colloc: [
      ["sweep the floor", "扫地"],
      ["sweep up", "扫干净"],
      ["be swept away", "被卷走；被迷住"],
      ["a clean sweep", "全胜；彻底清扫"]
    ],
    collocNote: "sweep 不规则：sweep–swept–swept（不是 sweeped）；be swept away by「被…卷走、冲昏」用过去分词 swept。",
    confuse: [
      { w: "wipe", diff: "wipe 是「用布擦、抹」（wipe the table）；sweep 是「用扫帚扫」，处理地上的散物。" },
      { w: "clean", diff: "clean 是「清洁」的统称；sweep 特指用扫帚清扫地面，也可比喻「席卷」。" }
    ],
    quiz: [
      { q: "She <code>______</code> the broken glass into a corner.",
        opts: ["sweeped", "swept", "sweeping", "sweeps"], a: 1, kind: "语法",
        why: "sweep 的过去式是 swept，选 B。sweeped 不是词；sweeping 是非谓语；sweeps 是现在时单三。" },
      { q: "The wave <code>______</code> the small boat away.",
        opts: ["sweep", "sweeping", "was swept", "swept"], a: 3, kind: "语法",
        why: "主动语态「海浪把小船冲走」用过去式 swept，选 D。was swept 表被动不合；sweeping 非谓语；sweep 时态不对。" }
    ]
  },
  "sweet": {
    core: "<strong>舌尖上的甜</strong>——「甜的」；引申「可爱的、贴心的、令人愉快的」；名词「糖果、甜点」。",
    use: [
      "形容词：<b>sweet food/tea</b>；<b>a sweet smile</b> 甜美的笑容；<b>have a sweet tooth</b> 爱吃甜食；<b>sweet dreams</b> 好梦。",
      "名词（英式）：<b>sweets</b> 糖果（美式 candy）；<b>a sweet</b> 一份甜点；<b>sweet and sour</b> 糖醋。",
      "同音词 <b>suite</b> /swiːt/（套房）——拼写不同、读音相同。"
    ],
    colloc: [
      ["have a sweet tooth", "爱吃甜食"],
      ["sweet dreams", "好梦"],
      ["sweets and chocolates", "糖果和巧克力"],
      ["sweet and sour", "糖醋的"]
    ],
    collocNote: "sweet tooth 是「爱吃甜食的癖好」：have a sweet tooth；英式 sweets 作「糖果」用复数。",
    confuse: [
      { w: "suite", diff: "suite 与 sweet 同音（/swiːt/）：suite 是「套房、组曲」；sweet 是「甜的、糖果」。" },
      { w: "sour", diff: "sour 是「酸的」（变酸、发酸）；sweet 是「甜的」——味觉反义，sweet and sour 即酸甜、糖醋。" }
    ],
    quiz: [
      { q: "My little brother has a <code>______</code> tooth—he eats candy every day.",
        opts: ["sweet's", "sour", "sweet", "suite"], a: 2, kind: "搭配",
        why: "have a sweet tooth「爱吃甜食」是固定搭配，选 C。sour 是酸的；suite 是同音的「套房」。" },
      { q: "Good night—<code>______</code> dreams!",
        opts: ["sweet", "suite", "sweat", "sweep"], a: 0, kind: "搭配",
        why: "sweet dreams「好梦」是晚安祝语，选 A。suite 是同音的套房；sweat 是汗；sweep 是扫。" }
    ]
  },
  "swell": {
    core: "<strong>鼓起来、胀起来</strong>——「肿胀、膨胀、增大」；名词「涌浪、隆起」。",
    use: [
      "动词不规则 swell–swelled–swollen：<b>be swollen</b>（His ankle was badly swollen.）；<b>swell to</b> 增加到（The crowd swelled to 10,000.）；<b>swell up</b> 肿起来。",
      "名词：<b>the swell of the sea</b> 海上的涌浪；<b>a swell of pride</b> 一阵自豪。",
      "注意：swollen 是过去分词转化的形容词「肿胀的」；swell 作形容词「极好的」是旧式口语（That's swell!）。"
    ],
    colloc: [
      ["swollen ankle", "肿胀的脚踝"],
      ["swell to", "增加到"],
      ["swell up", "肿起来"],
      ["the swell of the sea", "海上涌浪"]
    ],
    collocNote: "swell 的过去分词有 swelled / swollen 两式，作形容词「肿的」用 swollen（a swollen knee）；be swollen with pride 骄傲得不得了。",
    confuse: [
      { w: "expand", diff: "expand 是「扩大、膨胀」（体积、业务扩张）；swell 更具体，多指「肿起来、鼓起、增加」，也指海浪涌动。" },
      { w: "increase", diff: "increase 是「增加」的通用词；swell 指逐渐变大、鼓起（the crowd swelled），带形象感。" }
    ],
    quiz: [
      { q: "Her ankle was badly <code>______</code> after she twisted it.",
        opts: ["swell", "swelling", "swelled", "swollen"], a: 3, kind: "语法",
        why: "be + 形容词 swollen「肿胀的」，选 D。swell 是动词原形；swelling 是名词或分词；swelled 是过去式。" },
      { q: "By noon the crowd had swollen <code>______</code> more than 20,000.",
        opts: ["in", "to", "at", "for"], a: 1, kind: "搭配",
        why: "swell to + 数字「增加到」，选 B。" }
    ]
  },
  "swift": {
    core: "<strong>快得像一阵风</strong>——「迅速的、敏捷的、及时的」；名词「雨燕」。",
    use: [
      "形容词：<b>a swift reply/action</b>；<b>be swift to do</b> 迅速做；<b>a swift runner</b>；<b>swift justice</b> 迅速审判。",
      "副词 <b>swiftly</b>：The government acted swiftly.；名词 <b>swiftness</b>。",
      "名词：雨燕（a swift builds mud nests）；辨析 swift（轻快敏捷）vs quick（快、时间短）vs rapid（速度快、常修饰变化、过程）。"
    ],
    colloc: [
      ["a swift reply", "迅速的答复"],
      ["swift action", "迅速的行动"],
      ["swift to react", "反应迅速"],
      ["a swift response", "快速响应"]
    ],
    collocNote: "swift 是形容词「迅速的」，副词 swiftly；辨析 swift（动作快而轻巧）vs quick（时间短）vs rapid（速度快、常修饰过程、变化）。",
    confuse: [
      { w: "fast", diff: "fast 是「快」的日常词（可作形容词/副词）；swift 更书面，强调动作「轻快、敏捷、及时」。" },
      { w: "rapid", diff: "rapid 多修饰变化、增长、过程（rapid growth）；swift 多修饰人的动作、反应、回应。" }
    ],
    quiz: [
      { q: "The board gave a <code>______</code> response to the proposal.",
        opts: ["swift", "swiftly", "swiftness", "swiftly to"], a: 0, kind: "语法",
        why: "修饰名词 response 用形容词 swift，选 A。swiftly 是副词；swiftness 是名词。" },
      { q: "The government acted <code>______</code> to control the outbreak.",
        opts: ["swift", "swiftness", "swiftly", "swiftest"], a: 2, kind: "语法",
        why: "修饰动词 acted 用副词 swiftly，选 C。" }
    ]
  },
  "swim": {
    core: "<strong>在水里划动身体</strong>——「游泳」；引申「浸在…里、晕眩」。",
    use: [
      "动词不规则 swim–swam–swum：<b>go swimming</b> 去游泳；<b>swim across the river</b>；<b>swim like a fish</b> 游得很好。",
      "引申：<b>My head is swimming.</b> 头晕、天旋地转；<b>swim in</b> 浸在（noodles swimming in soup）。",
      "派生：<b>swimmer</b> n. 游泳者；<b>swimming</b> n. 游泳（go swimming；swimming pool 泳池）。"
    ],
    colloc: [
      ["go swimming", "去游泳"],
      ["swim across", "游过"],
      ["swimming pool", "游泳池"],
      ["swim like a fish", "游得很好"]
    ],
    collocNote: "「去游泳」说 go swimming（不是 go to swim）；swim 的过去式 swam、过去分词 swum，别与 swing（swung）混。",
    confuse: [
      { w: "dive", diff: "dive 是「跳水、潜水、俯冲」；swim 是在水里游动。" },
      { w: "float", diff: "float 是「漂浮、漂着」（不一定游动）；swim 是主动划水前进。" }
    ],
    quiz: [
      { q: "We <code>______</code> across the lake last summer.",
        opts: ["swimmed", "swam", "swum", "swimming"], a: 1, kind: "语法",
        why: "swim 的过去式是 swam，选 B。swimmed 不是词；swum 是过去分词；swimming 是非谓语。" },
      { q: "My head was <code>______</code> after riding the roller coaster.",
        opts: ["swam", "swimming to", "swum", "swimming"], a: 3, kind: "语法",
        why: "进行时 was swimming「天旋地转」表持续状态，选 D。swam 是过去式；swum 是过去分词。" }
    ]
  },
  "swing": {
    core: "<strong>来回摆荡</strong>——「摇摆、摆动、挥动」；名词「秋千」。",
    use: [
      "动词不规则 swing–swung–swung：<b>swing the door open</b>；<b>swing one's arms/legs</b>；<b>swing from</b> 从…荡下来。",
      "名词：<b>play on the swing</b> 荡秋千；<b>a swing in the polls</b> 民意支持率的大幅摆动；<b>mood swings</b> 情绪波动。",
      "引申：<b>swing by</b> 顺路拜访；<b>swing into action</b> 迅速行动；<b>get into the swing of</b> 熟悉、进入状态。"
    ],
    colloc: [
      ["swing the door open", "把门一推而开"],
      ["play on the swing", "荡秋千"],
      ["mood swings", "情绪波动"],
      ["get into the swing of", "熟悉；进入状态"]
    ],
    collocNote: "swing 不规则：swing–swung–swung；「荡秋千」play on a swing；「情绪波动」mood swings 用复数。",
    confuse: [
      { w: "sway", diff: "sway 是「（随风）轻轻摇动、摇摆」（trees sway in the wind）；swing 是（悬吊着）来回摆荡或挥动。" },
      { w: "shake", diff: "shake 是「抖动、晃动」；swing 是有弧度地摆动、挥舞。" }
    ],
    quiz: [
      { q: "He <code>______</code> the door open and rushed into the room.",
        opts: ["swang", "swinged", "swung", "swinging"], a: 2, kind: "语法",
        why: "swing 的过去式是 swung，选 C。swang、swinged 都不是规范形式。" },
      { q: "Children were playing <code>______</code> the swings in the park.",
        opts: ["on", "in", "at", "for"], a: 0, kind: "搭配",
        why: "play on the swing「荡秋千」用介词 on，选 A。" }
    ]
  },
  "switch": {
    core: "<strong>拨动开关、切换</strong>——「开关、电闸」；动词「转换、调换、改变」。",
    use: [
      "名词：<b>a light switch</b> 电灯开关；<b>switch on/off</b> 打开/关掉（switch on the light）；<b>make a switch</b> 做出改变。",
      "动词：<b>switch to</b>「转换到、改用」（switch to a new supplier）；<b>switch over</b>；<b>switch A for B</b> 用 A 换 B；<b>switch sides/parties</b> 倒戈。",
      "口语：<b>switch off</b>「使厌烦、睡着」；辨义 switch（切换、转换）vs shift（移动、轮班）。"
    ],
    colloc: [
      ["switch on/off", "打开/关掉"],
      ["switch to", "转换到；改用"],
      ["a light switch", "电灯开关"],
      ["switch sides", "倒戈；改变立场"]
    ],
    collocNote: "switch on/off 是「开/关（电器）」：switch on the TV；switch to + 名词「切换到」；switch over to 强调「转过去、换过去」。",
    confuse: [
      { w: "change", diff: "change 是「改变」的泛词；switch 指「从一个状态、事物切换到另一个」，强调切换动作（switch to electric cars）。" },
      { w: "shift", diff: "shift 是「移动、转移、轮班」（shift the box / night shift）；switch 是「开关、切换」。" }
    ],
    quiz: [
      { q: "Please <code>______</code> the light switch when you leave the room.",
        opts: ["turn on", "switch off to", "close", "switch off"], a: 3, kind: "搭配",
        why: "switch off the light「关灯」用 switch off，选 D。turn on 是打开；close 用于门窗；switch off to 多了 to。" },
      { q: "The company plans to <code>______</code> to renewable energy next year.",
        opts: ["switch off", "switch", "switch on", "shift"], a: 1, kind: "搭配",
        why: "switch to「改用、转换到」，选 B。switch on/off 是开/关；shift 是移动、轮班。" }
    ]
  },
  "sword": {
    core: "<strong>带长刃的兵器</strong>——「剑、刀」；常用于比喻、习语。",
    use: [
      "名词：<b>draw one's sword</b> 拔剑；<b>put sb to the sword</b> 杀死；<b>a sword fight</b> 剑斗。",
      "习语：<b>a double-edged sword</b> 双刃剑（有利有弊）；<b>cross swords with</b> 与…交锋、争论；<b>the sword of Damocles</b> 迫在眉睫的危险。",
      "注意 w 不发音 /sɔːd/；辨析 sword（剑，长剑）vs knife（小刀、餐刀）vs dagger（匕首）。"
    ],
    colloc: [
      ["a double-edged sword", "双刃剑"],
      ["draw one's sword", "拔剑"],
      ["cross swords with", "与…交锋"],
      ["put sb to the sword", "杀死某人"]
    ],
    collocNote: "sword 的 w 不发音（/sɔːd/）；「双刃剑」a double-edged sword 常用来比喻利弊并存；「放下武器」lay down one's sword。",
    confuse: [
      { w: "knife", diff: "knife 是日常「小刀、餐刀」；sword 是长刃兵器「剑」，多用于战斗或仪式。" },
      { w: "dagger", diff: "dagger 是短刃的「匕首」；sword 是长剑，通常双刃、有护手。" }
    ],
    quiz: [
      { q: "Higher education is a <code>______</code>-edged sword: it brings both chances and pressure.",
        opts: ["double", "two", "both", "dual"], a: 0, kind: "搭配",
        why: "a double-edged sword「双刃剑」是固定说法，选 A。" },
      { q: "The soldiers were ordered to <code>______</code> their swords and surrender.",
        opts: ["draw out", "put on", "lay down", "take up"], a: 2, kind: "搭配",
        why: "lay down one's swords「放下武器投降」是固定搭配，选 C。draw out 拔出；put on 穿上；take up 拿起。" }
    ]
  },
  "symbol": {
    core: "<strong>用来代表某物的标记</strong>——「象征、符号、记号」。",
    use: [
      "<b>a symbol of</b>（a symbol of peace/wealth）；<b>the chemical symbol for oxygen</b>；<b>a status symbol</b> 身份的象征；<b>map symbols</b> 地图符号。",
      "派生：<b>symbolize</b> v. 象征；<b>symbolic</b> adj. 象征的、象征性的；<b>symbolism</b> n. 象征主义。",
      "辨析：symbol（象征、符号）vs sign（迹象、标志、招牌）vs signal（信号）。"
    ],
    colloc: [
      ["a symbol of", "…的象征"],
      ["status symbol", "身份的象征"],
      ["chemical symbol", "化学符号"],
      ["national symbol", "国家象征"]
    ],
    collocNote: "symbol 表「象征」用 of：a symbol of hope；表「代表…的符号」用 for：the symbol for oxygen。",
    confuse: [
      { w: "sign", diff: "sign 是「迹象、标志、招牌」（a sign of illness 生病的迹象）；symbol 是「象征、符号」，代表抽象概念或约定记号。" },
      { w: "signal", diff: "signal 是「信号」（traffic signals、phone signal），用于传递信息、指挥；symbol 是约定俗成的代表物。" }
    ],
    quiz: [
      { q: "In many cultures, the dove is a <code>______</code> of peace.",
        opts: ["signal", "symbol", "sign to", "mark"], a: 1, kind: "搭配",
        why: "a symbol of peace「和平的象征」，选 B。signal 是信号；sign 是迹象、招牌；mark 是记号。" },
      { q: "What is the chemical <code>______</code> for gold?",
        opts: ["sign", "signal", "mark", "symbol"], a: 3, kind: "辨析",
        why: "chemical symbol「化学符号」，选 D。sign 是迹象；signal 是信号；mark 是标记。" }
    ]
  },
  "symbolic": {
    core: "<strong>表达象征意义的</strong>——「象征（性）的、作为符号的」。",
    use: [
      "<b>be symbolic of</b> 是…的象征；<b>a symbolic gesture</b> 象征性的举动；<b>symbolic significance/value</b> 象征意义/价值。",
      "副词 <b>symbolically</b>；名词 <b>symbolism</b> 象征主义、象征手法。",
      "辨析：symbolic（象征性的，可能没有实际效果）vs symbol（名词「象征、符号」）。"
    ],
    colloc: [
      ["a symbolic gesture", "象征性的举动"],
      ["be symbolic of", "是…的象征"],
      ["symbolic significance", "象征意义"],
      ["symbolic value", "象征价值"]
    ],
    collocNote: "symbolic 后接 of 表「是…的象征」；「象征性的」也常指「只有形式、无实际作用」（a symbolic victory）。名词是 symbol / symbolism。",
    confuse: [
      { w: "symbol", diff: "symbol 是名词「象征、符号」；symbolic 是形容词「象征的、象征性的」。" },
      { w: "symbolism", diff: "symbolism 是名词「象征主义、象征手法」（literary symbolism）；symbolic 是形容词。" }
    ],
    quiz: [
      { q: "The handshake was largely <code>______</code>—the two sides still disagreed on key issues.",
        opts: ["symbol", "symbols", "symbolic", "symbolism"], a: 2, kind: "语法",
        why: "作表语「象征性的」用形容词 symbolic，选 C。symbol、symbolism 是名词。" },
      { q: "The red lanterns are <code>______</code> of good luck in Chinese culture.",
        opts: ["symbolic", "symbol", "symbolism", "symbolically"], a: 0, kind: "搭配",
        why: "be symbolic of「是…的象征」用形容词 symbolic，选 A。" }
    ]
  },
  "sympathy": {
    core: "<strong>感同身受、一起难受</strong>——「同情、同情心；慰问；赞同」。",
    use: [
      "<b>have/feel sympathy for sb</b> 同情某人；<b>a letter of sympathy</b> 慰问信；<b>in sympathy with</b> 支持、声援；<b>out of sympathy for</b> 出于对…的同情。",
      "<b>express sympathy to sb</b> 向某人表示慰问；<b>with sympathy</b> 同情地。",
      "派生：<b>sympathetic</b> adj.；<b>sympathize</b> v.；辨析 sympathy（同情、慰问）vs pity（怜悯，带居高临下感）。"
    ],
    colloc: [
      ["have sympathy for", "同情…"],
      ["a letter of sympathy", "慰问信"],
      ["in sympathy with", "支持；声援"],
      ["out of sympathy", "出于同情"]
    ],
    collocNote: "sympathy 作「同情」多不可数；in sympathy with「声援、支持」与 out of sympathy「出于同情」介词不同。",
    confuse: [
      { w: "pity", diff: "pity 是「怜悯、可惜」（What a pity!），常带居高临下的意味；sympathy 是「同情」，平等地感同身受。" },
      { w: "empathy", diff: "empathy 是「共情、同理心」，能设身处地体会对方感受；sympathy 是「同情」，为对方难过。" }
    ],
    quiz: [
      { q: "We all felt deep <code>______</code> for the families of the victims.",
        opts: ["pity for to", "empathy with", "sympathize", "sympathy"], a: 3, kind: "搭配",
        why: "feel deep sympathy for「对…深感同情」，选 D。sympathize 是动词；A 结构错。" },
      { q: "The staff went on strike <code>______</code> sympathy with the nurses.",
        opts: ["out of", "in", "with", "on"], a: 1, kind: "搭配",
        why: "in sympathy with「声援、支持」用 in，选 B。out of sympathy 是「出于同情」。" }
    ]
  },
  "sympathetic": {
    core: "<strong>能体会别人感受的</strong>——「有同情心的、体谅的、赞同的、招人喜欢的」。",
    use: [
      "<b>be sympathetic to/towards sb</b> 对某人同情、体谅；<b>be sympathetic to sth</b> 赞同某主张；<b>a sympathetic listener/doctor</b> 善于倾听的人/有耐心的医生。",
      "副词 <b>sympathetically</b>；反义 <b>unsympathetic</b>。",
      "辨析：sympathetic（同情、体谅）vs nice（好、友善）vs compassionate（富于同情心的，正式）。"
    ],
    colloc: [
      ["be sympathetic to", "同情；赞同"],
      ["a sympathetic listener", "乐于倾听的人"],
      ["a sympathetic ear", "愿意听人倾诉的人"],
      ["sympathetic treatment", "仁慈的对待"]
    ],
    collocNote: "be sympathetic to/towards sb「对某人同情」；be sympathetic to a cause「赞同某项事业」——to 两种意思都有。",
    confuse: [
      { w: "sympathy", diff: "sympathy 是名词「同情」；sympathetic 是形容词「有同情心的、体谅的」。" },
      { w: "sympathize", diff: "sympathize 是动词「同情」（sympathize with sb）；sympathetic 是形容词。" }
    ],
    quiz: [
      { q: "The manager was <code>______</code> to her request for a few days off.",
        opts: ["sympathetic", "sympathy", "sympathize", "symptom"], a: 0, kind: "搭配",
        why: "be sympathetic to「体谅、支持」用形容词，选 A。sympathy 是名词；sympathize 是动词；symptom 是症状。" },
      { q: "She listened to my problems with a <code>______</code> ear.",
        opts: ["sympathy", "sympathize", "sympathetic", "sympathetically"], a: 2, kind: "搭配",
        why: "a sympathetic ear「愿意倾听的心」用形容词，选 C。" }
    ]
  },
  "sympathize": {
    core: "<strong>与人同感</strong>——「同情、体谅；赞同、支持」。",
    use: [
      "<b>sympathize with sb</b> 同情某人（I sympathize with you.）；<b>sympathize with sb's situation</b> 体谅某人的处境。",
      "<b>sympathize with a cause/view</b> 赞同某事业/观点；<b>sympathize with sb in their grief</b> 向其致哀。",
      "英式也拼 sympathise；派生 <b>sympathy</b> n.、<b>sympathetic</b> adj.。"
    ],
    colloc: [
      ["sympathize with sb", "同情某人"],
      ["sympathize with a cause", "赞同某事业"],
      ["sympathize with sb's loss", "对某人的损失表示慰问"],
      ["deeply sympathize", "深表同情"]
    ],
    collocNote: "sympathize 是不及物动词，必须接 with：sympathize with sb，不说 sympathize sb。",
    confuse: [
      { w: "console", diff: "console 是「安慰、抚慰」（console the grieving family），及物；sympathize 是「同情」，不及物 + with。" },
      { w: "support", diff: "support 是「支持、支援」；sympathize with 更偏情感上的「同情、赞同」。" }
    ],
    quiz: [
      { q: "I really <code>______</code> with what you've been through.",
        opts: ["sympathize to", "sympathize", "sympathy", "sympathetic"], a: 1, kind: "搭配",
        why: "sympathize with「同情、体谅」用动词 sympathize，选 B。sympathy、sympathetic 不是动词。" },
      { q: "Although I disagree with him, I <code>______</code> with his concern about costs.",
        opts: ["sympathy", "sympathetic", "supportive", "sympathize"], a: 3, kind: "语法",
        why: "句子缺谓语，用动词 sympathize，选 D。sympathy 是名词；sympathetic、supportive 是形容词。" }
    ]
  },
  "symptom": {
    core: "<strong>病的苗头</strong>——「症状；征兆、迹象」。",
    use: [
      "医学：<b>common symptoms of flu</b>（fever, cough…）；<b>show/develop symptoms</b> 出现症状；<b>symptom-free</b> 无症状。",
      "引申：<b>a symptom of a deeper problem</b> 更深层问题的征兆。",
      "辨析：symptom（症状、征兆）vs sign（迹象、体征）vs disease（疾病）。"
    ],
    colloc: [
      ["common symptoms", "常见症状"],
      ["show symptoms of", "出现…的症状"],
      ["a symptom of", "…的征兆"],
      ["symptom-free", "无症状的"]
    ],
    collocNote: "symptom 可数：show symptoms of flu；发烧、咳嗽是 symptoms；病本身是 disease/illness，不是 symptom。",
    confuse: [
      { w: "sign", diff: "sign 是「迹象、标志、招牌」，范围更广（a sign of recovery）；symptom 偏医学的「症状」，也可指「（不良）征兆」。" },
      { w: "signal", diff: "signal 是「信号」（wait for the signal）；symptom 是「症状、征兆」，多指疾病或问题的外在表现。" }
    ],
    quiz: [
      { q: "A high fever is a common <code>______</code> of flu.",
        opts: ["sign for", "signal", "symptom", "symptom's"], a: 2, kind: "搭配",
        why: "a common symptom of flu「流感的常见症状」，选 C。signal 是信号；sign for 结构不对；所有格错误。" },
      { q: "The doctor asked whether she had any <code>______</code> such as fever or cough.",
        opts: ["symptoms", "symptom", "signals", "marks"], a: 0, kind: "语法",
        why: "any 后接可数名词复数 symptoms「症状」，选 A。symptom 单数不对；signals 是信号；marks 是记号。" }
    ]
  },
  "system": {
    core: "<strong>组合起来运转的整体</strong>——「系统、体系、制度、方法」。",
    use: [
      "名词：<b>the solar system</b> 太阳系；<b>the education/legal system</b>；<b>computer/operating system</b>；<b>a system of…</b>。",
      "搭配：<b>under the system</b> 在这一制度下；<b>get sth out of one's system</b> 发泄出来；<b>all systems go</b> 一切就绪。",
      "派生：<b>systematic</b> adj. 系统的、有条理的；<b>systematically</b> adv.。"
    ],
    colloc: [
      ["the solar system", "太阳系"],
      ["the education system", "教育体制"],
      ["operating system", "操作系统"],
      ["all systems go", "一切就绪"]
    ],
    collocNote: "system 可数：a system of education / the education system；「制度、体制」也用 system；形容词 systematic「系统的」。",
    confuse: [
      { w: "method", diff: "method 是「方法、办法」（a new method of teaching）；system 是「系统、体系」，更强调成体系的整体。" },
      { w: "structure", diff: "structure 是「结构、构造」（the structure of an essay）；system 是「系统、制度」，强调运转、功能上的整体。" }
    ],
    quiz: [
      { q: "The body is made up of several <code>______</code>, such as the digestive and nervous ones.",
        opts: ["organ", "methods", "patterns", "systems"], a: 3, kind: "辨析",
        why: "消化系统、神经系统用 systems，选 D。organ 单数不对；methods 是方法；patterns 是模式。" },
      { q: "The new <code>______</code> has made it easier for students to pay tuition online.",
        opts: ["system of pay", "system", "systems", "systematic"], a: 1, kind: "语法",
        why: "单数 system「系统、制度」作主语，选 B。system of pay 不地道；systems 复数；systematic 是形容词。" }
    ]
  },
  "systematic": {
    core: "<strong>按系统、一步步来做</strong>——「系统的、有条理的、有计划的」。",
    use: [
      "定语：<b>a systematic approach/study</b> 系统的方法/研究；<b>systematic errors</b>（统计）系统误差；<b>systematic training</b> 系统培训。",
      "副词 <b>systematically</b>：check the data systematically 系统地检查数据。",
      "辨析：systematic（有系统、有步骤）vs systemic（全身的、整个系统的，如 systemic risk）；名词 <b>system</b>。"
    ],
    colloc: [
      ["a systematic approach", "系统的方法"],
      ["systematic study", "系统的研究"],
      ["systematic training", "系统培训"],
      ["systematically examine", "系统地检查"]
    ],
    collocNote: "systematic（有步骤、成体系）≠ systemic（全身的、整个系统的，如 systemic disease/risk）；副词是 systematically。",
    confuse: [
      { w: "system", diff: "system 是名词「系统、制度」；systematic 是形容词「系统的、有条理的」。" },
      { w: "orderly", diff: "orderly 是「有秩序的、整齐的」（an orderly queue）；systematic 强调按系统方法、有步骤。" }
    ],
    quiz: [
      { q: "The researchers carried out a <code>______</code> review of all published studies.",
        opts: ["systematic", "system", "systemically", "systematic to"], a: 0, kind: "语法",
        why: "修饰名词 review 用形容词 systematic，选 A。system 是名词；systemically 是副词且含义不同；D 多了 to。" },
      { q: "We need to <code>______</code> address the problem rather than patch it up.",
        opts: ["system", "systematic", "systematically", "systematically to"], a: 2, kind: "语法",
        why: "修饰动词 address 用副词 systematically，选 C。" }
    ]
  },
  "table": {
    core: "<strong>平面木板立起来</strong>——「桌子、餐桌」；也指「表格、目录」；作动词「提出（议案）、搁置讨论」。",
    use: [
      "名词：<b>sit at the table</b>；<b>book a table</b> 订座；<b>lay/set the table</b> 摆餐具；<b>a table of contents</b> 目录；<b>a table of data</b> 数据表。",
      "动词：<b>table a proposal</b>（英）提出议案；（美）搁置讨论；<b>turn the tables on sb</b> 扭转局面。",
      "习语：<b>under the table</b> 私下、暗地里（贿赂）；<b>on the table</b> 摆到桌面上、提交讨论。"
    ],
    colloc: [
      ["book a table", "预订餐桌"],
      ["a table of contents", "目录"],
      ["lay the table", "摆餐具"],
      ["under the table", "私下；暗地里"]
    ],
    collocNote: "table 兼指「桌子」「表格」两义：a table of figures；book a table 是订座；动词 table a bill 英式「提出」、美式「搁置」。",
    confuse: [
      { w: "desk", diff: "desk 是「书桌、办公桌」，常带抽屉、用于读写办公；table 是平顶的「餐桌、会议桌」。" },
      { w: "chart", diff: "chart 是「图表、流程图」（bar chart）；table 是「表格」，按行列排数据。" }
    ],
    quiz: [
      { q: "I've booked a <code>______</code> for four at the restaurant.",
        opts: ["desk", "table", "chart", "counter"], a: 1, kind: "搭配",
        why: "book a table「订餐桌」用 table，选 B。desk 是办公桌；chart 是图表；counter 是柜台。" },
      { q: "Please check the data in <code>______</code> 2 of the report.",
        opts: ["desk", "desk of", "table's", "Table"], a: 3, kind: "搭配",
        why: "「表 2」用 Table 2（专名首字母大写，名词作定语），选 D。其余搭配均不成立。" }
    ]
  },
  "tackle": {
    core: "<strong>动手处理、上手抓住</strong>——「处理、解决、应付」；体育「抢球、抱截」；名词「渔具、体育器材」。",
    use: [
      "及物：<b>tackle a problem/task/challenge</b> 处理问题/任务/挑战；<b>tackle sb about sth</b> 就某事找某人交涉。",
      "体育：<b>a tackle</b>（足球抢球、橄榄球抱截）；<b>make a tackle</b>。",
      "名词：<b>fishing tackle</b> 钓具；tackle 可作不可数「体育器械」。"
    ],
    colloc: [
      ["tackle a problem", "处理问题"],
      ["tackle a challenge", "应对挑战"],
      ["make a tackle", "（球赛中）抢球、拦截"],
      ["fishing tackle", "钓具"]
    ],
    collocNote: "tackle 作「处理」是及物动词，直接接 problem/challenge；tackle sb about/on sth 是「找某人交涉」。",
    confuse: [
      { w: "deal", diff: "deal 与 tackle 近义，但 deal 是不及物 + with（deal with a problem）；tackle 是及物，直接接宾语。" },
      { w: "solve", diff: "solve 是「解决、解答」，强调找到答案（solve a puzzle）；tackle 是「着手处理、对付」，不一定已解决。" }
    ],
    quiz: [
      { q: "The government must <code>______</code> the problem of youth unemployment.",
        opts: ["tackle with", "deal", "tackle", "solve for"], a: 2, kind: "搭配",
        why: "tackle 及物，直接接 problem，选 C。deal 需加 with；tackle with 结构错；solve for 是数学用法。" },
      { q: "A rugby player made a brilliant <code>______</code> to stop the attack.",
        opts: ["tackle", "tackled", "tackling", "tackler"], a: 0, kind: "搭配",
        why: "make a tackle「完成一次抱截」用名词 tackle，选 A。tackler 指人，不与 make a 搭配。" }
    ]
  },
  "tag": {
    core: "<strong>挂在东西上的小牌</strong>——「标签、标牌」；动词「加标签、尾随」；游戏「捉人」。",
    use: [
      "名词：<b>a price/name/luggage tag</b> 价签/姓名牌/行李牌；<b>a tag</b> 标签。",
      "动词（双写 g）：<b>tag sth</b> 给…贴标签；<b>tag along</b> 跟着去；<b>tag A as B</b> 把 A 标为 B（网络：打标签）。",
      "游戏：<b>play tag</b> 玩捉人游戏；<b>a name tag</b> 名牌。"
    ],
    colloc: [
      ["a price tag", "价签"],
      ["a name tag", "姓名牌"],
      ["tag along", "跟着去；尾随"],
      ["tag sth as", "把…标为"]
    ],
    collocNote: "tag 双写 g：tagged / tagging；tag along (with sb)「跟着别人去」；price tag 也可比喻「代价」。",
    confuse: [
      { w: "label", diff: "label 是「标签」，更正式、信息更全（a warning label）；tag 多指小挂牌、价签、名牌，也作动词「加标签、尾随」。" },
      { w: "brand", diff: "brand 是「品牌、商标」（a famous brand）；tag 是「标签」，多指挂上去的小牌。" }
    ],
    quiz: [
      { q: "The <code>______</code> on the dress says it costs 500 yuan.",
        opts: ["brand", "labelling", "logo", "tag"], a: 3, kind: "辨析",
        why: "衣服上的价签是 tag，选 D。brand 是品牌；labelling 是贴标过程；logo 是标志。" },
      { q: "My little sister always <code>______</code> along when I go shopping.",
        opts: ["tagging to", "tags", "tag", "tagged"], a: 1, kind: "语法",
        why: "tag along「跟着去」，主语单三用 tags，选 B。tagging to 结构不对；tag 原形；tagged 过去式。" }
    ]
  },
  "tail": {
    core: "<strong>身体最后面拖着的那截</strong>——「尾巴、尾部」；动词「跟踪」。",
    use: [
      "名词：<b>a dog's tail</b>；<b>the tail of a plane/comet</b> 机尾/彗尾；<b>at the tail of the queue</b> 在队尾。",
      "习语：<b>turn tail</b> 转身逃跑；<b>with one's tail between one's legs</b> 夹着尾巴（狼狈地）；<b>the tail end of</b> …的末尾。",
      "动词：<b>tail sb</b> 跟踪、尾随；<b>tail off</b> 逐渐减少。"
    ],
    colloc: [
      ["at the tail of", "在…的末尾"],
      ["turn tail", "转身逃跑"],
      ["tail off", "逐渐减弱"],
      ["tail sb", "跟踪某人"]
    ],
    collocNote: "tail 作名词「尾部」；「队尾」at the tail of the queue，也可说 at the back of the queue；tail off 表「逐渐变少、变小」。",
    confuse: [
      { w: "follow", diff: "follow 是「跟随」的中性词；tail 作动词特指「秘密跟踪、盯梢」（tail the suspect）。" },
      { w: "track", diff: "track 是「追踪（踪迹、进度）」（track a package）；tail 是「尾随、盯梢」人。" }
    ],
    quiz: [
      { q: "The dog wagged its <code>______</code> happily when it saw its owner.",
        opts: ["tail", "tag", "tale", "tall"], a: 0, kind: "辨析",
        why: "狗摇尾巴用 tail，选 A。tag 是标签；tale 是故事；tall 是高的。" },
      { q: "Sales <code>______</code> off sharply in the second half of the year.",
        opts: ["tails", "tailed with", "tailed", "tail"], a: 2, kind: "搭配",
        why: "tail off「逐渐减弱、下降」用过去式 tailed，选 C。" }
    ]
  },
  "tailor": {
    core: "<strong>剪裁缝合衣服的人</strong>——「裁缝」；动词「量身定制、使适合」。",
    use: [
      "名词：<b>a tailor</b> 裁缝（tailor's shop 裁缝店）；<b>tailor-made</b> adj. 量身定做的、特制的。",
      "动词：<b>tailor sth to/for sb/sth</b>「使…适合…」（tailor the course to students' needs）；<b>tailor-made suit</b>。",
      "辨析：tailor（裁缝；定制）vs dressmaker（女装裁缝）vs designer（设计师）。"
    ],
    colloc: [
      ["tailor A to B", "使 A 适合 B"],
      ["a tailor-made suit", "定做的西装"],
      ["tailor the course to", "为…调整课程"],
      ["tailor's shop", "裁缝店"]
    ],
    collocNote: "tailor 作动词「调整使合适」常用 tailor A to B：tailor the plan to local needs；作名词是可数名词 a tailor。",
    confuse: [
      { w: "designer", diff: "designer 是「设计师」，负责设计款式；tailor 是「裁缝」，按尺寸剪裁缝制。" },
      { w: "adapt", diff: "adapt 是「改编、使适应」（adapt a novel for film）；tailor 强调「为特定对象量身调整」，常接 to。" }
    ],
    quiz: [
      { q: "The course is <code>______</code> to the needs of working adults.",
        opts: ["tailoring", "tailored", "tailor", "tailor's"], a: 1, kind: "语法",
        why: "be tailored to「为…量身定制」用过去分词，选 B。" },
      { q: "He had a suit <code>______</code>-made for his wedding.",
        opts: ["custom", "hand", "customs", "tailor"], a: 3, kind: "搭配",
        why: "tailor-made「定做的」是合成形容词，选 D。" }
    ]
  },
  "take": {
    core: "<strong>伸手拿过来</strong>——「拿、取、带走；花费（时间）；乘坐；接受」。",
    use: [
      "基本义：<b>take sth with sb</b> 随身带；<b>take the book off the shelf</b>；<b>take sb's hand</b> 牵某人的手。",
      "时间/花费：<b>It takes sb + 时间 + to do</b>（It took me two hours to finish.）；<b>take place</b> 发生；<b>take care (of)</b> 照顾、小心；<b>take part in</b> 参加。",
      "不规则 take–took–taken；辨析 take（拿走、带走）vs bring（带来）vs fetch（去取来）。"
    ],
    colloc: [
      ["take care of", "照顾；处理"],
      ["take part in", "参加"],
      ["take place", "发生；举行"],
      ["it takes sb time to do", "某人花时间做"]
    ],
    collocNote: "「带东西去别处」用 take：take an umbrella with you；「带来这里」用 bring；「去取来」用 fetch。It takes sb time to do 是高频句型。",
    confuse: [
      { w: "bring", diff: "bring 是「带来（到说话人这里）」（Bring your notes to class.）；take 是「带去别处、拿走」。" },
      { w: "fetch", diff: "fetch 是「去某处把东西取来」（fetch a glass of water），一去一回；take 只强调带走。" }
    ],
    quiz: [
      { q: "It <code>______</code> me three hours to finish the report yesterday.",
        opts: ["takes", "take", "took", "taking"], a: 2, kind: "语法",
        why: "yesterday 表过去，It took me + 时间 + to do，选 C。takes 现在时；take 原形；taking 非谓语。" },
      { q: "It's raining outside—<code>______</code> an umbrella with you when you leave.",
        opts: ["take", "bring", "fetch", "carry out"], a: 0, kind: "辨析",
        why: "离开时随身带走用 take sth with you，选 A。bring 是带来（到这里）；fetch 是去取来；carry out 是执行。" }
    ]
  },
  "tale": {
    core: "<strong>口口相传的故事</strong>——「故事、传说、叙述」；也指「谎话、流言」。",
    use: [
      "名词：<b>tell a tale</b> 讲故事；<b>a fairy/folk tale</b> 童话/民间故事；<b>a tall tale</b> 荒诞故事；<b>tell tales</b> 说坏话、打小报告。",
      "习语：<b>a tale of two cities</b> 双城记；<b>dead men tell no tales</b> 死无对证。",
      "同音词 <b>tail</b> /teɪl/（尾巴）——拼写不同、读音相同。"
    ],
    colloc: [
      ["tell a tale", "讲故事"],
      ["a fairy tale", "童话"],
      ["a folk tale", "民间故事"],
      ["a tall tale", "荒诞不经的故事"]
    ],
    collocNote: "tale 与 tail 同音 /teɪl/：tale 是「故事」，tail 是「尾巴」；fairy tale 童话；tell tales 打小报告（贬义）。",
    confuse: [
      { w: "tail", diff: "tail 是「尾巴」，与 tale 同音；tale 是「故事、传说」——别写反。" },
      { w: "story", diff: "story 是「故事」的日常词（tell a story / a news story）；tale 更偏传说、民间故事，也可指「流言、谎话」。" }
    ],
    quiz: [
      { q: "My grandmother used to tell us a fairy <code>______</code> before bed.",
        opts: ["tail", "tall", "tale's", "tale"], a: 3, kind: "辨析",
        why: "fairy tale「童话」用 tale，选 D。tail 是尾巴；tall 是高的；tale's 是所有格。" },
      { q: "That's a <code>______</code> tale—nobody will believe you saw a dragon.",
        opts: ["tale of", "tall", "high", "taller"], a: 1, kind: "搭配",
        why: "a tall tale「荒诞不经的故事」是固定说法，选 B。" }
    ]
  },
  "talent": {
    core: "<strong>天生的本事</strong>——「天赋、才能」；也指「有才能的人（人才）」；不可数或可数。",
    use: [
      "<b>a talent for (doing) sth</b> 有…的天赋（a talent for music）；<b>have/show talent</b>；不可数表泛称才能（He has talent.）。",
      "可数「人才」：<b>young talent</b> 青年人才；<b>talent show</b> 才艺秀；<b>talent scout</b> 星探、球探。",
      "辨析：talent（天赋、天生的才能）vs ability（能力，可学可练）vs genius（天才，程度更高/指人）。"
    ],
    colloc: [
      ["a talent for", "…的天赋"],
      ["talent show", "才艺表演"],
      ["talent scout", "星探；球探"],
      ["young talent", "年轻人才"]
    ],
    collocNote: "「有…天赋」用 a talent for (doing) sth（不说 talent of）；talent 表「人才」可数：many young talents；talent show 才艺秀。",
    confuse: [
      { w: "ability", diff: "ability 是「能力」，可学可练（the ability to do sth）；talent 强调「天生的禀赋、才华」。" },
      { w: "genius", diff: "genius 是「天才」，程度更高，也指天才人物；talent 是「才能、有才能的人」，范围更日常。" }
    ],
    quiz: [
      { q: "She has a real <code>______</code> for music—she learned piano in a year.",
        opts: ["talent", "ability to", "ability of", "talents"], a: 0, kind: "搭配",
        why: "a talent for「…的天赋」固定搭配，选 A。ability to 后接动词原形；ability of 不表「有…的能力」；talents 复数不与 a 连用。" },
      { q: "Every year the school holds a <code>______</code> show where students sing and dance.",
        opts: ["talented", "talent's", "talent", "talenting"], a: 2, kind: "搭配",
        why: "talent show「才艺表演」用名词 talent 作定语，选 C。talented 是形容词「有才能的」；所有格和分词形式不对。" }
    ]
  },
  "talk": {
    core: "<strong>开口说话、相互交谈</strong>——「说话、谈话；演讲、讲座；商谈」。",
    use: [
      "不及物：<b>talk to/with sb</b>；<b>talk about/of sth</b>；<b>talk to sb about sth</b>。",
      "短语：<b>talk sb into/out of doing sth</b> 说服某人做/不做；<b>give a talk (on)</b> 作报告；<b>have a talk with</b> 与…谈谈。",
      "辨析：talk（交谈、说话）vs speak（说话能力、正式发言、讲语言）vs say（说的内容）vs tell（告诉某人）。"
    ],
    colloc: [
      ["talk to/with sb", "与某人交谈"],
      ["talk about", "谈论"],
      ["give a talk on", "作关于…的报告"],
      ["talk sb into doing", "说服某人做"]
    ],
    collocNote: "talk to 与 talk with 都可表「交谈」（talk to 更常指单向说，talk with 偏双方交流）；「讲某种语言」用 speak，不用 talk。",
    confuse: [
      { w: "speak", diff: "speak 侧重「说话能力、发言、讲语言」（speak English / speak at the meeting）；talk 侧重「互相交谈、聊天」。" },
      { w: "say", diff: "say 后接说话的内容（say hello）；talk 后不直接接说的内容，而接 about / to。" }
    ],
    quiz: [
      { q: "I need to <code>______</code> you about the plan for tomorrow.",
        opts: ["talk", "talk to", "talk with to", "talk about"], a: 1, kind: "搭配",
        why: "talk to sb about sth「与某人谈某事」用 talk to，选 B。A 缺 to；C 多了 to；D 缺 to 且 about 后接事。" },
      { q: "He <code>______</code> his parents into buying him a new laptop.",
        opts: ["talked with", "talked about", "talked to", "talked"], a: 3, kind: "搭配",
        why: "talk sb into doing sth「说服某人做某事」用 talked，选 D。with/about/to 后不接 into doing 这个结构。" }
    ]
  },
  "tall": {
    core: "<strong>从下到上很高</strong>——「高的（人、物）、身材高的」；口语「难以置信的」。",
    use: [
      "修饰人/细长物：<b>a tall man/tree/building</b>；<b>how tall…?</b>（问身高）；<b>six feet tall</b>。",
      "辨析：tall 用于人、树、楼等「具体立物」；high 用于山、墙、价位、抽象程度（high price/level）。",
      "习语：<b>a tall tale/story/order</b> 荒诞故事/过分的要求；<b>walk tall</b> 昂首挺胸。"
    ],
    colloc: [
      ["how tall", "多高（身高）"],
      ["six feet tall", "六英尺高"],
      ["a tall building", "高楼"],
      ["a tall tale", "荒诞故事"]
    ],
    collocNote: "tall 修饰人、树、楼等「有高度的立物」；high 修饰山、价格、标准、程度；「他很高」He is tall，不说 He is high。",
    confuse: [
      { w: "high", diff: "high 指「离地面高、高度/数值大」（a high mountain / high price）；tall 指人或细长立物「个子高、长得高」（a tall boy）。" },
      { w: "long", diff: "long 指长度、时间「长」；tall 指垂直的「高」。" }
    ],
    quiz: [
      { q: "My little brother is already 1.8 metres <code>______</code>.",
        opts: ["high", "long", "tall", "taller"], a: 2, kind: "辨析",
        why: "身高用 tall，选 C。high 不用于描述人的身高；long 是长度；taller 是比较级，此处无比较对象。" },
      { q: "He told us a <code>______</code> tale about meeting a dragon.",
        opts: ["tall", "high", "long", "tallest"], a: 0, kind: "搭配",
        why: "a tall tale「荒诞故事」是固定说法，选 A。" }
    ]
  },
  "tame": {
    core: "<strong>被驯得温顺的</strong>——「驯服的、温顺的、平淡的」；动词「驯养、控制」。",
    use: [
      "形容词：<b>a tame deer/animal</b>；<b>a tame film/joke</b> 平淡无奇的电影/笑话。",
      "动词：<b>tame wild animals</b> 驯服野兽；<b>tame the river/inflation</b> 治理河流、控制通胀。",
      "辨析：tame（驯服的）vs wild（野生的）——反义；tame（乏味的）vs exciting。"
    ],
    colloc: [
      ["a tame animal", "驯服的动物"],
      ["tame wild animals", "驯服野兽"],
      ["tame the river", "治理河流"],
      ["a tame joke", "平淡的笑话"]
    ],
    collocNote: "tame 作形容词「被驯服的」（a tame bird）；作动词「驯服、治理」（tame a horse/the river）；wild 是其反义（wild animals）。",
    confuse: [
      { w: "wild", diff: "wild 是「野生的、未驯服的」（wild animals），是 tame 的反义；tame 是温顺、已驯化。" },
      { w: "domestic", diff: "domestic 是「家养的、家庭的、国内的」（domestic animals/cats）；tame 强调「驯服、不怕人」。" }
    ],
    quiz: [
      { q: "The deer in Nara Park are so <code>______</code> that they will take food from visitors' hands.",
        opts: ["wild", "fierce", "shy", "tame"], a: 3, kind: "辨析",
        why: "从游客手里吃东西说明「温顺、驯服」，用 tame，选 D。wild 野生；fierce 凶猛；shy 害羞。" },
      { q: "The government is trying to <code>______</code> inflation with higher interest rates.",
        opts: ["tame with", "tame", "tamed", "taming"], a: 1, kind: "语法",
        why: "try to 后接动词原形 tame「控制、驾驭」，选 B。其余形式不对。" }
    ]
  },
  "tank": {
    core: "<strong>装液体的大容器 / 装甲战车</strong>——「坦克；水箱、油箱、鱼缸」。",
    use: [
      "容器：<b>a water/fish/fuel tank</b>；<b>fill the tank</b> 加满油；<b>a tank of petrol</b> 一箱油。",
      "军事：<b>a tank</b> 坦克；<b>tank commander</b> 坦克车长。",
      "口语/搭配：<b>prices tanked</b> 价格暴跌；<b>think tank</b> 智库（注意不是装水的 tank）。"
    ],
    colloc: [
      ["a fish tank", "鱼缸"],
      ["fill the tank", "加满油箱"],
      ["think tank", "智库"],
      ["water tank", "水箱"]
    ],
    collocNote: "tank 多义：鱼缸（fish tank）、油箱（fill the tank）、坦克；think tank「智库」是固定搭配，别直译「思想坦克」。",
    confuse: [
      { w: "tanker", diff: "tanker 是「油轮、罐车、加油机」（an oil tanker 油轮）；tank 是「罐、箱、坦克」。" },
      { w: "tub", diff: "tub 是「盆、浴缸、桶」（a tub of ice cream）；tank 是较大的「储罐、水箱」。" }
    ],
    quiz: [
      { q: "We need to <code>______</code> the tank before the long drive.",
        opts: ["fill", "fill with", "filling", "filled"], a: 0, kind: "语法",
        why: "fill the tank「加满油箱」，need to 后接动词原形 fill，选 A。fill with 后要接内容物；C、D 形式不对。" },
      { q: "The new economic research <code>______</code> published a report on housing.",
        opts: ["tank", "tanker", "think tank", "fish tank"], a: 2, kind: "搭配",
        why: "think tank「智库」是固定搭配，选 C。" }
    ]
  },
  "tap": {
    core: "<strong>轻轻敲一下 / 放水的龙头</strong>——「轻拍、轻敲；水龙头；开发、利用（资源）」。",
    use: [
      "动词（双写 p）：<b>tap sb on the shoulder</b> 拍某人肩膀；<b>tap the door</b> 轻敲门；<b>tap into</b> 开发、利用（潜力、市场）。",
      "名词：<b>a tap</b> 水龙头（英式；美式 faucet）；<b>tap water</b> 自来水；<b>on tap</b> 现成的、可随时取用的。",
      "辨析：tap（轻拍、轻敲）vs pat（轻拍，表安慰、赞许）vs knock（敲，声音更重）。"
    ],
    colloc: [
      ["tap sb on the shoulder", "轻拍某人肩膀"],
      ["tap into", "开发、利用"],
      ["turn on the tap", "打开水龙头"],
      ["tap water", "自来水"]
    ],
    collocNote: "「拍某人肩膀」tap sb on the shoulder（用 on）；「开发、利用（潜力、市场）」tap into sth；tap water 自来水（不可数）。",
    confuse: [
      { w: "pat", diff: "pat 是「轻轻拍打」表安慰、赞许（pat sb on the back）；tap 是「轻敲、轻点」（tap the door/window）。" },
      { w: "knock", diff: "knock 是「敲门、敲击」，声音更重、更有力；tap 是轻轻点敲。" }
    ],
    quiz: [
      { q: "She <code>______</code> me on the shoulder to remind me of the time.",
        opts: ["tapped to", "tapped", "tap", "tapping"], a: 1, kind: "搭配",
        why: "tap sb on the shoulder「轻拍某人肩膀」，叙事用过去式 tapped，选 B。tapped to 多了 to；C、D 形式不对。" },
      { q: "The company hopes to <code>______</code> the growing market for online education.",
        opts: ["tapping", "tap with", "tap on", "tap into"], a: 3, kind: "搭配",
        why: "tap into「开发、利用（市场、资源）」是固定搭配，选 D。" }
    ]
  },
  "tape": {
    core: "<strong>细长的带子</strong>——「胶带、胶纸、磁带、卷尺」。",
    use: [
      "名词：<b>a roll of tape</b> 一卷胶带；<b>stick it with tape</b> 用胶带粘；<b>a cassette/video tape</b> 磁带/录像带；<b>measuring tape</b> 卷尺。",
      "动词：<b>tape sth to/on sth</b> 用胶带把…贴到…上；<b>tape the show</b> 录下节目。",
      "辨析：tape（胶带、磁带）vs ribbon（缎带、丝带）vs strip（条）。"
    ],
    colloc: [
      ["a roll of tape", "一卷胶带"],
      ["stick ... with tape", "用胶带粘贴"],
      ["measuring tape", "卷尺"],
      ["tape player", "磁带录音机"]
    ],
    collocNote: "tape 不可数表「胶带」（a piece of tape），可数指「一盘磁带/一卷胶带」；「用胶带粘」tape sth to…。",
    confuse: [
      { w: "ribbon", diff: "ribbon 是「缎带、丝带」，多用于装饰、礼物；tape 是「胶带、磁带」，有粘性或录介质。" },
      { w: "rope", diff: "rope 是「粗绳」；tape 是窄而扁的「胶带、带子」。" }
    ],
    quiz: [
      { q: "Could you pass me a <code>______</code> of tape to wrap the present?",
        opts: ["roll to", "piece with", "roll", "band"], a: 2, kind: "搭配",
        why: "a roll of tape「一卷胶带」用 roll，选 C。band 是乐队/箍；piece with 结构不对。" },
      { q: "The detective listened to an old <code>______</code> recording of the interview.",
        opts: ["tape", "ribbon", "paper", "strip"], a: 0, kind: "搭配",
        why: "tape recording「磁带录音」用 tape，选 A。ribbon 丝带；paper 纸；strip 条。" }
    ]
  },
  "target": {
    core: "<strong>瞄准要打中的那个点</strong>——「靶子、目标、对象」；动词「瞄准、以…为目标」。",
    use: [
      "名词：<b>hit/miss the target</b>；<b>set a target</b> 设定目标；<b>meet/reach a target</b> 达成目标；<b>the target audience/group</b> 目标读者/群体。",
      "动词：<b>target sb/sth</b>；<b>be targeted at sb</b>「针对某人」（The campaign is targeted at teenagers.）。",
      "辨析：target（具体目标、靶子、指标）vs goal（较长期的目标、目的）vs aim（目的、意图）。"
    ],
    colloc: [
      ["set a target", "设定目标"],
      ["meet the target", "达成目标"],
      ["target audience", "目标受众"],
      ["be targeted at", "针对…"]
    ],
    collocNote: "target 可数，常用复数 targets：sales targets 销售指标；「针对某人」be targeted at sb；动词 target sb/sth 直接接宾语。",
    confuse: [
      { w: "goal", diff: "goal 是「（长远）目标、目的」或「球门」（score a goal）；target 是「具体指标、靶子、目标群体」，可量化。" },
      { w: "aim", diff: "aim 是「意图、目的」（the aim of the study）；target 是「要达成的具体数字/对象」。" }
    ],
    quiz: [
      { q: "The company failed to <code>______</code> its annual sales target.",
        opts: ["hit on", "reach to", "arrive", "meet"], a: 3, kind: "搭配",
        why: "meet a target「达成目标」是固定搭配，选 D。hit on 是「突然想到」；reach、arrive 不与 target 这样搭配。" },
      { q: "The advertisement is <code>______</code> specifically at young people.",
        opts: ["targeted to", "targeted", "targeting", "target"], a: 1, kind: "语法",
        why: "be targeted at sb「针对某人」用过去分词，选 B。targeted to 介词错；现在分词、原形不能构成被动。" }
    ]
  },
  "task": {
    core: "<strong>分派下来要做的一件事</strong>——「任务、工作、作业」。",
    use: [
      "名词：<b>carry out/perform a task</b>；<b>a difficult task</b>；<b>task-based learning</b> 任务型教学。",
      "习语：<b>take sb to task (for/over sth)</b> 因…严厉批评、责备某人。",
      "辨析：task（具体任务，可分派）vs job（工作、职位）vs duty（职责、义务）。"
    ],
    colloc: [
      ["carry out a task", "执行任务"],
      ["a challenging task", "有挑战性的任务"],
      ["take sb to task", "严厉责问某人"],
      ["complete the task", "完成任务"]
    ],
    collocNote: "task 可数；「完成任务」用 carry out / perform / complete a task；take sb to task 是「责骂、批评」，不是「派活给某人」。",
    confuse: [
      { w: "job", diff: "job 是「职业、职位、一份工作」（find a job）或「活儿」；task 是分派的具体「任务」。" },
      { w: "duty", diff: "duty 是「职责、义务」（on duty 值班）；task 是「一项具体要做的事」。" }
    ],
    quiz: [
      { q: "The teacher gave each group a different <code>______</code> to complete in class.",
        opts: ["task", "job", "duty", "work"], a: 0, kind: "辨析",
        why: "分派的具体任务用 task，选 A。job 是工作、职位；duty 是职责；work 不可数。" },
      { q: "He was taken to <code>______</code> for failing to finish the work on time.",
        opts: ["task by", "duties", "task", "tasking"], a: 2, kind: "搭配",
        why: "take sb to task「责备某人」是固定搭配，选 C。" }
    ]
  },
  "taste": {
    core: "<strong>舌头尝出来的味道</strong>——「味道、味觉、品味、兴趣」；动词「品尝、尝起来」。",
    use: [
      "名词：<b>a sweet/sour taste</b>；<b>sense of taste</b> 味觉；<b>have good taste</b> 有品味；<b>to one's taste</b> 合某人的口味；<b>develop a taste for</b> 逐渐喜欢上。",
      "动词：<b>taste the soup</b> 尝汤；系动词 <b>taste + adj.</b>（It tastes good.）。",
      "辨析：taste（味道、味觉）vs flavour（风味、口味，强调调料风味）vs smell（气味）。"
    ],
    colloc: [
      ["a sense of taste", "味觉"],
      ["have good taste", "有品味"],
      ["to one's taste", "合某人口味"],
      ["develop a taste for", "逐渐喜欢上"]
    ],
    collocNote: "taste 作系动词后接形容词（tastes good，不说 tastes well）；「合某人口味」to one's taste；taste 作「品味」不可数。",
    confuse: [
      { w: "flavour", diff: "flavour 是「味道、风味」，指食物的各种口味（vanilla flavour）；taste 泛指味觉、味道，也指个人「品味」。" },
      { w: "try", diff: "try 是「尝试、试用」的泛词；taste 特指「尝味、试吃」。" }
    ],
    quiz: [
      { q: "This soup <code>______</code> delicious—you must taste it.",
        opts: ["tastes well", "tastes", "is tasting", "taste"], a: 1, kind: "语法",
        why: "taste 作系动词接形容词 delicious，主语单三用 tastes，选 B。tastes well 错用副词；is tasting 表主动品尝；taste 原形不对。" },
      { q: "The spicy food was not really <code>______</code> my taste.",
        opts: ["at", "in", "for", "to"], a: 3, kind: "搭配",
        why: "to one's taste「合某人口味」用介词 to，选 D。" }
    ]
  },
  "tax": {
    core: "<strong>交给政府的钱</strong>——「税、税款」；动词「对…征税、加重负担」。",
    use: [
      "名词：<b>pay/raise/cut taxes</b>；<b>income tax</b>；<b>tax on…</b>；<b>tax return</b> 纳税申报表；<b>free of tax</b> 免税。",
      "动词：<b>be taxed</b> 被征税；<b>tax sb with sth</b>（正式）指责、责问。",
      "辨析：tax（税、税款，泛指）vs duty（关税）vs charge（收费）。"
    ],
    colloc: [
      ["pay taxes", "纳税"],
      ["income tax", "所得税"],
      ["tax return", "纳税申报表"],
      ["cut taxes", "减税"]
    ],
    collocNote: "tax 可数、常用复数 taxes（cut taxes）；「（对…）征税」用动词 tax 或 put a tax on；income tax 不可数。",
    confuse: [
      { w: "duty", diff: "duty 指「关税」（import duty 进口关税）以及「职责、义务」；tax 是税的统称。" },
      { w: "fee", diff: "fee 是「（服务的）费用、学费」（tuition fee）；tax 是交给政府的「税」。" }
    ],
    quiz: [
      { q: "The government plans to <code>______</code> taxes for small businesses.",
        opts: ["fall", "cut off", "cut", "drop down"], a: 2, kind: "搭配",
        why: "cut taxes「减税」固定搭配，选 C。fall 不及物；cut off 切断；drop down 下降、掉下。" },
      { q: "Every adult with income above a certain level must file a tax <code>______</code>.",
        opts: ["return", "returning", "returns", "returned"], a: 0, kind: "搭配",
        why: "tax return「纳税申报表」用单数名词，选 A。" }
    ]
  },
  "taxi": {
    core: "<strong>招手即停的计程车</strong>——「出租车」；动词（飞机）「滑行」。",
    use: [
      "名词：<b>take a taxi</b> 打车；<b>call/hail a taxi</b> 叫出租车；<b>a taxi driver/rank</b> 出租车司机/停靠站。",
      "动词：<b>The plane taxied to the runway.</b>（飞机）滑行。",
      "辨析：taxi（出租车，通用）vs cab（英式口语、纽约 cab）vs ride-hailing（网约车）。"
    ],
    colloc: [
      ["take a taxi", "打车"],
      ["call a taxi", "叫出租车"],
      ["taxi driver", "出租车司机"],
      ["taxi rank", "出租车停靠站"]
    ],
    collocNote: "「打车」take a taxi / by taxi；「叫车」call a taxi / hail a taxi；plane taxied down the runway 是「滑行」。",
    confuse: [
      { w: "bus", diff: "bus 是「公共汽车」，按线路班次行驶；taxi 是可单独租乘的出租车。" },
      { w: "coach", diff: "coach 是「长途客车、大巴」；taxi 是小型的计程车。" }
    ],
    quiz: [
      { q: "We arrived at the station and <code>______</code> a taxi to the hotel.",
        opts: ["went", "made", "did", "took"], a: 3, kind: "搭配",
        why: "take a taxi「乘出租车」用 took，选 D。went 是不及物；made、did 不与 a taxi 这样搭配。" },
      { q: "After landing, the plane <code>______</code> slowly to the terminal.",
        opts: ["taxied to", "taxied", "taxiing", "taxi"], a: 1, kind: "语法",
        why: "taxi 作动词「（飞机）滑行」，叙事用过去式 taxied，选 B。taxied to 多了 to；C、D 形式不对。" }
    ]
  },
  "teach": {
    core: "<strong>把知识、本领交给学生</strong>——「教、讲授、训练」。",
    use: [
      "不规则 teach–taught–taught：<b>teach sb sth</b>（She teaches us French.）；<b>teach sb to do</b>（teach children to read）。",
      "派生：<b>teacher</b> n. 教师；<b>teaching</b> n. 教学；<b>taught</b> 过去式/过去分词。",
      "辨析：teach（教、授）vs learn（学、学会，方向相反）vs train（训练、培训）。"
    ],
    colloc: [
      ["teach sb sth", "教某人某物"],
      ["teach sb to do", "教某人做"],
      ["teach a course", "讲授一门课"],
      ["teach English", "教英语"]
    ],
    collocNote: "teach 的双宾语：teach sb English（= teach English to sb）；「教某人做某事」teach sb to do；「学习」是 learn，别混。",
    confuse: [
      { w: "learn", diff: "learn 是「学习、学会」（learn English）；teach 是「教」，方向相反（teach sb English）。" },
      { w: "train", diff: "train 侧重「训练、培训」，多指技能、体育（train athletes）；teach 侧重「教授知识、课程」。" }
    ],
    quiz: [
      { q: "Miss Li <code>______</code> us English last year and we all liked her class.",
        opts: ["taught", "teached", "teaches", "teaching"], a: 0, kind: "语法",
        why: "teach 的过去式是 taught，选 A。teached 不是词；其余时态、形式不对。" },
      { q: "Let me <code>______</code> you how to solve this kind of problem.",
        opts: ["learn to", "teach to", "teach", "learn"], a: 2, kind: "辨析",
        why: "teach sb how to do「教某人做」用 teach，选 C。learn 是学，方向相反；teach to 结构不对。" }
    ]
  },
  "team": {
    core: "<strong>一支朝同一目标配合的队</strong>——「队、团队、组」；动词「合作、搭配」。",
    use: [
      "名词：<b>a football team</b>；<b>a team of experts</b>；<b>team spirit</b> 团队精神；<b>teamwork</b> 协作。",
      "动词：<b>team up (with sb)</b>「与…合作/组队」。",
      "注意：team 是集体名词，美式谓语多作单数（The team is…），英式可作复数（The team are…）。"
    ],
    colloc: [
      ["a football team", "足球队"],
      ["team spirit", "团队精神"],
      ["team up with", "与…合作"],
      ["a team of experts", "专家团队"]
    ],
    collocNote: "team 可数，集体名词：美式谓语常用单数 The team is playing well，英式常用复数；team up with「与…组队合作」。",
    confuse: [
      { w: "group", diff: "group 是「群、组」的泛词，不一定有共同目标；team 强调「分工配合、为一个目标协作的团队」。" },
      { w: "crew", diff: "crew 是「（船、机、剧组的）全体工作人员」；team 是「参赛队、项目团队」。" }
    ],
    quiz: [
      { q: "The basketball <code>______</code> won the championship for the third time.",
        opts: ["group", "team", "crew", "band"], a: 1, kind: "辨析",
        why: "篮球队用 team，选 B。group 泛称组；crew 是机组、船员；band 是乐队。" },
      { q: "Our company decided to team <code>______</code> with a local university on the project.",
        opts: ["in", "on", "for", "up"], a: 3, kind: "搭配",
        why: "team up with「与…合作」固定用 up，选 D。" }
    ]
  },
  "tear": {
    core: "<strong>眼里掉下的水 / 把东西扯开</strong>——名词「眼泪」读 /tɪə/；动词「撕、撕破、扯开」读 /teə/。",
    use: [
      "名词（常复数）：<b>in tears</b> 哭着；<b>tears rolled down her cheeks</b>；<b>burst into tears</b> 突然哭起来。",
      "动词不规则 tear–tore–torn：<b>tear the letter into pieces</b>；<b>tear down</b> 拆毁；<b>tear up</b> 撕碎；<b>be torn between A and B</b> 在两者间左右为难。",
      "同形异音：tear（眼泪 /tɪə/）与 tear（撕 /teə/）拼写相同、读音和意思不同。"
    ],
    colloc: [
      ["in tears", "流着泪；在哭"],
      ["burst into tears", "突然哭起来"],
      ["tear up", "撕碎"],
      ["be torn between", "在…之间左右为难"]
    ],
    collocNote: "tear 两个读音两套用法：作名词「眼泪」/tɪə/（in tears）；作动词「撕」/teə/，过去式 tore、过去分词 torn。be torn between A and B「左右为难」。",
    confuse: [
      { w: "break", diff: "break 是「打破、折断」的泛词；tear 是用手「撕、扯」，常针对纸、布。" },
      { w: "rip", diff: "rip 是「猛力撕裂、扯破」，力度更大、更粗暴；tear 是一般撕开。" }
    ],
    quiz: [
      { q: "When she heard the sad news, she burst <code>______</code> tears.",
        opts: ["in", "to", "into", "on"], a: 2, kind: "搭配",
        why: "burst into tears「突然哭起来」固定用 into，选 C。" },
      { q: "He was <code>______</code> between accepting the job and staying with his family.",
        opts: ["torn", "teared", "tearing", "tore"], a: 0, kind: "语法",
        why: "be torn between A and B「在两者间左右为难」用过去分词 torn，选 A。tore 是过去式；teared 不是规范形式。" }
    ]
  },
  "tease": {
    core: "<strong>开玩笑地撩拨、逗弄</strong>——「取笑、戏弄、逗弄」。",
    use: [
      "<b>tease sb about sth</b> 就…取笑某人；<b>tease sb</b>；<b>stop teasing</b>；<b>be teased at school</b>。",
      "名词：<b>a tease</b> 爱捉弄人的家伙；<b>teasing</b> n. 戏弄、嘲笑。",
      "辨析：tease（善意的逗弄或取笑）vs bully（欺凌，严重、持续）vs mock（嘲笑，带轻蔑）。"
    ],
    colloc: [
      ["tease sb about", "就…取笑某人"],
      ["stop teasing", "别再逗了"],
      ["be teased at school", "在学校被取笑"],
      ["tease one's hair", "把头发倒梳蓬松"]
    ],
    collocNote: "「取笑某人某事」tease sb about sth（用 about）；tease 可以是亲昵的逗弄，bully 才是严重欺凌。",
    confuse: [
      { w: "bully", diff: "bully 是「欺凌、霸凌」（bully a younger child），持续且有害；tease 多指开玩笑式的「取笑、逗弄」，程度轻得多。" },
      { w: "mock", diff: "mock 是「嘲笑、嘲弄」，语气轻蔑，也可指模拟考试；tease 是「逗弄、取笑」，更口语。" }
    ],
    quiz: [
      { q: "The older boys used to <code>______</code> him about his glasses.",
        opts: ["tease at", "teasing", "teased with", "tease"], a: 3, kind: "搭配",
        why: "used to 后接动词原形 tease；tease sb about sth「就…取笑」，选 D。tease at/with 搭配不对。" },
      { q: "He often <code>______</code> his sister about her new haircut.",
        opts: ["teasing", "teases", "tease", "teased"], a: 1, kind: "语法",
        why: "主语 He 单三、often 表一般现在时，用 teases，选 B。" }
    ]
  },
  "technical": {
    core: "<strong>跟具体技术和专业操作有关的</strong>——「技术的、专业性的、工艺的、技术上的」。",
    use: [
      "定语：<b>technical problems/support/training</b>；<b>technical terms</b> 专业术语；<b>technical college/school</b> 技工学院。",
      "搭配：<b>in technical terms</b> 用专业术语说；<b>a technical expert</b> 技术专家；副词 <b>technically</b>。",
      "辨析：technical（技术的、专业操作层面的）vs technological（科技的、技术整体的）vs technique（名词「技巧」）。"
    ],
    colloc: [
      ["technical problems", "技术问题"],
      ["technical support", "技术支持"],
      ["technical terms", "专业术语"],
      ["technical college", "技工学院"]
    ],
    collocNote: "technical 多指「工艺、专业操作、术语」（technical terms/support）；technological 多指「科技发展整体」（technological progress）。",
    confuse: [
      { w: "technological", diff: "technological 指「科学技术的、科技发展的」（technological advance）；technical 指「专业技术层面的、工艺的」。" },
      { w: "technique", diff: "technique 是名词「技巧、手法」；technical 是形容词「技术的、专业的」。" }
    ],
    quiz: [
      { q: "We had some <code>______</code> problems with the new software last week.",
        opts: ["technical", "technique", "technological", "technology"], a: 0, kind: "辨析",
        why: "软件使用中的操作、技术问题用 technical problems，选 A。technological 指科技发展整体；其余是名词。" },
      { q: "The article is full of <code>______</code> terms that ordinary readers cannot understand.",
        opts: ["technology", "technique", "technical", "technologically"], a: 2, kind: "搭配",
        why: "technical terms「专业术语」用形容词 technical，选 C。" }
    ]
  },
  "technique": {
    core: "<strong>做事的具体手法</strong>——「技术、技巧、手法、工艺方法」。",
    use: [
      "可数/不可数：<b>a new technique for doing sth</b>；<b>teaching techniques</b>；<b>basic technique</b> 基本功。",
      "搭配：<b>master/develop/apply a technique</b>；<b>the technique of…</b>。",
      "辨析：technique（技巧、工艺手法）vs technology（科技、技术总称）vs skill（技能，人的本领）。"
    ],
    colloc: [
      ["a new technique", "新手法"],
      ["teaching techniques", "教学技巧"],
      ["master a technique", "掌握一项技巧"],
      ["the technique of", "…的手法"]
    ],
    collocNote: "technique 表「做某事的技巧、方法」可数：a technique for doing sth；technology 是「科技」的大词，别把二者混用。",
    confuse: [
      { w: "technology", diff: "technology 是「科学技术」的整体概念（information technology）；technique 是具体操作的「技巧、手法」。" },
      { w: "skill", diff: "skill 是人的「技能、本领」（communication skills）；technique 更偏方法、手法层面的「技巧」。" }
    ],
    quiz: [
      { q: "The teacher introduced a new <code>______</code> for memorizing vocabulary.",
        opts: ["technology to", "technique", "technical", "technology"], a: 1, kind: "搭配",
        why: "a new technique for doing「…的新技巧/手法」用 technique，选 B。technology 是科技；technical 是形容词。" },
      { q: "She spent years <code>______</code> the technique of traditional paper-cutting.",
        opts: ["technologic", "technology", "technically", "mastering"], a: 3, kind: "语法",
        why: "spend years (in) doing，master a technique「掌握一项技艺」，用 mastering，选 D。" }
    ]
  },
  "technology": {
    core: "<strong>成体系的科技、技术</strong>——「科技、技术（总称）；工艺学」。",
    use: [
      "名词：<b>science and technology</b>；<b>modern/high technology</b>；<b>information technology (IT)</b>；<b>new technologies</b>（多种技术）。",
      "派生：<b>technological</b> adj. 科技的（technological progress）；<b>technologist</b> n. 技术专家。",
      "辨析：technology（科技、技术体系）vs technique（具体技巧、手法）。"
    ],
    colloc: [
      ["science and technology", "科学技术"],
      ["information technology", "信息技术"],
      ["new technologies", "新技术"],
      ["technological progress", "科技进步"]
    ],
    collocNote: "technology 泛指「科技」多不可数；指具体多种技术可用复数 technologies（new technologies）；形容词是 technological。",
    confuse: [
      { w: "technique", diff: "technique 是具体做事的「技巧、手法」（a painting technique）；technology 是「科技、技术」的大概念。" },
      { w: "science", diff: "science 是「科学」，重理论研究；technology 是「技术、工艺」，重实际应用（science and technology 科技）。" }
    ],
    quiz: [
      { q: "Modern <code>______</code> has completely changed the way we communicate.",
        opts: ["technique", "technical", "technology", "technological"], a: 2, kind: "辨析",
        why: "现代科技总称用 technology，选 C。technique 技巧；technical、technological 是形容词。" },
      { q: "Advances in <code>______</code> have made solar power much cheaper.",
        opts: ["technology", "techniques", "technical", "technological"], a: 0, kind: "搭配",
        why: "in + 名词，solar technology「太阳能技术」用 technology，选 A。" }
    ]
  },
  "teenager": {
    core: "<strong>13 到 19 岁的人</strong>——「青少年」；形容词 teenage「十几岁的、青少年的」。",
    use: [
      "名词：<b>a teenager</b>；<b>a group of teenagers</b>；<b>as a teenager</b> 青少年时期。",
      "派生：<b>teenage</b> adj. 十几岁的（teenage girls）；<b>teens</b> n. 十几岁的年龄段（in one's teens）。",
      "辨析：teenager（13–19 岁）vs youth（青年，可到 20+）vs adolescent（青春期少年，偏学术）。"
    ],
    colloc: [
      ["as a teenager", "在青少年时期"],
      ["teenage girls", "十几岁的女孩"],
      ["in one's teens", "在十几岁时"],
      ["a group of teenagers", "一群青少年"]
    ],
    collocNote: "teenager 是 13–19 岁（-teen 结尾）；teenage 是定语形容词（teenage boys）；「在十几岁」in one's teens。",
    confuse: [
      { w: "youth", diff: "youth 是「青年、年轻人」，年龄可到二十多岁，也作不可数「青春」；teenager 严格指 13–19 岁。" },
      { w: "adolescent", diff: "adolescent 是「青春期的少年」，偏医学、心理学术语；teenager 是日常词。" }
    ],
    quiz: [
      { q: "As a <code>______</code>, he spent most of his free time playing video games.",
        opts: ["youth's", "teens", "adolescent", "teenager"], a: 3, kind: "搭配",
        why: "as a teenager「当他还是个青少年时」用 teenager，选 D。teens 复数用于 in one's teens；youth's 所有格不对。" },
      { q: "The survey found that <code>______</code> girls worry a lot about their appearance.",
        opts: ["teenagers", "teenage", "teen", "teens"], a: 1, kind: "语法",
        why: "修饰名词 girls 用形容词 teenage「十几岁的」，选 B。" }
    ]
  },
  "telescope": {
    core: "<strong>看远的镜筒</strong>——「望远镜」；动词「缩短、压缩（叠套）」。",
    use: [
      "名词：<b>a telescope</b>；<b>through a telescope</b>；<b>a space telescope</b> 太空望远镜；<b>a radio telescope</b> 射电望远镜。",
      "动词：<b>telescope</b>（套叠、缩短）：The tripod telescopes into a small bag.；<b>telescopic</b> adj. 可伸缩的。",
      "辨析：telescope（望远镜）vs microscope（显微镜）vs binoculars（双筒望远镜，复数）。"
    ],
    colloc: [
      ["through a telescope", "用望远镜"],
      ["space telescope", "太空望远镜"],
      ["radio telescope", "射电望远镜"],
      ["look through the telescope", "通过望远镜看"]
    ],
    collocNote: "telescope 可数：look at the stars through a telescope；microscope 是显微镜；双筒望远镜是 binoculars（恒复数）。",
    confuse: [
      { w: "microscope", diff: "microscope 是「显微镜」，看微小物体；telescope 是「望远镜」，看遥远天体、远景。" },
      { w: "binoculars", diff: "binoculars 是「双筒望远镜」，恒用复数、手持；telescope 多为单筒、架在三脚架上，也可指大型天文望远镜。" }
    ],
    quiz: [
      { q: "We watched the moon and stars <code>______</code> a telescope last night.",
        opts: ["through", "across", "in", "past"], a: 0, kind: "搭配",
        why: "通过望远镜看用 through a telescope，选 A。" },
      { q: "The Hubble Space <code>______</code> has sent back amazing images of distant galaxies.",
        opts: ["microscope", "binocular", "Telescope", "television"], a: 2, kind: "辨析",
        why: "Hubble Space Telescope「哈勃太空望远镜」是专名，选 C。microscope 显微镜；binocular 单数不成立；television 电视。" }
    ]
  },
  "temper": {
    core: "<strong>一触即发的火气</strong>——「脾气、暴躁、情绪」；动词「缓和、使温和」。",
    use: [
      "名词：<b>lose one's temper</b> 发脾气；<b>keep/control one's temper</b> 忍住脾气；<b>have a quick/bad temper</b> 性子急/脾气坏；<b>in a temper</b> 气呼呼地。",
      "动词：<b>temper justice with mercy</b> 法外施仁；<b>tempered</b> adj. 有节制的；<b>bad-tempered/even-tempered</b> 脾气坏/温和的。",
      "辨析：temper（脾气、暴躁）vs mood（心情、情绪）vs emotion（情感）。"
    ],
    colloc: [
      ["lose one's temper", "发脾气"],
      ["keep one's temper", "忍住不发火"],
      ["have a bad temper", "脾气不好"],
      ["a bad-tempered man", "脾气坏的人"]
    ],
    collocNote: "「发脾气」lose one's temper；「忍住」keep/control one's temper；「脾气好」good-tempered / have a good temper。",
    confuse: [
      { w: "mood", diff: "mood 是「心情、心境」（in a good mood）；temper 是「脾气」，多指易怒的性子和发火。" },
      { w: "emotion", diff: "emotion 是「情感、情绪」的泛称（strong emotions）；temper 特指「脾气、火气」。" }
    ],
    quiz: [
      { q: "He apologised later for <code>______</code> his temper at the meeting.",
        opts: ["keeping", "losing", "making", "breaking"], a: 1, kind: "搭配",
        why: "lose one's temper「发脾气」是固定搭配，选 B。" },
      { q: "My grandfather has a very bad <code>______</code>—he shouts over small things.",
        opts: ["mood", "emotion", "feeling", "temper"], a: 3, kind: "辨析",
        why: "have a bad temper「脾气坏」用 temper，选 D。mood 是心情；emotion/feeling 是情绪、感受。" }
    ]
  },
  "temperature": {
    core: "<strong>冷热的程度</strong>——「温度、气温、体温」。",
    use: [
      "名词：<b>high/low temperature</b>；<b>at a temperature of…</b>；<b>take one's temperature</b> 量体温；<b>have a temperature</b>（英）发烧。",
      "搭配：<b>room temperature</b> 室温；<b>water temperature</b>；<b>temperature rises/drops</b>。",
      "辨析：temperature（温度、体温）vs climate（气候，长期）vs weather（天气，短期）。"
    ],
    colloc: [
      ["take one's temperature", "量体温"],
      ["have a temperature", "发烧"],
      ["room temperature", "室温"],
      ["a drop in temperature", "降温"]
    ],
    collocNote: "「量体温」take sb's temperature；「发烧」have a temperature（英式）或 have a fever；温度用 high/low，不用 hot/cold 作定语。",
    confuse: [
      { w: "weather", diff: "weather 是「天气」的日常词（sunny/rainy weather）；temperature 是「温度、气温」这一具体数值。" },
      { w: "climate", diff: "climate 是「气候」，长期的平均天气状况；temperature 可指具体某时的温度或体温。" }
    ],
    quiz: [
      { q: "The nurse took my <code>______</code> and said I had a slight fever.",
        opts: ["climate", "weather", "temperature", "heat"], a: 2, kind: "搭配",
        why: "take one's temperature「量体温」用 temperature，选 C。weather 天气；climate 气候；heat 热度。" },
      { q: "The <code>______</code> dropped below zero last night.",
        opts: ["temperature", "weather", "climate", "whether"], a: 0, kind: "辨析",
        why: "气温降到零下用 temperature，选 A。whether 是「是否」；weather、climate 不与 dropped below zero 表这一数值。" }
    ]
  },
  "temple": {
    core: "<strong>供奉神佛的场所</strong>——「寺庙、神殿、圣殿」；也指「太阳穴」。",
    use: [
      "名词：<b>a Buddhist/Hindu temple</b>；<b>the Temple of Heaven</b> 天坛；<b>visit a temple</b>。",
      "身体：<b>temples</b>（太阳穴，常复数：a vein throbbing at his temple）。",
      "辨析：temple（寺庙、神殿）vs church（教堂，基督教）vs mosque（清真寺）vs pagoda（塔式宝塔建筑）。"
    ],
    colloc: [
      ["a Buddhist temple", "佛寺"],
      ["the Temple of Heaven", "天坛"],
      ["visit a temple", "参观寺庙"],
      ["temples throbbing", "太阳穴直跳"]
    ],
    collocNote: "temple 多义：宗教建筑「寺庙、神殿」；人体部位「太阳穴」多用复数 temples；church/mosque 是不同宗教的场所。",
    confuse: [
      { w: "church", diff: "church 是「基督教教堂」（go to church）；temple 是佛教、印度教等的「寺庙、神殿」。" },
      { w: "palace", diff: "palace 是「宫殿、王宫」；temple 是供奉神灵的宗教建筑，不是住人的。" }
    ],
    quiz: [
      { q: "Every morning many visitors come to <code>______</code> the ancient temple on the hill.",
        opts: ["temple", "temples", "visit to", "visit"], a: 3, kind: "语法",
        why: "come to visit the ancient temple「来参观古寺」，及物动词 visit 直接接宾语，选 D。visit to 多作名词搭配。" },
      { q: "He had a headache, with a vein throbbing at his <code>______</code>.",
        opts: ["temple's", "temples", "temple of", "templing"], a: 1, kind: "搭配",
        why: "太阳穴常复数 temples，选 B。所有格和其余形式不对。" }
    ]
  },
  "temporary": {
    core: "<strong>只存在一阵子的</strong>——「临时的、暂时的」；反义 permanent（永久的）。",
    use: [
      "形容词：<b>a temporary solution/job/measure</b>；<b>temporary accommodation</b>；<b>on a temporary basis</b> 临时地。",
      "名词：<b>a temporary</b>（口语）临时工；副词 <b>temporarily</b> 暂时地。",
      "反义：<b>permanent</b> 永久的、长期的（a permanent job）；辨析 temporary vs tentative（试探性的）。"
    ],
    colloc: [
      ["a temporary job", "临时工作"],
      ["temporary solution", "临时方案"],
      ["on a temporary basis", "临时地"],
      ["permanent and temporary", "长久的与临时的"]
    ],
    collocNote: "temporary 是「临时的」，反义 permanent（永久的）；副词 temporarily；「临时工」a temp（temporary worker）。",
    confuse: [
      { w: "permanent", diff: "permanent 是「永久的、长期的」（a permanent resident），是 temporary 的反义。" },
      { w: "tentative", diff: "tentative 是「试探性的、犹豫的」（a tentative plan/agreement）；temporary 是「暂时的、临时的」。" }
    ],
    quiz: [
      { q: "This is only a <code>______</code> solution—we still need a long-term plan.",
        opts: ["temporary", "permanent", "tentative", "timely"], a: 0, kind: "辨析",
        why: "与 long-term 对比的「临时方案」用 temporary，选 A。permanent 永久；tentative 试探性；timely 及时。" },
      { q: "The road is closed <code>______</code> while the bridge is being repaired.",
        opts: ["temporary", "temporariness", "temporarily", "temporizing"], a: 2, kind: "语法",
        why: "修饰动词 is closed 用副词 temporarily「暂时地」，选 C。" }
    ]
  },
  "tempt": {
    core: "<strong>把好东西摆在你面前诱你上钩</strong>——「诱惑、引诱、怂恿」。",
    use: [
      "<b>tempt sb to do sth</b>；<b>tempt sb into (doing) sth</b>；<b>be tempted to do</b> 忍不住想做；<b>I'm tempted…</b>。",
      "派生：<b>temptation</b> n. 诱惑（resist temptation 抵制诱惑；fall into temptation）；<b>tempting</b> adj. 诱人的（a tempting offer）。",
      "辨析：tempt（引诱做某事）vs attract（吸引注意/兴趣）vs lure（诱骗、引诱，带欺骗性）。"
    ],
    colloc: [
      ["tempt sb to do", "引诱某人做"],
      ["be tempted to do", "禁不住想做"],
      ["resist temptation", "抵制诱惑"],
      ["a tempting offer", "诱人的提议"]
    ],
    collocNote: "tempt 后接 sb to do sth / into sth；「忍不住做」be tempted to do sth（被动形式、主动意思）；temptation 表「诱惑」多不可数（resist temptation）。",
    confuse: [
      { w: "attract", diff: "attract 是「吸引（注意、兴趣）」（attract tourists）；tempt 是「诱惑（做不该做的事）」，带欲望。" },
      { w: "lure", diff: "lure 是「诱骗、引诱」进陷阱，带欺骗性；tempt 只是引起欲望、动心。" }
    ],
    quiz: [
      { q: "The smell of fresh bread <code>______</code> me to buy a loaf.",
        opts: ["tempted for", "tempted", "tempting", "temptation"], a: 1, kind: "搭配",
        why: "tempt sb to do「引诱某人做」，主语是 smell，用过去式 tempted，选 B。" },
      { q: "I was <code>______</code> to skip the meeting, but I went anyway.",
        opts: ["tempting", "temptation", "tempt", "tempted"], a: 3, kind: "语法",
        why: "be tempted to do「忍不住想、动心想」用过去分词，选 D。" }
    ]
  },
  "tend": {
    core: "<strong>身体、注意力朝那边偏</strong>——「倾向于、往往会；照料、护理」。",
    use: [
      "倾向（不及物）：<b>tend to do sth</b>（People tend to eat more in winter.）；<b>tend towards sth</b>。",
      "照料（及物）：<b>tend the garden/the sick/patients</b>；<b>tend to sb</b>（照料某人）；<b>tend to sth</b>（处理某事）。",
      "派生：<b>tendency</b> n. 倾向；辨析 tend（往往会；照料）vs care（关心、照顾）vs incline（倾向于，正式）。"
    ],
    colloc: [
      ["tend to do", "往往会；倾向于"],
      ["tend the garden", "照料花园"],
      ["tend to the patients", "照护病人"],
      ["tend towards", "趋向于"]
    ],
    collocNote: "tend to do 是「往往会」（不能写成 tend doing）；tend to sb「照料某人」与 tend to do「倾向于做」形式相似，靠语境分辨；tend the garden 及物不加 to。",
    confuse: [
      { w: "incline", diff: "incline 是「（使）倾向于、俯身」，较正式；tend 更常用，接 to do 表「往往」。" },
      { w: "care", diff: "care 是「关心、照顾」（care for the elderly）；tend 可指照料植物、病人，也指「倾向于」。" }
    ],
    quiz: [
      { q: "People <code>______</code> to spend more money when they shop online.",
        opts: ["tend for", "tend", "tend to", "tending"], a: 2, kind: "语法",
        why: "tend to do「往往会」，选 C。tend 后缺 to；for 不对；tending 是非谓语。" },
      { q: "A nurse stayed up all night to <code>______</code> the injured workers.",
        opts: ["tend to", "tend for", "tending", "tended"], a: 0, kind: "搭配",
        why: "tend to sb「照料某人」用 tend to，选 A。tend for 不成立；tending、tended 形式不对。" }
    ]
  },
  "tendency": {
    core: "<strong>总往那边偏的趋势</strong>——「倾向、趋势、癖好」。",
    use: [
      "<b>have a tendency to do sth</b>；<b>show a tendency towards…</b>；<b>a tendency for sb to do</b>；<b>a rising tendency</b> 上涨趋势。",
      "复数：<b>suicidal tendencies</b> 自杀倾向；<b>aggressive tendencies</b> 攻击性倾向。",
      "辨析：tendency（倾向、趋势）vs trend（潮流、趋势，多指社会、市场总体）vs inclination（意愿、癖好）。"
    ],
    colloc: [
      ["have a tendency to do", "有做…的倾向"],
      ["a tendency towards", "…的趋势/倾向"],
      ["a rising tendency", "上涨趋势"],
      ["show a tendency", "显示出倾向"]
    ],
    collocNote: "tendency 可数：have a tendency to do sth；a tendency towards/to sth；trend 更多指社会、市场潮流（a growing trend）。",
    confuse: [
      { w: "trend", diff: "trend 是「潮流、走向」，多指一段时间内社会、市场的总体趋势；tendency 偏个人或事物的「倾向、癖性」。" },
      { w: "tide", diff: "tide 是「潮汐、潮流」（the tide of public opinion）；tendency 是「趋势、倾向」的抽象概念。" }
    ],
    quiz: [
      { q: "She has a <code>______</code> to talk too much when she is nervous.",
        opts: ["trend to", "tendency for", "tendency with", "tendency"], a: 3, kind: "搭配",
        why: "have a tendency to do「有…倾向」用 tendency，选 D。trend 不与 to do 这样搭配；for/with 错。" },
      { q: "There is a growing <code>______</code> for people to work from home.",
        opts: ["tend", "tendency", "tending", "tender"], a: 1, kind: "搭配",
        why: "a growing tendency for sb to do「…的趋势」用名词 tendency，选 B。" }
    ]
  },
  "tender": {
    core: "<strong>软得让人心疼</strong>——「温柔的、体贴的；嫩的、柔软的（肉）」；名词、动词「投标」。",
    use: [
      "形容词：<b>a tender smile/look</b>；<b>tender love/care</b>；<b>tender meat/vegetables</b> 嫩肉/嫩菜；<b>at a tender age</b> 年纪轻轻。",
      "名词/动词：<b>a tender</b> 投标；<b>submit a tender</b> 投标；<b>tender for a contract</b> 投标争取合同；<b>legal tender</b> 法定货币。",
      "辨析：tender（温柔、嫩的）vs gentle（温和的，性情、动作）vs soft（柔软的，质地）。"
    ],
    colloc: [
      ["a tender smile", "温柔的微笑"],
      ["tender meat", "嫩肉"],
      ["at a tender age", "年纪很小"],
      ["submit a tender", "投标"]
    ],
    collocNote: "tender 形容词两义「温柔」「嫩」；名词、动词「投标」：submit a tender / tender for a contract（英式商业用语）。",
    confuse: [
      { w: "gentle", diff: "gentle 是「温和的、轻柔的」，形容性情、动作、风；tender 兼指「深情体贴的」和肉、菜的「嫩的」。" },
      { w: "soft", diff: "soft 是「柔软的」，质地不硬（soft bed）；tender 多指肉嫩、语气温柔、心意体贴。" }
    ],
    quiz: [
      { q: "Cook the beef slowly so that it stays <code>______</code> and juicy.",
        opts: ["tender", "gentle", "soft", "tough"], a: 0, kind: "辨析",
        why: "肉「嫩」用 tender，选 A。gentle 温和；soft 软（床、枕头）；tough 老、韧，是反义。" },
      { q: "The mother looked at her sleeping baby with a <code>______</code> smile.",
        opts: ["tough", "tense", "tender", "temporary"], a: 2, kind: "辨析",
        why: "母亲看孩子的「温柔微笑」用 tender，选 C。" }
    ]
  },
  "tense": {
    core: "<strong>绷紧的、心里揪着的</strong>——「紧张的、绷紧的」；名词「时态」。",
    use: [
      "形容词：<b>a tense atmosphere/situation</b>；<b>be/feel tense</b>；<b>tense muscles</b> 绷紧的肌肉；反义 <b>relaxed</b>。",
      "名词（语法）：<b>the present/past/future tense</b>；<b>in the past tense</b> 用过去时。",
      "派生：<b>tension</b> n. 紧张、张力；副词 <b>tensely</b>。"
    ],
    colloc: [
      ["a tense atmosphere", "紧张的气氛"],
      ["feel tense", "感到紧张"],
      ["the past tense", "过去时"],
      ["tense muscles", "绷紧的肌肉"]
    ],
    collocNote: "tense 形容词「紧张的、绷紧的」；名词是「时态」（the past tense）；表示「紧张（状态）、张力」的名词是 tension。",
    confuse: [
      { w: "nervous", diff: "nervous 是「紧张不安的」，多形容人的心理（nervous about the exam）；tense 可形容人、气氛、肌肉「绷紧的」。" },
      { w: "tension", diff: "tension 是名词「紧张、张力」；tense 是形容词「紧张的」，也可作名词「时态」。" }
    ],
    quiz: [
      { q: "The atmosphere in the meeting room was so <code>______</code> that nobody dared to speak.",
        opts: ["tense to", "tense", "tension", "tensely"], a: 1, kind: "语法",
        why: "修饰 air/mosphere 用形容词 tense「紧张的」，选 B。tension 是名词；tensely 是副词；tense to 多 to。" },
      { q: "Please describe what happened yesterday <code>______</code> the past tense.",
        opts: ["in to", "with", "on", "in"], a: 3, kind: "搭配",
        why: "in the past tense「用过去时」用介词 in，选 D。" }
    ]
  },
  "tension": {
    core: "<strong>被拉紧的状态</strong>——「紧张（关系、局势）；拉力、张力」。",
    use: [
      "不可数：<b>tension between A and B</b>；<b>ease/reduce tension</b>；<b>rising tension</b>；<b>in tension</b> 处于紧张状态。",
      "物理：<b>the tension of the rope</b>；<b>high-tension wires</b> 高压线。",
      "辨析：tension（紧张局势、张力）vs strain（压力、拉伤）vs stress（精神压力、强调）。"
    ],
    colloc: [
      ["ease tension", "缓解紧张"],
      ["tension between", "…之间的紧张关系"],
      ["rising tension", "日益紧张的局势"],
      ["high tension", "高电压；高度紧张"]
    ],
    collocNote: "tension 多不可数：ease/reduce the tension between the two sides；「张力」也不可数；tense 是它的形容词。",
    confuse: [
      { w: "stress", diff: "stress 侧重个人「精神压力」或「强调、重音」；tension 侧重双方关系、局势的「紧张」，也指物理张力。" },
      { w: "strain", diff: "strain 是「拉紧、负荷、拉伤」（put a strain on）；tension 是「紧张、张力」的状态。" }
    ],
    quiz: [
      { q: "The trade dispute has increased <code>______</code> between the two countries.",
        opts: ["tense", "tense of", "tension", "tensions to"], a: 2, kind: "搭配",
        why: "increase tension「加剧紧张关系」用名词 tension，选 C。" },
      { q: "She tried to ease the <code>______</code> with a joke.",
        opts: ["tension", "tense", "tensely", "tensing"], a: 0, kind: "搭配",
        why: "ease the tension「缓解紧张气氛」用名词 tension，选 A。" }
    ]
  },
  "term": {
    core: "<strong>划定的界限、期限</strong>——「学期、任期、期限；术语、条款、关系（terms）」。",
    use: [
      "学期/期限：<b>a school/university term</b>；<b>in the long/short term</b> 从长远/短期看；<b>a prison term</b> 刑期；<b>during one's term of office</b> 在任期内。",
      "术语/条款：<b>a technical term</b>；<b>terms and conditions</b> 条款与条件；<b>come to terms with</b> 接受、妥协；<b>on good terms with</b> 与…关系好。",
      "注意：in the long term 不带 s；on good terms with 的 terms 用复数。"
    ],
    colloc: [
      ["in the long term", "从长远来看"],
      ["a technical term", "专业术语"],
      ["come to terms with", "接受；与…妥协"],
      ["on good terms with", "与…关系好"]
    ],
    collocNote: "term 可数；「从长远看」in the long term（不带 s，也不用 on）；「与…关系好」on good terms with（terms 复数）；「接受（不快的事）」come to terms with。",
    confuse: [
      { w: "semester", diff: "semester 是「（美国、部分大学的）半学年、一学期」；term 更泛，英式指一学年里的学期之一，也指「任期、期限、条款」。" },
      { w: "vocabulary", diff: "vocabulary 是「词汇、词汇量」的统称；term 指某一个「术语、专有名词」（a technical term）。" }
    ],
    quiz: [
      { q: "The policy will bring benefits <code>______</code> the long term.",
        opts: ["on", "at", "for", "in"], a: 3, kind: "搭配",
        why: "in the long term「从长远来看」用介词 in，选 D。" },
      { q: "It took him years to come to <code>______</code> with the loss of his wife.",
        opts: ["term", "terms", "a term", "term's"], a: 1, kind: "搭配",
        why: "come to terms with「接受（失去…的事实）」用复数 terms，选 B。" }
    ]
  }
};
