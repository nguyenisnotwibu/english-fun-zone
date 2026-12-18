/* Checkpoint cuối chặng: gom câu bài tập của các chuyên đề trong chặng, xáo theo seed, chấm theo lessonId:id. */
(function (g) {
  function rng(seed) { var s = (seed >>> 0) || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function key(it) { return it.lessonId + ':' + it.id; }

  /* Lấy luân phiên từng chuyên đề để mọi chuyên đề đều có câu; thứ tự cuối cùng xáo theo seed. */
  function build(chang, lessons, n, seed) {
    var r = rng(seed), queues = [];
    (chang.lessons || []).forEach(function (id) {
      var L = lessons && lessons[id], ex = L && L.tabs && L.tabs.exercise;
      if (!ex || !ex.length) return;
      var q = ex.map(function (it) { var c = {}; for (var k in it) c[k] = it[k]; c.lessonId = id; return c; });
      for (var i = q.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = q[i]; q[i] = q[j]; q[j] = x; }
      queues.push(q);
    });
    var out = [];
    for (var round = 0; out.length < n; round++) {
      var took = false;
      for (var qi = 0; qi < queues.length && out.length < n; qi++) if (queues[qi][round]) { out.push(queues[qi][round]); took = true; }
      if (!took) break;
    }
    for (var a = out.length - 1; a > 0; a--) { var b = Math.floor(r() * (a + 1)), t = out[a]; out[a] = out[b]; out[b] = t; }
    return out;
  }

  function grade(set, answers, passPercent) {
    var res = { correct: 0, total: set.length, percent: 0, passed: false, wrong: [] };
    set.forEach(function (it) {
      var a = answers[key(it)]; if (a === undefined) a = null;
      if (a === it.ans) res.correct++; else res.wrong.push({ lessonId: it.lessonId, id: it.id, chosen: a, ans: it.ans });
    });
    res.percent = res.total ? Math.round(res.correct * 100 / res.total) : 0;
    res.passed = res.total > 0 && res.percent >= passPercent;
    return res;
  }

  var api = { build: build, grade: grade, key: key };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.checkpoint = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
