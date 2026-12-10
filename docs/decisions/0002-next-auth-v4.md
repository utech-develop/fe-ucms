# 0002. Dùng next-auth v4 thay vì Auth.js v5

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-09

## Bối cảnh

Cần đăng nhập bằng tên đăng nhập/mật khẩu (backend) và Keycloak OIDC (Authorization Code + PKCE). Auth.js v5 có API hợp với App Router hơn, nhưng lúc dựng base vẫn chỉ có bản beta.

## Quyết định

Dùng `next-auth` 4.24 (bản stable), phiên dạng JWT. Cấu hình nằm trong `src/shared/auth/auth-options.server.ts`, tạo lười qua `getAuthOptions()`. Server Component đọc phiên bằng cách giải mã cookie (`session.server.ts`), không chạy callback.

## Hệ quả

- Dùng API của v4: `NextAuthOptions`, `CredentialsProvider`, `KeycloakProvider` (`next-auth/providers/*`), `getToken` (`next-auth/jwt`), `useSession`/`signIn`/`signOut` (`next-auth/react`).
- Không làm theo hướng dẫn của Auth.js v5 (`auth()`, `handlers`, `NextAuth(config)` trả về object): code đó không chạy với v4.
- Refresh token xoay vòng được gom theo từng refresh token (`refreshTokens` trong `backend-auth.server.ts`), vì nhiều request song song có thể cùng kích hoạt refresh.

## Khi nào xem lại

Auth.js v5 ra bản stable. Khi đó viết ADR mới cho việc chuyển đổi: đổi tên biến môi trường (`AUTH_SECRET`), `auth()` thay cho `getServerSession`, kiểm tra lại cookie phiên.
