# Không tìm thấy nội dung

Giúp khách tiếp tục khi mở liên kết tới tour, bài viết hoặc doanh nghiệp không tồn tại.

## Phạm vi

[Mở màn trong prototype](https://claude.ai/artifact/X6BJ6QejPBzo2kRtBTuSRF#tour-khong-ton-tai).

Route `/{locale}/[...rest]`. Đường dẫn không khớp dùng 404 chung. Mã tour, địa danh, bài viết hay doanh nghiệp sai dùng 404 trong đúng chuyên mục với nút quay về danh sách tương ứng.

## Bố cục và component

Một tiêu đề rõ, giải thích ngắn rằng nội dung có thể đã gỡ và liên kết về danh sách của chuyên mục, hoặc về trang chủ khi URL nằm ngoài các chuyên mục.

Thành phần liên quan: `CatalogNotFound`, `StatusPage`, `Button`.

## Hành vi và nghiệp vụ

Prototype dùng chung trạng thái cho mã nội dung không tìm thấy. Trong app cần phân biệt nội dung đã gỡ với lỗi tải tạm thời và trạng thái danh sách rỗng do lọc.

## Tình huống nghiệm thu

Mở liên kết có mã tour hoặc bài viết lạ. Kiểm tra thông báo và lối về hoạt động, giữ ngôn ngữ đang dùng.

[Mục lục màn hình](README.md)
