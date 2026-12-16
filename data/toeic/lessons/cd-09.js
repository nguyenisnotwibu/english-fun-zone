/* Chuyên đề 9 — Giới từ & liên từ căn bản (Chặng 01, 250+). Chuyển từ slide của chủ dự án (Mr Vu Nguyen). */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-09'] = {
  id: 'cd-09',
  source: 'slide-thay',
  title: 'Chuyên đề 9: Giới từ & liên từ căn bản',
  source: 'slide-thay',
  tabs: {
    knowledge: [
      { text: 'Unit 1 — Giới từ chỉ thời gian AT / ON / IN. IN: rộng nhất (tháng, năm, mùa, buổi): in 2023, in May, in summer, in the morning. ON: cụ thể hơn (ngày, thứ, ngày lễ có "Day"): on Monday, on May 15, on Valentine\'s Day. AT: chính xác nhất (giờ, mốc giờ): at 5 p.m., at noon, at midnight.' },
      { text: 'Bẫy TOEIC: (1) "on May 15" — thấy chữ May vội chọn in là SAI; có số ngày 15 thì bắt buộc on. (2) "on Monday morning" — dù có morning, thứ Monday đứng trước nên dùng on (Ngày luôn thắng Buổi). Mẹo: quét cụm từ chỉ thời gian sau chỗ trống; thứ tự ưu tiên NGÀY/THỨ > BUỔI/THÁNG; có NGÀY hoặc THỨ → chọn ON.' },
      { text: 'Unit 2 — Giới từ chỉ địa điểm AT / ON / IN. IN: không gian 3D / bên trong (in the room, in the lobby, in the building, in Hanoi). ON: bề mặt 2D, tầng, đường (on the table, on the second floor, on Nguyen Trai street). AT: tọa độ / điểm cụ thể (at the bus stop, at 25 Pine Street, at the front desk).' },
      { text: 'Bẫy: (1) "on the third floor" — tầng lầu là bề mặt nên bắt buộc ON, không dùng IN. (2) "at 25 Pine Street" — có số nhà dùng AT; chỉ có tên đường "Pine Street" dùng ON. Ví dụ tổng hợp: "Ms. Kang works at the front desk on the second floor in the Harbor Building." Mẹo: thấy FLOOR là khoanh ON.' },
      { text: 'Unit 3 — BY / UNTIL / FOR / DURING. BY + mốc thời gian: hạn chót, hoàn thành một lần trước mốc (submit by Friday). UNTIL + mốc thời gian: hành động kéo dài liên tục tới mốc (wait until 5 p.m.). FOR + con số + đơn vị thời gian (for 3 hours, for 2 years). DURING + danh từ sự kiện (during the meeting, during the presentation). Mẹo: nộp bài / gửi báo cáo = BY; có CON SỐ thời gian = FOR.' },
      { text: 'Unit 4 — Liên từ AND / BUT / OR / SO / BECAUSE. AND nối hai ý cùng chiều; BUT nối hai ý trái ngược; OR là lựa chọn. SO: Nguyên nhân → SO → Kết quả. BECAUSE: Kết quả → BECAUSE → Nguyên nhân. Cảnh báo: liên từ + mệnh đề (Because + S + V); giới từ + cụm danh từ / V-ing (Because of + noun phrase).' },
      { text: 'Tổng kết 7 quy tắc: 1) IN + tháng/năm/mùa/không gian kín 3D. 2) ON + ngày cụ thể/thứ/bề mặt/tầng lầu. 3) AT + giờ chính xác/số nhà. 4) BY + mốc thời gian = hạn chót. 5) UNTIL + mốc = kéo dài liên tục đến mốc. 6) FOR + con số thời gian / DURING + danh từ sự kiện. 7) SO nối đến kết quả / BECAUSE nối đến nguyên nhân.' }
    ],
    vocab: [
      ['at the front desk', 'tại quầy tiếp tân', 'Nơi chốn'], ['on the second floor', 'trên tầng hai', 'Nơi chốn'],
      ['in the main lobby', 'trong sảnh chính', 'Nơi chốn'], ['at the intersection', 'tại ngã tư', 'Nơi chốn'],
      ['in the headquarters', 'trong trụ sở chính', 'Nơi chốn'], ['on the surface', 'trên bề mặt', 'Nơi chốn'],
      ['by the end of the month', 'trước cuối tháng', 'Thời gian'], ['until further notice', 'cho đến khi có thông báo mới', 'Thời gian'],
      ['for a decade', 'trong một thập kỷ', 'Thời gian'], ['during the presentation', 'trong suốt buổi thuyết trình', 'Thời gian'],
      ['on schedule', 'đúng tiến độ', 'Thời gian'], ['in advance', 'trước, báo trước', 'Thời gian']
    ].map(function (w, i) { return { id: 'cd09-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '250+' }; }),
    exercise: [
      { id: 1, stem: 'Our new store will open ------- May 15 in the Mapleton Mall.', opts: ['in', 'at', 'to', 'on'], ans: 3, exp: 'Dấu hiệu: tháng May kèm số ngày 15. Quy tắc: on + ngày cụ thể. "in" chỉ đi với tháng đứng độc lập (in May). Bẫy: thấy chữ May vội chọn in mà bỏ qua số 15.' },
      { id: 2, stem: 'The accounting department is ------- the fourth floor of this building.', opts: ['in', 'into', 'on', 'to'], ans: 2, exp: 'Quy tắc: on + tầng lầu (tầng là bề mặt). "in" chỉ đúng khi sau đó là tên tòa nhà trực tiếp (in this building). Bẫy: "of this building" cuối câu khiến tưởng "ở trong". Mẹo: thấy FLOOR là khoanh ON.' },
      { id: 3, stem: 'Please submit your travel report ------- Friday at 5 p.m.', opts: ['until', 'during', 'for', 'by'], ans: 3, exp: 'submit + ___ Friday at 5 p.m. là mốc hạn chót: by + mốc thời gian. "until" chỉ đi với hành động kéo dài liên tục (stay, wait, open). Bẫy: dịch "nộp cho đến thứ 6" dễ chọn until.' },
      { id: 4, stem: 'The repair team worked on the old elevator ------- three hours.', opts: ['for', 'during', 'by', 'until'], ans: 0, exp: 'Khoảng thời gian có số đếm: for + con số + đơn vị thời gian. "during" phải đi với danh từ sự kiện, không đi trực tiếp với số đếm.' },
      { id: 5, stem: 'The printer in our office is old ------- very slow.', opts: ['until', 'and', 'because', 'during'], ans: 1, exp: 'Nối hai tính từ cùng chiều tiêu cực: Adj + AND + Adj. "because" cần mệnh đề S + V phía sau.' },
      { id: 6, stem: 'The office was very cold, ------- Mr. Larsen turned on the heater.', opts: ['because', 'but', 'or', 'so'], ans: 3, exp: '"Văn phòng rất lạnh" (nguyên nhân) → "bật máy sưởi" (kết quả): Nguyên nhân → SO → Kết quả. because đứng trước nguyên nhân.' },
      { id: 7, stem: 'Ms. Hassan stayed at the office late ------- the client needed the report early the next morning.', opts: ['so', 'but', 'or', 'because'], ans: 3, exp: 'Ở lại muộn (kết quả) ← khách cần báo cáo sớm (lý do): KẾT QUẢ + BECAUSE + NGUYÊN NHÂN. "so" bị ngược logic.' }
    ]
  }
};
