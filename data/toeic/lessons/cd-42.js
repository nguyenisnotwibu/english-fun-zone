/* Chuyên đề 42: Grammar Mastery trong Part 7 (mốc 990). BẢN NHÁP do AI soạn (Gemini), tự biên soạn, chờ thầy duyệt. */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-42'] = {
  id: 'cd-42',
  source: 'ban-nhap-ai',
  title: "Chuyên đề 42: Grammar Mastery trong Part 7",
  tabs: {
    knowledge: [
      { text: "Mục tiêu bài: dùng ngữ pháp như công cụ đọc nhanh trong Part 7. Thay vì dịch từng chữ, bạn nhìn thì của động từ, mốc thời gian, đại từ và liên từ để biết việc gì đã xảy ra, sẽ xảy ra, ai làm và ý sau đối lập hay bổ sung. Ví dụ: 'The shipment was delayed, but it will arrive on Friday.' cho biết sự cố đã qua, còn việc giao hàng là kế hoạch tương lai. Nắm bốn công cụ này giúp loại đáp án sai rất nhanh ở câu hỏi chi tiết, suy luận và điền câu." },
      { text: "Quy tắc: quá khứ đơn (was approved) nói việc đã xong; hiện tại hoàn thành (has been extended) nói việc đã xảy ra nhưng còn liên quan hiện tại; will be held hoặc is scheduled to nói kế hoạch. Dấu hiệu nhận biết mốc thời gian: ago, last, previously là quá khứ; upcoming, next, following là tương lai; by Friday là chậm nhất vào Friday; effective June 1 là có hiệu lực từ June 1. Ví dụ: 'Effective June 1, parking fees will increase.' nghĩa là trước June 1 phí chưa tăng." },
      { text: "Dấu hiệu nhận biết đối tượng của đại từ: it, they, them, this, those thay cho danh từ đã nêu trước, phải khớp về số và về nghĩa với động từ đi kèm. Ví dụ: 'Mr. Okafor sent the revised contracts to the clients, and they must be signed by Friday.' Ở đây they là contracts vì chỉ hợp đồng mới được ký (be signed). Với hai đối tượng, the former là đối tượng nhắc trước, the latter là đối tượng nhắc sau." },
      { text: "Vì sao sai: tiếng Việt không chia động từ theo thì nên người học hay đọc 'has resigned' và 'will resign' đều thành 'nghỉ việc' rồi chọn đáp án sai. Lỗi thứ hai là gán đại từ cho danh từ ở xa thay vì danh từ khớp về số và nghĩa. Ví dụ: 'Mr. Lee has resigned' nghĩa là ông đã nghỉ, còn 'Mr. Lee will resign' nghĩa là ông chưa nghỉ. Câu hỏi 'Is Mr. Lee still employed?' cần phân biệt đúng hai thì này." },
      { text: "Bẫy TOEIC: liên từ quyết định thông tin nào là đáp án. But, however, yet báo ý đối lập và thông tin chính thường nằm ở vế sau; so, therefore, as a result báo kết quả; in addition, moreover báo bổ sung. Ví dụ: 'The fee is normally $50; however, members pay nothing.' Bẫy là chọn $50 cho câu hỏi về hội viên, trong khi đáp án đúng là miễn phí." },
      { text: "Mẹo: đọc câu hỏi trước, gạch chân từ khóa về thời gian và đối tượng, rồi quét đoạn văn tìm thì và mốc tương ứng. Câu hỏi 'What will happen...' ứng với will, is scheduled to, upcoming; câu hỏi 'What is indicated about...' thường cần chú ý hiện tại hoàn thành và quá khứ. Ví dụ: câu hỏi 'When will the survey close?' ứng với 'The survey will close on March 12.', không phải 'The survey opened on March 1.'" },
      { text: "Tổng kết: thì cho biết việc đã xong hay sắp xảy ra; mốc thời gian (by, effective, as of) cho biết hạn chót và hiệu lực; đại từ phải khớp danh từ về số và nghĩa; liên từ cho biết ý đối lập, kết quả hay bổ sung. Ví dụ: 'The fee was $50; however, it has been waived.' nghĩa là phí cũ là $50 và hiện không phải trả. Luôn kết hợp cả bốn công cụ trước khi chọn đáp án ở câu hỏi chi tiết." }
    ],
    vocab: [
      ["effective immediately","có hiệu lực ngay lập tức","Thông báo"],
      ["be scheduled to","được lên lịch để","Lịch trình"],
      ["no later than","chậm nhất là","Thời hạn"],
      ["in response to","để trả lời cho","Thư từ"],
      ["as a result","vì vậy, do đó","Liên kết ý"],
      ["in addition to","ngoài ... ra","Liên kết ý"],
      ["previously announced","đã được thông báo trước đó","Thông báo"],
      ["be postponed until","bị hoãn đến","Lịch trình"],
      ["with regard to","liên quan đến","Thư từ"],
      ["rescheduled appointment","cuộc hẹn đã đổi lịch","Lịch hẹn"],
      ["upcoming event","sự kiện sắp tới","Thời gian"],
      ["attached document","tài liệu đính kèm","Thư từ"]
    ].map(function (w, i) { return { id: 'cd42-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '990' }; }),
    exercise: [
      { id: 1, stem: "Ms. Tran and Mr. Okafor were both nominated for the award; the former ------- the Sales team, while the latter manages Logistics.", opts: ["lead","leads","are leading","have led"], ans: 1, exp: "Dấu hiệu: 'the former' và vế sau 'manages' ở hiện tại đơn. Quy tắc: the former chỉ MỘT người (Ms. Tran) nên động từ chia số ít, hiện tại đơn: leads. Vì sao sai: lead là dạng số nhiều/nguyên mẫu nên sai hòa hợp chủ vị; are leading và have led đều là chủ ngữ số nhiều, không khớp với 'the former'." },
      { id: 2, stem: "Effective next month, all employees ------- their expense reports through the new online portal.", opts: ["submitted","have submitted","were submitting","will submit"], ans: 3, exp: "Dấu hiệu: 'Effective next month' chỉ quy định có hiệu lực trong tương lai. Quy tắc: kế hoạch hoặc quy định tương lai dùng will + động từ nguyên mẫu. Vì sao sai: submitted (quá khứ), have submitted (hoàn thành) và were submitting (quá khứ tiếp diễn) đều nói về việc đã xảy ra, mâu thuẫn với 'next month'." },
      { id: 3, stem: "The new laptops arrived on Monday, but ------- have not been distributed to the staff yet.", opts: ["they","it","them","itself"], ans: 0, exp: "Dấu hiệu: chỗ trống là chủ ngữ của 'have not been distributed', thay cho 'The new laptops'. Quy tắc: đại từ chủ ngữ số nhiều là they. Vì sao sai: it là số ít nên không hợp 'have'; them là đại từ tân ngữ, không làm chủ ngữ; itself là đại từ phản thân, không đứng làm chủ ngữ." },
      { id: 4, stem: "The fee for the workshop is normally $120; -------, employees of Harbor Inn may attend at no cost.", opts: ["therefore","moreover","however","because"], ans: 2, exp: "Dấu hiệu: vế trước nói phí $120, vế sau nói miễn phí, tức là đối lập. Quy tắc: however nối hai ý đối lập sau dấu chấm phẩy. Vì sao sai: therefore báo kết quả (phí cao nên được miễn phí là vô lý); moreover báo bổ sung cùng hướng; because là liên từ phụ thuộc, không đứng sau dấu chấm phẩy theo cách này." },
      { id: 5, stem: "The accounting department ------- the new software since January, and data entry errors have dropped.", opts: ["uses","has been using","will use","used"], ans: 1, exp: "Dấu hiệu: 'since January' và vế sau dùng hiện tại hoàn thành 'have dropped'. Quy tắc: since + mốc thời gian đi với hiện tại hoàn thành (tiếp diễn) để nói việc bắt đầu từ quá khứ và kéo dài đến nay. Vì sao sai: uses (hiện tại đơn) và used (quá khứ đơn) không đi với since; will use là tương lai, mâu thuẫn mốc quá khứ." },
      { id: 6, stem: "------- the storm closed the airport, all morning flights were canceled.", opts: ["Although","Unless","Despite","Because"], ans: 3, exp: "Dấu hiệu: vế sau là kết quả (chuyến bay bị hủy) của vế đầu (bão đóng sân bay). Quy tắc: because + mệnh đề chỉ nguyên nhân. Vì sao sai: Although chỉ nhượng bộ nên trái nghĩa; Unless nghĩa là 'nếu không' không hợp sự việc đã xảy ra; Despite đi với danh từ chứ không đi với mệnh đề 'the storm closed...'." },
      { id: 7, stem: "The invoice ------- to the client two days ago, but no payment has been received.", opts: ["was sent","has been sent","is sent","will be sent"], ans: 0, exp: "Dấu hiệu: 'two days ago' là mốc quá khứ xác định; hóa đơn là vật bị gửi nên cần bị động. Quy tắc: quá khứ đơn bị động was sent. Vì sao sai: has been sent không đi với 'ago'; is sent là hiện tại đơn, will be sent là tương lai, đều mâu thuẫn với mốc quá khứ và với vế sau 'no payment has been received'." },
      { id: 8, stem: "By the time the new branch opens in June, the company ------- over fifty employees.", opts: ["hires","hired","will have hired","is hiring"], ans: 2, exp: "Dấu hiệu: 'By the time ... opens in June' chỉ một mốc tương lai, việc tuyển dụng phải hoàn tất trước mốc đó. Quy tắc: tương lai hoàn thành will have + V3 cho việc xong trước một mốc tương lai. Vì sao sai: hires và is hiring là hiện tại, không diễn tả việc hoàn tất trước mốc; hired là quá khứ nên mâu thuẫn với 'opens in June' ở tương lai." }
    ]
  }
};
