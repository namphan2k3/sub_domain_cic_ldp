# 01. Sitemap & Route Map (`allplan-web` – allplan.cic.com.vn)

| Route VI | Route EN | Loại | Giai đoạn | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `/en` | Server Component | Phase 1 (khung) → Phase 2 (đầy đủ) | Landing page chính Phần mềm BIM Allplan Engineering |
| `/cam-on` | `/en/thank-you` | Server Component | Phase 2 | Trang cảm ơn sau khi gửi form tư vấn / dùng thử |
| `/api/leads` | `/api/leads` | Route Handler (`POST`) | Phase 2 | Tiếp nhận đăng ký tư vấn / dùng thử (Zod + Rate-limit + Spam check) |
| `/sitemap.xml` | `/sitemap.xml` | Metadata Route | Phase 1 | Sitemap tự động cho VI/EN |
| `/robots.txt` | `/robots.txt` | Metadata Route | Phase 1 | Chặn crawl `/admin`, `/api/` |
| `/admin/**` | — (100% VI) | CMS Zero-Trust | Phase 4 | Quản trị nội dung, leads, media, cài đặt |
