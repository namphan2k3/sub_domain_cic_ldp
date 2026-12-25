# 05. Hồ Sơ Quyết Định Kiến Trúc (ADRs – `cubicost-web`)

| Mã | Ngày | Quyết định | Lý do |
| :--- | :--- | :--- | :--- |
| **ADR-001** | 2026-12-24 | Tách **3 ứng dụng Next.js 14 độc lập** (`allplan-web`, `cubicost-web`, `bim-web`) | Triển khai, cấu hình env, DB schema và chu kỳ release riêng cho từng subdomain `*.cic.com.vn`. |
| **ADR-002** | 2026-12-24 | Phạm vi đợt 1 chỉ gồm **Phase 0–1** (Rules, Docs, Tech Stack, Core 3-Layer, CI Gate) | Chốt kỷ luật & nền tảng vững chắc trước khi dựng UI chi tiết ở Phase 2. |
| **ADR-003** | 2026-12-24 | Hợp nhất màu sắc & hiệu ứng từ **`cic-ldp-enjicad`** (Cam–Hổ phách `#F77B44/#FB5114/#FD8A0C`, `.cic-band`, `.fx-*`) trên nền sáng `robot-web` | Hiện đại, ấm áp, bắt mắt, đồng thời giữ 100% Zero-JS Animation Libraries và `prefers-reduced-motion`. |
| **ADR-004** | 2026-12-24 | Đồng bộ pháp nhân mới CIC (**VG Building, 235 Nguyễn Trãi** + **Chi nhánh TP.HCM** + **Logo CIC Since 1990** + `cic.dcs@cic.com.vn`) và giữ Hotline BIM `088 691 6666` / `088 645 2020` | Xóa bỏ địa chỉ/email cũ (`37 Lê Đại Hành - Hai Bà Trưng - Hà Nội (Bộ Xây dựng)` / `info@cic.com.vn`) và thống nhất toàn hệ sinh thái CIC. |
| **ADR-005** | 2026-12-24 | Cô lập dữ liệu tương lai trong PostgreSQL schema **`cubicost_web`** và bucket **`cubicost-media`** | Không ảnh hưởng tới `public.*`, `consoft_web`, `cic_robotics`, hay ERP dùng chung. |
| **ADR-006** | 2026-12-24 | Tích hợp sẵn hạ tầng **song ngữ VI (`/`) / EN (`/en`)** ngay từ Phase 1 | Đảm bảo mở rộng nội dung tiếng Anh không phải viết lại layout hay route. |
| **ADR-007** | 2026-12-24 | **Kế thừa giao diện 1:1** từ `Cubicost public.html`, chỉ thay đúng **màu CIC × EnjiCAD**, **logo CIC Since 1990** và nâng cấp **hiệu ứng CSS GPU mượt hơn** | Bảo toàn nhận diện & cấu trúc `SECTION*` gốc khách hàng đã quen, đồng thời hiện đại hóa thẩm mỹ và trải nghiệm chuyển động. |
| **ADR-008** | 2026-12-25 | **Tinh chỉnh quy tắc màu sắc, logo, SEO & ngôn ngữ (ghi đè phần màu sắc của `ADR-007`):** mặc định giữ nguyên bảng màu gốc, logo gốc (chỉ thay logo CIC cũ → **CIC Since 1990**), SEO gốc và số ngôn ngữ gốc; **chỉ đổi màu sang CIC mới (Cam–Hổ phách) ở trang gốc dùng màu xanh dương của logo CIC cũ** (`cubicost-web`, `bim-web`). `cubicost-web` giữ bảng màu CIC mới & chỉ giữ tiếng Việt. | Tôn trọng bản sắc thương hiệu riêng của hãng (Allplan) và chỉ tái phối màu khi trang gốc gắn với bộ nhận diện CIC cũ. |
