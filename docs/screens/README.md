# Tài liệu màn hình Unou Du lịch

Bộ tài liệu mô tả 18 màn của [prototype Unou Du lịch](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#tour). Các bước OTP, hoàn tất hồ sơ và trạng thái tra cứu nằm trong file của luồng tương ứng. Hash thuộc artifact; route của app được ghi riêng ở mục Phạm vi. Một số màn cần dữ liệu từ thao tác trước, chẳng hạn phải chọn chuyến trước khi mở form giữ chỗ.

Mỗi file ghi mục đích, hiện trạng repo, bố cục, component, nghiệp vụ và tình huống nghiệm thu. Tên component là đầu mối tra cứu trong repo hoặc thành phần có thể tái sử dụng khi triển khai. Kiểm tra các nơi import thực tế trước khi sửa component dùng chung. Các đề xuất UX trong phần nghiệm thu cần được đối chiếu với phạm vi thay đổi. Quyết định kiến trúc và xác thực của app nằm trong [ADR](../decisions/README.md).

## Danh mục theo hành trình

Tra [bảng đối chiếu yêu cầu với FE](../requirements/fe-coverage.md) để nối tình huống nghiệm thu của màn với mã yêu cầu, bằng chứng và phần còn thiếu.

| Hành trình               | Màn hình                                        | Hash prototype        |
| ------------------------ | ----------------------------------------------- | --------------------- |
| Khám phá tour            | [Trang chủ](trang-chu.md)                       | `#trang-chu`          |
| Khám phá tour            | [Tất cả tour](danh-sach-tour.md)                | `#tour`               |
| Khám phá tour            | [Danh mục điểm đến](diem-den.md)                | `#diem-den`           |
| Khám phá tour            | [Tour theo điểm đến](tour-theo-diem-den.md)     | `#dd-sapa`            |
| Khám phá tour            | [Chi tiết tour](chi-tiet-tour.md)               | `#tour-halong-2n1d`   |
| Giữ chỗ và theo dõi      | [Gửi yêu cầu giữ chỗ](gui-yeu-cau.md)           | `#dat-cho`            |
| Giữ chỗ và theo dõi      | [Đã gửi yêu cầu](da-gui.md)                     | `#da-gui`             |
| Giữ chỗ và theo dõi      | [Tra cứu đặt chỗ](tra-cuu.md)                   | `#tra-cuu`            |
| Giữ chỗ và theo dõi      | [Chuyến đi của tôi](chuyen-di-cua-toi.md)       | `#cua-toi`            |
| Nội dung và doanh nghiệp | [Danh sách cẩm nang](cam-nang.md)               | `#cam-nang`           |
| Nội dung và doanh nghiệp | [Chi tiết bài cẩm nang](bai-cam-nang.md)        | `#bai-{id}`           |
| Nội dung và doanh nghiệp | [Danh sách đơn vị lữ hành](don-vi-lu-hanh.md)   | `#doanh-nghiep`       |
| Nội dung và doanh nghiệp | [Hồ sơ đơn vị lữ hành](ho-so-don-vi.md)         | `#dn-{id}`            |
| Khám phá địa điểm        | [Bản đồ khám phá](ban-do.md)                    | `#ban-do`             |
| Khám phá địa điểm        | [Tạo và sửa nhân vật](nhan-vat.md)              | `#nhan-vat`           |
| Khám phá địa điểm        | [Bảng xếp hạng mở khóa](xep-hang.md)            | `#xep-hang`           |
| Tài khoản và hệ thống    | [Đăng nhập và hoàn tất tài khoản](dang-nhap.md) | `#dang-nhap`          |
| Tài khoản và hệ thống    | [Không tìm thấy nội dung](khong-tim-thay.md)    | `#tour-khong-ton-tai` |

## Tra cứu theo component

| Component                | Tài liệu liên quan                                                                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `BookingStatusBadge`     | [Chuyến đi của tôi](chuyen-di-cua-toi.md)                                                                                                 |
| `BookingsListPage`       | [Chuyến đi của tôi](chuyen-di-cua-toi.md)                                                                                                 |
| `BookingsTable`          | [Chuyến đi của tôi](chuyen-di-cua-toi.md)                                                                                                 |
| `Breadcrumb`             | [Chi tiết bài cẩm nang](bai-cam-nang.md), [Chi tiết tour](chi-tiet-tour.md)                                                               |
| `Button`                 | [Không tìm thấy nội dung](khong-tim-thay.md)                                                                                              |
| `Callout`                | [Chi tiết tour](chi-tiet-tour.md)                                                                                                         |
| `CatalogNotFound`        | [Không tìm thấy nội dung](khong-tim-thay.md)                                                                                              |
| `CharacterPage`          | [Tạo và sửa nhân vật](nhan-vat.md)                                                                                                        |
| `Chip`                   | [Bản đồ khám phá](ban-do.md), [Danh sách cẩm nang](cam-nang.md), [Tạo và sửa nhân vật](nhan-vat.md), [Bảng xếp hạng mở khóa](xep-hang.md) |
| `DeparturePicker`        | [Chi tiết tour](chi-tiet-tour.md)                                                                                                         |
| `DirectoryDetail`        | [Chi tiết bài cẩm nang](bai-cam-nang.md), [Hồ sơ đơn vị lữ hành](ho-so-don-vi.md), [Tour theo điểm đến](tour-theo-diem-den.md)            |
| `DirectoryPage`          | [Danh sách cẩm nang](cam-nang.md), [Danh mục điểm đến](diem-den.md), [Danh sách đơn vị lữ hành](don-vi-lu-hanh.md)                        |
| `EmptyState`             | [Tất cả tour](danh-sach-tour.md)                                                                                                          |
| `FactGrid`               | [Chi tiết tour](chi-tiet-tour.md)                                                                                                         |
| `HeroSearchForm`         | [Trang chủ](trang-chu.md)                                                                                                                 |
| `KeyValueList`           | [Gửi yêu cầu giữ chỗ](gui-yeu-cau.md)                                                                                                     |
| `LoginForm`              | [Đăng nhập và hoàn tất tài khoản](dang-nhap.md)                                                                                           |
| `LookupPage`             | [Tra cứu đặt chỗ](tra-cuu.md)                                                                                                             |
| `MapPage`                | [Bản đồ khám phá](ban-do.md)                                                                                                              |
| `MediaCard`              | [Tất cả tour](danh-sach-tour.md), [Danh mục điểm đến](diem-den.md)                                                                        |
| `MetaList`               | [Tất cả tour](danh-sach-tour.md)                                                                                                          |
| `Monogram`               | [Chi tiết tour](chi-tiet-tour.md), [Tất cả tour](danh-sach-tour.md), [Hồ sơ đơn vị lữ hành](ho-so-don-vi.md)                              |
| `MyTripPage`             | [Chuyến đi của tôi](chuyen-di-cua-toi.md)                                                                                                 |
| `NativeSelect`           | [Chi tiết tour](chi-tiet-tour.md), [Trang chủ](trang-chu.md)                                                                              |
| `OperatorCard`           | [Danh sách đơn vị lữ hành](don-vi-lu-hanh.md), [Trang chủ](trang-chu.md)                                                                  |
| `OverlayTile`            | [Trang chủ](trang-chu.md)                                                                                                                 |
| `PageHeader`             | [Chi tiết tour](chi-tiet-tour.md)                                                                                                         |
| `Panel`                  | [Bản đồ khám phá](ban-do.md), [Chi tiết tour](chi-tiet-tour.md)                                                                           |
| `Portrait`               | [Bản đồ khám phá](ban-do.md), [Tạo và sửa nhân vật](nhan-vat.md), [Bảng xếp hạng mở khóa](xep-hang.md)                                    |
| `PostCard`               | [Danh sách cẩm nang](cam-nang.md), [Trang chủ](trang-chu.md)                                                                              |
| `Price`                  | [Chi tiết tour](chi-tiet-tour.md), [Tất cả tour](danh-sach-tour.md)                                                                       |
| `PriceTotal`             | [Gửi yêu cầu giữ chỗ](gui-yeu-cau.md)                                                                                                     |
| `ProfilePage`            | [Đăng nhập và hoàn tất tài khoản](dang-nhap.md)                                                                                           |
| `QuantityStepper`        | [Chi tiết tour](chi-tiet-tour.md)                                                                                                         |
| `RankingPage`            | [Bảng xếp hạng mở khóa](xep-hang.md)                                                                                                      |
| `ReservationContactForm` | [Gửi yêu cầu giữ chỗ](gui-yeu-cau.md)                                                                                                     |
| `ReservationRequest`     | [Gửi yêu cầu giữ chỗ](gui-yeu-cau.md)                                                                                                     |
| `Scene`                  | [Chi tiết bài cẩm nang](bai-cam-nang.md), [Chi tiết tour](chi-tiet-tour.md), [Danh mục điểm đến](diem-den.md), [Trang chủ](trang-chu.md)  |
| `SearchableSelect`       | [Trang chủ](trang-chu.md)                                                                                                                 |
| `SeatAvailability`       | [Chi tiết tour](chi-tiet-tour.md), [Tất cả tour](danh-sach-tour.md)                                                                       |
| `Section`                | [Trang chủ](trang-chu.md)                                                                                                                 |
| `SentPage`               | [Đã gửi yêu cầu](da-gui.md)                                                                                                               |
| `SignInPreview`          | [Đăng nhập và hoàn tất tài khoản](dang-nhap.md)                                                                                           |
| `StatusPage`             | [Không tìm thấy nội dung](khong-tim-thay.md)                                                                                              |
| `StatusSteps`            | [Đã gửi yêu cầu](da-gui.md), [Tra cứu đặt chỗ](tra-cuu.md)                                                                                |
| `TextareaField`          | [Gửi yêu cầu giữ chỗ](gui-yeu-cau.md)                                                                                                     |
| `TextField`              | [Đăng nhập và hoàn tất tài khoản](dang-nhap.md), [Gửi yêu cầu giữ chỗ](gui-yeu-cau.md)                                                    |
| `Ticket`                 | [Chuyến đi của tôi](chuyen-di-cua-toi.md), [Đã gửi yêu cầu](da-gui.md), [Tra cứu đặt chỗ](tra-cuu.md)                                     |
| `Timeline`               | [Chi tiết tour](chi-tiet-tour.md)                                                                                                         |
| `TourCard`               | [Tất cả tour](danh-sach-tour.md), [Tour theo điểm đến](tour-theo-diem-den.md)                                                             |
| `TourSearchForm`         | [Tất cả tour](danh-sach-tour.md), [Tour theo điểm đến](tour-theo-diem-den.md)                                                             |
| `TourSort`               | [Tất cả tour](danh-sach-tour.md)                                                                                                          |
| `ToursListPage`          | [Tour theo điểm đến](tour-theo-diem-den.md)                                                                                               |
| `ToursPagination`        | [Tất cả tour](danh-sach-tour.md)                                                                                                          |
| `UpcomingTourCard`       | [Chi tiết bài cẩm nang](bai-cam-nang.md), [Hồ sơ đơn vị lữ hành](ho-so-don-vi.md), [Trang chủ](trang-chu.md)                              |
| `VerifiedBadge`          | [Chi tiết tour](chi-tiet-tour.md), [Danh sách đơn vị lữ hành](don-vi-lu-hanh.md), [Hồ sơ đơn vị lữ hành](ho-so-don-vi.md)                 |

[Xem đánh giá nghiệp vụ, bố cục và kết quả kiểm tra](../danh-gia-prototype.md).
