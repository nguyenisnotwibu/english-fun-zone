/* Chuyên đề 40: Cấu trúc nâng cao mở rộng (mốc 990). BẢN NHÁP do AI soạn (Gemini), tự biên soạn, chờ thầy duyệt. */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-40'] = {
  id: 'cd-40',
  source: 'ban-nhap-ai',
  title: "Chuyên đề 40: Cấu trúc nâng cao mở rộng",
  tabs: {
    knowledge: [
      { text: "Mục tiêu bài: làm chủ nhóm cấu trúc nâng cao hay làm khó thí sinh 990 ở Part 5 và Part 6, gồm đảo ngữ sau trạng từ phủ định, Not only... but also, No sooner... than, Hardly... when, cấu trúc nhấn mạnh It is... that và cấu trúc song song. Điểm chung của cả nhóm là đề kiểm tra bạn có nhận ra KHUNG câu hay không, chứ không kiểm tra từ vựng. Ví dụ: Never has Ms. Tran missed a client deadline." },
      { text: "Quy tắc/công thức: (1) Trạng từ phủ định đứng đầu câu + trợ động từ + S + V: Never has the board approved such a budget. (2) Not only + trợ động từ + S + V, but S + also + V. (3) No sooner + had + S + V3 + than + S + V2; Hardly/Scarcely + had + S + V3 + when + S + V2. (4) It is/was + phần cần nhấn mạnh + that + phần còn lại: It was the invoice that caused the delay. (5) Song song: các thành phần nối bằng and/or/but phải cùng dạng ngữ pháp." },
      { text: "Dấu hiệu nhận biết: Câu mở đầu bằng Never, Rarely, Seldom, Hardly, Scarcely, Not only, No sooner hoặc Under no circumstances thì ngay sau đó thường là trợ động từ, rồi mới tới chủ ngữ. Thấy No sooner had S + V3 thì vế sau cần than; thấy Hardly/Scarcely had S + V3 thì vế sau cần when. Cụm It is/was ... that cho biết thành phần ở giữa được nhấn mạnh. Danh sách có and/or/but cho thấy phải kiểm tra các mục có cùng dạng không. Ví dụ: Seldom do we see such low prices." },
      { text: "Vì sao sai: Tiếng Việt không đảo ngữ, nên người học hay giữ trật tự câu thường sau trạng từ phủ định. Sai: Never the manager has seen this report. Đúng: Never has the manager seen this report. Các lỗi khác: nhầm cặp liên từ (No sooner đi với than, Hardly/Scarcely đi với when); quên rằng sau did/does phải là động từ nguyên mẫu (Not only did he approve, không phải did he approved); để danh sách song song lệch dạng. Sai: She enjoys reading and to write. Đúng: She enjoys reading and writing." },
      { text: "Bẫy TOEIC: (1) Đáp án sai thường giữ nguyên trật tự câu thường, ví dụ Not only the manager approved thay vì Not only did the manager approve. (2) Sau had trong No sooner/Hardly phải là V3; bẫy là V2 hoặc V-ing. (3) Trong It is... that, bẫy là what hoặc whose đặt vào chỗ that. (4) Ở vế sau của Not only... but also thì không đảo ngữ thêm lần nữa: but she also trained two analysts. (5) Trong danh sách song song, bẫy là trộn V-ing, to V và V nguyên mẫu." },
      { text: "Mẹo: Gặp trạng từ phủ định đầu câu, hãy tự hỏi: trợ động từ nào đang thiếu? Rồi kiểm tra động từ chính theo sau ở dạng nguyên mẫu hay V3 tùy trợ động từ. Với cặp liên từ, nhớ nhanh: No sooner đi với than; Hardly và Scarcely đi với when. Với song song, gạch dưới từ đứng ngay trước and/or rồi 'sao chép' dạng đó sang vế sau. Ví dụ: The team plans to review the budget and update the schedule." },
      { text: "Tổng kết: Trạng từ phủ định đầu câu thì đảo trợ động từ lên trước chủ ngữ. Not only + trợ động từ + S + V, but... also. No sooner had S + V3 than; Hardly had S + V3 when. It is/was X that Y dùng để nhấn mạnh X. Song song nghĩa là cùng loại từ, cùng dạng. Ví dụ tổng hợp: Not only did Mr. Okafor book the venue, but he also confirmed the catering and sent the invitations." }
    ],
    vocab: [
      ["no sooner... than","vừa mới... thì","Cấu trúc"],
      ["hardly... when","vừa mới... thì","Cấu trúc"],
      ["not only... but also","không những... mà còn","Cấu trúc"],
      ["under no circumstances","trong bất kỳ trường hợp nào cũng không","Quy định"],
      ["seldom","hiếm khi","Tần suất"],
      ["approve a budget","phê duyệt ngân sách","Tài chính"],
      ["reduce expenses","cắt giảm chi phí","Tài chính"],
      ["negotiate a contract","đàm phán hợp đồng","Hợp đồng"],
      ["take effect","có hiệu lực","Hợp đồng"],
      ["comply with regulations","tuân thủ quy định","Quy định"],
      ["meet a deadline","kịp thời hạn","Công sở"],
      ["confirm a reservation","xác nhận đặt chỗ","Du lịch công tác"]
    ].map(function (w, i) { return { id: 'cd40-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '990' }; }),
    exercise: [
      { id: 1, stem: "Rarely ------- such detailed feedback from a client on a first draft.", opts: ["the editors receive","do the editors receive","the editors are receiving","the editors will receive"], ans: 1, exp: "Dấu hiệu: Rarely đứng đầu câu. Quy tắc: trạng từ phủ định đầu câu thì đảo trợ động từ lên trước chủ ngữ, cấu trúc Rarely + do/does/did + S + V nguyên mẫu. Vì vậy 'do the editors receive' đúng. Các đáp án còn lại đều giữ trật tự câu thường (chủ ngữ trước động từ) nên sai." },
      { id: 2, stem: "No sooner had the keynote speaker finished her presentation ------- the audience began to ask questions.", opts: ["than","until","because","so"], ans: 0, exp: "Dấu hiệu: No sooner had + S + V3 ở vế đầu. Quy tắc: No sooner... than, nghĩa là vừa mới... thì. Until, because, so không tạo thành cặp với No sooner và làm câu sai nghĩa lẫn ngữ pháp." },
      { id: 3, stem: "Hardly had the new software been installed ------- the system began to display error messages.", opts: ["unless","because","until","when"], ans: 3, exp: "Dấu hiệu: Hardly had + S + V3 (ở đây là bị động had been installed). Quy tắc: Hardly... when, nghĩa là vừa mới... thì. Unless (trừ khi), because (bởi vì) và until (cho đến khi) đều không phù hợp về cấu trúc lẫn nghĩa." },
      { id: 4, stem: "Not only ------- the quarterly report ahead of schedule, but she also trained two new analysts.", opts: ["she completed","completed she","did she complete","she did complete"], ans: 2, exp: "Dấu hiệu: Not only đứng đầu vế thứ nhất. Quy tắc: Not only + trợ động từ + S + V nguyên mẫu, but S + also + V. Vì vậy 'did she complete' đúng. 'she completed' và 'she did complete' không đảo ngữ; 'completed she' đảo sai cách vì không dùng trợ động từ." },
      { id: 5, stem: "It was the revised contract ------- caused the disagreement between the two firms.", opts: ["what","that","whose","whom"], ans: 1, exp: "Dấu hiệu: cấu trúc It was + phần nhấn mạnh + ... caused. Quy tắc: It is/was X that Y, trong đó that thay cho chủ ngữ là the revised contract (vật) của động từ caused. What không dùng trong cấu trúc này; whose chỉ sở hữu; whom chỉ người ở vị trí tân ngữ. Vì vậy chỉ that đúng." },
      { id: 6, stem: "The new manager is responsible for training staff, preparing monthly reports, and ------- customer complaints.", opts: ["handling","to handle","handles","handled"], ans: 0, exp: "Dấu hiệu: danh sách ba mục nối bằng dấu phẩy và and, sau giới từ for. Quy tắc song song: các mục phải cùng dạng, ở đây là V-ing (training, preparing, handling). To handle, handles, handled đều lệch dạng so với hai mục trước nên sai." },
      { id: 7, stem: "Under no circumstances ------- be shared with outsiders.", opts: ["access codes may","may access codes","access codes can","do access codes"], ans: 1, exp: "Dấu hiệu: Under no circumstances đứng đầu câu mang nghĩa phủ định. Quy tắc: đảo trợ động từ lên trước chủ ngữ, thành 'may access codes be shared'. 'access codes may' và 'access codes can' không đảo ngữ; 'do access codes be shared' sai vì do không đi với be shared." },
      { id: 8, stem: "Seldom ------- a candidate who speaks four languages so fluently.", opts: ["we interview","we have interviewed","interviewed we","have we interviewed"], ans: 3, exp: "Dấu hiệu: Seldom (hiếm khi) đứng đầu câu. Quy tắc: Seldom + trợ động từ + S + V; với thì hiện tại hoàn thành là Seldom have we interviewed. Hai đáp án 'we interview' và 'we have interviewed' không đảo ngữ; 'interviewed we' sai vì thiếu trợ động từ đứng trước chủ ngữ." }
    ]
  }
};
