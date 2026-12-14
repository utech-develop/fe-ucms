# Tour theo điểm đến

Từ một điểm đến đã chọn, tìm chuyến phù hợp mà vẫn giữ ngữ cảnh địa phương.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#dd-sapa).

Repo hỗ trợ điều kiện `destination` trên `/tours`; chưa có trang giới thiệu địa phương riêng.

## Bố cục và component

Đầu trang có breadcrumb về danh mục, tên vùng, tiêu đề Tour theo địa danh, đoạn giới thiệu và ảnh ngang. Dưới đó là bộ lọc, số kết quả và danh sách như màn Tất cả tour.

Thành phần liên quan: `Breadcrumb`, `Scene`, `TourSearchForm`, `TourSort`, `TourCard`, `Price`, `SeatAvailability`.

## Hành vi và nghiệp vụ

Khởi tạo điều kiện điểm đến từ địa danh đang xem. Giá, thời lượng và tháng tiếp tục thu hẹp tập tour. Khi thay đổi điểm đến, tiêu đề và danh sách phải cùng phản ánh lựa chọn.

## Tình huống nghiệm thu

Mở từ danh mục rồi lọc theo tháng. Kiểm tra tất cả tour cùng địa danh và có đường bỏ bớt điều kiện khi rỗng.

[Mục lục màn hình](README.md)
