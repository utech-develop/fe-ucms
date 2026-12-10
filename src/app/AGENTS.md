# src/app: route và layout

File ở đây mỏng: lấy tham số, đặt metadata, bọc `PageContainer`, gọi page component của feature. Logic, form, gọi API nằm trong `src/features/<x>`.

- Mọi trang nằm dưới `[locale]/`. Nhóm `(site)` có header/footer, `(auth)` là khung đăng nhập. `vi` không có tiền tố URL, `en` có `/en`.
- Kiểu props dùng helper sinh bởi `next typegen`: `PageProps<"/[locale]/account/bookings/[id]/edit">`, `LayoutProps<"/[locale]">`. `params` là Promise, phải `await`.
- Chuỗi trong Server Component: `getTranslations("namespace")` từ `next-intl/server`.
- Trang cần đăng nhập đặt dưới `/account/...`: `src/proxy.ts` tự chuyển về login kèm `callbackUrl`. Tiền tố khác thì thêm vào `PROTECTED_PREFIXES` (`src/shared/auth/paths.ts`).
- Trang riêng tư (`/account/*`, auth) đặt `robots: { index: false }` trong metadata. Trang công khai đặt `alternates: localizedAlternates("/<path>", locale)` (`@/shared/i18n/metadata`) và thêm vào `sitemap.ts`. Layout gốc cố ý không đặt canonical: canonical kế thừa sẽ trỏ mọi trang về trang chủ.
- Page component dùng `useSearchParams` (danh sách có lọc) phải bọc trong `<Suspense>`.
- `error.tsx` nhận prop `retry` (không phải `reset`). Trang 404 gọi `notFound()` từ `next/navigation`.
- `api/auth/[...nextauth]` chỉ chuyển tiếp sang `src/shared/auth`; không thêm logic ở đây.
- Trước khi dùng API Next mới, đọc `node_modules/next/dist/docs/` (Next 16 khác dữ liệu huấn luyện).

Mẫu: trang công khai `[locale]/(site)/tours/page.tsx`; trang đăng nhập `[locale]/(site)/account/bookings/page.tsx`, `.../[id]/edit/page.tsx`.
