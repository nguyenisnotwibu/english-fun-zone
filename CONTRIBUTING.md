# Đóng góp cho English Fun Zone

Cảm ơn bạn muốn giúp trang tốt hơn! Phần lớn đóng góp là sửa dữ liệu bài học, và việc đó không cần biết lập trình nhiều.

## Báo lỗi

[Mở issue](https://github.com/nguyenisnotwibu/english-fun-zone/issues/new/choose) và chọn mẫu phù hợp:

- **Sai nội dung**: đáp án sai, giải thích sai, lỗi chính tả. Ghi rõ trang, đề hoặc câu số mấy, và đáp án đúng kèm lý do.
- **Lỗi trang**: nút không bấm được, giao diện vỡ. Ghi trình duyệt, điện thoại hay máy tính, và các bước để gặp lỗi.
- **Đề xuất**: bài học hay tính năng muốn có.

## Sửa và gửi pull request

1. Fork repo, tạo nhánh mới từ `main`.
2. Chạy trang trên máy (xem [README](README.md#chạy-trên-máy)).
3. Sửa file. Mỗi pull request chỉ nên làm một việc.
4. Nếu đổi dữ liệu bài học, chạy kiểm tra và sửa đến khi không còn LỖI:
   ```bash
   node tools/check-data.js
   ```
5. Mở trang thật, bấm thử phần mình sửa.
6. Gửi pull request, mô tả ngắn đã sửa gì và vì sao.

## Dữ liệu nằm ở đâu

| Nội dung | File |
|---|---|
| Lớp 4–12 (quiz, bài đọc, bài nghe, bài viết, từ vựng) | `js/chunks/grades.js` |
| Ôn ngữ pháp trên trang chủ | `js/chunks/grammar.js` |
| Từ vựng IELTS | `js/chunks/ielts.js` |
| Ngữ Pháp Master | `grammar.html` (biến `GP_DATA`) |
| Đề HSA, THPT | `data/hsa_*.js`, `data/thpt_*.js` |
| Ôn thi HK1 lớp 11 | `data/hk1-l11*.js` |
| Câu hỏi Word Strike 3D | `data/ws-questions.js` |

Câu trắc nghiệm có dạng `{ q: "câu hỏi", o: ["A", "B", "C", "D"], a: 0 }`, trong đó `a` là vị trí đáp án đúng, đếm từ 0. Xem các câu có sẵn trong cùng file để theo đúng định dạng.

## Quy ước

- Không dùng framework hay bước build; giữ HTML, CSS, JavaScript thuần như hiện tại.
- Chữ trên giao diện viết tiếng Việt có dấu, ngắn gọn, dễ hiểu với học sinh.
- Khi đổi file mà trang lưu đệm, tăng số phiên bản `VER` trong `sw.js` để người dùng nhận bản mới.
- Không đưa khoá bí mật, mật khẩu hay dữ liệu cá nhân vào repo.
- Nội dung chép từ sách hoặc đề có bản quyền: chỉ trích phần cần cho bài tập và ghi nguồn.

Khi gửi đóng góp, bạn đồng ý để phần đóng góp được phát hành theo [giấy phép MIT](LICENSE) của dự án.
