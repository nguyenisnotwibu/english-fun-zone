# Mảng TOEIC cho English Fun Zone — thiết kế (duyệt 16/12/2026)

## Mục đích
Thầy dạy TOEIC cho học sinh cần một nơi gom: phòng thi, luyện tập, lý thuyết theo lộ trình, từ vựng, chấm chữa Nói/Viết. Lấy **cách làm và cây lộ trình** của TOEIC Pencil (penciltest.ai) và StudyChill (studychill.net). **Không sao chép nội dung** của hai site; nội dung lấy từ Drive của chủ dự án. Giao diện được khác, tính năng không thêm bớt ngoài hai site.

## Mục tiêu / Không làm
- Làm: trang `toeic.html` trong repo `english-567`, dữ liệu `data/toeic/`, thêm một thẻ ở `index.html`; cache offline trong `sw.js`.
- Không làm: tài khoản/đăng nhập, điểm EXP/Elo, giải đấu tuần, Học trực tuyến, Thi thử đăng ký kỳ thi, gói trả phí, nội dung tự bịa. Phần nội dung còn thiếu so với cây 44 chuyên đề thì **liệt kê** cho chủ dự án, không tự viết.
- Tiến độ học sinh lưu `localStorage` trên từng máy.

## Tính năng (nguồn: quan sát hai site)
**Phòng thi** — Nghe–Đọc 200 câu, 7 Part, đồng hồ 120 phút, audio, chấm điểm, lời giải; Nói–Viết 11 câu Nói + 8 câu Viết liền nhau. Thư viện đề theo Vol/Test, tìm kiếm, sắp xếp, lịch sử luyện bài.
**Luyện tập** — Luyện theo Part; Chấm chữa Speaking & Writing (đồng hồ chuẩn thi, bài mẫu để đối chiếu, nút chấm AI); Luyện Nghe & Nói (nghe chép, nói đuổi); Sổ lỗi sai; Công thức kinh nghiệm.
**Từ vựng** — theo chủ đề/trình độ, học 4 bước (học từ, nghe & phát âm, luyện tập, ôn chu kỳ).
**Lộ trình** — Listening & Reading: Lý thuyết · Ngữ pháp · Nghe · Đọc · Ôn tập; Speaking & Writing: Lý thuyết · Từ vựng & mẫu câu · Nói · Viết · Ôn tập.
**Ngữ pháp 44 chuyên đề, 5 chặng** (250+ → 990), mỗi chuyên đề có tab Kiến thức / Từ vựng / Bài tập, checkpoint cuối chặng.
**Listening Part 1–4** — mỗi Part chia chặng, bài học, đề ôn, đề tổng hợp; tab Kiến thức/Từ vựng/Bài tập, Mini test.
**Game** — nghe chép câu, video song ngữ, báo song ngữ, lộ trình ngữ pháp (chỉ làm phần có nội dung từ Drive).

## Chấm chữa Nói/Viết bằng AI
- Key là **FreeLLMAPI chạy trên máy chủ dự án** (`http://localhost:3001`, kiểu OpenAI). Trang web **không bao giờ** chứa key.
- Một **cầu nối** nhỏ chạy trên máy chủ dự án: nhận bài từ trang TOEIC, kiểm mã lớp, giới hạn số lượt/ngày/học sinh và độ dài bài, chỉ cho phép một việc (chấm Nói/Viết), gọi FreeLLMAPI rồi trả kết quả. CORS chỉ cho origin `nguyenisnotwibu.github.io`. Prompt hệ thống cố định; bài học sinh đặt ở vai user.
- Học sinh ở nhà: qua **Cloudflare Tunnel** (chủ dự án tự cài, đăng nhập). Địa chỉ đường hầm nằm trong file cấu hình để đổi không cần sửa code. Địa chỉ cố định cần tài khoản Cloudflare + tên miền.
- Máy tắt/hết hạn mức: nút báo "chưa chấm được", bài được lưu để chấm sau; học sinh vẫn tự đối chiếu bài mẫu.
- Không tự cài tool hay mở đường hầm khi chưa được bảo.

