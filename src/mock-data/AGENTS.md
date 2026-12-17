# src/mock-data: dữ liệu mẫu

Chỉ dành cho phần backend chưa có endpoint (ADR 0012, 0013): tour, đơn vị lữ hành, đặt chỗ, khám phá, tài khoản. Phần đã nối backend (điểm đến, cẩm nang) không còn dữ liệu mẫu ở đây; nối thêm API nào thì xoá dữ liệu mẫu tương ứng. Các hàm trong `api/` của từng feature đọc thẳng dữ liệu ở đây; component không import trực tiếp. `destinationId` của tour mẫu là khoá nối với điểm đến của backend nên `slug` điểm đến phải trùng các id này (`halong`, `sapa`, `hoian`, `dalat`, `phuquoc`, `hanoi`, `ninhbinh`, `hue`, `cantho`, `hagiang`).

| File              | Nội dung                                                                             | Dùng ở                         |
| ----------------- | ------------------------------------------------------------------------------------ | ------------------------------ |
| `catalog.ts`      | Tour (kèm lịch khởi hành), đơn vị lữ hành                                            | `home`, `tours`, `bookings`    |
| `bookings.ts`     | `createMockBookings()`: yêu cầu đặt chỗ của tài khoản demo                           | `bookings` (trình duyệt)       |
| `users.server.ts` | Tài khoản đăng nhập (`MOCK_CREDENTIALS`: `demo` / `Demo@12345`), mã đặt lại mật khẩu | `shared/auth`, `auth` (server) |

- Chỉ chứa dữ liệu và kiểu của dữ liệu; lọc, sắp xếp, phân trang, quy tắc nghiệp vụ nằm trong `api/` của feature. Không import gì ngoài `src/mock-data` (lint chặn).
- `users.server.ts` có `import "server-only"`: mật khẩu không được lọt vào bundle trình duyệt.
- Dữ liệu thay đổi được giữ trong bộ nhớ: đặt chỗ ở bộ nhớ trình duyệt (mất khi tải lại trang), mật khẩu ở bộ nhớ server (mất khi khởi động lại server).
- Không đặt dữ liệu cá nhân thật vào dữ liệu mẫu.
