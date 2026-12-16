const test = require('node:test');
const assert = require('node:assert');
const ai = require('../../js/toeic/ai.js');

const REQ = { classCode: 'LOP6A', studentId: 's1', kind: 'writing', prompt: 'p', answer: 'A man sits.', qNo: 1 };
function resp(status, body) { return Promise.resolve({ ok: status >= 200 && status < 300, status: status, json: function () { return Promise.resolve(body); } }); }

test.beforeEach(function () { ai.clearPending(); });

test('200 -> ok:true kèm feedback, gọi POST {endpoint}/grade', async function () {
  let seen;
  const r = await ai.grade(REQ, { endpoint: 'https://x.example/', fetch: function (url, init) { seen = { url: url, init: init }; return resp(200, { feedback: '{"a":1}' }); } });
  assert.deepStrictEqual(r, { ok: true, feedback: '{"a":1}' });
  assert.strictEqual(seen.url, 'https://x.example/grade');
  assert.strictEqual(seen.init.method, 'POST');
  assert.deepStrictEqual(JSON.parse(seen.init.body), REQ);
  assert.strictEqual(ai.pending().length, 0);
});

test('ném lỗi mạng -> offline và bài vào pending()', async function () {
  const r = await ai.grade(REQ, { endpoint: 'https://x.example', fetch: function () { return Promise.reject(new TypeError('network')); } });
  assert.deepStrictEqual(r, { ok: false, reason: 'offline' });
  const p = ai.pending();
  assert.strictEqual(p.length, 1);
  assert.strictEqual(p[0].answer, 'A man sits.');
});

test('503/502 -> offline (xếp hàng); 401/403 -> unauthorized; 429 -> limit; 400 -> invalid, không xếp hàng', async function () {
  let qn = 100;
  async function reason(status) { return (await ai.grade(Object.assign({}, REQ, { qNo: ++qn }), { endpoint: 'e', fetch: function () { return resp(status, {}); } })).reason; }
  assert.strictEqual(await reason(401), 'unauthorized');
  assert.strictEqual(await reason(403), 'unauthorized');
  assert.strictEqual(await reason(429), 'limit');
  assert.strictEqual(await reason(400), 'invalid');
  assert.strictEqual(ai.pending().length, 0);
  assert.strictEqual(await reason(503), 'offline');
  assert.strictEqual(await reason(502), 'offline');
  assert.strictEqual(ai.pending().length, 2);
});

test('200 nhưng thiếu feedback -> offline; thiếu endpoint -> invalid', async function () {
  assert.strictEqual((await ai.grade(REQ, { endpoint: 'e', fetch: function () { return resp(200, {}); } })).reason, 'offline');
  assert.strictEqual((await ai.grade(REQ, { fetch: function () { return resp(200, { feedback: 'x' }); } })).reason, 'invalid');
});

test('dùng TOEIC.store (khoá toeic:pending) khi có; pending giới hạn 50 bài', function () {
  const mem = {};
  globalThis.TOEIC = globalThis.TOEIC || {};
  const old = globalThis.TOEIC.store;
  globalThis.TOEIC.store = { available: true, get: function (k, f) { return k in mem ? mem[k] : f; }, set: function (k, v) { mem[k] = v; return true; } };
  try {
    ai.enqueue(REQ);
    assert.strictEqual(mem.pending.length, 1);
    for (let i = 0; i < 60; i++) ai.enqueue(Object.assign({}, REQ, { qNo: 1000 + i, answer: 'a' + i }));
    assert.strictEqual(ai.pending().length, 50);
    assert.strictEqual(ai.pending()[49].answer, 'a59');
    ai.clearPending();
    assert.strictEqual(ai.pending().length, 0);
  } finally { globalThis.TOEIC.store = old; }
});

test('404/500 -> invalid, không xếp hàng (lỗi cấu hình không gửi lại mãi)', async function () {
  for (const st of [404, 500]) assert.strictEqual((await ai.grade(REQ, { endpoint: 'e', fetch: function () { return resp(st, {}); } })).reason, 'invalid');
  assert.strictEqual(ai.pending().length, 0);
});

test('enqueue cùng (kind,qNo,studentId,prompt) không nhân đôi', function () {
  ai.enqueue(REQ); ai.enqueue(Object.assign({}, REQ, { answer: 'bản mới' }));
  assert.strictEqual(ai.pending().length, 1);
  assert.strictEqual(ai.pending()[0].answer, 'bản mới');
});

test('flushPending: gửi lại, thành công thì bỏ khỏi hàng đợi, thất bại thì giữ', async function () {
  ai.enqueue(REQ); ai.enqueue(Object.assign({}, REQ, { qNo: 2 }));
  let n = 0;
  const out = await ai.flushPending({ endpoint: 'e', fetch: function () { n++; return n === 1 ? resp(200, { feedback: '{}' }) : resp(503, {}); } });
  assert.deepStrictEqual(out, { sent: 1, left: 1 });
  assert.strictEqual(ai.pending().length, 1);
  assert.strictEqual(ai.pending()[0].qNo, 2);
});

test('store.set thất bại: bài vừa xếp hàng không bị mất', function () {
  const g = globalThis; const old = g.TOEIC;
  g.TOEIC = { store: { available: true, get: function () { return []; }, set: function () { return false; } } };
  try { ai.clearPending(); ai.enqueue(REQ); assert.strictEqual(ai.pending().length, 1); } finally { g.TOEIC = old; }
});
