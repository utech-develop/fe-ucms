# Chuyến đi của tôi

Khách đã đăng nhập tìm lại các yêu cầu và mở chi tiết mà không phải nhớ mã.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#cua-toi).

Route `/{locale}/account/bookings`. Chỉ dành cho tài khoản khách demo. Mặc định dùng thẻ chuyến, hỗ trợ lọc, phân trang và chuyển sang bảng quản lý. Bấm vào thẻ hoặc mã trong bảng để mở phiếu tại /account/bookings/[id]. Yêu cầu gửi với tư cách khách vãng lai được tra bằng mã và điện thoại, lưu riêng với danh sách tài khoản.

## Bố cục và component

Thẻ chuyến hiển thị trạng thái, tên tour, mã, ngày, số người và lối mở phiếu. Khách chuyển sang bảng khi cần sắp xếp, sửa hoặc hủy yêu cầu đang chờ.

Thành phần liên quan: `BookingsListPage`, `MyTripPage`, `BookingStatusBadge`, `BookingsTable`, `Ticket`.

## Hành vi và nghiệp vụ

Prototype đối chiếu điện thoại của người dùng với số đã gửi yêu cầu. Chưa đăng nhập thì mở đăng nhập và quay lại. Thiếu số thì mời bổ sung; có số nhưng chưa có chuyến thì mời tìm tour. Khi triển khai, quyền đọc đặt chỗ phải do lớp dữ liệu xác định.

Hủy yêu cầu đang chờ chuyển trạng thái sang đã hủy. Mã vẫn mở được từ bảng, thẻ chuyến và màn tra cứu. Khi tạo hoặc đổi chuyến, chọn lịch đang mở và đoàn không vượt số chỗ. Với phiếu cũ có ngày ngoài catalog, khách vẫn sửa được liên hệ khi giữ nguyên tour, lịch và số khách.

## Tình huống nghiệm thu

Kiểm tra chặn truy cập khi chưa đăng nhập, chuyển giữa thẻ và bảng, lọc rỗng, mở phiếu từ cùng một mã. Yêu cầu mới gửi khi đăng nhập xuất hiện trong danh sách; số điện thoại trùng với một yêu cầu vãng lai không tự cấp quyền truy cập.

[Mục lục màn hình](README.md)
