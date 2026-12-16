/* Chuyên đề 39: Danh hóa & cụm danh từ mật độ cao (mốc 990). BẢN NHÁP do AI soạn (Gemini), tự biên soạn, chờ thầy duyệt. */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-39'] = {
  id: 'cd-39',
  source: 'ban-nhap-ai',
  title: "Chuyên đề 39: Danh hóa & cụm danh từ mật độ cao",
  tabs: {
    knowledge: [
      { text: "Mục tiêu bài học: nhận ra danh từ được tạo bằng hậu tố (-tion, -ment, -ance/-ence, -ity, -ness...), chọn đúng danh từ sau mạo từ, từ sở hữu và giới từ, và đọc hiểu cụm danh từ nhiều tầng thường gặp trong email, hợp đồng, thông báo. Ví dụ: The company's rapid expansion of its delivery network improved customer satisfaction. Câu này nén hành động thành danh từ: expansion, satisfaction." },
      { text: "Quy tắc / công thức: Danh hóa là biến động từ hoặc tính từ thành danh từ: expand → expansion, replace → replacement, assist → assistance, able → ability, effective → effectiveness. Cụm danh từ: từ hạn định + (tính từ) + danh từ trung tâm + (of / for / in + cụm danh từ). Ví dụ: the timely replacement of the old printers. Danh từ đếm được số ít cần mạo từ hoặc từ hạn định: an agreement, không viết agreement đứng trơ trọi." },
      { text: "Dấu hiệu nhận biết: Sau mạo từ (a, the), từ sở hữu (our, her, the company's), từ chỉ định (this, that) và lượng từ (some, any, much) là danh từ hoặc cụm danh từ. Sau giới từ (of, in, for, after) cũng thường là danh từ. Chỗ trống đứng sau tính từ như strong, rapid, final và trước of hoặc for cũng cần danh từ. Ví dụ: after the ------ of the budget, the team began the project → approval." },
      { text: "Vì sao sai (lỗi hay gặp của người Việt): Tiếng Việt dùng một từ cho cả hành động và sự việc (quyết định, thay thế), nên người học dễ viết The company made a decide hoặc after replace. Tiếng Anh đòi hỏi dạng danh từ: a decision, after the replacement. Người học cũng hay nhầm các danh từ cùng gốc: employer (người thuê), employee (người được thuê), employment (việc làm); assistant (trợ lý), assistance (sự giúp đỡ)." },
      { text: "Bẫy TOEIC: Đề hay cho các danh từ cùng gốc nhưng khác nghĩa: applicant (người nộp đơn) và application (đơn, ứng dụng); assistant (trợ lý) và assistance (sự giúp đỡ). Ví dụ: The applicant completed the application. Bẫy thứ hai: danh từ không đếm được như equipment, information, advice, luggage không dùng a/an và không thêm -s: some useful information, không viết informations." },
      { text: "Mẹo: Với cụm danh từ dài, hãy tìm danh từ trung tâm (head noun), thường đứng ngay trước of hoặc ở cuối chuỗi danh từ ghép. Ví dụ: the annual review of staff training programs, danh từ trung tâm là review, còn of staff training programs là phần bổ nghĩa. Khi chỗ trống cần danh từ, hãy hỏi ba điều: chỉ người hay chỉ sự việc, số ít hay số nhiều, và đã có mạo từ đứng trước chưa." },
      { text: "Tổng kết: Danh hóa nén hành động hoặc tính chất thành danh từ nhờ hậu tố -tion, -ment, -ance, -ity, -ness. Sau mạo từ, từ sở hữu và giới từ, hãy chọn danh từ có nghĩa và số phù hợp; danh từ đếm được số ít không đứng một mình. Với cụm dài, xác định danh từ trung tâm trước. Ví dụ: Early payment of the invoice qualifies you for a discount. Chọn payment (sự thanh toán), không chọn pay hoặc paid." }
    ],
    vocab: [
      ["implementation of the policy","việc thực thi chính sách","Công sở"],
      ["a renewal of the lease","việc gia hạn hợp đồng thuê","Hợp đồng"],
      ["compliance with regulations","sự tuân thủ quy định","Quy định"],
      ["reimbursement of expenses","việc hoàn lại chi phí","Tài chính"],
      ["a termination clause","điều khoản chấm dứt hợp đồng","Hợp đồng"],
      ["the acquisition of a company","việc mua lại một công ty","Kinh doanh"],
      ["an expansion plan","kế hoạch mở rộng","Kinh doanh"],
      ["customer satisfaction","sự hài lòng của khách hàng","Kinh doanh"],
      ["performance evaluation","đánh giá hiệu suất","Nhân sự"],
      ["employment verification","xác minh việc làm","Nhân sự"],
      ["a cancellation fee","phí hủy","Du lịch"],
      ["confirmation of the reservation","xác nhận đặt chỗ","Du lịch"]
    ].map(function (w, i) { return { id: 'cd39-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '990' }; }),
    exercise: [
      { id: 1, stem: "Ms. Tran requested the ------ of the old printers before the new ones arrive next week.", opts: ["replace","replaced","replacement","replaceable"], ans: 2, exp: "Dấu hiệu: chỗ trống đứng sau mạo từ the và trước giới từ of. Quy tắc: vị trí này cần danh từ, nên chọn replacement (việc thay thế). Replace là động từ, replaced là quá khứ hoặc quá khứ phân từ, replaceable là tính từ; cả ba đều không đứng được sau the và trước of với vai trò danh từ trung tâm." },
      { id: 2, stem: "Harbor Inn offers a full ------ to guests who cancel their reservation at least 48 hours in advance.", opts: ["refund","refunded","refunding","refunds"], ans: 0, exp: "Dấu hiệu: chỗ trống đứng sau a full, cần danh từ đếm được số ít. Refund (khoản hoàn tiền) là danh từ số ít nên đúng. Refunds là số nhiều nên không đi với mạo từ a; refunded là dạng quá khứ của động từ; refunding không tạo thành cụm danh từ đúng nghĩa sau a full." },
      { id: 3, stem: "Mr. Okafor's ------ with the safety regulations earned the plant an award at the annual ceremony.", opts: ["compliant","comply","complied","compliance"], ans: 3, exp: "Dấu hiệu: chỗ trống đứng sau sở hữu cách Mr. Okafor's và trước giới từ with, đồng thời là chủ ngữ của động từ earned. Quy tắc: cần danh từ, nên chọn compliance (sự tuân thủ). Compliant là tính từ, comply là động từ nguyên mẫu, complied là động từ chia quá khứ; không từ nào làm danh từ sau sở hữu cách." },
      { id: 4, stem: "Each ------ must sign the declaration in person before the interview begins.", opts: ["application","applicant","applicable","applied"], ans: 1, exp: "Dấu hiệu: chỗ trống đứng sau Each và là chủ ngữ của must sign, nên cần danh từ chỉ người có thể ký tên. Applicant (người nộp đơn) là danh từ chỉ người nên đúng. Application là danh từ chỉ sự việc (một lá đơn) nên không thể tự ký; applicable là tính từ; applied là quá khứ phân từ, đều không làm chủ ngữ sau Each." },
      { id: 5, stem: "The consultant gave us some valuable ------ on how to reduce our shipping costs.", opts: ["advices","an advice","advice","advise"], ans: 2, exp: "Dấu hiệu: chỗ trống đứng sau some valuable, cần danh từ. Advice là danh từ không đếm được nên đi với some và không thêm -s. Advices và an advice sai vì coi advice là đếm được; advise là động từ (khuyên bảo), không đứng sau tính từ valuable với vai trò danh từ." },
      { id: 6, stem: "After the ------ of the contract, both parties received a signed copy by courier.", opts: ["approval","approve","approved","approvingly"], ans: 0, exp: "Dấu hiệu: chỗ trống đứng sau giới từ After và mạo từ the, trước of the contract. Quy tắc: cần danh từ, nên chọn approval (sự phê duyệt). Approve là động từ, approved là quá khứ phân từ hoặc tính từ, approvingly là trạng từ; không dạng nào làm danh từ sau the." },
      { id: 7, stem: "The board is reviewing a proposal for the ------ of two regional offices into a single headquarters.", opts: ["consolidate","consolidation","consolidated","consolidates"], ans: 1, exp: "Dấu hiệu: chỗ trống đứng sau giới từ for và mạo từ the, trước of two regional offices. Quy tắc: cần danh từ trung tâm của cụm, nên chọn consolidation (việc hợp nhất). Consolidate là động từ nguyên mẫu, consolidated là quá khứ phân từ, consolidates là động từ chia ngôi thứ ba số ít; ba dạng này đều không đứng sau the với vai trò danh từ." },
      { id: 8, stem: "The firm's rapid ------ into overseas markets doubled its annual revenue within two years.", opts: ["expand","expanded","expansive","expansion"], ans: 3, exp: "Dấu hiệu: chỗ trống đứng sau sở hữu cách The firm's và tính từ rapid, trước giới từ into, và là chủ ngữ của doubled. Quy tắc: cần danh từ, nên chọn expansion (sự mở rộng). Expand là động từ, expanded là quá khứ hoặc quá khứ phân từ, expansive là tính từ; cả ba đều không làm danh từ trung tâm sau tính từ rapid." }
    ]
  }
};
