/* Views: Picture Reading */
(function () {
  "use strict";
  var A = window.App, V = A.Views, esc = A.esc;

  function all() { return window.READING || []; }
  function find(id) {
    var list = all();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function wordCount(text) {
    return String(text || "").trim().split(/\s+/).filter(Boolean).length;
  }

  V.reading = function (el, id) {
    if (id) { renderItem(el, id); return; }
    renderList(el);
  };

  /* ================= LIST ================= */
  function renderList(el) {
    var list = all();
    var lv = A.currentLevel();
    var items = A.byLevel(list, lv);
    var totalWords = 0;
    items.forEach(function (it) { totalWords += wordCount(it.text); });
    var levelName = lv === "all" ? "All levels" : lv + " · " + ((window.LEVELS || []).filter(function (L) { return L.id === lv; })[0] || {}).name;

    var html =
      '<div class="page-head">' +
        '<div class="eyebrow">Picture Reading · look, listen, understand · A0 → C2</div>' +
        '<h1>Picture Reading</h1>' +
        '<p>Read one short paragraph, look at its picture card, and learn the key words with pictures and simple meanings. Every paragraph and word has audio — tap 🔊 and read aloud.</p>' +
      '</div>' +
      A.levelBar() +
      '<div class="card" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px">' +
        '<div style="flex:1;min-width:200px"><div style="font-weight:700;margin-bottom:6px">' + items.length + ' picture paragraph' + (items.length === 1 ? "" : "s") + ' <span class="muted" style="font-weight:400">· ' + esc(levelName) + '</span></div>' +
        '<div class="muted" style="font-size:13.5px">' + totalWords + ' words to read · ' + list.length + ' picture paragraphs in the whole course</div></div>' +
        '<span class="tag tag-orange">🖼️ Picture cards · 🔊 Audio</span>' +
      '</div>' +
      (items.length ? '<div class="reading-grid">' +
        items.map(function (it) {
          var preview = String(it.text || "").slice(0, 105).replace(/\s+\S*$/, "") + "…";
          return '<a class="reading-card" href="#/reading/' + it.id + '">' +
            '<img src="' + esc(it.image) + '" alt="Picture for ' + esc(it.title) + '" loading="lazy" width="640" height="360">' +
            '<div class="rc-body">' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                '<span class="tag tag-yellow">' + esc(it.level) + '</span>' +
                '<span class="tag">' + wordCount(it.text) + ' words</span>' +
                '<span class="tag tag-green">' + (it.words || []).length + ' key words</span>' +
              '</div>' +
              '<h3>' + esc(it.title) + '</h3>' +
              '<p>' + esc(preview) + '</p>' +
              '<div class="rc-meta">' +
                '<span>' + (it.words || []).map(function (w) { return w.emoji; }).join(" ") + '</span>' +
                '<span style="margin-left:auto;font-weight:700;color:var(--primary)">Read →</span>' +
              '</div>' +
            '</div>' +
          '</a>';
        }).join("") +
      '</div>' : '<div class="card empty-state"><h2>No picture paragraphs at this level yet</h2><p class="muted">Picture Reading covers A0 → C2. Choose another level above, or switch to “All levels”.</p></div>') +
      '<div class="tip-box"><strong>💡 How to use Picture Reading:</strong> Look at the picture first and guess what the paragraph is about. Read it once slowly. Tap 🔊 to listen. Then study the key words below — each one has a picture, a meaning and its own sound button.</div>';

    el.innerHTML = html;
  }

  /* ================= DETAIL ================= */
  function renderItem(el, id) {
    var it = find(id);
    if (!it) {
      el.innerHTML = '<a class="back-link" href="#/reading">← All picture paragraphs</a><div class="card"><h2>Paragraph not found</h2><a class="btn" href="#/reading">Back to Picture Reading</a></div>';
      return;
    }
    var list = all();
    var idx = list.indexOf(it);
    var prev = idx > 0 ? list[idx - 1] : null;
    var next = idx < list.length - 1 ? list[idx + 1] : null;
    var wc = wordCount(it.text);
    var text = esc(it.text);

    var wordsHtml = (it.words || []).map(function (w) {
      return '<div class="rw-card">' +
        '<span class="rw-emoji" aria-hidden="true">' + esc(w.emoji) + '</span>' +
        '<div class="rw-text">' +
          '<strong>' + esc(w.en) + '</strong>' +
          '<small>' + esc(w.meaning) + '</small>' +
        '</div>' +
        '<button class="icon-btn speak-btn" type="button" data-speak="' + esc(w.en) + '" data-speak-rate="0.78" aria-label="Listen: ' + esc(w.en) + '">🔊</button>' +
      '</div>';
    }).join("");

    el.innerHTML =
      '<div class="reading-view">' +
        '<a class="back-link" href="#/reading">← All picture paragraphs</a>' +
        '<div class="reading-hero">' +
          '<img src="' + esc(it.image) + '" alt="Picture for ' + esc(it.title) + '" width="960" height="540">' +
          '<div class="rh-body">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' +
              '<span class="tag tag-yellow">' + esc(it.level) + '</span>' +
              '<span class="tag">🖼️ Picture Reading</span>' +
              '<span class="tag tag-green">' + wc + ' words</span>' +
            '</div>' +
            '<h1>' + esc(it.title) + '</h1>' +
            '<div class="lesson-actions" style="margin-top:6px">' +
              '<button class="btn" type="button" data-speak="' + text + '">🔊 Listen to the paragraph</button>' +
              '<button class="btn btn-ghost" type="button" data-speak="' + text + '" data-speak-rate="0.72">🐢 Listen slowly</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="reading-text" lang="en">' + text + '</div>' +

        '<div class="block">' +
          '<h2>🔑 Key words — look, listen, remember</h2>' +
          '<p class="muted" style="margin-top:0;font-size:14px">These are the important words in the paragraph. Look at the picture, read the simple meaning and tap 🔊 to hear the word.</p>' +
          '<div class="reading-words">' + wordsHtml + '</div>' +
        '</div>' +

        '<div class="tip-box"><strong>💡 Read it again:</strong> Cover the paragraph and say what it is about in your own words. Then read it aloud with the slow audio — this helps your pronunciation and your memory.</div>' +

        '<div class="reading-nav">' +
          (prev ? '<a class="btn btn-ghost" href="#/reading/' + prev.id + '">← ' + esc(prev.level) + ' · ' + esc(prev.title) + '</a>' : '<span></span>') +
          (next ? '<a class="btn" href="#/reading/' + next.id + '">' + esc(next.level) + ' · ' + esc(next.title) + ' →</a>' : '<span></span>') +
        '</div>' +
        '<div class="lesson-actions" style="margin-top:14px">' +
          '<a class="btn btn-ghost" href="#/reading">← All picture paragraphs</a>' +
          '<a class="btn btn-ghost" href="#/lessons">Go to lessons →</a>' +
        '</div>' +
      '</div>';
  }
})();