## Chế độ thi thật Speaking và chấm chi tiết (bổ sung 16/12/2026)
- **Giao diện thi thật:** toàn màn hình, không có thanh bên (không trợ lý/chat). Thanh trên: Thoát · tên đề · "Câu n/N · Chuẩn thi". Giữa trang: đề bài cỡ chữ lớn và khung đồng hồ "Thời gian chuẩn bị" rồi "Thời gian trả lời", tự chuyển bước, không quay lại câu trước. Chỉ chừa một vùng trống ẩn (`#toeic-side`) để chủ dự án tự gắn bảng riêng, tránh đụng nhau.
- **Chấm theo 5 tiêu chí TOEIC Speaking:** Phát âm · Ngữ điệu & Trọng âm · Ngữ pháp & Từ vựng · Tính liên kết & Mạch lạc · Nội dung & Độ đầy đủ. Mỗi tiêu chí có %, nhãn mức, "Đạt x/y lượt đánh giá", nhận xét theo từng câu; tiêu chí chưa có câu liên quan hiện "Chưa đánh giá". Kết quả có Điểm mạnh / Cần cải thiện (gắn số câu) và Chi tiết từng câu (bài nói nghe lại, "AI nghe được", điểm câu).
- **Giới hạn thật:** AI chấm từ bản chép lời (FreeLLMAPI có `/v1/audio/transcriptions`, dự phòng `SpeechRecognition` của trình duyệt), nên Phát âm/Ngữ điệu chỉ là **ước lượng** dựa trên chỗ chép lời lệch so với đoạn gốc, không phải nghe âm thanh thật.
- **Luồng thi thật** (quan sát từ bài thi mẫu Speaking–Writing của dethi.hiennhungtoeic.com, do chủ dự án gửi ảnh; trang đề cần đăng nhập nên mình không mở được trực tiếp): Mở đầu (START, 11 câu Nói, 8 câu Viết, 80 phút) → xác nhận thông tin (dự án dùng tên + mã lớp, không thu email/điện thoại) → kiểm tra thiết bị (thu âm thử, nghe lại) → chọn "Mô phỏng bài thi thật" hoặc "Luyện theo từng Part" → hướng dẫn bài Nói với bảng tiêu chí → hướng dẫn từng nhóm câu (Q1–2: 45 giây chuẩn bị + 45 giây đọc) → màn câu hỏi ("Question n of 11", nút Next Skill, Save) → hướng dẫn bài Viết → màn Writing (đồng hồ, ảnh + hai từ khoá, Word Count, thanh số câu 1–8).
- **Tiêu chí theo dạng câu** (quan sát được): Speaking Q1–2 đọc to → Phát âm, Ngữ điệu; Q3–4 mô tả tranh → + Ngữ pháp, Từ vựng, Liên kết; Q5–7 trả lời câu hỏi → + Nội dung phù hợp, Đầy đủ; Q8–11 → tất cả. Writing Q1–5 câu theo tranh → ngữ pháp, độ phù hợp với tranh; Q6–7 trả lời yêu cầu bằng văn bản → chất lượng/đa dạng câu, từ vựng, tổ chức ý; Q8 bài luận ý kiến → ý kiến có lý do/ví dụ, ngữ pháp, từ vựng, tổ chức ý.
- **Chưa rõ:** mô tả tiêu chí "Nội dung & Độ đầy đủ", tên các mức ngoài "Cần cải thiện"(25%) và "Khá"(50%), thời gian từng nhóm câu Writing ngoài nhóm Q1–5 (thấy 08:00).

## Nội dung (từ Drive của chủ dự án)
10 đề ETS 2024 dạng `toeic_ets_01..10.js` (đáp án, lời giải, ảnh, đường dẫn audio), `toeic_test1/2.js`, slide chuyên đề (CĐ 09, CĐ 20...), `15_tu_toeic.csv`, quiz từ vựng Part 7, thư mục LISTENING/READING/TRANSCRIPT/AUDIO/VOCA.zip và "keys RC". Audio nặng (zip 73 MB) → chỉ nạp audio của đề được chọn; xét lưu ngoài repo. Một số thư mục thuộc người khác chia sẻ và đề ETS có bản quyền: chủ dự án chịu trách nhiệm quyền dùng; nếu công khai, cân nhắc cổng mã lớp.

## Hướng làm đã chọn
Trang tĩnh + dữ liệu JS theo mẫu dự án (không build), cầu nối Node cục bộ. Loại bỏ Vercel (không gọi được `localhost`) và Supabase (không có sẵn, thêm phụ thuộc).

## Chia việc
- Claude (doi-builder/Sonnet): khung trang, bộ chấm điểm, sổ lỗi sai, cầu nối + khóa/CORS/giới hạn; duyệt cuối, kiểm thử.
- agy/Gemini: chuyển slide/csv/Drive sang JSON theo cây 44 chuyên đề, soát chéo; Claude soát diff trước khi nhận.
- Thứ tự: (1) khung + 1 đề mẫu, (2) nạp 10 đề ETS, (3) lý thuyết + từ vựng, (4) Nói–Viết + cầu nối, (5) Game, lịch sử, offline.

## Giao cho người xây tự quyết
Tên file dữ liệu, định dạng JSON chi tiết, bố cục giao diện, kiểu lưu `localStorage`.
