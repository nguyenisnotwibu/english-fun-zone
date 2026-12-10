# Chính sách bảo mật

## Báo lỗ hổng

Nếu bạn tìm thấy lỗ hổng bảo mật (ví dụ đọc được dữ liệu của người khác, vào được trang quản trị khi không có quyền, sửa được bảng vàng của người khác), **đừng mở issue công khai**.

Hãy báo riêng qua [GitHub Security Advisories](https://github.com/nguyenisnotwibu/english-fun-zone/security/advisories/new). Ghi rõ:

- Lỗ hổng là gì, nằm ở trang hoặc file nào
- Các bước tái hiện
- Ảnh hưởng có thể xảy ra

Chúng tôi sẽ phản hồi trong khoảng 7 ngày và báo lại khi đã sửa.

## Phạm vi

- Mã trong repo này và trang <https://nguyenisnotwibu.github.io/english-fun-zone/>
- Cách trang dùng Firebase Authentication và Firestore

Khoá cấu hình Firebase phía trình duyệt (`apiKey`, `projectId`) là thông tin công khai theo thiết kế của Firebase. Dữ liệu được bảo vệ bằng Firestore Security Rules, không phải bằng việc giấu khoá này. Báo cáo chỉ nêu việc khoá xuất hiện trong mã sẽ không được tính là lỗ hổng, trừ khi kèm cách vượt qua Security Rules.

## Phiên bản được hỗ trợ

Chỉ bản đang chạy trên nhánh `main` (cũng là bản trên GitHub Pages) được sửa lỗi bảo mật.
