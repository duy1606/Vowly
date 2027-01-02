# Vowly — Thiệp cưới trực tuyến

Dịch vụ thiệp cưới cá nhân hóa, sử dụng React, TypeScript, Vite, Tailwind CSS v4. Trang giới thiệu, năm mẫu thiệp và hai gói dịch vụ dùng chung hệ thống chức năng; không yêu cầu đăng nhập hoặc trình chỉnh sửa thiệp.

## Chạy dự án

Khuyến nghị Node.js 24 LTS.

```bash
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Bộ sưu tập và gói dịch vụ

| Mẫu | ID | Ngôn ngữ thiết kế |
|---|---|---|
| The Minimal | minimalist | Typography serif, khoảng trắng, bố cục ảnh editorial |
| Rose Garden | romantic | Sắc hồng, ảnh vòm, họa tiết hoa, bố cục mềm mại |
| Golden Hour | luxury | Đen/vàng, đường viền kép, cover ảnh lớn, khối trang trọng |
| Hỷ Duyên | heritage | Đỏ hỷ, chữ Hỷ, khung truyền thống và bố cục đối xứng |
| Something Blue | blue | Xanh nhạt, ảnh ghép, bố cục bất đối xứng và khoảng trắng |

Standard **49.000đ**: 20 ảnh, nhạc mặc định, thông tin gia đình và buổi lễ, đếm ngược, Maps, lịch ICS, QR mừng cưới, album/lightbox, chia sẻ, RSVP và lời chúc cơ bản.

VIP **99.000đ**: toàn bộ Standard, 50 ảnh, nhạc tùy chọn, slideshow, timeline, lời chúc bay, tên khách mời riêng và xuất CSV xác nhận tham dự.

RSVP/lời chúc có thể tương tác trong phiên xem mẫu; **chưa có Worker/D1** để lưu khách thật; xuất CSV thật chưa có xác thực chủ thiệp. QR/số tài khoản chỉ hiển thị nếu có thông tin được xác minh và cấu hình. Bảng giá công khai ghi rõ phần chưa đồng bộ. Link thiệp thật và mã riêng VIP được chuẩn bị bằng script, chưa có danh sách khách quản lý online. Không có thanh toán, đăng ký, đăng nhập hay trình thiết kế kéo thả. Hai ảnh minh họa cùng cặp đôi được tạo bằng AI; nhạc nền là bản nguyên gốc dùng cho dự án. Không sử dụng dữ liệu riêng của khách trong repository công khai.

## Thiệp hoàn chỉnh

- [Minh & Linh – link chung](https://duy1606.github.io/Vowly/#/w/minh-linh)
- [Lời mời riêng Anh An & Chị Hà](https://duy1606.github.io/Vowly/#/w/minh-linh?g=79ce9ce5c091f2dba3e2606b21824b12)

Thiệp minh họa độc lập, gói VIP, đầy đủ nội dung, ảnh, nhạc, lịch/bản đồ, QR không thanh toán, RSVP và lời chúc trong RAM phiên xem. Slug `minh-linh` dành riêng cho showcase; thư mục `public/showcase/weddings/minh-linh/` khác với demo và R2. Mọi thiệp thật khác vẫn cần R2; không bắt đầu thu thập dữ liệu cá nhân ở showcase.

## Đường dẫn

- `/` — trang giới thiệu và chọn gói/mẫu.
- `/mau-thiep/minimalist?plan=standard` — ví dụ Standard; thay ID và plan để xem mọi tổ hợp.
- `/mau-thiep/blue?plan=vip&guest=Bạn%20An` — tên khách mời VIP.
- `/w/<slug>` — thiệp đã xuất bản; slug minh-linh là thiệp minh họa riêng đã bundle, các slug khác đọc R2 và không fallback sang dữ liệu demo. Thêm `/gallery`, `/wishes`, `/rsvp` để truy cập từng mục.
- `/w/<slug>?g=<code>` — link VIP không liệt kê theo mã khách; URL không chứa tên khách. Demo vẫn dùng query `guest`.
- GitHub Pages: `https://duy1606.github.io/Vowly/#/w/duy-linh` (slug minh họa; chỉ hoạt động sau khi xuất bản dữ liệu tương ứng).
- `/demo/<templateId>` — hỗ trợ các đường dẫn cũ.
- GitHub Pages thêm `#/...` sau base path `/Vowly/`.

## Cấu hình thông tin thiệp và liên hệ

Sao chép `.env.example` thành `.env.local`. 
- `VITE_CONTACT_URL`: kênh Zalo/Facebook/đặt thiệp HTTPS thật. Hiện chưa có, CTA đưa người xem tới hướng dẫn chọn mẫu; thêm biến repository Settings → Secrets and variables → Actions → Variables nếu dùng GitHub Pages.
- `VITE_WEDDING_ASSETS_BASE_URL`: domain công khai của R2, không chứa bí mật.
- `VITE_WEDDING_API_BASE_URL`: URL HTTPS của Worker, hoặc `/api` cùng origin. Để trống cho đến khi triển khai API.

