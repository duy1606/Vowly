# Kiến trúc Vowly

Frontend static (React/Vite/TypeScript/Tailwind), Feature-based kết hợp Template-based. Không bổ sung UI framework hay state library.

```text
app/App (BrowserRouter | HashRouter)
  ├─ CatalogPage ── CoverArtwork + registry + PLAN_FEATURES
  └─ lazy WeddingRoute
       ├─ useWedding ── wedding.service + Zod ── JSON / R2
       ├─ WeddingMetadata (document title, browser Open Graph)
       ├─ WeddingLayout (phong bì, nav, audio state, chia sẻ)
       └─ lazy template registry (5 templates)
            └─ TemplateContent
                 ├─ InvitationPage / WeddingHero
                 ├─ lazy GalleryPage
                 ├─ lazy GuestbookPage ─┐
                 └─ lazy RsvpPage ──────┴─ interaction.service
                                         ├─ preview: RAM, theo mẫu/gói
                                         ├─ remote: Worker (chưa deploy)
                                         └─ unavailable: tắt gửi
```

- `features/`: logic theo nghiệp vụ, UI trang, không nhân bản form hoặc tính năng giữa mẫu.
- `templates/`: registry, bìa chung giữa trang chọn mẫu và phong bì, thiết kế riêng theo mẫu (hero, thứ tự nội dung, ảnh, khung, typography, spacing, timeline). Các biến theme kế thừa lớp vỏ thiệp; các component có thể mở rộng bằng composition. 
- `shared/`: Zod schema, dịch vụ lấy JSON, giao diện tương tác, định dạng, chia sẻ, tải lịch, plan feature gates, Photo, Countdown.
- `layouts/`: quản lý mở phong bì và nhạc bằng state cục bộ của từng thiệp; audio element nằm ngoài các trang con, không phát lại từ đầu khi điều hướng.
- `styles/`: Tailwind v4, Fontsource Lora/Noto Sans Vietnamese, design tokens; `templates/design.css`: artwork, bố cục responsive và reduced motion.
- `scripts/generate-share-pages.mjs`: tạo HTML metadata lúc build từ manifest xuất bản. Browser metadata không thay thế OG crawler.

## Data / publish

```text
Chủ thiệp duyệt nội dung -> script prepare-wedding.mjs (chuẩn bị upload + link)
  -> R2: weddings/<slug>/config.json + ảnh / audio
  -> manifest metadata công khai -> Cloudflare Pages CI (build/redeploy)
Khách nhận link -> Pages -> R2 GET JSON/assets
Khách RSVP hoặc chúc -> Worker -> D1
Chủ thiệp VIP -> chức năng xuất CSV riêng, yêu cầu xác thực
```

R2 chứa **chỉ** dữ liệu đã được đồng ý công khai. Link VIP dùng JSON tên hiển thị riêng theo mã ngẫu nhiên, không dùng danh sách khách công khai; chỉ ai có link mới dễ dàng mở tên đó, nhưng không phải xác thực. Tên xuất hiện theo sự đồng ý của khách. Bảng mã, danh sách khách, RSVP và dữ liệu chưa duyệt giữ riêng. Số tài khoản, QR, ảnh, tên và địa điểm là thông tin có thể được truy cập qua URL: cần sự chấp thuận trước khi đăng. Dữ liệu RSVP và thông tin chưa xuất bản thuộc vùng riêng tư. Kiểm tra status/expiry tại frontend chỉ cải thiện UX; không dùng nó hay plan flag làm cơ chế bảo mật. Thiệp hết hạn phải gỡ/từ chối truy cập tại lớp phân phối và cập nhật manifest/cache.

## Hiệu năng & khả năng tiếp cận

Tách route/section bằng dynamic import, bundle font Việt tại chỗ, ảnh cover ưu tiên tải, ảnh album tải lazy và dùng thumbnail nếu có. Lightbox giữ toàn bộ ảnh, thumbnail dùng tỷ lệ riêng theo mẫu và tâm cắt cấu hình. Chuyển cảnh bằng CSS/Motion, giảm/tắt chuyển động theo prefers-reduced-motion. Nút bật/tắt nhạc có aria-label, album có bàn phím, form có label và phản hồi trạng thái.

## Ranh giới hiện tại

Chỉ frontend, không thêm auth/DB vào ứng dụng. Interaction mode tách rõ dữ liệu xem mẫu và khách thật. Chưa có đồng bộ đa thiết bị hay owner CSV thật; [hợp đồng Worker/D1](API.md) để triển khai tiếp. GitHub Pages hỗ trợ cả demo và thiệp đã xuất bản qua HashRouter khi cấu hình R2; Cloudflare Pages là mục tiêu production đường dẫn sạch. Xem [hướng dẫn bàn giao](PUBLISHING.md).
