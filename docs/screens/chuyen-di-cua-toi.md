# Chuyến đi của tôi

Khách đã đăng nhập tìm lại các yêu cầu và mở chi tiết mà không phải nhớ mã.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#cua-toi).

Route gần nhất `/{locale}/account/bookings`. Repo có `BookingsTable`, bộ lọc và hành động sửa/xóa theo điều kiện của feature `bookings`.

## Bố cục và component

Danh sách từng chuyến có hình tour, mã, ngày, số người lớn/trẻ em, trạng thái và liên kết chi tiết. Trạng thái trống có hành động tìm tour hoặc bổ sung điện thoại.

Thành phần liên quan: `ListRow`, `Scene`, `BookingsTable`, `BookingFilters`, `BookingStatusBadge`, `EmptyState`.

## Hành vi và nghiệp vụ

Prototype đối chiếu điện thoại của người dùng với số đã gửi yêu cầu. Chưa đăng nhập thì mở đăng nhập và quay lại. Thiếu số thì mời bổ sung; có số nhưng chưa có chuyến thì mời tìm tour. Khi triển khai, quyền đọc đặt chỗ phải do lớp dữ liệu xác định.

## Tình huống nghiệm thu

Kiểm tra riêng bốn trường hợp chưa đăng nhập, thiếu số, chưa có chuyến và có nhiều chuyến. Chọn chi tiết phải mở đúng mã. Che dữ liệu cá nhân hiển thị trong danh sách theo quy tắc repo.

[Mục lục màn hình](README.md)
