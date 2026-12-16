/* Lộ trình: đếm tiến độ và mở/khoá checkpoint của chặng. */
(function (g) {
  function lessonIds(roadmap) {
    var ids = {};
    function add(arr) { (arr || []).forEach(function (id) { ids[id] = true; }); }
    var r = roadmap || {};
    ((r.grammar && r.grammar.chang) || []).forEach(function (c) { add(c.lessons); });
    ((r.listening && r.listening.parts) || []).forEach(function (p) { (p.chang || []).forEach(function (c) { add(c.lessons); }); });
    return Object.keys(ids);
  }
  function progress(roadmap, done) {
    var ids = lessonIds(roadmap), n = 0; done = done || {};
    ids.forEach(function (id) { if (done[id]) n++; });
    return { learned: n, total: ids.length, percent: ids.length ? Math.floor(n * 100 / ids.length) : 0 };
  }
  function checkpointOpen(chang, done) {
    done = done || {};
    return (chang.lessons || []).every(function (id) { return !!done[id]; });
  }
  function sourceNote(lesson) { return lesson && lesson.source === 'ban-nhap-ai' ? 'Bản nháp do AI soạn, chờ thầy duyệt' : ''; }
  var api = { progress: progress, checkpointOpen: checkpointOpen, lessonIds: lessonIds, sourceNote: sourceNote };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.roadmap = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
