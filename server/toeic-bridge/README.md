# Cầu nối chấm AI cho trang TOEIC

Trang web tĩnh (GitHub Pages) không được giữ khoá API. Cầu nối này chạy trên máy của chủ dự án: nhận bài của học sinh, gọi FreeLLMAPI (khoá nằm ở đây), trả nhận xét về trang.

Chỉ dùng Node 22, không cần cài thư viện.

## Chạy

1. Sao chép `bridge.config.example.json` thành `bridge.config.json` (file này đã nằm trong `.gitignore`, không đưa lên GitHub) rồi điền:
   - `classCodes`: các mã lớp học sinh được dùng (đổi định kỳ).
   - `dailyLimit`: số lượt chấm mỗi học sinh mỗi ngày (cả `/grade` và `/transcribe`).
   - `upstream.url`: địa chỉ chat của FreeLLMAPI; `upstream.model`: model đang bật; `upstream.key`: khoá nếu FreeLLMAPI yêu cầu.
   - `upstream.transcribeModel` (tuỳ chọn): model chép lời. Địa chỉ chép lời mặc định suy ra từ `url` (`.../v1/audio/transcriptions`). Chưa có model chép lời bật thì `/transcribe` trả 503 và trang tự dùng nhận dạng giọng nói của trình duyệt.
   - `allowedOrigin`: chỉ trang này được gọi (trình duyệt gửi Origin lạ sẽ nhận 403).
2. Bật FreeLLMAPI, rồi chạy `node server/toeic-bridge/server.js`.
3. Kiểm: `curl http://127.0.0.1:8787/health` trả `{"ok":true}`.

Mặc định cầu nối chỉ lắng nghe `127.0.0.1`.

## Giao diện

| Đường | Nội dung | Mã lỗi |
|---|---|---|
| `GET /health` | kiểm sống | |
| `POST /grade` | JSON `{classCode, studentId, kind:'speaking'\|'writing', prompt, answer, qNo?, reference?, transcript?}` -> `{feedback}` (chuỗi JSON `{scores, strengths, improve, comment}`) | 400 bài rỗng / quá 4000 ký tự / sai `kind`; 401 sai mã lớp; 403 sai Origin; 429 hết lượt trong ngày; 502 AI trả sai dạng; 503 FreeLLMAPI tắt hoặc quá thời gian |
| `POST /transcribe` | multipart: `file` (audio, tối đa 5 MB), `classCode`, `studentId` -> `{text}` | như trên |

Điểm luôn được ép về 0-100. Bài của học sinh luôn nằm ở vai `user`; system prompt cố định theo `kind`.

## Địa chỉ công khai (việc chủ dự án tự làm)

Học sinh dùng trang trên GitHub Pages nên cần địa chỉ HTTPS tới cầu nối. Cách thường dùng là Cloudflare Tunnel:

- Tạm thời: cài `cloudflared`, chạy `cloudflared tunnel --url http://127.0.0.1:8787` để có địa chỉ `trycloudflare.com` (đổi mỗi lần chạy).
- Cố định: cần tài khoản Cloudflare và một tên miền; tạo named tunnel trỏ về `http://127.0.0.1:8787`.

Dự án không cài và không mở đường hầm giúp. Có địa chỉ rồi, điền vào `TOEIC_CONFIG.bridgeUrl` trong `data/toeic/config.js` (để trống = ẩn nút "Chấm bằng AI").

## Kiểm thật (chưa làm)

Bật cầu nối + FreeLLMAPI trên máy này, gửi một bài viết mẫu:

```
curl -X POST http://127.0.0.1:8787/grade -H "Content-Type: application/json" \
  -d '{"classCode":"<mã lớp>","studentId":"test","kind":"writing","prompt":"Describe the picture","answer":"A man sits on a chair.","qNo":1}'
```

Mong đợi `{"feedback":"{...}"}`.

## Ghi chú giới hạn (sau soát độc lập)
- Giới hạn lượt theo tên học sinh chỉ là giới hạn mềm (học sinh tự khai tên); có thêm trần theo lớp mỗi ngày (`classDailyLimit`, mặc định `dailyLimit` × 100). Ngày tính theo giờ Việt Nam (+07), bộ đếm nằm trong RAM nên mất khi khởi động lại.
- `Origin` chỉ chặn trình duyệt; request không có Origin (curl) vẫn qua, cổng chặn thật là mã lớp.
- `/transcribe` cần header `X-Class-Code` (kiểm trước khi đọc body). Lượt được hoàn lại khi upstream lỗi.
