/* Thi thật Writing: đếm từ, mở câu theo lượt, lưu bài (trả state mới, không sửa state cũ). */
(function (g) {
  function wordCount(text) { var m = String(text == null ? '' : text).trim().match(/\S+/g); return m ? m.length : 0; }
  function newState(n) { return { total: n, answers: {} }; }
  function canOpen(n, st) {
    for (var k = 1; k < n; k++) if (st.answers[k] === undefined) return false;
    return n >= 1 && n <= st.total;
  }
  function save(st, n, text) {
    var a = {}; for (var k in st.answers) a[k] = st.answers[k];
    a[n] = String(text == null ? '' : text);
    return { total: st.total, answers: a };
  }
  var api = { wordCount: wordCount, newState: newState, canOpen: canOpen, save: save };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.writingExam = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
