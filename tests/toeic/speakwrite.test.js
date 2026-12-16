const test = require('node:test');
const assert = require('node:assert');
const sw = require('../../js/toeic/speakwrite.js');

const mk = (kind, n, extra) => Array.from({ length: n }, (_, i) => Object.assign({ id: kind + (i + 1), kind, type: 't', prompt: 'p', prepSec: 10, answerSec: 20, sample: '' }, extra));

test('plan full: 11 bước Nói trước 8 bước Viết', () => {
  const tasks = mk('writing', 8).concat(mk('speaking', 11));
  const steps = sw.plan(tasks);
  assert.strictEqual(steps.length, 19);
  assert.ok(steps.slice(0, 11).every(s => s.kind === 'speaking'));
  assert.ok(steps.slice(11).every(s => s.kind === 'writing'));
  assert.deepStrictEqual(steps.map(s => s.no), [1,2,3,4,5,6,7,8,9,10,11,1,2,3,4,5,6,7,8]);
});

test('timer: hết giờ → done và không âm', () => {
  const t = { prepSec: 10, answerSec: 20 };
  assert.deepStrictEqual(sw.timer(t, 'prep', 1000, 4000), { remainingMs: 7000, done: false });
  assert.deepStrictEqual(sw.timer(t, 'prep', 1000, 99999), { remainingMs: 0, done: true });
  assert.strictEqual(sw.timer(t, 'answer', 0, 20000).done, true);
});
