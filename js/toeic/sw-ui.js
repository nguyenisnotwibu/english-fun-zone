/* Giao diện Nói–Viết: phòng thi thật (Speaking một chiều rồi Writing), Chấm chữa, Nghe & Nói, bảng phân tích. */
(function (g) {
  var T = g.TOEIC, CFG = function () { return g.TOEIC_CONFIG || {}; };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mmss(ms) { var s = Math.ceil(ms / 1000), m = Math.floor(s / 60); return '00:' + (m < 10 ? '0' : '') + m + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
  var timers = [];
  function clearTimers() { timers.forEach(clearInterval); timers = []; }

  /* ---- âm thanh dự phòng: tệp âm do thầy cung cấp chưa có nên dùng speechSynthesis + Web Audio ---- */
  function speak(t) { try { var u = new g.SpeechSynthesisUtterance(t); u.lang = 'en-US'; g.speechSynthesis.cancel(); g.speechSynthesis.speak(u); } catch (e) {} }
  function beep() { try { var C = g.AudioContext || g.webkitAudioContext, a = new C(), o = a.createOscillator(); o.frequency.value = 880; o.connect(a.destination); o.start(); setTimeout(function () { o.stop(); a.close(); }, 300); } catch (e) {} }

  /* ---- ghi âm ---- */
  var mic = null;
  function getMic() {
    if (mic) return Promise.resolve(mic);
    if (!g.navigator.mediaDevices || !g.MediaRecorder) return Promise.reject(new Error('Trình duyệt không hỗ trợ ghi âm.'));
    return g.navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) { mic = s; return s; }, function () { throw new Error('Bạn đã từ chối quyền micro. Hãy cho phép micro rồi thử lại.'); });
  }
  function recordFor(seconds) { /* → Promise<{url, blob, live}> tự dừng sau `seconds` */
    return getMic().then(function (stream) {
      return new Promise(function (ok) {
        var chunks = [], rec = new g.MediaRecorder(stream), live = '', sr = null;
        var SR = g.SpeechRecognition || g.webkitSpeechRecognition;
        if (SR) { try { sr = new SR(); sr.lang = 'en-US'; sr.continuous = true; sr.interimResults = false; sr.onresult = function (e) { for (var i = e.resultIndex; i < e.results.length; i++) live += e.results[i][0].transcript + ' '; }; sr.start(); } catch (e) { sr = null; } }
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () { if (sr) { try { sr.stop(); } catch (e) {} } var blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); ok({ blob: blob, url: URL.createObjectURL(blob), live: live.trim() }); };
        rec.start(); setTimeout(function () { if (rec.state !== 'inactive') rec.stop(); }, seconds * 1000);
      });
    });
  }
  function transcribe(rec, who) { /* bản chép lời: cầu nối nếu có, dự phòng SpeechRecognition */
    var base = CFG().bridgeUrl;
    if (!base || !rec.blob) return Promise.resolve(rec.live || '');
    var fd = new g.FormData(); fd.append('file', rec.blob, 'a.webm'); fd.append('classCode', who.classCode); fd.append('studentId', who.name);
    return g.fetch(base.replace(/\/$/, '') + '/transcribe', { method: 'POST', headers: { 'X-Class-Code': who.classCode }, body: fd }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { return j.text || rec.live || ''; }, function () { return rec.live || ''; });
  }
  function gradeOne(req) { /* → {status:'ok', data}|{status:'pending'} */
    if (!CFG().bridgeUrl || !T.ai) return Promise.resolve({ status: 'pending' });
    return T.ai.grade(req, { endpoint: CFG().bridgeUrl }).then(function (r) {
      if (!r.ok) return { status: 'pending' };
      try { return { status: 'ok', data: JSON.parse(r.feedback) }; } catch (e) { return { status: 'pending' }; }
    });
  }

  function loadSw(id) {
    var D = g.TOEIC_DATA; D.sw = D.sw || {};
    if (D.sw[id]) return Promise.resolve(D.sw[id]);
    return new Promise(function (ok, no) {
      var s = g.document.createElement('script'); s.src = 'data/toeic/sw/' + id + '.js';
      s.onload = function () { D.sw[id] ? ok(D.sw[id]) : no(new Error('Đề không đăng ký đúng id')); }; s.onerror = function () { no(new Error('Không tải được đề ' + id)); };
      g.document.head.appendChild(s);
    });
  }
  function swList() { return (g.TOEIC_DATA && g.TOEIC_DATA.swLibrary) || []; }
  function noData(c, title) { c.innerHTML = '<h1>' + title + '</h1><p class="muted">Chưa có đề Nói–Viết nào. Đề sẽ được soạn và nạp vào <code>data/toeic/sw/</code>.</p>'; }

  /* ================= PHÒNG THI THẬT ================= */
  function examRoom(c) {
    clearTimers();
    if (CFG().bridgeUrl && T.ai && T.ai.flushPending && T.ai.pending().length) T.ai.flushPending({ endpoint: CFG().bridgeUrl });
    var list = swList(); if (!list.length) return noData(c, 'Phòng thi Nói – Viết');
    c.innerHTML = '<h1>Phòng thi Nói – Viết</h1><div class="card"><p>Bài thi Nói: 11 câu · Bài thi Viết: 8 câu · Tổng thời gian ~80 phút.</p>' + list.map(function (t) { return '<button class="primary" data-id="' + esc(t.id) + '">' + esc(t.name) + '</button> '; }).join('') + '</div>';
    c.querySelectorAll('button[data-id]').forEach(function (b) { b.onclick = function () { loadSw(b.getAttribute('data-id')).then(function (d) { details(c, d); }, function (e) { c.insertAdjacentHTML('beforeend', '<p class="warn">' + esc(e.message) + '</p>'); }); }; });
  }
  function details(c, d) {
    c.innerHTML = '<h1>' + esc(d.name) + '</h1><div class="card"><h3>Xác nhận thông tin</h3><p class="muted">Không cần tài khoản: chỉ nhập tên và mã lớp (không thu email, số điện thoại).</p>' +
      '<p><label>Tên: <input id="sn" maxlength="40"></label></p><p><label>Mã lớp: <input id="sc" maxlength="20"></label></p><button class="primary" id="sgo">Thông tin đúng</button></div>';
    c.querySelector('#sgo').onclick = function () { var name = c.querySelector('#sn').value.trim(); if (!name) return; devices(c, d, { name: name, classCode: c.querySelector('#sc').value.trim() }); };
  }
  function devices(c, d, who) {
    c.innerHTML = '<h1>Kiểm tra thiết bị</h1><div class="card"><p>Đọc to câu sau rồi nghe lại:</p><p class="big">"Thank you for calling. How may I help you today?"</p><p id="dmsg" class="muted">Bấm Ghi âm (3 giây).</p><button id="drec">● Ghi âm</button><div id="dau"></div><p><button class="primary" id="dok" disabled>Thiết bị ổn, tiếp tục</button></p></div>';
    c.querySelector('#drec').onclick = function () {
      var m = c.querySelector('#dmsg'); m.textContent = 'Đang ghi…';
      recordFor(3).then(function (r) { m.textContent = 'Nghe lại để chắc chắn micro hoạt động.'; c.querySelector('#dau').innerHTML = '<audio controls src="' + r.url + '"></audio>'; c.querySelector('#dok').disabled = false; }, function (e) { m.innerHTML = '<span class="warn">' + esc(e.message) + '</span>'; });
    };
    c.querySelector('#dok').onclick = function () { structure(c, d, who); };
  }
  function structure(c, d, who) {
    c.innerHTML = '<h1>Cấu trúc bài thi</h1><div class="card"><p>Chế độ: <b>Mô phỏng bài thi thật</b> (một chiều, không quay lại câu trước).</p>' +
      '<table class="tb"><tr><th>Câu</th><th>Dạng</th><th>Tiêu chí</th></tr>' + T.criteria.SPEAKING_TASKS.map(function (t) { return '<tr><td>' + t.q[0] + (t.q.length > 1 ? '–' + t.q[t.q.length - 1] : '') + '</td><td>' + esc(t.type) + '</td><td>' + t.criteria.map(function (id) { return esc(T.criteria.SPEAKING_CRITERIA.filter(function (x) { return x.id === id; })[0].vi); }).join(', ') + '</td></tr>'; }).join('') + '</table>' +
      '<button class="primary" id="sgo">Bắt đầu thi</button></div>';
    c.querySelector('#sgo').onclick = function () { speakingRun(c, d, who); };
  }

  function speakingRun(c, d, who) {
    var steps = T.sw.plan(d.tasks), sp = steps.filter(function (s) { return s.kind === 'speaking'; }).map(function (s) { if (s.readSec) s.prepSec += s.readSec; return s; }), wr = steps.filter(function (s) { return s.kind === 'writing'; });
    var out = {}, run = T.speakingExam.run(sp, { now: Date.now, record: function (t) { beep(); var p = recordFor(t.answerSec); out[t.no] = p; return p; } });
    var announced = '';
    function view() {
      var t = sp[run.q - 1];
      if (run.phase === 'done') { clearTimers(); return writingRun(c, d, who, wr, out, sp); }
      var key = run.q + run.phase;
      if (key !== announced) { announced = key; if (run.phase === 'prep') speak(t.questions && t.no >= 5 ? t.questions[0] : ''); }
      var left = Math.max(0, (run.phase === 'prep' ? t.prepSec : t.answerSec) * 1000 - (Date.now() - run.phaseStart));
      c.innerHTML = '<div class="ex-bar"><span>‹ Thoát</span><b>' + esc(d.name) + '</b><span>Câu ' + run.q + '/' + sp.length + ' · Chuẩn thi</span></div>' +
        '<div class="card"><p class="muted">' + esc(who.name) + '</p><p class="big">' + esc(t.prompt) + '</p>' + (t.info ? '<pre>' + esc(t.info) + '</pre>' : '') + (t.picture ? '<p class="muted">[Tranh: ' + esc(t.picture) + ']</p>' : '') + (t.questions ? '<ol>' + t.questions.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ol>' : '') + '</div>' +
        '<div class="card" style="background:#111;color:#fff;text-align:center"><div>' + (run.phase === 'prep' ? 'THỜI GIAN CHUẨN BỊ' : 'THỜI GIAN TRẢ LỜI') + '</div><div class="big">' + mmss(left) + '</div></div>';
    }
    run.onChange = view; view();
    timers.push(setInterval(function () { run.tick(); if (run.phase !== 'done') view(); }, 500));
  }

  function writingRun(c, d, who, wr, speechOut, sp) {
    var W = T.writingExam, st = W.newState(wr.length), cur = 1, total = wr.reduce(function (a, t) { return a + (t.groupSec || 0); }, 0) || 3600, start = Date.now();
    function submit() {
      clearTimers(); c.innerHTML = '<h1>Đang chấm…</h1><p class="muted">Đang xử lý bài nói và bài viết.</p>';
      var tasks = [];
      sp.forEach(function (t) { tasks.push(Promise.resolve(speechOut[t.no]).then(function (rec) { return rec ? transcribe(rec, who).then(function (tx) { return { kind: 'speaking', t: t, rec: rec, tx: tx }; }) : { kind: 'speaking', t: t, rec: null, tx: '' }; }, function () { return { kind: 'speaking', t: t, rec: null, tx: '' }; })); });
      wr.forEach(function (t) { tasks.push(Promise.resolve({ kind: 'writing', t: t, text: st.answers[t.no] || '' })); });
      Promise.all(tasks).then(function (items) {
        return Promise.all(items.map(function (it) {
          var req = { classCode: who.classCode, studentId: who.name, kind: it.kind, qNo: it.t.no, prompt: it.t.prompt, answer: it.kind === 'writing' ? it.text : it.tx, transcript: it.tx, reference: it.t.type === 'Read a text aloud' ? it.t.prompt : undefined };
          if (!req.answer) return Promise.resolve(Object.assign(it, { res: { status: 'ok', data: { scores: T.criteria.blankScores(it.kind, it.t.no), strengths: [], improve: ['Bỏ trống'], comment: 'Không có bài làm.' } } }));
          return gradeOne(req).then(function (res) { return Object.assign(it, { res: res }); });
        }));
      }).then(function (items) { report(c, d, items); });
    }
    function draw() {
      var t = wr[cur - 1], left = Math.max(0, total * 1000 - (Date.now() - start));
      c.innerHTML = '<div class="ex-bar"><b>' + esc(d.name) + ' · Viết</b><span id="wtm" class="ex-tm">' + mmss(left) + '</span><button id="wsave">Save</button></div>' +
        '<div class="card"><p class="muted">' + esc(who.name) + ' · Câu ' + cur + '/' + wr.length + '</p><p class="big">' + esc(t.prompt) + '</p>' + (t.keywords ? '<p><b>Từ bắt buộc:</b> ' + t.keywords.map(esc).join(' / ') + '</p>' : '') + (t.picture ? '<p class="muted">[Tranh: ' + esc(t.picture) + ']</p>' : '') +
        '<textarea id="wtx" rows="8" style="width:100%">' + esc(st.answers[cur] || '') + '</textarea><p>Word Count: <b id="wwc">' + W.wordCount(st.answers[cur]) + '</b></p></div>' +
        '<p>' + wr.map(function (x, i) { var n = i + 1; return '<button' + (W.canOpen(n, st) ? '' : ' disabled') + ' data-n="' + n + '">' + n + '</button> '; }).join('') + '<button class="primary" id="wnext">' + (cur < wr.length ? 'Câu kế' : 'Nộp bài') + '</button></p>';
      var ta = c.querySelector('#wtx'); ta.oninput = function () { c.querySelector('#wwc').textContent = W.wordCount(ta.value); };
      function keep() { st = W.save(st, cur, ta.value); }
      c.querySelector('#wsave').onclick = keep;
      c.querySelectorAll('button[data-n]').forEach(function (b) { b.onclick = function () { keep(); cur = Number(b.getAttribute('data-n')); draw(); }; });
      c.querySelector('#wnext').onclick = function () { keep(); if (cur < wr.length) { cur++; draw(); } else if (confirm('Nộp bài ngay?')) submit(); };
    }
    draw();
    timers.push(setInterval(function () { var left = total * 1000 - (Date.now() - start), el = c.querySelector('#wtm'), ta = c.querySelector('#wtx'); if (el) el.textContent = mmss(left); if (left <= 0) { if (ta) st = W.save(st, cur, ta.value); submit(); } }, 1000));
  }

  /* ================= BẢNG PHÂN TÍCH ================= */
  function report(c, d, items) {
    var parts = ['speaking', 'writing'].map(function (kind) {
      var its = items.filter(function (i) { return i.kind === kind; }), per = its.filter(function (i) { return i.res.status === 'ok'; }).map(function (i) { return { q: i.t.no, scores: i.res.data.scores || {} }; });
      var agg = T.criteria.aggregate(kind, per), list = kind === 'writing' ? T.criteria.WRITING_CRITERIA : T.criteria.SPEAKING_CRITERIA;
      var pend = its.filter(function (i) { return i.res.status !== 'ok'; }).length;
      return '<div class="card"><h2>' + (kind === 'speaking' ? 'Nói' : 'Viết') + '</h2>' + (pend ? '<p class="warn">' + pend + ' câu chờ chấm (cầu nối AI chưa sẵn sàng).</p>' : '') +
        (kind === 'speaking' ? '<p class="muted">Phát âm và Ngữ điệu chỉ là ước lượng từ bản chép lời, không phải nghe âm thanh thật.</p>' : '') +
        list.map(function (cr) {
          var a = agg[cr.id];
          return '<div class="q"><b>' + esc(cr.vi) + '</b> <span class="muted">' + esc(cr.en) + '</span>' + (cr.hint ? '<br><small>' + esc(cr.hint) + '</small>' : '') + '<br>' +
            (a.percent == null ? '<span class="muted">Chưa đánh giá — chưa có câu thuộc tiêu chí này trong lượt làm</span>' : '<progress max="100" value="' + a.percent + '"></progress> ' + a.percent + '% · ' + esc(T.criteria.label(a.percent)) + ' · Đạt ' + a.passed + '/' + a.total + ' lượt đánh giá') + '</div>';
        }).join('') +
        '<h3>Điểm mạnh</h3>' + lines(its, 'strengths') + '<h3>Cần cải thiện</h3>' + lines(its, 'improve') + '<h3>Chi tiết từng câu</h3>' +
        its.map(function (i) {
          var dt = i.res.status === 'ok' ? i.res.data : null;
          return '<details><summary>' + (dt ? '🟢' : '🟡') + ' Câu ' + i.t.no + (dt ? '' : ' — Chờ chấm') + '</summary><p>' + esc(i.t.prompt) + '</p>' +
            (i.rec && i.rec.url ? '<p>Bài nói của bạn: <audio controls src="' + i.rec.url + '"></audio></p><p>AI nghe được: <i>' + esc(i.tx || '(không chép được)') + '</i></p>' : '') + (i.text != null ? '<p>Bài viết: ' + esc(i.text) + '</p>' : '') + (dt ? '<p>' + esc(dt.comment || '') + '</p>' : '') + '<p class="muted">Bài mẫu: ' + esc(i.t.sample || '(chưa có)') + '</p></details>';
        }).join('') + '</div>';
    });
    c.innerHTML = '<h1>Bảng phân tích</h1>' + parts.join('');
  }
  function lines(its, key) {
    var out = [];
    its.forEach(function (i) { if (i.res.status === 'ok') (i.res.data[key] || []).forEach(function (t) { out.push('<li><span class="chip">Câu ' + i.t.no + '</span> ' + esc(t) + '</li>'); }); });
    return out.length ? '<ul>' + out.join('') + '</ul>' : '<p class="muted">Chưa có.</p>';
  }

  /* ================= CHẤM CHỮA (luyện từng câu) ================= */
  function chamChua(c) {
    clearTimers();
    var list = swList(); if (!list.length) return noData(c, 'Chấm chữa Speaking & Writing');
    c.innerHTML = '<h1>Chấm chữa Speaking & Writing</h1><p class="muted">Chọn một câu, làm đúng giờ chuẩn thi, nộp rồi xem bài mẫu.</p><div id="cl"></div>';
    list.forEach(function (t) { loadSw(t.id).then(function (d) {
      c.querySelector('#cl').insertAdjacentHTML('beforeend', '<div class="card"><h3>' + esc(d.name) + '</h3>' + d.tasks.map(function (k, i) { return '<button data-t="' + esc(t.id) + '" data-i="' + i + '">' + (k.kind === 'speaking' ? 'Nói' : 'Viết') + ' ' + k.no + '</button> '; }).join('') + '</div>');
      c.querySelectorAll('button[data-t="' + t.id + '"]').forEach(function (b) { b.onclick = function () { one(c, d.tasks[Number(b.getAttribute('data-i'))]); }; });
    }, function () {}); });
  }
  function one(c, t) {
    clearTimers();
    var isW = t.kind === 'writing', secs = isW ? (t.groupSec || 600) : t.prepSec + t.answerSec, start = Date.now(), recP = null;
    c.innerHTML = '<p><a href="#/luyen-tap/cham-chua">← Chọn câu khác</a></p><div class="card"><p class="muted">' + esc(t.type) + ' · câu ' + t.no + '</p><p class="big">' + esc(t.prompt) + '</p>' + (t.info ? '<pre>' + esc(t.info) + '</pre>' : '') + (t.keywords ? '<p><b>Từ bắt buộc:</b> ' + t.keywords.map(esc).join(' / ') + '</p>' : '') + '<p class="big" id="ot"></p>' +
      (isW ? '<textarea id="otx" rows="6" style="width:100%"></textarea>' : '<p class="muted" id="om">Hết thời gian chuẩn bị sẽ tự ghi âm.</p>') + '<button class="primary" id="os">Nộp</button></div><div id="oo"></div>';
    var recStarted = false;
    timers.push(setInterval(function () {
      var e = (Date.now() - start) / 1000, el = c.querySelector('#ot'); if (!el) return clearTimers();
      if (isW) el.textContent = mmss(Math.max(0, secs * 1000 - e * 1000));
      else if (e < t.prepSec) el.textContent = 'Chuẩn bị ' + mmss((t.prepSec - e) * 1000);
      else { if (!recStarted) { recStarted = true; beep(); recP = recordFor(t.answerSec).catch(function () { return null; }); } el.textContent = 'Trả lời ' + mmss(Math.max(0, (t.prepSec + t.answerSec - e) * 1000)); }
      if (e >= secs) c.querySelector('#os').click();
    }, 500));
    c.querySelector('#os').onclick = function () {
      clearTimers(); var o = c.querySelector('#oo'); if (!o || o.getAttribute('data-done')) return; o.setAttribute('data-done', '1');
      var txt = isW ? c.querySelector('#otx').value : '';
      o.innerHTML = '<div class="card"><p>Bài mẫu để đối chiếu:</p><p>' + esc(t.sample || '(chưa có bài mẫu)') + '</p>' + (isW ? '<p class="muted">Word Count: ' + T.writingExam.wordCount(txt) + '</p>' : '<div id="oa"></div>') + (CFG().bridgeUrl ? '<button class="primary" id="oai">Chấm bằng AI</button><div id="oar"></div>' : '') + '</div>';
      var rec = null;
      if (!isW) Promise.resolve(recP).then(function (r) { rec = r; var a = c.querySelector('#oa'); if (a && r) a.innerHTML = '<audio controls src="' + r.url + '"></audio>'; });
      var ai = c.querySelector('#oai');
      if (ai) ai.onclick = function () {
        var who = { name: 'hoc-sinh', classCode: T.store.get('toeic:class', '') || prompt('Mã lớp:') || '' }; T.store.set('toeic:class', who.classCode);
        (isW ? Promise.resolve(txt) : transcribe(rec || {}, who)).then(function (ans) {
          if (!ans) { c.querySelector('#oar').textContent = 'Không có nội dung để chấm.'; return; }
          var req = { classCode: who.classCode, studentId: who.name, kind: t.kind, qNo: t.no, prompt: t.prompt, answer: ans, transcript: ans };
          return gradeOne(req).then(function (r) { c.querySelector('#oar').innerHTML = r.status === 'ok' ? '<p>' + esc(r.data.comment || '') + '</p><pre>' + esc(JSON.stringify(r.data.scores)) + '</pre>' : '<p class="warn">Chưa chấm được, bài đã được giữ lại để chấm sau.</p>'; if (r.status !== 'ok' && T.ai && T.ai.enqueue) T.ai.enqueue(req); });
        });
      };
    };
  }

  /* ================= NGHE & NÓI ================= */
  function ngheNoi(c) {
    clearTimers();
    var list = swList(), sents = [];
    Promise.all(list.map(function (t) { return loadSw(t.id).catch(function () { return null; }); })).then(function (ds) {
      ds.forEach(function (d) { if (d) d.tasks.forEach(function (k) { if (k.type === 'Read a text aloud') String(k.prompt).split(/(?<=[.!?])\s+/).forEach(function (s) { if (s.trim().split(/\s+/).length >= 4) sents.push(s.trim()); }); }); });
      if (!sents.length) return noData(c, 'Luyện Nghe & Nói');
      var i = 0;
      (function draw() {
        var s = sents[i % sents.length], SR = g.SpeechRecognition || g.webkitSpeechRecognition;
        c.innerHTML = '<h1>Luyện Nghe & Nói</h1><div class="card"><p class="muted">Câu ' + (i % sents.length + 1) + '/' + sents.length + ' · giọng đọc do trình duyệt tạo</p><button id="np">🔊 Nghe</button><h3>Nghe chép</h3><input id="nt" style="width:100%" placeholder="Gõ lại câu vừa nghe"><button id="nc">Chấm</button><div id="nr"></div>' +
          '<h3>Nói đuổi</h3>' + (SR ? '<button id="ns">● Nói lại</button><div id="nso"></div>' : '<p class="muted">Trình duyệt này không hỗ trợ chép lời giọng nói (SpeechRecognition); hãy dùng Chrome.</p>') + '<p><button id="nn" class="primary">Câu kế</button></p></div>';
        c.querySelector('#np').onclick = function () { speak(s); };
        c.querySelector('#nc').onclick = function () { var r = T.games.dictation(s, c.querySelector('#nt').value); c.querySelector('#nr').innerHTML = r.words.map(function (w) { return '<span class="chip" style="' + (w.ok ? '' : 'background:#fdd') + '">' + esc(w.w) + '</span>'; }).join(' ') + '<p>' + r.correct + '/' + r.words.length + ' từ đúng</p>'; };
        c.querySelector('#nn').onclick = function () { i++; draw(); };
        var nsb = c.querySelector('#ns'); if (nsb) nsb.onclick = function () { var sr = new SR(); sr.lang = 'en-US'; sr.onresult = function (e) { var said = e.results[0][0].transcript, r = T.games.dictation(s, said); c.querySelector('#nso').innerHTML = '<p>Bạn nói: <i>' + esc(said) + '</i></p><p>' + r.correct + '/' + r.words.length + ' từ khớp</p>'; }; sr.onerror = function () { c.querySelector('#nso').textContent = 'Không chép được giọng nói, thử lại.'; }; sr.start(); };
      })();
    });
  }

  T.rooms = T.rooms || {}; T.practice = T.practice || {};
  T.rooms['noi-viet'] = examRoom;
  T.practice['cham-chua'] = chamChua;
  T.practice['nghe-noi'] = ngheNoi;
  g.addEventListener('hashchange', clearTimers);
  T.swUi = { report: report, writingRun: writingRun };
})(window);
