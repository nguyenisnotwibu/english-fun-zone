/* Thư viện đề: lọc theo từ khoá, sắp xếp, gắn nhãn "đã làm" + điểm cao nhất từ lịch sử. */
(function (g) {
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
  }

  function view(lib, history, opt) {
    opt = opt || {};
    var q = norm(opt.q).trim(), stat = {};
    (history || []).forEach(function (h) {
      if (h.kind !== 'LR') return;
      var s = stat[h.testId] || (stat[h.testId] = { best: 0, attempts: 0 });
      s.attempts++;
      if (h.correct > s.best) s.best = h.correct;
    });
    return (lib || []).map(function (grp) {
      var tests = grp.tests.filter(function (t) { return !q || norm(t.name).indexOf(q) !== -1; }).map(function (t) {
        var s = stat[t.id];
        return { id: t.id, name: t.name, done: !!s, best: s ? s.best : null, attempts: s ? s.attempts : 0 };
      });
      if (opt.sort === 'name-desc') tests.sort(function (a, b) { return a.name < b.name ? 1 : a.name > b.name ? -1 : 0; });
      else if (opt.sort === 'todo') tests.sort(function (a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0); });
      return { vol: grp.vol, tests: tests };
    }).filter(function (grp) { return grp.tests.length; });
  }

  var api = { view: view };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.library = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
