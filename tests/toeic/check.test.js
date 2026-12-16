const test = require('node:test');
const assert = require('node:assert');
const { checkTest } = require('../../tools/check-toeic.js');
const ok = require('./fixtures/ok.js');
const bad = require('./fixtures/bad.js');

test('đề hợp lệ: 0 lỗi', () => {
  assert.deepStrictEqual(checkTest(ok).errors, []);
});

test('đề lỗi: đúng 4 lỗi, mỗi lỗi nêu part và id', () => {
  const { errors } = checkTest(bad);
  assert.strictEqual(errors.length, 4, errors.join('\n'));
  assert.ok(errors.some(e => /ans/.test(e) && /part 1/i.test(e) && /id 1\b/.test(e)), 'thiếu lỗi ans ngoài 0-3');
  assert.ok(errors.some(e => /opts trùng/.test(e) && /id 2\b/.test(e)), 'thiếu lỗi opts trùng');
  assert.ok(errors.some(e => /id trùng/.test(e)), 'thiếu lỗi id trùng');
  assert.ok(errors.some(e => /thiếu exp/.test(e) && /id 4\b/.test(e)), 'thiếu lỗi thiếu exp');
});

test('đề không phải đối tượng hoặc thiếu listening/reading: báo lỗi, không ném', () => {
  assert.ok(checkTest(null).errors.length > 0);
  assert.ok(checkTest({ name: 'x' }).errors.length > 0);
});

test('durationMin phải là số dương, nếu không báo lỗi (tránh đồng hồ hết giờ ngay)', () => {
  assert.ok(checkTest({ ...ok, durationMin: 0 }).errors.some(e => /durationMin/.test(e)));
  assert.ok(checkTest({ ...ok, durationMin: undefined }).errors.some(e => /durationMin/.test(e)));
  assert.deepStrictEqual(checkTest(ok).errors, []);
});

test('đề ets_official (bảng đáp án dùng kèm PDF): thiếu exp chỉ là cảnh báo, không phải lỗi', () => {
  const key = { ...bad, type: 'ets_official' };
  const r = checkTest({ ...ok, type: 'ets_official', listening: [{ part: 1, items: [{ id: 1, stem: 'Câu 1', opts: ['A', 'B', 'C', 'D'], ans: 0 }] }] });
  assert.deepStrictEqual(r.errors, []);
  assert.strictEqual(r.warnings.length, 1);
  assert.ok(checkTest({ ...ok, type: 'khac', listening: [{ part: 1, items: [{ id: 1, stem: 'q', opts: ['A', 'B'], ans: 0 }] }] }).errors.some(e => /thiếu exp/.test(e)));
});

test('lựa chọn trùng nhau được phép khi câu có hình (đáp án nằm trong hình), vẫn lỗi khi không có hình', () => {
  const mk = img => ({ ...ok, listening: [{ part: 3, items: [Object.assign({ id: 1, stem: 'Look at the graphic.', opts: ['Area', 'Area', 'Area', 'Area'], ans: 1, exp: 'e' }, img ? { imgSrc: 'img/x.jpg' } : {})] }] });
  assert.deepStrictEqual(checkTest(mk(true)).errors, []);
  assert.ok(checkTest(mk(false)).errors.some(e => /opts trùng/.test(e)));
});
