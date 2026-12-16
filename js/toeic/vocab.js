/* Từ vựng: hộp Leitner 5 hộp. Đúng → lên một hộp; sai → về hộp 1. Khoảng ôn lại theo hộp (ngày) ghi ở INTERVAL_DAYS. */
(function (g) {
  var DAY = 86400000;
  var INTERVAL_DAYS = [1, 2, 4, 8, 16]; // hộp 1..5; do người làm chọn, chỉnh ở đây

  function review(progress, wordId, correct, now) {
    var out = {}; for (var k in progress) out[k] = progress[k];
    var cur = progress[wordId], box = cur ? cur.box : 0;
    box = correct ? Math.min(5, box + 1) : 1;
    out[wordId] = { box: box, due: now + INTERVAL_DAYS[box - 1] * DAY };
    return out;
  }

  function nextCards(deck, progress, now, n) {
    var due = [], fresh = [];
    deck.forEach(function (w) {
      var p = progress[w.id];
      if (!p) fresh.push(w); else if (p.due <= now) due.push(w);
    });
    due.sort(function (a, b) { return progress[a.id].due - progress[b.id].due; });
    return due.concat(fresh).slice(0, n);
  }

  var api = { review: review, nextCards: nextCards, INTERVAL_DAYS: INTERVAL_DAYS };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.vocab = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
