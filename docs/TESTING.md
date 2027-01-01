# Kiểm thử phiên bản starter

Đã kiểm tra trên môi trường Node.js 24.24.0:
- npm run build (bao gồm TypeScript)
- npm run lint
- Browser smoke test Chromium, viewport mobile 390 × 844:
  - Trang chủ và chọn mẫu demo VIP
  - Mở thiệp và tải được nhạc
  - Không tràn ngang trên trang chủ và thiệp
  - Điều hướng album, ảnh tiếp theo, đóng lightbox bằng Escape
  - Gửi lời chúc, hiển thị và lưu lại sau khi tải lại trang
  - Standard không truy cập được màn hình lời chúc
  - Deep link album /w/minh-linh/gallery
  - Không phát sinh page error trong các bước kiểm thử

Phạm vi chưa kiểm thử: triển khai Cloudflare thật, R2 CORS, API VIP đa thiết bị, đầy đủ trình duyệt/thiết bị thực và QR ngân hàng.
