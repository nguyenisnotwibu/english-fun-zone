/* Giao diện Luyện theo Part và Công thức kinh nghiệm. */
(function (g) {
  var T = g.TOEIC, L = 'ABCD';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function loadAll() {
    var ids = []; ((g.TOEIC_DATA && g.TOEIC_DATA.library) || []).forEach(function (v) { v.tests.forEach(function (t) { ids.push(t.id); }); });
    return Promise.all(ids.map(function (id) { return T.loadTest(id).catch(function () { return null; }); })).then(function (a) { return a.filter(Boolean); });
  }

  function itemHtml(it, name, chosen, key) {
    return '<div class="q"><p><b>' + esc(it.id) + '.</b> ' + esc(it.stem) + ' <span class="muted">(' + esc(it.testId) + ')</span></p>' +
      (it.imgSrc ? '<img class="qimg" alt="Hình câu ' + esc(it.id) + '" src="' + esc(T.asset(it.imgSrc)) + '" onerror="this.outerHTML=\'<p class=warn>Thiếu ảnh của câu này.</p>\'">' : '') +
      it.opts.map(function (o, k) { return '<label class="opt"><input type="radio" name="' + name + '" value="' + k + '"' + (chosen === k ? ' checked' : '') + '> ' + L[k] + '. ' + esc(o) + '</label>'; }).join('') + '</div>';
  }

  function chooser(c) {
    c.innerHTML = '<h1>Luyện theo Part</h1><p class="muted">Chọn Part và số câu; câu lấy ngẫu nhiên từ các đề trong thư viện. Câu sai tự vào Sổ lỗi sai.</p>' +
      '<div class="card"><label>Part: <select id="pp">' + [1, 2, 3, 4, 5, 6, 7].map(function (p) { return '<option value="' + p + '">Part ' + p + '</option>'; }).join('') + '</select></label> ' +
      '<label>Số câu: <select id="pn"><option>5</option><option selected>10</option><option>20</option><option>30</option></select></label> ' +
      '<button class="primary" id="pgo">Bắt đầu</button></div><div id="pmsg" class="muted"></div>';
    c.querySelector('#pgo').onclick = function () {
      var part = Number(c.querySelector('#pp').value), n = Number(c.querySelector('#pn').value), msg = c.querySelector('#pmsg');
      msg.textContent = 'Đang tải đề…';
      loadAll().then(function (tests) {
        var set = T.practiceCore.buildSet(tests, part, n, Date.now());
        if (!set.length) { msg.innerHTML = '<span class="warn">Chưa có câu Part ' + part + ' trong các đề đã nạp.</span>'; return; }
        run(c, set, part);
      });
    };
  }

  function run(c, set, part) {
    var ans = {};
    c.innerHTML = '<h1>Luyện Part ' + part + '</h1>' + set.map(function (it, i) { return '<div class="card">' + itemHtml(it, 'q' + i, undefined) + '</div>'; }).join('') +
      '<p><button class="primary" id="psub">Nộp bài</button></p>';
    c.querySelectorAll('input[type=radio]').forEach(function (r) { r.onchange = function () { ans[T.practiceCore.key(set[Number(r.name.slice(1))])] = Number(r.value); }; });
    c.querySelector('#psub').onclick = function () {
      var r = T.practiceCore.gradeSet(set, ans), by = {};
      r.wrong.forEach(function (w) { (by[w.testId] = by[w.testId] || []).push(w); });
      var now = Date.now();
      if (T.mistakes) Object.keys(by).forEach(function (t) { T.mistakes.record(t, by[t], now); });
      var bp = {}; bp[part] = { correct: r.correct, total: r.total };
      if (T.history) T.history.add({ testId: 'luyen-part-' + part, kind: 'PART', correct: r.correct, total: r.total, byPart: bp, ts: now });
      var wrong = {}; r.wrong.forEach(function (w) { wrong[w.testId + ':' + w.id] = 1; });
      c.innerHTML = '<h1>Kết quả Part ' + part + '</h1><div class="card"><p class="big">' + r.correct + ' / ' + r.total + ' câu đúng</p></div>' +
        set.map(function (it) {
          var k = T.practiceCore.key(it), a = ans[k];
          return '<div class="card"><div class="q ' + (wrong[k] ? 'bad' : 'good') + '"><p><b>' + esc(it.id) + '.</b> ' + esc(it.stem) + ' <span class="muted">(' + esc(it.testId) + ')</span></p>' +
            '<p>Bạn chọn: <b>' + (a == null ? '(bỏ trống)' : L[a]) + '</b> · Đáp án: <b>' + L[it.ans] + '</b></p>' + (it.exp ? '<p class="muted">' + esc(it.exp) + '</p>' : '') + '</div></div>';
        }).join('') + '<p><button class="primary" id="pagain">Luyện tiếp</button> <a href="#/luyen-tap/loi-sai">Xem Sổ lỗi sai</a></p>';
      c.querySelector('#pagain').onclick = function () { chooser(c); };
    };
  }

  function tips(c) {
    var list = (g.TOEIC_DATA && g.TOEIC_DATA.tips) || [];
    c.innerHTML = '<h1>Công thức kinh nghiệm</h1>' + (list.length ? '' : '<p class="muted">Chưa có công thức nào. Nội dung sẽ được soạn từ tài liệu của thầy.</p>') +
      [1, 2, 3, 4, 5, 6, 7].map(function (p) {
        var ts = list.filter(function (t) { return t.part === p; });
        if (!ts.length) return '';
        return '<div class="card"><h3>Part ' + p + '</h3>' + ts.map(function (t) {
          return '<details><summary><b>' + esc(t.title) + '</b></summary><p>' + esc(t.body) + '</p>' + (t.example ? '<p class="muted">Ví dụ: ' + esc(t.example) + '</p>' : '') + '</details>';
        }).join('') + '</div>';
      }).join('');
  }

  T.practice = T.practice || {};
  T.practice.part = chooser;
  T.practice['cong-thuc'] = tips;
})(window);
