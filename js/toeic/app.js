/* Khung trang TOEIC: menu, định tuyến theo #hash. Mô-đun khác đăng ký bằng TOEIC.app.register(ten, fn(container, sub)). */
(function (g) {
  var MENU = [
    { label: 'Phòng thi', items: [
      { label: 'Nghe – Đọc', desc: '7 Part · 200 câu · mô phỏng bài thi thật', hash: '#/phong-thi/nghe-doc' },
      { label: 'Nói – Viết', desc: '11 câu Nói rồi 8 câu Viết liền nhau', hash: '#/phong-thi/noi-viet' }
    ] },
    { label: 'Luyện tập', items: [
      { label: 'Luyện theo Part', desc: 'Chọn Part muốn chinh phục', hash: '#/luyen-tap/part' },
      { label: 'Chấm chữa Speaking & Writing', desc: 'Đồng hồ chuẩn thi và bài mẫu để đối chiếu', hash: '#/luyen-tap/cham-chua' },
      { label: 'Luyện Nghe & Nói', desc: 'Nghe chép và nói đuổi', hash: '#/luyen-tap/nghe-noi' },
      { label: 'Sổ lỗi sai', desc: 'Xem lại các câu đã sai', hash: '#/luyen-tap/loi-sai' },
      { label: 'Công thức kinh nghiệm', desc: 'Mẹo theo từng dạng câu', hash: '#/luyen-tap/cong-thuc' }
    ] },
    { label: 'Từ vựng', hash: '#/tu-vung' },
    { label: 'Game', hash: '#/game' },
    { label: 'Lộ trình', items: [
      { label: 'Listening & Reading', desc: 'Lý thuyết · Ngữ pháp · Nghe · Đọc · Ôn tập', hash: '#/lo-trinh/lr' },
      { label: 'Speaking & Writing', desc: 'Lý thuyết · Từ vựng & mẫu câu · Nói · Viết · Ôn tập', hash: '#/lo-trinh/sw' }
    ] },
    { label: 'Ngữ pháp', hash: '#/ngu-phap' }
  ];

  var registry = {};

  function parse(hash) {
    var parts = String(hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
    return { name: parts[0] || '', sub: parts.slice(1) };
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderMenu(nav) {
    nav.innerHTML = MENU.map(function (m, i) {
      if (!m.items) return '<a class="tn-link" href="' + m.hash + '">' + esc(m.label) + '</a>';
      return '<div class="tn-group"><button class="tn-link" aria-expanded="false" data-g="' + i + '">' + esc(m.label) + ' ▾</button>' +
        '<div class="tn-pop" hidden>' + m.items.map(function (it) {
          return '<a href="' + it.hash + '"><b>' + esc(it.label) + '</b><small>' + esc(it.desc) + '</small></a>';
        }).join('') + '</div></div>';
    }).join('');
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-g]');
      var open = nav.querySelector('.tn-pop:not([hidden])');
      if (open) { open.hidden = true; open.previousElementSibling.setAttribute('aria-expanded', 'false'); }
      if (b && (!open || open.previousElementSibling !== b)) {
        var pop = b.nextElementSibling; pop.hidden = false; b.setAttribute('aria-expanded', 'true');
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.tn-group')) nav.querySelectorAll('.tn-pop').forEach(function (p) { p.hidden = true; });
    });
  }

  function home(c) {
    c.innerHTML = '<h1>TOEIC</h1><p class="muted">Chọn một mục ở thanh trên để bắt đầu.</p>' +
      (g.TOEIC.store.available ? '' : '<p class="warn">Trình duyệt đang chặn lưu dữ liệu: bạn vẫn làm bài được nhưng tiến độ sẽ không được lưu.</p>');
  }

  var api = {
    MENU: MENU,
    parse: parse,
    register: function (name, fn) { registry[name] = fn; },
    route: function (hash) {
      var r = parse(hash), c = document.getElementById('toeic-view');
      if (!c) return;
      if (!r.name) return home(c);
      var fn = registry[r.name];
      if (fn) { c.innerHTML = ''; fn(c, r.sub); }
      else c.innerHTML = '<h1>Đang soạn</h1><p class="muted">Mục này chưa có nội dung.</p>';
    },
    start: function () {
      renderMenu(document.getElementById('toeic-nav'));
      g.addEventListener('hashchange', function () { api.route(g.location.hash); });
      api.route(g.location.hash);
    }
  };

  g.TOEIC = g.TOEIC || {};
  g.TOEIC.app = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
