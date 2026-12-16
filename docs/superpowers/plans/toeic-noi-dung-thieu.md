
- Công thức kinh nghiệm (Task 6): `data/toeic/tips.js` đang rỗng; cần slide/tài liệu mẹo theo Part từ Drive của thầy (chưa được phép tải).
- Từ vựng (Task 7): `data/toeic/vocab/*.js` chưa có; cần `15_tu_toeic.csv` và `VOCA.zip` (Drive, thư mục `1u3TctycGX9DWsofYuVQ3G5dZotXnw5tj`), chưa được phép tải. Định dạng nạp: `TOEIC_DATA.vocab[tên] = {title, words:[{id,en,ipa,pos,vi,topic,level}]}`.
- Ngữ pháp (Task 8): tên 44 chuyên đề và cách chia 5 chặng chưa có trong spec/Drive đã đọc; `data/toeic/roadmap.js` để `grammar.chang=[]`. Listening Part 1–4 chỉ có cấu trúc số bài (14/13/12/11) với id `lP-NN`, chưa có tên bài và nội dung `data/toeic/lessons/*.js`. Cần slide chuyên đề (CĐ 09, CĐ 20, site "Mr Vu Nguyen Grammar") từ Drive, chưa được phép tải.
- Cập nhật (Task 8): đã có cây 44 chuyên đề / 5 chặng và bài `cd-09`. Còn thiếu nội dung 43 chuyên đề (kể cả CĐ 20, site "Mr Vu Nguyen Grammar") và 5 checkpoint (chưa có đề), `VOCA.zip`. Tên chuyên đề/chặng lấy từ studychill.net theo cho phép của chủ dự án, cần chủ dự án duyệt lại.

## Nội dung ngữ pháp: nguồn từng bài (cập nhật 17/12/2026, phiên toeic-43-cd)
- **Từ slide của thầy (source `slide-thay`):** CĐ 09 (Giới từ & liên từ), CĐ 10 (Word Form căn bản; Drive `1E9mf4Tpd5lihc3NF9KzBpT0-9VYqquGBRxknBfwyamU`), CĐ 20 (Liên từ, giới từ & quan hệ logic; Drive `1cRJ9Tp8zAIxKgj5pMBNkQ152HbbOpiADMbrZnS3oXnI`). Drive chỉ có slide của 3 chuyên đề này.
- **Bản nháp AI, chờ thầy duyệt (source `ban-nhap-ai`, giao diện hiện nhãn):** CĐ 01–08, 11–17 (Gemini soạn, Claude soát tay từng câu bài tập). CĐ 18, 19, 21–44 (phiên toeic-nhom-2, 17/12/2026): Gemini (gemini-4-carbon-high) soạn CĐ 18, 19, 21–37; hết hạn mức Gemini 5 giờ nên CĐ 38–44 do agy claude-sonnet-5-5-high soạn. Claude soát từng câu bài tập; đã đổi câu CĐ 34 (câu 2) và CĐ 44 (câu 8) vì ý nghĩa gượng. Phần kiến thức/từ vựng chỉ soát cấu trúc và độ dài, chưa đọc kỹ từng khối: thầy cần đọc.
- Còn thiếu: slide thật của thầy cho các chuyên đề nháp (để thay bản nháp), 5 đề checkpoint.
