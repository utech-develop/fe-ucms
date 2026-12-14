# Đánh giá bản triển khai theo prototype Unou Du lịch

Bản triển khai bao phủ 18 màn trong [mục lục đặc tả](screens/README.md). Phạm vi là hành trình khách du lịch với dữ liệu mẫu theo ADR 0012. Các URL dưới đây dùng tiếng Việt; thêm tiền tố `/en` cho giao diện tiếng Anh. Bản app tiếp tục dùng nhận diện Ovenote đã cấu hình trong repo.

## Từ màn hình đến tác vụ

| Màn hình           | Lối vào                       | Khách thực hiện được                                                                                                             |
| ------------------ | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Trang chủ          | `/`                           | Tìm tour, mở địa danh, bài đọc, công ty hoặc bản đồ.                                                                             |
| Tất cả tour        | `/tours`                      | Lọc, sắp xếp, phân trang, mở đúng tour.                                                                                          |
| Danh mục điểm đến  | `/destinations`               | So sánh địa danh theo vùng, phần giới thiệu và số tour.                                                                          |
| Tour theo điểm đến | `/destinations/sapa`          | Xem giới thiệu và lọc lịch, thời lượng, giá trong cùng địa danh.                                                                 |
| Chi tiết tour      | `/tours/t-halong`             | Kiểm tra nhà tổ chức, chọn ngày, số khách và chuyển sang yêu cầu công khai.                                                      |
| Gửi yêu cầu        | Từ nút giữ chỗ của tour       | Xem lại tạm tính, nhập liên hệ, đồng ý chia sẻ với đơn vị đã chọn.                                                               |
| Đã gửi             | `/bookings/sent`, sau khi gửi | Sao chép mã, xem thời hạn, biết ai sẽ gọi lại.                                                                                   |
| Tra cứu            | `/bookings/lookup`            | Tra bằng mã và điện thoại, xem bước hiện tại, liên hệ đơn vị.                                                                    |
| Chuyến đi của tôi  | `/account/bookings`           | Xem thẻ chuyến, mở phiếu hoặc chuyển sang bảng để quản lý.                                                                       |
| Danh sách cẩm nang | `/guides`                     | Lọc theo chuyên mục, chọn bài theo mô tả và thời gian đọc.                                                                       |
| Bài cẩm nang       | `/guides/mua-lua-sapa`        | Đọc bài một cột, xem tour đúng địa danh ở cuối.                                                                                  |
| Danh sách đơn vị   | `/operators`                  | Xem địa bàn, số tour và trạng thái xác minh theo công ty.                                                                        |
| Hồ sơ đơn vị       | `/operators/xanh`             | Xem năm hoạt động, hotline, giới thiệu và tour của công ty.                                                                      |
| Bản đồ             | `/explore`                    | Chọn điểm trên bản đồ hoặc danh sách vùng, check-in và mở tour gần đó.                                                           |
| Nhân vật           | `/explore/character`          | Thử ngoại hình, tạo ngẫu nhiên, lưu nhân vật để hiển thị trên bản đồ.                                                            |
| Bảng xếp hạng      | `/explore/ranking`            | Đổi kỳ, xem top ba, top mười, huy hiệu và vị trí cá nhân.                                                                        |
| Đăng nhập và hồ sơ | `/login`, `/account/profile`  | Đăng nhập tài khoản demo để quay lại tác vụ; bổ sung liên hệ cho lần đặt sau. `/login/preview` minh họa SSO/OTP khi APP_ENV=dev. |
| Không tìm thấy     | Ví dụ `/guides/khong-co-bai`  | Quay về danh sách bài. Các trang tour, địa danh và công ty có lối quay về tương ứng.                                             |

## Các quyết định về nghiệp vụ và bố cục

