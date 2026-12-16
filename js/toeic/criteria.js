/* Tiêu chí chấm TOEIC Speaking / Writing: tiêu chí nào áp dụng cho câu nào, gộp điểm theo tiêu chí, nhãn mức. */
(function (g) {
  var SPEAKING_CRITERIA = [
    { id: 'pronunciation', vi: 'Phát âm', en: 'Pronunciation', hint: 'Độ rõ âm, âm cuối, trọng âm từ và khả năng nghe hiểu.' },
    { id: 'intonation', vi: 'Ngữ điệu & Trọng âm', en: 'Intonation & Stress', hint: 'Nhấn trọng âm câu, ngắt nghỉ theo cụm và lên xuống giọng tự nhiên.' },
    { id: 'grammar', vi: 'Ngữ pháp & Từ vựng', en: 'Grammar & Vocabulary', hint: 'Độ chính xác, linh hoạt của cấu trúc câu và vốn từ phù hợp ngữ cảnh.' },
    { id: 'cohesion', vi: 'Tính liên kết & Mạch lạc', en: 'Cohesion', hint: 'Cách triển khai ý logic, dùng từ nối giữa các câu.' },
    { id: 'relevance', vi: 'Nội dung & Độ đầy đủ', en: 'Relevance & Completeness', hint: null }
  ];
  var WRITING_CRITERIA = [
    { id: 'grammar', vi: 'Ngữ pháp', en: 'Grammar' },
    { id: 'picture', vi: 'Độ phù hợp với tranh', en: 'Relevance to the picture' },
    { id: 'sentences', vi: 'Chất lượng và đa dạng câu', en: 'Quality and variety of sentences' },
    { id: 'vocabulary', vi: 'Từ vựng', en: 'Vocabulary' },
    { id: 'organization', vi: 'Tổ chức ý', en: 'Organization' },
    { id: 'support', vi: 'Ý kiến có lý do / ví dụ', en: 'Opinion supported with reasons and/or examples' }
  ];

  /* Quan sát từ bài thi mẫu: nhóm câu -> tiêu chí. */
  var BASE = ['pronunciation', 'intonation'];
  var SPEAKING_TASKS = [
    { q: [1, 2], type: 'read-aloud', criteria: BASE },
    { q: [3, 4], type: 'describe-picture', criteria: BASE.concat(['grammar', 'cohesion']) },
    { q: [5, 6, 7], type: 'respond', criteria: BASE.concat(['grammar', 'cohesion', 'relevance']) },
    { q: [8, 9, 10], type: 'respond-info', criteria: BASE.concat(['grammar', 'cohesion', 'relevance']) },
    { q: [11], type: 'opinion', criteria: BASE.concat(['grammar', 'cohesion', 'relevance']) }
  ];
  var WRITING_TASKS = [
    { q: [1, 2, 3, 4, 5], type: 'sentence-picture', criteria: ['grammar', 'picture'] },
    { q: [6, 7], type: 'respond-request', criteria: ['sentences', 'vocabulary', 'organization'] },
    { q: [8], type: 'opinion-essay', criteria: ['support', 'grammar', 'vocabulary', 'organization'] }
  ];

  var PASS_MARK = 75; /* tạm: câu đạt khi điểm tiêu chí >= 75 (chưa rõ ngưỡng của trang gốc) */

  function criteriaFor(kind, q) {
    var tasks = kind === 'writing' ? WRITING_TASKS : SPEAKING_TASKS;
    for (var i = 0; i < tasks.length; i++) if (tasks[i].q.indexOf(q) !== -1) return tasks[i].criteria.slice();
    return [];
  }

  function blankScores(kind, q) {
    var o = {};
    criteriaFor(kind, q).forEach(function (id) { o[id] = 0; });
    return o;
  }

  function clamp(n) { return Math.max(0, Math.min(100, n)); }

  /* perQuestion: [{q:number, scores:{[criterionId]:number}}] -> {[id]:{percent:number|null, graded, total, passed}} */
  function aggregate(kind, perQuestion) {
    var list = kind === 'writing' ? WRITING_CRITERIA : SPEAKING_CRITERIA;
    var out = {};
    list.forEach(function (c) {
      var sum = 0, graded = 0, total = 0, passed = 0;
      perQuestion.forEach(function (pq) {
        if (criteriaFor(kind, pq.q).indexOf(c.id) === -1) return;
        total++;
        var v = pq.scores && pq.scores[c.id];
        if (typeof v !== 'number' || isNaN(v)) return;
        v = clamp(v); sum += v; graded++;
        if (v >= PASS_MARK) passed++;
      });
      out[c.id] = { percent: graded ? Math.round(sum / graded) : null, graded: graded, total: total, passed: passed };
    });
    return out;
  }

  /* Tên mức: chỉ quan sát được 25% = Cần cải thiện, 50% = Khá; các mốc còn lại là tạm. */
  function label(percent) {
    if (percent < 40) return 'Cần cải thiện';
    if (percent < 70) return 'Khá';
    return 'Tốt';
  }

  var api = {
    SPEAKING_CRITERIA: SPEAKING_CRITERIA, WRITING_CRITERIA: WRITING_CRITERIA,
    SPEAKING_TASKS: SPEAKING_TASKS, WRITING_TASKS: WRITING_TASKS, PASS_MARK: PASS_MARK,
    criteriaFor: criteriaFor, blankScores: blankScores, aggregate: aggregate, label: label
  };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.criteria = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
