# 高等数学 · 自动控制原理 · 笔记

用 GitHub Pages 发布的可离线阅读的数学笔记。在 iPhone / iPad / 电脑上用浏览器直接打开，
公式是原生 MathML（不是图片），图表是内联 SVG，**每页零外部请求**。

## 站点结构

    /                      入口页（三门课 + 手机阅读说明）
    /gaoshu/               高等数学 · 149 页 · 13 章
    /zikong/               自动控制原理 · 80 页 · 8 章
    /english/              考研英语 · 单词学习（6,548 词）+ 语法（预留）

数学课按课次分页：`P001-映射/index.html`、`P002-…/index.html` …
英语模块是单页应用：`index.html`（栏目）/ `words.html`（词表）/ `word.html?w=`（详情）/ `read.html`（连续阅读）。

## 为什么是分页而不是「整本一个文件」

实测（Chromium，CPU 降频 6x 近似 iPhone 13 Pro）：

| 形态 | 首屏可见内容耗时 |
|---|---|
| 整本合并单文件（4 万个公式） | **55~84 秒** |
| 分页（单页 100~350 个公式） | **0.1~2 秒** |

瓶颈是 MathML 排版，不是网络（gzip 后仅 1 MB）。所以走 GitHub Pages 反而应该分页 ——
相对链接在 HTTP 下完全有效，不再受 iOS 本地文件沙箱隔离的限制。

## 排版约定

- **行内公式禁止 `overflow-x` 或 `inline-block`**：CSS 规定 overflow 非 visible 的
  inline-block 基线取「底边距边」，会让公式整体上浮约 4px，与文字错位。
  真正的对策是把过长的行内公式改写成独立公式块（`$$ … $$`）。
- **窄屏兜底只打标记、不动基线**：构建器在 390px 下实测，把**真正溢出**的那几条行内公式
  标记为 `.miw`（行内可滑动）或 `.miwb`（宽到整屏放不下，升级为独占一行的独立公式）。
- **目录页摘要里的公式允许换行**：摘要只是点缀。注意 P097 那条
  `∬ΣPdydz+Qdzdx+Rdxdy=∬Σ(Pcosα+Qcosβ+Rcosγ)dS` 其实是**纯文本**
  （原文没写 `$…$`），没有 `.mi` 也没有 `<math>`，所以要用
  `.li .sn { overflow-wrap: anywhere }` 兜底，而不是给 `.mi` 加规则。

## 本机重新构建

内容源在电脑上（不在这个仓库里），改完笔记后重新构建：

    python <课程目录>/pipeline/notebuild.py      # 构建全部课页 + 目录页
    python _build/publish.py                      # 导出到 _site
    python _build/audit_site.py                   # 390px 全站体检（需 Playwright）
    python _build/push_github.py                  # 提交并推送，自动开 Pages

`notebuild.py` 依赖 Playwright 做窄屏实测标记，需用装了 Playwright 的解释器
（`D:/Dev/Languages/python/Python314/python.exe`）。没有 Playwright 时会静默跳过标记，
不影响构建成功。

## 考研英语模块

```
english/
  index.html      栏目页（单词学习 / 语法学习）
  words.html      词表：列表 · 网格 · 搜索 · 分组筛选 · 导入
  word.html?w=    单词详情（六节：认识 → 场景 → 搭配 → 辨析 → 词根 → 测试）
  read.html       连续阅读：全部详情串成一条滚动序列，无限加载（与详情页同构）
  assets/entry.js 词条渲染：详情页与连续阅读共用这一份，两处观感不会分叉
  assets/base.css 设计系统（与数学课同一套令牌，词头用衬线体）
  assets/app.js   数据加载 / 导入解析 / 自动出题 / 渐进渲染
  assets/img/     场景配图（41 张，已裁成 16:10、压缩后本地化）
  data/words.js   词库（构建产物）
  data/details.js 精讲内容（人工撰写，按 word 索引）
  data/enrich.js  全量词条的事实字段（构建产物，2.4 MB，仅详情页/阅读页加载）
  data/colloc.js  语料共现搭配（构建产物，0.32 MB，3,817 词）
  data/wimg.js    词条配图清单（人工挑选，含中文图注）
  data/imgcredits.js 配图署名（构建产物，页脚自动渲染）
```

