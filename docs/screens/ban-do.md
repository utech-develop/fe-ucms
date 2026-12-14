# Bản đồ khám phá

Ghi nhận những nơi khách đã đến và gợi ý tour tại địa điểm đang chọn.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#ban-do).

Route `/{locale}/explore`. Bản đồ với 18 điểm, chọn bằng bản đồ hoặc danh sách theo miền. Chỉ xin GPS sau khi bấm nút; khoảng cách được tính trong trình duyệt. Bộ nhớ chỉ giữ mã điểm và thời điểm mở lần đầu. Nhân vật di chuyển đến điểm gần nhất thỏa bán kính 5 km. Mô phỏng chỉ bật với APP_ENV=dev.

## Bố cục và component

Bản đồ Việt Nam có điểm tương tác; bên cạnh là tiến trình, nhân vật, thứ hạng, nút GPS và thông tin địa điểm. Danh sách theo miền giúp tìm nơi chưa mở. Prototype có phần mô phỏng vị trí.

Thành phần liên quan: `MapPage`, `Portrait`, `Chip`, `Panel`.

## Hành vi và nghiệp vụ

Tìm điểm gần nhất từ GPS. Trong bán kính 5 km thì mở khóa và ghi ngày lần đầu; quay lại điểm đã mở chỉ cập nhật vị trí nhân vật. Ngoài vùng thì báo khoảng cách. Xử lý riêng đang định vị, từ chối quyền, lỗi định vị và trình duyệt thiếu hỗ trợ. Khách có thể check-in trước khi đăng nhập. Khi đăng nhập cùng tab, tiến trình được ghép theo mã điểm, giữ lần mở sớm nhất. Tải lại trang sẽ đặt lại dữ liệu theo ADR 0012.

Mỗi miền có số điểm đã mở trên tổng số điểm và ngày mở đầu tiên cạnh địa danh đã ghé. Sau đăng nhập, khung thông tin hiển thị hạng toàn thời gian hoặc nhắc mở điểm đầu tiên.

## Tình huống nghiệm thu

Thử lần đầu, lần lặp và quá bán kính. Tổng đã mở chỉ tăng một lần cho mỗi địa điểm. Từ chối quyền vẫn xem được bản đồ và danh sách. Tách nút mô phỏng khỏi luồng sử dụng thực tế.

[Mục lục màn hình](README.md)
