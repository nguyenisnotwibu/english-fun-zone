const test = require('node:test');
const assert = require('node:assert');

function load() {
  const m = new Map();
  globalThis.localStorage = { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
  for (const f of ['store', 'mistakes']) delete require.cache[require.resolve('../../js/toeic/' + f + '.js')];
  return require('../../js/toeic/mistakes.js');
}
const W = (id, part, chosen = null, ans = 0) => ({ id, part, chosen, ans });

test('list({part:3}) chỉ trả câu sai của Part 3', () => {
  const { mistakes } = load();
  mistakes.record('t1', [W(1, 1), W(40, 3), W(41, 3)], 1000);
  assert.deepStrictEqual(mistakes.list({ part: 3 }).map(x => x.id).sort(), [40, 41]);
});

test('resolve đánh dấu đã sửa; list({resolved:false}) bỏ câu đó đi', () => {
  const { mistakes } = load();
  mistakes.record('t1', [W(1, 1), W(2, 1)], 1000);
  mistakes.resolve('t1', 1);
  assert.deepStrictEqual(mistakes.list({ resolved: false }).map(x => x.id), [2]);
  assert.deepStrictEqual(mistakes.list({ resolved: true }).map(x => x.id), [1]);
});

test('ghi cùng câu sai hai lần không nhân đôi (khoá testId+id) và mở lại câu đã sửa', () => {
  const { mistakes } = load();
  mistakes.record('t1', [W(5, 2, 1)], 1000);
  mistakes.resolve('t1', 5);
  mistakes.record('t1', [W(5, 2, 3)], 2000);
  const all = mistakes.list();
  assert.strictEqual(all.length, 1);
  assert.strictEqual(all[0].chosen, 3);
  assert.strictEqual(all[0].resolved, false);
});

test('cùng id ở hai đề khác nhau là hai câu khác nhau; list mới nhất trước', () => {
  const { mistakes } = load();
  mistakes.record('t1', [W(1, 1)], 1000);
  mistakes.record('t2', [W(1, 1)], 2000);
  const all = mistakes.list();
  assert.strictEqual(all.length, 2);
  assert.strictEqual(all[0].testId, 't2');
});

test('câu bỏ trống (chosen null) vẫn vào sổ lỗi sai', () => {
  const { mistakes } = load();
  mistakes.record('t1', [W(9, 5, null)], 1000);
  assert.strictEqual(mistakes.list()[0].chosen, null);
});

test('history.add rồi list: mới nhất trước, tối đa 200 mục', () => {
  const { history } = load();
  for (let i = 0; i < 205; i++) history.add({ testId: 't', kind: 'LR', correct: i, total: 200, byPart: {}, ts: i });
  const l = history.list();
  assert.strictEqual(l.length, 200);
  assert.strictEqual(l[0].ts, 204);
});
