# CIC Allplan (`allplan.cic.com.vn`)

Landing page **Phần mềm BIM Allplan Engineering** của **Công ty Cổ phần Công nghệ và Tư vấn CIC**, xây dựng theo chuẩn kiến trúc 3 lớp (`consoft-web` & `robot-web`) và ngôn ngữ thiết kế / hiệu ứng **EnjiCAD** (`cic-ldp-enjicad`).

## Tech Stack
- **Framework:** Next.js 14.2 (App Router) + React 18 + TypeScript (`strict`)
- **Styling & Motion:** Tailwind CSS + Local Font `Noto Sans` + CSS GPU thuần (Zero-JS Animation Libraries)
- **Validation & Data:** Zod (`camelCase`) + Kiến trúc 3 lớp `UI → service → repository → mock | db`
- **Database (Phase 3):** PostgreSQL / Supabase cô lập schema `allplan_web` + Storage `allplan-media`
- **Testing & CI Gate:** Vitest + `secret-scan.mjs` + ESLint (`--max-warnings=0`)

## Chạy cục bộ (Port `3031`)
```bash
cp .env.example .env.local
npm install
npm run dev
```

## Cổng kiểm tra bắt buộc trước khi commit
```bash
npm run ci:gate
npm run build
```

## Tài liệu bắt buộc
- Hiến pháp AI: [AGENTS.md](./AGENTS.md)
- Quy chuẩn: [`.agent/rules/`](./.agent/rules/) & [`.agent/workflows/`](./.agent/workflows/)
- Bản đồ tài liệu: [docs/00-bat-dau-tu-day.md](./docs/00-bat-dau-tu-day.md)
- Kế hoạch Phase 2: [docs/superpowers/plans/2026-12-24-phase-2-landing-page-mockup-plan.md](./docs/superpowers/plans/2026-12-24-phase-2-landing-page-mockup-plan.md)