| Quan sát                                                                                         | Đã điều chỉnh trong code                                                                                                                                                                          | Cách đánh giá                                                                                                 |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Khách đã chọn tour nhưng từng phải đăng nhập trước khi gửi liên hệ.                              | Form công khai nhận tour, ngày và số người, tính lại giá từ catalog. Email tùy chọn. Chỉ gửi sau khi khách đồng ý với đơn vị có tên trong form. Trên màn nhỏ, phiếu tóm tắt lên trước form.       | Khách vãng lai có thể đi từ chi tiết đến mã giữ chỗ mà không nhập lại thông tin chuyến.                       |
| Khách dễ hiểu việc gửi thông tin là đã có vé.                                                    | Phiếu dùng bốn bước, phân biệt xác nhận, đặt cọc và nhận QR. Hướng dẫn chuyển khoản chỉ nằm ở bước công ty xác nhận. Có hotline, thao tác sao chép mã và thông báo khi clipboard không dùng được. | Kiểm tra các cặp mẫu ở tài liệu [tra cứu](screens/tra-cuu.md). Mã hợp lệ đi với số sai phải cho kết quả rỗng. |
| Tra cứu khách vãng lai và quản lý tài khoản là hai nhu cầu khác nhau.                            | Header luôn mở tra cứu công khai. Menu tài khoản mở chuyến của tôi. Bảng cũ vẫn dùng được để sửa, xóa và sắp xếp. Thẻ chuyến đặt tên, trạng thái và ngày đi gần nhau.                             | Yêu cầu gửi khi đăng nhập xuất hiện trong chuyến của tôi. Phiếu vãng lai tra bằng cặp mã và điện thoại.       |
| Sau khi đọc bài, xem địa danh hoặc kiểm tra doanh nghiệp, khách cần một bước quay lại chọn tour. | Dùng cùng mã catalog để liên kết tour. Hồ sơ có hotline bấm gọi, bài đọc có tour liên quan, trang địa danh giữ bộ lọc trong phạm vi địa phương.                                                   | Mở Sa Pa rồi lọc giá, hoặc mở một công ty từ tour và đối chiếu các tour trong hồ sơ.                          |
| Trên điện thoại, header và bộ lọc có thể chiếm hết vùng nhìn đầu.                                | Giữ nhãn ngắn cho tra cứu, điều hướng cuộn ngang, bộ lọc có thể mở/thu. Bài đọc giới hạn độ rộng; các lưới xếp một cột khi thiếu chỗ.                                                             | Kiểm tra ở chiều rộng 390 px. Theo dõi khả năng tìm mục cuối thanh điều hướng khi thử với khách thật.         |
| Bản đồ vừa phục vụ tìm địa điểm, vừa là nơi check-in và tích điểm.                               | Đặt địa điểm đang chọn cạnh nút GPS. Có danh sách theo miền và phản hồi riêng khi ở xa, thiếu quyền hoặc mở lại điểm cũ. Tùy chỉnh nhân vật và bảng hạng ở trang riêng.                           | Thử ở trong và ngoài bán kính 5 km, kiểm tra mở lại cùng điểm chỉ tính một lần.                               |
| Đăng nhập lại trang từng làm mất tiến trình được giữ trong bộ nhớ.                               | Sau khi Credentials xác thực, ứng dụng cập nhật phiên và chuyển về tác vụ trong cùng tab. Khi vào khám phá, các điểm của khách được ghép theo mã vào tiến trình tài khoản.                        | Check-in trước khi đăng nhập, đăng nhập từ bản đồ và kiểm tra thứ hạng cá nhân.                               |

## Mức độ ứng dụng và phần phụ thuộc vận hành

**Dùng để thử hành trình khách hàng.** Dữ liệu tour, trạng thái đơn, số ghế, hotline, thời hạn liên hệ và người chơi trong bảng hạng là dữ liệu mẫu. Yêu cầu mới, hồ sơ liên hệ và check-in nằm trong bộ nhớ tab. Tải lại trang làm mất phần vừa nhập. SSO và OTP trong trang xem thử chỉ minh họa các bước; Credentials theo ADR 0011 là đường đăng nhập có cấp phiên.

