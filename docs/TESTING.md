# Kiểm thử Vowly

## Môi trường và kết quả

Node 24.24.0, Chromium headless qua Playwright Core (tool kiểm thử ngoài project, không thêm dependency runtime).

| Kiểm tra | Kết quả |
|---|---|
| npm run typecheck | Pass |
| npm run lint | Pass |
| Production build --mode pages --base /Vowly/ | Pass |
| Cloudflare build (config R2/Worker giả lập + manifest thử) | Pass |
| Landing, mở phong bì và nội dung thiệp: 5 mẫu × 2 gói × 320/390/768/1440px | Pass, không tràn ngang |
| Font Việt Lora, kiểm tra font thực dùng bởi Chromium | Pass |
| Album/lightbox, chuyển ảnh, đóng viewer, slideshow VIP và Standard không có slideshow | Pass |
| RSVP Standard/VIP, từ chối tham dự và số khách; CSV phiên xem mẫu VIP | Pass |
| Lời chúc Standard/VIP; VIP có hiệu ứng bay, Standard không có; không ghi LocalStorage | Pass |
| Tải ICS, link Google Maps, cá nhân hóa VIP; Standard bỏ qua tên khách | Pass |
| Form khách thật khi chưa có API | Pass: không thể gửi |
| 5 mẫu với tên tiếng Việt dài, địa chỉ dài tại 320/768/1440px | Pass, không tràn ngang |
| Mock R2: cap 20/50 ảnh, tải thumbnail và tâm cắt cấu hình | Pass |
| Audio phát, chuyển sang album giữ trạng thái, tắt và chuyển RSVP vẫn tắt | Pass |
| Mock tài khoản: sao chép số tài khoản/copy link chung không chứa tên khách | Pass |
| Mock Worker: GET lời chúc đã duyệt, POST pending; RSVP lỗi 500 rồi retry cùng idempotency key; không có public owner export | Pass |
| HTML OG build-time: escape ký tự đặc biệt, canonical HTTPS, bỏ draft / hết hạn | Pass |

Kiểm tra giao diện bằng screenshot Chromium; mẫu dùng chung hai ảnh WebP minh họa cùng cặp đôi, không phải bộ ảnh khách thật. Các phép thử dùng QR/ số tài khoản/ dữ liệu API giả lập, không thực hiện giao dịch. Test viewport ưu tiên chế độ reduced motion; chưa đo FPS hoặc thực hiện profiling trên điện thoại cấu hình thấp. 

## Bổ sung ở cải tiến link published & bàn giao

- `npm run test:publish`: tạo dữ liệu và CSV bàn giao, mã ổn định khi chỉnh sửa, link sạch/hash, từ chối draft, đường dẫn tài nguyên không hợp lệ và cá nhân hóa Standard.
- Typecheck, lint và build: Pass. Chưa chạy được smoke test Chromium của thay đổi mới vì binary không có trong môi trường; cần xác nhận UI mobile/desktop với mock R2 trước khi triển khai. Cấu hình triển khai và upload thật vẫn do nhà vận hành thực hiện.

## Thiệp minh họa Minh & Linh

- `npm run test:showcase`: Pass, kiểm tra schema VIP, file ảnh/nhạc/QR, hai buổi lễ, mã khách mời, các chức năng bật và không có số tài khoản thật.
- `npm run test:publish`: Pass. Typecheck, lint và build GitHub Pages: Pass.
- Thiệp minh họa lưu tương tác trong RAM và không gửi tới Worker. Test này không chứng minh dữ liệu khách thật đã được triển khai.

## Kiểm thử tiếp trước khi mở bán

- Android Chrome, iOS Safari, Zalo/Facebook in-app browser thực; thử autoplay, clipboard, chia sẻ, mở file ICS, cử chỉ lightbox và tốc độ mạng yếu.
- Dùng bộ hình cưới thực nhiều tỷ lệ (dọc/ngang), tối ưu thumbnail, kiểm tra khuôn mặt, QR thật do khách duyệt; kiểm tra có/không đủ ảnh và tên/nội dung tối đa.
- Cấu hình domain Pages, R2 CORS/cache và Worker/D1 chính thức; test lỗi API, giới hạn request, kiểm duyệt, backup, quyền owner, lưu trữ/xóa, dữ liệu đa thiết bị.
- Duyệt ảnh share trên Facebook/Messenger/Zalo thực sau khi thêm manifest và domain (metadata HTML đã được kiểm tra local, crawler bên thứ ba chưa xác nhận).
- Cấu hình kênh liên hệ. Đối chiếu tính năng trên bảng giá với tính năng hoạt động production.

Không xem các bài kiểm thử giả lập là bằng chứng backend đã triển khai hay sẵn sàng thu thập dữ liệu khách thật.
