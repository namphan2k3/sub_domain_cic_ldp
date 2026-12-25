---
description: Dựng một trang công khai mới chuẩn 3 lớp, đúng Design Tokens CIC × EnjiCAD và song ngữ VI/EN
---
# /new-page <route-url>

1. Đọc `docs/01-sitemap.md` để xác định route đối ứng VI/EN.
2. Đảm bảo các `service` cần dùng đã tồn tại.
3. Tạo `src/app/<route>/page.tsx` là **Server Component**, tách tương tác sang Client Component nhỏ (`<= 300 dòng`), xuất `generateMetadata` đầy đủ `canonical` và `hreflang`.
4. Dùng 100% Design Tokens CIC × EnjiCAD và hiệu ứng CSS GPU thuần.
5. Chạy `/visual-audit` trên Desktop (`1440px`) và Mobile (`375px`).
6. Chạy `/before-commit`.
