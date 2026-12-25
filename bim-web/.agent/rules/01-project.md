# Rule 01 – Về Dự Án `bim-web` (bim.cic.com.vn)

- **Pháp nhân:** Công ty Cổ phần Công nghệ và Tư vấn CIC (`www.cic.com.vn`).
- **Slogan:** *"Nhịp bước cùng công nghệ."* / *"Keeping pace with technology."*
- **Sản phẩm chính:** **Dịch vụ Tư vấn BIM CIC** (CIC BIM Consulting Services) — *Tối ưu chi phí, tăng tốc tiến độ dự án với BIM*.
- **Subdomain đích:** `https://bim.cic.com.vn` (Local Dev Port: `3033`).
- **Kho di sản chỉ đọc:** `../Tư vấn BIM.html` (`Tư vấn BIM.html`, 176,3 KB, 60 ảnh, 2 form LadiPage).
- **Đồng bộ thông tin liên hệ mới:**
  - Trụ sở Hà Nội: `VG Building, 235 Nguyễn Trãi, Khương Đình, Hà Nội`.
  - Chi nhánh TP.HCM: `36 Nguyễn Huy Lượng, P. Bình Thạnh, TP. Hồ Chí Minh`.
  - Hotline BIM: `088 691 6666` (Mr. Lương Thành Hưng) / `088 645 2020` (miền Nam).
  - Email: `cic.dcs@cic.com.vn`.
- **Nguyên tắc kế thừa giao diện 1:1:** Giữ giống hệt bố cục & thứ tự `SECTION*` / `POPUP789` từ `Tư vấn BIM.html`, chỉ thay đúng **màu thương hiệu CIC × EnjiCAD**, **logo CIC Since 1990** (kèm địa chỉ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn chuẩn `cic-ldp-enjicad`**.
- **Ngôn ngữ:** Song ngữ đầy đủ **Tiếng Việt (`/`)** và **Tiếng Anh (`/en`)**. Code, biến, hàm và Git commit viết bằng tiếng Anh.

## Stack Công Nghệ Đã Chốt
| Mảng | Công nghệ |
| :--- | :--- |
| Frontend & SSR | Next.js 14.2.35 (App Router) + React 18 + TypeScript (`strict`) |
| Styling & Motion | Tailwind CSS + Local Font `Noto Sans` + CSS GPU thuần (chuẩn `cic-ldp-enjicad`) |
| Schema & Validation | Zod (`camelCase` nguồn sự thật duy nhất) |
| Database & Storage (Phase 3) | PostgreSQL / Supabase cô lập schema `bim_web` + Bucket `bim-media` |
| Quản trị CMS (Phase 4) | Custom CMS `/admin` (Zero-Trust Auth + RBAC) |
| Kiểm thử & CI Gate | Vitest (Governance Gate) + `secret-scan.mjs` + ESLint (`--max-warnings=0`) |
