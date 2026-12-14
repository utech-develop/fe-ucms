# Unou – Danh sách tính năng hệ thống

Dec 14, 2026 · @HaiDang

Tra cứu theo mã trong [bảng độ phủ FE](fe-coverage.md). [Tải bản DOCX gốc](unou-system-features.docx).

Mã gồm tiền tố nhóm (TRV, GAM, ORG, SYS), số mục và số thứ tự dòng khi nhập lần đầu. MOB-01 chỉ đoạn mô tả màn đầu mobile. LINK-01 đến LINK-07 chỉ các dòng trong bảng liên kết. Khi bổ sung, cấp số mới kế tiếp trong mục hoặc loại tương ứng. Giữ mã cũ khi di chuyển dòng và không dùng lại mã đã cấp.

Unou có 4 nhóm tính năng, chia thành 15 mục. Mỗi nhóm dùng một tiền tố riêng cho tên bảng trong cơ sở dữ liệu. Danh sách áp dụng cho cả cổng du lịch (web, mobile) và app quản lý.

## Tổng quan

| Nhóm                  | Mục                                                                                         | Tiền tố bảng |
| --------------------- | ------------------------------------------------------------------------------------------- | ------------ |
| 1. Du lịch và sự kiện | Tin tức, cẩm nang; Quản lý tour; Booking tour; Quản lý sự kiện; Điểm danh                   | trv_         |
| 2. Khám phá           | Bản đồ và check-in; Quản lý nhân vật; Xếp hạng khám phá                                     | gam_         |
| 3. Doanh nghiệp       | Hồ sơ doanh nghiệp; Nhân sự, chấm công; Lịch làm việc, phân công; Gói dịch vụ và thanh toán | org_         |
| 4. Hệ thống           | Đăng nhập, tài khoản, phân quyền; Thông báo; Quản trị hệ thống                              | sys_         |

## 1. Du lịch và sự kiện

Mọi thứ quanh một chuyến đi: nội dung giới thiệu, tour, giữ chỗ, điều hành đoàn và điểm danh. Bảng dữ liệu dùng tiền tố trv_.

### 1.1 Quản lý tin tức, cẩm nang

- <a id="trv-1.1-01"></a>`TRV-1.1-01` Trang chủ: ô tìm tour, điểm đến nổi bật, tour sắp khởi hành
- <a id="trv-1.1-02"></a>`TRV-1.1-02` Điểm đến: giới thiệu từng nơi và danh sách tour đến đó
- <a id="trv-1.1-03"></a>`TRV-1.1-03` Cẩm nang du lịch: soạn bài, hiển thị theo chủ đề, gợi ý tour cuối bài
- <a id="trv-1.1-04"></a>`TRV-1.1-04` Trang đơn vị lữ hành: chỉ công ty đã xác minh, có hotline và tour của họ

### 1.2 Quản lý tour du lịch

- <a id="trv-1.2-01"></a>`TRV-1.2-01` Đăng tour: thông tin, lịch trình theo ngày và giờ, bao gồm / không bao gồm, chính sách huỷ, ảnh
- <a id="trv-1.2-02"></a>`TRV-1.2-02` Lịch khởi hành: ngày đi, giá người lớn và trẻ em, số chỗ
- <a id="trv-1.2-03"></a>`TRV-1.2-03` Duyệt tour trước khi lên cổng
- <a id="trv-1.2-04"></a>`TRV-1.2-04` Lọc và sắp xếp: điểm đến, thời gian, giá, tháng đi
- <a id="trv-1.2-05"></a>`TRV-1.2-05` Tìm theo từ khoá: tên tour, điểm đến, công ty; gõ không dấu vẫn ra
- <a id="trv-1.2-06"></a>`TRV-1.2-06` Chi tiết tour và trạng thái trống khi không có tour khớp

### 1.3 Booking tour du lịch

