# Gửi yêu cầu giữ chỗ

Thu liên hệ để đúng công ty xác nhận chuyến khách vừa chọn.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#dat-cho).

Route gần nhất `/{locale}/account/bookings/new` dùng `BookingForm` trong tài khoản. Từ chi tiết tour, form nhận mã tour, ngày khởi hành và số khách qua URL, kể cả sau đăng nhập. Đơn giá được tính lại từ catalog theo ngày đã chọn; tạm tính gồm cả người lớn và trẻ em.

## Bố cục và component

Bên trái là liên kết quay lại tour, họ tên, điện thoại, email, ghi chú, checkbox đồng ý và nút gửi. Phiếu bên cạnh ghi tour, ngày, đơn vị, số lượng × đơn giá từng nhóm và tạm tính.

Thành phần liên quan: `BookingForm`, `TextField`, `TextareaField`, `Panel`, `Price`, `Callout`.

## Hành vi và nghiệp vụ

Prototype cho phép khách vãng lai gửi. Điền sẵn dữ liệu đã có nếu đăng nhập. Bắt buộc tên, số điện thoại 10 chữ số bắt đầu bằng 0 và đồng ý chia sẻ cho đơn vị được nêu tên. Email và ghi chú tùy chọn; kiểm tra định dạng email khi có nhập. Gửi thành công tạo mã và khởi tạo trạng thái đã gửi.

## Tình huống nghiệm thu

Với thông tin sai, hiển thị lỗi ở đúng trường và giữ dữ liệu đã nhập. Với dữ liệu hợp lệ, màn thành công phải hiển thị mã của đúng yêu cầu và giữ nguyên ngày, số khách.

[Mục lục màn hình](README.md)
