# Ánh xạ API backend (customer) với FE

Khảo sát ngày **16/12/2026** trên `https://api.lienketstudio.io.vn`, nhóm Swagger "1. Du lịch và sự kiện (customer)" (`/v3/api-docs/travel-customer`, 11 endpoint, không khai báo `securitySchemes`; ngày 18/12/2026 vẫn 11 endpoint, không đổi). Nhóm "Doanh nghiệp (customer)" xem mục riêng bên dưới. Quyết định nối: [ADR 0013](../decisions/0013-backend-customer-api-incremental.md). Độ phủ yêu cầu: [fe-coverage](fe-coverage.md).

Mọi danh sách đang trả `[]`. Phần đã nối chỉ đọc từ backend, không còn dữ liệu mẫu (cập nhật 17/12/2026, [ADR 0013](../decisions/0013-backend-customer-api-incremental.md)), nên đến khi backend có dữ liệu, trang điểm đến và cẩm nang hiện trạng thái trống. Kiểm thử đầy đủ chỉ làm được với backend giả cục bộ (xem mục cuối).

## Trạng thái từng endpoint

| Endpoint                          | FE dùng cho                                                       | Trạng thái | Lý do                                                                                                                                                           |
| --------------------------------- | ----------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /destinations`               | Danh mục điểm đến, trang chủ, tên điểm đến và bộ lọc ở trang Tour | Đã nối     | Đủ trường. Thiếu số tour, FE vẫn đếm từ tour mẫu                                                                                                                |
| `GET /destinations/{slug}`        | Chi tiết điểm đến                                                 | Đã nối     |                                                                                                                                                                 |
| `GET /guides`                     | Danh sách cẩm nang, trang chủ                                     | Đã nối     | Lọc theo chủ đề làm ở FE từ danh sách đã có; chưa dùng tham số `category`, `keyword`                                                                            |
| `GET /guides/{slug}`              | Chi tiết bài                                                      | Đã nối     | `content` xử lý như văn bản thuần                                                                                                                               |
| `GET /guides/categories`          | Chip chủ đề                                                       | Chưa dùng  | Chip suy ra từ các bài hiện có để không hiện chủ đề rỗng                                                                                                        |
| `GET /tours/categories`           | Bộ lọc loại tour                                                  | Chưa dùng  | Không có API tour để lọc theo loại                                                                                                                              |
| `GET /travel-companies/{slug}`    | Hồ sơ đơn vị lữ hành                                              | Chưa nối   | Thiếu danh sách đơn vị; hồ sơ thiếu `since`, `city`, cờ xác minh, màu thương hiệu. Nối riêng hồ sơ sẽ làm liên kết từ danh sách (mẫu) sang hồ sơ (backend) hỏng |
| `POST /bookings`                  | Gửi yêu cầu giữ chỗ                                               | Chưa nối   | Cần `departureId`, không endpoint nào trả; nhận `userId` từ client                                                                                              |
| `GET /bookings/lookup`, `/{code}` | Tra cứu đặt chỗ                                                   | Chưa nối   | Phản hồi chỉ có `tourId`, `companyId`: không dựng được phiếu (tên tour, ngày đi, hotline). Số điện thoại nằm trên query                                         |
| `GET /bookings/my-trips`          | Chuyến đi của tôi                                                 | Chưa nối   | `userId` do client gửi, không xác thực: đổi số là đọc được chuyến của người khác                                                                                |
| (không có)                        | Danh sách, chi tiết tour, lịch khởi hành                          | Thiếu      | Chặn toàn bộ luồng tour và đặt chỗ                                                                                                                              |
| (không có)                        | Danh sách đơn vị lữ hành                                          | Thiếu      |                                                                                                                                                                 |
| (không có)                        | Sửa và huỷ yêu cầu                                                | Thiếu      | Chỉ có `PATCH /bookings/{code}/status` ở nhóm admin                                                                                                             |
| (không có)                        | Đăng nhập                                                         | Thiếu      | Không có trong bất kỳ nhóm nào đã khảo sát                                                                                                                      |
| (không có)                        | Sự kiện cho khách                                                 | Thiếu      | Chỉ có ở nhóm admin. Ngoài phạm vi app này theo [ADR 0010](../decisions/0010-customer-only-app.md)                                                              |

## Nhóm "Doanh nghiệp (customer)": không nối

Khảo sát ngày **18/12/2026**, nhóm Swagger "3. Doanh nghiệp (customer)" (`/v3/api-docs/organization-customer`, 5 endpoint, không khai báo `securitySchemes`, chỉ khai báo phản hồi 200). Nhóm này phục vụ doanh nghiệp và nhân viên của họ, không có endpoint nào đọc danh sách hay hồ sơ đơn vị lữ hành, nên không cấp dữ liệu cho màn [Danh sách đơn vị lữ hành](../screens/don-vi-lu-hanh.md) và [Hồ sơ đơn vị lữ hành](../screens/ho-so-don-vi.md) (nguồn đó vẫn là `GET /travel-companies/{slug}` ở nhóm Du lịch).

| Endpoint                                                      | Nghiệp vụ                        | Mã yêu cầu             | Trạng thái | Lý do                                                                                                                                           |
| ------------------------------------------------------------- | -------------------------------- | ---------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `POST /companies`                                             | Đăng ký doanh nghiệp             | SYS-4.1-03, ORG-3.1-01 | Chưa nối   | Ngoài phạm vi app khách ([ADR 0010](../decisions/0010-customer-only-app.md)); không có màn tương ứng; nhận `actorUserId` từ client              |
| `GET /companies/plans`                                        | Danh sách gói và hạn mức         | ORG-3.4-01             | Chưa nối   | Hạn mức gói thuộc app quản lý; không màn nào của web khách dùng. Hiện trả `[]`                                                                  |
| `POST /companies/{companyId}/invitations/accept`              | Nhân viên nhận lời mời           | ORG-3.2-01             | Chưa nối   | Việc của nhân viên (app quản lý hoặc mobile); nhận `actorUserId` từ client                                                                      |
| `POST /companies/{companyId}/employees/{employeeId}/requests` | Nhân viên gửi đơn từ (nghỉ phép) | ORG-3.2-05             | Chưa nối   | Việc của nhân viên; theo spec không có xác thực nên có thể gửi đơn thay nhân viên bất kỳ (chưa thử gọi vì là endpoint ghi)                      |
| `POST /companies/{companyId}/employees/{employeeId}/clock`    | Nhân viên chấm công vào hoặc ra  | ORG-3.2-03             | Chưa nối   | Việc của nhân viên; theo spec không có xác thực nên có thể chấm công thay nhân viên bất kỳ, làm sai bảng công (chưa thử gọi vì là endpoint ghi) |

Lý do chung: các mã ORG-3.x đã ghi "Ngoài phạm vi repo" trong [fe-coverage](fe-coverage.md), và ADR 0010 nêu yêu cầu dạng "thêm màn hình cho nhân viên/đại lý" thuộc app admin. Bốn endpoint ghi nhận danh tính từ client (`actorUserId`, `employeeId` trên đường dẫn) mà không có xác thực, trái quy ước "không gọi endpoint nhận danh tính từ client" của [ADR 0013](../decisions/0013-backend-customer-api-incremental.md).

Đề nghị backend nếu app quản lý hoặc mobile sẽ dùng nhóm này:

- Xác thực bằng token và lấy `actorUserId`, `employeeId` từ token, không từ body hay đường dẫn.
- Khai báo giá trị hợp lệ của `LeaveFormRequest.kind` và `PunchRequest.action`, và các phản hồi lỗi 400, 401, 403, 404.
- Nếu muốn web khách có trang đăng ký doanh nghiệp hoặc bảng giá gói thì cần chốt thêm với chủ dự án (đổi ranh giới của ADR 0010, viết ADR mới) trước khi nối.

## Ánh xạ trường đã nối

| FE (`DirectoryDestination`) | Backend (`DestinationResponse`)                      | Ghi chú                                            |
| --------------------------- | ---------------------------------------------------- | -------------------------------------------------- |
| `id`                        | `slug`                                               | Mã trên URL                                        |
| `name`                      | `name`                                               |                                                    |
| `intro`                     | `intro`                                              | Thiếu thì rỗng                                     |
| `area`                      | `province`, nếu thiếu `region`                       |                                                    |
| `tourCount`                 | (không có)                                           | Đếm từ tour mẫu theo `id`                          |
| thứ tự                      | `sortOrder` tăng dần, rồi tên                        | Thiếu `sortOrder` xếp sau                          |
| (chưa dùng)                 | `coverUrl`, `status`, `id`, `createdAt`, `updatedAt` | Ảnh vẫn là `Scene`; chưa mở nguồn ảnh ngoài vì CSP |

| FE (`Guide`)      | Backend (`GuideArticleResponse`)        | Ghi chú                                                  |
| ----------------- | --------------------------------------- | -------------------------------------------------------- |
| `id`              | `slug`                                  | Mã trên URL                                              |
| `title`           | `title`                                 |                                                          |
| `summary`         | `summary`, nếu thiếu đoạn đầu của bài   |                                                          |
| `paragraphs`      | `content`                               | Mỗi dòng một đoạn, hiển thị dạng chữ, không bao giờ HTML |
| `category`        | `categoryName`                          | Thiếu thì ẩn nhãn và chip                                |
| `destinationId`   | `destinationSlug`                       | Thiếu thì không có tour liên quan                        |
| `destinationName` | `destinationName`                       |                                                          |
| `readingMinutes`  | `readingMinutes`, nếu thiếu 200 từ/phút | Tối thiểu 1 phút                                         |
| `publishedAt`     | `publishedAt`                           | Hiển thị `dd/MM/yyyy` theo múi giờ Việt Nam              |

Lỗi: `application/problem+json`. 400 kèm `errors[{field, message}]` thành `ApiError` 422 có `fieldErrors`; 404 thành không tìm thấy; mạng hoặc quá 8 giây thành 503; sai schema thành 502.

## Việc cần backend bổ sung

Xếp theo mức chặn FE.

**Chặn tour và đặt chỗ (ưu tiên 1)**

1. `GET /tours` có từ khoá, điểm đến (slug), tháng đi, khoảng giá, số ngày, sắp xếp theo giá hoặc số ngày, phân trang (`page`, `size`, tổng số). Mỗi tour trả: `slug`, tên, điểm đến (slug, tên), đơn vị (slug, tên), số ngày, nơi khởi hành, loại tour, giá từ, lịch khởi hành gần nhất.
2. `GET /tours/{slug}` đủ cho trang chi tiết: lịch trình theo ngày và giờ, bao gồm và không bao gồm, chính sách huỷ, phương tiện, giá người lớn và trẻ em, `departures[]` gồm `id`, ngày, số chỗ còn, giá riêng của lịch. Không có `departures[].id` thì không tạo được `POST /bookings`.
3. Phản hồi đặt chỗ đủ để dựng phiếu: tên và slug tour, ngày đi, tên đơn vị, hotline, ghi chú, trạng thái dạng enum có tài liệu (FE đang dùng `pending`, `confirmed`, `cancelled`, `completed`), tiến trình 4 bước. Mã đặt chỗ theo `UNU-` (TRV-1.3-05); chốt cách tra các mã `OVN-` cũ nếu có.
4. Slug điểm đến seed phải trùng id mẫu `halong`, `sapa`, `hoian`, `dalat`, `phuquoc`, `hanoi`, `ninhbinh`, `hue`, `cantho`, `hagiang` cho tới khi có API tour, nếu không số tour, bộ lọc và liên kết điểm đến sai.

**Chặn "Chuyến đi của tôi" và thao tác của khách đã đăng nhập (ưu tiên 1)**

5. Xác thực: đăng nhập (OTP, OAuth, mật khẩu theo [ADR 0011](../decisions/0011-auth-providers.md)), định dạng token, làm mới. Bỏ `userId` khỏi request, lấy danh tính từ token. Khai báo `securitySchemes` trong OpenAPI.
6. Endpoint cho khách sửa liên hệ và huỷ yêu cầu `pending` (theo mã và số điện thoại hoặc theo token).
7. Tra cứu bằng số điện thoại không đặt trên query (log truy cập và lịch sử lưu số điện thoại): dùng `POST` hoặc header. Ghi giới hạn số lần thử để chống dò mã.

**Đơn vị lữ hành (ưu tiên 2)**

8. `GET /travel-companies` (danh sách, có phân trang), và hồ sơ có `shortName` hoặc `logoUrl`, `city`, `since`, `licenceVerified`. Tra được theo `id` vì phản hồi đặt chỗ chỉ có `companyId`. `tours` trong hồ sơ cần slug điểm đến và slug tour để liên kết.

**Chất lượng hợp đồng (ưu tiên 3)**

9. Ghi rõ định dạng `content` bài cẩm nang (văn bản thuần hay Markdown). FE đang coi là văn bản thuần; nếu là Markdown hoặc HTML thì cần bộ hiển thị và lọc an toàn.
10. Danh sách bài không nên mang cả `content`; thêm phân trang cho điểm đến, bài, bài theo chủ đề.
11. Xác nhận endpoint customer chỉ trả bản đã xuất bản (`status` của điểm đến, bài); FE không lọc theo `status` vì chưa biết giá trị.
12. Khai báo response lỗi (400, 404 `problem+json`) trong OpenAPI. Mã lỗi nghiệp vụ ổn định (`code`) để FE dịch, vì `detail` là tiếng Anh.
13. Nhóm customer đang lộ schema của admin (`SaveGuideArticleRequest`, `ChangeBookingStatusRequest`), không endpoint nào dùng.
14. Nếu cần ảnh bìa từ `coverUrl`: cho biết tên miền ảnh để mở trong CSP (`img-src`) và cấu hình ảnh của Next.

CORS không phải việc cần làm: FE chỉ gọi backend từ server.

## Bằng chứng kiểm thử (16/12/2026)

`pnpm lint`, `pnpm typecheck`, `pnpm build` qua. Chạy bản production bốn cấu hình (17/12/2026, sau khi bỏ dữ liệu mẫu của điểm đến và cẩm nang):

- Backend giả cục bộ: danh sách và chi tiết điểm đến, cẩm nang; thứ tự `sortOrder`; ngày theo giờ Việt Nam; lọc chủ đề; bài thiếu trường; nội dung có thẻ `<script>` hiện thành chữ; slug lạ (`..%2F`) trả 404 không gọi backend; sitemap lấy slug từ backend; slug chỉ có trong dữ liệu mẫu cũ (`hoian`, `mua-lua-sapa`) trả 404; trang Tour lấy tên điểm đến và lựa chọn bộ lọc từ backend, tour có điểm đến chưa có trong backend hiện tỉnh của tour.
- Backend thật (đang rỗng): trang danh sách hiện trạng thái trống, không lẫn dữ liệu mẫu; chi tiết trả 404; trang chủ vẫn dựng; trang Tour và chi tiết tour vẫn mở, hiện tỉnh của tour, bộ lọc điểm đến không có lựa chọn.
- Backend không phản hồi: trang danh sách và chi tiết báo lỗi, không trả 404 sai; trang chủ ẩn khối lỗi, các khối khác vẫn hiện; trang Tour và chi tiết tour vẫn mở (thiếu tên điểm đến).
- `API_BASE_URL` để trống: server báo `Invalid environment variables: API_BASE_URL must be the backend origin...` ngay khi khởi động.

Chưa kiểm thử với dữ liệu thật của backend vì chưa có. Khi backend nạp dữ liệu, kiểm tra lại slug điểm đến, định dạng `content` và ngày đăng.
