/* Sổ lỗi sai và lịch sử luyện bài (lưu trên máy học sinh qua TOEIC.store). */
(function (g) {
  var store = (typeof require === 'function' && typeof module !== 'undefined') ? require('./store.js') : g.TOEIC.store;
  var HISTORY_MAX = 200;

  function allMistakes() { return store.get('mistakes', []); }

  var mistakes = {
    /* wrong: [{id, part, chosen, ans}] từ TOEIC.score.grade; ghi lại, cùng (testId,id) thì cập nhật và mở lại */
    record: function (testId, wrong, now) {
      var list = allMistakes();
      wrong.forEach(function (w) {
        var cur = null;
        for (var i = 0; i < list.length; i++) if (list[i].testId === testId && list[i].id === w.id) { cur = list[i]; break; }
        var rec = { testId: testId, id: w.id, part: w.part, chosen: w.chosen, ans: w.ans, ts: now, resolved: false };
        if (cur) list[list.indexOf(cur)] = rec; else list.push(rec);
      });
      store.set('mistakes', list);
    },
    list: function (filter) {
      filter = filter || {};
      return allMistakes().filter(function (m) {
        return (filter.part === undefined || m.part === filter.part) && (filter.resolved === undefined || m.resolved === filter.resolved);
      }).sort(function (a, b) { return b.ts - a.ts; });
    },
    resolve: function (testId, id) {
      var list = allMistakes();
      list.forEach(function (m) { if (m.testId === testId && m.id === id) m.resolved = true; });
      store.set('mistakes', list);
    }
  };

  var history = {
    add: function (entry) {
      var list = store.get('history', []);
      list.push(entry);
      if (list.length > HISTORY_MAX) list = list.slice(list.length - HISTORY_MAX);
      store.set('history', list);
    },
    list: function () { return store.get('history', []).slice().sort(function (a, b) { return b.ts - a.ts; }); }
  };

  g.TOEIC = g.TOEIC || {};
  g.TOEIC.mistakes = mistakes;
  g.TOEIC.history = history;
  if (typeof module !== 'undefined') module.exports = { mistakes: mistakes, history: history };
})(typeof window !== 'undefined' ? window : globalThis);
