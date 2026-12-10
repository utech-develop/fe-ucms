# src/shared/auth: đăng nhập và phân quyền

Phần nhạy cảm về bảo mật. Đổi gì ở đây thì chạy `pnpm dev` và thử lại đăng nhập, đăng xuất, đổi mật khẩu và chặn route.

- next-auth v4, phiên dạng JWT mã hoá trong cookie httpOnly. `session` gửi xuống client chỉ có `user`.
- Chưa có backend (ADR 0012): Credentials so tên đăng nhập và mật khẩu với tài khoản mock trong `src/mock-data/users.server.ts`. Mã nằm trong `auth-options.server.ts`. Mật khẩu chỉ nằm ở server; đừng import `users.server.ts` từ code client. Xem ADR 0011 cho lộ trình OAuth.
- Quyền lấy từ `user.permissions` của tài khoản. Chỉ có role `customer`. Quyền mới thêm vào `KnownPermission` trong `types.ts` và vào tài khoản mock.
- Client: `useCurrentUser`, `usePermission`, `<Can>` từ `@/shared/auth`. Server (Server Component, Server Action): `getCurrentUser()` từ `session.server.ts`.
- Chặn route ở `src/proxy.ts` theo `PROTECTED_PREFIXES` và `GUEST_ONLY_PATHS` (`paths.ts`). `callbackUrl` luôn đi qua `safeCallbackUrl` để chống open redirect.
- `index.ts` chỉ export phần dùng được ở client. File `*.server.ts` import trực tiếp từ server.