**Trước khi nhận đặt chỗ thật.** Backend cần lưu và bảo vệ yêu cầu theo chủ sở hữu, kiểm tra tồn chỗ tại thời điểm xác nhận, cập nhật các mốc thanh toán và vé, cung cấp quy trình gửi thông báo. Cần chốt hotline, chính sách đổi/hủy, cam kết gọi lại và nguồn dữ liệu xác minh giấy phép với từng đơn vị. Lịch mẫu có ngày cố định; khi hết lịch, giao diện đóng nút đặt.

**Trước khi dùng check-in cho phần thưởng.** GPS của trình duyệt phục vụ tương tác mẫu. Xếp hạng hiện dựa trên người chơi mẫu và tiến trình trong tab. Bản vận hành cần đồng bộ tài khoản và sự kiện check-in. Nút mô phỏng chỉ phục vụ môi trường dev.

## Kết quả kiểm tra trên bản triển khai

- Trên Edge, đã thử gửi yêu cầu khách vãng lai, lấy mã, tra với số khớp và tra lại với số sai. Kết quả cũ được xóa khi tra sai.
- Đã thử lưu liên hệ trong tài khoản, đi từ thẻ tour tới form điền sẵn, kiểm tra lỗi tại trường, gửi yêu cầu và mở lại đúng mã trong Chuyến đi của tôi.
- Với tọa độ GPS mô phỏng, đã thử mở khóa Hồ Gươm, check-in lại và check-in từ ngoài bán kính. Đã lưu nhân vật, đăng nhập từ bản đồ và kiểm tra tiến trình khách được giữ trong bảng hạng.
- Đã thử nhánh đồng ý chia sẻ của Zalo và nhánh OTP sai/đúng trong giao diện xem thử. Các bước đó chạy độc lập với phiên Credentials.
- Đã mở các màn danh mục và chi tiết trên trình duyệt, kiểm tra bộ lọc giữ đúng địa danh Sa Pa và lối về đúng chuyên mục khi bài viết bị gỡ. Kiểm tra ở chiều rộng 390 px cho bản đồ, cẩm nang, tra cứu và bảng hạng không thấy trang bị tràn ngang.
- Kiểm tra HTTP trên 17 URL công khai cho mỗi ngôn ngữ, năm URL sai trả 404. Đã kiểm tra liên kết nội bộ trong bộ tài liệu từng màn. Lint, TypeScript và bản build production đều đạt.

## Đề xuất cho vòng thiết kế tiếp theo

1. Cho một khách mới tự chọn tour cho hai người lớn và một trẻ em trên điện thoại. Ghi nhận họ có tìm thấy ngày còn chỗ, hiểu tạm tính và nhận ra bước chờ xác nhận sau khi gửi hay không.
2. Thử một tour có ảnh thật của phương tiện, phòng và điểm tham quan. Đối chiếu khả năng nhận diện dịch vụ so với minh họa hiện tại. Chốt tên thương hiệu hiển thị và biên tập bản tiếng Anh của nội dung catalog trước khi công bố.
3. Thử bản đồ ngoài thực địa với điện thoại có độ chính xác GPS thấp. Quan sát khả năng tìm điểm bằng danh sách vùng, đọc phản hồi khoảng cách và cấp lại quyền vị trí. Các phép thử tự động hiện dùng tọa độ mô phỏng trong trình duyệt.

## Rà soát ngày 14/12/2026

Đối chiếu 18 màn với artifact và [đặc tả từng màn](screens/README.md). Dùng Edge với viewport desktop 1440 × 900 và mobile 390 × 844, dữ liệu mẫu và tọa độ GPS giả lập. Các thao tác dưới đây chạy trên cả hai kích thước.

