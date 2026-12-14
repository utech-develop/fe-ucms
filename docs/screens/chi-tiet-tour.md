# Chi tiết tour

Cho khách kiểm tra chuyến, chi phí, nhà tổ chức và điều kiện hủy trước khi cung cấp liên hệ.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#tour-halong-2n1d).

Chưa có route chi tiết. `/ui-kit` có các mẫu thành phần trình bày và hộp tính giá.

## Bố cục và component

Tên tour, doanh nghiệp xác minh và gallery ở đầu. Cột nội dung có thông tin nhanh, lịch trình theo ngày/giờ, lịch khởi hành, khoản bao gồm và loại trừ, chính sách đổi/hủy. Cột giữ chỗ có ngày, đơn giá, hai bộ đếm khách, tạm tính và CTA.

Thành phần liên quan: `Scene`, `VerifiedBadge`, `FactGrid`, `Timeline`, `SeatAvailability`, `QuantityStepper`, `Price`, `Panel`, `Callout`.

## Hành vi và nghiệp vụ

Chọn ngày còn chỗ, khởi tạo 2 người lớn và 0 trẻ em. Người lớn từ 12 tuổi, trẻ em 5–11 tuổi. Giá trẻ em thay đổi cùng tỷ lệ giá người lớn theo ngày. Tạm tính bằng tổng số khách từng nhóm nhân đơn giá tương ứng. Vượt chỗ phải đổi ngày hoặc giảm khách. Chính sách mẫu hoàn 100% trước 7 ngày, 50% từ 3–7 ngày, dưới 3 ngày không hoàn; đổi ngày miễn phí một lần nếu còn chỗ. Giá và chính sách thực tế cần lấy theo tour.

## Tình huống nghiệm thu

Đổi ngày ở bảng và ở hộp đặt, kiểm tra cùng lựa chọn và cùng giá. Thử vượt số chỗ, sau đó giảm khách và mở form. Form phải nhận đúng tour, ngày, đoàn và tổng tiền. Quy tắc cho trẻ dưới 5 tuổi chưa được prototype mô tả.

[Mục lục màn hình](README.md)
