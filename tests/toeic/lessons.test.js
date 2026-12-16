const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = path.join(__dirname, '..', '..', 'data', 'toeic', 'lessons');
const files = fs.readdirSync(dir).filter(f => /^cd-\d\d\.js$/.test(f));

files.forEach(f => {
  test('bài ' + f + ': đúng định dạng Lesson, có source, đáp án nằm trong lựa chọn', () => {
    const win = { TOEIC_DATA: { lessons: {} } }; win.window = win;
    vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), win);
    const id = f.replace('.js', '');
    const L = win.TOEIC_DATA.lessons[id];
    assert.ok(L, 'không đăng ký lessons.' + id);
    assert.strictEqual(L.id, id);
    assert.ok(['slide-thay', 'ban-nhap-ai'].includes(L.source), 'source sai: ' + L.source);
    assert.ok(L.tabs.knowledge.length >= 5 && L.tabs.knowledge.length <= 8, 'khối kiến thức ' + L.tabs.knowledge.length);
    assert.ok(L.tabs.vocab.length >= 10 && L.tabs.vocab.length <= 15, 'từ vựng ' + L.tabs.vocab.length);
    assert.ok(L.tabs.exercise.length >= 6 && L.tabs.exercise.length <= 10, 'bài tập ' + L.tabs.exercise.length);
    L.tabs.knowledge.forEach(k => assert.ok(k.text && k.text.length > 40));
    L.tabs.vocab.forEach(w => assert.ok(w.id && w.en && w.vi));
    L.tabs.exercise.forEach((q, i) => {
      assert.ok(q.stem && q.exp, 'câu ' + (i + 1) + ' thiếu stem/exp');
      assert.strictEqual(q.opts.length, 4);
      assert.strictEqual(new Set(q.opts).size, 4, 'câu ' + (i + 1) + ' trùng lựa chọn');
      assert.ok(Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4);
    });
  });
});
