# Chi tiết tour

Cho khách kiểm tra chuyến, chi phí, nhà tổ chức và điều kiện hủy trước khi cung cấp liên hệ.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#tour-halong-2n1d).

Route công khai `/{locale}/tours/[id]` dùng mã tour của catalog. Mã không tồn tại trả về màn 404. Tên điểm đến ở đường dẫn lấy từ backend theo `destinationId` của tour (ADR 0013); chưa có thì dùng tỉnh của chính tour, và trang không lỗi khi backend ngừng. Trang chủ và danh sách cùng mở route này. Tên nhà tổ chức mở hồ sơ. CTA giữ chỗ chuyển sang /bookings/request với tour, ngày, người lớn và trẻ em đã chọn.

## Bố cục và component

Tên tour, doanh nghiệp xác minh và gallery ở đầu. Cột nội dung có thông tin nhanh, lịch trình theo ngày/giờ, lịch khởi hành, khoản bao gồm và loại trừ, chính sách đổi/hủy. Cột giữ chỗ có ngày, đơn giá, hai bộ đếm khách, tạm tính và CTA.

Thành phần liên quan: `DeparturePicker`, `Breadcrumb`, `Monogram`, `NativeSelect`, `PageHeader`, `Scene`, `VerifiedBadge`, `FactGrid`, `Timeline`, `SeatAvailability`, `QuantityStepper`, `Price`, `Panel`, `Callout`.

## Hành vi và nghiệp vụ

Chọn ngày còn chỗ, khởi tạo 2 người lớn và 0 trẻ em. Người lớn từ 12 tuổi, trẻ em 5–11 tuổi. Giá trẻ em thay đổi cùng tỷ lệ giá người lớn theo ngày. Tạm tính bằng tổng số khách từng nhóm nhân đơn giá tương ứng. Vượt chỗ phải đổi ngày hoặc giảm khách. Chính sách mẫu hoàn 100% trước 7 ngày, 50% từ 3–7 ngày, dưới 3 ngày không hoàn; đổi ngày miễn phí một lần nếu còn chỗ. Giá và chính sách thực tế cần lấy theo tour.

Bản triển khai dùng giới hạn của form đặt chỗ hiện tại: tối đa 20 khách, đặt trước ít nhất 3 ngày. Ngày đã đóng và ngày hết chỗ vẫn xem được trong bảng. Với tour chưa có nội dung chi tiết, từng mục hiển thị trạng thái đang cập nhật.

Khi mở từ thẻ, ưu tiên ngày trong tham số `departure`. Nếu ngày sai, đã đóng hoặc hết chỗ, chọn ngày còn đặt được sớm nhất. Thử mở Hạ Long từ bộ lọc tháng 1 rồi so ngày trên thẻ, hộp đặt và phiếu gửi yêu cầu.

## Tình huống nghiệm thu

Đổi ngày ở bảng và ở hộp đặt, kiểm tra cùng lựa chọn và cùng giá. Thử vượt số chỗ, sau đó giảm khách và mở form. Form phải nhận đúng tour, ngày, đoàn và tổng tiền. Quy tắc cho trẻ dưới 5 tuổi chưa được prototype mô tả. Khi backend chưa có điểm đến của tour, đường dẫn hiện tỉnh của tour; trang vẫn mở được.

[Mục lục màn hình](README.md)
