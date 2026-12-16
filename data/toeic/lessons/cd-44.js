/* Chuyên đề 44: Grammar Speed & Error Clinic (mốc 990). BẢN NHÁP do AI soạn (Gemini), tự biên soạn, chờ thầy duyệt. */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-44'] = {
  id: 'cd-44',
  source: 'ban-nhap-ai',
  title: "Chuyên đề 44: Grammar Speed & Error Clinic",
  tabs: {
    knowledge: [
      { text: "Mục tiêu bài: nhận ra nhanh loại lỗi ngữ pháp trong Part 5 và Part 6 chỉ bằng cách nhìn bốn đáp án, rồi loại đáp án sai trong khoảng 30 giây. Bài gom sáu nhóm lỗi hay gặp nhất: hòa hợp chủ vị, thì, từ loại, giới từ, đại từ và cấu trúc song song. Ví dụ: The manager ------- the report yesterday. Nhìn các đáp án reviews/reviewed/reviewing/review, bạn biết ngay đây là câu hỏi về thì và dạng động từ, không cần dịch cả câu." },
      { text: "Quy tắc 30 giây gồm ba bước. Bước 1: liếc bốn đáp án để đoán loại lỗi (cùng gốc từ khác đuôi là từ loại; cùng một động từ khác dạng là thì hoặc hòa hợp; toàn giới từ là câu hỏi giới từ). Bước 2: tìm động từ chính và chủ ngữ thật của câu, bỏ qua cụm xen giữa. Bước 3: loại đáp án vi phạm quy tắc, chọn đáp án còn lại. Ví dụ: The list of new clients ------- on the desk. Chủ ngữ thật là list (số ít), nên chọn is, không chọn are." },
      { text: "Dấu hiệu nhận biết lỗi. Hòa hợp: danh từ ngay trước chỗ trống thường là bẫy; chủ ngữ thật đứng trước of, in, on, for. Thì: yesterday, last week, ago đi với quá khứ đơn; since + mốc thời gian và for + khoảng thời gian đi với hiện tại hoàn thành; tomorrow, next month đi với will + động từ nguyên mẫu. Từ loại: sau mạo từ hoặc tính từ sở hữu cần danh từ, sau to be cần tính từ, bổ nghĩa cho động từ cần trạng từ. Giới từ: xem từ đứng trước, như depend on, responsible for." },
      { text: "Vì sao người Việt hay sai. Tiếng Việt không chia động từ nên ta quên thêm -s cho chủ ngữ số ít và quên đổi thì theo mốc thời gian: sai The director approve the budget every year, đúng The director approves the budget every year. Tiếng Việt cũng dùng một từ cho nhiều từ loại (an toàn, thành công) nên ta chọn nhầm safe/safety hoặc success/successful. Ngoài ra ta dịch giới từ từng chữ: sai discuss about the plan, đúng discuss the plan." },
      { text: "Bẫy TOEIC: cụm xen giữa chủ ngữ và động từ, và đáp án trông đúng nhưng sai ở một chi tiết nhỏ. Ví dụ: The stack of invoices on Mr. Okafor's desk ------- to be filed. Danh từ gần chỗ trống là desk, nhưng chủ ngữ thật là stack, nên chọn needs, không chọn need. Bẫy khác: các phần liệt kê sau and/or phải cùng dạng, như reviewing the contract, signing it, and filing it; đại từ phải khớp người hoặc vật và số lượng, như employees ... their timesheets." },
      { text: "Mẹo: gạch chủ ngữ thật và động từ chính trước khi nhìn đáp án, rồi dò lỗi theo thứ tự cố định: từ loại, hòa hợp, thì, đại từ, giới từ, song song. Nếu bốn đáp án cùng gốc từ, đừng dịch câu; chỉ hỏi chỗ trống cần danh từ, tính từ, trạng từ hay động từ. Ví dụ: The firm sent a ------- reply to the complaint. Sau mạo từ a và trước danh từ reply cần tính từ, nên chọn prompt và loại promptly. Chỉ đọc nghĩa khi còn hai đáp án cùng đúng loại từ." },
      { text: "Tổng kết: nhìn đáp án để đoán loại lỗi, tìm chủ ngữ thật, loại đáp án vi phạm quy tắc, rồi mới đọc nghĩa nếu còn hai lựa chọn. Nhớ sáu nhóm lỗi: hòa hợp chủ vị (chủ ngữ thật, không phải danh từ gần nhất), thì (mốc thời gian), từ loại (vị trí trong câu), giới từ (đi với từ nào), đại từ (khớp người và số), song song (cùng dạng sau and/or). Luyện đồng hồ: mỗi câu Part 5 tối đa 20 đến 30 giây." }
    ],
    vocab: [
      ["subject-verb agreement","sự hòa hợp chủ ngữ và động từ","Ngữ pháp"],
      ["parallel structure","cấu trúc song song","Ngữ pháp"],
      ["grammatical error","lỗi ngữ pháp","Ngữ pháp"],
      ["proofread a document","soát lỗi một tài liệu","Công sở"],
      ["revise a draft","chỉnh sửa bản nháp","Công sở"],
      ["submit a report","nộp báo cáo","Công sở"],
      ["meet a deadline","kịp thời hạn","Công sở"],
      ["be responsible for","chịu trách nhiệm về","Giới từ đi kèm"],
      ["depend on","phụ thuộc vào","Giới từ đi kèm"],
      ["comply with","tuân thủ","Hợp đồng"],
      ["in accordance with","theo đúng, phù hợp với","Hợp đồng"],
      ["verify an invoice","xác minh hóa đơn","Tài chính"]
    ].map(function (w, i) { return { id: 'cd44-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '990' }; }),
    exercise: [
      { id: 1, stem: "The list of required documents for new employees ------- posted on the HR website.", opts: ["are","is","were","have been"], ans: 1, exp: "Dấu hiệu: danh từ số nhiều employees và documents đứng gần chỗ trống là bẫy. Quy tắc: chủ ngữ thật là list (số ít), nên động từ phải số ít: is posted. Are, were và have been đều đi với chủ ngữ số nhiều nên sai." },
      { id: 2, stem: "Harbor Inn ------- its lobby renovation two months ago.", opts: ["completes","will complete","has completed","completed"], ans: 3, exp: "Dấu hiệu: cụm two months ago chỉ mốc quá khứ đã kết thúc. Quy tắc: ago đi với quá khứ đơn, nên chọn completed. Completes là hiện tại, will complete là tương lai, còn has completed (hiện tại hoàn thành) không đi với ago nên đều sai." },
      { id: 3, stem: "Ms. Tran gave a ------- explanation of the new expense policy during the meeting.", opts: ["clear","clearly","clarity","clarify"], ans: 0, exp: "Dấu hiệu: sau mạo từ a và trước danh từ explanation. Quy tắc: vị trí này cần tính từ, nên chọn clear. Clearly là trạng từ, clarity là danh từ, clarify là động từ; cả ba không đứng được trước danh từ để bổ nghĩa." },
      { id: 4, stem: "Mr. Okafor is responsible ------- coordinating all travel arrangements for the sales team.", opts: ["to","of","for","at"], ans: 2, exp: "Dấu hiệu: tính từ responsible đứng trước chỗ trống. Quy tắc: be responsible for + danh từ hoặc V-ing (chịu trách nhiệm về việc gì). To, of, at không đi với responsible trong nghĩa này nên sai." },
      { id: 5, stem: "The new assistant will be asked to answer phone calls, schedule appointments, and ------- the filing system.", opts: ["maintenance","maintain","maintaining","maintained"], ans: 1, exp: "Dấu hiệu: liệt kê ba việc nối bằng and. Quy tắc song song: các thành phần cùng dạng, ở đây là động từ nguyên mẫu sau to (answer, schedule, maintain). Maintenance là danh từ, maintaining là V-ing và maintained là quá khứ phân từ, đều không song song." },
      { id: 6, stem: "All employees must submit ------- timesheets to the payroll office by Friday.", opts: ["their","they","them","theirs"], ans: 0, exp: "Dấu hiệu: chỗ trống đứng trước danh từ timesheets và thay cho employees. Quy tắc: trước danh từ cần tính từ sở hữu, nên chọn their. They là đại từ chủ ngữ, them là đại từ tân ngữ, theirs là đại từ sở hữu đứng một mình, nên đều sai vị trí." },
      { id: 7, stem: "Mr. Okafor ------- at Harbor Inn since 2019.", opts: ["works","worked","will work","has worked"], ans: 3, exp: "Dấu hiệu: since 2019 chỉ một việc bắt đầu trong quá khứ và còn tiếp diễn. Quy tắc: since + mốc thời gian đi với hiện tại hoàn thành, nên chọn has worked. Works (hiện tại đơn), worked (quá khứ đơn) và will work (tương lai) đều không đi với since theo nghĩa này." },
      { id: 8, stem: "The audit results were ------- surprising to the whole finance team.", opts: ["extreme","extremely","extremity","extremes"], ans: 1, exp: "Dấu hiệu: chỗ trống đứng trước tính từ surprising. Quy tắc: từ bổ nghĩa cho tính từ phải là trạng từ (đuôi -ly) nên chọn extremely. extreme là tính từ, extremity và extremes là danh từ, không đứng trước tính từ." }
    ]
  }
};
