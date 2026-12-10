# src/mock-data: dữ liệu mẫu

Chưa có backend (ADR 0012). Các hàm trong `api/` của từng feature đọc thẳng dữ liệu ở đây; component không import trực tiếp.

| File              | Nội dung                                                                             | Dùng ở                         |
| ----------------- | ------------------------------------------------------------------------------------ | ------------------------------ |
| `catalog.ts`      | Tour (kèm lịch khởi hành), điểm đến, đơn vị lữ hành, bài viết                        | `home`, `tours`, `bookings`    |
| `bookings.ts`     | `createMockBookings()`: yêu cầu đặt chỗ của tài khoản demo                           | `bookings` (trình duyệt)       |
| `users.server.ts` | Tài khoản đăng nhập (`MOCK_CREDENTIALS`: `demo` / `Demo@12345`), mã đặt lại mật khẩu | `shared/auth`, `auth` (server) |

- Chỉ chứa dữ liệu và kiểu của dữ liệu; lọc, sắp xếp, phân trang, quy tắc nghiệp vụ nằm trong `api/` của feature. Không import gì ngoài `src/mock-data` (lint chặn).
- `users.server.ts` có `import "server-only"`: mật khẩu không được lọt vào bundle trình duyệt.
- Dữ liệu thay đổi được giữ trong bộ nhớ: đặt chỗ ở bộ nhớ trình duyệt (mất khi tải lại trang), mật khẩu ở bộ nhớ server (mất khi khởi động lại server).
- Không đặt dữ liệu cá nhân thật vào dữ liệu mẫu.
