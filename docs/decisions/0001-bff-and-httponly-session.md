# 0001. Trình duyệt gọi API qua BFF, token chỉ nằm trong cookie httpOnly

- Trạng thái: Thay bởi [0012](0012-mock-data-no-bff.md)
- Ngày: 2026-12-09

## Bối cảnh

Website công khai, có dữ liệu cá nhân của khách (họ tên, số điện thoại, email) và yêu cầu an toàn thông tin. Token để trong `localStorage` hoặc bộ nhớ JS sẽ bị lộ nếu có lỗi XSS. Backend dùng chung với app admin và cấp access token + refresh token.

## Quyết định

- next-auth giữ access token và refresh token trong cookie phiên httpOnly, đã mã hoá. Session trả xuống client chỉ có `user` và `error`.
- Trình duyệt chỉ gọi `/api/bff/*` cùng origin. Route BFF (`src/shared/api/bff.server.ts`) đọc token từ cookie, gắn `Authorization` rồi chuyển tiếp tới backend.
- BFF từ chối request ghi khác origin (403), trả 401 khi token hết hạn, chỉ chuyển các header trong allow-list.
- Khi gặp 401, client gọi `getSession()` một lần cho mọi request đang chờ. Callback `jwt` của next-auth refresh token ở server rồi ghi lại cookie, sau đó client chạy lại các request.

## Hệ quả

- JS trên trình duyệt không bao giờ đọc được token. Lint chặn `localStorage`/`sessionStorage`.
- Mỗi request API đi thêm một chặng qua server Next. Upload hoặc download lớn cũng phải đi qua BFF (hoặc dùng presigned URL).
- Server Component gọi backend trực tiếp bằng `serverApi`, lấy token qua `getSessionToken()`.

## Khi nào xem lại

Backend chuyển sang tự quản lý phiên bằng cookie cùng domain, hoặc chặng BFF thành nút thắt hiệu năng.
