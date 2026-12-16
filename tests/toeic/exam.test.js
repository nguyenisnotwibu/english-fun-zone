const test = require('node:test');
const assert = require('node:assert');
const exam = require('../../js/toeic/exam.js');

function item(id, ans) {
  return { id, stem: 'q' + id, opts: ['A', 'B', 'C', 'D'], ans, exp: '' };
}
function mkTest() {
  return {
    name: 'T', durationMin: 10, type: 'mini', fullAudio: false,
    listening: [{ part: 1, title: 'P1', items: [item(1, 0), item(2, 1)] }],
    reading: [{ part: 5, title: 'P5', items: [item(3, 2), item(4, 3)] }],
  };
}

test('remainingMs = durationMin*60000 - (now-start), không âm', () => {
  const s = exam.start(mkTest(), 1000);
  assert.strictEqual(s.finished, false);
  assert.deepStrictEqual(s.answers, {});
  assert.strictEqual(exam.remainingMs(s, 1000), 600000);
  assert.strictEqual(exam.remainingMs(s, 1000 + 120000), 480000);
  assert.strictEqual(exam.remainingMs(s, 1000 + 600000), 0);
  assert.strictEqual(exam.remainingMs(s, 1000 + 999999), 0);
});

test('finish khi hết giờ chấm phần đã chọn; finish hai lần cùng kết quả; answer sau finish bị bỏ qua', () => {
  const s = exam.start(mkTest(), 0);
  exam.answer(s, 1, 0);
  exam.answer(s, 2, 3);
  assert.strictEqual(exam.remainingMs(s, 10 * 60000 + 5), 0);
  const r1 = exam.finish(s);
  assert.strictEqual(s.finished, true);
  assert.strictEqual(r1.correct, 1);
  assert.strictEqual(r1.total, 4);
  exam.answer(s, 3, 2);
  assert.strictEqual(s.answers[3], undefined);
  const r2 = exam.finish(s);
  assert.deepStrictEqual(r2, r1);
});

test('answer với id không thuộc đề bị bỏ qua, không ném', () => {
  const s = exam.start(mkTest(), 0);
  assert.doesNotThrow(() => exam.answer(s, 999, 1));
  assert.deepStrictEqual(s.answers, {});
  exam.answer(s, 1, 2);
  assert.strictEqual(s.answers[1], 2);
});

test('answer chấp nhận đáp án dạng chuỗi số ("0") và chấm đúng như số 0', () => {
  const exam = require('../../js/toeic/exam.js');
  const t = { durationMin: 1, listening: [{ part: 1, items: [{ id: 1, stem: 'q', opts: ['A', 'B'], ans: 0, exp: 'e' }] }], reading: [] };
  const s = exam.start(t, 0);
  exam.answer(s, 1, '0');
  assert.strictEqual(exam.finish(s).correct, 1);
});
