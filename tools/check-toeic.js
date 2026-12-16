// Kiểm tra dữ liệu TOEIC:   node tools/check-toeic.js     (thoát 1 nếu có LỖI)
//   data/toeic/tests/*.js  - đề thi: cấu trúc, đáp án, lời giải
//   data/toeic/lessons/*.js, data/toeic/vocab/*.js, data/toeic/sw/*.js - chỉ kiểm cú pháp (sẽ mở rộng khi có dữ liệu)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const txt = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();

/** @param {object} test đề thi dạng {listening:[{part,items:[...]}],reading:[...]} @returns {{errors:string[],warnings:string[]}} */
function checkTest(test) {
  const errors = [], warnings = [];
  if (!test || typeof test !== 'object') return { errors: ['đề không phải đối tượng'], warnings };
  if (!Array.isArray(test.listening) || !Array.isArray(test.reading)) {
    errors.push('thiếu mảng listening hoặc reading');
    return { errors, warnings };
  }
  if (!(typeof test.durationMin === 'number' && test.durationMin > 0)) errors.push('durationMin phải là số dương');
  const seen = new Set();
  for (const part of [...test.listening, ...test.reading]) {
    const where = 'Part ' + part.part;
    if (!Array.isArray(part.items)) { errors.push(where + ': thiếu items'); continue; }
    for (const it of part.items) {
      const at = where + ', id ' + it.id;
      if (!Number.isInteger(it.id)) errors.push(where + ': id không phải số nguyên');
      else if (seen.has(it.id)) errors.push('id trùng: ' + it.id + ' (' + where + ')');
      else seen.add(it.id);
      const opts = it.opts;
      if (!Array.isArray(opts) || opts.length < 2) { errors.push(at + ': thiếu lựa chọn'); continue; }
      if (!it.imgSrc && new Set(opts.map(o => txt(o).toLowerCase())).size !== opts.length) errors.push(at + ': opts trùng nhau');
      if (!Number.isInteger(it.ans) || it.ans < 0 || it.ans >= opts.length) errors.push(at + ': ans (' + it.ans + ') ngoài 0..' + (opts.length - 1));
      if (!txt(it.exp)) (test.type === 'ets_official' ? warnings : errors).push(at + ': thiếu exp (lời giải)');
    }
  }
  return { errors, warnings };
}

function loadWindow(file) {
  const win = { TOEIC_DATA: { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} } };
  win.window = win;
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), win, { filename: file, timeout: 5000 });
  return win;
}

function main() {
  let err = 0, tot = 0;
  const E = (...a) => { console.log('LOI     ', ...a); err++; };
  const dir = d => { const p = path.join(ROOT, 'data', 'toeic', d); return fs.existsSync(p) ? fs.readdirSync(p).filter(f => f.endsWith('.js')).map(f => path.join(p, f)) : []; };
  for (const f of dir('tests')) {
    try {
      const win = loadWindow(f);
      for (const [id, t] of Object.entries(win.TOEIC_DATA.tests)) {
        tot++;
        const r = checkTest(t);
        r.errors.forEach(e => E(path.basename(f), id, e));
        r.warnings.forEach(w => console.log('CANH BAO', path.basename(f), id, w));
      }
    } catch (e) { E(path.basename(f), 'cú pháp:', e.message); }
  }
  for (const d of ['lessons', 'vocab', 'sw']) for (const f of dir(d)) {
    try { loadWindow(f); tot++; } catch (e) { E(d + '/' + path.basename(f), 'cú pháp:', e.message); }
  }
  console.log('\n' + tot + ' mục TOEIC đã kiểm tra — ' + err + ' lỗi');
  process.exit(err ? 1 : 0);
}

if (require.main === module) main();
module.exports = { checkTest };
