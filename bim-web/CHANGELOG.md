# Changelog – CIC BIM Consulting (`bim.cic.com.vn`)

## [0.2.0] - 2026-12-24 (Phase 2)
### Added
- Localized all 28 landing page assets (1.84 MB) into `public/images/` with zero external LadiCDN dependency.
- Built 3-layer `src/features/landing/` module with full VI/EN content in `src/mocks/data/landing.json`.
- Added `POST /api/leads` (Zod validation, honeypot trap, IP rate-limiting) plus `/cam-on` & `/en/thank-you` confirmation routes.
- Built complete 1:1 layout-faithful landing sections with CIC × EnjiCAD palette, CIC Since 1990 logo, GPU-only effects, sticky scrollspy navbar, YouTube click-to-play cards, project lightbox, lead modal, floating hotline, and slanted `.cic-band` footer.
- Added `tests/unit/landing.test.ts` and passed full `ci:gate`, production build, and HTTP smoke verification.

## [0.1.0] - 2026-12-24 (Phase 0 & Phase 1)
### Added
- Khởi tạo dự án Next.js 14.2.35 độc lập (Port `3033`), TypeScript `strict`, Tailwind CSS, ESLint `--max-warnings=0`, Vitest và HTTP Security Headers.
- Thiết lập hệ thống Design Tokens màu cam–hổ phách CIC & bộ hiệu ứng chuyển động GPU thuần theo `cic-ldp-enjicad` (`.cic-gradient-btn`, `.cic-band`, `.fx-btn`, `.fx-shine`, `.fx-lift`, `.fx-icon`, `.fx-float`, `.fx-pulse`, `[data-reveal]`, `.marquee-track`).
- Sao chép Local Font `Noto Sans` (Regular/Bold) và bộ nhận diện **CIC Since 1990** (PNG/WEBP/ICO).
- Thiết lập đầy đủ Hiến pháp `AGENTS.md`, `.agent/rules/01..05.md`, `.agent/workflows/*`, bộ tài liệu `docs/` và kế hoạch triển khai Phase 2.
- Dựng lõi kiến trúc 3 lớp (`settings`, `leads`, `repo-factory.ts`, `env.ts`, `i18n.ts`, `motion.ts`) và trang kiểm tra sẵn sàng Phase 1 (`/`, `/en`).
- Thiết lập cổng kiểm tra bảo mật & quy chuẩn tự động (`scripts/secret-scan.mjs`, `tests/unit/governance.test.ts`).