- <a id="trv-1.3-01"></a>`TRV-1.3-01` Chọn ngày và số khách, tự tính tạm tính
- <a id="trv-1.3-02"></a>`TRV-1.3-02` Chặn đặt quá chỗ
- <a id="trv-1.3-03"></a>`TRV-1.3-03` Gửi yêu cầu giữ chỗ: họ tên, số điện thoại, email, ghi chú; chưa thu tiền
- <a id="trv-1.3-04"></a>`TRV-1.3-04` Công ty xác nhận giữ chỗ
- <a id="trv-1.3-05"></a>`TRV-1.3-05` Vé xác nhận có mã UNU-… và tiến trình 4 bước
- <a id="trv-1.3-06"></a>`TRV-1.3-06` Tra cứu đặt chỗ bằng mã và số điện thoại
- <a id="trv-1.3-07"></a>`TRV-1.3-07` Chuyến đi của tôi

### 1.4 Quản lý sự kiện

- <a id="trv-1.4-01"></a>`TRV-1.4-01` Tổng quan: sự kiện đang diễn ra, sắp khởi hành, việc cần xử lý
- <a id="trv-1.4-02"></a>`TRV-1.4-02` Tạo sự kiện 4 bước: thông tin chung, lịch trình các điểm dừng, thành viên, liên hệ; lưu nháp
- <a id="trv-1.4-03"></a>`TRV-1.4-03` Giai đoạn và phân công: giao hạng mục cho nhân viên, theo dõi trễ hạn
- <a id="trv-1.4-04"></a>`TRV-1.4-04` Người tham gia và vé QR: thêm tay hoặc nhập Excel, lọc người thiếu thông tin, phát vé
- <a id="trv-1.4-05"></a>`TRV-1.4-05` Thống kê: tỉ lệ có mặt, điểm dừng hay trễ, khối lượng việc

### 1.5 Điểm danh

- <a id="trv-1.5-01"></a>`TRV-1.5-01` Quét QR hoặc điểm danh tay ở từng điểm dừng
- <a id="trv-1.5-02"></a>`TRV-1.5-02` Xem ngay ai chưa tới, kèm số điện thoại
- <a id="trv-1.5-03"></a>`TRV-1.5-03` Theo dõi trực tiếp điểm dừng đang diễn ra
- <a id="trv-1.5-04"></a>`TRV-1.5-04` Nhắc tự động trước giờ tập trung, nhắc riêng người chưa điểm danh

## 2. Khám phá

Phần chơi giữ chân người dùng: đi đến đâu mở khoá đến đó trên bản đồ Việt Nam. Bảng dữ liệu dùng tiền tố gam_.

### 2.1 Bản đồ và check-in

- <a id="gam-2.1-01"></a>`GAM-2.1-01` Bản đồ Việt Nam có 18 địa điểm chia 3 miền, có Hoàng Sa, Trường Sa
- <a id="gam-2.1-02"></a>`GAM-2.1-02` Check-in bằng GPS, mở khoá trong bán kính 5 km; xa hơn thì báo khoảng cách tới điểm gần nhất
- <a id="gam-2.1-03"></a>`GAM-2.1-03` Lớp phủ tan ra quanh địa điểm đã mở, ghim ghi ngày mở khoá
- <a id="gam-2.1-04"></a>`GAM-2.1-04` Thẻ địa điểm: trạng thái, ngày mở, nút xem tour đến đó
- <a id="gam-2.1-05"></a>`GAM-2.1-05` Tiến độ theo miền và huy hiệu "Trọn miền"
- <a id="gam-2.1-06"></a>`GAM-2.1-06` Gợi ý mở khoá tiếp theo: địa điểm chưa mở kèm tour để đi tới đó

### 2.2 Quản lý nhân vật

- <a id="gam-2.2-01"></a>`GAM-2.2-01` Tạo nhân vật: màu da, kiểu và màu tóc, trang phục (có áo dài), mũ nón (có nón lá), đồ mang theo, tên; nút ngẫu nhiên
- <a id="gam-2.2-02"></a>`GAM-2.2-02` Nhân vật dựng sẵn, chọn một chạm khi mở app lần đầu
- <a id="gam-2.2-03"></a>`GAM-2.2-03` Nhân vật mặc định mang tên người dùng khi đăng nhập lần đầu
- <a id="gam-2.2-04"></a>`GAM-2.2-04` Nhân vật đứng trên bản đồ ở nơi check-in mới nhất

