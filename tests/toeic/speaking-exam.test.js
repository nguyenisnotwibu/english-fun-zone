const test = require('node:test');
const assert = require('node:assert');
const se = require('../../js/toeic/speaking-exam.js');

const tasks = [1, 2].map(i => ({ id: 's' + i, kind: 'speaking', type: 't', prompt: 'p', prepSec: 5, answerSec: 10, sample: '' }));

test('run: hết prep sang answer, hết answer sang câu kế, câu cuối → done, không quay lại', () => {
  let now = 0; const recs = [];
  const r = se.run(tasks, { now: () => now, record: t => { recs.push(t.id); return Promise.resolve(null); } });
  assert.deepStrictEqual([r.phase, r.q], ['prep', 1]);
  now = 4000; r.tick(); assert.strictEqual(r.phase, 'prep');
  now = 5000; r.tick(); assert.strictEqual(r.phase, 'answer');
  now = 15000; r.tick(); assert.deepStrictEqual([r.phase, r.q], ['prep', 2]);
  now = 20000; r.tick(); assert.strictEqual(r.phase, 'answer');
  now = 30000; r.tick(); assert.strictEqual(r.phase, 'done');
  assert.deepStrictEqual(recs, ['s1', 's2']);
  assert.strictEqual(typeof r.back, 'undefined');
  r.tick(); assert.strictEqual(r.phase, 'done');
});

test('run: một tick trễ vẫn đi tiếp từng bước, không bỏ sót câu', () => {
  let now = 0;
  const r = se.run(tasks, { now: () => now, record: () => Promise.resolve(null) });
  now = 999999; r.tick();
  assert.strictEqual(r.phase, 'done');
});
