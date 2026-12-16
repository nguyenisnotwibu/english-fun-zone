/* Danh mục đề TOEIC. Thêm đề: khai báo trong library và đặt file data/toeic/tests/<id>.js */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.library = [
  { vol: 'ETS 2024', tests: [
    { id: 'ets-01', name: 'ETS 2024 — Đề 01' },
    { id: 'ets-02', name: 'ETS 2024 — Đề 02' },
    { id: 'ets-03', name: 'ETS 2024 — Đề 03' },
    { id: 'ets-04', name: 'ETS 2024 — Đề 04' },
    { id: 'ets-05', name: 'ETS 2024 — Đề 05' },
    { id: 'ets-06', name: 'ETS 2024 — Đề 06' },
    { id: 'ets-07', name: 'ETS 2024 — Đề 07' },
    { id: 'ets-08', name: 'ETS 2024 — Đề 08' },
    { id: 'ets-09', name: 'ETS 2024 — Đề 09' },
    { id: 'ets-10', name: 'ETS 2024 — Đề 10' }
  ] }
];
window.TOEIC_DATA.swLibrary = [{ id: 'sw-01', name: 'Speaking–Writing Test 01' }];
