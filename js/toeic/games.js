/* Trò chơi: nghe chép câu — chấm từng từ, bỏ qua hoa/thường và dấu câu ở đầu/cuối từ. */
(function (g) {
  function norm(w) { return String(w).toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, ''); }
  function dictation(answer, typed) {
    var a = String(answer || '').trim().split(/\s+/).filter(Boolean), t = String(typed || '').trim().split(/\s+/).filter(Boolean);
    var words = a.map(function (w, i) { return { w: w, ok: t[i] !== undefined && norm(t[i]) === norm(w) }; });
    return { words: words, correct: words.filter(function (x) { return x.ok; }).length };
  }
  var api = { dictation: dictation };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.games = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
