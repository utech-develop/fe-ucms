# Danh sách đơn vị lữ hành

Giúp khách tìm đúng công ty và hiểu ý nghĩa của dấu xác minh.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#doanh-nghiep).

Route `/{locale}/operators`. Liệt kê đơn vị từ catalog cùng địa bàn, số tour và trạng thái xác minh. Nhấn thẻ để mở hồ sơ.

## Bố cục và component

Lời giới thiệu về kiểm tra giấy phép, lưới doanh nghiệp với biểu trưng, tên, địa bàn, số tour và huy hiệu. Cuối trang có khối giới thiệu cho doanh nghiệp muốn tham gia.

Thành phần liên quan: `DirectoryPage`, `OperatorCard`, `VerifiedBadge`.

## Hành vi và nghiệp vụ

Chọn công ty để xem hồ sơ. Huy hiệu gắn với xác minh của đơn vị, số tour đếm theo nhà tổ chức. Khối mời doanh nghiệp chỉ là điểm giới thiệu, nghiệp vụ quản trị thuộc app admin.

## Tình huống nghiệm thu

Đối chiếu số tour trên thẻ với hồ sơ công ty. Dùng chữ mô tả xác minh bên cạnh biểu tượng và chỉ hiện khi có dữ liệu phù hợp.

[Mục lục màn hình](README.md)
