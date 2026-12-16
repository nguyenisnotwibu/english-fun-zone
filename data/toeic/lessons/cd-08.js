/* Chuyên đề 8 — Các thì tiếng Anh nền tảng (bản nháp AI, chờ thầy duyệt). */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-08'] = {
  id: 'cd-08',
  title: 'Chuyên đề 8: Các thì tiếng Anh nền tảng',
  source: 'ban-nhap-ai',
  tabs: {
    knowledge: [
      { text: "Dấu hiệu: Bốn lựa chọn là cùng một động từ được chia ở các thì hoặc dạng khác nhau (ví dụ: approves, approved, has approved, will approve). Bước đầu tiên luôn là kiểm tra xem chỗ trống có phải động từ chính của mệnh đề không, sau đó tìm cụm từ chỉ thời gian trong câu. Ví dụ: Our accounting team closes the books every month." },
      { text: "Quy tắc: Thì hiện tại đơn (V nguyên mẫu hoặc V-s/es) dùng cho thói quen, quy định công sở, lịch trình lặp lại (đi với every, each, usually, annually). Thì hiện tại tiếp diễn (am/is/are + V-ing) dùng cho hành động đang diễn ra ngay lúc nói hoặc dự án tạm thời (đi với right now, currently, at the moment). Ví dụ: Engineers are currently testing the backup server." },
      { text: "Quy tắc: Thì quá khứ đơn (V2/V-ed) diễn tả sự việc đã kết thúc hoàn toàn tại mốc quá khứ xác định (yesterday, last week, two months ago, in 2022). Ngược lại, thì hiện tại hoàn thành (have/has + V3/V-ed) diễn tả việc kéo dài từ quá khứ đến hiện tại hoặc trong khoảng thời gian chưa dứt (since + mốc quá khứ, for + khoảng thời gian, over the past/last..., recently, so far). Ví dụ: Exports have risen steadily since 2023." },
      { text: "Quy tắc: Thì tương lai đơn (will + V nguyên mẫu) dùng cho thông báo, dự định hoặc sự kiện sắp tới (tomorrow, next month, soon, shortly). Thì quá khứ hoàn thành (had + V3/V-ed) diễn tả hành động đã hoàn tất trước một mốc hoặc một hành động quá khứ khác, rất hay đi cùng By the time + S + V2. Ví dụ: By the time the client arrived, we had printed the contract." },
      { text: "Vì sao sai: Hai lỗi rất hay gặp là chọn V-ing đứng một mình không có to be làm động từ chính của câu, và dùng thì hiện tại hoàn thành khi trong câu có mốc quá khứ dứt điểm như last Thursday hay in 2021. Ví dụ: Với in 2021 phải dùng opened, còn với since 2021 mới dùng has operated." },
      { text: "Bẫy TOEIC: Trong mệnh đề phụ chỉ thời gian bắt đầu bằng when, once, as soon as, before, after, until nói về sự việc trong tương lai, động từ TUYỆT ĐỐI KHÔNG chia will + V mà phải lùi về thì hiện tại đơn (hoặc hiện tại hoàn thành); mệnh đề chính mới dùng will + V. Ví dụ: We will ship the order as soon as payment clears." },
      { text: "Mẹo nhớ: Bảng khóa thì trong 5 giây: last/yesterday/ago/in + năm cũ -> V2/V-ed; since/for/over the past -> have/has + V3; at the moment/right now -> am/is/are + V-ing; next/tomorrow/upcoming -> will + V; by the time + V2 -> had + V3; as soon as/once (ngữ cảnh tương lai) -> V(s/es), luôn kiểm tra hòa hợp chủ ngữ số ít hay số nhiều. Ví dụ: New interns attend orientation every Monday." }
    ],
    vocab: [
      ["over the past decade", "trong suốt thập kỷ vừa qua", "Time Expressions"],
      ["as soon as possible", "sớm nhất có thể", "Workplace"],
      ["currently under construction", "hiện đang được xây dựng", "Operations"],
      ["on a quarterly basis", "định kỳ hằng quý", "Finance"],
      ["prior to departure", "trước khi khởi hành", "Travel"],
      ["by the end of next month", "trước cuối tháng tới", "Scheduling"],
      ["ahead of schedule", "sớm hơn tiến độ dự kiến", "Project Management"],
      ["since its establishment", "kể từ khi được thành lập", "Corporate"],
      ["effective immediately", "có hiệu lực ngay lập tức", "Announcements"],
      ["shortly after arrival", "ngay sau khi đến nơi", "Travel"],
      ["renew annually", "gia hạn hằng năm", "Contracts"],
      ["postpone until further notice", "hoãn lại đến khi có thông báo mới", "Events"]
    ].map(function (w, i) { return { id: 'cd08-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '250+' }; }),
    exercise: [
      {
        id: 1,
        stem: "The board of directors ------- the revised marketing budget during a special session last Thursday.",
        opts: ["approved", "approves", "will approve", "approving"],
        ans: 0,
        exp: "Dấu hiệu: Cụm thời gian quá khứ xác định last Thursday ở cuối câu. Quy tắc: Hành động đã xảy ra và kết thúc tại mốc thời gian cụ thể trong quá khứ dùng thì quá khứ đơn approved. Bẫy: approves (hiện tại) và will approve (tương lai) mâu thuẫn với last Thursday; approving không có trợ động từ to be nên không thể làm động từ chính."
      },
      {
        id: 2,
        stem: "Ms. Takahashi ------- more than thirty corporate training workshops since she joined our Tokyo office in 2022.",
        opts: ["conducts", "conducted", "has conducted", "will conduct"],
        ans: 2,
        exp: "Dấu hiệu: Mệnh đề thời gian bắt đầu bằng since + S + V2 (since she joined our Tokyo office in 2022). Quy tắc: Hành động bắt đầu từ một mốc quá khứ và tích lũy đến hiện tại đi với since bắt buộc chia hiện tại hoàn thành has conducted. Bẫy: Thí sinh nhìn thấy in 2022 ở cuối câu rồi vội chọn quá khứ đơn conducted mà bỏ sót từ khóa since đứng trước."
      },
      {
        id: 3,
        stem: "At the moment, maintenance crews ------- the main freight elevator, so please use the service stairs.",
        opts: ["was repairing", "are repairing", "repaired", "repairing"],
        ans: 1,
        exp: "Dấu hiệu: Cụm At the moment (ngay lúc này), chủ ngữ số nhiều maintenance crews và mệnh đề mệnh lệnh ở hiện tại please use. Quy tắc: Sự việc đang diễn ra ngay thời điểm nói với chủ ngữ số nhiều dùng hiện tại tiếp diễn are repairing. Bẫy: was repairing sai cả thì quá khứ lẫn ngôi số ít; repaired là quá khứ; repairing thiếu to be."
      },
      {
        id: 4,
        stem: "The warehouse supervisor will notify your courier as soon as the replacement parts ------- at the loading dock.",
        opts: ["will arrive", "arrived", "arriving", "arrive"],
        ans: 3,
        exp: "Dấu hiệu: Mệnh đề chính chia tương lai (will notify) nối với mệnh đề thời gian bằng as soon as, chủ ngữ phụ là danh từ số nhiều the replacement parts. Quy tắc: Trong mệnh đề thời gian chỉ tương lai sau as soon as, dùng hiện tại đơn arrive thay vì tương lai đơn. Bẫy: will arrive là bẫy sai ngữ pháp phổ biến nhất khi thấy sự việc chưa xảy ra; arrived lệch thì; arriving thiếu trợ động từ."
      },
      {
        id: 5,
        stem: "As part of our current factory policy, the quality manager ------- every assembly line each Monday morning.",
        opts: ["inspect", "inspected", "inspects", "inspecting"],
        ans: 2,
        exp: "Dấu hiệu: Cụm current factory policy (quy định hiện hành) và trạng từ chỉ tần suất lặp lại each Monday morning, chủ ngữ số ít the quality manager. Quy tắc: Hoạt động định kỳ ở hiện tại với chủ ngữ ngôi thứ ba số ít dùng hiện tại đơn thêm -s là inspects. Bẫy: inspect sai hòa hợp chủ ngữ - động từ; inspected lệch về quá khứ; inspecting không phải động từ chia thì."
      },
      {
        id: 6,
        stem: "Solis Pharmaceuticals ------- its newest research laboratory in Singapore at a ribbon-cutting ceremony next month.",
        opts: ["opened", "will open", "has opened", "opening"],
        ans: 1,
        exp: "Dấu hiệu: Cụm trạng ngữ chỉ thời gian tương lai next month ở cuối câu. Quy tắc: Sự kiện được thông báo sẽ diễn ra vào tháng tới chia ở thì tương lai đơn will open. Bẫy: opened (quá khứ đơn) và has opened (hiện tại hoàn thành) xung đột trực tiếp với next month; opening không thể đứng một mình làm vị ngữ."
      },
      {
        id: 7,
        stem: "By the time the keynote speaker reached the hotel ballroom, more than two hundred delegates ------- their seats.",
        opts: ["take", "have taken", "will take", "had taken"],
        ans: 3,
        exp: "Dấu hiệu: Mệnh đề thời gian By the time + S + V2 (reached). Quy tắc: Hành động hoàn tất trước một mốc quá khứ khác trong cấu trúc By the time + quá khứ đơn phải chia ở thì quá khứ hoàn thành had taken. Bẫy: take, have taken và will take đều thuộc trục hiện tại/tương lai nên không đi cùng mốc quá khứ reached."
      },
      {
        id: 8,
        stem: "Subscriptions to our cloud storage service ------- by nearly forty percent over the past three quarters.",
        opts: ["have grown", "has grown", "grows", "will grow"],
        ans: 0,
        exp: "Dấu hiệu: Cụm thời gian over the past three quarters (trong ba quý vừa qua) và danh từ chính của chủ ngữ là Subscriptions (số nhiều). Quy tắc: Khoảng thời gian kéo dài tới hiện tại đi với hiện tại hoàn thành, chủ ngữ số nhiều nên chọn have grown. Bẫy: Dễ nhìn nhầm danh từ số ít service đứng sát chỗ trống rồi chọn has grown; grows và will grow sai cả thì lẫn số."
      }
    ]
  }
};
