# Bản đồ khám phá

Ghi nhận những nơi khách đã đến và gợi ý tour tại địa điểm đang chọn.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#ban-do).

Chưa có route bản đồ.

## Bố cục và component

Bản đồ Việt Nam có điểm tương tác; bên cạnh là tiến trình, nhân vật, thứ hạng, nút GPS và thông tin địa điểm. Danh sách theo miền giúp tìm nơi chưa mở. Prototype có phần mô phỏng vị trí.

Thành phần liên quan: Bản đồ địa điểm, điểm đánh dấu, thẻ tiến trình, `Callout`, danh sách theo miền.

## Hành vi và nghiệp vụ

Tìm điểm gần nhất từ GPS. Trong bán kính 5 km thì mở khóa và ghi ngày lần đầu; quay lại điểm đã mở chỉ cập nhật vị trí nhân vật. Ngoài vùng thì báo khoảng cách. Xử lý riêng đang định vị, từ chối quyền, lỗi định vị và trình duyệt thiếu hỗ trợ. Khách chưa đăng nhập có tiến trình cục bộ trong prototype; cách lưu thực tế phải theo quy tắc lưu trữ của repo.

## Tình huống nghiệm thu

Thử lần đầu, lần lặp và quá bán kính. Tổng đã mở chỉ tăng một lần cho mỗi địa điểm. Từ chối quyền vẫn xem được bản đồ và danh sách. Tách nút mô phỏng khỏi luồng sử dụng thực tế.

[Mục lục màn hình](README.md)
