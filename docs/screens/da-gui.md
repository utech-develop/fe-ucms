# Đã gửi yêu cầu

Giúp khách lưu bằng chứng đã gửi và biết khi nào nhà tổ chức liên hệ.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#da-gui).

Route `/{locale}/bookings/sent`. Hiển thị phiếu của lần gửi thành công gần nhất trong bộ nhớ tab, có nút sao chép mã, bước hiện tại, số liên hệ đã che và hotline. Mở lại sau khi tải lại trang sẽ hiện form tra cứu.

## Bố cục và component

Mã đặt chỗ ở đầu, tóm tắt chuyến, tiến trình bốn bước, điện thoại nhận cuộc gọi, hotline, thời hạn giữ và hai lối đi tiếp: tra cứu hoặc xem tour khác.

Thành phần liên quan: `SentPage`, `Ticket`, `StatusSteps`.

## Hành vi và nghiệp vụ

Bốn bước mẫu lần lượt là đã gửi, công ty xác nhận, đã chuyển khoản, nhận vé QR. Lần gửi đầu chỉ ở bước một. Prototype thông báo công ty gọi trong 2 giờ làm việc, giữ chỗ đến 24 giờ sau khi xác nhận. Các mốc này cần khớp cam kết vận hành khi triển khai.

Ở bước đã chuyển khoản, phiếu cho biết đơn vị tổ chức gửi vé QR qua tin nhắn hai ngày trước ngày đi theo kịch bản mẫu. Trở lại phiếu sau khi hủy trong cùng phiên hiển thị trạng thái mới.

## Tình huống nghiệm thu

Sau khi gửi, mã tra được với đúng số điện thoại. Mở màn khi chưa có phiếu trong tab thì tra cứu được ngay. Sao chép mã, kiểm tra phản hồi thành công và thử nhập mã ở màn tra cứu.

[Mục lục màn hình](README.md)
