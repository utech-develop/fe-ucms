# 0009. Tiếng Việt không tiền tố URL, tiếng Anh `/en`

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-09

## Bối cảnh

Khách chủ yếu là người Việt, có cả khách quốc tế. Cần SEO cho cả hai ngôn ngữ, và link chia sẻ phải giữ được ngôn ngữ.

## Quyết định

- next-intl với `localePrefix: "as-needed"`: `vi` là mặc định, không có tiền tố URL; `en` dùng `/en/...`. Cấu hình ở `src/shared/i18n/routing.ts`.
- Chuỗi nằm trong `src/locales/vi.json`, `en.json`, cùng bộ khoá và cùng tham số ICU.
- `Link`, `useRouter`, `redirect` lấy từ `@/shared/i18n/navigation` (lint chặn bản của Next).
- Metadata có `alternates` theo ngôn ngữ.

## Hệ quả

- Điều hướng bằng `next/link` hoặc `useRouter` của Next sẽ mất `/en`; lint chặn.
- Khách lần đầu vào trang không có tiền tố được chuyển theo `Accept-Language` của trình duyệt (khách có trình duyệt tiếng Anh sẽ sang `/en`).
- `callbackUrl` sau đăng nhập giữ nguyên tiền tố ngôn ngữ.

## Khi nào xem lại

Khi thêm ngôn ngữ thứ ba, hoặc khi cần URL dịch theo ngôn ngữ (ví dụ `/en/tours` và `/vi/tour`): dùng `pathnames` của next-intl.