**词条内容分两层**：

1. **精讲**（284 个高频词，人工撰写）：一句话本质、用法要点、高频搭配、
   近义辨析、词根词缀、定制练习题。
2. **常规**（其余全部词条，数据驱动）：释义 → 英英释义 → 双语例句 → 词根词缀 →
   词形与词族 → 考频定位 → 互动测试。分节按数据是否存在自动增减，**不留占位空块**。

常规词条的数据来源与覆盖（`data/enrich.js` 生成时统计）：

| 内容 | 来源 | 覆盖 |
| --- | --- | --- |
| 英英释义 | ECDICT / WordNet | 6,545 / 6,548 |
| 词形变化与派生词 | ECDICT `exchange` | 5,236 |
| 例句（英+中对照 4,806） | Tatoeba 语料（CC BY 2.0 FR）+ WordNet 例句 | 6,470 |
| 近义词 / 反义词 | WordNet 同义集（按主导词性） | 5,230 |
| 词根词缀切分 | 人工词根表（156 条）+ 严格切分规则 | 627 |
| 考频（柯林斯/BNC/考试标签） | ECDICT | 全量 |

**词根切分的原则是「宁缺勿错」**：只有前缀 + 词根 + 后缀能完整拼合、且每段都在人工核对的
词源表里时才输出；拼不上就整节省略，不做硬拆。三字母词根误伤率高（`invitation` 会被拆成
`in + vit`、`alienate` 拆成 `al + nat`），因此只有少数反复验证过的才放行，覆盖率 9.6% 是
精度换来的。

例句只收「句中原样出现该词（含其词形变化）」的句子，优先给有中文译本的；确实没有译本时
退到 WordNet 词典例句或纯英文原句，并在页面上说明——不机器硬翻。译文统一转简体，近似重复
的两句只留一句。

**场景配图**：41 张全部取自 [Wikimedia Commons](https://commons.wikimedia.org)，只选 CC0 / CC BY / CC BY-SA
授权，本地裁切压缩为 1200×750 后随仓库发布——**页面运行时仍然零外部请求**，断网也能看。
每张图的作者与许可写在 `data/imgcredits.js`，并在词条页脚自动列出，满足署名要求。
配图只说明词义场景，不参与释义判断；没有配图的词不影响任何功能。

**数据来源**：[`3056810551/2027-kaoyan-english-redbook-json`](https://github.com/3056810551/2027-kaoyan-english-redbook-json)（2027 红宝书正序版，MIT）+ [ECDICT](https://github.com/skywind3000/ECDICT)（音标，MIT）。

- 机器可读版共 **6,548 个去重词**（必考词 1,856 / 基础词 2,500 / 简单基础词 1,178 / 超纲词 1,014）。
- 红宝书标称 7,799 词，差额主要是 PDF 提取时未单独拆出的派生词与词组。缺的词可通过页面上的**导入**功能补齐。
- 音标采用 ECDICT 的拼读记法（`ˈ` 重音、`ː` 长音），与教材 IPA 略有差异；查不到音标的词会显式留空，不编造。

**构建**（源数据在工作盘 `E:\Desktop\atlas\英语素材\_data`，不进仓库）：

    python E:\Desktop\atlas\英语素材\_build\build_words.py
    python E:\Desktop\atlas\英语素材\_build\syntax.py     # 全部内联脚本 node --check
    python E:\Desktop\atlas\英语素材\_build\shot.py       # Playwright 桌面/移动/深色验收

**导入格式**：JSON 数组（`{word, meaning}`）、CSV、或每行 `word 释义` 的 TXT。
导入结果存 localStorage，与内置词库合并，不上传任何数据。

## 不发布的内容

源目录里的 `page.html`（LaTeX 片段）、`_design/`、`data/`、`pipeline/` 都不上线，
`publish.py` 只导出构建后的 `index.html`（CSS 已内联进每个页面）。