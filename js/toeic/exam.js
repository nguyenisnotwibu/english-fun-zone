/* Máy trạng thái bài thi TOEIC: bắt đầu, tính giờ còn lại, ghi đáp án, nộp bài. */
(function (g) {
  var score = (typeof require === 'function' && typeof module !== 'undefined')
    ? require('./score.js')
    : g.TOEIC.score;

  function collectIds(test) {
    var ids = {};
    var groups = [test.listening || [], test.reading || []];
    for (var gi = 0; gi < groups.length; gi++) {
      for (var pi = 0; pi < groups[gi].length; pi++) {
        var items = groups[gi][pi].items;
        for (var ii = 0; ii < items.length; ii++) ids[items[ii].id] = true;
      }
    }
    return ids;
  }

  function start(test, now) {
    return { test: test, startedAt: now, answers: {}, finished: false, result: null, ids: collectIds(test) };
  }

  function remainingMs(state, now) {
    var left = state.test.durationMin * 60000 - (now - state.startedAt);
    return left > 0 ? left : 0;
  }

  function answer(state, id, optIndex) {
    if (state.finished || !state.ids[id]) return;
    state.answers[id] = (optIndex === null || optIndex === undefined) ? null : Number(optIndex);
  }

  function finish(state) {
    if (!state.finished) {
      state.result = score.grade({ listening: state.test.listening, reading: state.test.reading }, state.answers);
      state.finished = true;
    }
    return state.result;
  }

  var api = { start: start, remainingMs: remainingMs, answer: answer, finish: finish };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.exam = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
