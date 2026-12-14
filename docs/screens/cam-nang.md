# Danh sách cẩm nang

Chọn bài theo nhu cầu tìm hiểu trước khi đi.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#cam-nang).

Route `/{locale}/guides`. Các chip chuyên mục là liên kết GET chia sẻ được. Thẻ mở bài qua mã bài viết.

## Bố cục và component

Tiêu đề, nhóm chip chuyên mục và lưới bài. Thẻ có hình, chuyên mục, tiêu đề, tóm tắt, ngày đăng và số phút đọc.

Thành phần liên quan: `DirectoryPage`, `Chip`, `PostCard`.

## Hành vi và nghiệp vụ

Mặc định hiển thị tất cả. Khi chọn chuyên mục chỉ lấy bài thuộc chuyên mục đó; nhấn thẻ mở đúng bài.

## Tình huống nghiệm thu

Đổi chuyên mục rồi quay về tất cả; kiểm tra nhãn đang chọn, số bài hiển thị và đích đến của từng thẻ.

[Mục lục màn hình](README.md)
