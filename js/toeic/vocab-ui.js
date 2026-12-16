/* Giao diện Từ vựng 4 bước: Học từ → Nghe & phát âm → Luyện tập → Ôn lại theo chu kỳ. Bộ từ: TOEIC_DATA.vocab[tên] = {title, words:[Word]}. */
(function (g) {
  var T = g.TOEIC;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var STEPS = ['Học từ', 'Nghe & phát âm', 'Luyện tập', 'Ôn lại'];

  function allWords() {
    var V = (g.TOEIC_DATA && g.TOEIC_DATA.vocab) || {}, out = [];
    Object.keys(V).forEach(function (k) { (V[k].words || []).forEach(function (w) { out.push(w); }); });
    return out;
  }
  function speak(t) { try { var u = new g.SpeechSynthesisUtterance(t); u.lang = 'en-US'; g.speechSynthesis.cancel(); g.speechSynthesis.speak(u); } catch (e) {} }

  function page(c) {
    var words = allWords(), step = 0, topic = '', level = '';
    if (!words.length) { c.innerHTML = '<h1>Từ vựng</h1><p class="muted">Chưa có bộ từ nào. Nội dung sẽ được nạp từ tài liệu của thầy.</p>'; return; }
    function pool() { return words.filter(function (w) { return (!topic || w.topic === topic) && (!level || w.level === level); }); }
    function uniq(k) { var s = {}; words.forEach(function (w) { if (w[k]) s[w[k]] = 1; }); return Object.keys(s); }
    function head() {
      return '<h1>Từ vựng</h1><p>' + STEPS.map(function (s, i) { return '<button class="tn-link' + (i === step ? ' on' : '') + '" data-s="' + i + '">' + (i + 1) + '. ' + s + '</button>'; }).join(' ') + '</p>' +
        '<p><label>Chủ đề: <select id="vt"><option value="">Tất cả</option>' + uniq('topic').map(function (t) { return '<option' + (t === topic ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label> ' +
        '<label>Trình độ: <select id="vl"><option value="">Tất cả</option>' + uniq('level').map(function (t) { return '<option' + (t === level ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label></p>';
    }
    function bind() {
      c.querySelectorAll('button[data-s]').forEach(function (b) { b.onclick = function () { step = Number(b.getAttribute('data-s')); draw(); }; });
      c.querySelector('#vt').onchange = function (e) { topic = e.target.value; draw(); };
      c.querySelector('#vl').onchange = function (e) { level = e.target.value; draw(); };
    }
    function body() { return c.querySelector('#vbody'); }
    function draw() {
      c.innerHTML = head() + '<div id="vbody" class="card"></div>'; bind();
      var p = pool(); if (!p.length) { body().innerHTML = '<p class="muted">Không có từ nào khớp bộ lọc.</p>'; return; }
      [learn, listen, quiz, review][step](p);
    }
    function learn(p) {
      var i = 0, flip = false;
      (function show() {
        var w = p[i];
        body().innerHTML = '<p class="muted">Thẻ ' + (i + 1) + '/' + p.length + '</p><div class="big" style="cursor:pointer" id="vc">' + (flip ? esc(w.vi) : esc(w.en) + ' <small>' + esc(w.ipa || '') + ' ' + esc(w.pos || '') + '</small>') + '</div><p class="muted">Bấm thẻ để lật.</p>' +
          '<button id="vp">Trước</button> <button class="primary" id="vn">Sau</button>';
        body().querySelector('#vc').onclick = function () { flip = !flip; show(); };
        body().querySelector('#vp').onclick = function () { i = (i + p.length - 1) % p.length; flip = false; show(); };
        body().querySelector('#vn').onclick = function () { i = (i + 1) % p.length; flip = false; show(); };
      })();
    }
    function listen(p) {
      body().innerHTML = '<p class="muted">Bấm loa để nghe, đọc theo. Phát âm do trình duyệt đọc (speechSynthesis).</p>' + p.map(function (w, i) {
        return '<p><button data-i="' + i + '">🔊</button> <b>' + esc(w.en) + '</b> <span class="muted">' + esc(w.ipa || '') + '</span> — ' + esc(w.vi) + '</p>';
      }).join('');
      body().querySelectorAll('button[data-i]').forEach(function (b) { b.onclick = function () { speak(p[Number(b.getAttribute('data-i'))].en); }; });
    }
    function quiz(p) {
      var qs = p.slice(0, 10), i = 0, ok = 0;
      function save(w, good) { if (T.store) T.store.set('toeic:vocab', T.vocab.review(T.store.get('toeic:vocab', {}), w.id, good, Date.now())); }
      (function show() {
        if (i >= qs.length) { body().innerHTML = '<p class="big">' + ok + ' / ' + qs.length + ' từ đúng</p>'; return; }
        var w = qs[i], others = words.filter(function (x) { return x.id !== w.id; }).sort(function () { return Math.random() - .5; }).slice(0, 3);
        var opts = others.concat([w]).sort(function () { return Math.random() - .5; });
        body().innerHTML = '<p class="muted">Câu ' + (i + 1) + '/' + qs.length + '</p><p class="big">' + esc(w.en) + '</p>' + opts.map(function (o) { return '<button class="opt" data-id="' + esc(o.id) + '">' + esc(o.vi) + '</button>'; }).join('');
        body().querySelectorAll('button[data-id]').forEach(function (b) { b.onclick = function () { var good = b.getAttribute('data-id') === w.id; if (good) ok++; save(w, good); i++; show(); }; });
      })();
    }
    function review(p) {
      var prog = T.store.get('toeic:vocab', {}), due = T.vocab.nextCards(p.filter(function (w) { return prog[w.id]; }), prog, Date.now(), 20);
      body().innerHTML = due.length ? '<p>' + due.length + ' từ đến hạn ôn:</p>' + due.map(function (w) { return '<p><b>' + esc(w.en) + '</b> — ' + esc(w.vi) + ' <span class="chip">hộp ' + prog[w.id].box + '</span></p>'; }).join('') + '<p class="muted">Làm bước 3 để chấm lại các từ này.</p>' : '<p class="muted">Chưa có từ nào đến hạn ôn. Làm bước 3 trước.</p>';
    }
    draw();
  }

  T.app.register('tu-vung', page);
})(window);
