# Tour theo điểm đến

Từ một điểm đến đã chọn, tìm chuyến phù hợp mà vẫn giữ ngữ cảnh địa phương.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#dd-sapa).

Route `/{locale}/destinations/[id]`. Khối giới thiệu theo địa danh nằm trên bộ lọc và danh sách dùng chung với trang Tour. Điểm đến được cố định bởi route. Xóa điều kiện, đổi thứ tự hoặc phân trang vẫn giữ địa danh.

## Bố cục và component

Đầu trang có breadcrumb về danh mục, tên vùng, tiêu đề Tour theo địa danh, đoạn giới thiệu và ảnh ngang. Dưới đó là bộ lọc, số kết quả và danh sách như màn Tất cả tour.

Thành phần liên quan: `DirectoryDetail`, `ToursListPage`, `TourSearchForm`, `TourCard`.

## Hành vi và nghiệp vụ

Khởi tạo điều kiện điểm đến từ địa danh đang xem. Giá, thời lượng và tháng tiếp tục thu hẹp tập tour. Khi thay đổi điểm đến, tiêu đề và danh sách phải cùng phản ánh lựa chọn.

Bộ lọc tháng và giá áp dụng lên từng lịch mở của đúng điểm đến. Thẻ kết quả mang ngày đang hiển thị sang chi tiết tour.

## Tình huống nghiệm thu

Mở từ danh mục rồi lọc theo tháng. Kiểm tra tất cả tour cùng địa danh và có đường bỏ bớt điều kiện khi rỗng.

[Mục lục màn hình](README.md)
