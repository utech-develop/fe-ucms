# src/features: nghiệp vụ

Mỗi nghiệp vụ một thư mục. Mẫu chuẩn là `bookings`; làm feature mới bằng skill `add-feature` hoặc theo `docs/adding-a-feature.md`.

```text
<feature>/
  types/       kiểu dữ liệu, schema Zod `create<X>Schema(t)`, hằng số lọc/sắp xếp
  api/         <x>-api.ts đọc src/mock-data; queries.ts chứa query key và hook TanStack Query
  components/  bảng, form, bộ lọc
  pages/       component cấp trang
  index.ts     chỉ export thứ src/app cần
```

- Chỉ import file trong chính feature, `@/shared/*`, `@/locales/*`, `@/mock-data/*`. Hai feature cần chung một thứ thì chuyển nó xuống `src/shared` (dữ liệu mẫu dùng chung thì đặt ở `src/mock-data`).
- Chỉ các hàm trong `api/` mới đọc `src/mock-data` hoặc gọi backend; component và page gọi các hàm đó, không import dữ liệu mẫu hay `shared/api/travel.server.ts` trực tiếp. Hàm giữ dạng async, trả `Page<T>` (dùng `paginate`) và ném `ApiError` như một API thật. Phần đã nối backend chỉ gọi backend (xoá dữ liệu mẫu tương ứng, không để hai nguồn chạy song song) và đổi dữ liệu backend sang kiểu của feature trong chính hàm đó (mẫu `home/api/home.server.ts`); phần chưa nối giữ nguyên dữ liệu mẫu (ADR 0013).
- Trang công khai cần SEO render ở server: page `async` gọi `api/<x>.server.ts`, form GET và link phân trang (mẫu `tours`). Trang sau đăng nhập render ở client (mẫu `bookings`); dữ liệu thay đổi ở client chỉ nằm trong bộ nhớ trình duyệt, mất khi tải lại trang.
- Ở client, dữ liệu chỉ qua TanStack Query: key dạng `["bookings", "list", params]`, mutation xong thì `invalidateQueries` key gốc. Không chép dữ liệu API vào `useState`.
- Danh sách client: `useListUrlState` + `DataTable`, lọc, sắp xếp, phân trang trong hàm `api/`, trạng thái nằm trên URL.
- Giao diện: dựng từ component trong `@/shared/ui` (bảng "Component theo prototype Ovenote" trong `src/shared/AGENTS.md`, xem mẫu ở `/ui-kit`); chỉ viết class Tailwind cho bố cục riêng của màn hình.
- Form: field trong `@/shared/ui/form/form-fields`, schema Zod dựng từ `rules` (`@/shared/utils/validation`) với hàm dịch. Quy tắc nghiệp vụ kiểm tra được ở client đặt trong schema. Lỗi 422 (`ApiError` có `fieldErrors`): `applyFieldErrors(error, form.setError, FIELDS)`; lỗi khác: `toast.error(useApiErrorMessage()(error))`. Form sửa dữ liệu có `useUnsavedChanges(isDirty)`.
- Ẩn nút và menu theo quyền bằng `<Can permission="...">` hoặc `usePermission`. Khi có backend, backend vẫn phải kiểm tra lại.
- Chuỗi hiển thị: namespace riêng của feature trong `src/locales/*.json`.

Mẫu: `bookings/components/booking-form.tsx` (form), `bookings/pages/bookings-list-page.tsx` (danh sách), `bookings/api/bookings-api.ts` (dữ liệu mẫu), `bookings/api/queries.ts` (query/mutation).
