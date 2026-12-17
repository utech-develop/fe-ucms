# src/shared/api: kiểu dữ liệu và lỗi dùng chung

Backend nối từng phần (ADR 0012, 0013): không có BFF, không gọi từ trình duyệt. Feature đọc `src/mock-data` hoặc gọi backend từ server trong thư mục `api/` của nó; thư mục này giữ phần dùng chung: kiểu, lỗi, HTTP client và hợp đồng backend.

| File               | Vai trò                                                                                                                                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `http.server.ts`   | `backendGet(path, zodSchema)`, `pathSegment(slug)`; địa chỉ lấy từ `API_BASE_URL` (bắt buộc). File duy nhất được dùng `fetch` (lint). Có timeout 8 giây, cache 60 giây, đổi lỗi `problem+json` thành `ApiError` |
| `travel.server.ts` | Schema Zod và hàm gọi cho các endpoint "Du lịch (customer)" đang dùng (điểm đến, cẩm nang). Thêm endpoint thì thêm ở đây, trường không bắt buộc để `nullish`                                                    |
| `types.ts`         | `Page<T>` (trang bắt đầu từ 1), `ListParams`, `SortState`                                                                                                                                                       |
| `paginate.ts`      | `paginate(rows, page, size)`: cắt một trang từ danh sách đầy đủ, trả `Page<T>`                                                                                                                                  |
| `api-error.ts`     | `ApiError` (`status`, `code`, `message`, `fieldErrors`, `hasServerMessage`) và `isApiError`                                                                                                                     |
| `query-client.ts`  | Cấu hình TanStack Query: `staleTime` 30 giây, chỉ thử lại lỗi mạng và 5xx, không thử lại mutation                                                                                                               |

- Hàm dữ liệu của feature ném `ApiError` với `status` như HTTP (404 không tìm thấy, 409 xung đột, 422 kèm `fieldErrors`) để `useApiErrorMessage` và `applyFieldErrors` xử lý như với API thật.
- `hasServerMessage: true` chỉ khi `message` là câu đã dịch dành cho người dùng; nếu không, giao diện hiện câu dịch sẵn theo `status`.
- Nối thêm endpoint: thêm schema và hàm vào `travel.server.ts`, rồi trong `api/` của feature gọi hàm đó, đổi sang kiểu của feature và xoá dữ liệu mẫu tương ứng trong `src/mock-data` (mẫu `src/features/home/api/home.server.ts`). Giữ nguyên `Page<T>` và `ApiError`.
- Lỗi từ backend: 400 kèm `errors[{field,message}]` thành `ApiError` 422 có `fieldErrors`; mạng hoặc timeout thành 503; thân phản hồi sai schema thành 502; 404 thành `isNotFound`. Thông báo của backend là tiếng Anh nên không hiển thị.
- Slug lấy từ URL phải qua `pathSegment` trước khi ghép vào đường dẫn (chặn `..`, `/`); sai định dạng coi như 404, không gọi backend.
- Không gọi endpoint nhận `userId` từ client cho đến khi backend có xác thực (ADR 0013). Đổi quy ước chung (xác thực, BFF) thì viết ADR mới trước.
