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
  /* Lộ trình Nói–Viết (5 mục theo spec). Nói/Viết lấy nhóm câu và tiêu chí từ criteria.js; Lý thuyết và Từ vựng & mẫu câu chưa có tài liệu của thầy nên đánh dấu pending. */
  var TYPE_VI = { 'read-aloud': 'Đọc to đoạn văn', 'describe-picture': 'Mô tả tranh', 'respond': 'Trả lời câu hỏi', 'respond-info': 'Trả lời dựa trên thông tin cho sẵn', 'opinion': 'Nêu ý kiến',
    'sentence-picture': 'Viết một câu theo tranh', 'respond-request': 'Viết trả lời yêu cầu', 'opinion-essay': 'Viết bài nêu ý kiến' };
  function range(q) { return q.length === 1 ? 'Câu ' + q[0] : 'Câu ' + q[0] + '–' + q[q.length - 1]; }
  function swTree(crit) {
    function names(list, ids) { return ids.map(function (id) { return list.filter(function (c) { return c.id === id; })[0].vi; }); }
    function items(tasks, list, hash) { return tasks.map(function (t) { return { range: range(t.q), label: TYPE_VI[t.type] || t.type, criteria: names(list, t.criteria), hash: hash }; }); }
    return [
      { id: 'ly-thuyet', title: 'Lý thuyết', pending: true, items: [] },
      { id: 'tu-vung-mau-cau', title: 'Từ vựng & mẫu câu', pending: true, items: [{ range: '', label: 'Kho từ vựng chung', criteria: [], hash: '#/tu-vung' }] },
      { id: 'noi', title: 'Nói', items: items(crit.SPEAKING_TASKS, crit.SPEAKING_CRITERIA, '#/luyen-tap/cham-chua') },
      { id: 'viet', title: 'Viết', items: items(crit.WRITING_TASKS, crit.WRITING_CRITERIA, '#/luyen-tap/cham-chua') },
      { id: 'on-tap', title: 'Ôn tập', items: [
        { range: '', label: 'Thi thử Nói–Viết', criteria: [], hash: '#/phong-thi/noi-viet' },
        { range: '', label: 'Luyện Nghe & Nói', criteria: [], hash: '#/luyen-tap/nghe-noi' },
        { range: '', label: 'Sổ lỗi sai', criteria: [], hash: '#/luyen-tap/loi-sai' }] }
    ];
  }
  var api = { progress: progress, checkpointOpen: checkpointOpen, lessonIds: lessonIds, sourceNote: sourceNote, swTree: swTree };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.roadmap = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
