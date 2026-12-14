# Tất cả tour

So sánh đồng thời ngân sách, lịch đi và nhà tổ chức trước khi mở chi tiết một tour.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#tour).

Route `/{locale}/tours`, feature `tours`. Bản repo dùng lưới `TourCard`, bộ lọc thu gọn trên mobile và phân trang; thẻ mở trang chi tiết theo mã tour. Trang địa danh dùng lại bộ lọc và phân trang, giữ điểm đến trong đường dẫn.

## Bố cục và component

Prototype đặt bộ lọc bên cạnh danh sách dạng dòng. Mỗi dòng có hình, loại tour, tên, nơi đi, thời lượng, phương tiện, đơn vị, lịch gần nhất, số chỗ và giá từ. Đầu danh sách có số kết quả và sắp xếp.

Thành phần liên quan: `TourSearchForm`, `TourSort`, `TourCard`, `ToursPagination`, `MediaCard`, `MetaList`, `Monogram`, `Price`, `SeatAvailability`, `EmptyState`.

## Hành vi và nghiệp vụ

Kết hợp điểm đến, thời lượng, khoảng giá mỗi người và tháng. Sắp xếp theo khởi hành sớm hoặc giá hai chiều. Xóa lọc để quay về toàn bộ kết quả. Trong prototype chọn một dòng sẽ mở chi tiết đúng tour.

Với mỗi tour, lấy ngày sớm nhất còn mở thỏa cả tháng và khoảng giá đang lọc. Giá và số chỗ trên thẻ thuộc cùng ngày. Sắp xếp giá dùng số tiền đang hiển thị. Khi mở thẻ, tham số `departure` đưa đúng lịch sang chi tiết.

## Tình huống nghiệm thu

Thử nhiều điều kiện đến khi hết kết quả, xóa lọc rồi đổi sắp xếp. Số kết quả và thứ tự phải khớp; giữ bộ lọc khi đổi trang trong repo. Ưu tiên để khách thấy tour đầu tiên sớm trên mobile.

[Mục lục màn hình](README.md)
