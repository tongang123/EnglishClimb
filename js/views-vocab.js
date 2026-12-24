/* Views: Vocabulary (categories, flashcards, quiz) */
(function () {
  "use strict";
  var A = window.App, V = A.Views, esc = A.esc;

  var studySession = {};   // catId -> { idx }
  var quiz = null;         // active quiz state

  window.addEventListener("efz:reset", function () { studySession = {}; quiz = null; });

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function findCat(id) {
    var cats = window.VOCAB || [];
    for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i];
    return null;
  }
  function knownInCat(cat) {
    var n = 0;
    cat.words.forEach(function (w, i) { if (A.state.words[cat.id + ":" + i]) n++; });
    return n;
  }

  /* ================= ROUTER ENTRY ================= */
  V.vocab = function (el, catId, extra) {
    if (!catId) { renderCategories(el); return; }
    var cat = findCat(catId);
    if (!cat) {
      el.innerHTML = '<a class="back-link" href="#/vocab">← All categories</a><div class="card"><h2>Category not found</h2><a class="btn" href="#/vocab">Back to vocabulary</a></div>';
      return;
    }
    if (extra === "quiz") { quiz = buildQuiz(cat); paintQuiz(el); return; }
    renderStudy(el, cat);
  };

  /* ================= CATEGORIES ================= */
  function renderCategories(el) {
    var allCats = window.VOCAB || [];
    var lv = A.currentLevel();
    var cats = A.vocabFor(lv);
    var wc = A.vocabCount(cats);
    var known = wc.known, total = wc.total;
    var levelName = lv === "all" ? "All levels" : lv + " · " + ((window.LEVELS || []).filter(function (L) { return L.id === lv; })[0] || {}).name;

    var html =
      '<div class="page-head">' +
        '<div class="eyebrow">Build your word power · A0 → C2</div>' +
        '<h1>Vocabulary</h1>' +
        '<p>Study the flashcards, then test yourself with a quick quiz. Tap a card to see what the word means. Press 🔊 to hear the pronunciation.</p>' +
      '</div>' +
      A.levelBar() +
      '<div class="card" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px">' +
        '<div style="flex:1;min-width:200px"><div style="font-weight:700;margin-bottom:6px">' + known + ' of ' + total + ' words learned <span class="muted" style="font-weight:400">· ' + esc(levelName) + '</span></div>' +
        '<div class="bar" style="max-width:none"><div class="bar-fill" style="width:' + A.pct(known, total) + '%"></div></div></div>' +
        '<span class="tag tag-green">🗂️ ' + cats.length + ' topics</span>' +
      '</div>' +
      (cats.length ? '<div class="cat-grid">' +
        cats.map(function (cat) {
          var k = knownInCat(cat), best = A.state.quizBest[cat.id];
          return '<div class="cat-card">' +
            '<div class="cat-top">' +
              '<div class="cat-ico" style="background:' + cat.color + '">' + cat.icon + '</div>' +
              '<div style="flex:1;min-width:0"><strong>' + esc(cat.name) + '</strong>' +
              '<small>' + k + ' / ' + cat.words.length + ' words known' + (best ? " · quiz best " + best + "/" + cat.words.length : "") + '</small></div>' +
              '<span class="tag tag-yellow" style="flex-shrink:0">' + esc(cat.level || "A1") + '</span>' +
            '</div>' +
            '<div class="mini-bar" style="color:' + cat.colorDark + '"><i style="width:' + A.pct(k, cat.words.length) + '%"></i></div>' +
            '<div class="cat-actions">' +
              '<a class="btn btn-sm" href="#/vocab/' + cat.id + '">Study cards</a>' +
              '<a class="btn btn-ghost btn-sm" href="#/vocab/' + cat.id + '/quiz">Quiz 🎯</a>' +
            '</div>' +
          '</div>';
        }).join("") +
      '</div>' : '<div class="card empty-state"><h2>No vocabulary topics at this level yet</h2><p class="muted">Choose another level above, or switch to “All levels”.</p></div>') +
      '<div class="tip-box"><strong>💡 How to use flashcards:</strong> Look at the word, try to remember the meaning, then tap the card to check. If you knew it, press <em>“I know it ✓”</em>. If not, press <em>“Again 🔁”</em> — it will come back in your next round.</div>';

    el.innerHTML = html;
  }

  /* ================= FLASHCARDS ================= */
  function renderStudy(el, cat) {
    var s = studySession[cat.id];
    if (!s) s = studySession[cat.id] = { idx: 0 };
    if (s.idx < 0) s.idx = 0;

    if (s.idx >= cat.words.length) { renderStudyDone(el, cat); return; }

    var i = s.idx, w = cat.words[i], key = cat.id + ":" + i;
    var known = knownInCat(cat), isKnown = !!A.state.words[key];

    var html =
      '<div class="study-wrap">' +
        '<div class="study-top">' +
          '<a class="back-link" style="margin:0" href="#/vocab">← All categories</a>' +
          '<div style="display:flex;gap:8px">' +
            '<a class="btn btn-sm" href="#/vocab/' + cat.id + '">Cards</a>' +
            '<a class="btn btn-ghost btn-sm" href="#/vocab/' + cat.id + '/quiz">Quiz 🎯</a>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap">' +
          '<h2 style="margin:0;font-size:21px">' + cat.icon + ' ' + esc(cat.name) + '</h2>' +
          '<span class="progress-pill" style="margin-left:auto">Card ' + (i + 1) + ' / ' + cat.words.length + '</span>' +
          '<span class="tag tag-green">✓ ' + known + ' known</span>' +
        '</div>' +
        '<div class="bar" style="max-width:none;margin-bottom:18px"><div class="bar-fill" style="width:' + A.pct(i, cat.words.length) + '%"></div></div>' +

        '<div class="flashcard" id="fc" role="button" tabindex="0" aria-label="Flashcard. Tap to show the meaning.">' +
          '<span class="fc-star" title="' + (isKnown ? "You know this word" : "Not learned yet") + '">' + (isKnown ? "⭐" : "☆") + '</span>' +
          '<button class="icon-btn speak-btn fc-sound" type="button" data-speak="' + esc(w.en) + '" aria-label="Hear the word">🔊</button>' +
          '<div class="fc-emoji">' + (w.emoji || "💬") + '</div>' +
          '<div class="fc-word">' + esc(w.en) + '</div>' +
          '<div class="fc-phon">say it: ' + esc(w.say) + '</div>' +
          '<div class="fc-meaning">' + esc(w.meaning) + '</div>' +
          '<div class="fc-ex">“' + esc(w.ex) + '”</div>' +
          '<div class="fc-hint">Tap the card to ' + (isKnown ? "see it again" : "check the meaning") + '</div>' +
        '</div>' +

        '<div class="flash-actions">' +
          '<button class="btn btn-again" id="againBtn" type="button">Again 🔁</button>' +
          '<button class="btn btn-know" id="knowBtn" type="button">I know it ✓</button>' +
        '</div>' +
        '<div class="study-nav">' +
          '<button class="btn btn-ghost btn-sm" id="prevCard" type="button"' + (i === 0 ? " disabled" : "") + '>← Previous</button>' +
          '<button class="btn btn-ghost btn-sm" id="nextCard" type="button">Skip →</button>' +
        '</div>' +
      '</div>';

    el.innerHTML = html;

    var card = document.getElementById("fc");
    function reveal() { if (card) card.classList.add("revealed"); }
    card.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-speak]")) return;
      card.classList.toggle("revealed");
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.classList.toggle("revealed"); }
    });

    document.getElementById("againBtn").addEventListener("click", function () {
      delete A.state.words[key];
      A.save();
      s.idx = i + 1;
      renderStudy(el, cat);
    });
    document.getElementById("knowBtn").addEventListener("click", function () {
      A.state.words[key] = true;
      A.save();
      s.idx = i + 1;
      renderStudy(el, cat);
    });
    document.getElementById("prevCard").addEventListener("click", function () {
      if (s.idx > 0) { s.idx = i - 1; renderStudy(el, cat); }
    });
    document.getElementById("nextCard").addEventListener("click", function () {
      s.idx = i + 1; renderStudy(el, cat);
    });
  }

  function renderStudyDone(el, cat) {
    var known = knownInCat(cat), total = cat.words.length, pp = A.pct(known, total);
    var msg = pp === 100 ? "Amazing! You marked every word as known. 🏆" :
      pp >= 60 ? "Great work! Review the words you are still learning." :
      "Good start! Study the cards again to make them stick.";
    el.innerHTML =
      '<div class="study-wrap"><div class="card quiz-result">' +
        '<div style="font-size:56px">' + cat.icon + '</div>' +
        '<h2>Round complete!</h2>' +
        '<div class="score">' + known + ' / ' + total + '</div>' +
        '<p class="muted">words marked as known in “' + esc(cat.name) + '”</p>' +
        '<p>' + msg + '</p>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px">' +
          '<button class="btn" id="restartStudy" type="button">Study again 🔁</button>' +
          '<a class="btn btn-accent" href="#/vocab/' + cat.id + '/quiz">Take the quiz 🎯</a>' +
          '<a class="btn btn-ghost" href="#/vocab">All categories</a>' +
        '</div>' +
      '</div></div>';

    document.getElementById("restartStudy").addEventListener("click", function () {
      studySession[cat.id] = { idx: 0 };
      renderStudy(el, cat);
    });
  }

  /* ================= QUIZ ================= */
  function buildQuiz(cat) {
    var words = shuffle(cat.words);
    var qs = words.map(function (w, i) {
      var others = shuffle(cat.words.filter(function (x) { return x.en !== w.en; }));
      var opts, ans;
      if (i % 2 === 0) {
        opts = shuffle([w.meaning].concat(others.slice(0, 3).map(function (x) { return x.meaning; })));
        ans = opts.indexOf(w.meaning);
        return { word: w, mode: "w2m", prompt: "What does “" + w.en + "” mean?", options: opts, answer: ans };
      }
      opts = shuffle([w.en].concat(others.slice(0, 3).map(function (x) { return x.en; })));
      ans = opts.indexOf(w.en);
      return { word: w, mode: "m2w", prompt: "Which word means “" + w.meaning + "”?", options: opts, answer: ans };
    });
    return { cat: cat, qs: qs, i: 0, score: 0, picked: null, answered: false };
  }

  function paintQuiz(el) {
    var qz = quiz;
    if (!qz) return;
    var cat = qz.cat;

    /* ----- result screen ----- */
    if (qz.i >= qz.qs.length) {
      var total = qz.qs.length, pp = A.pct(qz.score, total);
      var prevBest = A.state.quizBest[cat.id] || 0;
      if (qz.score > prevBest) { A.state.quizBest[cat.id] = qz.score; A.save(); }
      var title = pp === 100 ? "Perfect score! 🏆" : pp >= 80 ? "Excellent! 🌟" : pp >= 60 ? "Good job! 👍" : "Keep practising! 💪";
      var msg = pp >= 80 ? "You really know these words." :
        pp >= 60 ? "You are getting there. Review the cards and try again." :
        "Go back to the flashcards, study them once more, and try the quiz again.";
      el.innerHTML =
        '<div class="quiz-box"><div class="card quiz-result">' +
          '<div style="font-size:56px">🎯</div>' +
          '<h2>' + title + '</h2>' +
          '<div class="score">' + qz.score + ' / ' + total + '</div>' +
          '<p class="muted">' + esc(cat.name) + ' quiz · best score: ' + prevBest + ' / ' + total + '</p>' +
          '<p>' + msg + '</p>' +
          '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px">' +
            '<button class="btn" id="retryQuiz" type="button">Try again 🔁</button>' +
            '<a class="btn btn-ghost" href="#/vocab/' + cat.id + '">Back to cards</a>' +
            '<a class="btn btn-ghost" href="#/vocab">All categories</a>' +
          '</div>' +
        '</div></div>';
      document.getElementById("retryQuiz").addEventListener("click", function () {
        quiz = buildQuiz(cat);
        paintQuiz(el);
      });
      return;
    }

    /* ----- question screen ----- */
    var q = qz.qs[qz.i];
    var status = qz.answered ? (qz.picked === q.answer ? "ok" : "no") : "";

    var optsHtml = q.options.map(function (opt, idx) {
      var cls = "quiz-opt";
      if (qz.answered) {
        if (idx === q.answer) cls += " correct";
        else if (idx === qz.picked) cls += " wrong";
      }
      return '<button class="' + cls + '" type="button" data-opt="' + idx + '"' + (qz.answered ? " disabled" : "") + '>' + esc(opt) + '</button>';
    }).join("");

    var feedback = "";
    if (qz.answered) {
      var correct = qz.picked === q.answer;
      feedback = correct
        ? "✓ Correct! “" + esc(q.word.en) + "” means: " + esc(q.word.meaning) + "."
        : "✗ Not quite. “" + esc(q.word.en) + "” means: " + esc(q.word.meaning) + ".";
    }

    el.innerHTML =
      '<div class="quiz-box">' +
        '<div class="study-top">' +
          '<a class="back-link" style="margin:0" href="#/vocab/' + cat.id + '">← ' + esc(cat.name) + ' cards</a>' +
          '<span class="progress-pill">Question ' + (qz.i + 1) + ' / ' + qz.qs.length + ' · Score ' + qz.score + '</span>' +
        '</div>' +
        '<div class="bar" style="max-width:none;margin-bottom:18px"><div class="bar-fill" style="width:' + A.pct(qz.i, qz.qs.length) + '%"></div></div>' +
        '<div class="block" style="text-align:center">' +
          '<div style="font-size:54px;line-height:1.1">' + (q.word.emoji || "💬") + '</div>' +
          '<div class="quiz-q">' + esc(q.prompt) + '</div>' +
          '<div class="quiz-sub">' + (q.mode === "w2m" ? A.speakBtn(q.word.en, "btn-sm") : "Choose the English word") + '</div>' +
          '<div class="quiz-options">' + optsHtml + '</div>' +
        '</div>' +
        '<div class="quiz-foot">' +
          '<span class="ex-feedback ' + (qz.answered ? "show " + status : "") + '">' + feedback + '</span>' +
          (qz.answered ? '<button class="btn" id="quizNext" type="button">' + (qz.i + 1 >= qz.qs.length ? "See results →" : "Next question →") + '</button>' : "") +
        '</div>' +
      '</div>';

    var btns = el.querySelectorAll(".quiz-opt");
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener("click", function () {
        if (qz.answered) return;
        var pick = Number(this.getAttribute("data-opt"));
        qz.picked = pick;
        qz.answered = true;
        if (pick === q.answer) qz.score++;
        paintQuiz(el);
      });
    }
    var nextBtn = document.getElementById("quizNext");
    if (nextBtn) nextBtn.addEventListener("click", function () {
      qz.i++;
      qz.picked = null;
      qz.answered = false;
      paintQuiz(el);
    });
  }
})();