### 2.3 Xếp hạng khám phá

- <a id="gam-2.3-01"></a>`GAM-2.3-01` Xếp hạng theo số địa điểm đã mở; bằng điểm thì ai mở trước đứng trên
- <a id="gam-2.3-02"></a>`GAM-2.3-02` Lọc theo thời gian: mọi lúc, tháng này, 7 ngày qua
- <a id="gam-2.3-03"></a>`GAM-2.3-03` Bục top 3, bảng top 10, dòng của bạn luôn hiện
- <a id="gam-2.3-04"></a>`GAM-2.3-04` Bảng xếp hạng thu nhỏ trên màn đầu mobile

<a id="mob-01"></a>`MOB-01` Màn đầu "Mở khoá Việt Nam" trên mobile ghép từ cả 3 mục: nhân vật, số địa điểm đã mở, bản đồ thu nhỏ, nút check-in và bảng xếp hạng thu nhỏ.

## 3. Doanh nghiệp

Thông tin, người và tiền của một công ty du lịch. Bảng dữ liệu dùng tiền tố org_.

### 3.1 Quản lý hồ sơ doanh nghiệp

- <a id="org-3.1-01"></a>`ORG-3.1-01` Thông tin chung, logo, hotline
- <a id="org-3.1-02"></a>`ORG-3.1-02` Giấy tờ xác minh, quản trị Unou duyệt
- <a id="org-3.1-03"></a>`ORG-3.1-03` Cấu hình: phòng ban, chức danh, vai trò trong sự kiện
- <a id="org-3.1-04"></a>`ORG-3.1-04` Hồ sơ này cũng dùng cho trang đơn vị lữ hành trên cổng

### 3.2 Quản lý nhân sự, chấm công

- <a id="org-3.2-01"></a>`ORG-3.2-01` Danh sách nhân viên: mời, nhập Excel, đổi quyền, tạm nghỉ, khoá
- <a id="org-3.2-02"></a>`ORG-3.2-02` Trang chi tiết nhân viên: việc được giao, công tháng
- <a id="org-3.2-03"></a>`ORG-3.2-03` Chấm công hôm nay
- <a id="org-3.2-04"></a>`ORG-3.2-04` Bảng công tháng (X/H/M/T/P/V)
- <a id="org-3.2-05"></a>`ORG-3.2-05` Đơn từ và quy định chấm công
- <a id="org-3.2-06"></a>`ORG-3.2-06` Ngày đi tour tự tính công từ giờ điểm danh

### 3.3 Quản lý lịch làm việc, phân công

- <a id="org-3.3-01"></a>`ORG-3.3-01` Lịch phân công: ai bận ngày nào, ở sự kiện nào
- <a id="org-3.3-02"></a>`ORG-3.3-02` Cảnh báo trùng lịch khi giao việc

### 3.4 Gói dịch vụ và thanh toán

- <a id="org-3.4-01"></a>`ORG-3.4-01` Hạn mức theo gói, đổi gói
- <a id="org-3.4-02"></a>`ORG-3.4-02` Mua thêm SMS
- <a id="org-3.4-03"></a>`ORG-3.4-03` Thanh toán chuyển khoản VietQR hoặc thẻ
- <a id="org-3.4-04"></a>`ORG-3.4-04` Lịch sử thanh toán, hoá đơn VAT

## 4. Hệ thống

Phần nền mọi nhóm khác dùng chung: ai đang dùng, được làm gì, nhận tin gì. Bảng dữ liệu dùng tiền tố sys_.

### 4.1 Đăng nhập, quản lý tài khoản, phân quyền

