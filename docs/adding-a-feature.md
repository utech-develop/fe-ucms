# Thêm một feature

Với Claude Code, dùng skill `/add-feature <tên> <mô tả>`: skill làm theo các bước trong tài liệu này rồi tự chạy kiểm tra.

Có hai mẫu, chọn theo kiểu trang:

- `src/features/tours`: trang công khai cần SEO, render ở server (Server Component gọi `api/tours.server.ts`, form GET, link phân trang).
- `src/features/bookings`: trang sau đăng nhập có form, render ở client (TanStack Query, `useListUrlState`, `DataTable`).

Các bước dưới đây lấy ví dụ feature `favorites` (tour yêu thích của khách, sau đăng nhập, render ở client); trang server làm theo `src/features/tours`.

## 1. Cấu trúc

```text
src/features/favorites/
  types/favorite.ts            kiểu dữ liệu, schema Zod (createFavoriteSchema(t)), hằng số lọc/sắp xếp
  api/favorites-api.ts         đọc src/mock-data, không xử lý UI
  api/queries.ts           query key và hook TanStack Query (useFavoritesQuery, mutation + invalidate)
  components/              bảng, form, bộ lọc của riêng feature
  pages/                   component cấp trang ("use client" nếu cần state)
  index.ts                 chỉ export những gì app/ cần (thường là các page)
```

Quy tắc ranh giới (ESLint báo lỗi nếu vi phạm):

- Feature chỉ import file của chính nó, `@/shared/*`, `@/locales/*` và `@/mock-data/*` (chỉ từ `api/`).
- Không import feature khác. Phần hai feature cùng cần thì chuyển xuống `src/shared/`.
- `src/app` chỉ import feature qua `@/features/favorites` (tức `index.ts`).

## 2. API

Dữ liệu lấy từ `src/mock-data` khi backend chưa có endpoint cho nghiệp vụ này (ADR 0012). Nếu backend đã có, xem `docs/requirements/backend-api-mapping.md` và ADR 0013 để nối theo mẫu `src/features/home/api/home.server.ts`.

1. Thêm dữ liệu mẫu vào `src/mock-data/favorites.ts`: chỉ dữ liệu và kiểu, không import gì của app.
2. Viết `favorites-api.ts` giống `bookings-api.ts`: hàm async đọc dữ liệu mẫu, lọc và sắp xếp, trả `Page<T>` bằng `paginate(rows, page, size)` (`@/shared/api/paginate`), ném `ApiError` khi lỗi (404, 409, 422 kèm `fieldErrors`). Thay đổi giữ trong bộ nhớ trình duyệt.
3. Viết hook trong `queries.ts` với key dạng `["favorites", "list", params]`; mutation gọi `invalidateQueries` trên key gốc.

Trang công khai cần SEO đọc dữ liệu trong `api/<x>.server.ts` (có `import "server-only"`), gọi từ Server Component, thay vì dùng TanStack Query (xem `src/features/tours`). Khi có backend, chỉ thay thân các hàm trong `api/`.

## 3. Màn hình

- **Danh sách:** `useListUrlState` (trang, cỡ trang, sắp xếp, bộ lọc lưu trên URL) + `DataTable` (`@/shared/ui/data-table/data-table`). Truyền `isLoading`, `error`, `onRetry` để có sẵn trạng thái loading, rỗng, lỗi.
- **Form:** `TextField`, `NumberField`, `SelectField`, `TextareaField` (`@/shared/ui/form/form-fields`), schema Zod dựng từ `rules` (`@/shared/utils/validation`) với hàm dịch `t` để thông báo theo ngôn ngữ. Quy tắc nghiệp vụ kiểm tra được ở client đặt trong schema. Lỗi `ApiError` có `fieldErrors`: `applyFieldErrors(error, form.setError, FIELDS)`; còn lại hiện toast bằng `useApiErrorMessage()`. Thêm `useUnsavedChanges(isDirty)`.
- **Quyền:** bọc nút bằng `<Can permission="favorite:create">`, hoặc `usePermission(...)`. Thêm quyền mới vào `KnownPermission` trong `src/shared/auth/types.ts`.
- **Chuỗi hiển thị:** thêm namespace `favorites` vào `src/locales/vi.json` và `en.json`.

## 4. Route

Tạo file mỏng `src/app/[locale]/(site)/account/favorites/page.tsx`:

```tsx
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { FavoritesListPage } from "@/features/favorites";
import { PageContainer } from "@/layouts";

export async function generateMetadata() {
  const t = await getTranslations("favorites");
  return { title: t("title"), robots: { index: false } };
}

export default function Page() {
  return (
    <PageContainer>
      <Suspense>
        <FavoritesListPage />
      </Suspense>
    </PageContainer>
  );
}
```

`Suspense` cần thiết vì `useSearchParams` được dùng trong trang danh sách. Route cần đăng nhập thì đặt dưới `/account/...` hoặc thêm tiền tố vào `PROTECTED_PREFIXES` (`src/shared/auth/paths.ts`). Trang công khai thì ngược lại: không đặt `robots`, đặt `alternates: localizedAlternates("/<path>", locale)` (`@/shared/i18n/metadata`) và thêm vào `src/app/sitemap.ts`; xem `src/app/[locale]/(site)/tours/page.tsx`.

## 5. Kiểm tra

```bash
pnpm lint && pnpm typecheck
```

Chạy `pnpm dev`, mở trang mới ở cả `/` và `/en/`, thử thao tác chính. Khoá dịch không tồn tại báo `MISSING_MESSAGE` trong log server.
