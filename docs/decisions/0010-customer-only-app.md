# 0010. App chỉ phục vụ khách (`customer`), không có state client toàn cục

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-09

## Bối cảnh

Nhân viên, đại lý, doanh nghiệp và cơ quan quản lý dùng một app admin riêng, chung backend. App này chỉ dành cho khách du lịch.

## Quyết định

- Chỉ có role `customer`. Quyền chi tiết (`booking:create`…) vẫn lấy từ `GET /me`, kèm `usePermission` và `<Can>` để ẩn nút, phòng khi backend tách quyền cho khách sau này.
- Không làm màn hình quản trị, duyệt, báo cáo ở đây.
- Dữ liệu server do TanStack Query quản lý, trạng thái danh sách nằm trên URL, form nằm trong React Hook Form. Không cài Zustand vì chưa có state client nào cần chia sẻ.

## Hệ quả

- Yêu cầu dạng "thêm màn hình cho nhân viên/đại lý" thuộc app admin, không làm ở đây.
- Khi có state client thật sự dùng chung (giỏ hàng nhiều dịch vụ, so sánh tour), cài Zustand và để store trong feature hoặc `shared`. Không đưa dữ liệu API vào store.

## Khi nào xem lại

Khi khách có nhiều loại tài khoản (cá nhân, doanh nghiệp đặt hộ) hoặc cần giỏ hàng nhiều bước.
