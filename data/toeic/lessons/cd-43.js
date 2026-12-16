/* Chuyên đề 43: Phân biệt các lựa chọn gần nhau (mốc 990). BẢN NHÁP do AI soạn (Gemini), tự biên soạn, chờ thầy duyệt. */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-43'] = {
  id: 'cd-43',
  source: 'ban-nhap-ai',
  title: "Chuyên đề 43: Phân biệt các lựa chọn gần nhau",
  tabs: {
    knowledge: [
      { text: "Mục tiêu bài: phân biệt những cặp từ dễ nhầm bằng quy tắc rõ ràng thay vì đoán theo nghĩa. Bạn sẽ học nhóm giới từ và liên từ (since/for, during/while, despite/although) và nhóm từ gần âm khác từ loại hoặc khác nghĩa (affect/effect, lose/loss, principal/principle, ensure/insure). Ví dụ: 'Despite the delay, the team finished on time.' đúng vì despite đi với danh từ. Chỉ cần nhìn cấu trúc quanh chỗ trống là chọn được đáp án." },
      { text: "Quy tắc và dấu hiệu nhận biết nhóm thời gian và nhượng bộ. For + khoảng thời gian (for three years); since + mốc (since 2019, since Monday), đi với hiện tại hoàn thành. During + danh từ (during the meeting); while + mệnh đề (while she was traveling). Despite + danh từ hoặc V-ing (despite the delay); although + mệnh đề đầy đủ (although the flight was delayed). Hãy nhìn thứ đứng sau chỗ trống: danh từ, mệnh đề, con số hay mốc thời gian." },
      { text: "Quy tắc về từ loại và nghĩa: affect là động từ (The storm affected sales), effect là danh từ (the effect of the storm). Lose là động từ (lose a client), loss là danh từ (a loss of revenue). Principle là danh từ nghĩa nguyên tắc; principal là tính từ nghĩa chính (the principal reason). Ensure nghĩa bảo đảm (ensure accuracy), insure nghĩa mua bảo hiểm (insure the shipment). Dấu hiệu: chỗ trống cần động từ hay danh từ, và câu có nói đến bảo hiểm hay không." },
      { text: "Vì sao sai: tiếng Việt không đổi từ loại nên người học chỉ nhìn nghĩa và bỏ qua vị trí. 'Ảnh hưởng' dịch được cho cả affect lẫn effect, 'mất' cho cả lose lẫn loss, 'mặc dù' cho cả although lẫn despite. Hãy hỏi trước: chỗ trống cần động từ hay danh từ? Ví dụ: 'The delay will ------- our schedule' cần động từ affect; 'The delay had a negative ------- on sales' cần danh từ effect vì đứng sau mạo từ a và tính từ negative." },
      { text: "Bẫy TOEIC: đề thường đặt hai đáp án gần nghĩa nhưng khác cấu trúc phía sau để thử ngữ pháp. Ví dụ: 'Although the road was closed' đúng, còn 'Despite the road was closed' sai vì sau despite phải là danh từ như 'the road closure'. Tương tự 'during the trip' đúng nhưng 'during we traveled' sai, cần while. Bẫy thứ hai: 'for three years' đúng, 'since three years' sai vì since cần mốc, không cần khoảng thời gian." },
      { text: "Mẹo: nhìn từ ngay SAU chỗ trống trước tiên. Có chủ ngữ + động từ thì chọn liên từ (although, while); chỉ có danh từ thì chọn giới từ (despite, during). Có số lượng + đơn vị thời gian thì chọn for; có năm hoặc ngày thì chọn since. Với cặp gần âm, xác định từ loại: cần động từ thì chọn affect, lose; cần danh từ thì chọn effect, loss. Ví dụ: 'a loss of data' có mạo từ a đứng trước nên cần danh từ." },
      { text: "Tổng kết: since + mốc, for + khoảng thời gian; during + danh từ, while + mệnh đề; despite + danh từ, although + mệnh đề; affect và lose là động từ, effect và loss là danh từ; principle là nguyên tắc, principal là chính; ensure là bảo đảm, insure là mua bảo hiểm. Ví dụ: 'Mr. Okafor has managed the branch since 2019, so he has worked there for several years.' Luôn xét từ loại và thành phần đứng sau chỗ trống." }
    ],
    vocab: [
      ["lose a client","mất khách hàng","Công sở"],
      ["a loss of revenue","sự sụt giảm doanh thu","Tài chính"],
      ["affect the budget","ảnh hưởng đến ngân sách","Tài chính"],
      ["a positive effect on","tác động tích cực lên","Công sở"],
      ["ensure accuracy","bảo đảm tính chính xác","Công sở"],
      ["insure a shipment","mua bảo hiểm cho lô hàng","Bảo hiểm"],
      ["the principal reason","lý do chính","Báo cáo"],
      ["a guiding principle","nguyên tắc chỉ đạo","Chính sách"],
      ["since the merger","kể từ vụ sáp nhập","Thời gian"],
      ["for several years","trong vài năm","Thời gian"],
      ["during the negotiation","trong suốt cuộc đàm phán","Hợp đồng"],
      ["despite the delay","bất chấp sự chậm trễ","Vận chuyển"]
    ].map(function (w, i) { return { id: 'cd43-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '990' }; }),
    exercise: [
      { id: 1, stem: "Harbor Inn has offered free breakfast to its guests ------- more than ten years.", opts: ["since","during","for","while"], ans: 2, exp: "Dấu hiệu: 'more than ten years' là một khoảng thời gian và động từ ở hiện tại hoàn thành. Quy tắc: for + khoảng thời gian. Vì sao sai: since cần một mốc (since 2015) chứ không đi với khoảng thời gian; during cần danh từ chỉ sự kiện (during the stay); while cần một mệnh đề." },
      { id: 2, stem: "------- the heavy traffic, Mr. Okafor arrived at the client meeting on time.", opts: ["Despite","Although","While","Because"], ans: 0, exp: "Dấu hiệu: sau chỗ trống là cụm danh từ 'the heavy traffic' (không có động từ chia) và hai vế đối lập. Quy tắc: despite + danh từ chỉ sự nhượng bộ. Vì sao sai: Although, While và Because đều là liên từ cần một mệnh đề có chủ ngữ và động từ; ngoài ra Because còn sai nghĩa vì kẹt xe không phải lý do để đến đúng giờ." },
      { id: 3, stem: "------- the conference room was reserved a week in advance, another team was using it this morning.", opts: ["Despite","During","In spite","Although"], ans: 3, exp: "Dấu hiệu: sau chỗ trống là một mệnh đề đầy đủ (the conference room was reserved) và hai vế đối lập. Quy tắc: although + mệnh đề. Vì sao sai: Despite và During đi với danh từ, không đi với mệnh đề; In spite phải có of (in spite of) mới là giới từ hoàn chỉnh." },
      { id: 4, stem: "Please turn off your mobile phones ------- the presentation.", opts: ["while","during","although","despite"], ans: 1, exp: "Dấu hiệu: sau chỗ trống là danh từ 'the presentation' chỉ sự kiện diễn ra trong một khoảng thời gian. Quy tắc: during + danh từ. Vì sao sai: while và although là liên từ cần mệnh đề; despite có nghĩa 'bất chấp', không hợp nghĩa của lời yêu cầu." },
      { id: 5, stem: "Ms. Tran reviewed the budget report ------- she was waiting for her flight at the airport.", opts: ["during","despite","while","within"], ans: 2, exp: "Dấu hiệu: sau chỗ trống là mệnh đề 'she was waiting for her flight' và hai hành động xảy ra cùng lúc. Quy tắc: while + mệnh đề. Vì sao sai: during, despite và within là giới từ, chỉ đi với danh từ chứ không đi với mệnh đề có chủ ngữ và động từ." },
      { id: 6, stem: "Changes in exchange rates may ------- the price of imported materials.", opts: ["affect","effect","affection","effective"], ans: 0, exp: "Dấu hiệu: sau 'may' cần động từ nguyên mẫu, và 'the price' là tân ngữ. Quy tắc: affect là động từ nghĩa ảnh hưởng đến. Vì sao sai: effect là danh từ (the effect of...); affection là danh từ nghĩa tình cảm; effective là tính từ nghĩa hiệu quả, đều không đứng sau 'may' làm động từ." },
      { id: 7, stem: "The company reported a significant ------- in the second quarter because of weak sales.", opts: ["lose","loss","lost","losing"], ans: 1, exp: "Dấu hiệu: sau mạo từ a và tính từ significant cần một danh từ đếm được số ít. Quy tắc: loss là danh từ nghĩa sự thua lỗ, sụt giảm. Vì sao sai: lose là động từ nguyên mẫu; lost là dạng quá khứ hoặc tính từ 'bị mất'; losing là V-ing, đều không làm danh từ sau 'a significant' trong nghĩa này." },
      { id: 8, stem: "Harbor Inn pays a monthly premium to ------- its building against fire.", opts: ["ensure","assure","reassure","insure"], ans: 3, exp: "Dấu hiệu: 'monthly premium' (phí bảo hiểm) và 'against fire'. Quy tắc: insure nghĩa là mua bảo hiểm cho tài sản. Vì sao sai: ensure nghĩa bảo đảm một kết quả (ensure safety) và không dùng với tân ngữ là tài sản được bảo hiểm; assure và reassure có tân ngữ là người (assure customers) nên không hợp 'its building'." }
    ]
  }
};
