---
description: Đối chiếu trực quan 1:1 song song bằng Chrome DevTools MCP giữa HTML gốc và CIC BIM Consulting (localhost:3033)
---
# /visual-audit <route>

Mọi section ở Phase 2 bắt buộc kiểm duyệt **đối chiếu song song 1:1** bằng Chrome DevTools MCP:

1. Mở 2 tab song song:
   - **Tab A (Gốc đối chiếu):** `file:///d:/Workspace/subdomain-cic/T%C6%B0%20v%E1%BA%A5n%20BIM.html`
   - **Tab B (Bản mới):** `http://localhost:3033<route>` (cả VI và EN)
2. Kiểm tra 2 khung nhìn bắt buộc:
   - **Desktop (`1440 x 900`):**
     - **Giống hệt 1:1 bố cục & thứ tự `SECTION*` / `POPUP789`** so với Tab A (xem bảng blueprint trong `docs/06-chuc-nang-he-thong.md`).
     - **Đã thay đúng màu thương hiệu CIC × EnjiCAD** (`#F77B44` / `#FB5114` / `#FD8A0C` / `#FFB005` / `#131B32`) & **logo CIC Since 1990**, không còn màu cũ/GIF gọi cũ.
     - **Hiệu ứng đẹp & mượt:** `.fx-hero-in`, `.fx-float`, `.fx-btn`, `.fx-shine`, `.fx-lift`, `.fx-icon`, `.fx-pulse`, `[data-reveal]`, `.marquee-track`, `.cic-band`.
   - **Mobile (`375 x 812`):** Menu mobile mở/đóng mượt, không tràn ngang (`overflow-x`), nút bấm dễ chạm, ảnh/video co giãn tốt.
3. Kiểm tra `list_console_messages` (0 lỗi JS) và `naturalWidth > 0` cho 100% ảnh.
4. Ghi kết quả đối chiếu 1:1 (kèm các điểm đã nâng cấp màu/logo/hiệu ứng) vào `docs/07-nhat-ky-lam-viec.md`.
