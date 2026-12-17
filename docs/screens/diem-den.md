# Danh mục điểm đến

Chọn địa phương dựa vào cảnh quan, vùng và số tour có thể tham khảo.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#diem-den).

Route `/{locale}/destinations`. Lưới thẻ hiển thị phần giới thiệu và số tour theo đúng mã địa danh. Danh sách và phần giới thiệu chỉ đọc từ backend (`GET /api/v1/destinations`), không còn dữ liệu mẫu; số tour vẫn đếm từ tour mẫu theo `slug`. Xem [ADR 0013](../decisions/0013-backend-customer-api-incremental.md).

## Bố cục và component

Lưới thẻ gồm hình đại diện, tên địa danh, vùng, số tour và lời giới thiệu. Cả thẻ là lối vào danh sách tour theo địa phương.

Thành phần liên quan: `DirectoryPage`, `MediaCard`, `Scene`.

## Hành vi và nghiệp vụ

Đếm tour theo mã điểm đến. Mỗi thẻ giữ cùng mã khi điều hướng sang trang địa phương, kể cả khi hai địa danh cùng vùng. Khi bật backend, mã trên thẻ là `slug` của backend, còn số tour vẫn đếm theo tour mẫu nên `slug` phải trùng mã mẫu (ADR 0013). Thứ tự theo `sortOrder`, rồi theo tên. Danh sách rỗng hiện trạng thái trống với chuỗi "Chưa có nội dung để hiển thị." thay vì lưới trống. Backend lỗi hoặc không phản hồi thì báo lỗi, không hiện trống.

## Tình huống nghiệm thu

Chọn một thẻ và kiểm tra tên địa danh, số tour cùng tập kết quả ở màn kế tiếp; tên vẫn đọc được khi phủ trên vùng ảnh sáng. Backend chưa có dữ liệu: trang hiện trạng thái trống, không lỗi và không lẫn điểm đến mẫu. Backend không phản hồi: trang báo lỗi, không hiện trống.

[Mục lục màn hình](README.md)
