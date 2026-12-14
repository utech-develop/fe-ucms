# Chi tiết bài cẩm nang

Giúp đọc nội dung về một địa danh rồi tìm chuyến liên quan.

## Phạm vi

Mẫu điều hướng trong prototype `#bai-{id}`.

Route `/{locale}/guides/[id]`. Bài mẫu đã có đoạn dẫn và nội dung đọc theo địa danh. Cuối bài hiển thị các tour của đúng điểm đến. Mã không tồn tại có liên kết quay về cẩm nang.

## Bố cục và component

Breadcrumb, tiêu đề, ngày đăng, thời gian đọc, địa danh, hình ngang, đoạn dẫn, thân bài một cột và tour liên quan cuối bài. Prototype dành thân bài cho nội dung CMS, cỡ chữ mẫu 17 px và dòng dưới 70 ký tự.

Thành phần liên quan: `DirectoryDetail`, `Breadcrumb`, `Scene`, `UpcomingTourCard`.

## Hành vi và nghiệp vụ

Lọc tour liên quan theo mã địa danh của bài. Nếu chưa có tour, hiện thông báo. Mã bài không tồn tại dẫn đến màn không tìm thấy.

## Tình huống nghiệm thu

Thử bài có tour và bài chưa có tour. Kiểm tra không xuất hiện tour sai địa danh và việc đọc đoạn văn dài, ảnh, mẹo trên điện thoại.

[Mục lục màn hình](README.md)
