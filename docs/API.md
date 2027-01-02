# API tương tác thiệp — hợp đồng tích hợp Worker / D1

Đây là hợp đồng frontend hiện đang sử dụng, không phải API đã triển khai. Cấu hình `VITE_WEDDING_API_BASE_URL` ví dụ `https://api.example.com/api` hoặc `/api` khi có Worker thật. Các endpoint dưới đây tính từ base URL. 
Frontend gửi credentials: omit; không dùng secret, cookie hoặc token chủ thiệp trong API khách.

## Public endpoints

### GET /weddings/:slug/wishes?limit=50
Trả danh sách lời chúc đã duyệt, mới nhất trước. Không trả RSVP hoặc lời chúc chưa duyệt.
```json
{"items":[{"id":"wish_01","name":"Bạn An","message":"Chúc mừng hai bạn!","createdAt":"2027-01-01T09:00:00Z"}]}
```
Tối đa 50 mục hiển thị, schema cho phép phản hồi đến 100. Có thể thêm phân trang sau.

### POST /weddings/:slug/wishes
Header `Content-Type: application/json`, `Idempotency-Key: <UUID>`.
```json
{"name":"Bạn An","message":"Chúc mừng hai bạn!"}
```
Tên 1–80 ký tự, lời chúc 1–350 ký tự sau trim. Trả HTTP 200/201 với `{"status":"published","wish":{"id":"...","name":"...","message":"...","createdAt":"2027-01-01T09:00:00Z"}}` hoặc HTTP 202 `{"status":"pending"}` khi chờ duyệt. Chỉ trạng thái published được đưa vào sổ lời chúc public ngay.

### POST /weddings/:slug/rsvps
Header như trên. Tên 1–80 ký tự, attendance yes/no, guests 1–5 khi yes và 0 khi no.
```json
{"name":"Bạn An","attendance":"yes","guests":2}
```
HTTP 200/201 `{"id":"rsvp_01","createdAt":"2027-01-01T09:00:00Z"}`. Không trả lại danh sách xác nhận, không gửi dữ liệu cá nhân trong URL. Gửi lại cùng payload sau lỗi dùng cùng idempotency key; Worker phải đảm bảo một bản ghi cho một key ngay cả khi request chạy đồng thời. Với link VIP theo mã riêng, frontend gửi thêm `guestCode` (32 ký tự hex) trong body. Worker phải xác minh code thuộc thiệp VIP còn hiệu lực, lấy tên được liên kết tại server, không tin tên từ client. Lưu một RSVP cho (wedding_slug, guest_code) và cập nhật khi khách thay đổi xác nhận. Link chung vẫn xử lý theo idempotency key. Mã mời không phải quyền truy cập owner.

## Owner-only endpoint đề xuất (chưa có)
`GET /private/weddings/:slug/rsvps.csv`, yêu cầu phiên xác thực thực sự của chủ thiệp hoặc nhà vận hành có quyền; server kiểm tra gói VIP và quyền trên slug. CSV UTF-8 BOM, escape dấu ngoặc kép và chống spreadsheet formula injection. Không công bố endpoint này qua guest UI. Bản xem mẫu hiện chỉ export CSV từ bộ nhớ phiên xem mẫu.

## D1 schema đề xuất
- weddings: slug PK, status, plan, expires_at, wishes_enabled, rsvp_enabled, owner_id, config_version.
- wishes: id PK, wedding_slug FK, name, message, moderation_status, created_at; index (wedding_slug, moderation_status, created_at).
- rsvps: id PK, wedding_slug FK, guest_code nullable, name, attendance, guests, created_at, updated_at; unique (wedding_slug, guest_code) cho khách có code; index (wedding_slug, created_at); CHECK ràng buộc attendance/guests.
- idempotency_requests: wedding_slug, action, idempotency_key, request_hash, response_status, response_body, created_at; unique (wedding_slug, action, idempotency_key). Tạo bản ghi và receipt trong transaction/atomic batch.
- Chỉ giữ dữ liệu trong thời hạn đã thỏa thuận, có quy trình export/xóa theo yêu cầu.

## Worker requirements
- Server kiểm tra slug hợp lệ, trạng thái published, thời hạn, feature flag và quyền gói; frontend không đủ để cấp quyền. Dùng prepared statements. Validate JSON, giới hạn request body, reject sai type. Idempotency key tái sử dụng với payload khác phải bị từ chối.
- Không công khai RSVP, log nội dung cá nhân hoặc lưu dữ liệu nhạy cảm trong R2 public. Mã riêng chỉ tra cứu bản ghi tên hiển thị đã duyệt qua object R2 riêng; không công bố toàn bộ danh sách. Kiểm tra mã tồn tại ở server và hỗ trợ thu hồi. Dùng HTTPS, giới hạn origin, OPTIONS CORS nếu khác domain (cho phép Content-Type, Idempotency-Key), rate limiting và chống bot; tích hợp Turnstile nếu cần, cập nhật contract khi bổ sung token. Không coi CORS là xác thực.
- Mã lỗi 400/403/404/409/410/429/5xx; trên UI chỉ báo lỗi an toàn, không trả stack trace. Cache-Control: no-store cho phản hồi cá nhân và mutation; kiểm duyệt lời chúc trước khi public, chống spam và XSS, không render HTML do người dùng gửi.
- Trước mở bán: chạy kiểm thử độ bền với đồng thời/retry, CORS thực, dữ liệu hai thiết bị, owner authorization, backup/restore D1, xóa thiệp hết hạn, rate limit và kiểm duyệt.
