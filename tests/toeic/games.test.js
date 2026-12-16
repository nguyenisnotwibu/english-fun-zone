const test = require('node:test');
const assert = require('node:assert');
const games = require('../../js/toeic/games.js');

test('dictation: bỏ qua hoa/thường và dấu câu cuối', () => {
  const r = games.dictation('The meeting is at 3 p.m., today!', 'the meeting is at 3 p.m today');
  assert.strictEqual(r.correct, 7);
  assert.ok(r.words.every(w => w.ok));
});
test('dictation: từ sai và thiếu từ', () => {
  const r = games.dictation('Please sit down', 'please set');
  assert.deepStrictEqual(r.words.map(w => w.ok), [true, false, false]);
  assert.strictEqual(r.correct, 1);
});
