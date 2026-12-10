<div align="center">

<img src="icon.svg" width="96" alt="English Fun Zone">

# English Fun Zone

**Học và luyện thi tiếng Anh lớp 4–12 bằng game, flashcard và đề thi thật, chạy ngay trên trình duyệt.**

[![Trang web](https://img.shields.io/badge/demo-mở_trang_web-7c3aed?style=for-the-badge)](https://nguyenisnotwibu.github.io/english-fun-zone/)

[![GitHub Pages](https://img.shields.io/github/deployments/nguyenisnotwibu/english-fun-zone/github-pages?label=GitHub%20Pages&logo=github)](https://nguyenisnotwibu.github.io/english-fun-zone/)
[![Giấy phép: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-cài_được-5a0fc8?logo=pwa)](manifest.webmanifest)
![Không cần build](https://img.shields.io/badge/build-không_cần-blue)
[![Commit gần nhất](https://img.shields.io/github/last-commit/nguyenisnotwibu/english-fun-zone)](https://github.com/nguyenisnotwibu/english-fun-zone/commits/main)

Tiếng Việt · [English](README_en.md)

</div>

---

## Giới thiệu

English Fun Zone là trang web học tiếng Anh cho học sinh Việt Nam từ lớp 4 đến lớp 12. Mỗi khối lớp có lý thuyết, bài đọc, bài nghe, bài viết và câu hỏi trắc nghiệm. Trang còn có 33 chuyên đề ngữ pháp, kho từ vựng IELTS, đề HSA (Đánh giá năng lực) và đề luyện thi tốt nghiệp THPT.

Làm bài đúng được cộng điểm XP và mở huy hiệu; điểm được lưu lại để học sinh theo dõi tiến độ và so trên bảng vàng.

<table>
<tr>
<td width="50%"><img src="assets/readme/grammar.png" alt="Ngữ Pháp Master"><br><sub><b>Ngữ Pháp Master</b>: 33 chuyên đề, mỗi chuyên đề học theo 4 bước</sub></td>
<td width="50%"><img src="assets/readme/on-thi.png" alt="Ôn thi HK1 lớp 11"><br><sub><b>Ôn thi HK1 lớp 11</b>: flashcard, game, đề cương, đề ôn</sub></td>
</tr>
<tr>
<td colspan="2"><img src="assets/readme/word-strike.png" alt="Word Strike 3D"><br><sub><b>Word Strike 3D</b>: game bắn chữ 3D, trả lời đúng để hạ quái</sub></td>
</tr>
</table>

## Tính năng

| Mục | Nội dung |
|---|---|
| 📚 **Lớp 4–12** | Lý thuyết, quiz, bài đọc, bài nghe, bài viết, từ vựng; tự sinh đề ngẫu nhiên |
| 🧠 **Ngữ Pháp Master** | 33 chuyên đề: lý thuyết, ví dụ, luyện tập 4 mức, kiểm tra để nhận huy chương |
| 📝 **IELTS Vocab Hub** | Từ vựng và paraphrase theo chủ đề |
| 🎯 **HSA** | 7 đề tiếng Anh Đánh giá năng lực |
| 🏫 **THPT Quốc gia** | 46 đề luyện thi tốt nghiệp, có chế độ thi thử tập trung |
| 📖 **Ôn thi HK1 lớp 11** | 60 từ trọng tâm Unit 3–5, game, đề cương, 3 đề ôn; bôi đen để dịch |
| 🎮 **Games** | Thủ thành (tower defense), sinh tồn đấu boss, đua vàng, đua tốc độ, xếp chữ, lật thẻ, giải cứu bóng bay, cờ vua tiếng Anh |
| 🚀 **Word Strike 3D** | Game 3D (three.js): 6 ải, 3 nhân vật, Voice Blast đọc to để tấn công |
| 🏆 **Động lực học** | Điểm XP, huy hiệu, bảng vàng, theo dõi tiến độ |
| 🔊 **Phát âm** | Đọc từ bằng giọng máy của trình duyệt (Web Speech API) |
| 📱 **PWA** | Cài lên màn hình điện thoại, mở lại được khi mạng yếu |

## Dùng thử

Mở **<https://nguyenisnotwibu.github.io/english-fun-zone/>**, đăng nhập bằng Google hoặc tạo tài khoản riêng là học được.

## Chạy trên máy

Trang là HTML, CSS, JavaScript thuần, không cần cài gói hay build. Cần một web server tĩnh, vì service worker không chạy khi mở file trực tiếp:

```bash
git clone https://github.com/nguyenisnotwibu/english-fun-zone.git
cd english-fun-zone
npx serve .          # hoặc: python -m http.server 8000
```

Rồi mở `http://localhost:3000` (hoặc cổng mà lệnh trên in ra).

Kiểm tra dữ liệu bài học trước khi đăng (cần Node.js):

```bash
node tools/check-data.js     # báo LỖI / CẢNH BÁO, thoát mã 1 nếu có lỗi
```

## Cấu trúc thư mục

```
├── index.html               Trang chủ: lớp 4–12, IELTS, HSA, THPT, games
├── grammar.html             Ngữ Pháp Master (33 chuyên đề)
├── on-thi-hk1-lop11.html    Ôn thi HK1 lớp 11
├── word-strike-3d.html      Game Word Strike 3D
├── admin.html               Bảng điều khiển cho giáo viên
├── css/                     Giao diện
├── js/                      Mã chạy trang
│   ├── chunks/              Dữ liệu và mô-đun tải khi cần (lớp, ngữ pháp, IELTS, games)
│   ├── ws-*.js              Các phần của Word Strike 3D
│   └── vendor/three/        three.js (MIT)
├── data/                    Đề HSA, THPT, HK1 và ngân hàng câu hỏi Word Strike
├── tools/                   Script kiểm tra dữ liệu
├── scripts/                 Script đăng trang (DEPLOY.bat, DEPLOY-AUTO.bat)
├── assets/readme/           Ảnh minh hoạ cho README
├── sw.js                    Service worker (bộ nhớ đệm để dùng khi mạng yếu)
└── manifest.webmanifest     Thông tin PWA
```

## Công nghệ

- HTML, CSS, JavaScript thuần, không framework, dữ liệu tải khi cần
- [three.js](https://threejs.org/) cho Word Strike 3D
- Firebase Authentication (đăng nhập Google) và Firestore (bảng vàng, lưu tiến độ)
- Web Speech API để đọc từ
- GitHub Pages để đăng trang

## Đóng góp

Thấy sai đáp án, lỗi chính tả hay lỗi giao diện? Hãy [mở issue](https://github.com/nguyenisnotwibu/english-fun-zone/issues/new/choose) hoặc gửi pull request. Xem [CONTRIBUTING.md](CONTRIBUTING.md) để biết cách sửa dữ liệu bài học cho đúng định dạng.

## Giấy phép

Mã nguồn phát hành theo [giấy phép MIT](LICENSE). Thư viện bên thứ ba và giấy phép của chúng được liệt kê trong [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Nội dung bài học (câu hỏi, bài đọc, đề thi) được biên soạn cho mục đích học tập; một số phần dựa theo sách giáo khoa và tài liệu ôn thi, bản quyền thuộc về tác giả gốc.
