/* ==========================================================================
   考研英语 · 单词学习  共享逻辑
   --------------------------------------------------------------------------
   数据来源：
     window.WORDS   ← data/words.js（构建产物，见 _tools/build_words.py）
     window.DETAILS ← data/details.js（精讲内容，按 word 索引）
   导入的词存 localStorage，与内置词库合并后统一使用。
   ========================================================================== */
(function () {
  "use strict";

  var LS_KEY = "eng.imported.v1";
  var POS_KEY = "eng.pos.v1";          // 学习进度：最后一个学到的词

  /* ---------- 基础工具 ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      var a = arguments, c = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(c, a); }, ms || 160);
    };
  }

  function norm(s) { return String(s || "").toLowerCase().trim(); }

  /* 学习进度：记住最后一个学到的词，下次直接从这儿继续 */
  function setLast(key) {
    if (!key) return;
    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ k: String(key), t: Date.now() }));
    } catch (e) {}
  }
  function lastPos() {
    try {
      var o = JSON.parse(localStorage.getItem(POS_KEY) || "null");
      if (o && o.k) return o;
    } catch (e) {}
    return null;
  }

  /* ---------- 数据 ---------- */
  var BASE = (window.WORDS || []).slice();
  var DETAILS = window.DETAILS || {};
  var ENRICH = window.ENRICH || {};
  var imported = [];

  try {
    var raw = localStorage.getItem(LS_KEY);
    if (raw) imported = JSON.parse(raw) || [];
  } catch (e) { imported = []; }

  var ALL = BASE.concat(imported);
  var INDEX = {};
  ALL.forEach(function (w) { INDEX[w.k] = w; });

  function all() { return ALL; }
  function find(key) { return INDEX[norm(key)] || null; }
  function detail(key) { return DETAILS[norm(key)] || null; }
  function enrichOf(key) { return ENRICH[norm(key)] || null; }
  function primaryDef(w) {
    if (!w || !w.defs || !w.defs.length) return "";
    return w.defs[0].def;
  }
  function posLabel(w) {
    if (!w || !w.defs) return "";
    var seen = [], out = [];
    w.defs.forEach(function (d) {
      if (d.pos && seen.indexOf(d.pos) < 0) { seen.push(d.pos); out.push(d.pos); }
    });
    return out.join(" / ");
  }

  /* ---------- 导入 ---------- */
  function parseImport(text, filename) {
    text = String(text || "").replace(/^\uFEFF/, "").trim();
    if (!text) throw new Error("文件是空的。");
    var name = norm(filename);
    var rows = [];

    // 1) JSON
    if (text[0] === "[" || text[0] === "{") {
      var obj = JSON.parse(text);
      var arr = Array.isArray(obj) ? obj : (obj.words || []);
      arr.forEach(function (it) {
        if (typeof it === "string") { rows.push({ w: it, d: "" }); return; }
        var w = it.w || it.word || it.Word || it.单词 || "";
        var d = it.d || it.def || it.meaning || it.translation || it.释义 || "";
        if (w) rows.push({ w: String(w), d: String(d) });
      });
    } else {
      // 2) 纯文本 / CSV：一行一条，容忍 "word 释义"、"word,释义"、"word\t释义"
      text.split(/\r?\n/).forEach(function (line) {
        line = line.trim();
        if (!line || line[0] === "#") return;
        var m = line.match(/^([A-Za-z][A-Za-z'’\-\s]{0,40}?)\s*(?:[,，\t;；|]|\s{2,})\s*(.+)$/);
        if (m) rows.push({ w: m[1].trim(), d: m[2].trim() });
        else if (/^[A-Za-z][A-Za-z'’\-]{0,40}$/.test(line)) rows.push({ w: line, d: "" });
      });
    }

    if (!rows.length) throw new Error("没解析出单词。请用 JSON 数组，或每行「word 释义」。");

    var out = [];
    var seen = {};
    rows.forEach(function (r) {
      var w = r.w.trim();
      if (!w || !/[A-Za-z]/.test(w)) return;
      var k = w.toLowerCase();
      if (seen[k]) return;
      seen[k] = 1;
      out.push({
        w: w, k: k, ph: "",
        defs: r.d ? [{ pos: "", def: r.d }] : [],
        units: ["导入"], group: "导入", id: k.replace(/\s+/g, "-"),
        i: 0
      });
    });
    return out;
  }

  function importWords(list) {
    var map = {};
    imported.forEach(function (x) { map[x.k] = x; });
    var added = 0;
    list.forEach(function (x) {
      if (!INDEX[x.k]) { map[x.k] = x; added++; }
    });
    imported = Object.keys(map).map(function (k) { return map[k]; });
    try { localStorage.setItem(LS_KEY, JSON.stringify(imported)); }
    catch (e) { throw new Error("浏览器存储已满，导入未能保存。"); }

    // 重建索引
    ALL = BASE.concat(imported);
    INDEX = {};
    ALL.forEach(function (w) { INDEX[w.k] = w; });
    return added;
  }

  function clearImported() {
    imported = [];
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    ALL = BASE.slice();
    INDEX = {};
    ALL.forEach(function (w) { INDEX[w.k] = w; });
  }

  function importedCount() { return imported.length; }

  /* ---------- 场景插画（内联 SVG，零外部请求） ---------- */
  var ART = {
    sun: '<svg viewBox="0 0 128 88" aria-hidden="true"><circle cx="64" cy="44" r="17" fill="#e8a33d"/><g stroke="#e8a33d" stroke-width="2.4" stroke-linecap="round">' +
      '<path d="M64 12v9M64 67v9M32 44h-9M105 44h-9M41.4 21.4l-6.4-6.4M93 73l-6.4-6.4M86.6 21.4L93 15M35 73l6.4-6.4"/></g>' +
      '<circle cx="64" cy="44" r="27" fill="none" stroke="#e8a33d" stroke-width="1" stroke-opacity=".45"/><circle cx="64" cy="44" r="34" fill="none" stroke="#e8a33d" stroke-width="1" stroke-opacity=".22"/></svg>',
    person: '<svg viewBox="0 0 128 88" aria-hidden="true"><circle cx="64" cy="26" r="11" fill="none" stroke="#c4784a" stroke-width="2.4"/><path d="M64 38v26M64 46l-15 9M64 46l15 9M64 64l-11 14M64 64l11 14" fill="none" stroke="#c4784a" stroke-width="2.4" stroke-linecap="round"/></svg>',
    building: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M28 78V30l20-10 20 10v48" fill="none" stroke="#8a7a63" stroke-width="2.2"/><path d="M68 78V22h32v56" fill="none" stroke="#8a7a63" stroke-width="2.2"/><g fill="#8a7a63"><rect x="38" y="36" width="7" height="7"/><rect x="38" y="50" width="7" height="7"/><rect x="76" y="30" width="7" height="7"/><rect x="86" y="30" width="7" height="7"/><rect x="76" y="44" width="7" height="7"/><rect x="86" y="44" width="7" height="7"/><rect x="76" y="58" width="7" height="7"/><rect x="86" y="58" width="7" height="7"/></g><path d="M18 78h96" stroke="#8a7a63" stroke-width="2.2" stroke-linecap="round"/></svg>',
    book: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M30 18h30v52H30z" fill="none" stroke="#7d6a55" stroke-width="2.2"/><path d="M68 18h30v52H68z" fill="none" stroke="#7d6a55" stroke-width="2.2"/><path d="M60 20v50" stroke="#7d6a55" stroke-width="2.2"/><g stroke="#7d6a55" stroke-width="1.4" stroke-opacity=".55"><path d="M38 30h16M38 38h16M38 46h16M76 30h16M76 38h16M76 46h16"/></g></svg>',
    road: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M52 82L60 12M76 82L68 12" fill="none" stroke="#9a8a72" stroke-width="2.2"/><g fill="#c4784a"><rect x="62" y="22" width="4" height="9"/><rect x="62" y="42" width="4" height="9"/><rect x="62" y="62" width="4" height="9"/></g><circle cx="30" cy="26" r="7" fill="none" stroke="#c4784a" stroke-width="1.8"/></svg>',
    scale: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M64 16v56M46 74h36" stroke="#8a7a63" stroke-width="2.4" stroke-linecap="round"/><path d="M28 30h72" stroke="#8a7a63" stroke-width="2.2" stroke-linecap="round"/><path d="M28 30l-9 18a10 10 0 0 0 18 0z" fill="none" stroke="#c4784a" stroke-width="1.8"/><path d="M100 30l-9 18a10 10 0 0 0 18 0z" fill="none" stroke="#c4784a" stroke-width="1.8"/><circle cx="64" cy="16" r="4" fill="#8a7a63"/></svg>',
    key: '<svg viewBox="0 0 128 88" aria-hidden="true"><circle cx="44" cy="44" r="14" fill="none" stroke="#c9a227" stroke-width="3"/><path d="M56 44h46M92 44v11M82 44v8" stroke="#c9a227" stroke-width="3" stroke-linecap="round"/></svg>',
    heart: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M64 72S28 51 28 34a14 14 0 0 1 25-8l11 12 11-12a14 14 0 0 1 25 8c0 17-36 38-36 38z" fill="none" stroke="#b2495a" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    chart: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M26 74V18M26 74h78" stroke="#8a7a63" stroke-width="2" stroke-linecap="round"/><path d="M40 60l18-16 14 10 22-24" fill="none" stroke="#c4784a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><g fill="#c4784a"><circle cx="40" cy="60" r="3"/><circle cx="58" cy="44" r="3"/><circle cx="72" cy="54" r="3"/><circle cx="94" cy="30" r="3"/></g></svg>',
    bulb: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M64 16a19 19 0 0 0-11 35v7h22v-7a19 19 0 0 0-11-35z" fill="none" stroke="#c9a227" stroke-width="2.4"/><path d="M55 66h18M57 72h14" stroke="#c9a227" stroke-width="2.2" stroke-linecap="round"/><g stroke="#c9a227" stroke-width="1.8" stroke-linecap="round" stroke-opacity=".6"><path d="M64 6v4M38 16l3 3M90 16l-3 3M30 44h4M98 44h-4"/></g></svg>',
    globe: '<svg viewBox="0 0 128 88" aria-hidden="true"><circle cx="64" cy="44" r="26" fill="none" stroke="#5d7f8a" stroke-width="2.2"/><ellipse cx="64" cy="44" rx="11" ry="26" fill="none" stroke="#5d7f8a" stroke-width="1.6"/><path d="M38 44h52M42 30h44M42 58h44" fill="none" stroke="#5d7f8a" stroke-width="1.6"/></svg>',
    hand: '<svg viewBox="0 0 128 88" aria-hidden="true"><path d="M46 74V44a5 5 0 0 1 10 0V30a5 5 0 0 1 10 0v14a5 5 0 0 1 10 0v-8a5 5 0 0 1 10 0v38z" fill="none" stroke="#c4784a" stroke-width="2.2" stroke-linejoin="round"/><path d="M46 62c-8 0-12-6-8-12" fill="none" stroke="#c4784a" stroke-width="2.2" stroke-linecap="round"/></svg>',
    clock: '<svg viewBox="0 0 128 88" aria-hidden="true"><circle cx="64" cy="44" r="26" fill="none" stroke="#8a7a63" stroke-width="2.2"/><path d="M64 28v17l12 7" fill="none" stroke="#c4784a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function art(kind) { return ART[kind] || ART.bulb; }

  /* ---------- 自动出题（无精讲内容时兜底） ---------- */
  /* 确定性伪随机：同一单词每次生成的题目必须完全一样，
     否则详情页与连续阅读页会抽到不同的干扰项，「内容一致」就成了空话。 */
  function seedOf(s) {
    var h = 2166136261;
    s = String(s || "");
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0 || 1;
  }
  function rngOf(seed) {
    var x = seed >>> 0;
    return function () {
      x ^= x << 13; x >>>= 0;
      x ^= x >>> 17;
      x ^= x << 5;  x >>>= 0;
      return x / 4294967296;
    };
  }

  function sample(n, excludeKey, rnd) {
    var pool = ALL, out = [], guard = 0;
    var r = rnd || Math.random;
    while (out.length < n && guard < n * 80) {
      guard++;
      var x = pool[Math.floor(r() * pool.length)];
      if (!x || x.k === excludeKey) continue;
      if (!x.defs || !x.defs.length) continue;
      if (out.indexOf(x) >= 0) continue;
      out.push(x);
    }
    return out;
  }

  /* 词形标签：与 _build/enrich.py 的 FORM_KEYS 对应 */
  var FORM_LABEL = {
    p: "过去式", d: "过去分词", i: "现在分词",
    "3": "第三人称单数", s: "复数", r: "比较级", t: "最高级"
  };

  function autoQuiz(w, enr) {
    var qs = [];
    var def = primaryDef(w);
    var pos = posLabel(w);
    if (!def) return qs;
    enr = enr || enrichOf(w.k);
    var rnd = rngOf(seedOf(w.k));      // 同一个词永远生成同一套题

    // 1. 词义辨认：给英文选中文
    var d1 = sample(3, w.k, rnd);
    if (d1.length === 3) {
      var opts1 = d1.map(function (x) { return primaryDef(x); });
      var right1 = Math.floor(rnd() * 4);
      opts1.splice(right1, 0, def);
      qs.push({
        kind: "释义",
        q: "下面哪一项是 <code>" + esc(w.w) + "</code> 的意思？",
        opts: opts1.slice(0, 4),
        a: right1,
        why: "<b>" + esc(w.w) + "</b> " + esc(pos ? pos + " " : "") + esc(def) +
             "。其余三项分别属于 " + d1.slice(0, 3).map(function (x) { return "<b>" + esc(x.w) + "</b>"; }).join("、") +
             "——看清词形再选，别被相近的拼写带走。"
      });
    }

    // 2. 反向：给中文选单词
    var d2 = sample(3, w.k, rnd);
    if (d2.length === 3) {
      var opts2 = d2.map(function (x) { return x.w; });
      var right2 = Math.floor(rnd() * 4);
      opts2.splice(right2, 0, w.w);
      qs.push({
        kind: "拼写",
        q: "「" + esc(def.split(/[;；,，]/)[0]) + "」对应的单词是：",
        opts: opts2.slice(0, 4),
        a: right2,
        why: "<b>" + esc(w.w) + "</b> 表示「" + esc(def) + "」。四个选项都是词库里的真实单词，含义各不相同——" +
             "分辨的关键是首字母与词根，不是猜。"
      });
    }

    // 3. 词性判断
    var firstPos = (w.defs[0] && w.defs[0].pos) || "";
    if (firstPos) {
      var others = ["n.", "v.", "adj.", "adv."].filter(function (p) { return p !== firstPos; });
      var opts3 = others.slice(0, 3).concat([firstPos]);
      var right3 = Math.floor(rnd() * 4);
      opts3.splice(right3, 0, opts3.pop());
      qs.push({
        kind: "词性",
        q: "在「" + esc(def.split(/[;；,，]/)[0]) + "」这个义项里，<code>" + esc(w.w) + "</code> 的词性是：",
        opts: opts3,
        a: right3,
        why: "该义项标注为 <b>" + esc(firstPos) + "</b>。判断词性最可靠的办法是看它在句子里承担什么成分。" +
             "这对本题尤其有用：同一个词常有多个词性，义项不同，词性也可能不同。"
      });
    }

    // 4. 词形变化：选项全是该词真实的屈折形式，答案唯一
    if (enr && enr.f) {
      var keys = Object.keys(enr.f).filter(function (k) { return FORM_LABEL[k]; });
      var vals = [];
      keys.forEach(function (k) { if (vals.indexOf(enr.f[k]) < 0) vals.push(enr.f[k]); });
      if (keys.length >= 3 && vals.length >= 3) {
        var tgt = keys.filter(function (k) { return k === "i"; })[0] || keys[0];
        var ans = enr.f[tgt];
        var pool = vals.filter(function (v) { return v !== ans; });
        var opts4 = [ans];
        for (var a4 = 0; a4 < 3 && pool.length; a4++) {
          opts4.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
        }
        if (opts4.length === 4) {
          var right4 = Math.floor(rnd() * 4);
          var cur4 = opts4[0];
          opts4[0] = opts4[right4]; opts4[right4] = cur4;
          qs.push({
            kind: "词形",
            q: "<code>" + esc(w.w) + "</code> 的<b>" + FORM_LABEL[tgt] + "</b>是：",
            opts: opts4, a: right4,
            why: "正确形式是 <b>" + esc(ans) + "</b>。另外三项都是这个词自己的其他形态" +
                 "（" + keys.filter(function (k) { return k !== tgt; })
                   .map(function (k) { return FORM_LABEL[k] + " " + esc(enr.f[k]); }).join("、") +
                 "），所以不能靠「哪个眼熟」判断，要认清题干问的是哪一种形式。"
          });
        }
      }
    }

    // 5. 英英释义：考的是「英文定义 ↔ 单词」的对接
    if (enr && enr.en && enr.en.length && enr.en[0].length > 20) {
      var others2 = [];
      var pool2 = sample(6, w.k, rnd);
      for (var b = 0; b < pool2.length && others2.length < 3; b++) {
        var oe = enrichOf(pool2[b].k);
        if (oe && oe.en && oe.en[0] && oe.en[0].length > 20) others2.push(oe.en[0]);
      }
      if (others2.length === 3) {
        var opts5 = others2.slice();
        var right5 = Math.floor(rnd() * 4);
        opts5.splice(right5, 0, enr.en[0]);
        qs.push({
          kind: "英英释义",
          q: "下面哪条英文释义对应 <code>" + esc(w.w) + "</code>？",
          opts: opts5, a: right5,
          why: "对应 <b>" + esc(w.w) + "</b> 的是「" + esc(enr.en[0]) + "」。考研阅读常要求你" +
               "「用英文理解英文」，而不是逐词翻成中文——这条练习就是针对这一点。"
        });
      }
    }

    return qs;
  }

  /* ---------- 渲染：测试题 ---------- */
  var LETTERS = ["A", "B", "C", "D", "E"];

  function quizHTML(qs, idPrefix) {
    if (!qs || !qs.length) return "";
    var h = '<div class="quiz">';
    qs.forEach(function (q, i) {
      var qid = (idPrefix || "q") + "-" + i;
      h += '<div class="q" data-q="' + qid + '" data-a="' + q.a + '">';
      h += '<div class="qh"><span class="qn">Q' + (i + 1) + '</span>' +
           '<span class="qt">' + q.q + "</span>" +
           (q.kind ? '<span class="kind">' + esc(q.kind) + "</span>" : "") + "</div>";
      h += '<div class="opts">';
      (q.opts || []).forEach(function (o, j) {
        h += '<button class="opt" type="button" data-i="' + j + '">' +
             '<span class="k">' + LETTERS[j] + "</span><span>" + esc(o) + "</span></button>";
      });
      h += "</div>";
      h += '<div class="fb" hidden></div>';
      // 解析用隐藏节点保存，避免塞进 HTML 属性
      h += '<div class="why" hidden>' + (q.why || "") + "</div>";
      h += "</div>";
    });
    h += "</div>";
    return h;
  }

  function bindQuiz(root) {
    root.querySelectorAll(".q").forEach(function (q) {
      var a = parseInt(q.getAttribute("data-a"), 10);
      var fb = q.querySelector(".fb");
      var opts = q.querySelectorAll(".opt");
      var done = false;
      opts.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (done) return;
          done = true;
          var picked = parseInt(btn.getAttribute("data-i"), 10);
          var ok = picked === a;
          opts.forEach(function (b, i) {
            if (i === a) b.classList.add("is-right");
            else if (i === picked) b.classList.add("is-wrong");
            b.disabled = true;
          });
          var wEl = q.querySelector(".why");
          var why = wEl ? wEl.innerHTML : "";
          fb.hidden = false;
          fb.innerHTML = (ok
            ? '<span class="ok">✓ 答对了。</span> '
            : '<span class="no">✗ 再想想。</span> ') +
            "正确答案是 <b>" + LETTERS[a] + "</b>。" +
            (why ? " " + why : "");
        });
      });
    });
  }

  /* ---------- 渲染：单词列表（渐进加载） ---------- */
  function rowHTML(w) {
    var pos = posLabel(w);
    var d = primaryDef(w);
    var firstPos = (w.defs[0] && w.defs[0].pos) || "";
    var href = "word.html?w=" + encodeURIComponent(w.k);
    return '<a class="row" href="' + href + '">' +
      '<span class="lw">' + esc(w.w) + "</span>" +
      '<span class="lph">' + (w.ph ? "/" + esc(w.ph) + "/" : "") + "</span>" +
      '<span class="ld"><span class="lpos">' + esc(firstPos) + "</span>" + esc(d) + "</span>" +
      '<span class="lu">' + esc((w.units && w.units[0]) || "") + "</span>" +
      "</a>";
  }

  function cellHTML(w) {
    var d = primaryDef(w);
    var href = "word.html?w=" + encodeURIComponent(w.k);
    return '<a class="cell" href="' + href + '">' +
      '<span class="cw">' + esc(w.w) + "</span>" +
      '<span class="cph">' + (w.ph ? "/" + esc(w.ph) + "/" : "") + "</span>" +
      '<span class="cd">' + esc(d) + "</span>" +
      '<span class="cu">' + esc((w.units && w.units[0]) || "") + "</span>" +
      "</a>";
  }

  /**
   * 渐进渲染：先铺 BATCH 条，滚到底部再续 —— 6548 条一次性插 DOM 会卡。
   * 注意：必须记住上一次的 observer 并在重渲染时断开，否则旧的批次会继续
   * 往同一个 host 里追加（表现为「搜索后结果数翻倍」）。
   */
  var MOUNT_IO = null;

  function mountList(host, items, mode, opts) {
    opts = opts || {};
    var BATCH = opts.batch || 120;
    var i = 0;

    if (MOUNT_IO) { MOUNT_IO.disconnect(); MOUNT_IO = null; }

    host.className = mode === "grid" ? "grid" : "list";
    host.innerHTML = "";

    var sentinel = document.createElement("div");
    sentinel.className = "sentinel";
    host.appendChild(sentinel);

    function more() {
      var end = Math.min(i + BATCH, items.length);
      var buf = [];
      for (; i < end; i++) buf.push(mode === "grid" ? cellHTML(items[i]) : rowHTML(items[i]));
      if (buf.length) sentinel.insertAdjacentHTML("beforebegin", buf.join(""));
      if (i >= items.length) { sentinel.remove(); if (MOUNT_IO) { MOUNT_IO.disconnect(); MOUNT_IO = null; } }
    }

    MOUNT_IO = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) more();
    }, { rootMargin: "800px" });

    MOUNT_IO.observe(sentinel);
    more();
  }

  /* ---------- 对外 ---------- */
  window.ENG = {
    all: all, find: find, detail: detail,
    primaryDef: primaryDef, posLabel: posLabel, enrich: enrichOf,
    setLast: setLast, lastPos: lastPos,
    esc: esc, norm: norm, debounce: debounce,
    art: art, autoQuiz: autoQuiz, quizHTML: quizHTML, bindQuiz: bindQuiz,
    mountList: mountList, rowHTML: rowHTML, cellHTML: cellHTML,
    parseImport: parseImport, importWords: importWords,
    clearImported: clearImported, importedCount: importedCount,
    points: function () { return { total: ALL.length, imported: imported.length }; }
  };
})();
