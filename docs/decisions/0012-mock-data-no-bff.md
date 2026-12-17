# 0012. Bỏ backend giả (MSW) và BFF, dùng dữ liệu mẫu trực tiếp

- Trạng thái: Đã chấp nhận (một phần thay bởi [0013](0013-backend-customer-api-incremental.md): nối backend theo từng phần)
- Ngày: 2026-12-11
- Thay cho: [0001](0001-bff-and-httponly-session.md), [0006](0006-backend-adapter.md), [0007](0007-msw-backend-transport.md)

## Bối cảnh

Chưa có backend thật và chưa có hợp đồng API. Lớp giả lập cũ gồm backend giả MSW (`src/mocks`), BFF (`/api/bff/*`), HTTP client có làm mới token và adapter quy ước API. Lớp này phức tạp hơn mức cần cho giai đoạn hiện tại: sửa mock phải khởi động lại dev server, và quy ước API trong adapter chỉ là giả định.

## Quyết định

- Xoá `src/mocks` (MSW), route `/api/bff/*`, `httpClient`, `serverApi`, `backendFetch`, `adapter.ts`, phần làm mới token và các biến `API_BASE_URL`, `API_MOCKING`, `MOCK_ACCESS_TOKEN_TTL`.
- Dữ liệu mẫu đặt trong `src/mock-data` (chỉ dữ liệu và kiểu, không import gì của app). Các hàm trong `api/` của từng feature đọc thẳng dữ liệu này; component không import trực tiếp.
- Hàm dữ liệu giữ dạng async, trả `Page<T>` và ném `ApiError` như API thật, để khi có backend chỉ thay thân hàm.
- Trang công khai (trang chủ, tour) đọc dữ liệu ở server. Đặt chỗ đọc và ghi trong bộ nhớ trình duyệt.
- Vẫn dùng next-auth v4 (ADR 0002) với Credentials, nhưng so tài khoản với `src/mock-data/users.server.ts`. Phiên là JWT trong cookie httpOnly, chỉ chứa thông tin người dùng, không có token backend. Quên, đặt lại, đổi mật khẩu chạy bằng Server Action trên tài khoản mock để mật khẩu không xuống trình duyệt.
- Quy tắc nghiệp vụ trước đây do backend giả kiểm tra (ngày khởi hành, số khách) chuyển vào schema của form.

## Hệ quả

- Không còn chặng BFF và không còn token backend; lint vẫn chặn `fetch`, `localStorage`, `sessionStorage`.
- Đặt chỗ tạo, sửa, huỷ chỉ nằm trong bộ nhớ trình duyệt, mất khi tải lại trang. Mật khẩu đổi được giữ trong bộ nhớ server, mất khi khởi động lại server; trên hosting serverless có thể mất bất cứ lúc nào.
- Ranh giới lint: `feature`, `app` và `shared` được import `mock-data`; `mock-data` không import gì của app.
- Bản build production cũng chạy trên dữ liệu mẫu; trang đăng nhập hiện tài khoản demo ở mọi môi trường trừ `APP_ENV=production`.

## Khi nào xem lại

Khi có backend và hợp đồng API: thêm lại tầng gọi API (cân nhắc BFF như ADR 0001 để token không xuống trình duyệt), thay thân các hàm trong `api/` của feature, chuyển đăng nhập sang backend. Viết ADR mới trước khi làm.
