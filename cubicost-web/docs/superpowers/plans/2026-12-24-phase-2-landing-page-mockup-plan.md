# Kế Hoạch Phase 2 – Dựng Landing Page 1:1 VI/EN (`cubicost-web`)

**Trạng thái:** Chờ thực thi sau khi người dùng duyệt nền tảng Phase 0–1.  
**Nguyên tắc bắt buộc (ADR-007):** Giao diện & thứ tự `SECTION*` **giống hệt 1:1** `../Cubicost public.html`, chỉ thay đúng **màu CIC × EnjiCAD**, **logo CIC Since 1990** (kèm thông tin liên hệ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn**.  
**Nguồn tham khảo chỉ đọc:** `../Cubicost public.html` (79 ảnh, 2 form).

## Các Bước Triển Khai
1. **Task 2.1 – Tải cục bộ & chuẩn hóa media:**
   - Viết script tải ảnh chất lượng cao từ `Cubicost public.html` về `public/images/`, loại bỏ GIF gọi cũ và icon rác.
2. **Task 2.2 – Trích xuất nội dung sạch song ngữ VI/EN vào Mock JSON:**
   - Đọc bảng blueprint trong `docs/06-chuc-nang-he-thong.md`, tạo đầy đủ dữ liệu JSON + kiến trúc 3 lớp (`schema.ts`, `repository.ts`, `mock.repo.ts`, `db.repo.ts`, `service.ts`).
   - Đồng bộ thông tin liên hệ CIC mới (**VG Building, 235 Nguyễn Trãi**, **Chi nhánh TP.HCM**, Hotline BIM `088 691 6666` / `088 645 2020`).
3. **Task 2.3 – Dựng Global Shell & Components ánh xạ 1:1 với từng `SECTION*` / `POPUP789`:**
   - Danh sách component bắt buộc khớp 1:1: `CubicostNavbar` (`SECTION16`), `CubicostHero` (`SECTION16` — kèm 4 thẻ `TASC/TRBC/TME/TBQ`), `CubicostAdvantages` (`SECTION121`), `CubicostSmartFeatures` (`SECTION2`), `CubicostVerificationAndMore` (`SECTION580`), `CubicostTrainingSection` (`SECTION853`), `CubicostClientsMarquee` (`SECTION671` — 15 logo), `CubicostContactFooter` (`SECTION704` + `.cic-band`), `ConsultTrialModal` (`POPUP789`).
   - Thay logo sang **CIC Since 1990** (`siteConfig.logos`), thay toàn bộ màu cũ sang token CIC × EnjiCAD (`tailwind.config.ts`).
4. **Task 2.4 – Lắp ráp `/` & `/en` kèm hiệu ứng GPU chuẩn EnjiCAD:**
   - Áp dụng đúng thứ tự `SECTION*`, thêm hiệu ứng `.fx-hero-in`, `.fx-float`, `.fx-btn`, `.fx-shine`, `.fx-lift`, `.fx-icon`, `.fx-pulse`, `[data-reveal]`, `.marquee-track`, `.cic-band` và thanh scroll progress cam–hổ phách.
5. **Task 2.5 – Endpoint `POST /api/leads`, Trang Cảm Ơn & Đối chiếu 1:1 bằng Chrome DevTools MCP:**
   - Xây dựng `POST /api/leads` (Zod + honeypot + IP rate-limit), trang `/cam-on` & `/en/thank-you`.
   - Chạy `npm run ci:gate`, `npm run build`, và mở song song **Tab A (`file:///d:/Workspace/subdomain-cic/Cubicost%20public.html`)** với **Tab B (`http://localhost:3032`)** trên Desktop (`1440x900`) & Mobile (`375x812`) theo `/visual-audit`.
