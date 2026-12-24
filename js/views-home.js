/* Views: Home + Easy Lessons */
(function () {
  "use strict";
  var A = window.App, V = A.Views, esc = A.esc;

  /* ================= HOME ================= */
  V.home = function (el) {
    var lessons = window.LESSONS || [], vocab = window.VOCAB || [], grammar = window.GRAMMAR || [], book = window.BOOK || [];
    var nextLesson = lessons.filter(function (l) { return !A.state.lessons[l.id]; })[0] || lessons[0];
    var nextWordCat = vocab.filter(function (c) {
      return c.words.some(function (w, i) { return !A.state.words[c.id + ":" + i]; });
    })[0] || vocab[0];
    var pct = A.overallProgress();

    var paths = [
      {
        route: "#/lessons", ico: "🌱", bg: "#e7e7ff", title: "Easy Lessons",
        desc: "10 short lessons from the alphabet to your first real conversations.",
        done: A.lessonsDone(), total: A.lessonsTotal(), color: "#5b5bd6", cta: "Open lessons"
      },
      {
        route: "#/vocab", ico: "🗂️", bg: "#dff7ec", title: "Vocabulary",
        desc: "Flashcards with pictures, pronunciation and simple meanings.",
        done: A.wordsKnown(), total: A.wordsTotal(), color: "#16a36a", cta: "Learn words"
      },
      {
        route: "#/grammar", ico: "🧩", bg: "#fff0e8", title: "Grammar",
        desc: "The rules of English in plain language, with quick exercises.",
        done: A.grammarDone(), total: A.grammarTotal(), color: "#ff8a5b", cta: "Study grammar"
      },
      {
        route: "#/book", ico: "📖", bg: "#fff6d9", title: "Reading Book",
        desc: "Six easy stories and dialogues. Read, listen and answer questions.",
        done: A.bookDone(), total: A.bookTotal(), color: "#f5b301", cta: "Start reading"
      }
    ];

    var html =
      '<section class="hero">' +
        '<div class="eyebrow" style="color:#d9d6ff">Free English course · Level 0 → A2</div>' +
        '<h1>Learn English from zero, one small step at a time.</h1>' +
        '<p>Short lessons, picture flashcards, simple grammar and easy stories. Listen to every word, repeat it out loud, and watch your progress grow.</p>' +
        '<div class="hero-actions">' +
          (nextLesson ? '<a class="btn btn-lg" href="#/lessons/' + nextLesson.id + '">' + (A.lessonsDone() === 0 ? "Start: " : A.lessonsDone() === A.lessonsTotal() ? "Review: " : "Continue: ") + esc(nextLesson.title) + ' →</a>' : "") +
          '<a class="btn btn-ghost btn-lg" href="#/vocab">Review words</a>' +
        '</div>' +
      '</section>' +

      '<div class="stats">' +
        stat("📚", "#e7e7ff", A.lessonsDone() + " / " + A.lessonsTotal(), "Lessons done") +
        stat("🗣️", "#dff7ec", A.wordsKnown() + " / " + A.wordsTotal(), "Words learned") +
        stat("🧩", "#fff0e8", A.grammarDone() + " / " + A.grammarTotal(), "Grammar topics") +
        stat("📖", "#fff6d9", A.bookDone() + " / " + A.bookTotal(), "Chapters read") +
      '</div>' +

      '<div class="section-title"><h2>Your learning path</h2><span class="muted" style="font-size:13.5px">' + pct + '% complete</span></div>' +
      '<div class="grid grid-4">' +
        paths.map(function (p) {
          var pp = A.pct(p.done, p.total);
          return '<a class="path-card" href="' + p.route + '">' +
            '<div class="path-ico" style="background:' + p.bg + '">' + p.ico + '</div>' +
            '<h3>' + p.title + '</h3>' +
            '<p>' + p.desc + '</p>' +
            '<div class="mini-bar" style="color:' + p.color + '"><i style="width:' + pp + '%"></i></div>' +
            '<div class="path-meta"><span>' + p.done + " of " + p.total + ' done</span><span style="margin-left:auto">' + p.cta + ' →</span></div>' +
          '</a>';
        }).join("") +
      '</div>' +

      '<div class="section-title"><h2>How to study here (10 minutes a day)</h2></div>' +
      '<div class="grid grid-2">' +
        '<div class="card"><h3>1. Listen 👂</h3><p class="muted" style="margin:0">Press the 🔊 button next to any sentence or word. Listen two times before you speak.</p></div>' +
        '<div class="card"><h3>2. Repeat 🗣️</h3><p class="muted" style="margin:0">Say every example out loud. Copy the rhythm. Don’t be afraid of mistakes — they are part of learning.</p></div>' +
        '<div class="card"><h3>3. Practise ✍️</h3><p class="muted" style="margin:0">Finish each lesson, study a few flashcards and answer the grammar exercises. Your progress is saved in this browser.</p></div>' +
        '<div class="card"><h3>4. Read 📖</h3><p class="muted" style="margin:0">Read one story a week. When you finish a chapter, answer the questions at the bottom.</p></div>' +
      '</div>' +
      '<div class="tip-box"><strong>💡 Tip:</strong> Start with the Easy Lessons in order (1 → 10). After lesson 5, begin the Vocabulary flashcards. Use the Book when you finish lesson 7. ' +
      (nextWordCat ? 'A good next step: <a href="#/vocab/' + nextWordCat.id + '" style="color:var(--primary-dark);font-weight:700;text-decoration:underline">practise “' + esc(nextWordCat.name) + '” words →</a>' : "") +
      '</div>';

    el.innerHTML = html;
  };

  function stat(ico, bg, value, label) {
    return '<div class="stat"><div class="stat-ico" style="background:' + bg + '">' + ico + '</div><div><strong>' + esc(value) + '</strong><span>' + esc(label) + '</span></div></div>';
  }

  /* ================= LESSONS LIST ================= */
  V.lessons = function (el, id) {
    if (id) { lessonDetail(el, id); return; }
    var lessons = window.LESSONS || [];
    var done = A.lessonsDone(), total = lessons.length;

    var html =
      '<div class="page-head">' +
        '<div class="eyebrow">Step by step</div>' +
        '<h1>Easy Lessons</h1>' +
        '<p>Ten short lessons that take you from the alphabet to your first real conversations. Go in order — each lesson builds on the one before.</p>' +
      '</div>' +
      '<div class="card" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px">' +
        '<div style="flex:1;min-width:200px"><div style="font-weight:700;margin-bottom:6px">' + done + ' of ' + total + ' lessons complete</div>' +
        '<div class="bar" style="max-width:none"><div class="bar-fill" style="width:' + A.pct(done, total) + '%"></div></div></div>' +
        '<a class="btn" href="#/lessons/' + ((lessons.filter(function (l) { return !A.state.lessons[l.id]; })[0] || lessons[0]).id) + '">' + (done ? "Continue learning →" : "Start lesson 1 →") + '</a>' +
      '</div>' +
      '<div class="lesson-list">' +
        lessons.map(function (l, i) {
          var isDone = !!A.state.lessons[l.id];
          return '<a class="lesson-row' + (isDone ? " done" : "") + '" href="#/lessons/' + l.id + '">' +
            '<div class="lesson-num">' + (isDone ? "✓" : (i + 1)) + '</div>' +
            '<div style="min-width:0"><h3>' + l.icon + " " + esc(l.title) + '</h3><p>' + esc(l.desc) + '</p>' +
            '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap"><span class="tag">' + l.level + '</span><span class="tag tag-gray">⏱ ' + l.minutes + ' min</span>' + (isDone ? '<span class="tag tag-green">Completed</span>' : "") + '</div></div>' +
            '<span class="go btn btn-ghost btn-sm">' + (isDone ? "Review" : "Start") + ' →</span>' +
          '</a>';
        }).join("") +
      '</div>' +
      '<div class="tip-box"><strong>💡 Remember:</strong> Finish a lesson and press <em>“Mark as complete”</em>. If you forget something, just review it — your progress stays saved.</div>';

    el.innerHTML = html;
  };

  /* ================= LESSON DETAIL ================= */
  function lessonDetail(el, id) {
    var lessons = window.LESSONS || [];
    var idx = -1;
    for (var i = 0; i < lessons.length; i++) if (lessons[i].id === id) { idx = i; break; }
    if (idx === -1) {
      el.innerHTML = '<a class="back-link" href="#/lessons">← All lessons</a><div class="card"><h2>Lesson not found</h2><p class="muted">That lesson does not exist. Choose a lesson from the list.</p><a class="btn" href="#/lessons">See all lessons</a></div>';
      return;
    }
    var l = lessons[idx];
    var isDone = !!A.state.lessons[l.id];
    var prev = lessons[idx - 1], next = lessons[idx + 1];

    var blocksHtml = (l.blocks || []).map(function (b) {
      switch (b.type) {
        case "letters": {
          var cards = (b.words || []).map(function (word) {
            var up = word.charAt(0).toUpperCase(), low = word.charAt(0);
            return '<button type="button" class="letter" data-speak="' + esc(up + ", " + word) + '" title="Click to hear: ' + esc(word) + '"><b>' + up + ' ' + low + '</b><small>' + esc(word) + '</small></button>';
          }).join("");
          return '<div class="block"><h2>🔤 ' + esc(b.title || "") + '</h2><div class="letter-grid">' + cards + '</div></div>';
        }
        case "examples":
          return '<div class="block"><h2>🗨️ ' + esc(b.title || "Examples") + '</h2>' + A.renderExamples(b.items, "example") + '</div>';
        case "phrases":
          return '<div class="block"><h2>💬 ' + esc(b.title || "Useful phrases") + '</h2>' + A.renderExamples(b.items) + '</div>';
        case "note":
          return '<div class="block"><h2>💡 ' + esc(b.title || "Remember") + '</h2><div class="note">' + esc(b.text) + '</div></div>';
        case "text":
        default:
          return '<div class="block"><h2>📘 ' + esc(b.title || "") + '</h2>' + (b.html || "") + '</div>';
      }
    }).join("");

    var html =
      '<div class="lesson-view">' +
        '<a class="back-link" href="#/lessons">← All lessons</a>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' +
          '<span class="tag">Lesson ' + (idx + 1) + ' of ' + lessons.length + '</span>' +
          '<span class="tag tag-green">' + l.level + '</span>' +
          '<span class="tag tag-gray">⏱ ' + l.minutes + ' min</span>' +
          (isDone ? '<span class="tag tag-yellow">✓ Completed</span>' : "") +
        '</div>' +
        '<h1>' + l.icon + ' ' + esc(l.title) + '</h1>' +
        '<p class="lesson-intro">' + esc(l.intro) + '</p>' +
        blocksHtml +
        '<div class="lesson-actions">' +
          (isDone
            ? '<button class="btn btn-green" type="button" id="toggleDone">✓ Completed — click to unmark</button>'
            : '<button class="btn btn-lg" type="button" id="toggleDone">Mark as complete ✓</button>') +
          (prev ? '<a class="btn btn-ghost" href="#/lessons/' + prev.id + '">← ' + esc(prev.title) + '</a>' : "") +
          (next ? '<a class="btn btn-ghost" href="#/lessons/' + next.id + '">' + esc(next.title) + ' →</a>'
                : '<a class="btn btn-accent" href="#/vocab">Next: Vocabulary →</a>') +
        '</div>' +
        (isDone ? '<p class="complete-note" style="margin-top:14px">Great job! You finished this lesson. 🎉</p>' : "") +
      '</div>';

    el.innerHTML = html;

    var btn = document.getElementById("toggleDone");
    if (btn) btn.addEventListener("click", function () {
      if (A.state.lessons[l.id]) {
        delete A.state.lessons[l.id];
        A.toast("Lesson marked as not complete.");
      } else {
        A.state.lessons[l.id] = true;
        A.toast("Lesson complete! Great work 🎉");
      }
      A.save();
      lessonDetail(el, l.id);
    });
  }
})();
