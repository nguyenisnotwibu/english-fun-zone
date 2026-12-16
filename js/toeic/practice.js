/* Luyện theo Part: gom câu của một Part từ các đề đã nạp, xáo trộn theo seed (cùng seed → cùng bộ), chấm theo testId+id. */
(function (g) {
  function rng(seed) { var s = (seed >>> 0) || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function key(it) { return it.testId + ':' + it.id; }

  function buildSet(tests, part, n, seed) {
    var pool = [];
    (tests || []).forEach(function (t) {
      (t.listening || []).concat(t.reading || []).forEach(function (p) {
        if (p.part !== part) return;
        p.items.forEach(function (it) {
          var c = {}; for (var k in it) c[k] = it[k];
          c.part = part; c.testId = t.id || t.name; c.audioSrc = p.audioSrc || ''; pool.push(c);
        });
      });
    });
    var r = rng(seed);
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = pool[i]; pool[i] = pool[j]; pool[j] = x; }
    return pool.slice(0, Math.max(0, n));
  }

  function gradeSet(set, answers) {
    var res = { correct: 0, total: set.length, wrong: [] };
    set.forEach(function (it) {
      var a = answers[key(it)]; if (a === undefined) a = null;
      if (a === it.ans) res.correct++;
      else res.wrong.push({ testId: it.testId, id: it.id, part: it.part, chosen: a, ans: it.ans });
    });
    return res;
  }

  var api = { buildSet: buildSet, gradeSet: gradeSet, key: key };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.practiceCore = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
