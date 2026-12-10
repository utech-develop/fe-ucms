# 0003. CSP dùng nonce, render động, chưa bật Cache Components

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-09

## Bối cảnh

Yêu cầu an toàn thông tin cần CSP chặt cho script. Next.js chỉ gắn nonce vào script của nó khi trang render theo request, nên dùng nonce thì không prerender hay cache trang được.

## Quyết định

- `src/proxy.ts` tạo nonce mới cho mỗi request. CSP (`src/shared/config/csp.ts`) có `script-src 'self' 'nonce-…' 'strict-dynamic'`; môi trường dev thêm `'unsafe-eval'`, production thêm `upgrade-insecure-requests`.
- Layout gốc gọi `await headers()`, nên mọi trang đều render động. Không bật `cacheComponents` trong `next.config.ts`.
- `style-src` cho phép `'unsafe-inline'`, vì Radix UI và Next.js đặt style inline. Rủi ro từ style inline thấp hơn nhiều so với script inline.
- Các header bảo mật khác (HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy, Permissions-Policy, COOP) đặt trong `next.config.ts`.

## Hệ quả

- Trang công khai không được cache ở CDN. Thời gian phản hồi phụ thuộc server và backend.
- Script bên thứ ba (analytics, chat) phải mang nonce: đọc từ header `x-nonce` (`headers()`) rồi truyền vào `<Script nonce>`. Domain chúng gọi tới phải thêm vào `connect-src`/`img-src` trong `csp.ts`.

## Khi nào xem lại

Khi trang tour và điểm đến cần cache cho SEO và tốc độ. Lựa chọn khi đó: chuyển sang CSP dạng hash, hoặc chỉ dùng nonce cho khu vực `/account`. Viết ADR mới trước khi bật `cacheComponents`.
