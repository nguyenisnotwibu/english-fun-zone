const test = require('node:test');
const assert = require('node:assert');
const cp = require('../../js/toeic/checkpoint.js');

function lesson(id, n) {
  const ex = []; for (let i = 1; i <= n; i++) ex.push({ id: i, stem: id + ' q' + i, opts: ['a', 'b', 'c', 'd'], ans: i % 4, exp: 'e' });
  return { id, tabs: { exercise: ex } };
}
const chang = { id: 'c1', lessons: ['a', 'b', 'c'], checkpoint: { id: 'cp1', title: 'CP 1' } };
const L = { a: lesson('a', 10), b: lesson('b', 10), c: lesson('c', 10) };

test('build: lấy đủ n câu, mỗi chuyên đề đều có mặt, mỗi câu mang lessonId', () => {
  const set = cp.build(chang, L, 9, 1);
  assert.strictEqual(set.length, 9);
  assert.deepStrictEqual([...new Set(set.map(i => i.lessonId))].sort(), ['a', 'b', 'c']);
  assert.ok(set.every(i => i.opts.length === 4 && typeof i.ans === 'number'));
});

test('build: cùng seed cùng bộ, khác seed khác thứ tự', () => {
  const k = s => cp.build(chang, L, 12, s).map(i => i.lessonId + i.id).join();
  assert.strictEqual(k(5), k(5));
  assert.notStrictEqual(k(5), k(6));
});

test('build: ít câu hơn n thì lấy hết, bài thiếu dữ liệu bị bỏ qua', () => {
  const set = cp.build(chang, { a: lesson('a', 2), b: null, c: { id: 'c', tabs: {} } }, 20, 1);
  assert.strictEqual(set.length, 2);
});

test('grade: đếm đúng, phần trăm, đạt theo ngưỡng, liệt kê câu sai', () => {
  const set = cp.build(chang, L, 4, 1);
  const ans = {}; set.forEach((it, i) => { ans[cp.key(it)] = i < 3 ? it.ans : (it.ans + 1) % 4; });
  const r = cp.grade(set, ans, 75);
  assert.strictEqual(r.correct, 3); assert.strictEqual(r.total, 4);
  assert.strictEqual(r.percent, 75); assert.strictEqual(r.passed, true);
  assert.strictEqual(r.wrong.length, 1);
  assert.strictEqual(cp.grade(set, {}, 75).passed, false);
});

test('grade: bộ rỗng không đạt, không chia cho 0', () => {
  const r = cp.grade([], {}, 75);
  assert.strictEqual(r.percent, 0); assert.strictEqual(r.passed, false);
});
