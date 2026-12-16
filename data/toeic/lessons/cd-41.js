/* Chuyên đề 41: Grammar Mastery trong Part 6 (mốc 990). BẢN NHÁP do AI soạn (Gemini), tự biên soạn, chờ thầy duyệt. */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-41'] = {
  id: 'cd-41',
  source: 'ban-nhap-ai',
  title: "Chuyên đề 41: Grammar Mastery trong Part 6",
  tabs: {
    knowledge: [
      { text: "Mục tiêu bài: biết cách đọc từng loại chỗ trống trong Part 6 để chọn nhanh và chắc đáp án. Part 6 gồm 4 đoạn (email, thông báo, bài báo, thư), mỗi đoạn có 4 chỗ trống; chỗ trống có thể là từ loại, thì của động từ, liên từ, trạng từ nối hoặc cả một câu cần chèn. Khác Part 5, nhiều đáp án chỉ lộ ra khi bạn đọc câu trước và câu sau. Ví dụ: Our offices will be closed on Friday; however, the online portal remains open." },
      { text: "Quy tắc/công thức: làm theo 3 bước. Bước 1, nhìn các lựa chọn để biết loại chỗ trống: cùng gốc khác đuôi là từ loại; cùng động từ khác dạng là thì; however, because, although là nối câu; cả câu dài là câu cần chèn. Bước 2, chọn phạm vi đọc: từ loại và thì chỉ cần câu chứa chỗ trống cùng mốc thời gian của đoạn; trạng từ nối và câu chèn cần cả câu trước lẫn câu sau. Bước 3, loại trừ theo ngữ pháp trước, xét nghĩa sau. Ví dụ: The fee will be waived; however, a deposit is required." },
      { text: "Dấu hiệu nhận biết: Sau mạo từ hoặc tính từ sở hữu thường là danh từ; sau be hoặc trước danh từ thường là tính từ; bổ nghĩa cho động từ là trạng từ. Mốc thời gian như last week, next month, since 2020 quyết định thì. Sau chỗ trống là mệnh đề đầy đủ (S + V) thì cần liên từ; là cụm danh từ thì cần giới từ như because of, despite. Trạng từ nối đầu câu (However, Therefore, In addition) chỉ đối lập, kết quả, bổ sung so với câu trước. Câu chèn thường có đại từ, mốc thời gian hoặc từ nhắc lại ý của câu kề bên." },
      { text: "Vì sao sai: Người Việt hay chỉ đọc câu có chỗ trống rồi dịch sát nghĩa, nên chọn từ hợp nghĩa nhưng sai loại từ hoặc sai thì. Lỗi hay gặp nữa là nhầm liên từ với trạng từ nối. Sai: The route was closed, however we arrived on time. Đúng: The route was closed; however, we arrived on time. Lỗi thứ ba là chọn câu chèn vì cùng chủ đề chung, trong khi câu đó không khớp đại từ, mốc thời gian hay quan hệ logic với câu kề bên." },
      { text: "Bẫy TOEIC: (1) Thông báo về sự kiện sắp diễn ra nhưng lựa chọn quá khứ lại nằm trong đáp án; mốc thời gian có thể nằm ở đầu đoạn chứ không ở câu có chỗ trống. (2) Hai trạng từ nối đều đúng ngữ pháp nhưng chỉ một từ đúng quan hệ logic (đối lập hay kết quả). (3) Câu chèn đúng chủ đề nhưng lặp lại ý đã nói, hoặc có đại từ không có danh từ để quy chiếu. (4) Because và because of, although và despite cùng nghĩa nhưng khác loại từ đi sau." },
      { text: "Mẹo: Làm theo thứ tự dễ trước, khó sau: từ loại và thì trước vì chỉ cần đọc cục bộ, rồi liên từ và trạng từ nối, cuối cùng mới tới câu chèn. Trước khi làm, quét nhanh dòng đầu và ngày tháng của email hay thông báo để nắm mốc thời gian. Với câu chèn, thử đặt từng đáp án vào chỗ trống và hỏi: câu này nối được với câu trước không, và câu sau có tiếp nối được câu này không? Ví dụ: sau câu Registration closes on May 5, câu Late applications cannot be accepted là hợp lý." },
      { text: "Tổng kết: Part 6 là Part 5 cộng thêm ngữ cảnh. Từ loại và thì dựa vào cấu trúc quanh chỗ trống và mốc thời gian của đoạn; liên từ nối hai mệnh đề trong một câu, giới từ đi với cụm danh từ; trạng từ nối đứng đầu câu, có dấu phẩy và chỉ quan hệ với câu trước; câu chèn phải khớp đại từ, thời gian và logic với hai câu kề. Ví dụ: Despite the delay, the shipment arrived intact." }
    ],
    vocab: [
      ["effective immediately","có hiệu lực ngay lập tức","Thông báo"],
      ["please be advised that","xin lưu ý rằng","Thông báo"],
      ["we regret to inform you","chúng tôi rất tiếc phải thông báo","Email công việc"],
      ["in response to","để đáp lại","Email công việc"],
      ["at your earliest convenience","vào lúc sớm nhất thuận tiện cho bạn","Email công việc"],
      ["please find attached","xin xem tệp đính kèm","Email công việc"],
      ["as a result","do đó, kết quả là","Từ nối"],
      ["in addition","ngoài ra","Từ nối"],
      ["nevertheless","tuy vậy","Từ nối"],
      ["furthermore","hơn nữa","Từ nối"],
      ["in the meantime","trong thời gian chờ đó","Từ nối"],
      ["subsequently","sau đó","Từ nối"]
    ].map(function (w, i) { return { id: 'cd41-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '990' }; }),
    exercise: [
      { id: 1, stem: "The ------- of the new parking policy will be announced to all employees on Friday.", opts: ["implement","implementation","implemented","implementable"], ans: 1, exp: "Dấu hiệu: sau mạo từ The và trước giới từ of cần một danh từ chỉ hành động. Quy tắc: implementation (sự triển khai) là danh từ phù hợp. 'implement' là danh từ nghĩa là dụng cụ nên sai nghĩa; 'implemented' là động từ/phân từ; 'implementable' là tính từ, không đứng được ở vị trí này." },
      { id: 2, stem: "Please note that the office ------- closed all day next Monday for annual maintenance.", opts: ["was","has been","will be","had been"], ans: 2, exp: "Dấu hiệu: next Monday là mốc thời gian tương lai. Quy tắc: sự việc ở tương lai dùng will be. Was và had been là quá khứ, has been là hiện tại hoàn thành; cả ba đều mâu thuẫn với mốc next Monday." },
      { id: 3, stem: "The training session was postponed ------- the presenter was delayed by a flight cancellation.", opts: ["because","because of","despite","therefore"], ans: 0, exp: "Dấu hiệu: sau chỗ trống là mệnh đề đầy đủ (the presenter was delayed...), và quan hệ là nguyên nhân. Quy tắc: liên từ chỉ nguyên nhân là because. Because of và despite là giới từ, đi với cụm danh từ; therefore là trạng từ nối, không nối được hai mệnh đề chỉ bằng khoảng trắng và còn sai logic." },
      { id: 4, stem: "The refund request was submitted after the deadline; ------- , it could not be processed.", opts: ["however","in addition","for example","as a result"], ans: 3, exp: "Dấu hiệu: vế trước là nguyên nhân (nộp sau hạn), vế sau là hệ quả (không xử lý được). Quy tắc: trạng từ nối chỉ kết quả là as a result. However chỉ đối lập, in addition chỉ bổ sung, for example chỉ ví dụ; cả ba đều không đúng quan hệ logic." },
      { id: 5, stem: "------- the heavy rain, the outdoor conference went ahead as planned.", opts: ["Although","Despite","Because","However"], ans: 1, exp: "Dấu hiệu: sau chỗ trống là cụm danh từ the heavy rain (không có động từ chia), và nghĩa là đối lập. Quy tắc: giới từ chỉ nhượng bộ đi với cụm danh từ là Despite. Although và Because là liên từ cần một mệnh đề đầy đủ; However là trạng từ nối, không đứng đầu câu trước một cụm danh từ như vậy." },
      { id: 6, stem: "Ms. Tran is out of the office until Monday; ------- , please direct urgent requests to Mr. Okafor.", opts: ["in the meantime","in contrast","for instance","on the other hand"], ans: 0, exp: "Dấu hiệu: vế đầu nêu khoảng thời gian vắng mặt (until Monday), vế sau là chỉ dẫn tạm thời. Quy tắc: in the meantime nghĩa là trong thời gian chờ đó, hợp với quan hệ thời gian. In contrast và on the other hand chỉ đối lập, for instance chỉ ví dụ; đều không phù hợp." },
      { id: 7, stem: "The revised itinerary was sent ------- to every member of the tour group.", opts: ["prompt","promptness","promptly","prompted"], ans: 2, exp: "Dấu hiệu: câu đã đủ thành phần (itinerary was sent to every member), chỗ trống cần một từ bổ nghĩa cho động từ sent. Quy tắc: bổ nghĩa cho động từ là trạng từ, tức promptly. Prompt là tính từ/động từ, promptness là danh từ, prompted là quá khứ phân từ; đều không đúng chức năng." },
      { id: 8, stem: "Since the Harbor Inn renovated its lobby in 2021, the number of repeat guests ------- steadily.", opts: ["rises","rose","will rise","has risen"], ans: 3, exp: "Dấu hiệu: Since + mốc quá khứ (in 2021) cho thấy hành động kéo dài từ quá khứ đến hiện tại. Quy tắc: mệnh đề chính dùng hiện tại hoàn thành, tức has risen. Rises (hiện tại đơn) và rose (quá khứ đơn) không diễn tả được khoảng thời gian kéo dài đến nay; will rise là tương lai nên sai." }
    ]
  }
};
