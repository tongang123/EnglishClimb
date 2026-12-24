/* Core: state, helpers, speech, router */
(function () {
  "use strict";

  var KEY = "english-from-zero-v1";
  var DEFAULT_STATE = { lessons: {}, words: {}, grammar: {}, book: {}, quizBest: {}, level: "all" };
  var Views = {};

  function loadState() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        lessons: raw.lessons || {},
        words: raw.words || {},
        grammar: raw.grammar || {},
        book: raw.book || {},
        quizBest: raw.quizBest || {},
        level: raw.level || "all"
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  var state = loadState();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage may be blocked */ }
    refreshChrome();
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- Speech ---------- */
  var voicesReady = false;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    var voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    var en = voices.filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
    var preferred = ["Google US English", "Microsoft Aria", "Microsoft Zira", "Samantha", "Microsoft Jenny", "Google UK English Female"];
    for (var i = 0; i < preferred.length; i++) {
      for (var j = 0; j < en.length; j++) {
        if (en[j].name.indexOf(preferred[i]) !== -1) return en[j];
      }
    }
    for (var k = 0; k < en.length; k++) if (/en[-_]US/i.test(en[k].lang)) return en[k];
    return en[0] || null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = function () { voicesReady = true; };
    window.speechSynthesis.getVoices();
  }

  function speak(text, btn, rate) {
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) {
      toast("Sorry, your browser cannot read aloud. Try Chrome or Edge.");
      return;
    }
    var synth = window.speechSynthesis;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(String(text).replace(/[—–]/g, ", "));
    u.lang = "en-US";
    u.rate = (rate && rate > 0) ? rate : 0.88;
    u.pitch = 1;
    var v = pickVoice();
    if (v) u.voice = v;
    if (btn) {
      var prev = document.querySelectorAll(".speaking");
      for (var i = 0; i < prev.length; i++) prev[i].classList.remove("speaking");
      btn.classList.add("speaking");
      u.onend = u.onerror = function () { btn.classList.remove("speaking"); };
    }
    synth.speak(u);
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }

  /* ---------- Progress math ---------- */
  function eachWord(fn) {
    (window.VOCAB || []).forEach(function (cat) {
      cat.words.forEach(function (w, i) { fn(cat, w, i, cat.id + ":" + i); });
    });
  }
  function wordsTotal() { var n = 0; eachWord(function () { n++; }); return n; }
  function wordsKnown() {
    var n = 0; eachWord(function (c, w, i, key) { if (state.words[key]) n++; }); return n;
  }
  function lessonsTotal() { return (window.LESSONS || []).length; }
  function lessonsDone() { return (window.LESSONS || []).filter(function (l) { return state.lessons[l.id]; }).length; }
  function grammarTotal() { return (window.GRAMMAR || []).length; }
  function grammarDone() {
    return (window.GRAMMAR || []).filter(function (g) {
      var s = state.grammar[g.id];
      return s && s.total && s.correct / s.total >= 0.6;
    }).length;
  }
  function bookTotal() { return (window.BOOK || []).length; }
  function bookDone() { return (window.BOOK || []).filter(function (c) { return state.book[c.id]; }).length; }

  function overallProgress() {
    var lt = lessonsTotal(), wt = wordsTotal(), gt = grammarTotal(), bt = bookTotal();
    var p = 0;
    if (lt) p += (lessonsDone() / lt) * 30;
    if (wt) p += (wordsKnown() / wt) * 25;
    if (gt) p += (grammarDone() / gt) * 25;
    if (bt) p += (bookDone() / bt) * 20;
    return Math.round(p);
  }

  /* ---------- CEFR level helpers ---------- */
  function levelOf(item) { return (item && item.level) || "A1"; }
  function currentLevel() { return state.level || "all"; }
  function byLevel(list, id) {
    return (list || []).filter(function (x) { return id === "all" || levelOf(x) === id; });
  }
  function lessonsFor(id) { return byLevel(window.LESSONS || [], id); }
  function vocabFor(id) { return byLevel(window.VOCAB || [], id); }
  function grammarFor(id) { return byLevel(window.GRAMMAR || [], id); }
  function bookFor(id) { return byLevel(window.BOOK || [], id); }

  function vocabCount(cats) {
    var total = 0, known = 0;
    (cats || []).forEach(function (c) {
      c.words.forEach(function (w, i) { total++; if (state.words[c.id + ":" + i]) known++; });
    });
    return { known: known, total: total };
  }
  function passedTopics(list) {
    return (list || []).filter(function (g) {
      var s = state.grammar[g.id];
      return s && s.total && s.correct / s.total >= 0.6;
    });
  }

  /* Progress for one CEFR level (or "all"), weighted by what that level contains. */
  function levelStats(id) {
    var ls = lessonsFor(id), cs = vocabFor(id), gs = grammarFor(id), bs = bookFor(id);
    var lDone = ls.filter(function (l) { return state.lessons[l.id]; }).length;
    var wc = vocabCount(cs);
    var gDone = passedTopics(gs).length;
    var bDone = bs.filter(function (b) { return state.book[b.id]; }).length;
    var wsum = 0, pts = 0;
    if (ls.length) { wsum += 35; pts += (lDone / ls.length) * 35; }
    if (wc.total) { wsum += 25; pts += (wc.known / wc.total) * 25; }
    if (gs.length) { wsum += 20; pts += (gDone / gs.length) * 20; }
    if (bs.length) { wsum += 20; pts += (bDone / bs.length) * 20; }
    return {
      level: id, pct: wsum ? Math.round((pts / wsum) * 100) : 0,
      lDone: lDone, lTotal: ls.length, wKnown: wc.known, wTotal: wc.total,
      gDone: gDone, gTotal: gs.length, bDone: bDone, bTotal: bs.length
    };
  }

  function levelBar() {
    var lv = currentLevel();
    var html = '<button type="button" class="level-chip' + (lv === "all" ? " active" : "") + '" data-level-chip="all" aria-pressed="' + (lv === "all") + '">All levels</button>';
    (window.LEVELS || []).forEach(function (L) {
      var on = lv === L.id;
      html += '<button type="button" class="level-chip' + (on ? " active" : "") + '" data-level-chip="' + L.id + '" aria-pressed="' + on + '"><b>' + L.id + '</b> ' + esc(L.name) + '</button>';
    });
    return '<div class="level-bar" role="group" aria-label="Choose CEFR level">' + html + '</div>';
  }

  /* ---------- Chrome (sidebar, topbar, daily word) ---------- */
  function dailyWord() {
    var all = [];
    eachWord(function (cat, w, i, key) { all.push({ cat: cat, w: w, key: key }); });
    if (!all.length) return null;
    var days = Math.floor(Date.now() / 86400000);
    return all[days % all.length];
  }

  function refreshChrome() {
    var pct = overallProgress();
    var fill = document.getElementById("topBarFill");
    var label = document.getElementById("topBarPct");
    if (fill) fill.style.width = pct + "%";
    if (label) label.textContent = pct + "%";

    var dw = dailyWord();
    if (dw) {
      var wEl = document.getElementById("dailyWord");
      var tEl = document.getElementById("dailyTr");
      var sBtn = document.getElementById("dailySpeak");
      if (wEl) wEl.textContent = dw.w.emoji + " " + dw.w.en;
      if (tEl) tEl.textContent = dw.w.meaning;
      if (sBtn) sBtn.setAttribute("data-speak", dw.w.en);
    }
  }

  function updateNav(name) {
    var links = document.querySelectorAll("#mainNav a");
    for (var i = 0; i < links.length; i++) {
      var r = links[i].getAttribute("data-route");
      links[i].classList.toggle("active", r === name || (name === "" && r === "home"));
    }
  }

  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("overlay");
  function openSidebar() {
    if (sidebar) sidebar.classList.add("open");
    if (overlay) overlay.classList.add("show");
  }
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
  }

  /* ---------- Router ---------- */
  var viewEl = document.getElementById("app");

  function parseHash() {
    var raw = (location.hash || "#/home").replace(/^#\/?/, "");
    var parts = raw.split("/").filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return { name: parts[0] || "home", param: parts[1] || null, extra: parts[2] || null };
  }

  function route() {
    var r = parseHash();
    var view = Views[r.name] || Views.home;
    App.current = r;
    closeSidebar();
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    window.scrollTo(0, 0);
    if (!viewEl) return;
    viewEl.innerHTML = "";
    try {
      view(viewEl, r.param, r.extra);
    } catch (err) {
      if (window.console) console.error(err);
      viewEl.innerHTML = '<div class="card"><h2>Something went wrong</h2><p>Please reload the page and try again.</p></div>';
    }
    updateNav(r.name === "home" ? "" : r.name);
    refreshChrome();
  }

  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  /* ---------- Global events ---------- */
  document.addEventListener("click", function (e) {
    var sp = e.target.closest ? e.target.closest("[data-speak]") : null;
    if (sp) {
      e.preventDefault();
      var rate = parseFloat(sp.getAttribute("data-speak-rate"));
      speak(sp.getAttribute("data-speak"), sp, rate || undefined);
      return;
    }
    var chip = e.target.closest ? e.target.closest("[data-level-chip]") : null;
    if (chip) {
      state.level = chip.getAttribute("data-level-chip");
      save();
      route();
      return;
    }
    var setLv = e.target.closest ? e.target.closest("[data-set-level]") : null;
    if (setLv) {
      e.preventDefault();
      state.level = setLv.getAttribute("data-set-level");
      save();
      go("#/lessons");
    }
  });

  window.addEventListener("hashchange", route);
  window.addEventListener("DOMContentLoaded", function () {
    var menuBtn = document.getElementById("menuBtn");
    var closeBtn = document.getElementById("sidebarClose");
    var resetBtn = document.getElementById("resetBtn");
    if (menuBtn) menuBtn.addEventListener("click", openSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
    if (overlay) overlay.addEventListener("click", closeSidebar);
    if (resetBtn) resetBtn.addEventListener("click", function () {
      if (window.confirm("Reset all your progress? This cannot be undone.")) {
        var fresh = JSON.parse(JSON.stringify(DEFAULT_STATE));
        Object.keys(state).forEach(function (k) { state[k] = fresh[k]; });
        save();
        window.dispatchEvent(new Event("efz:reset"));
        toast("Progress cleared. A fresh start!");
        route();
      }
    });
    route();
  });

  /* ---------- Shared HTML helpers ---------- */
  function speakBtn(text, extraClass, label) {
    return '<button class="icon-btn speak-btn ' + (extraClass || "") + '" type="button" data-speak="' + esc(text) + '" aria-label="Listen' + (label ? ": " + esc(label) : "") + '">🔊</button>';
  }

  function renderExamples(items, cls) {
    var isExample = cls === "example";
    return '<div class="' + (isExample ? "example-list" : "phrase-list") + '">' + items.map(function (it) {
      return '<div class="' + (isExample ? "example" : "phrase") + '">' +
        '<div class="' + (isExample ? "ex-text" : "q") + '"><b' + (isExample ? ' class="ex-en"' : "") + '>' + esc(it.en) + '</b>' +
        (it.note ? '<span class="' + (isExample ? "ex-note" : "") + '">' + esc(it.note) + '</span>' : "") +
        '</div>' + speakBtn(it.en, "", it.en) + '</div>';
    }).join("") + '</div>';
  }

  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  window.App = {
    state: state,
    save: save,
    esc: esc,
    speak: speak,
    toast: toast,
    go: go,
    route: route,
    refreshChrome: refreshChrome,
    overallProgress: overallProgress,
    eachWord: eachWord,
    wordsTotal: wordsTotal,
    wordsKnown: wordsKnown,
    lessonsTotal: lessonsTotal,
    lessonsDone: lessonsDone,
    grammarTotal: grammarTotal,
    grammarDone: grammarDone,
    bookTotal: bookTotal,
    bookDone: bookDone,
    pct: pct,
    levelOf: levelOf,
    currentLevel: currentLevel,
    byLevel: byLevel,
    lessonsFor: lessonsFor,
    vocabFor: vocabFor,
    grammarFor: grammarFor,
    bookFor: bookFor,
    vocabCount: vocabCount,
    passedTopics: passedTopics,
    levelStats: levelStats,
    levelBar: levelBar,
    speakBtn: speakBtn,
    renderExamples: renderExamples,
    Views: Views
  };
})();
