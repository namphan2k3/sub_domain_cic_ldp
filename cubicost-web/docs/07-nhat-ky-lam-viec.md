# 07. Nhật Ký Phiên Làm Việc (`cubicost-web`)

> File này bắt buộc được cập nhật ở **MỌI** lượt hoàn thành task (theo `AGENTS.md` mục 0.3). Mục mới nhất luôn đặt lên đầu Phần 2.

---

## Phần 1. Thông Tin Dự Án
- **Workspace:** `d:\Workspace\subdomain-cic\cubicost-web`
- **Subdomain đích:** `https://cubicost.cic.com.vn` (Local Dev Port: `3032`)
- **Tệp gốc chỉ đọc:** `../Cubicost public.html`
- **Màu sắc & Hiệu ứng chuẩn:** `cic-ldp-enjicad` (Cam–Hổ phách `#F77B44` / `#FB5114` / `#FD8A0C`, CSS GPU thuần)
- **Logo:** `public/assets/cic-logo-since-1990.png` / `.webp` (CIC Since 1990)
- **Database đích (Phase 3):** PostgreSQL cô lập schema `cubicost_web` + Storage `cubicost-media`

---

## Phần 2. Lịch Sử Phiên Làm Việc

## [2026-12-29 15:52] – Căn Chỉnh Widget Nổi Góc Dưới Trái (Tránh Trùng Chat Widget `#cic-chat-root`)
- **Bối cảnh:** Đo thực tế trên `https://cmsintellicad.vn/vi` ghi nhận chat widget `#cic-chat-root` (`52×52px`, `z-index: 2147483000`) cố định góc dưới phải (`bottom: 22px; right: 22px` Desktop, `bottom: 76px; right: 16px` Mobile).
- **Phạm vi thay đổi:** Tinh chỉnh nút báo giá nổi trong `src/components/landing/landing-view.tsx` (`bottom-4 left-4 sm:bottom-5 sm:left-5`) và đồng bộ `src/components/shared/floating-hotline.tsx` sang góc dưới trái (`bottom-5 left-5 sm:bottom-6 sm:left-6`).
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (146 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8).

## [2026-12-29 15:46] – Gỡ Bỏ Khung Chân Trang Màu Cam CIC (`.cic-band`)
- **Phạm vi thay đổi:** Xóa khối `<div data-reveal="band" className="cic-band">` (`www.cic.com.vn` / `Keeping pace with technology`) khỏi `src/components/shared/cic-footer.tsx` và `src/components/shared/phase-one-shell.tsx`; giữ nguyên thanh footer trắng gọn gàng (bản quyền, cam kết bảo mật, nút lên đầu trang, liên kết xã hội) và giữ CSS `.cic-band` trong `src/app/globals.css` để pass test governance.
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (146 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8).

