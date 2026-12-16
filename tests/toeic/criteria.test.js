const test = require('node:test');
const assert = require('node:assert');
const C = require('../../js/toeic/criteria.js');

test('có đúng 5 tiêu chí Speaking, tên theo bảng phân tích đã quan sát', () => {
  assert.deepStrictEqual(C.SPEAKING_CRITERIA.map(c => c.id), ['pronunciation', 'intonation', 'grammar', 'cohesion', 'relevance']);
  assert.strictEqual(C.SPEAKING_CRITERIA[0].vi, 'Phát âm');
  assert.strictEqual(C.SPEAKING_CRITERIA[1].vi, 'Ngữ điệu & Trọng âm');
});

test('criteriaFor speaking: Q1-2 chỉ phát âm + ngữ điệu; Q3-4 thêm ngữ pháp, liên kết; Q5-7 thêm nội dung; Q8-11 đủ 5', () => {
  assert.deepStrictEqual(C.criteriaFor('speaking', 1), ['pronunciation', 'intonation']);
  assert.deepStrictEqual(C.criteriaFor('speaking', 4), ['pronunciation', 'intonation', 'grammar', 'cohesion']);
  assert.deepStrictEqual(C.criteriaFor('speaking', 6), ['pronunciation', 'intonation', 'grammar', 'cohesion', 'relevance']);
  assert.strictEqual(C.criteriaFor('speaking', 9).length, 5);
  assert.strictEqual(C.criteriaFor('speaking', 11).length, 5);
});

test('criteriaFor writing: Q1-5 ngữ pháp + hợp tranh; Q6-7; Q8; và số câu ngoài khoảng → []', () => {
  assert.deepStrictEqual(C.criteriaFor('writing', 3), ['grammar', 'picture']);
  assert.deepStrictEqual(C.criteriaFor('writing', 6), ['sentences', 'vocabulary', 'organization']);
  assert.deepStrictEqual(C.criteriaFor('writing', 8), ['support', 'grammar', 'vocabulary', 'organization']);
  assert.deepStrictEqual(C.criteriaFor('writing', 9), []);
  assert.deepStrictEqual(C.criteriaFor('speaking', 12), []);
});

test('aggregate: tiêu chí không câu nào chấm → percent null (Chưa đánh giá)', () => {
  const r = C.aggregate('speaking', [{ q: 1, scores: { pronunciation: 25, intonation: 50 } }]);
  assert.strictEqual(r.grammar.percent, null);
  assert.strictEqual(r.grammar.graded, 0);
  assert.strictEqual(r.relevance.percent, null);
});

test('aggregate: hai câu 25 và 75 → 50, graded 2, total 2', () => {
  const r = C.aggregate('speaking', [{ q: 1, scores: { pronunciation: 25 } }, { q: 2, scores: { pronunciation: 75 } }]);
  assert.strictEqual(r.pronunciation.percent, 50);
  assert.strictEqual(r.pronunciation.graded, 2);
  assert.strictEqual(r.pronunciation.total, 2);
});

test('aggregate: total là số câu thuộc tiêu chí trong lượt làm, passed đếm câu đạt PASS_MARK', () => {
  const r = C.aggregate('speaking', [
    { q: 1, scores: { pronunciation: 80 } }, { q: 2, scores: { pronunciation: 20 } }, { q: 3, scores: { pronunciation: 90, grammar: 10 } }
  ]);
  assert.strictEqual(r.pronunciation.total, 3);
  assert.strictEqual(r.pronunciation.passed, 2);
  assert.strictEqual(C.PASS_MARK, 75);
  assert.strictEqual(r.grammar.total, 1);
});

test('aggregate: điểm ngoài 0-100 bị ép về khoảng, giá trị không phải số bị bỏ qua', () => {
  const r = C.aggregate('speaking', [{ q: 1, scores: { pronunciation: 140, intonation: 'x' } }, { q: 2, scores: { pronunciation: -5 } }]);
  assert.strictEqual(r.pronunciation.percent, 50);
  assert.strictEqual(r.intonation.percent, null);
});

test('blankScores: câu bỏ trống → 0 cho mọi tiêu chí áp dụng (không phải null)', () => {
  assert.deepStrictEqual(C.blankScores('speaking', 1), { pronunciation: 0, intonation: 0 });
  assert.deepStrictEqual(C.blankScores('writing', 8), { support: 0, grammar: 0, vocabulary: 0, organization: 0 });
});

test('label: 25 → Cần cải thiện, 50 → Khá (đã quan sát); 90 → Tốt', () => {
  assert.strictEqual(C.label(25), 'Cần cải thiện');
  assert.strictEqual(C.label(50), 'Khá');
  assert.strictEqual(C.label(90), 'Tốt');
});
