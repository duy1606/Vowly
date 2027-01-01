# Vowly — React Starter
Dự án mẫu thiệp cưới online, React + Vite + TypeScript, tổ chức Feature-based kết hợp Template-based.

## Chạy dự án
Cài Node.js tương thích với phiên bản Vite trong package.json (khuyến nghị Node.js 24 LTS hoặc bản LTS mới hơn phù hợp), rồi mở thư mục này bằng VS Code.

```bash
npm ci
npm run dev
```
Mở URL do Vite hiển thị (thường là http://localhost:5173).

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Demo
- / : landing + danh sách 3 phong cách
- /demo/minimalist?plan=standard : gói Standard
- /demo/romantic?plan=vip : gói VIP
- /demo/luxury?plan=vip : phong cách Luxury
- /w/minh-linh : thiệp mẫu thực tế
- /w/minh-linh/gallery : album
- /w/minh-linh/wishes : lời chúc VIP

Ba mẫu đang sử dụng chung layout cơ bản và có theme khác nhau; đây là nền tảng để mở rộng thành ba thiết kế độc lập. Đã có chức năng mở phong bì, countdown, thông tin buổi tiệc, album/lightbox, form gửi lời chúc và lời chúc bay. Nhạc nền có thể cấu hình và tiếp tục phát trong cùng thiệp khi chuyển trang. Lời chúc chỉ lưu ở localStorage, không đồng bộ giữa các thiết bị. Không có dữ liệu ngân hàng thật.

## Thay dữ liệu
Sửa public/demos/weddings/minh-linh.json, ảnh trong public/demos/images.
- plan: standard hoặc vip
- templateId: minimalist, romantic hoặc luxury
- gallery: danh sách ảnh
- gifts: thêm { "person": "Cô dâu", "qrImage": "../images/bride-qr.png" } khi được phép dùng QR thật
- music: thêm { "src": "../music/your-audio.mp3", "title": "Nhạc cưới" } và file audio mà bạn có quyền sử dụng.
- weddingDate và events.date là ISO-8601, giữ múi giờ +07:00.
Schema Zod nằm trong src/shared/types/wedding.ts.

## Deploy sau này (Cloudflare Pages)
- Build: npm run build
- Output: dist
- File public/_redirects hỗ trợ SPA deep links.
- Khi chuyển dữ liệu khách hàng sang R2 public, sao chép .env.example thành .env.local và cấu hình VITE_WEDDING_ASSETS_BASE_URL. Ứng dụng sẽ fetch /weddings/<slug>/config.json; đường dẫn ảnh tương đối được resolve từ vị trí JSON. Demo /demo vẫn đọc JSON local.
- Không đưa bất kỳ Access Key / Secret nào vào VITE_* hoặc browser.
- API và database cho lời chúc đa thiết bị (Worker/D1) chưa triển khai.

Xem docs/ARCHITECTURE.md để hiểu cách tổ chức source.

## Tài nguyên demo
- Hai ảnh cưới minh họa được tạo bằng AI, nhân vật và thông tin đều là giả lập.
- File MP3 mẫu là nhạc cưới instrumental nguyên bản được tạo cho demo; thay thế asset và cấu hình JSON nếu cần.
- Bản demo không có QR ngân hàng thật. Khi triển khai cho khách, chỉ xuất bản QR sau khi được người nhận xác nhận.

## GitHub Pages (demo)
GitHub Pages được dùng để xem phiên bản demo tĩnh, không phải môi trường bán dịch vụ chính thức.

1. Vào Settings → Pages → Source → GitHub Actions (tài khoản cần có quyền/hạn mức Pages phù hợp nếu repo private).
2. Workflow .github/workflows/pages.yml tự kiểm tra và build khi push lên main.
3. Hoặc chạy thủ công từ tab Actions → Deploy Vowly Demo to GitHub Pages → Run workflow.

Build thử bản Pages ở local:

```bash
npm run build -- --mode pages --base /Vowly/
npm run preview -- --base /Vowly/
```

Mở http://localhost:4173/Vowly/. Bản Pages dùng HashRouter để refresh đường dẫn thiệp/album trực tiếp mà không cần server rewrite. Khi deploy Cloudflare Pages bình thường, Vowly tiếp tục dùng BrowserRouter và đường dẫn sạch. Lời chúc demo vẫn chỉ lưu LocalStorage. Không đưa dữ liệu thật, mã QR thanh toán hay thông tin bí mật vào demo công khai.
