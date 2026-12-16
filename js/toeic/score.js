/* Chấm điểm bài thi TOEIC: đếm đúng/sai theo từng Part, câu bỏ trống tính sai. */
(function (g) {
  function grade(sections, answers) {
    answers = answers || {};
    var res = { correct: 0, total: 0, byPart: {}, wrong: [] };
    var groups = [(sections && sections.listening) || [], (sections && sections.reading) || []];
    for (var gi = 0; gi < groups.length; gi++) {
      var parts = groups[gi];
      for (var pi = 0; pi < parts.length; pi++) {
        var part = parts[pi];
        var bp = res.byPart[part.part] || (res.byPart[part.part] = { correct: 0, total: 0 });
        for (var ii = 0; ii < part.items.length; ii++) {
          var it = part.items[ii];
          var chosen = answers[it.id];
          if (chosen === undefined || chosen === null) chosen = null;
          res.total++;
          bp.total++;
          if (chosen === it.ans) {
            res.correct++;
            bp.correct++;
          } else {
            res.wrong.push({ id: it.id, part: part.part, chosen: chosen, ans: it.ans });
          }
        }
      }
    }
    return res;
  }

  var api = { grade: grade };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.score = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
