/* Kho lưu tiến độ TOEIC trên máy học sinh (localStorage, khoá có tiền tố toeic:). */
(function (g) {
  var PREFIX = 'toeic:';
  var ls = null;
  try { ls = g.localStorage || null; } catch (e) { ls = null; }

  var api = {
    available: !!ls,
    get: function (key, fallback) {
      if (!ls) return fallback;
      try {
        var raw = ls.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      if (!ls) return false;
      try { ls.setItem(PREFIX + key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }
  };

  g.TOEIC = g.TOEIC || {};
  g.TOEIC.store = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
