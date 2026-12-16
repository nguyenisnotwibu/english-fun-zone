/* Chuyên đề 10 — Word Form căn bản (Chặng 02, 450+). Chuyển từ slide của chủ dự án (Mr Vu Nguyen). */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-10'] = {
  id: 'cd-10',
  source: 'slide-thay',
  title: 'Chuyên đề 10: Word Form căn bản',
  tabs: {
    knowledge: [
      { text: 'Mục tiêu: (1) nhận diện từ loại nhờ hậu tố và vị trí trong câu; (2) chọn đúng dạng từ trong họ từ cho Part 5; (3) phân biệt danh từ chỉ người và danh từ chỉ việc cùng gốc.' },
      { text: 'Unit 1 — Bốn từ loại chính và họ từ. Chuyển đổi cơ bản: decide (V) → decision (N) → decisive (Adj) → decisively (Adv). Họ từ COMPETE: compete (V), competition (N chỉ việc), competitor (N chỉ người), competitive (Adj), competitively (Adv). Bẫy TOEIC: đề hay cho danh từ chỉ việc (competition, organization) trong khi ngữ cảnh cần danh từ chỉ người (competitor, organizer).' },
      { text: 'Unit 2 — Hậu tố nhận biết từ loại. Danh từ (N): -tion, -ment, -ity, -ness, -ance. Danh từ chỉ người: -er, -or, -ee, -ant. Tính từ (Adj): -ive, -able, -ful, -ous, -al. Trạng từ (Adv): Adj + -ly. Mẹo: đuôi chỉ mang tính gợi ý, vị trí trong câu mới là yếu tố quyết định.' },
      { text: 'Hai ngoại lệ quan trọng của Part 5. Ngoại lệ 1 — danh từ mang đuôi -al / -ive: proposal, arrival, rental, approval, representative, objective. Ngoại lệ 2 — tính từ mang đuôi -ly (cấu tạo N + -ly): timely, costly, friendly (a timely reply, a costly mistake). Ví dụ: "after your arrival" (sau your cần danh từ → arrival); "Mr. Osei gives timely answers" (timely là tính từ, đúng).' },
      { text: 'Unit 3 — Vị trí của từng từ loại. Khung: Det + (Adv) + (Adj) + N + V + (O) + (Adv). Ví dụ: The (Det) highly (Adv) skilled (Adj) engineers (N) work (V) efficiently (Adv). Bẫy 1: "a high skilled team" SAI → "highly skilled" (Adv bổ nghĩa cho Adj). Bẫy 2: trạng từ sau động từ nối (be, seem, become, look, remain) SAI: "The schedule seems clearly" → "seems clear" (động từ nối + Adj).' },
      { text: 'Unit 4 — Quy trình 3 bước chọn dạng từ. Bước 1, hỏi BÊN PHẢI trước: sau chỗ trống là N → chọn Adj; sau là Adj → chọn Adv. Bước 2, hỏi BÊN TRÁI: trước là Det/Prep và sau không còn N → chọn N. Bước 3, LỌC 2 VÒNG khi còn 2 phương án cùng từ loại (xét nghĩa, người hay việc).' },
      { text: 'Cặp tính từ dễ nhầm: economic (thuộc kinh tế: economic growth) vs economical (tiết kiệm: an economical choice); dependent (phụ thuộc) vs dependable (đáng tin cậy). Tổng kết: (1) đuôi chỉ gợi ý, vị trí quyết định; (2) nhớ ngoại lệ N đuôi -al/-ive và Adj đuôi -ly; (3) cảnh giác N chỉ người vs việc và cặp tính từ dễ nhầm.' }
    ],
    vocab: [
      ['successful', 'thành công (highly successful)', 'Họ từ'], ['decision', 'quyết định (make a decision)', 'Họ từ'],
      ['produce', 'sản xuất (produce goods; product, productivity)', 'Họ từ'], ['expand', 'mở rộng (expansion)', 'Họ từ'],
      ['create', 'sáng tạo (creative, creator)', 'Họ từ'], ['compete', 'cạnh tranh (competitor vs competition)', 'Họ từ'],
      ['attract', 'thu hút (attractive)', 'Họ từ'], ['economy', 'nền kinh tế (economic vs economical)', 'Họ từ'],
      ['organize', 'tổ chức (organizer vs organization)', 'Họ từ'], ['depend', 'phụ thuộc (dependable vs dependent on)', 'Họ từ'],
      ['prepare', 'chuẩn bị (preparation)', 'Họ từ'], ['different', 'khác biệt (look different)', 'Họ từ'],
      ['treat', 'đối xử, điều trị (treatment)', 'Họ từ'], ['rent', 'tiền thuê (monthly rent, rental)', 'Họ từ']
    ].map(function (w, i) { return { id: 'cd10-v' + (i + 1), en: w[0], ipa: '', pos: 'word', vi: w[1], topic: w[2], level: '450+' }; }),
    exercise: [
      { id: 1, stem: 'The factory ------- more than 2,000 chairs every month.', opts: ['production', 'productive', 'produces', 'productively'], ans: 2, exp: 'Sau chủ ngữ "The factory" (số ít) còn thiếu động từ chính chia V-s. Bẫy: "production" nghĩa là sản xuất nhưng là danh từ.' },
      { id: 2, stem: 'Mr. Lindqvist is the main ------- of this year\'s trade fair.', opts: ['organize', 'organization', 'organized', 'organizer'], ans: 3, exp: 'Sau "the main" cần danh từ. Mr. Lindqvist là người nên chọn đuôi -er (organizer). Tránh bẫy "organization" (sự việc, cơ quan).' },
      { id: 3, stem: 'Please call Ms. Dlamini at the front desk after your ------- at the hotel.', opts: ['arrival', 'arrive', 'arrived', 'arrives'], ans: 0, exp: 'Sau tính từ sở hữu "your" cần danh từ. "arrival" là danh từ ngoại lệ mang đuôi -al.' },
      { id: 4, stem: 'The new lobby has an ------- design with bright colors.', opts: ['attract', 'attractive', 'attraction', 'attractively'], ans: 1, exp: 'Đứng trước danh từ "design" cần tính từ (đuôi -ive). Bẫy: thấy mạo từ "an" mà vội chọn danh từ "attraction".' },
      { id: 5, stem: 'Ms. Adeyemi checks every invoice ------- before she signs it.', opts: ['careful', 'care', 'cares', 'carefully'], ans: 3, exp: 'Đứng sau V + O "checks every invoice" để bổ nghĩa cho động từ → cần trạng từ (carefully).' },
      { id: 6, stem: 'The Harbor Inn offers ------- priced rooms for business travelers.', opts: ['reasonable', 'reason', 'reasonably', 'reasoned'], ans: 2, exp: 'Đứng trước tính từ phân từ "priced" và danh từ "rooms": công thức Adv + Adj + N → trạng từ reasonably.' },
      { id: 7, stem: 'The Vexa X2 printer uses very little ink, so it is a very ------- choice.', opts: ['economical', 'economist', 'economy', 'economically'], ans: 0, exp: 'Sau "very" và trước danh từ "choice" cần tính từ. Máy in tốn rất ít mực → mang tính tiết kiệm (economical), không phải economic.' },
      { id: 8, stem: 'The marketing team needs a ------- idea for the summer campaign.', opts: ['create', 'creative', 'creation', 'creatively'], ans: 1, exp: 'Nằm giữa mạo từ "a" và danh từ "idea" cần tính từ đuôi -ive: "a creative idea" (ý tưởng sáng tạo).' },
      { id: 9, stem: 'The nurses at Maravel Clinic are ------- trained in emergency care.', opts: ['high', 'height', 'heighten', 'highly'], ans: 3, exp: 'Sau "are" đã có tính từ phân từ "trained" làm bổ ngữ → cần trạng từ highly bổ nghĩa cho "trained" (are + Adv + V-ed).' },
      { id: 10, stem: 'For projects with strict deadlines, Ardent Builders needs a very ------- supplier.', opts: ['dependent', 'dependable', 'dependence', 'depend'], ans: 1, exp: 'Trước danh từ "supplier" cần tính từ. Nhà cung cấp mà dự án gấp cần là nhà cung cấp "đáng tin cậy" → dependable. Tránh bẫy "dependent" (phụ thuộc).' }
    ]
  }
};
