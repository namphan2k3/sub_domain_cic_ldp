# 07. Nhật Ký Phiên Làm Việc (`bim-web`)

> File này bắt buộc được cập nhật ở **MỌI** lượt hoàn thành task (theo `AGENTS.md` mục 0.3). Mục mới nhất luôn đặt lên đầu Phần 2.

---

## Phần 1. Thông Tin Dự Án
- **Workspace:** `d:\Workspace\subdomain-cic\bim-web`
- **Subdomain đích:** `https://bim.cic.com.vn` (Local Dev Port: `3033`)
- **Tệp gốc chỉ đọc:** `../Tư vấn BIM.html`
- **Màu sắc & Hiệu ứng chuẩn:** `cic-ldp-enjicad` (Cam–Hổ phách `#F77B44` / `#FB5114` / `#FD8A0C`, CSS GPU thuần)
- **Logo:** `public/assets/cic-logo-since-1990.png` / `.webp` (CIC Since 1990)
- **Database đích (Phase 3):** PostgreSQL cô lập schema `bim_web` + Storage `bim-media`

---

## Phần 2. Lịch Sử Phiên Làm Việc

## [2026-12-29 15:52] – Chuyển Widget Hotline Nổi Sang Góc Dưới Trái (Tránh Trùng Chat Widget `#cic-chat-root`)
- **Bối cảnh:** Đo thực tế trên `https://cmsintellicad.vn/vi` ghi nhận chat widget `#cic-chat-root` (`52×52px`, `z-index: 2147483000`) cố định góc dưới phải (`bottom: 22px; right: 22px` Desktop, `bottom: 76px; right: 16px` Mobile).
- **Phạm vi thay đổi:** Chuyển nút hotline nổi trong `src/components/shared/floating-hotline.tsx` sang góc dưới trái (`bottom-5 left-5 sm:bottom-6 sm:left-6`).
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (140 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (10/10).

## [2026-12-29 15:46] – Gỡ Bỏ Khung Chân Trang Màu Cam CIC (`.cic-band`)
- **Phạm vi thay đổi:** Xóa khối `<div data-reveal="band" className="cic-band">` (`www.cic.com.vn` / `Keeping pace with technology`) khỏi `src/components/shared/cic-footer.tsx` và `src/components/shared/phase-one-shell.tsx`; giữ nguyên thanh footer trắng gọn gàng (bản quyền, cam kết bảo mật, nút lên đầu trang, liên kết xã hội) và giữ CSS `.cic-band` trong `src/app/globals.css` để pass test governance.
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (140 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (10/10).

## [2026-12-25 15:08] – Nâng Cấp `ProjectCarousel` Sang Dải Trượt Ngang GPU Mượt (`translate3d`)
- **Nguyên nhân:** Cắt mảng 3 phần tử (`items.slice`) vào grid tĩnh khiến chuyển slide giật tức thì, nháy ảnh do lazy-load, và nhảy chiều cao section khi caption khác số dòng.
- **Khắc phục (`bim-web`, `allplan-web`, `cubicost-web`):**
  - `src/components/shared/project-carousel.tsx`: giữ mount sẵn toàn bộ slide với `loading="eager"` trong flex track trượt ngang GPU `translate3d(-${(safeIndex * 100) / perView}%, 0, 0)` (`duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`), responsive `perView` (3/2/1 qua `matchMedia`, SSR-safe mặc định `3`).
  - Giữ rãnh trắng hai bên (`px-12 sm:px-14`) và mũi tên đứng yên (không `fx-btn`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED cả 3 repo (`bim-web` 142, `allplan-web` 134, `cubicost-web` 148 files; 0 secrets; 0 lỗi TS/ESLint; **15/15 tests** mỗi repo).
  - `npm run build`: PASSED (`bim-web` 10/10, `allplan-web` 8/8).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `brokenBefore=0`, **`heightDelta=0`**, **`arrowTopDelta=0`**, `transitionProperty=transform`, `transitionDuration=0.5s`, `prevGap=nextGap=16px` (Desktop) / `8px` (Mobile), `overflowX=false`, **0 lỗi console**.

## [2026-12-25 14:17] – Khôi Phục In Đậm Inline (`RichText`), Ngắt Dòng Modal & Format Gốc
- **Phạm vi thay đổi:**
  - Tạo `src/components/shared/rich-text.tsx` thuần React.
  - Khôi phục in đậm `**Dịch vụ Tư vấn BIM**` (VI) / `**BIM Consulting**` (EN) ở Hero và ngắt 2 dòng `modal.subtitle` trong `src/mocks/data/landing.json`.
  - Gắn `<RichText />` vào `hero-section.tsx`, `lead-modal.tsx`; chỉnh `training-section.tsx` (giãn dòng bullet `<br><br>`, chỉ đậm `Liên hệ:`, pill CTA `text-caption-min font-normal uppercase`); chỉnh `contact-section.tsx` (`font-normal` cho giá trị SĐT/Email/Website).
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (142 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (10/10), Chrome DevTools MCP: `hasLiteralStars=false`, **7** thẻ `<strong>` (`fw=700`), `contactPhoneFw=400`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 14:01] – Siết Gọn Typography, Căn Đều (`text-justify`), Mực Chữ Đậm & Khóa Trọng Số `400..700`
- **Phạm vi thay đổi:** `src/app/layout.tsx` (`weight: "400 700"`), `tailwind.config.ts`, `src/app/globals.css` (`#1E1E1E`/`#222222`, bỏ tracking âm, `lineHeight: 1.6`), cùng `text-justify leading-[1.6]` trên `hero-section.tsx`, `challenges-section.tsx`, `services-section.tsx`, `training-section.tsx`.
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (141 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (10/10), Chrome DevTools MCP `pAlign=justify`, `pColor=rgb(30, 30, 30)`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 13:45] – Đồng Bộ Font `Open Sans` Cục Bộ & Thang Cỡ Chữ Chuẩn Gốc
- **Phạm vi thay đổi:**
  - Tải cục bộ `src/app/fonts/OpenSans-Variable.ttf` (532 KB, hỗ trợ tiếng Việt đầy đủ, weight `300..800`) qua `next/font/local`.
  - Đồng bộ `src/app/layout.tsx`, `src/app/globals.css`, `tailwind.config.ts`, `tests/unit/governance.test.ts` khớp thang cỡ chữ gốc.
  - Cập nhật class chữ trên `landing-navbar.tsx` (`lg:text-nav-link`), `hero-section.tsx` / `services-section.tsx` / `cooperation-section.tsx` (`text-body-lead`), `contact-section.tsx` & `project-carousel.tsx` (`text-title-card`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (141 files, 0 secrets; 0 lỗi TS/ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `loadedFonts=["__openSans_617220"]`, `nav=20px`, `h1=42px`, `h2=40px`, `h3=25px`, `p/li=16px`, `cta=19px`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 13:29] – Thêm Hiệu Ứng Rung Chuông `fx-ring` Cho Icon Hotline Gốc
- **Phạm vi thay đổi:**
  - `Tư vấn BIM.html` gốc có `GROUP982` (`088 691 6666`) kèm icon điện thoại động (`call-icon-5.gif`).
  - `src/app/globals.css`: bổ sung `.fx-ring` (`2.2s ease-in-out infinite`) + `@keyframes fx-ring` GPU thuần (bảo vệ bởi `prefers-reduced-motion`).
  - `src/components/shared/floating-hotline.tsx`: gắn `fx-ring` lên icon `<PhoneCall>`, giữ nguyên vòng `fx-pulse` của nút hotline.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (140 files, 0 secrets; 0 lỗi TS/ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `floatingTelLinks=1`, computed `beforeAnim="fx-pulse"`, icon `animationName="fx-ring"`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 11:02] – Sửa Lỗi Nhảy Hover & Chồng Ảnh Ở Nút Mũi Tên Carousel (Cả 3 Repo)
- **Nguyên nhân:** Nút Prev/Next dùng chung `fx-btn` (`.fx-btn:hover { transform: translateY(-2px); }`) với `-translate-y-1/2` (`transform: translateY(-50%)`) khiến hover ghi đè transform làm nút nhảy xuống ~18px; vị trí `left-2`/`right-2` làm nút dính vào mép ảnh 2 bên.
- **Khắc phục:**
  - `src/components/sections/projects-section.tsx`: mở rộng container `max-w-[1260px]` → `max-w-[1360px]`.
  - `src/components/shared/project-carousel.tsx` (đồng bộ cả `bim-web`, `allplan-web`, `cubicost-web`): thêm rãnh trắng hai bên `px-12 sm:px-14`, đặt nút ở `left-0`/`right-0`, **bỏ `fx-btn`**, chỉ đổi màu mượt (`transition-colors duration-200`) để nút đứng yên tuyệt đối khi hover.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED cả 3 repo (`bim-web` 140 files, `allplan-web` 133 files, `cubicost-web` 146 files; 0 secrets; 0 lỗi TS/ESLint; **15/15 tests** mỗi repo).
  - `npm run build`: PASSED (`bim-web` 10/10, `allplan-web` 8/8).
  - Chrome DevTools MCP:
    - Desktop `1440×900` (`:3033` & `:3031`): khoảng cách sạch **`16px`** hai bên (`prevGap=16`, `nextGap=16`), dịch chuyển khi hover **`0px`** (`matrix(1, 0, 0, 1, 0, -20)` giữ nguyên), `overflowX: false`, **0 lỗi console**.
    - Mobile `375×812` (`:3033` & `:3031`): khoảng cách sạch **`8px`** hai bên, `overflowX: false`.
    - `:3032` (`cubicost-web`): `overflowX: false`, **0 lỗi console**.

## [2026-12-25 10:49] – Đối Chiếu 1:1 Tuyệt Đối Với `Tư vấn BIM.html` (`ADR-008`), SEO Gốc & Kiểm Duyệt Toàn Diện
- **Phạm vi thay đổi:**
  - Áp dụng đúng chính sách `ADR-008`: giữ màu **Cam–Hổ phách CIC** (vì trang gốc dùng màu xanh logo CIC cũ) + thay logo **CIC Since 1990** + **giữ song ngữ VI (`/`) & EN (`/en`)** (vì bản gốc có nút chuyển `ENG` → `/en`).
  - **SEO gốc cục bộ:** Tải cục bộ `public/images/og-bim.png` (113.5 KB) và `public/images/favicon-bim.png` (25.2 KB), giữ nguyên `public/assets/favicon.ico`. Đồng bộ `src/config/site.ts`, `src/mocks/data/settings.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/en/page.tsx` khớp `Tư vấn BIM - CIC` / `BIM Consulting - CIC`, mô tả gốc, đủ 21 keywords, canonical & `hreflang` `vi`/`en`, 0 tham chiếu `ladipage`/`ladicdn`.
  - **Nội dung & dữ liệu gốc (`src/mocks/data/landing.json`):** Khôi phục đầy đủ đoạn văn Hero, 4 đoạn Challenges, 11 gạch đầu dòng Services, giới thiệu Training; **sửa lỗi đảo scope** ở 4 dự án (`p2 Đại học Cần Thơ`, `p3 Tòa nhà văn phòng UDIC`, `p5 Nhà xưởng tại Bình Dương`, `p6 Chung cư Phúc Đạt`) đồng bộ cả VI & EN; cập nhật nút modal thành `Gửi` / `Submit`.
  - **Khớp bố cục 1:1 các component:**
    - `LandingNavbar`: mở rộng `max-w-[1260px]`, giữ `VI | EN`.
    - `HeroSection` (`SECTION16`): `brightness-110` + phủ ấm `bg-brand-primary/20`, khít viền màn hình `hero-pc.png` (`left-[2.6%] top-[3.5%] h-[71.6%] w-[94.8%]`), đưa nút `NHẬN TƯ VẤN` vào trong thẻ trắng mờ.
    - `ChallengesSection` (`SECTION977`): nền `bg-surface-editorial`, đường kẻ chữ thập tâm (`crosshair`) thay cho `border-t`.
    - `ServicesSection` (`SECTION2`) & `DeviceFrame`: nền bản vẽ `object-right-bottom opacity-50 brightness-110` + phủ ấm `bg-brand-primary/20`; tỉ lệ khung đo chính xác (`laptop`, `monitor`, `imac`); ảnh bảng tính `svc-qto` dùng `object-contain`.
    - `CooperationSection` (`SECTION1084`): kim tự tháp **2 trên (`Bước 1–2`) + 3 dưới (`Bước 3–5`)** thẻ viền nét đứt (bỏ vòng tròn số AI), nền `object-top opacity-30`, đưa `THỬ NGHIỆM MIỄN PHÍ` xuống làm nút CTA mở `LeadModal`.
    - `TrainingSection` (`SECTION1025`): nền `bg-surface-editorial`, ảnh bo tròn, CTA pill trắng bo `rounded-2xl`.
    - `ProjectsSection` / `ProjectCarousel` (`SECTION1119`): dải 3 ảnh liền mạch `lg:gap-0`, `aspect-[16/9]` + `object-contain` không cắt ảnh, mũi tên bên trong, bỏ chấm trượt.
    - `ClientsSection` (`SECTION671`): thay marquee lặp bằng **1 hàng tĩnh 7 logo** căn giữa.
    - `ContactSection` (`SECTION704`): nền `opacity-70` sạch trên `bg-white`, nhãn in đậm (`Địa chỉ:`, `CN TP.HCM:`, `Hotline:`, `Email:`, `Website:`), bỏ dòng cam kết bảo mật trùng lặp (đã có ở `CicFooter`).
    - `LeadModal` & `LeadForm` (`POPUP789`): header gradient chỉ tiêu đề căn giữa + nút `X` cách rộng (`px-12`), phụ đề trên thân trắng, 5 input xếp dọc có đủ `id`/`name`/`autoComplete` đúng thứ tự gốc, nút `Gửi` căn giữa.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (140 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`).
  - HTTP Runtime Smoke Test (`:3033`): `/` = 200, `/en` = 200, `/cam-on` = 200, `/en/thank-you` = 200.
  - Chrome DevTools MCP (viewport-by-viewport, đã reset `emulate`):
    - Desktop `1440×900` (`/`): SEO khớp 100%, `hasLadipage: false`, **29/29** ảnh loaded, `overflowX: false`, **0 lỗi/cảnh báo/issue console**, cả 8 section + `POPUP789` (mở từ cả `NHẬN TƯ VẤN` lẫn `THỬ NGHIỆM MIỄN PHÍ`) khớp 1:1.
    - Mobile `375×812` (`/`): `overflowX: false`, Hero & `POPUP789` hiển thị gọn đẹp.
    - English Desktop `1440×900` (`/en`): `title="BIM Consulting - CIC"`, **29/29** ảnh loaded, `overflowX: false`, **0 lỗi console**.

## [2026-12-24 16:43] – Tinh Chỉnh Giao Diện 1:1 Chuẩn Gốc & Kiểm Duyệt Chrome DevTools MCP
- **Phạm vi thay đổi:**
  - Đối chiếu ảnh chụp toàn trang giữa `Tư vấn BIM.html` và `http://localhost:3033/` qua Chrome DevTools MCP.
  - Dựng lại đúng bố cục 1:1: Navbar tối giản + chuyển ngữ thật `VI / EN`; Hero 1 thẻ trắng mờ rộng (trái: iMac lồng màn hình 3D khít viền; phải: 2 đoạn giới thiệu) + nút `NHẬN TƯ VẤN` đè mép dưới; lưới 2×2 không viền đúng thứ tự gốc (`Thiếu chuyên môn`, `Ngại thay đổi`, `Quản lý thông tin`, `Chi phí phát sinh`); `DỊCH VỤ BIM` 3 thẻ ngang rộng trên lớp phủ cam–đào ấm có khung laptop/màn hình thật; `HÌNH THỨC HỢP TÁC` 5 bước; `ĐÀO TẠO BIM 5D` + thanh pill CTA ngang bên dưới; Carousel 3 dự án có mũi tên & chấm chuyển slide; Marquee 7 logo không viền (`loading="eager"`); thẻ Liên hệ 2 cột trên nền thành phố; Footer gọn kèm dải vát chéo `.cic-band`.
  - Sửa các class opacity không hợp lệ của Tailwind 3.4 (`/88`, `/92`, `/84` → `/90`, `/85`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (138 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` `113 kB` FLJS).
  - Chrome DevTools MCP (`1440×900`): **36/36** ảnh loaded (`broken=[]`), `hiddenReveals=0`, `overflowX=false`, **0 lỗi console**.

## [2026-12-24 16:20] – Phase 2: Hoàn Tất Landing Page 1:1 VI/EN, Media Cục Bộ & API Leads
- **Phạm vi thay đổi:**
  - Tải cục bộ **28/28 ảnh** (1.84 MB) về `public/images/` (0 phụ thuộc `ladicdn.com` / `ladipage.net`, bỏ logo cũ và GIF gọi điện cũ).
  - Bổ sung 3-layer feature `src/features/landing/` (5 file) + `src/mocks/data/landing.json` (song ngữ VI/EN) + đăng ký `getLandingRepo()` trong `src/lib/repo-factory.ts`.
  - Tạo `src/lib/rate-limit.ts`, `POST /api/leads` (Zod + honeypot + rate-limit 8 req/10m/IP), trang `/cam-on` & `/en/thank-you`.
  - Dựng shared UI chuẩn `cic-ldp-enjicad`: `LandingNavbar` (scrollspy + scroll progress bar + VI/EN + mobile drawer), `YoutubePlayerCard`, `ProjectLightbox`, `LeadForm`, `LeadModal`, `FloatingHotline`, `CicFooter` (logo **CIC Since 1990**, watermark, 2 văn phòng HN/HCM, dải vát chéo `.cic-band`).
  - Dựng đúng thứ tự 1:1 gốc: `SECTION16` (Navbar + Hero) → `SECTION977` (4 thách thức) → `SECTION2` (3 dịch vụ BIM + YouTube 4D) → `SECTION1084` (5 bước thử nghiệm) → `SECTION1025` (Đào tạo BIM 5D) → `SECTION1119` (7 dự án + Lightbox) → `SECTION671` (Marquee 7 logo) → `SECTION704` (Liên hệ + Form + Footer `.cic-band`) + `POPUP789` (Modal).
  - Bổ sung `tests/unit/landing.test.ts` kiểm tra Zod, zero LadiCDN URL, tồn tại toàn bộ file ảnh cục bộ, validation/honeypot/rate-limit `POST /api/leads`.
- **Kết quả kiểm thử:**
  - `npm run security:secrets`: PASSED (134 files, 0 secrets).
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint` (`--max-warnings=0`): PASSED (0 warnings, 0 errors).
  - `npm test`: PASSED (**15/15 tests** across `governance.test.ts` & `landing.test.ts`).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` First Load JS `114 kB`).
  - HTTP Runtime Smoke Test (`:3033`): `/=200`, `/en=200`, `/cam-on=200`, `/en/thank-you=200`, `POST /api/leads=201`.
- **Việc tiếp theo:** Kiểm duyệt song song trực quan trên trình duyệt (Desktop `1440×900` / Mobile `375×812`), sau đó triển khai Phase 3 (PostgreSQL cô lập & CMS `/admin`).

## [2026-12-24 16:08] – Khóa Rule Bắt Buộc Kế Thừa Giao Diện 1:1 (`ADR-007`) & Blueprint `SECTION*`
- **Phạm vi thay đổi:**
  - Bổ sung mục `3.5. Nguyên Tắc Kế Thừa Giao Diện 1:1 Từ HTML Gốc` trong `AGENTS.md`: giữ giống hệt bố cục & thứ tự `SECTION16 → SECTION977 → SECTION2 → SECTION1084 → SECTION1025 → SECTION1119 → SECTION671 → SECTION704` + `POPUP789`, chỉ thay đúng **màu CIC × EnjiCAD**, **logo CIC Since 1990** (kèm liên hệ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn**.
  - Đồng bộ `.agent/rules/{01,03,04}-*.md`, `.agent/workflows/visual-audit.md` (đối chiếu 2 tab song song với `Tư vấn BIM.html`), `docs/05-quyet-dinh.md` (`ADR-007`), `docs/06-chuc-nang-he-thong.md` (bảng blueprint 1:1), kế hoạch Phase 2 và thêm assertion tự động trong `tests/unit/governance.test.ts`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (78 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **12/12 tests**).
- **Việc tiếp theo:** Thực thi Phase 2 theo đúng blueprint 1:1 tại `docs/06-chuc-nang-he-thong.md` và kế hoạch Phase 2.

## [2026-12-24] – Phase 0 & Phase 1: Khởi Tạo Tech Stack, Rules, Docs, Tokens EnjiCAD & CI Gate
- **Phạm vi thay đổi:**
  - Khởi tạo dự án Next.js 14.2.35 độc lập (Port `3033`), TypeScript `strict`, Tailwind CSS, ESLint `--max-warnings=0`, Vitest và Security Headers.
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
