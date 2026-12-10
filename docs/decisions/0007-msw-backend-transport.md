# 0007. Mock MSW cắm vào server qua backend transport

- Trạng thái: Thay bởi [0012](0012-mock-data-no-bff.md)
- Ngày: 2026-12-09

## Bối cảnh

Mock cần chạy trong dev server. Cách thường thấy là gọi `setupServer().listen()` trong `instrumentation.ts`. Nhưng Next.js vá lại `fetch` toàn cục khi hot reload, nên sau lần sửa code đầu tiên MSW không còn chặn được request và BFF trả 502.

## Quyết định

- `backendFetch` (`src/shared/api/backend.server.ts`) gửi request qua một transport, lưu trên `globalThis`. Mặc định transport là `fetch`.
- Khi `API_MOCKING=enabled`, `src/instrumentation.ts` gọi `setBackendTransport(mockFetch)`. `mockFetch` dùng `getResponse(handlers, request)` của MSW, không vá `fetch`.

## Hệ quả

- `src/shared` không import `src/mocks` (lint chặn). Mock chỉ được nối vào ở `instrumentation.ts`.
- Instrumentation chỉ chạy khi server khởi động và hot reload không chạm tới nó: **mọi** thay đổi trong `src/mocks` (thêm handler, sửa handler, sửa dữ liệu mẫu) chỉ có hiệu lực sau khi khởi động lại `pnpm dev`. Lỗi `MOCK_NOT_FOUND` có ghi lời nhắc này.
- Production cấm bật mock (`env.server.ts` từ chối `APP_ENV=production` khi `API_MOCKING=enabled`).

## Khi nào xem lại

Khi có backend dev ổn định thì tắt mock ở dev.
