# Hồ sơ đơn vị lữ hành

Kiểm tra nhà tổ chức trước khi chọn tour hoặc liên hệ.

## Phạm vi

Mẫu điều hướng trong prototype `#dn-{id}`.

Route `/{locale}/operators/[id]`. Hồ sơ mở từ thẻ doanh nghiệp và chi tiết tour. Hotline bấm gọi, năm hoạt động và tour đang mở lấy theo cùng mã đơn vị.

## Bố cục và component

Biểu trưng lớn, tên, thành phố, năm bắt đầu hoạt động, huy hiệu, hotline, đoạn giới thiệu và danh sách tour của doanh nghiệp.

Thành phần liên quan: `DirectoryDetail`, `Monogram`, `VerifiedBadge`, `UpcomingTourCard`.

## Hành vi và nghiệp vụ

Mã doanh nghiệp quyết định hồ sơ, hotline và tập tour; khách có thể tới từ thẻ công ty hoặc chi tiết tour. Mã không tồn tại dùng màn không tìm thấy.

Thẻ tour liên quan hiển thị ngày còn nhận đặt và đơn giá tương ứng. Bấm thẻ để mở đúng tour của đơn vị với ngày đó.

## Tình huống nghiệm thu

Mở từ một tour và đối chiếu tên nhà tổ chức; tất cả tour đề xuất phải thuộc cùng công ty.

[Mục lục màn hình](README.md)
