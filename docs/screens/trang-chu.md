# Trang chủ

Giúp khách có kế hoạch tìm ngay một chuyến và khách chưa quyết định khám phá theo địa danh.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#trang-chu).

Route `/{locale}`, feature `home`, trang `HomePage`. Thẻ địa danh, tour, bài cẩm nang và doanh nghiệp đều dẫn đến trang tương ứng. Khối bản đồ dẫn đến /explore. Header thu gọn nhãn tra cứu trên điện thoại. Khối điểm đến và khối cẩm nang chỉ đọc từ backend, không còn dữ liệu mẫu (ADR 0013, [ADR đầy đủ](../decisions/0013-backend-customer-api-incremental.md)). Tour sắp đi, đơn vị lữ hành và bản đồ vẫn dữ liệu mẫu.

## Bố cục và component

Hero phong cảnh và thanh tìm kiếm ở đầu. Tiếp theo là ô điểm đến, tour sắp đi, ba bước giữ chỗ, bản đồ khám phá, bài cẩm nang và đơn vị lữ hành.

Thành phần liên quan: `HeroSearchForm`, `SearchableSelect`, `NativeSelect`, `OverlayTile`, `UpcomingTourCard`, `PostCard`, `OperatorCard`, `Section`, `Scene`.

## Hành vi và nghiệp vụ

Điểm đến, tháng và thời lượng đều cho phép để mở. Khi tìm, mang điều kiện sang danh sách. Ô địa danh đưa đến tour của đúng nơi. Bấm thẻ tour sắp đi để mở trang chi tiết của tour đó. Thẻ tour sắp đi cho biết lịch, giá và số chỗ của chuyến. Khi bật backend, khối điểm đến hoặc cẩm nang rỗng thì ẩn khối đó. Khối nào lỗi thì ẩn khối đó, các khối còn lại vẫn hiện.

Ô tìm kiếm có toàn bộ điểm đến trong catalog. Lưới phổ biến hiển thị tối đa sáu điểm. Khối sắp khởi hành chỉ lấy các chuyến còn chỗ và đủ thời hạn đặt trước ba ngày, theo ngày gần nhất. Thẻ ghi giá người lớn của chính ngày đó.

## Tình huống nghiệm thu

Chọn một địa danh và tháng rồi tìm; danh sách phải phản ánh cả hai. Kiểm tra thanh tìm kiếm xếp dọc trên điện thoại và CTA vẫn đọc được trên nền minh họa. Khi backend rỗng: khối điểm đến và cẩm nang ẩn, tour sắp đi vẫn hiện. Khi backend không phản hồi: trang vẫn dựng, khối lỗi bị ẩn.

[Mục lục màn hình](README.md)
