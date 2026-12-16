const test = require('node:test');
const assert = require('node:assert');
const vocab = require('../../js/toeic/vocab.js');
const DAY = 86400000;
const deck = [1, 2, 3, 4].map(i => ({ id: 'w' + i, en: 'word' + i, ipa: '', pos: 'n', vi: 'từ', topic: 't', level: 'A' }));

test('từ sai về hộp 1 và đến hạn ôn trước từ đúng; không sửa progress cũ', () => {
  const p0 = {};
  const p1 = vocab.review(p0, 'w1', true, 0); const p2 = vocab.review(p1, 'w1', true, 0);
  assert.strictEqual(p2.w1.box, 2);
  assert.deepStrictEqual(p0, {});
  assert.strictEqual(p1.w1.box, 1);
  const p3 = vocab.review(vocab.review(p2, 'w2', true, 0), 'w2', false, 0);
  assert.strictEqual(p3.w2.box, 1);
  assert.ok(p3.w2.due < p3.w1.due);
});

test('hộp tối đa 5, khoảng cách tăng theo hộp', () => {
  let p = {}; for (let i = 0; i < 9; i++) p = vocab.review(p, 'w1', true, 0);
  assert.strictEqual(p.w1.box, 5);
  assert.ok(vocab.INTERVAL_DAYS[4] > vocab.INTERVAL_DAYS[0]);
});

test('nextCards: đến hạn trước, rồi từ mới; không trả từ chưa đến hạn khi còn từ đến hạn', () => {
  let p = vocab.review({}, 'w1', true, 0);          // w1 đến hạn sau ít ngày
  p = vocab.review(p, 'w2', false, 0);              // w2 hộp 1
  const later = vocab.INTERVAL_DAYS[1] * DAY + 1;   // quá hạn cả hai
  const out = vocab.nextCards(deck, p, later, 3).map(w => w.id);
  assert.deepStrictEqual(out.slice(0, 2).sort(), ['w1', 'w2']);
  assert.strictEqual(out.length, 3);
  // chưa đến hạn: w1,w2 không xuất hiện khi còn từ mới
  const now = 1;
  const out2 = vocab.nextCards(deck, p, now, 4).map(w => w.id);
  assert.ok(!out2.includes('w1') && !out2.includes('w2'));
  assert.deepStrictEqual(out2.sort(), ['w3', 'w4']);
});
