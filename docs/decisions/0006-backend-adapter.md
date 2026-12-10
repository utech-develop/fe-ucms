# 0006. Mọi quy ước backend nằm trong một adapter

- Trạng thái: Thay bởi [0012](0012-mock-data-no-bff.md)
- Ngày: 2026-12-09

## Bối cảnh

Lúc dựng base chưa có backend và chưa có OpenAPI. Quy ước response, lỗi và phân trang mới chỉ là giả định và có thể đổi khi backend thật xuất hiện.

## Quyết định

`src/shared/api/adapter.ts` là nơi duy nhất biết quy ước backend:

- Thành công: `{ "data": T }`.
- Danh sách: `{ "data": T[], "meta": { "page", "size", "totalElements", "totalPages" } }`, `meta.page` bắt đầu từ 0.
- Lỗi: `{ "error": { "code", "message", "details": [{ "field", "message" }] } }`.
- Tham số: `?page=0&size=20&sort=field,dir`.

Phía frontend chỉ dùng `Page<T>` (trang bắt đầu từ 1), `ApiError` (`status`, `code`, `message`, `fieldErrors`) và dữ liệu đã bóc envelope.

## Hệ quả

- Backend đổi quy ước thì sửa `adapter.ts`, không sửa feature.
- Mock (`src/mocks`) trả đúng quy ước trên. Khi có backend thật, sửa mock theo backend, không sửa adapter cho khớp mock.
- Thông báo lỗi hiển thị lấy theo `status` qua `useApiErrorMessage` (đã dịch), không phụ thuộc `message` của backend.

## Khi nào xem lại

Khi có OpenAPI: sinh client bằng `@hey-api/openapi-ts` và để adapter bọc client đó, hoặc viết ADR mới nếu bỏ adapter.
