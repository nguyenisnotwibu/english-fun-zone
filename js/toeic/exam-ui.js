/* Giao diện phòng thi Nghe–Đọc: thư viện đề → làm bài (đồng hồ, Part, audio) → kết quả. */
(function (g) {
  var T = g.TOEIC, timer = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(ms) { var s = Math.ceil(ms / 1000), m = Math.floor(s / 60); return (m < 10 ? '0' : '') + m + ' : ' + (s % 60 < 10 ? '0' : '') + (s % 60); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  var LABEL = 'ABCD';

  var libOpt = { q: '', sort: '' };

  function library(c) {
    stop();
    var lib = (g.TOEIC_DATA && g.TOEIC_DATA.library) || [];
    var hist = T.history ? T.history.list() : [];
    c.innerHTML = '<h1>Phòng thi Nghe – Đọc</h1><p class="muted">Chọn một đề để làm. <a href="#/phong-thi/lich-su">Lịch sử luyện bài</a></p>' +
      (lib.length ? '<p><input type="search" id="lib-q" placeholder="Tìm đề…" value="' + esc(libOpt.q) + '"> ' +
        '<select id="lib-s"><option value="">Thứ tự mặc định</option><option value="name-desc">Tên Z → A</option><option value="todo">Đề chưa làm lên trước</option></select></p><div id="lib-list"></div>' : '<p class="warn">Chưa có đề nào.</p>');
    if (!lib.length) return;
    var sel = c.querySelector('#lib-s'); sel.value = libOpt.sort;
    function list() {
      var v = T.library.view(lib, hist, libOpt), box = c.querySelector('#lib-list');
      box.innerHTML = v.length ? v.map(function (grp) {
        return '<div class="card"><h3>' + esc(grp.vol) + '</h3>' + grp.tests.map(function (t) {
          return '<button class="primary" data-id="' + esc(t.id) + '">' + esc(t.name) + '</button>' +
            (t.done ? ' <span class="chip">Đã làm · cao nhất ' + t.best + '/200</span>' : '') + ' ';
        }).join('') + '</div>';
      }).join('') : '<p class="muted">Không có đề nào khớp.</p>';
      box.querySelectorAll('button[data-id]').forEach(function (b) {
        b.onclick = function () {
          b.disabled = true;
          T.loadTest(b.getAttribute('data-id')).then(function (t) { run(c, t); }, function (e) { box.insertAdjacentHTML('beforeend', '<p class="warn">' + esc(e.message) + '</p>'); b.disabled = false; });
        };
      });
    }
    c.querySelector('#lib-q').oninput = function (e) { libOpt.q = e.target.value; list(); };
    sel.onchange = function () { libOpt.sort = sel.value; list(); };
    list();
  }

  function partsOf(t) { return t.listening.concat(t.reading); }

  function run(c, test) {
    stop();
    var st = T.exam.start(test, Date.now()), parts = partsOf(test), cur = 0;
    function draw() {
      var p = parts[cur];
      c.innerHTML = '<div class="ex-bar"><b>' + esc(test.name) + '</b><span id="ex-tm" class="ex-tm"></span><button class="primary" id="ex-sub">Nộp bài</button></div>' +
        '<div class="ex-tabs">' + parts.map(function (q, i) { return '<button class="tn-link' + (i === cur ? ' on' : '') + '" data-i="' + i + '">Part ' + q.part + '</button>'; }).join('') + '</div>' +
        '<div class="card"><h3>' + esc(p.title) + '</h3><p class="muted">' + esc(p.instr || '') + '</p>' +
        (p.audioSrc ? '<audio controls src="' + esc(T.asset(p.audioSrc)) + '" data-a></audio><p class="warn" hidden data-ae>Thiếu tệp audio của Part này.</p>' : '') +
        p.items.map(function (it) {
          return '<div class="q"><p><b>' + esc(it.id) + '.</b> ' + esc(it.stem) + '</p>' +
            (it.imgSrc ? '<img class="qimg" alt="Tranh câu ' + esc(it.id) + '" src="' + esc(T.asset(it.imgSrc)) + '" onerror="this.outerHTML=\'<p class=warn>Thiếu ảnh của câu này.</p>\'">' : '') +
            it.opts.map(function (o, k) {
              return '<label class="opt"><input type="radio" name="q' + esc(it.id) + '" value="' + k + '"' + (st.answers[it.id] === k ? ' checked' : '') + '> ' + LABEL[k] + '. ' + esc(o) + '</label>';
            }).join('') + '</div>';
        }).join('') + '</div>';
      c.querySelectorAll('input[type=radio]').forEach(function (r) { r.onchange = function () { T.exam.answer(st, Number(r.name.slice(1)), Number(r.value)); }; });
      c.querySelectorAll('.ex-tabs button').forEach(function (b) { b.onclick = function () { cur = Number(b.getAttribute('data-i')); draw(); tick(); }; });
      var au = c.querySelector('audio[data-a]'); if (au) au.onerror = function () { c.querySelector('[data-ae]').hidden = false; };
      c.querySelector('#ex-sub').onclick = function () { if (confirm('Nộp bài ngay?')) done(); };
    }
    function tick() { var ms = T.exam.remainingMs(st, Date.now()), el = c.querySelector('#ex-tm'); if (el) el.textContent = fmt(ms); if (ms <= 0) done(); }
    function done() {
      stop();
      var r = T.exam.finish(st);
      if (T.mistakes) T.mistakes.record(test.id || test.name, r.wrong, Date.now());
      if (T.history) T.history.add({ testId: test.id || test.name, kind: 'LR', correct: r.correct, total: r.total, byPart: r.byPart, ts: Date.now() });
      result(c, test, st, r);
    }
    draw(); tick(); timer = setInterval(tick, 1000);
  }

  function result(c, test, st, r) {
    var wrongById = {}; r.wrong.forEach(function (w) { wrongById[w.id] = w; });
    c.innerHTML = '<h1>Kết quả</h1><div class="card"><p class="big">' + r.correct + ' / ' + r.total + ' câu đúng</p>' +
      (r.scaled && r.scaled.total !== null ? '<p>Điểm quy đổi ước lượng: <b>' + r.scaled.total + ' / 990</b> (Listening ' + r.scaled.listening + ' · Reading ' + r.scaled.reading + ')</p><p class="muted">Chỉ là ước lượng theo tỉ lệ câu đúng, không phải thang điểm chính thức của ETS.</p>' : '') +
      Object.keys(r.byPart).map(function (p) { var b = r.byPart[p]; return '<span class="chip">Part ' + esc(p) + ': ' + b.correct + '/' + b.total + '</span> '; }).join('') + '</div>' +
      partsOf(test).map(function (p) {
        return '<div class="card"><h3>' + esc(p.title) + '</h3>' + p.items.map(function (it) {
          var w = wrongById[it.id], mine = st.answers[it.id];
          return '<div class="q ' + (w ? 'bad' : 'good') + '"><p><b>' + esc(it.id) + '.</b> ' + esc(it.stem) + '</p>' +
            '<p>Bạn chọn: <b>' + (mine == null ? '(bỏ trống)' : LABEL[mine]) + '</b> · Đáp án: <b>' + LABEL[it.ans] + '</b></p><p class="muted">' + esc(it.exp) + '</p></div>';
        }).join('') + '</div>';
      }).join('') + '<p><button class="primary" id="back">Về thư viện đề</button></p>';
    c.querySelector('#back').onclick = function () { library(c); };
  }

  T.rooms = T.rooms || {};
  T.rooms['nghe-doc'] = library;
  T.app.register('phong-thi', function (c, sub) {
    var fn = T.rooms[sub[0] || 'nghe-doc'];
    if (fn) fn(c); else c.innerHTML = '<h1>Đang soạn</h1><p class="muted">Mục này chưa có nội dung.</p>';
  });
  T.examUi = { library: library };
})(window);
