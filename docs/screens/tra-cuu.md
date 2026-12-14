# Tra cứu đặt chỗ

Cho khách tra tình trạng chuyến mà không cần đăng nhập.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#tra-cuu).

Chưa có route tra cứu bằng mã và điện thoại. Nút tra cứu trong header repo dẫn tới danh sách tài khoản.

## Bố cục và component

Hai trường mã, số điện thoại và nút tra cứu. Kết quả gồm phiếu chuyến, các bước trạng thái, hướng dẫn theo bước và hotline của đơn vị.

Thành phần liên quan: `TextField`, `StatusSteps`, `Panel`, `Callout`.

## Hành vi và nghiệp vụ

Cần khớp đồng thời mã và điện thoại. Thiếu trường thì nhắc nhập đủ; sai cặp thì báo không tìm thấy. Sau khi đơn vị xác nhận mới hiển thị hướng dẫn chuyển khoản. Đổi ngày hoặc hủy qua đơn vị tổ chức.

## Tình huống nghiệm thu

Tra một cặp hợp lệ rồi đổi sang số khác. Xóa kết quả cũ khi không khớp. Kiểm tra hướng dẫn chuyển khoản và liên hệ đúng theo trạng thái và đơn vị.

[Mục lục màn hình](README.md)
