/* 词条渲染（详情页与连续阅读共用一份）
   由 assets/app.js 暴露的 window.ENG 提供数据与工具函数。
   两个页面的词条 UI 必须完全一致，因此所有结构都只在这里生成。 */
(function () {
  var E = window.ENG;
  if (!E) return;

  var FORM_LABEL = { p: "过去式", d: "过去分词", i: "现在分词", "3": "第三人称单数",
                     s: "复数", r: "比较级", t: "最高级" };
  var TAGMAP = { ky: "考研", cet6: "六级", cet4: "四级", ielts: "雅思",
                 toefl: "托福", gre: "GRE", gk: "高考", zk: "中考" };
  var ORDER = ["ky", "cet6", "cet4", "ielts", "toefl", "gre", "gk", "zk"];

  /* 拼写高亮：用句子里实际出现的词形 */
  function markWord(text, hit) {
    var en = E.esc(text);
    var safe = String(hit || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!safe) return en;
    return en.replace(new RegExp("\\b(" + safe + ")\\b", "gi"), "<mark>$1</mark>");
  }

  function render(w, opts) {
    opts = opts || {};
    var HN = opts.heading || "h1";
    var QP = opts.quizPrefix || "q";
    var D = E.detail(w.k);
    var enr = E.enrich(w.k);

    /* ---------------- 词头 ---------------- */
    var h = '<header class="headword">';
    h += "<" + HN + ">" + E.esc(w.w) + "</" + HN + ">";
    h += '<div class="phon">';
    h += w.ph ? "<span>/" + E.esc(w.ph) + "/</span>" : "<span>（暂无音标）</span>";
    h += '<span class="spk" role="button" tabindex="0" data-say="' + E.esc(w.w) +
         '" aria-label="朗读 ' + E.esc(w.w) + '">🔊 听发音</span>';
    h += "</div>";
    h += '<div class="tags">';
    (w.units || []).forEach(function (u) { h += '<span class="tag">' + E.esc(u) + "</span>"; });
    h += "</div>";
    var ess = "";
    if (!D && w.defs && w.defs.length) {
      ess = String(w.defs[0].def || "").split(/[;；,，、]/)
            .map(function (x) { return x.trim(); })
            .filter(function (x) { return x && x.length < 12; })
            .slice(0, 3).join("、");
    }
    h += '<p class="essence">' + (D && D.core
          ? D.core
          : "最核心的意思是<strong>" + E.esc(ess || E.primaryDef(w)) + "</strong>。") + "</p>";
    h += "</header>";

    /* 词条配图 */
    var WM = window.WIMG || {};
    var wm = WM[w.k];
    if (wm) {
      h += '<figure class="hero-fig">' +
           '<img src="assets/img/w/' + encodeURIComponent(w.k) + '.jpg" alt="' +
           E.esc(w.w) + '" loading="lazy" decoding="async">' +
           "<figcaption>" + E.esc(wm.c || wm.d || wm.t) +
           '<span class="src">Wikimedia</span></figcaption></figure>';
    }

    /* ---------------- 分节缓冲 ---------------- */
    var secs = [];
    function push(title, note, body) { secs.push({ t: title, n: note || "", h: body }); }

    /* 01 认识单词 */
    var s01 = '<div class="defs">';
    (w.defs || []).forEach(function (d) {
      s01 += '<div class="def"><span class="p">' + E.esc(d.pos || "—") + "</span>" +
             '<span class="d">' + E.esc(d.def) + "</span></div>";
    });
    s01 += "</div>";

    if (D && D.break && D.break.length) {
      s01 += '<div class="syl">';
      D.break.forEach(function (s, i) {
        s01 += '<span class="' + (i === (D.stress || 0) ? "st" : "") + '">' + E.esc(s) + "</span>";
      });
      s01 += "</div>";
      s01 += '<p class="lead" style="font-size:.83rem;color:var(--ink-3);margin-top:10px">' +
             "实线框是重读音节。先按音标读两遍，再回到拼写上找对应关系。</p>";
    }

    if (D && D.use && D.use.length) {
      s01 += '<div class="use"><h3>用法要点</h3><ol>';
      D.use.forEach(function (u) { s01 += "<li><span>" + u + "</span></li>"; });
      s01 += "</ol></div>";
    }
    push("认识单词", D ? "分层释义" : (w.defs ? w.defs.length + " 个义项" : ""), s01);

    /* 场景联想（仅人工精讲） */
    if (D && D.scenes && D.scenes.length) {
      var s02 = "";
      D.scenes.forEach(function (s) {
        s02 += '<article class="scene">';
        if (s.img) {
          s02 += '<figure class="scene-fig">';
          s02 += '<img src="assets/img/' + encodeURIComponent(s.img) + '.jpg" alt="' +
                 E.esc(s.t) + '" loading="lazy" decoding="async">';
          if (s.cap) s02 += "<figcaption>" + s.cap + "</figcaption>";
          s02 += "</figure>";
        }
        s02 += "<h3>" + E.esc(s.t) + "</h3>";
        s02 += '<p class="en">' + s.en + "</p>";
        s02 += '<p class="zh">' + E.esc(s.zh) + "</p>";
        s02 += '<p class="note">' + s.n + "</p>";
        s02 += "</article>";
      });
      push("场景联想记忆", "看图记用法", s02);
    }

    /* 英英释义（非精讲词才出，避免精讲页过长） */
    if (!D && enr && enr.en && enr.en.length) {
      /* 数据里多条释义可能用字面 \n 连接，先拆开再逐条渲染 */
      var enLines = [];
      enr.en.forEach(function (t) {
        String(t).replace(/\\n/g, "\n").split("\n").forEach(function (x) {
          x = x.trim();
          if (x) enLines.push(x);
        });
      });
      var se = '<div class="endeffs">';
      enLines.slice(0, 6).forEach(function (line) {
        var m = line.match(/^([a-z]{1,5}\.)\s+(.*)$/i);
        var p = m ? m[1] : "";
        var t = m ? m[2] : line;
        se += '<div class="endeff"><span class="p">' + E.esc(p) + '</span><span class="t">' +
              E.esc(t) + "</span></div>";
      });
      se += "</div>";
      se += '<p class="lead" style="font-size:.83rem;color:var(--ink-3);margin-top:14px">' +
            "英文释义来自 WordNet 词义库。考研阅读要求「用英文理解英文」，" +
            "对照中文释义看一遍，能发现直译里丢掉的那部分。</p>";
      push("英英释义", "WordNet", se);
    }

    /* 例句 */
    if (enr && enr.ex && enr.ex.length) {
      var sx = '<div class="exs">';
      var hasZh = false;
      enr.ex.forEach(function (p) {
        sx += '<div class="ex"><p class="en">' + markWord(p[0], p[2] || w.w) + "</p>";
        if (p[1]) { hasZh = true; sx += '<p class="zh">' + E.esc(p[1]) + "</p>"; }
        sx += "</div>";
      });
      sx += "</div>";
      sx += '<p class="lead" style="font-size:.83rem;color:var(--ink-3);margin-top:12px">' +
            (hasZh
              ? "例句取自 Tatoeba 语料库（使用者贡献的真实句子），附中文对照。"
              : "这些句子在语料里没有对应的中文译本，因此只给英文原句——宁可不译，也不机器硬翻。" +
                "句子本身来自 Tatoeba 或 WordNet 例句库。") + "</p>";
      push("例句", hasZh ? "Tatoeba · 附译文" : "英文原句", sx);
    }

    /* 高频搭配（语料统计，人工优先） */
    var COL = window.COLLOC || {};
    if (!(D && D.colloc && D.colloc.length) && COL[w.k] && COL[w.k].length) {
      var sc = '<div class="collo">';
      COL[w.k].forEach(function (p) {
        sc += '<span class="cch">' + E.esc(p[0]) + "<i>" + p[1] + "</i></span>";
      });
      sc += "</div>";
      sc += '<p class="lead" style="font-size:.83rem;color:var(--ink-3);margin-top:12px">' +
            "这些搭配来自 190 万句真实语料的共现统计，括号里是出现该搭配的句子数——" +
            "它们反映实际用法，但不是考试指定的搭配表；精讲词的搭配是人工逐条核对的。</p>";
      push("高频搭配", "语料统计", sc);
    }

    /* 近义词与反义词 */
    if (!D && enr && ((enr.sy && enr.sy.length) || (enr.an && enr.an.length))) {
      function chips(list, cls) {
        var out = "";
        list.forEach(function (x) {
          var t = E.find(x);
          out += t
            ? '<a class="' + cls + '" href="word.html?w=' + encodeURIComponent(t.k) + '">' + E.esc(t.w) + "</a>"
            : '<span class="' + cls + ' is-plain">' + E.esc(x) + "</span>";
        });
        return out;
      }
      var sg = "";
      if (enr.sy && enr.sy.length) {
        sg += '<div class="synrow"><span class="synlab">近义' +
              (enr.p ? "<i>" + E.esc(enr.p) + "</i>" : "") + "</span>" +
              '<div class="wordfam">' + chips(enr.sy, "syn") + "</div></div>";
      }
      if (enr.an && enr.an.length) {
        sg += '<div class="synrow"><span class="synlab">反义</span>' +
              '<div class="wordfam">' + chips(enr.an, "ant") + "</div></div>";
      }
      sg += '<p class="lead" style="font-size:.83rem;color:var(--ink-3);margin-top:12px">' +
            "同义集取自 WordNet：同一义项下可以互换的词。它们<strong>不是完全等义</strong>——" +
            "语域、搭配、程度都有差别，这里只给线索，别当同义词表背。标灰的词不在本书词表内。</p>";
      push("近义词与反义词", "WordNet 同义集", sg);
    }

    /* 高频搭配（人工精讲） */
    if (D && D.colloc && D.colloc.length) {
      var s03 = '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>英语搭配</th><th>中文意思</th></tr></thead><tbody>';
      D.colloc.forEach(function (c) {
        s03 += "<tr><td>" + E.esc(c[0]) + "</td><td>" + E.esc(c[1]) + "</td></tr>";
      });
      s03 += "</tbody></table></div>";
      if (D.collocNote) s03 += '<p class="lead" style="font-size:.85rem;margin-top:12px">' + D.collocNote + "</p>";
      push("高频搭配", "阅读与写作常客", s03);
    }

    /* 近义辨析（人工精讲） */
    if (D && D.confuse && D.confuse.length) {
      var s04 = '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>词</th><th>区别</th></tr></thead><tbody>';
      D.confuse.forEach(function (c) {
        s04 += "<tr><td>" + E.esc(c.w) + "</td><td>" + c.diff + "</td></tr>";
      });
      s04 += "</tbody></table></div>";
      push("近义词与相关词辨析", "", s04);
    }

    /* 词根词缀 */
    var rootHTML = "";
    if (D && D.roots && D.roots.length) {
      rootHTML = '<div class="roots">';
      D.roots.forEach(function (r) {
        rootHTML += '<div class="root"><span class="rpart">' + E.esc(r.p) +
                    '</span><span class="rtxt">' + r.t + "</span></div>";
      });
      rootHTML += "</div>";
      if (D.family && D.family.length) {
        rootHTML += '<div class="wordfam">';
        D.family.forEach(function (f) {
          var t = E.find(f);
          rootHTML += t
            ? '<a href="word.html?w=' + encodeURIComponent(t.k) + '">' + E.esc(t.w) + "</a>"
            : '<a href="words.html" style="opacity:.55">' + E.esc(f) + "</a>";
        });
        rootHTML += "</div>";
      }
    } else if (enr && enr.rt && enr.rt.length) {
      rootHTML = '<div class="roots">';
      enr.rt.forEach(function (r) {
        var form = r.k === "prefix" ? r.f + "-" : (r.k === "suffix" ? "-" + r.f : r.f);
        rootHTML += '<div class="root"><span class="rpart">' + E.esc(form) +
                    '</span><span class="rtxt">' + r.t + "</span></div>";
      });
      rootHTML += "</div>";
      rootHTML += '<p class="lead" style="font-size:.83rem;color:var(--ink-3);margin-top:11px">' +
                  "拆分只在这几个部件能完整拼合时才给出；拼不上的词宁可不讲，不硬拆。</p>";
    }
    if (rootHTML) push("词根词缀记忆", "拆词助记", rootHTML);

    /* 词形与词族 */
    var sf = "";
    if (enr && enr.f) {
      sf += '<div class="forms">';
      ["p", "d", "i", "3", "s", "r", "t"].forEach(function (k) {
        if (enr.f[k]) {
          sf += '<div class="form"><span class="k">' + FORM_LABEL[k] + '</span>' +
                '<span class="v">' + E.esc(enr.f[k]) + "</span></div>";
        }
      });
      sf += "</div>";
    }
    if (enr && enr.fam && enr.fam.length) {
      sf += '<div class="wordfam" style="margin-top:14px">';
      enr.fam.forEach(function (f) {
        var t = E.find(f);
        sf += t
          ? '<a href="word.html?w=' + encodeURIComponent(t.k) + '">' + E.esc(t.w) + "</a>"
          : '<a href="words.html" style="opacity:.55">' + E.esc(f) + "</a>";
      });
      sf += "</div>";
      sf += '<p class="lead" style="font-size:.83rem;color:var(--ink-3);margin-top:10px">' +
            "上排是这个词的各种变形，下排是同根词——背一个能带出一串。</p>";
    }
    if (sf) push("词形与词族", "变化形式 · 同根词", sf);

    /* 考频定位 */
    if (enr && (enr.t || enr.c || enr.o || enr.b || enr.q)) {
      var sfq = '<div class="badges">';
      if (enr.o) sfq += '<span class="badge hot">牛津 3000 核心词</span>';
      ORDER.forEach(function (k, i) {
        if (enr.t && enr.t.indexOf(k) >= 0 && i < 6) {
          sfq += '<span class="badge' + (k === "ky" ? " hot" : "") + '">' + TAGMAP[k] + "</span>";
        }
      });
      sfq += "</div>";
      if (enr.c) {
        var stars = "";
        for (var st = 0; st < 5; st++) stars += st < enr.c ? "★" : "☆";
        sfq += '<p class="freqline">柯林斯星级 <b>' + stars + "</b>" +
               (enr.b ? "　·　BNC 词频第 <b>" + enr.b + "</b> 位" : "") +
               (enr.q ? "　·　当代语料第 <b>" + enr.q + "</b> 位" : "") + "</p>";
      }
      push("考频定位", "这个词有多重要", sfq);
    }

    /* 互动测试 */
    var qs = (D && D.quiz && D.quiz.length) ? D.quiz : E.autoQuiz(w, enr);
    if (qs.length) {
      var sq = E.quizHTML(qs, QP);
      sq += '<p class="lead" style="font-size:.82rem;color:var(--ink-3);margin-top:14px">' +
            "选完即时批改；每题的解析都会说明为什么，而不只是给答案。</p>";
      push("互动测试", qs.length + " 题 · 即时批改", sq);
    }

    /* ---------------- 渲染 ---------------- */
    h += secs.map(function (s, i) {
      var no = ("0" + (i + 1)).slice(-2);
      return '<section class="sec"><div class="sec-h"><span class="no">' + no + "</span><h2>" +
             s.t + "</h2>" + (s.n ? '<span class="note">' + s.n + "</span>" : "") + "</div>" +
             s.h + "</section>";
    }).join("");

    /* 配图署名 */
    var CR = window.IMGCREDITS || {};
    var used = [], creds = [];
    if (D && D.scenes) D.scenes.forEach(function (s) { if (s.img) used.push(s.img); });
    used.forEach(function (s) { var c = CR[s]; if (c && creds.indexOf(c.line) < 0) creds.push(c.line); });
    if (creds.length) {
      h += '<p class="credits"><b>配图来源</b>　Wikimedia Commons（CC0 / CC BY / CC BY-SA）。' +
           creds.join("；") + "。图片仅用于词义场景说明。</p>";
    }

    return h;
  }

  /* 朗读：一次绑定，供任意数量的词条使用 */
  function speak(word) {
    if (!("speechSynthesis" in window)) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(word);
      u.lang = "en-US";
      u.rate = 0.92;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  function bindSpeak(root) {
    (root || document).addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".spk") : null;
      if (!b) return;
      speak(b.getAttribute("data-say") || "");
    });
    (root || document).addEventListener("keydown", function (e) {
      var b = e.target.closest ? e.target.closest(".spk") : null;
      if (!b) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        speak(b.getAttribute("data-say") || "");
      }
    });
  }

  window.ENTRY = { render: render, speak: speak, bindSpeak: bindSpeak };
})();
