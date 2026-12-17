# Quyết định kiến trúc (ADR)

Mỗi file ghi một quyết định: vì sao chọn, đổi lại thì mất gì, khi nào nên xem lại. Đọc file liên quan trước khi đề xuất "sửa" những chỗ trông như sai.

| #                                                | Quyết định                                                         | Trạng thái                            |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------- |
| [0001](0001-bff-and-httponly-session.md)         | Trình duyệt gọi API qua BFF, token chỉ nằm trong cookie httpOnly   | Thay bởi 0012                         |
| [0002](0002-next-auth-v4.md)                     | Dùng next-auth v4 thay vì Auth.js v5                               | Đã chấp nhận                          |
| [0003](0003-nonce-csp-dynamic-rendering.md)      | CSP dùng nonce, render động, chưa bật Cache Components             | Đã chấp nhận                          |
| [0004](0004-proxy-next-intl-headers.md)          | `proxy.ts` gọi next-intl với request gốc rồi chèn header           | Đã chấp nhận                          |
| [0005](0005-eslint9-typescript6.md)              | Giữ ESLint 9 và TypeScript 6                                       | Đã chấp nhận                          |
| [0006](0006-backend-adapter.md)                  | Mọi quy ước backend nằm trong một adapter                          | Thay bởi 0012                         |
| [0007](0007-msw-backend-transport.md)            | Mock MSW cắm vào server qua backend transport                      | Thay bởi 0012                         |
| [0008](0008-feature-boundaries.md)               | Chia theo feature, lint chặn import chéo                           | Đã chấp nhận                          |
| [0009](0009-locale-routing.md)                   | Tiếng Việt không tiền tố URL, tiếng Anh `/en`                      | Đã chấp nhận                          |
| [0010](0010-customer-only-app.md)                | App chỉ phục vụ khách (`customer`), không có state client toàn cục | Đã chấp nhận                          |
| [0011](0011-auth-providers.md)                   | Gỡ Keycloak SSO và định hướng chuyển sang OAuth                    | Đã chấp nhận                          |
| [0012](0012-mock-data-no-bff.md)                 | Bỏ backend giả (MSW) và BFF, dùng dữ liệu mẫu trực tiếp            | Đã chấp nhận (một phần thay bởi 0013) |
| [0013](0013-backend-customer-api-incremental.md) | Nối backend theo từng phần; phần đã nối chỉ đọc từ backend         | Đã chấp nhận                          |

## Thêm quyết định mới

Sao chép mẫu dưới đây thành `NNNN-ten-ngan.md` (số tiếp theo), thêm một dòng vào bảng. Không sửa nội dung ADR cũ khi đổi ý: viết ADR mới và đổi trạng thái ADR cũ thành "Thay bởi NNNN".

```markdown
# NNNN. Tiêu đề

- Trạng thái: Đề xuất | Đã chấp nhận | Thay bởi NNNN
- Ngày: YYYY-MM-DD

## Bối cảnh

Vấn đề gì, ràng buộc gì.

## Quyết định

Chọn gì.

## Hệ quả

Được gì, mất gì, code nào phụ thuộc vào quyết định này.

## Khi nào xem lại

Điều kiện cụ thể khiến nên quyết định lại.
```
