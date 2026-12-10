# 0011. Gỡ Keycloak SSO và định hướng chuyển sang OAuth

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-10

## Bối cảnh

Base ban đầu có Credentials và Keycloak SSO. Dự án chọn OAuth cho lần tích hợp đăng nhập tiếp theo. Nhà cung cấp và hợp đồng xác thực với backend sẽ được xác định tại thời điểm tích hợp.

## Quyết định

Gỡ tích hợp Keycloak. Bản hiện tại dùng Credentials qua backend và tiếp tục dùng NextAuth v4 theo ADR 0002. Khi OAuth được tích hợp, chuyển sang dùng OAuth làm phương thức đăng nhập duy nhất.

## Hệ quả

App chấp nhận các phiên Credentials đang hoạt động. Người dùng có phiên Keycloak cũ phải đăng nhập lại bằng tên đăng nhập và mật khẩu. Vòng đời token Credentials tiếp tục qua backend.

## Khi nào xem lại

Khi có nhà cung cấp OAuth và hợp đồng backend cho việc nhận diện người dùng, kiểm tra role `customer` và cấp phiên.
