# Bắt Đầu Từ Đây (`cubicost-web` – cubicost.cic.com.vn)

## 1. Dự Án Là Gì?
Landing page chính thức của **Phần mềm BIM 5D Cubicost** (cubicost.cic.com.vn) thuộc **Công ty Cổ phần Công nghệ và Tư vấn CIC** (*"Nhịp bước cùng công nghệ."*), chuyển đổi từ tệp LadiPage HTML di sản `Cubicost public.html` sang **Next.js 14.2 + TypeScript `strict` + Tailwind CSS + PostgreSQL cô lập (`cubicost_web`)** với hệ màu và hiệu ứng chuyển động lấy cảm hứng từ **`cic-ldp-enjicad`**.

- **Nhận diện:** Logo **CIC Since 1990**, tông màu cam–hổ phách EnjiCAD (`#F77B44` / `#FB5114` / `#FD8A0C`), địa chỉ **VG Building, 235 Nguyễn Trãi** & **Chi nhánh TP.HCM**, Hotline BIM `088 691 6666` / `088 645 2020`.
- **Ngôn ngữ:** Song ngữ **Tiếng Việt (`/`)** và **Tiếng Anh (`/en`)**.
- **Port phát triển cục bộ:** `http://localhost:3032`.

## 2. Phương Pháp Triển Khai (Mock-First, Zero-UI-Rewrite)
```
Giao diện (Server/Client)  →  service.ts  →  repository.ts  →  mock.repo.ts | db.repo.ts
```

## 3. Bản Đồ Tài Liệu (`docs/`)
| Muốn tra cứu nội dung gì? | Đọc tài liệu nào? |
| :--- | :--- |
| Hiến pháp bắt buộc cho AI | `../AGENTS.md` & `../.agent/rules/01..05.md` |
| Sitemap VI/EN & các neo section | `01-sitemap.md` |
| Mô hình dữ liệu (`cubicost_web`) | `02-data-model.md` |
| Kiến trúc 3 lớp `UI → service → repository` | `03-kien-truc.md` |
| Bảng tiến độ theo Phase (0..4) | `04-task-board.md` |
| Hồ sơ quyết định kiến trúc (ADRs) | `05-quyet-dinh.md` |
| Kiểm toán HTML gốc & đặc tả chức năng | `06-chuc-nang-he-thong.md` |
| **Nhật ký phiên làm việc bắt buộc** | `07-nhat-ky-lam-viec.md` |
| Lộ trình Bảo mật Zero-Trust & SEO 3 cấp | `08-security-and-seo-roadmap.md` |
| **Nhật ký Update Production (`cubicost_web`)** | `11-nhat-ky-update-production.md` |
| Hệ thống màu sắc & hiệu ứng UI chuẩn EnjiCAD | `features/01-he-thong-hieu-ung-va-mau-sac-ui.md` |
| Kế hoạch chi tiết Phase 2 (dựng giao diện landing page) | `superpowers/plans/2026-12-24-phase-2-landing-page-mockup-plan.md` |
