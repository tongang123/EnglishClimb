/* Views: Grammar */
(function () {
  "use strict";
  var A = window.App, V = A.Views, esc = A.esc;
  var attempts = {}; // topicId -> { answers: { exIndex: pickedOption } }

  window.addEventListener("efz:reset", function () { attempts = {}; });

  function findTopic(id) {
    var list = window.GRAMMAR || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  V.grammar = function (el, topicId) {
    if (topicId) { renderTopic(el, topicId); return; }
    renderList(el);
  };

  /* ================= LIST ================= */
  function renderList(el) {
    var all = window.GRAMMAR || [];
    var lv = A.currentLevel();
    var topics = A.grammarFor(lv);
    var passedCount = A.passedTopics(topics).length, total = topics.length;
    var levelName = lv === "all" ? "All levels" : lv + " · " + ((window.LEVELS || []).filter(function (L) { return L.id === lv; })[0] || {}).name;

    var html =
      '<div class="page-head">' +
        '<div class="eyebrow">The rules, made simple · A0 → C2</div>' +
        '<h1>Grammar</h1>' +
        '<p>Each topic explains one rule in plain English with a form table, a deeper explanation, common mistakes, examples you can listen to, and 10 practice questions to check your understanding.</p>' +
      '</div>' +
      A.levelBar() +
      '<div class="card" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px">' +
        '<div style="flex:1;min-width:200px"><div style="font-weight:700;margin-bottom:6px">' + passedCount + ' of ' + total + ' topics passed <span class="muted" style="font-weight:400">· ' + esc(levelName) + '</span></div>' +
        '<div class="bar" style="max-width:none"><div class="bar-fill" style="width:' + A.pct(passedCount, total) + '%"></div></div></div>' +
        '<span class="tag tag-orange">Pass = 60% or more correct</span>' +
      '</div>' +
      (topics.length ? '<div class="grid grid-2">' +
        topics.map(function (g) {
          var s = A.state.grammar[g.id];
          var passed = s && s.total && s.correct / s.total >= 0.6;
          var badge = !s ? '<span class="tag tag-gray">Not tried yet</span>'
            : passed ? '<span class="tag tag-green">✓ Passed · ' + s.correct + '/' + s.total + '</span>'
            : '<span class="tag tag-orange">Best ' + s.correct + '/' + s.total + ' · try again</span>';
          return '<a class="topic-card" href="#/grammar/' + g.id + '">' +
            '<div class="topic-ico" style="background:' + g.color + '">' + g.icon + '</div>' +
            '<div style="flex:1;min-width:0">' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px"><span class="tag">Topic ' + (all.indexOf(g) + 1) + '</span><span class="tag tag-yellow">' + esc(g.level) + '</span>' + (g.tag === "Very important" ? '<span class="tag tag-orange">⭐ ' + esc(g.tag) + '</span>' : "") + '<span class="tag tag-green">' + ((g.exercises || []).length) + ' exercises</span></div>' +
              '<h3>' + esc(g.title) + '</h3>' +
              '<p>' + esc(g.summary) + '</p>' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' + badge + '<span style="margin-left:auto;font-size:13px;font-weight:700;color:var(--primary)">Open →</span></div>' +
            '</div>' +
          '</a>';
        }).join("") +
      '</div>' : '<div class="card empty-state"><h2>No grammar topics at this level yet</h2><p class="muted">Choose another level above, or switch to “All levels”.</p></div>') +
      '<div class="tip-box"><strong>💡 How to study a topic:</strong> Read the rule, listen to every example and say it out loud, then answer the questions. If you get one wrong, read the explanation — it tells you why.</div>';

    el.innerHTML = html;
  }

  /* ================= DETAIL ================= */
  function renderTopic(el, id) {
    var g = findTopic(id);
    if (!g) {
      el.innerHTML = '<a class="back-link" href="#/grammar">← All topics</a><div class="card"><h2>Topic not found</h2><a class="btn" href="#/grammar">Back to grammar</a></div>';
      return;
    }
    var att = attempts[g.id];
    if (!att) att = attempts[g.id] = { answers: {} };

    var exs = g.exercises || [];
    var answeredCount = 0, correctCount = 0;
    exs.forEach(function (ex, i) {
      if (att.answers.hasOwnProperty(i)) {
        answeredCount++;
        if (att.answers[i] === ex.answer) correctCount++;
      }
    });
    var allDone = answeredCount === exs.length;

    /* Save best score once everything is answered */
    if (allDone) {
      var prev = A.state.grammar[g.id];
      if (!prev || correctCount > prev.correct) {
        A.state.grammar[g.id] = { correct: correctCount, total: exs.length };
        A.save();
      }
    }

    var exHtml = exs.map(function (ex, i) {
      var picked = att.answers[i];
      var has = picked !== undefined;
      var opts = ex.options.map(function (opt, oi) {
        var cls = "ex-opt";
        if (has) {
          if (oi === ex.answer) cls += " correct";
          else if (oi === picked) cls += " wrong";
        }
        return '<button class="' + cls + '" type="button" data-ex="' + i + '" data-opt="' + oi + '"' + (has ? " disabled" : "") + '>' + esc(opt) + '</button>';
      }).join("");
      var fb = "";
      if (has) {
        var ok = picked === ex.answer;
        fb = '<div class="ex-feedback show ' + (ok ? "ok" : "no") + '">' + (ok ? "✓ Correct! " : "✗ Not quite. Correct answer: “" + esc(ex.options[ex.answer]) + "”. ") + esc(ex.why || "") + '</div>';
      }
      return '<div class="exercise">' +
        '<div class="eq">' + (i + 1) + '. ' + esc(ex.q) + (ex.hint ? '<small>' + esc(ex.hint) + '</small>' : "") + '</div>' +
        '<div class="ex-opts">' + opts + '</div>' +
        fb +
      '</div>';
    }).join("");

    var scorePill = answeredCount
      ? '<span class="progress-pill">Score: ' + correctCount + ' / ' + exs.length + '</span>'
      : '<span class="progress-pill">' + exs.length + ' practice questions</span>';

    var tableHtml = "";
    if (g.table && g.table.length) {
      tableHtml = '<div class="block"><h2>📋 Form &amp; structure</h2>' +
        '<p class="muted" style="margin-top:0;font-size:14.5px">Use this table as a quick map: how to build each form, and an example to listen to.</p>' +
        '<div class="g-table-wrap"><table class="g-table"><thead><tr><th>Form</th><th>How to build it</th><th>Example</th></tr></thead><tbody>' +
        g.table.map(function (row) {
          return '<tr><td>' + esc(row.form) + '</td><td>' + esc(row.rule) + '</td><td>' + esc(row.example) + '</td></tr>';
        }).join("") +
        '</tbody></table></div></div>';
    }

    var detailHtml = "";
    if (g.detail) {
      detailHtml = '<div class="block detail-block"><h2>🔍 Go deeper</h2>' + g.detail + '</div>';
    }

    var mistakesHtml = "";
    if (g.mistakes && g.mistakes.length) {
      mistakesHtml = '<div class="block"><h2>⚠️ Common mistakes — and how to fix them</h2>' +
        '<div class="mistake-list">' +
        g.mistakes.map(function (m) {
          return '<div class="mistake">' +
            '<div class="m-line"><span class="lbl lbl-x">✗ Wrong</span><span class="bad">' + esc(m.wrong) + '</span></div>' +
            '<div class="m-line"><span class="lbl lbl-v">✓ Right</span><span class="good">' + esc(m.right) + '</span></div>' +
            (m.why ? '<small>' + esc(m.why) + '</small>' : "") +
          '</div>';
        }).join("") +
        '</div></div>';
    }

    var jumpHtml = (g.table || g.detail || (g.mistakes && g.mistakes.length))
      ? '<div class="lesson-actions" style="margin-top:4px;margin-bottom:18px"><button class="btn btn-sm btn-ghost" id="jumpPractice" type="button">✍️ Jump to the ' + exs.length + ' practice questions</button>' +
        '<span class="muted" style="font-size:13px">Read the rule → study the table → go deeper → avoid the mistakes → practise.</span></div>'
      : "";

    var resultHtml = "";
    if (allDone) {
      var passed = correctCount / exs.length >= 0.6;
      var msg = passed
        ? (correctCount === exs.length ? "Perfect! You mastered “" + g.title + "”. 🏆" : "Well done! You passed this topic. 🌟")
        : "Almost there! Read the rule again, then press “Try again”.";
      resultHtml =
        '<div class="grammar-score">' +
          '<div><strong>' + (passed ? "✓ Topic passed" : "Keep practising") + '</strong><br><span class="muted" style="font-size:14px">' + esc(msg) + '</span></div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
            '<button class="btn btn-ghost" id="retryEx" type="button">Try again 🔁</button>' +
            '<a class="btn" href="#/grammar">All topics →</a>' +
          '</div>' +
        '</div>';
    }

    el.innerHTML =
      '<div class="lesson-view">' +
        '<a class="back-link" href="#/grammar">← All grammar topics</a>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' +
          '<span class="tag tag-yellow">' + esc(g.level) + '</span>' +
          '<span class="tag">' + esc(g.icon) + ' Grammar</span>' +
          (g.tag === "Very important" ? '<span class="tag tag-orange">⭐ ' + esc(g.tag) + '</span>' : "") +
        '</div>' +
        '<h1>' + g.icon + ' ' + esc(g.title) + '</h1>' +
        '<p class="lesson-intro">' + esc(g.summary) + '</p>' +

        '<div class="block"><h2>📘 The rule</h2>' + g.rules + '</div>' +
        tableHtml +
        detailHtml +
        '<div class="block"><h2>🗨️ Examples — listen and repeat</h2>' + A.renderExamples(g.examples, "example") + '</div>' +
        mistakesHtml +
        jumpHtml +
        '<div class="block" id="practice" style="background:transparent;border:none;box-shadow:none;padding:0;margin-top:24px">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">' +
            '<h2 style="margin:0;font-size:21px">✍️ Practice — ' + exs.length + ' questions</h2>' + scorePill +
          '</div>' +
          exHtml +
          resultHtml +
        '</div>' +
      '</div>';

    var btns = el.querySelectorAll(".ex-opt");
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener("click", function () {
        var ei = Number(this.getAttribute("data-ex"));
        var oi = Number(this.getAttribute("data-opt"));
        if (att.answers.hasOwnProperty(ei)) return;
        att.answers[ei] = oi;
        renderTopic(el, g.id);
      });
    }
    var retry = document.getElementById("retryEx");
    if (retry) retry.addEventListener("click", function () {
      delete attempts[g.id];
      renderTopic(el, g.id);
    });
    var jump = document.getElementById("jumpPractice");
    if (jump) jump.addEventListener("click", function () {
      var p = document.getElementById("practice");
      if (p && p.scrollIntoView) p.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
})();
