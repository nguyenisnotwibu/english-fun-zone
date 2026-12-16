const test = require('node:test');
const assert = require('node:assert');
const we = require('../../js/toeic/writing-exam.js');

test('wordCount', () => { assert.strictEqual(we.wordCount('  sit and  stand '), 3); assert.strictEqual(we.wordCount(''), 0); assert.strictEqual(we.wordCount(null), 0); });

test('canOpen: câu n chỉ mở khi các câu trước đã mở/làm', () => {
  const st = we.newState(8);
  assert.strictEqual(we.canOpen(1, st), true);
  assert.strictEqual(we.canOpen(6, st), false);
  let s = st; for (let n = 1; n <= 5; n++) s = we.save(s, n, 'x y');
  assert.strictEqual(we.canOpen(6, s), true);
  assert.strictEqual(we.canOpen(7, s), false);
});

test('save giữ nguyên bài các câu khác, không sửa state cũ', () => {
  const s0 = we.newState(8), s1 = we.save(s0, 1, 'a b'), s2 = we.save(s1, 2, 'c');
  assert.strictEqual(s2.answers[1], 'a b'); assert.strictEqual(s2.answers[2], 'c');
  assert.strictEqual(s0.answers[1], undefined);
});
