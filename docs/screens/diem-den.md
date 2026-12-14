# Danh mục điểm đến

Chọn địa phương dựa vào cảnh quan, vùng và số tour có thể tham khảo.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#diem-den).

Route `/{locale}/destinations`. Lưới thẻ đọc từ catalog, hiển thị phần giới thiệu và số tour theo đúng mã địa danh.

## Bố cục và component

Lưới thẻ gồm hình đại diện, tên địa danh, vùng, số tour và lời giới thiệu. Cả thẻ là lối vào danh sách tour theo địa phương.

Thành phần liên quan: `DirectoryPage`, `MediaCard`, `Scene`.

## Hành vi và nghiệp vụ

Đếm tour theo mã điểm đến. Mỗi thẻ giữ cùng mã khi điều hướng sang trang địa phương, kể cả khi hai địa danh cùng vùng.

## Tình huống nghiệm thu

Chọn một thẻ và kiểm tra tên địa danh, số tour cùng tập kết quả ở màn kế tiếp; tên vẫn đọc được khi phủ trên vùng ảnh sáng.

[Mục lục màn hình](README.md)