| Màn                | Điều đã kiểm tra trên trình duyệt                                                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trang chủ          | Ô tìm có Ninh Bình ngoài nhóm sáu điểm nổi bật. Mở thẻ tour sắp đi vào chi tiết.                                                                                                                |
| Tất cả tour        | Lọc Sa Pa tháng 1/2027. Dưới 3 triệu chọn lịch 15/01, từ 3 đến 4 triệu chọn lịch 01/01 có phụ thu.                                                                                              |
| Điểm đến           | Bấm Sa Pa trong danh mục và kiểm tra đích điều hướng.                                                                                                                                           |
| Tour theo điểm đến | Trang Sa Pa hiển thị thẻ tour Sa Pa.                                                                                                                                                            |
| Chi tiết tour      | Từ kết quả Hạ Long tháng 1, hộp đặt chọn 09/01/2027 và chuyển ngày này sang yêu cầu.                                                                                                            |
| Gửi yêu cầu        | Gửi khi thiếu liên hệ và đồng ý, sau đó điền hợp lệ. Đăng nhập giữa luồng vẫn giữ lịch và số khách.                                                                                             |
| Đã gửi             | Gửi với tư cách khách vãng lai và tài khoản, lấy mã từ phiếu mới.                                                                                                                               |
| Tra cứu            | Dùng mã và điện thoại để xem phiếu. Hủy từ tài khoản rồi tra lại cùng mã thấy trạng thái đã hủy.                                                                                                |
| Chuyến đi của tôi  | Mở phiếu từ thẻ. Gửi yêu cầu bằng tài khoản, tìm lại trong danh sách, chuyển sang bảng và xác nhận hủy. Thử sửa liên hệ của phiếu cũ, tạo đoàn vượt số chỗ rồi giảm số khách và gửi thành công. |
| Cẩm nang           | Mở bài mùa lúa Sa Pa từ danh sách.                                                                                                                                                              |
| Bài cẩm nang       | Kiểm tra tiêu đề, nội dung, dòng địa danh và các thẻ tour liên quan.                                                                                                                            |
| Đơn vị lữ hành     | Mở Xanh Travel từ danh mục.                                                                                                                                                                     |
| Hồ sơ đơn vị       | Kiểm tra đúng nhà tổ chức, liên kết gọi điện và danh sách tour.                                                                                                                                 |
| Bản đồ             | Giả lập GPS ở Hồ Gươm, check-in hai lần và kiểm tra tiến độ vẫn là một địa điểm. Với tọa độ ngoài vùng, giao diện báo khoảng cách.                                                              |
| Nhân vật           | Đổi tên, chọn kiểu nhân vật, lưu và kiểm tra tên mới trên bản đồ.                                                                                                                               |
| Xếp hạng           | Mở bảng từ bản đồ, chuyển sang bộ lọc bảy ngày. Sau check-in bằng tài khoản, hạng trên bản đồ khớp bảng toàn thời gian.                                                                         |
| Đăng nhập          | Từ route tài khoản, đăng nhập demo và kiểm tra đích quay lại. Trong màn xem thử, thử OTP sai, đúng rồi bỏ qua hồ sơ.                                                                            |
| Không tìm thấy     | Mở mã tour không tồn tại và dùng liên kết quay lại danh sách.                                                                                                                                   |

**Bố cục.** Không thấy tràn ngang toàn trang trong các trạng thái đã thử. Trên desktop, khách nhìn được lịch trình và hộp đặt cạnh nhau. Trên mobile, liên kết tới hộp đặt giúp bỏ qua lịch trình dài; ở bước tiếp theo, phiếu tóm tắt nằm trước ô liên hệ để khách kiểm lại lịch và giá. Trên bản đồ, số điểm đã mở theo từng miền và ngày mở ở từng địa danh giúp đọc tiến độ ngay cả khi các điểm trên bản đồ nhỏ.

**Giới hạn kiểm tra.** Mobile dùng viewport mô phỏng trong Edge. GPS, dữ liệu chuyến, mốc gửi vé và OTP dùng kịch bản mẫu. Độ chính xác định vị ngoài thực địa, SMS thực tế và trải nghiệm Safari trên iPhone cần thử trên thiết bị và dịch vụ tương ứng.
