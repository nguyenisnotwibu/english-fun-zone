/* Nói–Viết: xếp thứ tự bước (11 Nói rồi 8 Viết) và đồng hồ từng pha. */
(function (g) {
  function plan(tasks) {
    var out = [];
    ['speaking', 'writing'].forEach(function (kind) {
      var n = 0;
      tasks.filter(function (t) { return t.kind === kind; }).forEach(function (t) { n++; var s = {}; for (var k in t) s[k] = t[k]; s.no = n; out.push(s); });
    });
    return out;
  }
  function timer(task, phase, startedAt, now) {
    var total = (phase === 'prep' ? task.prepSec : task.answerSec) * 1000, left = total - (now - startedAt);
    left = left > 0 ? left : 0;
    return { remainingMs: left, done: left === 0 };
  }
  var api = { plan: plan, timer: timer };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.sw = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
