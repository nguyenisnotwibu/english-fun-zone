/* Giao diện Sổ lỗi sai và Lịch sử luyện bài. */
(function (g) {
  var T = g.TOEIC;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var L = 'ABCD';

  function lookup(test, id) {
    var parts = test.listening.concat(test.reading);
    for (var i = 0; i < parts.length; i++) for (var j = 0; j < parts[i].items.length; j++) if (parts[i].items[j].id === id) return parts[i].items[j];
    return null;
  }

  function mistakesPage(c) {
    var part = '', showDone = false;
    function draw() {
      var f = { resolved: showDone ? undefined : false };
      if (part) f.part = Number(part);
      var list = T.mistakes.list(f);
      c.innerHTML = '<h1>Sổ lỗi sai</h1><p class="muted">Các câu đã làm sai hoặc bỏ trống. Bấm "Đã hiểu" khi bạn đã ôn xong câu đó.</p>' +
        '<p><label>Part: <select id="mf"><option value="">Tất cả</option>' + [1, 2, 3, 4, 5, 6, 7].map(function (p) { return '<option value="' + p + '"' + (String(p) === part ? ' selected' : '') + '>Part ' + p + '</option>'; }).join('') + '</select></label> ' +
        '<label><input type="checkbox" id="md"' + (showDone ? ' checked' : '') + '> Hiện cả câu đã hiểu</label></p>' +
        (list.length ? list.map(function (m, i) {
          return '<div class="card" data-i="' + i + '"><b>Part ' + esc(m.part) + ' · câu ' + esc(m.id) + '</b> <span class="muted">(' + esc(m.testId) + ')</span><div data-body>Đang tải đề…</div>' +
            (m.resolved ? '<span class="chip">Đã hiểu</span>' : '<button class="primary" data-r="' + i + '">Đã hiểu</button>') + '</div>';
        }).join('') : '<p class="muted">Chưa có câu sai nào. Làm một đề để bắt đầu.</p>');
      c.querySelector('#mf').onchange = function (e) { part = e.target.value; draw(); };
      c.querySelector('#md').onchange = function (e) { showDone = e.target.checked; draw(); };
      c.querySelectorAll('button[data-r]').forEach(function (b) { b.onclick = function () { var m = list[Number(b.getAttribute('data-r'))]; T.mistakes.resolve(m.testId, m.id); draw(); }; });
      list.forEach(function (m, i) {
        T.loadTest(m.testId).then(function (t) {
          var it = lookup(t, m.id), el = c.querySelector('.card[data-i="' + i + '"] [data-body]');
          if (!it || !el) return;
          el.innerHTML = '<p>' + esc(it.stem) + '</p><p>Bạn chọn: <b>' + (m.chosen == null ? '(bỏ trống)' : L[m.chosen]) + '</b> · Đáp án: <b>' + L[m.ans] + '</b></p><p class="muted">' + esc(it.exp) + '</p>';
        }, function () { var el = c.querySelector('.card[data-i="' + i + '"] [data-body]'); if (el) el.textContent = 'Không tải được đề này.'; });
      });
    }
    draw();
  }

  function historyPage(c) {
    var list = T.history.list();
    c.innerHTML = '<h1>Lịch sử luyện bài</h1>' + (list.length ? '<div class="card"><table class="tb"><tr><th>Ngày</th><th>Đề</th><th>Kết quả</th></tr>' + list.map(function (h) {
      return '<tr><td>' + esc(new Date(h.ts).toLocaleString('vi-VN')) + '</td><td>' + esc(h.testId) + '</td><td>' + esc(h.correct) + ' / ' + esc(h.total) + '</td></tr>';
    }).join('') + '</table></div>' : '<p class="muted">Chưa có bài nào.</p>');
  }

  T.rooms = T.rooms || {};
  T.rooms['lich-su'] = historyPage;
  T.practice = T.practice || {};
  T.practice['loi-sai'] = mistakesPage;
  T.app.register('luyen-tap', function (c, sub) {
    var fn = T.practice[sub[0]];
    if (fn) fn(c); else c.innerHTML = '<h1>Đang soạn</h1><p class="muted">Mục này chưa có nội dung.</p>';
  });
})(window);
