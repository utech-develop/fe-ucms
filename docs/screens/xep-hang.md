# Bảng xếp hạng mở khóa

Xem thành tích khám phá của bản thân và người chơi trong kỳ.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#xep-hang).

Route `/{locale}/explore/ranking`. Top ba, top mười, vị trí cá nhân ngoài top và huy hiệu theo miền. Chọn kỳ để xem tổng, tháng hiện tại hoặc bảy ngày theo giờ Việt Nam. Đăng nhập trong cùng tab để đưa tiến trình của khách vào tài khoản demo. Người chơi còn lại dùng số liệu mẫu.

## Bố cục và component

Chọn mọi lúc, tháng này hoặc 7 ngày qua; bục top ba, bảng top mười với hạng, người chơi, avatar, huy hiệu, lần gần nhất và số địa điểm; có dòng cá nhân nếu ngoài top mười.

Thành phần liên quan: `RankingPage`, `Portrait`, `Chip`.

## Hành vi và nghiệp vụ

Xếp theo số điểm đến đã mở trong kỳ. Khi bằng điểm, người mở trước đứng trên. Hoàn thành toàn bộ địa điểm một miền nhận huy hiệu Trọn miền. Người chưa đăng nhập được mời đăng nhập, người chưa có thành tích được dẫn về bản đồ.

Hạng toàn thời gian trên bản đồ và trong bảng dùng chung quy tắc sắp xếp theo điểm giảm dần, rồi thời điểm đạt điểm tăng dần.

## Tình huống nghiệm thu

Đổi kỳ, đối chiếu điểm giữa bục và bảng. Kiểm tra người ngoài top mười vẫn thấy hạng của mình và thành viên chưa có điểm biết cách bắt đầu.

[Mục lục màn hình](README.md)
