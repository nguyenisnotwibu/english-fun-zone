const test = require('node:test');
const assert = require('node:assert');

function setup(onAppend) {
  const loaded = [];
  globalThis.window = globalThis;
  globalThis.TOEIC_DATA = { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
  globalThis.document = {
    createElement: () => ({}),
    head: { appendChild(s) { loaded.push(s.src); setTimeout(() => onAppend(s), 0); } },
  };
  delete require.cache[require.resolve('../../js/toeic/data.js')];
  require('../../js/toeic/data.js');
  return { loaded, TOEIC: globalThis.TOEIC };
}

test('loadTest nạp data/toeic/tests/<id>.js và trả đề', async () => {
  const { loaded, TOEIC } = setup(s => { globalThis.TOEIC_DATA.tests['ets-01'] = { name: 'Đề 01' }; s.onload(); });
  const t = await TOEIC.loadTest('ets-01');
  assert.strictEqual(t.name, 'Đề 01');
  assert.deepStrictEqual(loaded, ['data/toeic/tests/ets-01.js']);
});

test('loadTest gọi lần hai dùng bản đã nạp, không nạp lại', async () => {
  const { loaded, TOEIC } = setup(s => { globalThis.TOEIC_DATA.tests['ets-01'] = { name: 'x' }; s.onload(); });
  await TOEIC.loadTest('ets-01');
  await TOEIC.loadTest('ets-01');
  assert.strictEqual(loaded.length, 1);
});

test('loadTest từ chối khi tệp tải lỗi hoặc không đăng ký đề đúng id', async () => {
  const a = setup(s => s.onerror());
  await assert.rejects(a.TOEIC.loadTest('khong-co'), /khong-co/);
  const b = setup(s => s.onload());
  await assert.rejects(b.TOEIC.loadTest('rong'), /rong/);
});

test('loadTest gắn id vào đề nếu đề chưa có (để sổ lỗi sai nạp lại đúng đề)', async () => {
  const { TOEIC } = setup(s => { globalThis.TOEIC_DATA.tests['ets-02'] = { name: 'Đề 02' }; s.onload(); });
  const t = await TOEIC.loadTest('ets-02');
  assert.strictEqual(t.id, 'ets-02');
});

test('asset: ghép địa chỉ gốc từ TOEIC_CONFIG.assetBase, giữ nguyên đường dẫn tuyệt đối, null → ""', () => {
  const { TOEIC } = setup(() => {});
  globalThis.TOEIC_CONFIG = { assetBase: '' };
  assert.strictEqual(TOEIC.asset('audio/ets/part1/test01.mp3'), 'audio/ets/part1/test01.mp3');
  globalThis.TOEIC_CONFIG = { assetBase: 'https://cdn.example.com/x/' };
  assert.strictEqual(TOEIC.asset('img/a.jpg'), 'https://cdn.example.com/x/img/a.jpg');
  assert.strictEqual(TOEIC.asset('https://other.com/a.mp3'), 'https://other.com/a.mp3');
  assert.strictEqual(TOEIC.asset(null), '');
  globalThis.TOEIC_CONFIG = { assetBase: 'https://cdn.example.com/x' };
  assert.strictEqual(TOEIC.asset('img/a.jpg'), 'https://cdn.example.com/x/img/a.jpg');
});
