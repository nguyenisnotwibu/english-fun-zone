const test = require('node:test');
const assert = require('node:assert');
const { grade } = require('../../js/toeic/score.js');

function item(id, ans) {
  return { id, stem: 'q' + id, opts: ['A', 'B', 'C', 'D'], ans, exp: '' };
}
const sections = {
  listening: [{ part: 1, title: 'P1', items: [item(1, 0), item(2, 1)] }],
  reading: [{ part: 5, title: 'P5', items: [item(3, 2), item(4, 3)] }],
};

test('grade: 2 đúng, 1 sai, 1 bỏ trống', () => {
  const r = grade(sections, { 1: 0, 2: 3, 3: 2 });
  assert.strictEqual(r.correct, 2);
  assert.strictEqual(r.total, 4);
  assert.strictEqual(r.wrong.length, 2);
  const w2 = r.wrong.find(w => w.id === 2);
  assert.deepStrictEqual(w2, { id: 2, part: 1, chosen: 3, ans: 1 });
  const w4 = r.wrong.find(w => w.id === 4);
  assert.deepStrictEqual(w4, { id: 4, part: 5, chosen: null, ans: 3 });
});

test('grade: byPart đúng theo số Part', () => {
  const r = grade(sections, { 1: 0, 2: 1, 3: 0 });
  assert.deepStrictEqual(r.byPart, {
    1: { correct: 2, total: 2 },
    5: { correct: 0, total: 2 },
  });
});

test('grade: answers rỗng -> 0 đúng, mọi câu nằm trong wrong', () => {
  const r = grade(sections, {});
  assert.strictEqual(r.correct, 0);
  assert.strictEqual(r.total, 4);
  assert.strictEqual(r.wrong.length, 4);
  assert.ok(r.wrong.every(w => w.chosen === null));
});

test('grade: null/undefined tính là bỏ trống', () => {
  const r = grade(sections, { 1: null, 2: undefined });
  assert.strictEqual(r.correct, 0);
  assert.strictEqual(r.wrong.length, 4);
});

test('grade: điểm quy đổi ước lượng theo tỉ lệ đúng từng kỹ năng (5..495)', () => {
  const all = grade(sections, { 1: 0, 2: 1, 3: 2, 4: 3 });
  assert.deepStrictEqual(all.scaled, { listening: 495, reading: 495, total: 990 });
  const none = grade(sections, {});
  assert.deepStrictEqual(none.scaled, { listening: 5, reading: 5, total: 10 });
  const half = grade(sections, { 1: 0, 3: 2 });
  assert.deepStrictEqual(half.scaled, { listening: 250, reading: 250, total: 500 });
});

test('grade: thiếu một kỹ năng thì scaled của kỹ năng đó là null, total là null', () => {
  const r = grade({ listening: sections.listening, reading: [] }, { 1: 0, 2: 1 });
  assert.strictEqual(r.scaled.listening, 495);
  assert.strictEqual(r.scaled.reading, null);
  assert.strictEqual(r.scaled.total, null);
});
