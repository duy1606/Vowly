# Bàn giao thiệp khách hàng (không phải demo)

## Thiệp minh họa mở trực tiếp

`/w/minh-linh` là slug dành riêng cho thiệp minh họa hoàn chỉnh đã có sẵn trong source. Thiệp này không phụ thuộc R2, không nhận tiền thật hoặc gửi RSVP/lời chúc vào backend. Không dùng slug này cho đơn khách hàng. Kênh GitHub Pages: https://duy1606.github.io/Vowly/#/w/minh-linh.

## Ba loại đường dẫn

| Loại | GitHub Pages hiện tại | Domain chính thức sau khi triển khai Cloudflare Pages |
|---|---|---|
| Xem mẫu VIP | `https://duy1606.github.io/Vowly/#/mau-thiep/romantic?plan=vip` | `https://your-domain.example/mau-thiep/romantic?plan=vip` |
| Thiệp khách hàng | `https://duy1606.github.io/Vowly/#/w/duy-linh` | `https://your-domain.example/w/duy-linh/` |
| Mời riêng (VIP) | `https://duy1606.github.io/Vowly/#/w/duy-linh?g=<code>` | `https://your-domain.example/w/duy-linh/?g=<code>` |

`duy-linh` là slug minh họa, **chưa phải thiệp khách hàng đã xuất bản**. Ứng dụng chỉ hiển thị thiệp thật nếu tìm thấy config published chưa hết hạn tại kho tài nguyên đã cấu hình. Link gốc giữ nguyên khi cập nhật ảnh, ngày giờ, địa điểm, mẫu hoặc thông tin khác. Không thay slug sau khi đã gửi link.

## Chuẩn bị đơn hàng

1. Tạo thư mục cục bộ không đưa vào Git, ví dụ `workspace/orders/duy-linh/`. Dùng JSON theo schema tại `src/shared/types/wedding.ts` và tham khảo cấu trúc `public/demos/weddings/minh-linh.json`. Thay toàn bộ nội dung minh họa bằng thông tin đã được cặp đôi duyệt, đặt slug duy nhất, status published; đặt đường dẫn ảnh/audio tương đối trong chính thư mục đơn hàng (ví dụ `images/cover.webp`) hoặc HTTPS công khai đã kiểm tra. Không dùng file nhạc khi không có quyền sử dụng.
2. Nếu là VIP và khách muốn ghi người nhận, tạo file riêng `guests.json` (chỉ giữ ở thư mục riêng; không ghi số điện thoại, địa chỉ hoặc thông tin nhạy cảm):
   ```json
   [
     { "id": "guest-001", "name": "Anh An & Chị Hà" },
     { "id": "guest-002", "name": "Gia đình Bác Nam" }
   ]
   ```
   Mỗi ID do nhà vận hành tự đặt, duy nhất trong đơn và giữ nguyên khi sửa tên. Thông báo rõ tên hiển thị có thể xem bởi bất kỳ ai có link riêng.
3. Chạy lệnh (Node 24, đã npm ci):
   ```bash
   npm run prepare:wedding -- workspace/orders/duy-linh/config.json \
     --site https://duy1606.github.io/Vowly/ \
     --assets https://assets.your-domain.example/ \
     --guests workspace/orders/duy-linh/guests.json --pages
   ```
   Với Cloudflare Pages, thay site bằng domain thật, bỏ `--pages`. Với Standard, bỏ `--guests`.

Script kiểm tra schema, trạng thái, giới hạn ảnh, file tài nguyên và gói; tạo thư mục mới trong `workspace/publish/`. Không tự upload hoặc tạo đơn trên dịch vụ bên ngoài.

