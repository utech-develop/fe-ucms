# src/shared/api: kiểu dữ liệu và lỗi dùng chung

Chưa có backend (ADR 0012): không có HTTP client hay BFF. Feature đọc `src/mock-data` trong thư mục `api/` của nó; thư mục này chỉ giữ phần mà mọi feature dùng chung để code không phải đổi khi nối backend thật.

| File              | Vai trò                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `types.ts`        | `Page<T>` (trang bắt đầu từ 1), `ListParams`, `SortState`                                         |
| `paginate.ts`     | `paginate(rows, page, size)`: cắt một trang từ danh sách đầy đủ, trả `Page<T>`                    |
| `api-error.ts`    | `ApiError` (`status`, `code`, `message`, `fieldErrors`, `hasServerMessage`) và `isApiError`       |
| `query-client.ts` | Cấu hình TanStack Query: `staleTime` 30 giây, chỉ thử lại lỗi mạng và 5xx, không thử lại mutation |

- Hàm dữ liệu của feature ném `ApiError` với `status` như HTTP (404 không tìm thấy, 409 xung đột, 422 kèm `fieldErrors`) để `useApiErrorMessage` và `applyFieldErrors` xử lý như với API thật.
- `hasServerMessage: true` chỉ khi `message` là câu đã dịch dành cho người dùng; nếu không, giao diện hiện câu dịch sẵn theo `status`.
- Khi có backend: thêm HTTP client vào đây, thay thân các hàm trong `api/` của feature, giữ nguyên `Page<T>` và `ApiError`. Viết ADR mới trước.
