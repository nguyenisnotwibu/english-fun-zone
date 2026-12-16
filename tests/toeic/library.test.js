const test = require('node:test');
const assert = require('node:assert');
const { view } = require('../../js/toeic/library.js');

const lib = [
  { vol: 'ETS 2024', tests: [{ id: 'ets-01', name: 'ETS 2024 — Đề 01' }, { id: 'ets-02', name: 'ETS 2024 — Đề 02' }, { id: 'ets-10', name: 'ETS 2024 — Đề 10' }] },
  { vol: 'Khác', tests: [{ id: 'mau-01', name: 'Đề mẫu' }] },
];
const history = [
  { testId: 'ets-02', kind: 'LR', correct: 80, total: 200, ts: 1 },
  { testId: 'ets-02', kind: 'LR', correct: 120, total: 200, ts: 2 },
];

test('view: không lọc thì giữ nguyên nhóm và thứ tự', () => {
  const v = view(lib, history, {});
  assert.deepStrictEqual(v.map(g => g.tests.map(t => t.id)), [['ets-01', 'ets-02', 'ets-10'], ['mau-01']]);
});

test('view: gắn "đã làm" và điểm cao nhất đúng đề', () => {
  const t = view(lib, history, {})[0].tests;
  assert.strictEqual(t[0].done, false);
  assert.strictEqual(t[1].done, true);
  assert.strictEqual(t[1].best, 120);
  assert.strictEqual(t[1].attempts, 2);
});

test('view: tìm kiếm không phân biệt hoa thường và dấu, bỏ nhóm rỗng', () => {
  assert.deepStrictEqual(view(lib, history, { q: 'DE 10' }).map(g => g.tests.map(t => t.id)), [['ets-10']]);
  assert.deepStrictEqual(view(lib, history, { q: 'mẫu' }).map(g => g.vol), ['Khác']);
  assert.deepStrictEqual(view(lib, history, { q: 'xyz' }), []);
});

test('view: sắp xếp tên giảm dần, và đề chưa làm lên trước', () => {
  assert.deepStrictEqual(view(lib, history, { sort: 'name-desc' })[0].tests.map(t => t.id), ['ets-10', 'ets-02', 'ets-01']);
  assert.deepStrictEqual(view(lib, history, { sort: 'todo' })[0].tests.map(t => t.id), ['ets-01', 'ets-10', 'ets-02']);
});

test('view: bỏ qua lịch sử Nói-Viết khi tính đã làm', () => {
  const h = [{ testId: 'ets-01', kind: 'SW', correct: 5, total: 10, ts: 1 }];
  assert.strictEqual(view(lib, h, {})[0].tests[0].done, false);
});
