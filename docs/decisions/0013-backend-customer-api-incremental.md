# 0013. Nối backend theo từng phần; phần đã nối chỉ đọc từ backend

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-16 (sửa 2026-12-17: bỏ dữ liệu mẫu của phần đã nối, `API_BASE_URL` bắt buộc)
- Thay một phần: [0012](0012-mock-data-no-bff.md) (các mục "chưa có backend", "không có tầng gọi API")

## Bối cảnh

Backend đã có OpenAPI cho khách (nhóm "Du lịch và sự kiện (customer)", 11 endpoint). ADR 0012 yêu cầu viết ADR mới trước khi thêm lại tầng gọi API. Khảo sát ngày 2026-12-16 cho thấy:

- Có đủ cho điểm đến (danh sách, chi tiết) và cẩm nang (danh sách, chi tiết, chủ đề).
- Thiếu danh sách và chi tiết tour, lịch khởi hành (`departureId`), danh sách đơn vị lữ hành, sửa và huỷ yêu cầu, đăng nhập. Phản hồi đặt chỗ chỉ có `tourId`, `companyId`, không đủ để dựng phiếu.
- Mọi danh sách đang trả mảng rỗng.
- Endpoint đặt chỗ nhận `userId` từ client, không có xác thực.
- Endpoint sự kiện chỉ có ở nhóm admin; app này vẫn chỉ phục vụ khách ([0010](0010-customer-only-app.md)).

Danh sách đầy đủ và bảng ánh xạ nằm ở [backend-api-mapping](../requirements/backend-api-mapping.md).

## Quyết định

- Biến `API_BASE_URL` (bắt buộc, chỉ đọc ở server; thiếu hoặc sai dạng thì server báo lỗi cấu hình ngay khi khởi động). Phần đã nối chỉ đọc từ backend, không giữ bản dữ liệu mẫu chạy song song: khi nối một API thì xoá dữ liệu mẫu tương ứng khỏi `src/mock-data`. Phần chưa nối vẫn đọc `src/mock-data` như ADR 0012. Hàm trong `api/` của feature tự đổi dữ liệu backend sang kiểu của feature, component không biết nguồn.
- Chỉ gọi backend từ server (Server Component, `*.server.ts`, Server Action) qua `src/shared/api/http.server.ts`. Không dựng lại BFF `/api/bff`, không gọi từ trình duyệt, nên CSP và CORS không đổi. Lint vẫn cấm `fetch` ở mọi nơi khác; file này là ngoại lệ duy nhất.
- Phản hồi kiểm tra bằng Zod ở biên (`src/shared/api/travel.server.ts`). Sai dạng thì ném `ApiError` 502. Lỗi `application/problem+json` đổi thành `ApiError` cùng `status`; riêng 400 kèm `errors[{field, message}]` đổi thành 422 kèm `fieldErrors` để `applyFieldErrors` dùng được. Thông báo của backend là tiếng Anh nên không hiển thị (`hasServerMessage: false`).
- Đợt này chỉ nối nội dung công khai chỉ đọc, không cần token: **điểm đến** và **cẩm nang** ở feature `home`. Phần còn lại giữ dữ liệu mẫu cho đến khi backend bổ sung: tour và lịch khởi hành, đặt chỗ, tra cứu, chuyến đi của tôi, đơn vị lữ hành, khám phá, đăng nhập.
- Mã trên URL của điểm đến và bài cẩm nang là `slug` của backend.
- Không dùng endpoint nhận `userId` từ client (`/bookings/my-trips`, `userId` khi tạo yêu cầu) cho đến khi backend có xác thực và lấy danh tính từ token.
- Nội dung công khai cache 60 giây ở server (`next.revalidate`).
- `content` của bài cẩm nang được xem là văn bản thuần, tách đoạn theo dòng và hiển thị dạng text, không bao giờ chèn HTML.

## Hệ quả

- Một trang có thể trộn hai nguồn: điểm đến từ backend, tour từ dữ liệu mẫu. Tour mẫu tham chiếu điểm đến bằng id mẫu (`halong`, `sapa`...), nên `slug` điểm đến của backend phải trùng các id này thì số tour, bộ lọc và liên kết mới đúng. Hết ràng buộc này khi backend có API tour.
- Backend rỗng thì danh sách điểm đến và cẩm nang hiện trạng thái trống, trang chi tiết trả 404, bộ lọc điểm đến của trang Tour không có lựa chọn và thẻ tour hiện tỉnh của chính tour thay cho tên điểm đến. Không còn cách xem giao diện đầy đủ bằng dữ liệu mẫu cho hai phần này; muốn xem thì cần backend có dữ liệu.
- Backend ngừng phản hồi thì danh sách và chi tiết điểm đến, cẩm nang báo lỗi (không hiện trống giả); trang chủ ẩn khối lỗi; trang Tour vẫn chạy vì tour là dữ liệu mẫu, chỉ thiếu tên điểm đến.
- Mọi môi trường (dev, build, CI chạy server, production) phải đặt `API_BASE_URL`; `.env.example` đã có dòng này.
- Code phụ thuộc: `src/shared/api/http.server.ts`, `src/shared/api/travel.server.ts`, `src/shared/config/env.server.ts`, `src/features/home/api/home.server.ts`, quy tắc `no-restricted-globals` trong `eslint.config.mjs`.
- Danh sách backend trả không phân trang, bài trong danh sách mang cả `content`. Chấp nhận khi số lượng còn nhỏ; xem lại khi backend thêm phân trang.

## Khi nào xem lại

- Backend bổ sung API tour, lịch khởi hành, đơn vị lữ hành: nối tiếp theo cùng cách, rồi bỏ ràng buộc slug trùng id mẫu.
- Backend có xác thực: viết ADR mới về đăng nhập (thay Credentials mẫu, ADR 0011) và nối đặt chỗ, chuyến đi của tôi. Khi đó cân nhắc lại BFF cho thao tác ghi.
- Khi mọi feature đã nối xong: viết ADR bỏ `src/mock-data` và tài khoản mẫu.
