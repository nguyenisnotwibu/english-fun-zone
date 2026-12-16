/* Chuyên đề 11 — Danh từ & cụm danh từ (bản nháp AI, chờ thầy duyệt). */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-11'] = {
  id: 'cd-11',
  title: 'Chuyên đề 11: Danh từ & cụm danh từ',
  source: 'ban-nhap-ai',
  tabs: {
    knowledge: [
      { text: "Dấu hiệu: Chỗ trống đứng sau mạo từ (a, an, the), tính từ sở hữu (our, their, its), tính từ thường, giới từ (of, for, into, without), hoặc đứng đầu câu làm chủ ngữ trước giới từ of và động từ chia thì. Các hậu tố danh từ tiêu biểu gồm -tion, -sion, -ment, -ance, -ence, -ity, -ness, -ship, -al, -ure. Ví dụ: Prompt delivery of spare parts reduced downtime." },
      { text: "Quy tắc: Danh từ đếm được số ít (applicant, supervisor, representative, permit) KHÔNG ĐƯỢC đứng một mình mà bắt buộc phải có từ hạn định phía trước (a, an, the, my, this, each) hoặc phải chuyển sang số nhiều (-s/-es). Ngược lại, danh từ không đếm được (equipment, supervision, permission, maintenance, information) không thêm -s và không đi với a/an. Ví dụ: All protective equipment is stored in Room 104." },
      { text: "Quy tắc: Trong cụm danh từ ghép (Noun + Noun), danh từ đứng trước làm định ngữ phân loại cho danh từ chính đứng sau và thường giữ ở dạng số ít (ví dụ: attendance records, safety regulations, performance evaluation, budget proposal). Danh từ cuối cùng mới là danh từ chính quyết định chia động từ số ít hay số nhiều. Ví dụ: Employee attendance records are updated weekly." },
      { text: "Vì sao sai: Ở mức 450+, thí sinh rất hay chọn nhầm giữa danh từ chỉ sự việc/khái niệm với danh từ chỉ người cùng gốc từ (supervision/supervisor, application/applicant, attendance/attendee). Khi trước chỗ trống không có mạo từ a/an/the mà chọn danh từ chỉ người số ít (như requires constant supervisor), câu sẽ sai ngữ pháp ngay. Ví dụ: Đúng là The task requires close supervision." },
      { text: "Bẫy TOEIC: Nhiều từ tận cùng bằng -al hoặc -ative nhìn rất giống tính từ nhưng thực chất là những danh từ xuất hiện dày đặc trong đề TOEIC: approval (sự phê duyệt), proposal (đề xuất), renewal (việc gia hạn), arrival (sự đến nơi), representative (người đại diện), initiative (sáng kiến), alternative (giải pháp thay thế). Ví dụ: Prior approval from management is mandatory." },
      { text: "Bẫy TOEIC: Khi đứng trước một danh từ chính, không phải lúc nào cũng chọn tính từ — nếu tính từ không hợp nghĩa với danh từ (ví dụ: hồ sơ không thể có tính chất tham dự hay an toàn), ta phải chọn một danh từ khác để tạo cụm danh từ ghép chuyên ngành cố định (attendance records, safety standards, customer satisfaction). Ví dụ: Strict safety standards apply to all laboratories." },
      { text: "Mẹo nhớ: Quy trình 3 bước xử lý câu danh từ: (1) Kiểm tra sau chỗ trống đã có danh từ chính chưa để biết cần danh từ chính hay danh từ phụ ghép cụm; (2) Phân biệt rõ ngữ cảnh cần Người (-er, -or, -ant, -ee, -ative) hay Việc (-tion, -ment, -ance, -al); (3) Kiểm tra mạo từ và động từ để loại danh từ đếm được số ít đứng trơ trọi. Ví dụ: Qualified applicants will receive an e-mail." }
    ],
    vocab: [
      ["written approval", "sự chấp thuận bằng văn bản", "Management"],
      ["performance evaluation", "đánh giá hiệu suất công việc", "HR"],
      ["safety regulations", "các quy định về an toàn", "Operations"],
      ["contract renewal", "việc gia hạn hợp đồng", "Contracts"],
      ["protective equipment", "thiết bị bảo hộ", "Manufacturing"],
      ["customer satisfaction", "sự hài lòng của khách hàng", "Marketing"],
      ["sales representative", "đại diện kinh doanh", "Sales"],
      ["qualified applicant", "ứng viên đủ điều kiện", "HR"],
      ["conference attendee", "người tham dự hội nghị", "Events"],
      ["budget proposal", "bản đề xuất ngân sách", "Finance"],
      ["close supervision", "sự giám sát chặt chẽ", "Management"],
      ["expiration date", "ngày hết hạn", "General Business"]
    ].map(function (w, i) { return { id: 'cd11-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '450+' }; }),
    exercise: [
      {
        id: 1,
        stem: "Any travel expense exceeding five hundred dollars requires prior ------- from the department head.",
        opts: ["approve", "approved", "approvingly", "approval"],
        ans: 3,
        exp: "Dấu hiệu: Chỗ trống đứng sau ngoại động từ requires và tính từ prior, phía sau là giới từ from. Quy tắc: Sau tính từ prior cần một danh từ làm tân ngữ cho requires; approval là danh từ không đếm được nghĩa là sự phê duyệt. Bẫy: Hậu tố -al khiến nhiều người tưởng approval là tính từ nên né tránh; approve là động từ, approved là phân từ và approvingly là trạng từ."
      },
      {
        id: 2,
        stem: "Only ------- who hold a valid commercial driver's license will be interviewed for the courier position.",
        opts: ["apply", "applicants", "application", "applicable"],
        ans: 1,
        exp: "Dấu hiệu: Sau chỗ trống là đại từ quan hệ chỉ người who đi cùng động từ số nhiều hold. Quy tắc: Cần danh từ chỉ người ở dạng số nhiều applicants (các ứng viên) để làm chủ ngữ hòa hợp với who hold. Bẫy: application là danh từ chỉ vật (đơn ứng tuyển) vừa không đi với who vừa là số ít không mạo từ; apply là động từ và applicable là tính từ."
      },
      {
        id: 3,
        stem: "Operating the high-pressure molding machine requires constant ------- to prevent workplace accidents.",
        opts: ["supervision", "supervisor", "supervise", "supervised"],
        ans: 0,
        exp: "Dấu hiệu: Sau ngoại động từ requires và tính từ constant KHÔNG có mạo từ a/an/the. Quy tắc: Cần danh từ không đếm được supervision (sự giám sát) đứng sau tính từ constant. Bẫy: supervisor là danh từ đếm được số ít chỉ người nên không thể đứng không mạo từ sau requires constant; supervise và supervised sai từ loại."
      },
      {
        id: 4,
        stem: "Department managers must review employee ------- records before approving year-end bonuses.",
        opts: ["attend", "attended", "attendance", "attentively"],
        ans: 2,
        exp: "Dấu hiệu: Chỗ trống nằm giữa danh từ employee và danh từ chính records. Quy tắc: Cần danh từ attendance để tạo cụm danh từ ghép chuyên ngành employee attendance records (hồ sơ chuyên cần của nhân viên). Bẫy: Thấy đứng trước danh từ records nên nhiều người chọn phân từ attended, nhưng hồ sơ không phải đối tượng được tham dự; attend là động từ và attentively là trạng từ."
      },
      {
        id: 5,
        stem: "Following strong domestic sales, Kova Coffee is planning a major ------- into the Australian market.",
        opts: ["expand", "expansion", "expansive", "expansively"],
        ans: 1,
        exp: "Dấu hiệu: Cụm a major ------- into có mạo từ a và tính từ major phía trước, giới từ into phía sau. Quy tắc: Sau mạo từ + tính từ và trước giới từ bắt buộc là danh từ đếm được số ít expansion (sự mở rộng). Bẫy: expansive là tính từ nên nếu chọn sẽ thiếu danh từ chính sau a major; expand là động từ và expansively là trạng từ."
      },
      {
        id: 6,
        stem: "A customer service ------- will contact you within twenty-four hours to arrange a replacement delivery.",
        opts: ["represent", "represented", "representation", "representative"],
        ans: 3,
        exp: "Dấu hiệu: Cụm chủ ngữ bắt đầu bằng mạo từ A + cụm danh từ định ngữ customer service và làm chủ ngữ cho hành động will contact you. Quy tắc: Cần danh từ đếm được số ít chỉ người representative (nhân viên/người đại diện chăm sóc khách hàng). Bẫy: Đuôi -ative làm nhiều thí sinh nhầm representative là tính từ rồi chọn nhầm danh từ trừu tượng representation (sự đại diện, không đếm được và không thể liên hệ khách)."
      },
      {
        id: 7,
        stem: "Regular ------- of the warehouse cooling units helps prevent spoilage during the summer months.",
        opts: ["maintenance", "maintain", "maintained", "maintains"],
        ans: 0,
        exp: "Dấu hiệu: Đứng đầu câu sau tính từ Regular và trước giới từ of, làm chủ ngữ cho động từ số ít helps. Quy tắc: Trước giới từ of và sau tính từ cần danh từ không đếm được maintenance (việc bảo trì). Bẫy: maintain, maintained và maintains đều là các dạng động từ nên không thể đứng sau tính từ Regular để làm chủ ngữ."
      },
      {
        id: 8,
        stem: "Conference ------- are asked to wear their name badges visibly when entering the exhibition hall.",
        opts: ["attend", "attendance", "attendees", "attendee"],
        ans: 2,
        exp: "Dấu hiệu: Phía sau chỗ trống là động từ bị động số nhiều are asked và tính từ sở hữu số nhiều their (their name badges). Quy tắc: Cần danh từ chỉ người ở dạng số nhiều attendees (những người tham dự hội nghị) để ghép với Conference và hòa hợp với are asked. Bẫy: attendance là danh từ không đếm được chỉ sự tham dự; attendee là số ít nên không đi với are asked và cũng thiếu mạo từ."
      }
    ]
  }
};