Mẫu JSON: `public/demos/weddings/minh-linh.json`; hợp đồng: `src/shared/types/wedding.ts`. Quy trình tạo thư mục upload R2, link bàn giao chung, link từng khách và manifest: [docs/PUBLISHING.md](docs/PUBLISHING.md). Chạy `npm run prepare:wedding` theo hướng dẫn; script không tự upload. Khi bán thật, mỗi thiệp dùng `weddings/<slug>/config.json` dưới domain tài nguyên, ảnh/audio có thể dùng URL HTTPS tuyệt đối hoặc tương đối theo JSON. Đặt `status: "published"` sau khi khách duyệt. Dùng ngày ISO 8601 có múi giờ `+07:00`; chỉ định `events.endDate` nếu biết giờ kết thúc (mặc định file ICS dành 2 giờ cho sự kiện chưa có giờ kết thúc).

Các trường bổ sung:
- `coverPosition`, `bride.imagePosition`, `groom.imagePosition`, `gallery[].position`: tâm ảnh theo tỷ lệ phần trăm, ví dụ `{"x":50,"y":35}`. `gallery[].thumbnail` giúp tải ảnh nhẹ hơn.
- `gifts`: `person`, `qrImage` và/hoặc `accountNumber`, tùy chọn `bank`, `accountName`; người nhận phải duyệt thông tin trước khi xuất bản.
- `music: {"src":"music/song.mp3","title":"Tên nhạc"}` (VIP; chỉ dùng bản có quyền sử dụng).
- `metadata: {"title":"Tên thiệp","description":"Lời mời","image":"https://..."}`.
- `rsvpEnabled` và `wishesEnabled`: tùy chọn tắt mục tương ứng; cần xác thực quy tắc tại API, không chỉ frontend.

Dùng WebP/AVIF cho ảnh, tạo thumbnail nhẹ và kiểm tra tâm cắt trên điện thoại. Không tải album đầy đủ khi mở thiệp. Không bỏ API key hoặc R2 secret vào `VITE_*`, JSON hoặc source.

## GitHub Pages

Website xem mẫu công khai: https://duy1606.github.io/Vowly/

Settings → Pages → Source → GitHub Actions. Workflow kiểm tra lint, typecheck (trong build), build, tạo metadata chung và deploy khi push main; có thể chạy lại bằng workflow_dispatch.

```bash
npm run build -- --mode pages --base /Vowly/
VOWLY_PUBLIC_SITE_URL=https://duy1606.github.io/Vowly/ node scripts/generate-share-pages.mjs --landing-only
npm run preview -- --base /Vowly/
```

HashRouter hỗ trợ deep link nhưng mạng xã hội chỉ nhận metadata chung của trang HTML gốc. Không dùng GitHub Pages để lưu dữ liệu khách. Cấu hình repository variables `VITE_WEDDING_ASSETS_BASE_URL` và `VITE_WEDDING_API_BASE_URL` rồi redeploy để đọc dữ liệu R2 và kết nối API khi có.

## Cloudflare Pages / R2 / Workers / D1

- Build command: `npm run build:cloudflare`; output `dist`; Node 24. Cấu hình `VOWLY_PUBLIC_SITE_URL` (domain HTTPS chính thức có dấu / cuối) và nếu có thiệp đã xuất bản, `VOWLY_SHARE_MANIFEST` (đường dẫn file manifest tại lúc build). Đây là biến build-time của Node, không phải biến VITE.
- Manifest là mảng `[{ "slug":"minh-linh","status":"published","title":"Minh & Linh – Thiệp cưới","description":"Trân trọng kính mời","image":"https://assets.example.com/weddings/minh-linh/cover.webp" }]`. Script tạo HTML Open Graph/canonical riêng tại `dist/w/<slug>/index.html`. Bỏ `_redirects` lúc build Cloudflare để route tĩnh được ưu tiên, Pages dùng SPA fallback mặc định cho JS routes. Manifest phải chỉ chứa thiệp được phép công bố; build lại khi sửa/hủy xuất bản. Dùng đường dẫn sạch `/w/<slug>/` khi chia sẻ. Kiểm tra Facebook/Zalo/Messenger sau khi deploy thật vì các bên có cache.
- R2 phục vụ dữ liệu/tài nguyên công khai. Worker kiểm tra quy tắc xuất bản, thời hạn, gói và rate limit; D1 lưu RSVP/lời chúc. Hợp đồng API: [docs/API.md](docs/API.md).
- Xuất danh sách RSVP thật cần endpoint riêng có xác thực chủ thiệp, tuyệt đối không trả RSVP qua API công khai.
- Phải deploy Worker/D1 và kiểm tra dữ liệu đa thiết bị, CORS, phân quyền, kiểm duyệt và preview mạng xã hội trước khi mở nhận đơn chính thức.

[Tổ chức source](docs/ARCHITECTURE.md) · [Kiểm thử](docs/TESTING.md) · [Hợp đồng API](docs/API.md)
