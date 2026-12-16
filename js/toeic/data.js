/* Nạp dữ liệu TOEIC theo yêu cầu: mỗi đề nằm ở data/toeic/tests/<id>.js, tự gắn vào window.TOEIC_DATA.tests[id]. */
(function (g) {
  g.TOEIC_DATA = g.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
  var pending = {};

  function loadTest(id) {
    var D = g.TOEIC_DATA;
    if (D.tests[id]) return Promise.resolve(D.tests[id]);
    if (pending[id]) return pending[id];
    pending[id] = new Promise(function (ok, no) {
      var s = g.document.createElement('script');
      s.src = 'data/toeic/tests/' + id + '.js';
      s.onload = function () {
        if (D.tests[id]) { D.tests[id].id = D.tests[id].id || id; ok(D.tests[id]); }
        else { delete pending[id]; no(new Error('Tệp đề không đăng ký đúng id: ' + id)); }
      };
      s.onerror = function () { delete pending[id]; no(new Error('Không tải được đề ' + id)); };
      g.document.head.appendChild(s);
    });
    return pending[id];
  }

  /* Audio/ảnh nặng nằm ngoài repo: ghép TOEIC_CONFIG.assetBase vào đường dẫn tương đối. */
  function asset(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path)) return path;
    var base = (g.TOEIC_CONFIG && g.TOEIC_CONFIG.assetBase) || '';
    if (base && base.charAt(base.length - 1) !== '/') base += '/';
    return base + path;
  }

  g.TOEIC = g.TOEIC || {};
  g.TOEIC.loadTest = loadTest;
  g.TOEIC.asset = asset;
  if (typeof module !== 'undefined') module.exports = { loadTest: loadTest, asset: asset };
})(typeof window !== 'undefined' ? window : globalThis);
