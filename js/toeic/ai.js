/* Khách gọi cầu nối chấm AI; bài chưa gửi được thì xếp hàng trong localStorage (toeic:pending). */
(function (g) {
  var KEY = 'pending';
  var MAX_PENDING = 50;
  var memory = [];

  function store() { var s = g.TOEIC && g.TOEIC.store; return s && s.available ? s : null; }
  function keyOf(r) { return [r.kind, r.qNo, r.studentId, r.prompt].join('|'); }
  function read() {
    var s = store(), v = s ? s.get(KEY, []) : [];
    var list = Array.isArray(v) ? v.slice() : [];
    memory.forEach(function (m) { if (!list.some(function (x) { return keyOf(x) === keyOf(m); })) list.push(m); });
    return list;
  }
  function write(list) { var s = store(); if (s && s.set(KEY, list)) memory = []; else memory = list.slice(); }

  function pending() { return read(); }
  function enqueue(req) {
    var list = read().filter(function (x) { return keyOf(x) !== keyOf(req); });
    list.push(req);
    if (list.length > MAX_PENDING) list = list.slice(list.length - MAX_PENDING);
    write(list);
  }
  function clearPending() { memory = []; write([]); }
  function flushPending(opts) {
    var list = read(), sent = 0;
    clearPending();
    return list.reduce(function (p, req) {
      return p.then(function () { return grade(req, opts).then(function (r) { if (r.ok) sent++; }); });
    }, Promise.resolve()).then(function () { return { sent: sent, left: read().length }; });
  }

  function grade(req, opts) {
    opts = opts || {};
    var f = opts.fetch || (typeof g.fetch === 'function' ? g.fetch.bind(g) : null);
    if (!opts.endpoint || !f) return Promise.resolve({ ok: false, reason: 'invalid' });
    function offline() { enqueue(req); return { ok: false, reason: 'offline' }; }
    var init = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(req) };
    var timer = null;
    if (typeof AbortController === 'function') {
      var ac = new AbortController();
      init.signal = ac.signal;
      timer = setTimeout(function () { ac.abort(); }, opts.timeoutMs || 30000);
    }
    var p;
    try { p = Promise.resolve(f(String(opts.endpoint).replace(/\/+$/, '') + '/grade', init)); } catch (e) { p = Promise.reject(e); }
    return p.then(function (res) {
      if (res.ok) {
        return Promise.resolve(res.json()).then(function (j) {
          return j && typeof j.feedback === 'string' ? { ok: true, feedback: j.feedback } : offline();
        }, offline);
      }
      if (res.status === 401 || res.status === 403) return { ok: false, reason: 'unauthorized' };
      if (res.status === 429) return { ok: false, reason: 'limit' };
      if (res.status === 502 || res.status === 503) return offline();
      return { ok: false, reason: 'invalid' };
    }, offline).then(function (r) { if (timer) clearTimeout(timer); return r; });
  }

  var api = { grade: grade, enqueue: enqueue, pending: pending, clearPending: clearPending, flushPending: flushPending };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.ai = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
