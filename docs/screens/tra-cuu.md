# Tra cứu đặt chỗ

Cho khách tra tình trạng chuyến mà không cần đăng nhập.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#tra-cuu).

Route `/{locale}/bookings/lookup`. Header và footer dẫn đến tra cứu công khai. Cần khớp cả mã và điện thoại; mã được chuẩn hóa chữ hoa. Ví dụ OVN-1002 ở bước xác nhận, OVN-1006 đã đặt cọc. Số thử cho cả hai là 0912345678. Đổi trường nhập sẽ xóa kết quả cũ.

## Bố cục và component

Hai trường mã, số điện thoại và nút tra cứu. Kết quả gồm phiếu chuyến, các bước trạng thái, hướng dẫn theo bước và hotline của đơn vị.

Thành phần liên quan: `LookupPage`, `Ticket`, `StatusSteps`.

## Hành vi và nghiệp vụ

Cần khớp đồng thời mã và điện thoại. Thiếu trường thì nhắc nhập đủ; sai cặp thì báo không tìm thấy. Sau khi đơn vị xác nhận mới hiển thị hướng dẫn chuyển khoản. Đổi ngày hoặc hủy qua đơn vị tổ chức.

Hủy yêu cầu giữ nguyên mã và số điện thoại tra cứu. Phiếu đã hủy hiển thị trạng thái kết thúc thay cho các bước đang xử lý.

## Tình huống nghiệm thu

Tra một cặp hợp lệ rồi đổi sang số khác. Xóa kết quả cũ khi không khớp. Kiểm tra hướng dẫn chuyển khoản và liên hệ đúng theo trạng thái và đơn vị.

[Mục lục màn hình](README.md)
