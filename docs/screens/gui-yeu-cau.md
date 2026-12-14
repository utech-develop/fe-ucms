# Gửi yêu cầu giữ chỗ

Thu liên hệ để đúng công ty xác nhận chuyến khách vừa chọn.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#dat-cho).

Route `/{locale}/bookings/request`. Khách vãng lai gửi được yêu cầu từ chi tiết tour. Server đọc mã tour, ngày, số khách và tính lại đơn giá từ catalog. API mẫu kiểm tra lại ngày và sức chứa khi gửi. Người đã đăng nhập được điền trước liên hệ; phiếu tóm tắt xuất hiện trước form trên màn nhỏ. Form tạo/sửa trong tài khoản vẫn dùng route riêng.

## Bố cục và component

Bên trái là liên kết quay lại tour, họ tên, điện thoại, email, ghi chú, checkbox đồng ý và nút gửi. Phiếu bên cạnh ghi tour, ngày, đơn vị, số lượng × đơn giá từng nhóm và tạm tính.

Thành phần liên quan: `ReservationRequest`, `TextField`, `TextareaField`, `ReservationContactForm`, `KeyValueList`, `PriceTotal`.

## Hành vi và nghiệp vụ

Prototype cho phép khách vãng lai gửi. Điền sẵn dữ liệu đã có nếu đăng nhập. Bắt buộc tên, số điện thoại 10 chữ số bắt đầu bằng 0 và đồng ý chia sẻ cho đơn vị được nêu tên. Email và ghi chú tùy chọn; kiểm tra định dạng email khi có nhập. Gửi thành công tạo mã và khởi tạo trạng thái đã gửi.

Liên kết về chi tiết giữ ngày đang xem. Đăng nhập từ thanh đầu trang đưa khách trở lại đúng tour, ngày và số khách trong yêu cầu.

## Tình huống nghiệm thu

Với thông tin sai, hiển thị lỗi ở đúng trường và giữ dữ liệu đã nhập. Với dữ liệu hợp lệ, màn thành công phải hiển thị mã của đúng yêu cầu và giữ nguyên ngày, số khách.

[Mục lục màn hình](README.md)
