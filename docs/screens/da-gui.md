# Đã gửi yêu cầu

Giúp khách lưu bằng chứng đã gửi và biết khi nào nhà tổ chức liên hệ.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#da-gui).

Chưa có route xác nhận riêng. Luồng tạo trong repo hiện quay về danh sách đặt chỗ.

## Bố cục và component

Mã đặt chỗ ở đầu, tóm tắt chuyến, tiến trình bốn bước, điện thoại nhận cuộc gọi, hotline, thời hạn giữ và hai lối đi tiếp: tra cứu hoặc xem tour khác.

Thành phần liên quan: `StatusSteps`, `Panel`, `Callout`, `TextLink`.

## Hành vi và nghiệp vụ

Bốn bước mẫu lần lượt là đã gửi, công ty xác nhận, đã chuyển khoản, nhận vé QR. Lần gửi đầu chỉ ở bước một. Prototype thông báo công ty gọi trong 2 giờ làm việc, giữ chỗ đến 24 giờ sau khi xác nhận. Các mốc này cần khớp cam kết vận hành khi triển khai.

## Tình huống nghiệm thu

Sau khi gửi, mã tra được với đúng số điện thoại. Mở màn khi chưa có yêu cầu thì prototype quay về danh sách tour. Đề xuất thêm thao tác sao chép mã.

[Mục lục màn hình](README.md)
