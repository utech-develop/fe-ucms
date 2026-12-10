# src/shared: phần dùng chung

Chỉ import `src/shared`, `src/locales` và (riêng `auth/`) `src/mock-data`. Không chứa nghiệp vụ của một feature cụ thể; chỉ chuyển code xuống đây khi ít nhất hai nơi cần.

| Thư mục         | Nội dung                                                                                                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ui/`           | Component shadcn/ui (thêm bằng `pnpm dlx shadcn@latest add <name>`), `form/` field dùng chung, `data-table/`, `feedback/` (Loading/Empty/ErrorState, ErrorBoundary), `page-header`, `cookie-consent` |
| `hooks/`        | `useListUrlState`, `useUnsavedChanges`, `useDebouncedValue`, `useApiErrorMessage`                                                                                                                    |
| `utils/`        | `cn`, `format` (ngày, tiền, che dữ liệu cá nhân), `validation` (rule Zod có thông báo dịch)                                                                                                          |
| `config/`       | `env.server.ts` (biến môi trường, chỉ server), `site-url.server.ts` (URL chuẩn), `csp.ts`, `site.ts`                                                                                                 |
| `i18n/`         | routing ngôn ngữ, `Link`/`useRouter`/`redirect` giữ locale                                                                                                                                           |
| `api/`, `auth/` | Xem `AGENTS.md` trong từng thư mục                                                                                                                                                                   |
| `providers/`    | Provider gốc: phiên, query client, toast                                                                                                                                                             |

- File `*.server.ts` có `import "server-only"`; chỉ import chúng từ Server Component, route handler hoặc file server khác.
- Biến môi trường mới: thêm vào schema trong `config/env.server.ts` và vào `.env.example`. Khi client cần cấu hình, truyền giá trị công khai từ server qua props.
- Sửa component trong `ui/` được, nhưng giữ API của shadcn để còn cập nhật theo bản mới.
- Viền focus đã đặt chung trong `globals.css`, không thêm `focus-visible:outline-*` vào từng component.

## Component theo prototype Ovenote

Trước khi tự viết class Tailwind cho một khối giao diện, tìm trong bảng dưới. Xem tất cả, với dữ liệu mẫu, ở `/ui-kit` khi chạy `pnpm dev` (trang trả 404 trong production; mã ở `src/features/ui-kit`). Thêm component mới vào `ui/` thì thêm cả mẫu vào trang đó.

| Cần                                    | Dùng                                                                                    |
| -------------------------------------- | --------------------------------------------------------------------------------------- |
| Khối nội dung theo chiều ngang trang   | `Section` (`tone="alt"` cho khối có viền), `SectionHeader`; trong cột: `ContentSection` |
| Tiêu đề trang, đường dẫn               | `PageHeader`, `Breadcrumb`                                                              |
| Link trong câu, cạnh tiêu đề           | `TextLink`                                                                              |
| Nút chính trang công khai              | `Button size="xl"`; nút viền xanh `variant="outline"`                                   |
| Ô nhập                                 | `Input`, `Textarea`, `NativeSelect` (`variant="plain"` khi ô nằm trong khung form)      |
| Bộ lọc dạng nút tròn                   | `Chip`, `ChipGroup` (`asChild` + `Link` khi bộ lọc nằm trên URL)                        |
| Chọn số khách                          | `QuantityStepper`                                                                       |
| Thẻ có ảnh (tour, bài viết, điểm đến)  | `MediaCard`, `MediaCardTitle`, `MediaCardFooter`                                        |
| Ô ảnh dọc có chữ trên nền tối          | `OverlayTile`                                                                           |
| Hàng kết quả rộng (ảnh, nội dung, giá) | `ListRow`                                                                               |
| Ảnh minh hoạ khi chưa có ảnh thật      | `Scene` (`destinationId`, `variant`, `uid` duy nhất trên trang)                         |
| Nhãn trên ảnh, dòng thông tin phụ      | `Tag`, `MetaList`                                                                       |
| Giá, tổng tiền                         | `Price` (`from`, `size`), `PriceTotal`                                                  |
| Số chỗ còn                             | `SeatAvailability` (≤ `LOW_SEATS` thì tô màu cảnh báo và đậm chữ)                       |
| Logo tạm của công ty, dấu đã xác minh  | `Monogram`, `VerifiedBadge`                                                             |
| Bảng thông số, tóm tắt đơn             | `FactGrid`, `KeyValueList`                                                              |
| Lịch trình theo ngày                   | `Timeline`                                                                              |
| Tiến độ đặt chỗ                        | `StatusSteps`                                                                           |
| Hộp đặt chỗ, khung lọc, vé             | `Panel` (`sticky`, `elevated`) + `PanelHeader`, `PanelMedia`, `PanelBody` (`divider`)   |
| Lời mời, lưu ý cần làm                 | `Callout` (`tone="tint"` hoặc `"warning"`)                                              |
| Danh sách rỗng, trang không có         | `EmptyState boxed`                                                                      |

Chưa tách vì mới một màn hình dùng (làm trong feature, chuyển xuống đây khi có nơi thứ hai): lưới ảnh của trang chi tiết tour, danh sách bao gồm/không bao gồm, ba bước đặt tour ở trang chủ, khung bài viết.

- Hook dùng React Compiler lint: không đọc `ref.current` khi render, không `setState` đồng bộ trong `useEffect` (dùng `useEffectEvent` hoặc tính lại khi render).
