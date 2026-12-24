/* Views: Reading Book */
(function () {
  "use strict";
  var A = window.App, V = A.Views, esc = A.esc;
  var reader = { id: null, answers: {} };

  window.addEventListener("efz:reset", function () { reader = { id: null, answers: {} }; });

  function findChapter(id) {
    var list = window.BOOK || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  V.book = function (el, chapterId) {
    if (chapterId) { renderReader(el, chapterId); return; }
    renderList(el);
  };

  /* ================= LIST ================= */
  function renderList(el) {
    var all = window.BOOK || [];
    var lv = A.currentLevel();
    var chapters = A.bookFor(lv);
    var done = chapters.filter(function (c) { return !!A.state.book[c.id]; }).length, total = chapters.length;
    var levelName = lv === "all" ? "All levels" : lv + " · " + ((window.LEVELS || []).filter(function (L) { return L.id === lv; })[0] || {}).name;

    var html =
      '<section class="book-cover">' +
        '<div class="bc-ico">📖</div>' +
        '<div style="flex:1;min-width:220px">' +
          '<h1>The English from Zero Book</h1>' +
          '<p>' + (window.BOOK || []).length + ' stories, dialogues and articles written with the words you learn in the lessons — from A0 (first sentences) to C2 (literary style). Read them slowly, listen to them, and answer the questions at the end of each chapter.</p>' +
        '</div>' +
      '</section>' +
      A.levelBar() +
      '<div class="card" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px">' +
        '<div style="flex:1;min-width:200px"><div style="font-weight:700;margin-bottom:6px">' + done + ' of ' + total + ' chapters read <span class="muted" style="font-weight:400">· ' + esc(levelName) + '</span></div>' +
        '<div class="bar" style="max-width:none"><div class="bar-fill" style="width:' + A.pct(done, total) + '%"></div></div></div>' +
        '<span class="tag tag-yellow">💡 Tip: click the yellow words to hear them</span>' +
      '</div>' +
      (chapters.length ? '<div class="chapter-list">' +
        chapters.map(function (c) {
          var read = !!A.state.book[c.id];
          return '<a class="chapter-row" href="#/book/' + c.id + '">' +
            '<div class="ch-ico">' + c.icon + '</div>' +
            '<div style="min-width:0;flex:1">' +
              '<h3>Chapter ' + (all.indexOf(c) + 1) + ': ' + esc(c.title) + '</h3>' +
              '<p>' + esc(c.summary) + '</p>' +
              '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap"><span class="tag tag-yellow">' + esc(c.level) + '</span><span class="tag tag-gray">~' + ((c.pages || 1) + 1) + ' min read</span></div>' +
            '</div>' +
            '<span class="read-state tag ' + (read ? "tag-green" : "tag-gray") + '">' + (read ? "✓ Read" : "Read →") + '</span>' +
          '</a>';
        }).join("") +
      '</div>' : '<div class="card empty-state"><h2>No chapters at this level yet</h2><p class="muted">Choose another level above, or switch to “All levels”.</p></div>') +
      '<div class="tip-box"><strong>💡 How to read a chapter:</strong> First, press <em>“Read the story aloud”</em> and just listen. Second, read the story yourself and click any yellow word to hear it. Third, check “Words in this story”, then answer the questions.</div>';

    el.innerHTML = html;
  }

  /* ================= READER ================= */
  function highlight(text, vocab) {
    var map = {};
    vocab.forEach(function (v) { map[v.w.toLowerCase()] = v.m; });
    var keys = Object.keys(map).sort(function (a, b) { return b.length - a.length; });
    if (!keys.length) return esc(text);
    var re = new RegExp("\\b(" + keys.map(function (k) {
      return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("|") + ")\\b", "gi");
    return esc(text).replace(re, function (m) {
      var meaning = map[m.toLowerCase()];
      return '<span class="word-chip" title="' + esc(meaning) + '" data-speak="' + esc(m) + '">' + m + '</span>';
    });
  }

  function renderReader(el, id) {
    var chapters = window.BOOK || [];
    var idx = -1;
    for (var i = 0; i < chapters.length; i++) if (chapters[i].id === id) { idx = i; break; }
    if (idx === -1) {
      el.innerHTML = '<a class="back-link" href="#/book">← All chapters</a><div class="card"><h2>Chapter not found</h2><a class="btn" href="#/book">Back to the book</a></div>';
      return;
    }
    var c = chapters[idx];
    if (reader.id !== c.id) reader = { id: c.id, answers: {} };
    var read = !!A.state.book[c.id];
    var prev = chapters[idx - 1], next = chapters[idx + 1];

    var storyText = c.lines.map(function (l) { return (l.who ? l.who + " says: " : "") + l.text; }).join(" ");

    var linesHtml = c.lines.map(function (l) {
      var body = highlight(l.text, c.vocab || []);
      return l.who
        ? '<p class="line dialog"><b>' + esc(l.who) + ':</b> ' + body + '</p>'
        : '<p class="line">' + body + '</p>';
    }).join("");

    var vocabHtml = (c.vocab || []).map(function (v) {
      return '<div class="phrase"><div class="q"><b>' + esc(v.w) + '</b><span>' + esc(v.m) + '</span></div>' + A.speakBtn(v.w, "", v.w) + '</div>';
    }).join("");

    var quiz = c.quiz || [];
    var answered = 0, correct = 0;
    quiz.forEach(function (q, qi) {
      if (reader.answers.hasOwnProperty(qi)) {
        answered++;
        if (reader.answers[qi] === q.answer) correct++;
      }
    });

    var quizHtml = quiz.map(function (q, qi) {
      var picked = reader.answers[qi], has = picked !== undefined;
      var opts = q.options.map(function (opt, oi) {
        var cls = "ex-opt";
        if (has) {
          if (oi === q.answer) cls += " correct";
          else if (oi === picked) cls += " wrong";
        }
        return '<button class="' + cls + '" type="button" data-q="' + qi + '" data-opt="' + oi + '"' + (has ? " disabled" : "") + '>' + esc(opt) + '</button>';
      }).join("");
      var fb = "";
      if (has) {
        var ok = picked === q.answer;
        fb = '<div class="ex-feedback show ' + (ok ? "ok" : "no") + '">' + (ok ? "✓ Correct! " : "✗ Not quite. ") + esc(q.why || "") + '</div>';
      }
      return '<div class="exercise">' +
        '<div class="eq">' + (qi + 1) + '. ' + esc(q.q) + '</div>' +
        '<div class="ex-opts">' + opts + '</div>' + fb +
      '</div>';
    }).join("");

    var quizNote = answered === quiz.length && quiz.length
      ? '<p class="complete-note" style="margin-top:10px">You answered ' + correct + ' of ' + quiz.length + ' questions correctly. ' + (correct === quiz.length ? "Perfect! 🏆" : "Re-read the story if you want to try again.") + '</p>'
      : "";

    el.innerHTML =
      '<div class="reader">' +
        '<a class="back-link" href="#/book">← All chapters</a>' +
        '<div class="reader-head">' +
          '<span class="ch-badge">' + c.icon + '</span>' +
          '<div style="flex:1;min-width:200px">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px"><span class="tag tag-yellow">Chapter ' + (idx + 1) + '</span><span class="tag">' + esc(c.level) + '</span>' + (read ? '<span class="tag tag-green">✓ Read</span>' : "") + '</div>' +
            '<h1>' + esc(c.title) + '</h1>' +
          '</div>' +
        '</div>' +
        '<p class="lesson-intro">' + esc(c.summary) + '</p>' +

        '<div class="reader-page">' + linesHtml +
          '<div class="reader-tools">' +
            '<button class="btn btn-ghost btn-sm speak-btn" type="button" data-speak="' + esc(storyText) + '">🔊 Read the story aloud</button>' +
            '<span class="muted">Click any yellow word to hear it. Hover or tap the word list below for the meaning.</span>' +
          '</div>' +
        '</div>' +

        '<div class="block"><h2>🔤 Words in this story</h2><div class="grid grid-2" style="gap:8px">' + vocabHtml + '</div></div>' +

        '<div class="block" style="background:transparent;border:none;box-shadow:none;padding:0;margin-top:22px">' +
          '<h2 style="margin-bottom:12px">✅ Check your understanding</h2>' +
          quizHtml + quizNote +
        '</div>' +

        '<div class="reader-actions">' +
          (read
            ? '<button class="btn btn-green" id="toggleRead" type="button">✓ Chapter read — click to unmark</button>'
            : '<button class="btn btn-lg" id="toggleRead" type="button">Mark chapter as read ✓</button>') +
          (prev ? '<a class="btn btn-ghost" href="#/book/' + prev.id + '">← ' + esc(prev.title) + '</a>' : "") +
          (next ? '<a class="btn btn-ghost" href="#/book/' + next.id + '">' + esc(next.title) + ' →</a>' : '<a class="btn btn-accent" href="#/grammar">Go to Grammar →</a>') +
        '</div>' +
      '</div>';

    var qbtns = el.querySelectorAll("[data-q]");
    for (var b = 0; b < qbtns.length; b++) {
      qbtns[b].addEventListener("click", function () {
        var qi = Number(this.getAttribute("data-q")), oi = Number(this.getAttribute("data-opt"));
        if (reader.answers.hasOwnProperty(qi)) return;
        reader.answers[qi] = oi;
        var y = window.scrollY;
        renderReader(el, c.id);
        window.scrollTo(0, y);
      });
    }
    var tr = document.getElementById("toggleRead");
    if (tr) tr.addEventListener("click", function () {
      if (A.state.book[c.id]) {
        delete A.state.book[c.id];
        A.toast("Chapter marked as not read.");
      } else {
        A.state.book[c.id] = true;
        A.toast("Chapter complete! Great reading 📖");
      }
      A.save();
      var y = window.scrollY;
      renderReader(el, c.id);
      window.scrollTo(0, y);
    });
  }
})();
