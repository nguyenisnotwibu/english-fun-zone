const test = require('node:test');
const assert = require('node:assert');
const practice = require('../../js/toeic/practice.js');

function item(id, ans) { return { id, stem: 'q' + id, opts: ['A', 'B', 'C', 'D'], ans, exp: '' }; }
function mk(id, base) {
  const p5 = []; for (let i = 0; i < 30; i++) p5.push(item(base + i, i % 4));
  return { id, name: id, durationMin: 10, listening: [{ part: 1, title: 'P1', items: [item(base + 100, 0)] }], reading: [{ part: 5, title: 'P5', items: p5 }] };
}
const tests = [mk('a', 101), mk('b', 101)];

test('buildSet: đúng n câu của Part, cùng seed ra cùng bộ', () => {
  const s1 = practice.buildSet(tests, 5, 10, 1), s2 = practice.buildSet(tests, 5, 10, 1);
  assert.strictEqual(s1.length, 10);
  assert.ok(s1.every(i => i.part === 5));
  assert.deepStrictEqual(s1.map(i => i.testId + ':' + i.id), s2.map(i => i.testId + ':' + i.id));
  const s3 = practice.buildSet(tests, 5, 10, 2);
  assert.notDeepStrictEqual(s1.map(i => i.testId + ':' + i.id), s3.map(i => i.testId + ':' + i.id));
});

test('buildSet: n lớn hơn số câu có → trả hết, không lặp', () => {
  const s = practice.buildSet(tests, 5, 999, 7);
  assert.strictEqual(s.length, 60);
  assert.strictEqual(new Set(s.map(i => i.testId + ':' + i.id)).size, 60);
  assert.strictEqual(practice.buildSet(tests, 1, 5, 1).length, 2);
  assert.strictEqual(practice.buildSet(tests, 3, 5, 1).length, 0);
});

test('gradeSet: chấm theo testId+id, bỏ trống tính sai', () => {
  const set = practice.buildSet(tests, 1, 5, 1);
  const ans = {}; ans[practice.key(set[0])] = set[0].ans;
  const r = practice.gradeSet(set, ans);
  assert.strictEqual(r.correct, 1); assert.strictEqual(r.total, 2);
  assert.strictEqual(r.wrong.length, 1); assert.strictEqual(r.wrong[0].chosen, null);
  assert.ok(r.wrong[0].testId);
});
