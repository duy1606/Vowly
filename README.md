# Vowly — Thiệp cưới trực tuyến
Website thiệp cưới trực tuyến, React + Vite + TypeScript, tổ chức Feature-based kết hợp Template-based.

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

## Các trang
- / : landing + danh sách 5 phong cách
- /mau-thiep/minimalist?plan=standard : gói Standard
- /mau-thiep/romantic?plan=vip : gói VIP
- /mau-thiep/luxury?plan=vip : phong cách Luxury
- /mau-thiep/heritage?plan=vip : phong cách Hỷ Duyên
- /mau-thiep/blue?plan=vip : phong cách Something Blue
- /w/minh-linh : thiệp mẫu thực tế
- /w/minh-linh/gallery : album
- /w/minh-linh/wishes : lời chúc VIP

Năm mẫu sử dụng chung các chức năng thiệp, album và lời chúc. Hỷ Duyên và Something Blue có bố cục bìa và phần mở đầu riêng. Font Lora và Noto Sans được đóng gói tại chỗ qua Fontsource, gồm các bộ ký tự tiếng Việt. Đã có chức năng mở phong bì, countdown, thông tin buổi tiệc, album/lightbox, form gửi lời chúc và lời chúc bay. Nhạc nền có thể cấu hình và tiếp tục phát trong cùng thiệp khi chuyển trang. Lời chúc chỉ lưu ở localStorage, không đồng bộ giữa các thiết bị. Không có dữ liệu ngân hàng thật.

## Kênh liên hệ đặt thiệp
- Điền VITE_CONTACT_URL bằng URL HTTPS của kênh liên hệ thực tế; để trống nếu chưa có.
- Trên GitHub Pages, có thể khai báo biến repository VITE_CONTACT_URL tại Settings → Secrets and variables → Actions → Variables, sau đó chạy lại workflow.
- Trang chủ chỉ hiển thị nút liên hệ khi đã có URL được cấu hình.

## Thay dữ liệu
Sửa public/demos/weddings/minh-linh.json, ảnh trong public/demos/images.
- plan: standard hoặc vip
- templateId: minimalist, romantic, luxury, heritage hoặc blue
- gallery: danh sách ảnh
- gifts: thêm { "person": "Cô dâu", "qrImage": "../images/bride-qr.png" } khi được phép dùng QR thật
- music: thêm { "src": "../music/your-audio.mp3", "title": "Nhạc cưới" } và file audio mà bạn có quyền sử dụng.
- weddingDate và events.date là ISO-8601, giữ múi giờ +07:00.
Schema Zod nằm trong src/shared/types/wedding.ts.

## Deploy sau này (Cloudflare Pages)
- Build: npm run build
- Output: dist
- File public/_redirects hỗ trợ SPA deep links.
- Khi chuyển dữ liệu khách hàng sang R2 public, sao chép .env.example thành .env.local và cấu hình VITE_WEDDING_ASSETS_BASE_URL. Ứng dụng sẽ fetch /weddings/<slug>/config.json; đường dẫn ảnh tương đối được resolve từ vị trí JSON. Các trang /mau-thiep vẫn đọc JSON mẫu; /demo tương thích với các đường dẫn cũ.
- Không đưa bất kỳ Access Key / Secret nào vào VITE_* hoặc browser.
- API và database cho lời chúc đa thiết bị (Worker/D1) chưa triển khai.

Xem docs/ARCHITECTURE.md để hiểu cách tổ chức source.

## Tài nguyên mẫu
- Hai ảnh cưới minh họa được tạo bằng AI, nhân vật và thông tin đều là giả lập.
- File MP3 mẫu là nhạc cưới instrumental nguyên bản được tạo cho demo; thay thế asset và cấu hình JSON nếu cần.
- Bản demo không có QR ngân hàng thật. Khi triển khai cho khách, chỉ xuất bản QR sau khi được người nhận xác nhận.

## GitHub Pages
GitHub Pages được dùng để xem phiên bản demo tĩnh, không phải môi trường bán dịch vụ chính thức.

1. Vào Settings → Pages → Source → GitHub Actions (tài khoản cần có quyền/hạn mức Pages phù hợp nếu repo private).
2. Workflow .github/workflows/pages.yml tự kiểm tra và build khi push lên main.
3. Hoặc chạy thủ công từ tab Actions → Deploy Vowly to GitHub Pages → Run workflow.

Build thử bản Pages ở local:

```bash
npm run build -- --mode pages --base /Vowly/
npm run preview -- --base /Vowly/
```

Mở http://localhost:4173/Vowly/. Bản Pages dùng HashRouter để refresh đường dẫn thiệp/album trực tiếp mà không cần server rewrite. Khi deploy Cloudflare Pages bình thường, Vowly tiếp tục dùng BrowserRouter và đường dẫn sạch. Lời chúc demo vẫn chỉ lưu LocalStorage. Không đưa dữ liệu thật, mã QR thanh toán hay thông tin bí mật vào demo công khai.
