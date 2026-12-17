---
name: add-feature
description: Thêm một nghiệp vụ mới (feature) vào fe-ucms theo mẫu `bookings`, gồm types, API, mock, màn hình, route, chuỗi vi/en, rồi chạy lint, typecheck. Dùng khi được yêu cầu thêm feature, module hoặc màn hình nghiệp vụ mới, ví dụ "thêm trang danh sách tour".
argument-hint: <tên-feature> [mô tả ngắn hoặc đường dẫn đặc tả]
---

# Thêm feature

Yêu cầu: $ARGUMENTS

Tài liệu tham chiếu: `docs/adding-a-feature.md` (cách làm), `src/features/AGENTS.md` (quy tắc), `src/features/bookings` (mẫu). Skill này là quy trình; chi tiết kỹ thuật nằm trong các file đó.

## 1. Chốt phạm vi trước khi viết code

Lấy thông tin từ yêu cầu và đặc tả nếu có. Chỉ hỏi phần còn thiếu, gom vào một lần hỏi:

- Tên feature: tiếng Anh, số nhiều, kebab-case (`tours`, `room-bookings`).
- Người dùng: trang công khai (khách chưa đăng nhập xem được) hay trong `/account` (cần đăng nhập).
- Màn hình: danh sách, chi tiết, tạo, sửa, xoá; cái nào cần.
- Dữ liệu: các trường, kiểu, trường bắt buộc, giới hạn; cột hiển thị, bộ lọc, trường sắp xếp.
- Quy tắc nghiệp vụ nào backend kiểm tra (trả 422 kèm `details`).
- Quyền cần cho từng hành động (`<x>:read`, `<x>:create`…).
- Endpoint backend. Chưa có thì tự thiết kế theo quy ước trong `docs/decisions/0006-backend-adapter.md` và ghi rõ là giả định.

Dừng và báo lại nếu:

- Việc thuộc app admin (nhân viên, đại lý, duyệt, báo cáo nội bộ): xem `docs/decisions/0010-customer-only-app.md`.
- Yêu cầu cần dùng code của một feature khác: đề xuất chuyển phần chung xuống `src/shared` trước (`docs/decisions/0008-feature-boundaries.md`).

Không tự đặt ra quy tắc nghiệp vụ. Chỗ nào chưa rõ mà vẫn phải làm thì chọn cách đơn giản nhất và ghi vào báo cáo.

## 2. Đọc mẫu

Đọc các file tương ứng trong `src/features/bookings` trước khi viết file mới. Bỏ những gì feature mới không cần, ví dụ không có form thì không mang `useUnsavedChanges` theo.

## 3. Viết theo thứ tự

Sau mỗi bước, code phải biên dịch được.

Trước tiên chọn kiểu render, vì nó quyết định bước 3 và 5:

- **Trang công khai cần SEO** (danh sách tour, điểm đến, trang chi tiết): render ở server. Page component là Server Component `async`, gọi `api/<x>.server.ts`; tìm kiếm là form GET, phân trang là link; không dùng TanStack Query. Mẫu: `src/features/tours`.
- **Trang sau đăng nhập hoặc có thao tác ghi** (`/account/...`, form): render ở client với TanStack Query. Mẫu: `src/features/bookings`.

1. **Types** `src/features/<x>/types/<x>.ts`: kiểu dữ liệu, `create<X>Schema(t)` dựng từ `rules` trong `@/shared/utils/validation`, hằng số lọc mặc định, trường sắp xếp, danh sách field của form.
2. **Dữ liệu mẫu** trong `src/mock-data/<x>.ts` (hoặc bổ sung `catalog.ts`): chỉ dữ liệu và kiểu, không import gì của app. Không dùng dữ liệu cá nhân thật. Dùng khi backend chưa có endpoint cho nghiệp vụ này; nếu đã có, xem `docs/requirements/backend-api-mapping.md` và ADR 0013 trước.
3. **API**: các hàm đọc dữ liệu mẫu, giữ dạng async, lọc/sắp xếp/phân trang bằng `paginate` (`@/shared/api/paginate`), ném `ApiError` (404, 409, 422 kèm `fieldErrors`) như API thật. Trang client dùng `api/<x>-api.ts` và `api/queries.ts` (query key, hook, mutation có `invalidateQueries`); thay đổi chỉ nằm trong bộ nhớ trình duyệt. Trang server dùng `api/<x>.server.ts` (có `import "server-only"`). Thao tác cần kiểm tra bí mật ở server (mật khẩu…) dùng Server Action (`"use server"`).
4. **Chuỗi**: namespace `<x>` trong cả `src/locales/vi.json` và `en.json`. Tiếng Việt có dấu, đúng thuật ngữ du lịch. Khoá không được chứa dấu chấm (next-intl hiểu dấu chấm là cấp con); giá trị URL như `price.asc` thì ánh xạ sang khoá `priceAsc`.
5. **Components và pages**: danh sách client dùng `useListUrlState` + `DataTable`; danh sách server đọc `searchParams` bằng hàm parse trong `types/` (cùng định dạng URL), component con là component đồng bộ dùng `useTranslations` (không dùng hook trạng thái). Form dùng field trong `@/shared/ui/form/form-fields`, `applyFieldErrors`, `useUnsavedChanges`. Khối giao diện (thẻ, giá, số chỗ, bộ lọc, hộp đặt chỗ…) lấy từ `@/shared/ui` theo bảng trong `src/shared/AGENTS.md` trước khi tự viết. Dữ liệu cá nhân trong danh sách phải che. Ẩn nút theo quyền bằng `<Can>`.
6. **`index.ts`**: chỉ export các page component.
7. **Route** trong `src/app/[locale]/(site)/...`: file mỏng, có `generateMetadata`; trang dùng `useSearchParams` thì bọc `<Suspense>`. Trang riêng tư đặt `robots: { index: false }`. Trang công khai đặt `alternates: localizedAlternates("/<path>", locale)` (`@/shared/i18n/metadata`) và thêm vào `src/app/sitemap.ts`.
8. **Quyền mới**: thêm vào `KnownPermission` (`src/shared/auth/types.ts`) và vào quyền của tài khoản mock trong `src/mock-data/users.server.ts`.
9. **Menu**: chỉ thêm link vào header (`src/layouts/site/site-layout.tsx`) hoặc menu người dùng (`user-menu.tsx`) khi yêu cầu nói vậy.

Không tắt rule lint, không thêm `eslint-disable`, không import `src/mock-data` từ component (chỉ từ `api/`).

## 4. Kiểm tra

```bash
pnpm lint && pnpm typecheck
```

Sửa đến khi qua. Có công cụ trình duyệt thì chạy `pnpm dev`, mở trang mới ở cả `/` và `/en/`, thử một lần thao tác chính. Đọc cả log server: lỗi như `MISSING_MESSAGE` (thiếu chuỗi dịch) chỉ hiện ở đó; thêm chuỗi thật vào cả hai file, đừng thêm khoá rỗng cho qua.

## 5. Báo cáo

Ngắn gọn, gồm:

- file đã tạo hoặc sửa;
- endpoint và quy tắc nghiệp vụ đã giả định, cần backend xác nhận;
- kết quả từng lệnh kiểm tra, bước nào chưa chạy được;
- việc còn lại (ví dụ: nội dung tiếng Anh cần người duyệt).
