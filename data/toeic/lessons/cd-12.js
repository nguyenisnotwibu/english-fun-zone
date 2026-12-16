/* Chuyên đề 12 — Từ hạn định & lượng từ (bản nháp AI, chờ thầy duyệt). */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-12'] = {
  id: 'cd-12',
  title: 'Chuyên đề 12: Từ hạn định & lượng từ',
  source: 'ban-nhap-ai',
  tabs: {
    knowledge: [
      { text: "Dấu hiệu: Bốn lựa chọn là các từ hạn định hoặc lượng từ đứng trước danh từ/cụm giới từ of (như each, every, many, much, several, another, other, others, most, almost, both). Muốn chọn đúng, bắt buộc phải kiểm tra 3 yếu tố: loại danh từ phía sau, có giới từ of hay không, và động từ chính chia số ít hay số nhiều. Ví dụ: Several suppliers submitted bids yesterday." },
      { text: "Quy tắc: Nhóm đi với danh từ đếm được số nhiều gồm many, several, a few, few, both, a number of; nhóm đi với danh từ không đếm được gồm much, a little, little, a great deal of, an amount of; nhóm đi được với cả danh từ số nhiều lẫn không đếm được gồm some, any, most, all, a lot of, plenty of. Ví dụ: The campaign generated a great deal of interest." },
      { text: "Quy tắc: Each và every đi trực tiếp với danh từ đếm được số ít và động từ chia số ít (each/every + N số ít + V số ít). Tuy nhiên, khi đi trước cụm of the/of our + N số nhiều, chỉ dùng được each of... chứ TUYỆT ĐỐI không dùng every of... (phải là every one of...). Ví dụ: Each of the branch offices has a backup generator." },
      { text: "Quy tắc: Phân biệt bộ từ another / other / others / the other: another đi với danh từ đếm được số ít (một cái/người khác chưa xác định, hoặc another + con số + danh từ số nhiều như another three days); other đi với danh từ số nhiều hoặc không đếm được; others là đại từ đứng độc lập không kèm danh từ (= other + N số nhiều); the other chỉ phần còn lại đã xác định. Ví dụ: Please choose another delivery date." },
      { text: "Vì sao sai: Lỗi kinh điển là dùng almost đứng trực tiếp trước danh từ hoặc trước of (như almost employees hoặc almost of our staff). Thực chất almost là trạng từ (gần như), chỉ đứng trước all, every, no hoặc con số (almost all employees); muốn đặt trực tiếp trước danh từ số nhiều hoặc trước of the/of our phải dùng lượng từ most. Ví dụ: Most commuters take the express train." },
      { text: "Bẫy TOEIC: Hai bẫy hòa hợp chủ ngữ - động từ cực hay gặp ở mức 450+: (1) A number of + N số nhiều (một số/nhiều) luôn đi với ĐỘNG TỪ SỐ NHIỀU, ngược lại The number of + N số nhiều (con số) luôn đi với ĐỘNG TỪ SỐ ÍT; (2) Trước tính từ sở hữu hoặc mạo từ (the, our, these), các lượng từ như most, each, both, many, several phải nối qua giới từ of (ví dụ: both of our plants, most of the items, không viết many of items thiếu the). Ví dụ: The number of online orders has risen." },
      { text: "Mẹo nhớ: Công thức lọc 3 bước: Bước 1 — Nhìn xem ngay sau chỗ trống có of + the/our không (có of thì loại ngay every và almost; có of mà không có the/our/these thì kiểm tra The number of / a great deal of); Bước 2 — Nhìn danh từ là Số ít (each, every, another), Số nhiều (many, several, both, other) hay Không đếm được (much, a little, a great deal of) hoặc không có danh từ (others); Bước 3 — Đối chiếu động từ số ít/số nhiều. Ví dụ: Some guests arrived early, while others came at noon." }
    ],
    vocab: [
      ["a great deal of effort", "rất nhiều nỗ lực", "Workplace"],
      ["a wide range of products", "danh mục sản phẩm đa dạng", "Marketing"],
      ["each of the participants", "mỗi người trong số những người tham gia", "Events"],
      ["the number of applicants", "số lượng ứng viên", "HR"],
      ["a number of complaints", "một số lời phàn nàn", "Customer Service"],
      ["almost all departments", "hầu như tất cả các phòng ban", "Corporate"],
      ["most of our clients", "phần lớn khách hàng của chúng ta", "Sales"],
      ["another two weeks", "thêm hai tuần nữa", "Scheduling"],
      ["several business trips", "vài chuyến công tác", "Travel"],
      ["little room for error", "hầu như không có chỗ cho sai sót", "Quality Control"],
      ["both domestic and international", "cả trong nước lẫn quốc tế", "Trade"],
      ["plenty of storage space", "dư dả không gian lưu kho", "Logistics"]
    ].map(function (w, i) { return { id: 'cd12-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '450+' }; }),
    exercise: [
      {
        id: 1,
        stem: "------- commuters in the downtown financial district prefer taking the subway during morning rush hour.",
        opts: ["Almost", "Most", "Much", "Each"],
        ans: 1,
        exp: "Dấu hiệu: Ngay sau chỗ trống là danh từ đếm được số nhiều commuters (không có all hay of) và động từ chính là số nhiều prefer. Quy tắc: Lượng từ Most đi trực tiếp với danh từ số nhiều chỉ phần lớn nói chung. Bẫy: Almost là trạng từ nên không đứng trực tiếp trước danh từ (phải là Almost all commuters); Much chỉ đi với danh từ không đếm được; Each chỉ đi với danh từ số ít."
      },
      {
        id: 2,
        stem: "------- of the regional branch managers has submitted a staffing forecast for the upcoming fiscal year.",
        opts: ["Each", "Every", "Both", "Many"],
        ans: 0,
        exp: "Dấu hiệu: Sau chỗ trống là cụm of the + danh từ số nhiều (regional branch managers), nhưng động từ chính lại chia số ít has submitted. Quy tắc: Cấu trúc Each of the + N số nhiều luôn đi với động từ chia số ít. Bẫy: Every tuyệt đối không đứng trực tiếp trước giới từ of; Both và Many đi với of the + N số nhiều thì bắt buộc động từ phải chia số nhiều have submitted."
      },
      {
        id: 3,
        stem: "Because the waterfront convention center was fully booked, the event planner selected ------- venue near the airport.",
        opts: ["other", "others", "another", "many"],
        ans: 2,
        exp: "Dấu hiệu: Ngay sau chỗ trống là danh từ đếm được số ít venue (một địa điểm tổ chức khác chưa xác định). Quy tắc: another + danh từ đếm được số ít mang nghĩa một cái/địa điểm khác. Bẫy: other không đứng một mình trước danh từ đếm được số ít; others là đại từ nên không được có danh từ theo sau; many đòi hỏi danh từ số nhiều venues."
      },
      {
        id: 4,
        stem: "The newly redesigned packaging generated ------- positive feedback from retail partners across North America.",
        opts: ["many", "several", "a few", "a great deal of"],
        ans: 3,
        exp: "Dấu hiệu: Danh từ chính sau chỗ trống là feedback (trong cụm positive feedback) — đây là danh từ không đếm được tiêu biểu trong TOEIC. Quy tắc: a great deal of đi với danh từ không đếm được để chỉ số lượng lớn. Bẫy: Cả ba lựa chọn many, several và a few đều chỉ đi được với danh từ đếm được số nhiều nên sai ngữ pháp."
      },
      {
        id: 5,
        stem: "Before signing the lease, our legal team requested ------- revisions to the maintenance clause.",
        opts: ["several", "much", "a little", "another"],
        ans: 0,
        exp: "Dấu hiệu: Ngay sau chỗ trống là danh từ đếm được số nhiều revisions (các chỉnh sửa). Quy tắc: Lượng từ several đi trực tiếp với danh từ đếm được số nhiều. Bẫy: much và a little chỉ bổ nghĩa định lượng cho danh từ không đếm được; another không đi trực tiếp với danh từ số nhiều không kèm con số."
      },
      {
        id: 6,
        stem: "Some employees prefer working from the downtown headquarters, while ------- choose to work remotely twice a week.",
        opts: ["other", "another", "every", "others"],
        ans: 3,
        exp: "Dấu hiệu: Chỗ trống đứng ngay sau liên từ while và đứng trực tiếp trước động từ số nhiều choose (không có danh từ theo sau), đối xứng với Some employees ở vế trước. Quy tắc: Đại từ others (= other employees) đứng độc lập làm chủ ngữ số nhiều cho động từ choose. Bẫy: other và every bắt buộc phải có danh từ đi sau; another là số ít nên không đi với động từ số nhiều choose."
      },
      {
        id: 7,
        stem: "------- of small businesses registering for the export trade fair has doubled since January.",
        opts: ["Many", "A number", "The number", "Several"],
        ans: 2,
        exp: "Dấu hiệu: Sau chỗ trống là of + danh từ số nhiều không có the (of small businesses) và động từ chính của câu là số ít has doubled. Quy tắc: Cụm The number of + N số nhiều (con số/số lượng của...) làm chủ ngữ số ít nên đi với has doubled. Bẫy: A number of + N số nhiều mang nghĩa nhiều nên bắt buộc đi với động từ số nhiều have doubled; Many và Several vừa không đi với of + N thiếu the vừa đòi động từ số nhiều."
      },
      {
        id: 8,
        stem: "------- of our warehouse facilities operate twenty-four hours a day during the holiday shopping season.",
        opts: ["Almost", "Both", "Every", "Much"],
        ans: 1,
        exp: "Dấu hiệu: Phía sau chỗ trống là cụm of our + danh từ đếm được số nhiều (warehouse facilities) và động từ chia ở dạng số nhiều operate. Quy tắc: Both of our + N số nhiều đi với động từ số nhiều để chỉ cả hai cơ sở kho vận. Bẫy: Almost và Every không được đứng trực tiếp trước giới từ of; Much chỉ dùng cho danh từ không đếm được và động từ số ít."
      }
    ]
  }
};