- `public/weddings/<slug>/config.json`, các ảnh/audio đã tham chiếu và (VIP) `guests/<32-ký-tự-hex>.json`: phần được phép đưa lên bucket tài nguyên.
- `private/wedding-link.txt`: link chung để bàn giao.
- `private/guest-links.csv`: một dòng một khách để nhà vận hành gửi riêng; không gửi cả file cho khách mời.
- `private/share-manifest-entry.json`: gộp record vào manifest toàn bộ thiệp đã được phép công bố để build metadata riêng trên Cloudflare Pages.
- `private/remove-guest-objects.txt`: các object khách không còn trong danh sách; xóa chúng trên R2 khi thu hồi lời mời và purge cache.
- `workspace/guest-codes/<slug>.json`: bảng ánh xạ ID–mã riêng, **sao lưu riêng** để giữ ổn định link khi cập nhật. Không chạy đồng thời hai lần chuẩn bị cho cùng slug.

## Xuất bản và nghiệm thu

1. Cấu hình bucket R2 với domain tài nguyên HTTPS, CORS chỉ cho origin website (GET, HEAD, OPTIONS nếu cần). Dùng bucket chỉ chứa tài nguyên công khai đã duyệt, không phải bucket hồ sơ đơn/RSVP. Không cho phép liệt kê toàn bộ guest records; cấu hình tránh cache guest JSON. Link riêng là lời mời không liệt kê, **không phải tính năng xác thực hoặc bí mật tuyệt đối**. Không có tên khách trong config chung, trên URL hay Open Graph.
2. Upload **nội dung thư mục public/**, giữ đúng object key `weddings/<slug>/...`. Không upload private/, danh sách khách, file mã ánh xạ hoặc cả workspace. Dùng `VITE_WEDDING_ASSETS_BASE_URL` trỏ tới domain vừa cấu hình. Với GitHub Pages đặt repository variable trong Actions và chạy lại workflow; với Cloudflare Pages đặt biến build. Khi đã có R2, thêm thiệp mới không yêu cầu sửa React hay rebuild (trừ metadata mạng xã hội trên Cloudflare Pages).
3. Mở đúng link chung và từng link riêng từ file bàn giao, kiểm tra không đăng nhập, hiển thị đúng tên/ngày giờ/hình ảnh, link demo không xuất hiện. Kiểm tra lại sau khi chỉnh sửa config và purge cache. Mã sai phải cho phép mở thiệp chung, không hiển thị nhầm tên.
4. GitHub Pages là HashRouter: khi gửi link trên Zalo/Messenger chỉ có OG chung. Muốn preview ảnh/tên cặp đôi đúng theo thiệp, triển khai Cloudflare Pages và manifest, chia sẻ URL sạch. 
5. RSVP và lời chúc thật còn cần Worker/D1 theo [hợp đồng API](API.md); chưa cấu hình thì form báo chưa kết nối. Link riêng có thể dùng để hiển thị tên khách độc lập với API, không đồng nghĩa với theo dõi lượt mở, quản lý khách hay lưu xác nhận thực tế.

## Hướng cải tiến tham khảo thị trường

Tham khảo các luồng chung tại [Chung Đôi](https://chungdoi.com/vi/moi-cuoi-online) và [Ngày Chung Đôi](https://ngaychungdoi.com/thiep-tron-goi), không sao chép mẫu hoặc giao diện. Vowly định vị là dịch vụ làm thiệp trọn gói, giữ hai mức giá hiện tại và không bắt buộc cặp đôi tự thiết kế.

- Giai đoạn này: tách mẫu/thiệp published, link ổn định, link VIP mã riêng, đi tới lịch & địa điểm và RSVP ngay trong nội dung, script chuẩn hóa bàn giao.
- Ưu tiên tiếp theo trước mở bán đầy đủ: Worker/D1, xác nhận tham dự theo mã khách, chống spam, xuất CSV owner có xác thực, và lưu lời chúc được duyệt.
- Sau đó: quản lý danh sách khách, ghi nhận lượt mở theo cơ chế tôn trọng quyền riêng tư, xuất ảnh thiệp, thêm nhiều mẫu có phong cách riêng, metadata trên domain chính thức. Video, trình chỉnh sửa tự phục vụ và đa ngôn ngữ chỉ xây khi có nhu cầu thương mại.
