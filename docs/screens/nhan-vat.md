# Tạo và sửa nhân vật

Cá nhân hóa hình đại diện trên bản đồ và bảng xếp hạng.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#nhan-vat).

Route `/{locale}/explore/character`. Tùy chỉnh tên và bảy nhóm ngoại hình. Xem trước, tạo ngẫu nhiên hoặc lưu để quay về bản đồ. Bản nháp tách khỏi nhân vật đã lưu cho tới khi bấm Lưu.

## Bố cục và component

Preview nhân vật và tên cạnh vùng cấu hình. Bộ chọn gồm màu da, kiểu và màu tóc, trang phục, màu áo, mũ và phụ kiện. Có lưu và tạo ngẫu nhiên.

Thành phần liên quan: `CharacterPage`, `Portrait`, `Chip`.

## Hành vi và nghiệp vụ

Chỉnh trên bản nháp để xem trước; lưu lựa chọn cho nhân vật. Kiểu nhân vật phải nhất quán khi render toàn thân trên bản đồ và phần đầu ở danh sách hạng.

## Tình huống nghiệm thu

Đổi một thuộc tính rồi lưu, quay về bản đồ và mở lại màn sửa để kiểm tra. Các mẫu màu cần có tên cho người dùng bàn phím và trình đọc màn hình.

[Mục lục màn hình](README.md)
