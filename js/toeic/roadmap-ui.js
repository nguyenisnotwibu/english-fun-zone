/* Giao diện Lộ trình Listening & Reading, Ngữ pháp và màn bài học (tab Kiến thức / Từ vựng / Bài tập). */
(function (g) {
  var T = g.TOEIC;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function done() { return T.store.get('toeic:done', {}); }

  function loadLesson(id) {
    var D = g.TOEIC_DATA;
    if (D.lessons[id]) return Promise.resolve(D.lessons[id]);
    return new Promise(function (ok) {
      var s = g.document.createElement('script');
      s.src = 'data/toeic/lessons/' + id + '.js';
      s.onload = function () { ok(D.lessons[id] || null); };
      s.onerror = function () { ok(null); };
      g.document.head.appendChild(s);
    });
  }

  function bar(roadmap) {
    var p = T.roadmap.progress(roadmap, done());
    return '<div class="card"><b>Tiến độ:</b> Đã học ' + p.learned + '/' + p.total + ' · ' + p.percent + '%</div>';
  }

  function changHtml(ch) {
    var d = done(), open = T.roadmap.checkpointOpen(ch, d);
    return '<div class="card"><h3>' + esc(ch.title) + '</h3>' + (ch.lessons || []).map(function (id) {
      return '<a class="chip" href="#/bai/' + esc(id) + '">' + (d[id] ? '✓ ' : '') + esc(((g.TOEIC_DATA.roadmap || {}).titles || {})[id] || id) + '</a> ';
    }).join('') + (ch.checkpoint ? '<p>' + (open ? '<b>Checkpoint: ' + esc(ch.checkpoint.title) + '</b>' : '<span class="muted">🔒 Checkpoint “' + esc(ch.checkpoint.title) + '” mở khi học xong mọi chuyên đề của chặng.</span>') + '</p>' : '') + '</div>';
  }

  function lr(c) {
    var R = (g.TOEIC_DATA && g.TOEIC_DATA.roadmap) || {};
    c.innerHTML = '<h1>Lộ trình Listening & Reading</h1>' + bar(R) +
      '<h2>Listening</h2>' + (((R.listening || {}).parts || []).map(function (p) { return '<h3>Part ' + p.part + '</h3>' + p.chang.map(changHtml).join(''); }).join('')) +
      '<h2>Ngữ pháp</h2><p><a href="#/ngu-phap">Mở lộ trình ngữ pháp</a></p>';
  }

  function grammar(c) {
    var R = (g.TOEIC_DATA && g.TOEIC_DATA.roadmap) || {}, ch = (R.grammar && R.grammar.chang) || [];
    c.innerHTML = '<h1>Ngữ pháp</h1>' + bar(R) + (ch.length ? ch.map(changHtml).join('') : '<p class="muted">Chưa có chuyên đề nào. Nội dung 44 chuyên đề sẽ được nạp từ tài liệu của thầy.</p>');
  }

  function lesson(c, sub) {
    var id = sub[0];
    c.innerHTML = '<p><a href="#/lo-trinh/lr">← Lộ trình</a></p><h1>' + esc((((g.TOEIC_DATA.roadmap || {}).titles) || {})[id] || id) + '</h1><p class="muted">Đang tải…</p>';
    loadLesson(id).then(function (L) {
      var tabs = (L && L.tabs) || {}, names = { knowledge: 'Kiến thức', vocab: 'Từ vựng', exercise: 'Bài tập' }, cur = 'knowledge';
      function draw() {
        var data = tabs[cur] || [];
        c.innerHTML = '<p><a href="#/lo-trinh/lr">← Lộ trình</a></p><h1>' + esc((L && L.title) || id) + '</h1>' + (T.roadmap.sourceNote(L) ? '<p class="muted"><small>' + esc(T.roadmap.sourceNote(L)) + '</small></p>' : '') + '<p>' +
          Object.keys(names).map(function (k) { return '<button class="tn-link' + (k === cur ? ' on' : '') + '" data-t="' + k + '">' + names[k] + '</button>'; }).join(' ') + '</p><div class="card">' +
          (data.length ? body(cur, data) : '<p class="muted">Chưa có nội dung cho tab này.</p>') + '</div>' +
          '<p><button class="primary" id="ldone">' + (done()[id] ? 'Đã học ✓' : 'Đánh dấu đã học') + '</button></p>';
        c.querySelectorAll('button[data-t]').forEach(function (b) { b.onclick = function () { cur = b.getAttribute('data-t'); draw(); }; });
        c.querySelector('#ldone').onclick = function () { var d = done(); d[id] = !d[id]; T.store.set('toeic:done', d); draw(); };
      }
      draw();
    });
  }
  function body(tab, data) {
    if (tab === 'knowledge') return data.map(function (b) { return '<p>' + esc(typeof b === 'string' ? b : b.text) + '</p>'; }).join('');
    if (tab === 'vocab') return data.map(function (w) { return '<p><b>' + esc(w.en) + '</b> ' + esc(w.ipa || '') + ' — ' + esc(w.vi) + '</p>'; }).join('');
    return data.map(function (it) { return '<div class="q"><p><b>' + esc(it.id) + '.</b> ' + esc(it.stem) + '</p>' + it.opts.map(function (o, k) { return '<p>' + 'ABCD'[k] + '. ' + esc(o) + (k === it.ans ? ' ✓' : '') + '</p>'; }).join('') + '<p class="muted">' + esc(it.exp) + '</p></div>'; }).join('');
  }

  T.rooms = T.rooms || {};
  T.app.register('lo-trinh', function (c, sub) { if (sub[0] === 'lr') lr(c); else c.innerHTML = '<h1>Đang soạn</h1><p class="muted">Mục này chưa có nội dung.</p>'; });
  T.app.register('ngu-phap', grammar);
  T.app.register('bai', lesson);
})(window);
