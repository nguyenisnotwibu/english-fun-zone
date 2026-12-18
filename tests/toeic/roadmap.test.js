const test = require('node:test');
const assert = require('node:assert');
const rm = require('../../js/toeic/roadmap.js');

const chang = { id: 'c1', title: 'Chặng 1', lessons: ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9'], checkpoint: { id: 'k1', title: 'Kiểm tra' } };
const roadmap = { grammar: { chang: [chang, { id: 'c2', title: 'C2', lessons: ['m1', 'm2'], checkpoint: { id: 'k2', title: 'K2' } }] } };

test('checkpointOpen: xong 8/9 → false, xong 9/9 → true', () => {
  const done = {}; chang.lessons.slice(0, 8).forEach(l => done[l] = true);
  assert.strictEqual(rm.checkpointOpen(chang, done), false);
  done.l9 = true;
  assert.strictEqual(rm.checkpointOpen(chang, done), true);
});

test('progress đếm đúng, percent làm tròn xuống, id lạ không gây lỗi', () => {
  const done = { l1: true, l2: true, m1: true, khongco: true, l3: false };
  const p = rm.progress(roadmap, done);
  assert.deepStrictEqual(p, { learned: 3, total: 11, percent: 27 });
  assert.deepStrictEqual(rm.progress({}, {}), { learned: 0, total: 0, percent: 0 });
});

test('sourceNote: chỉ bài ban-nhap-ai có nhãn nháp, slide-thay và bài lạ thì không', () => {
  assert.strictEqual(rm.sourceNote({ source: 'slide-thay' }), '');
  assert.strictEqual(rm.sourceNote(null), '');
  assert.strictEqual(rm.sourceNote({}), '');
  assert.strictEqual(rm.sourceNote({ source: 'ban-nhap-ai' }), 'Bản nháp do AI soạn, chờ thầy duyệt');
});

test('swTree: 5 mục theo spec; Nói 5 nhóm câu, Viết 3 nhóm, mục chưa có tài liệu đánh dấu pending', () => {
  const crit = require('../../js/toeic/criteria.js');
  const t = rm.swTree(crit);
  assert.deepStrictEqual(t.map(s => s.id), ['ly-thuyet', 'tu-vung-mau-cau', 'noi', 'viet', 'on-tap']);
  const by = id => t.find(s => s.id === id);
  assert.strictEqual(by('noi').items.length, 5);
  assert.strictEqual(by('viet').items.length, 3);
  assert.strictEqual(by('noi').items[0].range, 'Câu 1–2');
  assert.strictEqual(by('viet').items[2].range, 'Câu 8');
  assert.deepStrictEqual(by('noi').items[0].criteria, ['Phát âm', 'Ngữ điệu & Trọng âm']);
  assert.strictEqual(by('ly-thuyet').pending, true);
  assert.strictEqual(by('noi').pending, undefined);
  assert.ok(by('on-tap').items.every(i => /^#\//.test(i.hash)));
});
