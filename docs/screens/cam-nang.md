# Danh sách cẩm nang

Chọn bài theo nhu cầu tìm hiểu trước khi đi.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#cam-nang).

Route `/{locale}/guides`. Các chip chuyên mục là liên kết GET chia sẻ được. Thẻ mở bài qua mã bài viết; khi bật backend, mã đó là `slug`. Danh sách chỉ đọc từ backend (`GET /api/v1/guides`), không còn dữ liệu mẫu (ADR 0013, [ADR đầy đủ](../decisions/0013-backend-customer-api-incremental.md)).

## Bố cục và component

Tiêu đề, nhóm chip chuyên mục và lưới bài. Thẻ có hình, chuyên mục, tiêu đề, tóm tắt, ngày đăng và số phút đọc.

Thành phần liên quan: `DirectoryPage`, `Chip`, `PostCard`.

## Hành vi và nghiệp vụ

Mặc định hiển thị tất cả. Khi chọn chuyên mục chỉ lấy bài thuộc chuyên mục đó; nhấn thẻ mở đúng bài. Bài sắp mới nhất trước. Danh sách chuyên mục suy ra từ các bài đang có, không gọi endpoint chuyên mục riêng. Ngày đăng theo múi giờ Asia/Ho_Chi_Minh. Danh sách rỗng, hoặc kết quả lọc rỗng, hiện trạng thái trống với chuỗi "Chưa có nội dung để hiển thị." thay vì lưới trống. Backend lỗi thì báo lỗi.

## Tình huống nghiệm thu

Đổi chuyên mục rồi quay về tất cả; kiểm tra nhãn đang chọn, số bài hiển thị và đích đến của từng thẻ. Backend chưa có bài: trang hiện trạng thái trống, không lỗi và không lẫn bài mẫu. Với backend lỗi: trang báo lỗi.

[Mục lục màn hình](README.md)
