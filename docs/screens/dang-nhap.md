# Đăng nhập và hoàn tất tài khoản

Xác thực để xem chuyến và gắn tiến trình khám phá với tài khoản khách.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#dang-nhap).

Route `/{locale}/login` dùng `LoginForm` với Credentials và NextAuth v4. Phương án OAuth tương lai tuân theo ADR 0011; nhà cung cấp và hợp đồng tích hợp còn mở.

## Bố cục và component

Prototype có màn chọn Google/Facebook/Zalo hoặc điện thoại, xác nhận chia sẻ, nhập OTP, bổ sung hồ sơ và trạng thái đã đăng nhập. Các bước là trạng thái của cùng hành trình.

Thành phần liên quan: `LoginForm`, `TextField`, `Button`, `Callout`, `AuthLayout`.

## Hành vi và nghiệp vụ

SSO, OTP và SMS trong artifact là mô phỏng. Cho phép đổi phương thức, đổi số và bỏ qua bước bổ sung hồ sơ. Ghi nhớ tác vụ trước đăng nhập để đưa khách quay lại. Khi phát triển theo repo, áp dụng quyết định xác thực và role customer hiện hành.

## Tình huống nghiệm thu

Bắt đầu từ Chuyến đi của tôi, đăng nhập thành công rồi kiểm tra đích quay lại. Thử lỗi thông tin, bước bổ sung số và tên hiển thị. Không dùng mã OTP mẫu làm quy tắc xác thực của app.

[Mục lục màn hình](README.md)
