# Trang chủ

Giúp khách có kế hoạch tìm ngay một chuyến và khách chưa quyết định khám phá theo địa danh.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#trang-chu).

Route `/{locale}`, feature `home`, trang `HomePage`. Thẻ địa danh, tour, bài cẩm nang và doanh nghiệp đều dẫn đến trang tương ứng. Khối bản đồ dẫn đến /explore. Header thu gọn nhãn tra cứu trên điện thoại.

## Bố cục và component

Hero phong cảnh và thanh tìm kiếm ở đầu. Tiếp theo là ô điểm đến, tour sắp đi, ba bước giữ chỗ, bản đồ khám phá, bài cẩm nang và đơn vị lữ hành.

Thành phần liên quan: `HeroSearchForm`, `SearchableSelect`, `NativeSelect`, `OverlayTile`, `UpcomingTourCard`, `PostCard`, `OperatorCard`, `Section`, `Scene`.

## Hành vi và nghiệp vụ

Điểm đến, tháng và thời lượng đều cho phép để mở. Khi tìm, mang điều kiện sang danh sách. Ô địa danh đưa đến tour của đúng nơi. Bấm thẻ tour sắp đi để mở trang chi tiết của tour đó. Thẻ tour sắp đi cho biết lịch, giá và số chỗ của chuyến.

Ô tìm kiếm có toàn bộ điểm đến trong catalog. Lưới phổ biến hiển thị tối đa sáu điểm. Khối sắp khởi hành chỉ lấy các chuyến còn chỗ và đủ thời hạn đặt trước ba ngày, theo ngày gần nhất. Thẻ ghi giá người lớn của chính ngày đó.

## Tình huống nghiệm thu

Chọn một địa danh và tháng rồi tìm; danh sách phải phản ánh cả hai. Kiểm tra thanh tìm kiếm xếp dọc trên điện thoại và CTA vẫn đọc được trên nền minh họa.

[Mục lục màn hình](README.md)