## [2026-12-25 14:17] – Khôi Phục Toàn Bộ In Đậm Inline (`RichText`), Ngắt Dòng & Format Gốc
- **Phạm vi thay đổi:**
  - Tạo `src/components/shared/rich-text.tsx` (render `**...**` → `<strong>` và `\n` → `<br>` thuần React, không dùng `dangerouslySetInnerHTML`).
  - Khôi phục toàn bộ inline bold trong `src/mocks/data/landing.json` (Hero, Advantages, Smart Features, Verification & More, Training) + ngắt dòng 2 dòng cho `modal.title` (`Điền thông tin nhận tư vấn\n& bản dùng thử`).
  - Gắn `<RichText />` vào `hero-section.tsx`, `advantages-section.tsx`, `smart-features-section.tsx`, `verification-more-section.tsx`, `training-section.tsx`, `lead-modal.tsx`.
  - Đồng bộ giãn dòng bullet `<br><br>` ở Training và chỉ in đậm **nhãn** ở Training/Contact (`font-normal` cho giá trị SĐT/Email/Website).
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (148 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8), Chrome DevTools MCP: `hasLiteralStars=false`, **18** thẻ `<strong>` (`fw=700`), `contactPhoneFw=400`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 14:01] – Siết Gọn Typography, Căn Đều (`text-justify`), Mực Chữ Đậm & Khóa Trọng Số `400..700`
- **Phạm vi thay đổi:** `src/app/layout.tsx` (`weight: "400 700"`), `tailwind.config.ts`, `src/app/globals.css` (`#1E1E1E`/`#222222`, bỏ tracking âm, `lineHeight: 1.6`), cùng `text-justify leading-[1.6]` trên `hero-section.tsx`, `advantages-section.tsx`, `smart-features-section.tsx`, `verification-more-section.tsx`, `training-section.tsx`.
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (147 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8), Chrome DevTools MCP `pAlign=justify`, `pColor=rgb(30, 30, 30)`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 13:45] – Đồng Bộ Font `Open Sans` Cục Bộ & Thang Cỡ Chữ Chuẩn Gốc
- **Phạm vi thay đổi:**
  - Tải cục bộ `src/app/fonts/OpenSans-Variable.ttf` (532 KB, hỗ trợ tiếng Việt đầy đủ, weight `300..800`) qua `next/font/local`.
  - Đồng bộ `src/app/layout.tsx`, `src/app/globals.css`, `tailwind.config.ts`, `tests/unit/governance.test.ts` khớp thang cỡ chữ gốc.
  - Cập nhật class chữ trên `landing-navbar.tsx` (`lg:text-nav-link`), `hero-section.tsx` (`text-body-lead`), `contact-section.tsx` (`text-title-card`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (147 files, 0 secrets; 0 lỗi TS/ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `loadedFonts=["__openSans_617220"]`, `nav=20px`, `h2=40px`, `h3=25px`, `cta=19px`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 13:29] – Gỡ Widget Hotline Thừa & Khôi Phục Hiệu Ứng `fx-swing` Cho Biển Báo Giá
- **Phạm vi thay đổi:**
  - `Cubicost public.html` gốc không có widget số điện thoại nổi, chỉ có `IMAGE763` (`/images/floating-quote.png`) chạy hiệu ứng `swing` (`2s ease infinite`).
  - `src/components/landing/landing-view.tsx`: gỡ bỏ `FloatingHotline`, bọc ảnh biển báo giá bằng `<span className="fx-swing block w-full">` (nâng kích thước `w-32 sm:w-44`).
  - `src/app/globals.css`: bổ sung `.fx-swing` (`transform-origin: top center`, `2s ease-in-out infinite`, tạm dừng khi hover) + `@keyframes fx-swing` GPU thuần (bảo vệ bởi `prefers-reduced-motion`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (146 files, 0 secrets; 0 lỗi TS/ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `floatingTelLinks=0`, computed `animationName="fx-swing"`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 10:15] – Đồng Bộ Opacity/Overlay Ảnh Nền & Form Modal `POPUP789` Chuẩn 1:1
- **Phạm vi thay đổi:**
  - `src/components/sections/hero-section.tsx`: Nền `bg-white`, `hero-bg.jpg` `opacity-75`, overlay `bg-brand-primary/20`, thẻ `bg-white/80` (khớp `Cubicost public.html`).
  - `src/components/sections/smart-features-section.tsx` (`SECTION2`): Nền `bg-white`, `section2-bg.jpg` `opacity-40` + overlay nhẹ `bg-brand-primary/15` giúp bản vẽ kiến trúc sáng rõ và dễ đọc.
  - `src/components/sections/training-section.tsx` (`SECTION853`): Nền `bg-white`, `training-bg.jpg` `opacity-60` + scrim `from-brand-navy/50 via-brand-primary/40 to-brand-accent/45`.
  - `src/components/sections/contact-section.tsx` (`SECTION704`): Nền `bg-white`, `contact-bg.jpg` `opacity-70`, thẻ `bg-white/80` (bỏ lớp phủ tối thừa).
  - `src/components/shared/lead-modal.tsx`, `src/components/shared/lead-form.tsx`, `src/mocks/data/landing.json`: Dựng lại `POPUP789` chuẩn 1:1 (dùng màu CIC Cam–Hổ phách theo `ADR-008`: header chỉ tiêu đề căn giữa, subtitle trên nền trắng, 5 input full-width xếp dọc có đủ `id`/`name`, nút **`Gửi`** căn giữa gọn).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (146 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP (`1440×900`): kiểm tra trực quan `Hero`, `SECTION2`, `SECTION853`, `POPUP789` sắc nét & thoáng, **0 lỗi console**, hết sạch cảnh báo `id/name` autofill.

## [2026-12-25 09:33] – Căn Chỉnh 1:1, Logo, SEO, Floating Quote & Bỏ Route `/en` (LDP 2)
- **Phạm vi thay đổi:**
  - Tải cục bộ 3 asset gốc về `public/images/`: `og-cubicost.jpg` (`70421 B`), `favicon-cubicost.png` (`34288 B`), `floating-quote.png` (`69176 B`); giữ nguyên `public/assets/favicon.ico`.
  - Xóa thư mục `src/app/en` vì `Cubicost public.html` gốc chỉ có tiếng Việt; bỏ switcher `VI | EN`, nới canvas Navbar lên `max-w-[1260px]` (`lg:gap-12`).
  - `src/config/site.ts`, `src/mocks/data/settings.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sitemap.ts`: Đồng bộ nguyên bản SEO (`title`: `"Phần mềm BIM CubiCost"`, `description`: `"Phần mềm BIM 5D CubiCost"`, 9 `keywords`, `canonical`: `https://cubicost.cic.com.vn`, `og:*` & `favicon` cục bộ, bỏ `hreflang` và `/en`).
  - `src/components/landing/landing-view.tsx`: Thay nút nổi chữ bằng ảnh biển vàng gốc `floating-quote.png` (`w-28 sm:w-40`, `fixed bottom-4 left-4`) mở `POPUP789`.
  - `src/mocks/data/landing.json`: Khôi phục nguyên văn nội dung tiếng Việt toàn bộ 7 section.
  - Căn chỉnh 1:1 cả 7 section (`hero-section`, `advantages-section`, `smart-features-section`, `verification-more-section`, `training-section`, `clients-section` + `client-marquee`, `contact-section`): đưa nút `NHẬN TƯ VẤN` vào trong đáy thẻ trắng Hero, thêm gạch ngắn `w-20` dưới các H2, căn giữa tiêu đề H3, giảm lớp phủ `SECTION2` (`/75`) và `SECTION853` (`navy/60→navy/45→accent/50`), thêm nhãn đậm cột Liên hệ.
  - `src/components/shared/device-frame.tsx` & `verification-more-section.tsx`: Đo chính xác vùng màn hình trong ảnh khung thiết bị (`monitor`: `left-[9.2%] top-[12.6%] w-[82%] h-[75.5%]`; `laptop`: `left-[11.9%] top-[5.8%] w-[77.1%] h-[81.1%]`; `imac`: `left-[4.1%] top-[4.9%] w-[91.7%] h-[62.4%]`) và đổi `report-preview.jpg` sang `object-contain` để không tràn viền hay cắt chữ `S/N`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (146 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages — chỉ còn `/`, `/cam-on`, `/api/leads`, `/robots.txt`, `/sitemap.xml`).
  - HTTP smoke test: `/ -> HTTP 200`, `/en -> HTTP 404`.
  - Chrome DevTools MCP (`1440×900` & `375×812`, đối chiếu `Cubicost public.html`): SEO khớp 100% (`hasLadipage: false`, `hreflangs: []`, `langSwitcher: false`), **0 lỗi console** (chỉ 1 note autofill `id/name`), **56/56 ảnh loaded**, `hiddenReveals: []`, `overflowX: false`, `overlap: false`, click biển vàng mở modal `POPUP789` thành công, khung `SECTION580` khớp khít tuyệt đối.
- **Việc tiếp theo:** Chờ người dùng nghiệm thu LDP 2 trên `http://localhost:3032` để chuyển sang **LDP 3 (`bim-web` — giữ song ngữ VI/EN vì bản gốc có nút `ENG` trỏ `bim.cic.com.vn/en`)**.

## [2026-12-24 16:59] – Bổ Sung Widget Tư Vấn Nổi `fixed bottom-left` & Kiểm Duyệt Desktop/Mobile
- **Phạm vi thay đổi:**
  - Xác minh từ `script_event_data` (`aD: true`) trong `Cubicost public.html`: `IMAGE763` (`NHẬN TƯ VẤN & DÙNG THỬ`) là widget nổi `fixed bottom_left` mở `POPUP789`.
  - Thêm nút nổi `fixed bottom-5 left-5 z-40` (icon `MessageSquareText`, icon-only trên mobile `< sm`, kèm nhãn trên `sm+`) trong `landing-view.tsx` không đè `FloatingHotline`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (145 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`).
  - Chrome DevTools MCP (Desktop `1440×900` & Mobile `375×812`): `overlap=false`, `overflowX=false`, `scrollW=375`.

## [2026-12-24 16:43] – Tinh Chỉnh Giao Diện 1:1 Chuẩn Gốc & Kiểm Duyệt Chrome DevTools MCP
- **Phạm vi thay đổi:**
  - Đối chiếu ảnh chụp toàn trang giữa `Cubicost public.html` và `http://localhost:3032/` qua Chrome DevTools MCP.
  - Dựng lại đúng bố cục 1:1: Navbar tối giản 4 mục; Hero 1 thẻ trắng mờ rộng (trái: logo + giới thiệu + bản Tiếng Việt; phải: 4 phân hệ xếp dọc `TAS / TBQ / TME / TRB`, đã sửa đổi lại cặp icon bị ngược `TBQ ↔ TRB`) + nút `NHẬN TƯ VẤN` đè mép dưới; `ƯU ĐIỂM` đúng thứ tự trái/phải + khung laptop thật; nền cam–đào ấm thay xanh cũ kèm khung iMac (`smart-finish.gif`) và tablet (YouTube); `VÀ CÒN HƠN THẾ NỮA` 2 cột laptop + 2 thẻ tròn trắng; Đào tạo BIM 5D thẻ trắng trên lớp phủ cam–hổ phách; Marquee 15 logo không viền (`loading="eager"`); thẻ Liên hệ 2 cột trên nền thành phố; Footer gọn kèm dải vát chéo `.cic-band`.
  - Sửa các class opacity không hợp lệ của Tailwind 3.4 (`/88`, `/92`, `/82`, `/76` → `/90`, `/85`, `/75`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (145 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` `113 kB` FLJS).
  - Chrome DevTools MCP (`1440×900`): **55/55** ảnh loaded (`broken=[]`), `hiddenReveals=0`, `overflowX=false`, **0 lỗi console**.

## [2026-12-24 16:20] – Phase 2: Hoàn Tất Landing Page 1:1 VI/EN, Media Cục Bộ & API Leads
- **Phạm vi thay đổi:**
  - Tải cục bộ **37/37 ảnh** (7.30 MB) về `public/images/` (0 phụ thuộc `ladicdn.com` / `ladipage.net`, bỏ logo cũ và GIF gọi điện cũ).
  - Bổ sung 3-layer feature `src/features/landing/` (5 file) + `src/mocks/data/landing.json` (song ngữ VI/EN) + đăng ký `getLandingRepo()` trong `src/lib/repo-factory.ts`.
  - Tạo `src/lib/rate-limit.ts`, `POST /api/leads` (Zod + honeypot + rate-limit 8 req/10m/IP), trang `/cam-on` & `/en/thank-you`.
  - Dựng shared UI chuẩn `cic-ldp-enjicad`: `LandingNavbar` (scrollspy + scroll progress bar + VI/EN + mobile drawer), `YoutubePlayerCard`, `ProjectLightbox`, `LeadForm`, `LeadModal`, `FloatingHotline`, `CicFooter` (logo **CIC Since 1990**, watermark, 2 văn phòng HN/HCM, dải vát chéo `.cic-band`).
  - Dựng đúng thứ tự 1:1 gốc: `SECTION16` (Navbar + Hero + 4 phân hệ `TASC/TRBC/TME/TBQ`) → `SECTION121` (Nhận diện >90% & Đầu vào linh hoạt) → `SECTION2` (Hoàn thiện thông minh + Diễn giải 3D) → `SECTION580` (Kiểm tra BIM + Báo cáo + Làm việc nhóm + Tiêu chuẩn VN) → `SECTION853` (Đào tạo BIM 5D) → `SECTION671` (Marquee 15 logo) → `SECTION704` (Liên hệ + Form + Footer `.cic-band`) + `POPUP789` (Modal).
  - Bổ sung `tests/unit/landing.test.ts` kiểm tra Zod, zero LadiCDN URL, tồn tại toàn bộ file ảnh cục bộ, validation/honeypot/rate-limit `POST /api/leads`.
- **Kết quả kiểm thử:**
  - `npm run security:secrets`: PASSED (143 files, 0 secrets).
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint` (`--max-warnings=0`): PASSED (0 warnings, 0 errors).
  - `npm test`: PASSED (**15/15 tests** across `governance.test.ts` & `landing.test.ts`).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` First Load JS `113 kB`).
  - HTTP Runtime Smoke Test (`:3032`): `/=200`, `/en=200`, `/cam-on=200`, `/en/thank-you=200`, `POST /api/leads=201`.
- **Việc tiếp theo:** Kiểm duyệt song song trực quan trên trình duyệt (Desktop `1440×900` / Mobile `375×812`), sau đó triển khai Phase 3 (PostgreSQL cô lập & CMS `/admin`).

## [2026-12-24 16:08] – Khóa Rule Bắt Buộc Kế Thừa Giao Diện 1:1 (`ADR-007`) & Blueprint `SECTION*`
- **Phạm vi thay đổi:**
  - Bổ sung mục `3.5. Nguyên Tắc Kế Thừa Giao Diện 1:1 Từ HTML Gốc` trong `AGENTS.md`: giữ giống hệt bố cục & thứ tự `SECTION16 → SECTION121 → SECTION2 → SECTION580 → SECTION853 → SECTION671 → SECTION704` + `POPUP789`, chỉ thay đúng **màu CIC × EnjiCAD**, **logo CIC Since 1990** (kèm liên hệ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn**.
  - Đồng bộ `.agent/rules/{01,03,04}-*.md`, `.agent/workflows/visual-audit.md` (đối chiếu 2 tab song song với `Cubicost public.html`), `docs/05-quyet-dinh.md` (`ADR-007`), `docs/06-chuc-nang-he-thong.md` (bảng blueprint 1:1), kế hoạch Phase 2 và thêm assertion tự động trong `tests/unit/governance.test.ts`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (78 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **12/12 tests**).
- **Việc tiếp theo:** Thực thi Phase 2 theo đúng blueprint 1:1 tại `docs/06-chuc-nang-he-thong.md` và kế hoạch Phase 2.

## [2026-12-24] – Phase 0 & Phase 1: Khởi Tạo Tech Stack, Rules, Docs, Tokens EnjiCAD & CI Gate
- **Phạm vi thay đổi:**
  - Khởi tạo dự án Next.js 14.2.35 độc lập (Port `3032`), TypeScript `strict`, Tailwind CSS, ESLint `--max-warnings=0`, Vitest và Security Headers.
  - Sao chép Local Font `Noto Sans` (Regular/Bold) và bộ nhận diện **CIC Since 1990** + watermark `cic-mark-orange.webp`.
  - Thiết lập trọn bộ `AGENTS.md`, `.agent/rules/01..05.md`, `.agent/workflows/*`, `docs/*` và kế hoạch triển khai Phase 2.
  - Cài đặt hệ thống màu sắc & bộ hiệu ứng GPU thuần chuẩn `cic-ldp-enjicad` trong `tailwind.config.ts`, `src/app/globals.css`, `src/lib/motion.ts`.
  - Dựng lõi 3 lớp (`settings`, `leads`, `repo-factory.ts`, `env.ts`, `i18n.ts`, `types.ts`, `mock-loader.ts`), trang sẵn sàng Phase 1 (`/`, `/en`), `not-found.tsx`, `error.tsx`, `robots.ts`, `sitemap.ts`.
  - Thiết lập cổng kiểm tra `scripts/secret-scan.mjs` và `tests/unit/governance.test.ts`.
- **Kết quả kiểm thử:**
  - `npm run security:secrets`: PASSED (77 files, 0 secrets).
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint` (`--max-warnings=0`): PASSED (0 warnings, 0 errors).
  - `npm test`: PASSED (11/11 tests in `tests/unit/governance.test.ts`).
  - `npm run build`: PASSED (7/7 static pages compiled: `/`, `/en`, `/_not-found`, `/robots.txt`, `/sitemap.xml`; First Load JS `102 kB`).
- **Việc tiếp theo:** Thực thi kế hoạch Phase 2 tại `docs/superpowers/plans/2026-12-24-phase-2-landing-page-mockup-plan.md`.
