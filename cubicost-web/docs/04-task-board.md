# 04. Task Board Dự Án `cubicost-web` (cubicost.cic.com.vn)

**Giai đoạn hiện tại:** Hoàn tất **Phase 2 (Landing Page 1:1 VI/EN, Media cục bộ, `POST /api/leads`, Hiệu ứng EnjiCAD)** → Sẵn sàng **Phase 3 (PostgreSQL cô lập)** & kiểm duyệt Chrome DevTools MCP
**Ký hiệu:** ⬜ Chưa làm · 🔄 Đang làm · ✅ Hoàn thành

## Các Mốc Kiểm Soát Lớn
- **Phase 0:** Kiểm toán tệp di sản `Cubicost public.html`, chốt kiến trúc, ADRs → ✅ **HOÀN THÀNH**
- **Phase 1:** Khởi tạo `cubicost-web` (Port `3032`), Design Tokens & Effects chuẩn `cic-ldp-enjicad`, Logo **CIC Since 1990**, Rules/Workflows/Docs & `ci:gate` → ✅ **HOÀN THÀNH**
- **Phase 2:** Tải cục bộ 37 ảnh (7.30 MB), tầng dữ liệu 3 lớp `landing`, dựng đủ section 1:1 VI/EN, `POST /api/leads`, `/cam-on`, `landing.test.ts` → ✅ **HOÀN THÀNH**
- **Phase 3:** PostgreSQL cô lập `cubicost_web` + Storage `cubicost-media` + `db.repo.ts` + Parity tests → ⬜ **CHỜ TRIỂN KHAI**
- **Phase 4:** CMS `/admin` Zero-Trust + SMTP + Turnstile/reCAPTCHA v2 + Go-Live → ⬜ **CHỜ TRIỂN KHAI**

## Chi Tiết Phase 0 & 1 (Hoàn Thành ✅)
- [x] ✅ Kiểm toán cấu trúc, số ảnh (79), form (2) và nội dung cũ trong `Cubicost public.html`.
- [x] ✅ Chốt mô hình 3 repo Next.js 14 độc lập, phạm vi Phase 0–1, đồng bộ thông tin liên hệ CIC mới + song ngữ VI/EN.
- [x] ✅ Sao chép Local Font `Noto Sans` (Regular/Bold) và bộ nhận diện **CIC Since 1990** (PNG/WEBP/ICO).
- [x] ✅ Cấu hình Next.js 14.2.35, TypeScript `strict`, Tailwind CSS (màu & typography chuẩn EnjiCAD × CIC), ESLint `--max-warnings=0`, Vitest và Security Headers.
- [x] ✅ Viết đầy đủ `AGENTS.md`, `.agent/rules/01..05.md`, `.agent/workflows/*`, `docs/*` và kế hoạch Phase 2.
- [x] ✅ Dựng lõi 3 lớp (`settings`, `leads`, `repo-factory.ts`, `env.ts`, `i18n.ts`, `motion.ts`), trang kiểm tra sẵn sàng Phase 1 (`/`, `/en`), `secret-scan.mjs` và `governance.test.ts`.
