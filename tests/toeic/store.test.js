const test = require('node:test');
const assert = require('node:assert');

function fakeStorage(opts = {}) {
  const m = new Map();
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { if (opts.failSet) throw new Error('QuotaExceededError'); m.set(k, String(v)); },
    removeItem: k => m.delete(k),
  };
}
function load(storage) {
  globalThis.localStorage = storage;
  delete require.cache[require.resolve('../../js/toeic/store.js')];
  return require('../../js/toeic/store.js');
}

test('get trả fallback khi chưa có khoá', () => {
  const s = load(fakeStorage());
  assert.strictEqual(s.get('history', 'rong'), 'rong');
});

test('set rồi get trả đúng giá trị (đối tượng)', () => {
  const s = load(fakeStorage());
  assert.strictEqual(s.set('history', [{ a: 1 }]), true);
  assert.deepStrictEqual(s.get('history', []), [{ a: 1 }]);
});

test('khoá được lưu với tiền tố toeic:', () => {
  const st = fakeStorage();
  const s = load(st);
  s.set('x', 5);
  assert.strictEqual(st.getItem('toeic:x'), '5');
});

test('set trả false và không ném khi localStorage đầy', () => {
  const s = load(fakeStorage({ failSet: true }));
  assert.strictEqual(s.set('x', 1), false);
});

test('get trả fallback khi dữ liệu hỏng, không ném', () => {
  const st = fakeStorage();
  st.setItem('toeic:x', '{hong');
  const s = load(st);
  assert.strictEqual(s.get('x', 'fb'), 'fb');
});

test('không có localStorage: available=false, get trả fallback, set trả false', () => {
  const s = load(undefined);
  assert.strictEqual(s.available, false);
  assert.strictEqual(s.get('x', 7), 7);
  assert.strictEqual(s.set('x', 1), false);
});
