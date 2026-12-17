# Chi tiết bài cẩm nang

Giúp đọc nội dung về một địa danh rồi tìm chuyến liên quan.

## Phạm vi

Mẫu điều hướng trong prototype `#bai-{id}`.

Route `/{locale}/guides/[id]`. Bài có đoạn dẫn và nội dung đọc theo địa danh. Bài chỉ đọc từ backend theo `slug` trên URL (`GET /api/v1/guides/{slug}`), không còn bài mẫu (ADR 0013, [ADR đầy đủ](../decisions/0013-backend-customer-api-incremental.md)). Cuối bài hiển thị các tour của đúng điểm đến. Mã không tồn tại có liên kết quay về cẩm nang.

## Bố cục và component

Breadcrumb, tiêu đề, ngày đăng, thời gian đọc, địa danh, hình ngang, đoạn dẫn, thân bài một cột và tour liên quan cuối bài. Prototype dành thân bài cho nội dung CMS, cỡ chữ mẫu 17 px và dòng dưới 70 ký tự.

Thành phần liên quan: `DirectoryDetail`, `Breadcrumb`, `Scene`, `UpcomingTourCard`.

## Hành vi và nghiệp vụ

Lọc tour liên quan theo mã địa danh của bài. Nếu chưa có tour, hiện thông báo. Mã bài không tồn tại dẫn đến màn không tìm thấy.

Đầu bài có tên điểm đến cạnh ngày đăng và thời lượng đọc. Bấm tên để mở danh sách tour tại đúng điểm đến của bài.

Nội dung là văn bản thuần: mỗi dòng thành một đoạn, không bao giờ chèn HTML. Thiếu thời lượng đọc thì ước lượng 200 từ mỗi phút, tối thiểu 1 phút. Thiếu tóm tắt thì lấy đoạn đầu. Bài không gắn điểm đến thì ẩn tên điểm đến và danh sách tour liên quan rỗng; bài thiếu chủ đề thì ẩn nhãn chủ đề. Slug không có ở backend thì báo không tìm thấy; backend lỗi thì báo lỗi, không báo không tìm thấy.

## Tình huống nghiệm thu

Thử bài có tour và bài chưa có tour. Kiểm tra không xuất hiện tour sai địa danh và việc đọc đoạn văn dài, ảnh, mẹo trên điện thoại. Thử thêm: bài không gắn điểm đến (không hiện tên điểm đến, tour liên quan rỗng); bài có nội dung chứa thẻ HTML (hiện thành chữ nguyên văn); slug sai (trang không tìm thấy).

[Mục lục màn hình](README.md)