- <a id="sys-4.1-01"></a>`SYS-4.1-01` Đăng nhập bằng số điện thoại và mã OTP qua SMS
- <a id="sys-4.1-02"></a>`SYS-4.1-02` Đăng nhập Google, Facebook, Zalo; bổ sung số điện thoại khi cần
- <a id="sys-4.1-03"></a>`SYS-4.1-03` Đăng ký tài khoản cá nhân hoặc doanh nghiệp
- <a id="sys-4.1-04"></a>`SYS-4.1-04` Gộp tài khoản khi một người đăng nhập bằng nhiều cách
- <a id="sys-4.1-05"></a>`SYS-4.1-05` 3 loại tài khoản: quản trị hệ thống, doanh nghiệp, cá nhân
- <a id="sys-4.1-06"></a>`SYS-4.1-06` 4 quyền trong doanh nghiệp: chủ tài khoản, quản lý, điều hành, hướng dẫn viên
- <a id="sys-4.1-07"></a>`SYS-4.1-07` Menu tài khoản: hồ sơ cá nhân, chuyển giữa nhiều tài khoản, nâng cá nhân lên doanh nghiệp, đăng xuất
- <a id="sys-4.1-08"></a>`SYS-4.1-08` Tự điền thông tin vào form

### 4.2 Thông báo

- <a id="sys-4.2-01"></a>`SYS-4.2-01` Chuông thông báo trong app
- <a id="sys-4.2-02"></a>`SYS-4.2-02` Thông báo đẩy trên mobile
- <a id="sys-4.2-03"></a>`SYS-4.2-03` Gửi SMS qua hàng đợi, trừ hạn mức SMS của doanh nghiệp

### 4.3 Quản trị hệ thống

- <a id="sys-4.3-01"></a>`SYS-4.3-01` Tổng quan hệ thống
- <a id="sys-4.3-02"></a>`SYS-4.3-02` Duyệt hồ sơ doanh nghiệp, khoá hoặc mở doanh nghiệp
- <a id="sys-4.3-03"></a>`SYS-4.3-03` Quản lý tài khoản, xem sự kiện toàn hệ thống
- <a id="sys-4.3-04"></a>`SYS-4.3-04` Nhật ký thao tác, tìm kiếm, lưu tệp
- <a id="sys-4.3-05"></a>`SYS-4.3-05` Cài đặt: hạn mức mặc định, nhà cung cấp SMS, brandname

## Liên kết giữa các nhóm

Các nhóm dùng dữ liệu của nhau ở 7 chỗ, cần chốt API giữa hai bên trước khi làm.

| Mã                            | Mục                    | Dùng dữ liệu của       | Để làm gì                                                    |
| ----------------------------- | ---------------------- | ---------------------- | ------------------------------------------------------------ |
| <a id="link-01"></a>`LINK-01` | 1.2 Quản lý tour       | 3.1 Hồ sơ doanh nghiệp | Chỉ công ty đã xác minh mới đăng được tour                   |
| <a id="link-02"></a>`LINK-02` | 1.4 Quản lý sự kiện    | 3.2 Nhân sự            | Phân công hạng mục cho nhân viên                             |
| <a id="link-03"></a>`LINK-03` | 1.5 Điểm danh          | 4.2 Thông báo          | Gửi SMS, nhắc tự động                                        |
| <a id="link-04"></a>`LINK-04` | 2.1 Bản đồ và check-in | 1.2 Quản lý tour       | Gợi ý tour đến địa điểm chưa mở                              |
| <a id="link-05"></a>`LINK-05` | 2.1 Bản đồ và check-in | 1.5 Điểm danh          | Đề xuất: khách được điểm danh trong tour tự mở khoá địa điểm |
| <a id="link-06"></a>`LINK-06` | 3.2 Chấm công          | 1.5 Điểm danh          | Ngày đi tour tự tính công từ giờ điểm danh                   |
| <a id="link-07"></a>`LINK-07` | 3.1 Hồ sơ doanh nghiệp | 4.3 Quản trị hệ thống  | Duyệt giấy tờ xác minh                                       |
