# Đăng nhập và hoàn tất tài khoản

Xác thực để xem chuyến và gắn tiến trình khám phá với tài khoản khách.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#dang-nhap).

Route `/{locale}/login`. Đăng nhập Credentials với NextAuth v4 theo ADR 0002 và 0011, trả về tác vụ ban đầu. Tại /account/profile, khách có thể bổ sung tên và điện thoại để điền lần gửi yêu cầu sau. Hồ sơ lưu theo tài khoản trong bộ nhớ tab. Route dev `/login/preview` cho thử các bước chọn Google/Facebook/Zalo, xem đồng ý chia sẻ, nhập số, OTP sáu chữ số và hoàn tất/bỏ qua hồ sơ. Màn này không gửi dữ liệu cho nhà cung cấp và không tạo phiên. Việc triển khai nhà cung cấp OAuth và SMS/OTP cần hợp đồng xác thực thực tế.

## Bố cục và component

Prototype có màn chọn Google/Facebook/Zalo hoặc điện thoại, xác nhận chia sẻ, nhập OTP, bổ sung hồ sơ và trạng thái đã đăng nhập. Các bước là trạng thái của cùng hành trình.

Thành phần liên quan: `LoginForm`, `ProfilePage`, `SignInPreview`, `TextField`.

## Hành vi và nghiệp vụ

SSO, OTP và SMS trong artifact là mô phỏng. Cho phép đổi phương thức, đổi số và bỏ qua bước bổ sung hồ sơ. Ghi nhớ tác vụ trước đăng nhập để đưa khách quay lại. Khi phát triển theo repo, áp dụng quyết định xác thực và role customer hiện hành.

Khi mở đăng nhập từ thanh đầu trang, giữ cả đường dẫn và tham số truy vấn. Sau đăng nhập, danh sách giữ bộ lọc và form giữ chỗ nhận lại lịch cùng số khách đã chọn.

## Tình huống nghiệm thu

Bắt đầu từ Chuyến đi của tôi, đăng nhập thành công rồi kiểm tra đích quay lại. Thử lỗi thông tin, bước bổ sung số và tên hiển thị. Không dùng mã OTP mẫu làm quy tắc xác thực của app.

[Mục lục màn hình](README.md)
