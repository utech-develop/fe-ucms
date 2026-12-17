<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# fe-ucms

Website công khai cho khách du lịch: xem tour, điểm đến, gửi yêu cầu đặt tour, phòng, địa điểm. Chỉ có role `customer`; nhân viên và đối tác dùng app admin khác (chung backend). Tổng quan, biến môi trường, triển khai: `README.md`.

Tài liệu cho AI xếp theo tầng: file này là quy tắc chung, mỗi thư mục dưới đây có `AGENTS.md` riêng cho phần việc ở đó (`CLAUDE.md` cùng chỗ chỉ import lại file này):
`src/app`, `src/features`, `src/shared`, `src/shared/api`, `src/shared/auth`, `src/mock-data`.

## Lệnh

- `pnpm dev` (cần `API_BASE_URL` trong `.env.local`: điểm đến và cẩm nang chỉ đọc từ backend, xem ADR 0013; phần còn lại lấy từ `src/mock-data`; tài khoản `demo` / `Demo@12345`), `pnpm build`
- `pnpm lint` | `pnpm typecheck` | `pnpm format`
- Xong việc khi: `pnpm lint && pnpm typecheck` đều qua. Đổi đăng nhập, danh sách hoặc tạo đặt chỗ thì chạy `pnpm dev` và thử lại luồng đó trên trình duyệt.

## Quy tắc chung

Quy tắc có dấu (L) do lint chặn. Gặp lỗi lint thì sửa code theo thông báo, không tắt rule hay thêm `eslint-disable`.

- (L) Feature không import feature khác; `src/app` chỉ import feature qua `index.ts`; `shared` không import lên trên; `src/mock-data` không import gì của app.
- (L) Không gọi `fetch` trực tiếp. Component lấy dữ liệu qua hàm trong `api/` của feature; hàm đó đọc `src/mock-data` hoặc gọi backend qua `src/shared/api/http.server.ts` (file duy nhất được dùng `fetch`, chỉ chạy ở server). Phần đã nối chỉ đọc backend và không giữ dữ liệu mẫu song song; phần chưa nối đọc dữ liệu mẫu (ADR 0012, 0013).
- (L) Không dùng `localStorage`/`sessionStorage`. Token chỉ nằm trong cookie httpOnly do next-auth quản lý.
- (L) Không đọc `process.env` ngoài `src/shared/config`, không dùng `NEXT_PUBLIC_*`.
- (L) `Link`, `useRouter`, `redirect` lấy từ `@/shared/i18n/navigation`, không lấy từ `next/link` hay `next/navigation`, để giữ ngôn ngữ trên URL.
- Mọi chuỗi hiển thị nằm trong `src/locales/vi.json` và `en.json`, hai file cùng khoá và cùng tham số ICU, khoá không chứa dấu chấm. Không viết chuỗi tiếng Việt cứng trong component. Khoá không tồn tại báo `MISSING_MESSAGE` trong log server.
- Dữ liệu cá nhân trong danh sách phải che (`maskPhone`, `maskEmail` trong `@/shared/utils/format`). Không log token hay dữ liệu cá nhân.
- Ngày hiển thị `dd/MM/yyyy`, múi giờ `Asia/Ho_Chi_Minh`, tiền VND: dùng hàm trong `@/shared/utils/format`.
- Giao diện dùng component trong `src/shared/ui` (shadcn/ui và bộ component theo prototype, xem `/ui-kit` khi chạy `pnpm dev`) và token màu trong `src/app/globals.css`; không tự đặt mã màu.
- Trang công khai đạt WCAG AA: label cho mọi input, nút có tên, không truyền nghĩa chỉ bằng màu.
- Commit theo Conventional Commits: `feat(bookings): ...`.

## Những chỗ cố ý, đừng "sửa"

Lý do đầy đủ nằm trong `docs/decisions/` (ADR). Muốn đổi một quyết định thì viết ADR mới, không sửa thẳng code.

- `next-auth` v4, không phải Auth.js v5 (ADR 0002).
- ESLint 9 và TypeScript 6, không nâng lên ESLint 10 / TypeScript 7 (ADR 0005).
- Không bật `cacheComponents`; `style-src 'unsafe-inline'` trong CSP (ADR 0003).
- `src/proxy.ts` gọi next-intl với request gốc rồi chèn header nonce; đừng bọc request (ADR 0004). Middleware tên `proxy.ts` là quy ước Next 16.
- Không có BFF và backend giả: feature đọc thẳng `src/mock-data` hoặc gọi backend từ server; mật khẩu tài khoản mock chỉ nằm ở server (`users.server.ts`) (ADR 0012, 0013).
- Backend chỉ nối từng phần: hiện có điểm đến và cẩm nang. Chưa nối tour, đặt chỗ, đơn vị lữ hành, đăng nhập vì spec thiếu endpoint hoặc chưa có xác thực; đừng tự nối nửa vời, xem `docs/requirements/backend-api-mapping.md` (ADR 0013).
- Chỉ phục vụ khách `customer`; việc của nhân viên, đối tác thuộc app admin (ADR 0010).

## Quy trình

- Khi lập kế hoạch và trước khi code, tìm mã trong [danh mục yêu cầu Unou](docs/requirements/unou-system-features.md), tra [độ phủ FE](docs/requirements/fe-coverage.md), đọc tài liệu của tất cả màn bị ảnh hưởng và [ADR áp dụng](docs/decisions/README.md). Danh mục bao quát toàn hệ thống. Xác định phần việc của web khách, mobile, app quản lý và backend. Nếu cần đổi ranh giới, ghi rõ quyết định cần chốt và viết ADR mới theo quy trình của repo.
- Khi test, gắn mã với hành vi mong đợi và tình huống nghiệm thu của màn. Khi review, đối chiếu từng điều kiện với hành vi thực tế, bằng chứng kiểm thử và phần còn phụ thuộc. Khi độ phủ tăng hoặc giảm, cập nhật dòng tương ứng trong bảng độ phủ và tài liệu màn hình trong cùng thay đổi. Bảng độ phủ có ví dụ nghiệm thu vé theo TRV-1.3-05.
- Trước khi viết hoặc sửa code liên quan đến một màn hình, tra [mục lục màn hình](docs/screens/README.md) và đọc file Markdown của màn đó. Quy tắc này áp dụng cho route, component, dữ liệu, validation, trạng thái và điều hướng ảnh hưởng đến màn.
- Khi sửa component dùng chung, đối chiếu bảng tra component trong mục lục với các nơi sử dụng trong code. Phải đọc tài liệu của **tất cả màn bị ảnh hưởng**, kể cả khi thay đổi bắt đầu từ `src/shared`.
- Khi đổi giao diện, component, luồng thao tác hoặc quy tắc nghiệp vụ, cập nhật các file màn hình liên quan **trong cùng thay đổi**. Ghi lại hành vi mới và tình huống nghiệm thu. Nếu thay đổi lan sang màn kế tiếp, cập nhật cả tài liệu của màn đó.
- Mỗi màn hình có một file riêng ở `docs/screens/`. Khi thêm màn hoặc làm việc trên màn chưa có tài liệu, bổ sung file và liên kết vào mục lục; cập nhật bảng tra khi thêm, đổi tên hoặc thay đổi phạm vi sử dụng component.
- Thêm feature: skill `add-feature` (`.claude/skills/add-feature/SKILL.md`); công cụ khác làm theo `docs/adding-a-feature.md`.
