# Tour theo điểm đến

Từ một điểm đến đã chọn, tìm chuyến phù hợp mà vẫn giữ ngữ cảnh địa phương.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#dd-sapa).

Route `/{locale}/destinations/[id]`. Khối giới thiệu theo địa danh nằm trên bộ lọc và danh sách dùng chung với trang Tour. Điểm đến được cố định bởi route. Xóa điều kiện, đổi thứ tự hoặc phân trang vẫn giữ địa danh. Phần giới thiệu chỉ đọc từ backend theo `slug` trên URL (`GET /api/v1/destinations/{slug}`), không còn dữ liệu mẫu; danh sách tour vẫn từ dữ liệu mẫu theo id điểm đến, nên `slug` phải trùng id mẫu (ADR 0013, [ADR đầy đủ](../decisions/0013-backend-customer-api-incremental.md)).

## Bố cục và component

Đầu trang có breadcrumb về danh mục, tên vùng, tiêu đề Tour theo địa danh, đoạn giới thiệu và ảnh ngang. Dưới đó là bộ lọc, số kết quả và danh sách như màn Tất cả tour.

Thành phần liên quan: `DirectoryDetail`, `ToursListPage`, `TourSearchForm`, `TourCard`.

## Hành vi và nghiệp vụ

Slug không có ở backend thì trang không tìm thấy (404). Backend lỗi hoặc không phản hồi thì báo lỗi, không hiện giới thiệu trống. Khởi tạo điều kiện điểm đến từ địa danh đang xem. Giá, thời lượng và tháng tiếp tục thu hẹp tập tour. Khi thay đổi điểm đến, tiêu đề và danh sách phải cùng phản ánh lựa chọn.

Bộ lọc tháng và giá áp dụng lên từng lịch mở của đúng điểm đến. Thẻ kết quả mang ngày đang hiển thị sang chi tiết tour.

## Tình huống nghiệm thu

Mở từ danh mục rồi lọc theo tháng. Kiểm tra tất cả tour cùng địa danh và có đường bỏ bớt điều kiện khi rỗng. Mở một slug không có trong backend để thấy trang không tìm thấy (kể cả slug có tour mẫu, ví dụ `hoian`, khi backend chưa có điểm đến này); tắt backend hoặc để backend không phản hồi để thấy trang báo lỗi.

[Mục lục màn hình](README.md)
