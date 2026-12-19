# 3D ASCII Christmas Tree

Web app dựng mô hình 3D Giáng sinh bằng ký tự ASCII / micro-pixel siêu nét, chạy mượt 60 FPS ngay trên trình duyệt mà không cần cài đặt thêm thư viện.

## Tính năng
- **Hiệu ứng dựng hình từng lớp:** tán thông → đế tuyết tròn → ngôi sao phát sáng → hộp quà → dây kim tuyến đỏ xoắn ốc → quả châu bóng kim loại & đèn nhấp nháy.
- **4 mức độ nét Pixel:** `ASCII Mịn`, `ASCII Nét`, `Siêu thực`, `Pixel 4K`.
- **3 mẫu mô hình 3D:** Cây thông, Người tuyết, Trái tim.
- **4 chủ đề màu & 4 bộ ký tự:** Cổ điển, Hoàng kim, Băng giá, Neon; Classic, Blocks, Minimal, `0/1`.
- **Nhạc *Last Christmas* & Audio Visualizer:** đèn, ngôi sao và lời chúc nháy theo nhịp bass theo thời gian thực; có thể chọn file nhạc khác (`.mp3` / `.mp4`).
- **Hộp quà bí mật:** click vào từng hộp quà quanh gốc cây để mở và tùy chỉnh lời chúc riêng (tự động lưu trong `localStorage`).
- **Quay video `.webm` & chụp ảnh PNG:** xuất nhanh video dựng hình đăng TikTok/Story.
- **Chia sẻ qua URL:** giữ nguyên mô hình, màu sắc, bộ ký tự và lời chúc.

## Phím tắt
- `Space`: Tạm dừng / Tiếp tục
- `R`: Dựng lại mô hình từ đầu
- `H`: Ẩn / Hiện toàn bộ giao diện (chế độ trình chiếu)
- `Esc`: Đóng hộp quà

## Chạy cục bộ
Mở bằng Live Server hoặc chạy:

```bash
python -m http.server 8765
```

Sau đó truy cập `http://localhost:8765`.
