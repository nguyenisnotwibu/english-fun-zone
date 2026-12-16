/* Chuyên đề 7 — Tính từ & trạng từ căn bản (bản nháp AI, chờ thầy duyệt). */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-07'] = {
  id: 'cd-07',
  title: 'Chuyên đề 7: Tính từ & trạng từ căn bản',
  source: 'ban-nhap-ai',
  tabs: {
    knowledge: [
      { text: "Dấu hiệu: Bốn lựa chọn có cùng gốc từ nhưng khác hậu tố từ loại, đặc biệt có cặp tính từ và trạng từ đuôi -ly (ví dụ: prompt/promptly, careful/carefully, accurate/accurately). Gặp dạng câu này, hãy xác định từ được bổ nghĩa là danh từ hay động từ/tính từ. Ví dụ: The technician resolved the network outage quickly." },
      { text: "Quy tắc: Tính từ đứng trước danh từ để bổ nghĩa cho danh từ (Mạo từ/Từ hạn định + Adj + Noun), hoặc đứng sau các động từ nối (be, become, remain, seem, appear, stay, look, feel, sound) để mô tả tính chất của chủ ngữ. Ví dụ: The hotel conference room remained quiet all morning." },
      { text: "Quy tắc: Ngoài ra, tính từ còn đứng sau tân ngữ trong cấu trúc động từ gây khiến hoặc duy trì trạng thái như keep/make/find/leave + Tân ngữ + Tính từ (mô tả trạng thái của tân ngữ chứ không phải cách thức hành động). Ví dụ: Please keep all client billing records confidential." },
      { text: "Quy tắc: Trạng từ bổ nghĩa cho động từ thường (đứng giữa trợ động từ và động từ chính, đứng trước động từ thường, hoặc đứng cuối mệnh đề sau tân ngữ), bổ nghĩa cho tính từ (Adv + Adj) hoặc bổ nghĩa cho quá khứ phân từ trong câu bị động (be + Adv + V-ed). Ví dụ: All fragile items were carefully packed before shipment." },
      { text: "Vì sao sai: Thí sinh hay máy móc thấy động từ phía trước là chọn trạng từ mà không nhận ra đó là động từ nối (remain, seem, become), hoặc chọn tính từ chen vào giữa cụm Mạo từ + ------- + Tính từ + Danh từ thay vì chọn trạng từ bổ nghĩa cho tính từ. Ví dụ: Phải viết an extremely useful manual, không viết an extreme useful manual." },
      { text: "Bẫy TOEIC: Không phải từ nào tận cùng bằng -ly cũng là trạng từ — các từ như costly, timely, friendly, likely, monthly, quarterly là TÍNH TỪ. Đồng thời cần tránh nhầm các cặp trạng từ khác nghĩa hoàn toàn như hard (chăm chỉ) với hardly (hầu như không), late (trễ) với lately (gần đây). Ví dụ: Replacing the old generator would be very costly." },
      { text: "Mẹo nhớ: Quy tắc nhìn nhanh 4 vị trí vàng: (1) Trước danh từ -> Tính từ; (2) Trước tính từ hoặc xen giữa be và V3/V-ed -> Trạng từ; (3) Sau be/remain/become (không có danh từ hay V-ed theo sau) -> Tính từ; (4) Cuối câu khi đã đủ Chủ ngữ + Ngoại động từ thường + Tân ngữ -> Trạng từ. Ví dụ: Sales grew steadily across all regions." }
    ],
    vocab: [
      ["promptly respond to", "phản hồi nhanh chóng đối với", "Customer Service"],
      ["highly competitive", "có tính cạnh tranh rất cao", "Marketing"],
      ["remain confidential", "vẫn được giữ bảo mật", "Corporate"],
      ["thoroughly inspect", "kiểm tra kỹ lưỡng", "Quality Control"],
      ["timely delivery", "việc giao hàng đúng hạn", "Logistics"],
      ["mutually beneficial", "cùng có lợi cho đôi bên", "Contracts"],
      ["strictly prohibited", "bị nghiêm cấm hoàn toàn", "Safety"],
      ["consistent performance", "hiệu suất làm việc ổn định", "HR"],
      ["significantly increase", "tăng lên đáng kể", "Finance"],
      ["readily available", "luôn có sẵn để dùng ngay", "Operations"],
      ["costly repair", "việc sửa chữa tốn kém", "Maintenance"],
      ["closely monitor", "theo dõi sát sao", "Management"]
    ].map(function (w, i) { return { id: 'cd07-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '250+' }; }),
    exercise: [
      {
        id: 1,
        stem: "Once the site survey is finished, the contractor will give us a more ------- estimate of the renovation costs.",
        opts: ["accurately", "accuracy", "accurate", "accuracies"],
        ans: 2,
        exp: "Dấu hiệu: Cụm a more ------- estimate có mạo từ a, từ so sánh hơn more phía trước và danh từ đếm được số ít estimate phía sau. Quy tắc: Giữa a more và danh từ cần tính từ dài accurate để tạo so sánh hơn bổ nghĩa cho estimate. Bẫy: trạng từ accurately không bổ nghĩa cho danh từ; danh từ accuracy/accuracies không đi sau a more trước một danh từ khác."
      },
      {
        id: 2,
        stem: "Customer service agents are trained to handle billing complaints ------- even during peak holiday hours.",
        opts: ["courteously", "courteous", "courtesy", "courteousness"],
        ans: 0,
        exp: "Dấu hiệu: Cụm động từ handle billing complaints đã đủ ngoại động từ thường (handle) và tân ngữ (billing complaints). Quy tắc: Vị trí đứng sau tân ngữ để chỉ cách thức thực hiện hành động cần trạng từ courteously (một cách lịch sự). Bẫy: handle không phải động từ nối hay nhóm keep/make + O + Adj nên không dùng tính từ courteous; hai danh từ còn lại sai cấu trúc."
      },
      {
        id: 3,
        stem: "Despite rising raw material prices, our wholesale subscription rates will remain ------- through the end of the year.",
        opts: ["stabilize", "stability", "stably", "stable"],
        ans: 3,
        exp: "Dấu hiệu: Phía trước chỗ trống là động từ nối remain, phía sau là cụm giới từ chỉ thời gian through the end of the year. Quy tắc: Sau động từ nối remain cần tính từ stable làm bổ ngữ mô tả chủ ngữ subscription rates. Bẫy: Thấy động từ remain mà chọn trạng từ stably là bẫy kinh điển của Part 5; stabilize là động từ và stability là danh từ trừu tượng."
      },
      {
        id: 4,
        stem: "Smoking and open flames are ------- prohibited inside all chemical storage facilities.",
        opts: ["strict", "strictly", "strictness", "strictest"],
        ans: 1,
        exp: "Dấu hiệu: Chỗ trống nằm xen giữa động từ to be (are) và quá khứ phân từ bị động (prohibited). Quy tắc: Trong cấu trúc bị động be + ------- + V3/V-ed, cần dùng trạng từ strictly để bổ nghĩa mức độ cho phân từ prohibited. Bẫy: tính từ gốc strict, so sánh nhất strictest và danh từ strictness không bổ nghĩa được cho động từ phân từ."
      },
      {
        id: 5,
        stem: "The newly launched mobile app proved to be an ------- useful tool for field technicians.",
        opts: ["extremely", "extreme", "extremes", "extremity"],
        ans: 0,
        exp: "Dấu hiệu: Chỗ trống đứng sau mạo từ an và đứng ngay trước cụm Tính từ + Danh từ (useful tool). Quy tắc: Theo trật tự cụm danh từ Mạo từ + Trạng từ + Tính từ + Danh từ, cần trạng từ chỉ mức độ extremely để bổ nghĩa cho tính từ useful. Bẫy: thấy mạo từ an phía trước rồi chọn ngay tính từ extreme mà quên đọc tiếp từ useful phía sau."
      },
      {
        id: 6,
        stem: "Replacing the entire ventilation system now would be far more ------- than repairing the damaged ducts.",
        opts: ["cost", "costs", "costly", "costing"],
        ans: 2,
        exp: "Dấu hiệu: Sau động từ nối would be và cụm so sánh hơn far more ------- than. Quy tắc: Sau be + far more cần một tính từ; costly (tốn kém) tuy có đuôi -ly nhưng là tính từ chuẩn. Bẫy: Thí sinh sợ đuôi -ly là trạng từ nên né costly; các từ cost, costs (danh từ/động từ) và costing không thể làm tính từ trong cấu trúc would be far more."
      },
      {
        id: 7,
        stem: "Over the past two years, Greenway Foods has ------- expanded its distribution network across northern Europe.",
        opts: ["steady", "steadily", "steadiness", "steadier"],
        ans: 1,
        exp: "Dấu hiệu: Chỗ trống đứng xen giữa trợ động từ has và phân từ chính expanded của thì hiện tại hoàn thành. Quy tắc: Giữa trợ động từ have/has và động từ chính cần trạng từ steadily để bổ nghĩa cho hành động mở rộng. Bẫy: tính từ steady, tính từ so sánh hơn steadier và danh từ steadiness không thể đứng giữa has và V-ed."
      },
      {
        id: 8,
        stem: "All employees signing the non-disclosure agreement must keep client financial records ------- at all times.",
        opts: ["confide", "confidentiality", "confidentially", "confidential"],
        ans: 3,
        exp: "Dấu hiệu: Động từ keep đi kèm tân ngữ client financial records rồi đến chỗ trống. Quy tắc: Cấu trúc keep + Tân ngữ + Tính từ dùng để diễn tả việc giữ cho tân ngữ ở trạng thái nào (giữ hồ sơ tài chính ở trạng thái bảo mật -> confidential). Bẫy: Thấy câu đã có động từ và tân ngữ nên nhiều người chọn nhầm trạng từ confidentially."
      }
    ]
  }
};
