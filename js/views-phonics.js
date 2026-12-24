/* Views: Phonics */
(function () {
  "use strict";
  var A = window.App, V = A.Views, esc = A.esc;

  function findGroup(id) {
    var list = window.PHONICS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function countItems(list) {
    var n = 0;
    (list || []).forEach(function (g) { n += (g.items || []).length; });
    return n;
  }

  V.phonics = function (el, groupId) {
    if (groupId) { renderGroup(el, groupId); return; }
    renderList(el);
  };

  /* ================= LIST ================= */
  function renderList(el) {
    var all = window.PHONICS || [];
    var lv = A.currentLevel();
    var groups = A.byLevel(all, lv);
    var totalCards = countItems(all);
    var levelName = lv === "all" ? "All levels" : lv + " · " + ((window.LEVELS || []).filter(function (L) { return L.id === lv; })[0] || {}).name;

    var html =
      '<div class="page-head">' +
        '<div class="eyebrow">Sounds &amp; spelling · listen, repeat, read</div>' +
        '<h1>Phonics</h1>' +
        '<p>Learn the sounds of English — not just the letter names. Tap any card to hear the sound slowly and hear example words. Perfect for reading and pronunciation at every level.</p>' +
      '</div>' +
      A.levelBar() +
      '<div class="card" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px">' +
        '<div style="flex:1;min-width:200px"><div style="font-weight:700;margin-bottom:6px">' + groups.length + ' sound group' + (groups.length === 1 ? "" : "s") + ' · ' + countItems(groups) + ' sound cards <span class="muted" style="font-weight:400">· ' + esc(levelName) + '</span></div>' +
        '<div class="muted" style="font-size:13.5px">' + totalCards + ' sound cards in the whole course (A0 → B1)</div></div>' +
        '<span class="tag tag-orange">🔊 Turn your sound on</span>' +
      '</div>' +
      (groups.length ? '<div class="grid grid-2">' +
        groups.map(function (g) {
          var n = (g.items || []).length;
          return '<a class="topic-card phonic-group" href="#/phonics/' + g.id + '">' +
            '<div class="topic-ico" style="background:var(--primary-soft)">' + g.icon + '</div>' +
            '<div style="flex:1;min-width:0">' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px"><span class="tag tag-yellow">' + esc(g.level) + '</span><span class="tag">' + n + ' sound card' + (n === 1 ? "" : "s") + '</span></div>' +
              '<h3>' + esc(g.title) + '</h3>' +
              '<p>' + esc(g.desc) + '</p>' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="tag tag-green">🔊 With audio</span><span style="margin-left:auto;font-size:13px;font-weight:700;color:var(--primary)">Open →</span></div>' +
            '</div>' +
          '</a>';
        }).join("") +
      '</div>' : '<div class="card empty-state"><h2>No phonics groups at this level yet</h2><p class="muted">Phonics covers A0 → B1. Choose another level above, or switch to “All levels”.</p></div>') +
      '<div class="tip-box"><strong>💡 How to practise phonics:</strong> Press 🔊 and listen. Say the sound out loud three times. Then say each example word slowly, then at normal speed. Read the whole word family aloud: cat – bat – hat – mat.</div>';

    el.innerHTML = html;
  }

  /* ================= GROUP DETAIL ================= */
  function renderGroup(el, id) {
    var g = findGroup(id);
    if (!g) {
      el.innerHTML = '<a class="back-link" href="#/phonics">← All phonics groups</a><div class="card"><h2>Sound group not found</h2><a class="btn" href="#/phonics">Back to phonics</a></div>';
      return;
    }
    var items = g.items || [];
    var cards = items.map(function (it) {
      var first = (it.words && it.words[0]) || "";
      var chips = (it.words || []).map(function (w) {
        return '<button class="word-chip phonic-word" type="button" data-speak="' + esc(w) + '" data-speak-rate="0.8" aria-label="Listen: ' + esc(w) + '">' + esc(w) + '</button>';
      }).join("");
      return '<div class="phonic-card">' +
        '<div class="phonic-top">' +
          '<span class="phonic-main">' + esc(it.main) + '</span>' +
          '<span class="phonic-ipa">' + esc(it.ipa) + '</span>' +
        '</div>' +
        '<div class="phonic-hint">as in <strong>' + esc(first) + '</strong></div>' +
        '<button class="btn btn-sm phonic-hear" type="button" data-speak="' + esc(it.say) + '" data-speak-rate="0.62">🔊 Hear the sound</button>' +
        '<div class="phonic-words">' + chips + '</div>' +
      '</div>';
    }).join("");

    el.innerHTML =
      '<div class="lesson-view">' +
        '<a class="back-link" href="#/phonics">← All phonics groups</a>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' +
          '<span class="tag tag-yellow">' + esc(g.level) + '</span>' +
          '<span class="tag">' + esc(g.icon) + ' Phonics</span>' +
          '<span class="tag tag-green">' + items.length + ' sound cards</span>' +
        '</div>' +
        '<h1>' + g.icon + ' ' + esc(g.title) + '</h1>' +
        '<p class="lesson-intro">' + esc(g.desc) + '</p>' +
        (g.tip ? '<div class="tip-box" style="margin-bottom:18px"><strong>💡 Tip:</strong> ' + esc(g.tip) + '</div>' : "") +
        '<div class="phonic-grid">' + cards + '</div>' +
        '<div class="lesson-actions">' +
          '<a class="btn btn-ghost" href="#/phonics">← All phonics groups</a>' +
          '<a class="btn" href="#/lessons">Practise reading lessons →</a>' +
        '</div>' +
        '<div class="tip-box" style="margin-top:18px"><strong>💡 Remember:</strong> Tap a sound button to hear it slowly. Tap any example word to hear that word at normal speed. Say everything out loud!</div>' +
      '</div>';
  }
})();
