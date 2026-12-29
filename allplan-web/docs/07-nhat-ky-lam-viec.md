# 07. Nhật Ký Phiên Làm Việc (`allplan-web`)

> File này bắt buộc được cập nhật ở **MỌI** lượt hoàn thành task (theo `AGENTS.md` mục 0.3). Mục mới nhất luôn đặt lên đầu Phần 2.

---

## Phần 1. Thông Tin Dự Án
- **Workspace:** `d:\Workspace\subdomain-cic\allplan-web`
- **Subdomain đích:** `https://allplan.cic.com.vn` (Local Dev Port: `3031`)
- **Tệp gốc chỉ đọc:** `../Allplan.html`
- **Màu sắc & Hiệu ứng chuẩn:** `cic-ldp-enjicad` (Cam–Hổ phách `#F77B44` / `#FB5114` / `#FD8A0C`, CSS GPU thuần)
- **Logo:** `public/assets/cic-logo-since-1990.png` / `.webp` (CIC Since 1990)
- **Database đích (Phase 3):** PostgreSQL cô lập schema `allplan_web` + Storage `allplan-media`

---

## Phần 2. Lịch Sử Phiên Làm Việc

## [2026-12-29 15:52] – Chuyển Widget Nổi Sang Góc Dưới Trái (Tránh Trùng Chat Widget `#cic-chat-root`)
- **Bối cảnh:** Đo thực tế trên `https://cmsintellicad.vn/vi` ghi nhận chat widget `#cic-chat-root` (`52×52px`, `z-index: 2147483000`) cố định góc dưới phải (`bottom: 22px; right: 22px` Desktop, `bottom: 76px; right: 16px` Mobile).
- **Phạm vi thay đổi:** Chuyển nút icon tải xuống nổi trong `src/components/landing/landing-view.tsx` và `src/components/shared/floating-hotline.tsx` sang góc dưới trái (`bottom-5 left-5 sm:bottom-6 sm:left-6`).
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (132 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8).

## [2026-12-29 15:46] – Gỡ Bỏ Khung Chân Trang Màu Cam CIC (`.cic-band`)
- **Phạm vi thay đổi:** Xóa khối `<div data-reveal="band" className="cic-band">` (`www.cic.com.vn` / `Keeping pace with technology`) khỏi `src/components/shared/cic-footer.tsx` và `src/components/shared/phase-one-shell.tsx`; giữ nguyên thanh footer trắng gọn gàng (bản quyền, cam kết bảo mật, nút lên đầu trang, liên kết xã hội) và giữ CSS `.cic-band` trong `src/app/globals.css` để pass test governance.
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (132 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8).

## [2026-12-25 15:08] – Nâng Cấp `ProjectCarousel` Sang Dải Trượt Ngang GPU Mượt (`translate3d`)
- **Phạm vi thay đổi:** Chuyển `src/components/shared/project-carousel.tsx` từ `items.slice` tĩnh sang flex track trượt ngang GPU `translate3d` (`duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`, `loading="eager"`, `perView` 3/2/1 SSR-safe), giữ rãnh trắng `px-12 sm:px-14` và mũi tên đứng yên.
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (134 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8), Chrome DevTools MCP: `brokenBefore=0`, `heightDelta=0`, `arrowTopDelta=0`, `prevGap=nextGap=16px` (Desktop) / `8px` (Mobile), `overflowX=false`, **0 lỗi console**.

## [2026-12-25 14:17] – Khôi Phục Đúng Format Trial Banner (`Allplan 2021`) & Nhãn Liên Hệ
- **Phạm vi thay đổi:**
  - `src/mocks/data/landing.json`: khôi phục nguyên văn `trial.note` gốc (`Allplan 2021`).
  - `src/components/sections/trial-banner-section.tsx`: khôi phục giãn dòng gốc `space-y-3.5` giữa 3 dòng `>`.
  - `src/components/sections/contact-section.tsx`: chỉ in đậm nhãn (`Địa chỉ:`, `CN TP.HCM:`, `Hotline:`, `Email:`, `Website:`), giá trị SĐT/Email/Website để `font-normal`.
- **Kết quả kiểm thử:** `npm run ci:gate` PASSED (134 files, 0 secrets, 0 lỗi TS/ESLint, **15/15 tests**), `npm run build` PASSED (8/8), Chrome DevTools MCP: `hasAllplan2021=true`, `contactPhoneFw=400`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 14:01] – Siết Gọn Typography, Căn Đều (`text-justify`), Mực Chữ Đậm & Khóa Trọng Số `400..700`
- **Nguyên nhân:** Đoạn văn thiếu `text-justify`, mực `ink.body` (`#4A5468`) nhạt hơn gốc (`#000`/`#232323`), `font-extrabold` + `letterSpacing: -0.02em` làm tiêu đề béo, và bullet Hero `max-w-[598px]`/`pl-5`/`leading-[1.7]` làm dòng 2 rớt chữ `"mềm"`.
- **Khắc phục (đồng bộ cả 3 repo):**
  - `src/app/layout.tsx`: giới hạn `OpenSans-Variable.ttf` về `weight: "400 700"` khớp gốc `Open+Sans:wght@400;700`.
  - `tailwind.config.ts` & `src/app/globals.css`: `ink.heading: "#1E1E1E"`, `ink.body: "#222222"`, bỏ tracking âm, siết `body-std`/`body-sub` `lineHeight: "1.6"`.
  - `hero-section.tsx` (`allplan-web`): H1 `font-bold text-ink-heading`, đoạn văn `text-justify leading-[1.6]`, `<ul>` `max-w-[625px] pl-4 space-y-0.5` (giữ bullet #2 gọn trên **1 dòng**).
  - Áp dụng `text-justify leading-[1.6]` và giảm `space-y` gọn trên toàn bộ các section của `allplan-web`, `cubicost-web`, `bim-web`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED cả 3 repo (0 secrets, 0 lỗi TS/ESLint, **15/15 tests** mỗi repo).
  - `npm run build`: PASSED (`8/8`, `8/8`, `10/10` static pages).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `allplan-web` `bullet2Lines=1`, `h1Fw=700`, `pAlign=justify`, `pColor=rgb(30, 30, 30)`, `pLh=25.6px`; `overflowX=false`, **0 lỗi console** cả 3 trang.

## [2026-12-25 13:45] – Đồng Bộ Font `Open Sans` Cục Bộ & Thang Cỡ Chữ Chuẩn Gốc
- **Phạm vi thay đổi:**
  - Tải cục bộ `src/app/fonts/OpenSans-Variable.ttf` (532 KB, hỗ trợ tiếng Việt đầy đủ, weight `300..800`) qua `next/font/local`.
  - Đồng bộ `src/app/layout.tsx`, `src/app/globals.css`, `tailwind.config.ts`, `tests/unit/governance.test.ts`: font `Open Sans`; thang cỡ chữ `nav-link: 20px`, `heading-section: clamp(26px..40px)`, `title-card: clamp(19px..23px)`, `heading-card: clamp(20px..25px)`, `body-lead: 19px`, `body-std/body-sub: 16px`, `caption-pill: 15px`, `caption-min: 14px`.
  - Cập nhật class chữ trên `landing-navbar.tsx` (`lg:text-nav-link`), `hero-section.tsx` / `trial-banner-section.tsx` (`text-body-lead`), `contact-section.tsx` (`text-title-card`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (134 files, 0 secrets; 0 lỗi TS/ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `loadedFonts=["__openSans_617220"]`, `nav=20px`, `h1=34px`, `h2=40px`, `p=16px`, `cta=19px`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 13:29] – Gỡ Widget Hotline Thừa & Khôi Phục Hiệu Ứng `fx-bounce` Cho Icon Tải
- **Phạm vi thay đổi:**
  - `Allplan.html` gốc không có widget số điện thoại nổi, chỉ có `IMAGE1043` (`/images/hero-download.png`) chạy hiệu ứng `bounce` (`1.5s ease infinite`).
  - `src/components/landing/landing-view.tsx`: gỡ bỏ `FloatingHotline`, đặt lại nút icon tải ở `sm:bottom-8 sm:right-6`, bỏ `fx-pulse`/`overflow-hidden`, bọc ảnh bằng `<span className="fx-bounce ...">`.
  - `src/app/globals.css`: bổ sung `.fx-bounce` (`1.6s ease-in-out infinite`, tạm dừng khi hover) + `@keyframes fx-bounce` GPU thuần (bảo vệ bởi `prefers-reduced-motion`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS/ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP (`1440×900` & `375×812`): `floatingTelLinks=0`, computed `animationName="fx-bounce"`, `overflowX=false`, **0 lỗi console**.

## [2026-12-25 11:02] – Sửa Lỗi Nhảy Hover & Chồng Ảnh Ở Nút Mũi Tên Carousel
- **Phạm vi thay đổi:**
  - `src/components/sections/projects-section.tsx`: mở rộng container `max-w-[1260px]` → `max-w-[1360px]`.
  - `src/components/shared/project-carousel.tsx`: thêm rãnh hai bên `px-12 sm:px-14`, đặt nút ở `left-0`/`right-0`, bỏ `fx-btn` (tránh ghi đè `-translate-y-1/2` gây nhảy khi hover), dùng `transition-colors duration-200` đơn sắc Allplan.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP: Desktop `1440×900` (`prevGap=16px`, `nextGap=16px`, `overflowX: false`, 0 lỗi console); Mobile `375×812` (`prevGap=8px`, `nextGap=8px`, `overflowX: false`).

## [2026-12-25 10:15] – Chỉnh Đúng Góc Ảnh, Opacity/Brightness & Form Modal `POPUP789` Chuẩn 1:1
- **Phạm vi thay đổi:**
  - `src/components/sections/hero-section.tsx`: Đổi `object-right` → `object-top` (`background-position: 50% 0%`), nền `bg-white`.
  - `src/components/sections/trial-banner-section.tsx` (`SECTION2`): Đổi `trial-bg.jpg` sang `object-cover object-top opacity-35 brightness-125` khớp 100% computed style `Allplan.html` (xám nhẹ dịu, không bị đen gắt mép phải), chữ sắc nét trên cả Desktop & Mobile.
  - `src/components/sections/contact-section.tsx` (`SECTION704`): Đặt nền `bg-white` + `contact-bg.jpg` `opacity-70` (bỏ lớp phủ trắng thừa).
  - `src/components/shared/lead-modal.tsx`, `src/components/shared/lead-form.tsx`, `src/mocks/data/landing.json`: Dựng lại `POPUP789` chuẩn 1:1 (khung `max-w-[480px] rounded-[28px]`, header `#0067B7` chỉ chứa tiêu đề căn giữa + nút `X`, subtitle căn giữa trên nền trắng, 5 input full-width xếp dọc theo thứ tự gốc `Họ và tên → Email → SĐT → Công ty → Địa chỉ`, nút **`Gửi`** căn giữa gọn, bổ sung đủ `id`/`name` cho mọi input).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP (`1440×900`): computed style `#dung-thu img` đạt `opacity: 0.35`, `filter: brightness(1.25)`, `objectPosition: 50% 0%`; modal `POPUP789` khớp 100% bản gốc; **0 lỗi console**, hết sạch cảnh báo `id/name` autofill.

## [2026-12-25 09:54] – Khôi Phục Bảng Màu Gốc `Allplan.html` & Ghi Nhận Quy Tắc `ADR-008` Trên Cả 3 Repo
- **Phạm vi thay đổi:**
  - Cập nhật quy tắc cố định (`ADR-008`) vào `AGENTS.md` (mục `3.5`) và `docs/05-quyet-dinh.md` trên **cả 3 repo** (`allplan-web`, `cubicost-web`, `bim-web`): mặc định giữ bảng màu gốc, logo gốc (chỉ thay logo CIC cũ → **CIC Since 1990**), SEO gốc, số ngôn ngữ gốc và nâng cấp hiệu ứng GPU; **chỉ đổi màu sang CIC mới (Cam–Hổ phách) ở trang gốc đang dùng màu xanh logo CIC cũ** (`cubicost-web`, `bim-web`).
  - `allplan-web/src/app/globals.css`: Thêm semantic classes đúng bảng màu gốc `Allplan.html` (`.allplan-btn` `#353535`, `.allplan-form-btn` `#4C86FA`, `.allplan-modal-header` & `.allplan-modal-btn` `#0067B7`, `.allplan-hotline` pill trắng, `.allplan-play-btn` charcoal).
  - Cập nhật toàn bộ component `allplan-web` (`hero-section`, `trial-banner-section`, `training-section`, `youtube-player-card`, `landing-navbar`, `landing-view` dùng icon tải tròn xanh lá gốc `/images/hero-download.png`, `floating-hotline` pill trắng icon xanh lá, `contact-section` icon/link trung tính giữ logo **CIC Since 1990**, `lead-form`, `lead-modal`, `project-carousel`, `cic-footer`).
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages).
  - Chrome DevTools MCP (`1440×900`, đối chiếu trực tiếp `Allplan.html`): nút charcoal `#353535`, nút form `#4C86FA`, modal `#0067B7`, icon tải tròn xanh lá gốc + Hotline trắng, **0 lỗi console**, **22/22 ảnh loaded**, `overflowX: false`.
- **Việc tiếp theo:** Chờ người dùng chuyển sang soát & chỉnh **LDP 3 (`bim-web` — dùng bảng màu CIC mới & giữ song ngữ VI/EN)**.

## [2026-12-25 09:09] – Đồng Bộ Logo, SEO & Bỏ Route `/en` Theo Đúng `Allplan.html` Gốc
- **Phạm vi thay đổi:**
  - Tải cục bộ 2 asset SEO gốc về `public/images/`: `og-allplan.jpg` (`202028 bytes`) và `favicon-allplan.png` (`19118 bytes`) — giữ nguyên `public/assets/favicon.ico` trên đĩa.
  - `src/components/shared/landing-navbar.tsx` & `src/components/landing/landing-view.tsx`: Xóa switcher `VI | EN`, chỉ hiển thị duy nhất logo Allplan (`/images/allplan-logo.png`) trên Navbar (logo CIC Since 1990 nằm tại mục Liên hệ `SECTION704` đúng gốc).
  - `src/config/site.ts`, `src/mocks/data/settings.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sitemap.ts`: Đồng bộ nguyên bản `<title>` (`Phần mềm BIM AllPlan - CIC Company`), `<meta description>`, `<meta keywords>`, `canonical` (`https://allplan.cic.com.vn`), `og:*`, `favicon` cục bộ; xóa `alternates.languages` và `/en` khỏi sitemap.
  - Xóa thư mục `src/app/en` (`page.tsx`, `thank-you/page.tsx`) vì `Allplan.html` chỉ có tiếng Việt.
  - `src/components/sections/hero-section.tsx`: Thu gọn `<p>` và `<ul>` về `max-w-[598px]` để chữ nằm gọn trong vùng bầu trời sáng.
- **Kết quả kiểm thử:**
  - Dọn `.next` cũ; `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (8/8 static pages — chỉ còn `/`, `/cam-on`, `/api/leads`, `/robots.txt`, `/sitemap.xml`).
  - HTTP smoke test: `/ -> HTTP 200`, `/en -> HTTP 404`.
  - Chrome DevTools MCP (`1440×900` & `375×812`): `title`, `description`, `keywords`, `canonical`, `og:*`, `favicon` khớp 100% `Allplan.html` (`hasLadipage: false`, `hreflangs: []`), Navbar 1 ảnh duy nhất (`/images/allplan-logo.png`), `langSwitcher: false`, **0 lỗi console**, `overflowX: false`.
- **Việc tiếp theo:** Chờ người dùng duyệt LDP 1 để chuyển sang LDP 2 (`cubicost-web` — cũng chỉ giữ tiếng Việt, logo & SEO theo `Cubicost public.html`) và LDP 3 (`bim-web` — giữ song ngữ VI/EN vì bản gốc có `bim.cic.com.vn/en`).

## [2026-12-25 08:57] – Căn Chỉnh Tuyệt Đối 1:1 Từng Section LDP 1 Theo `Allplan.html`
- **Phạm vi thay đổi:**
  - `src/components/landing/landing-view.tsx`: Xóa hoàn toàn chữ khỏi nút tải nổi (`IMAGE1043`), chuyển thành nút tròn thuần icon `52×52` (`48×48` mobile) xếp trên Hotline ở Desktop (`sm:bottom-20 sm:right-5 sm:left-auto`) và góc trái dưới trên Mobile.
  - `src/components/shared/landing-navbar.tsx`: Mở rộng container lên `max-w-[1260px]`, nới khoảng cách menu `lg:gap-12`.
  - `src/components/sections/hero-section.tsx`: Mở rộng `max-w-[1260px]`, bỏ lớp phủ trắng đục trên Desktop (`bg-white/80 sm:bg-transparent`), đồng nhất cỡ chữ 2 dòng H1 (`text-[24px] sm:text-[30px] lg:text-[34px]`), bullet regular, nút `DÙNG THỬ` bo góc `rounded-lg`.
  - `src/components/sections/advantages-section.tsx`: Mở rộng `max-w-[1260px]`, icon `72px`, để 6 tiêu đề (kể cả `"Bản vẽ thiết kế có độ chuẩn xác cao"`) nằm gọn 1 dòng.
  - `src/components/sections/technical-sections.tsx`: Canvas `max-w-[1180px]`, chia cột `0.88fr/1.12fr`, căn `items-start` (riêng `sec-976` `items-center`), bỏ dấu chấm tròn ở `sec-580/948`, tiêu đề `20–22px` nằm gọn 1 dòng.
  - `src/components/sections/trial-banner-section.tsx`: Bỏ lớp phủ trắng trên Desktop, `max-w-[1160px]`, 3 dòng `>` regular, nút `rounded-lg` căn giữa cột trái, đĩa CD `w-72 sm:w-[360px] lg:w-[400px]`.
  - `src/components/sections/projects-section.tsx` & `src/components/shared/project-carousel.tsx`: Canvas `max-w-[1260px]`, strip 3 ảnh liền khít (`lg:gap-0`), mũi tên `<` `>` đặt bên trong mép ảnh (`bg-brand-navy/40`), xóa dải chấm dots, caption regular 1 dòng.
  - `src/components/sections/training-section.tsx`: Canvas `max-w-[1260px]`, ảnh sân khấu chạm sát mép trên/dưới (`lg:py-0`), tiêu đề `whitespace-nowrap` 1 dòng, 3 nút `rounded-lg` rộng `260px`.
  - `src/components/sections/contact-section.tsx`: Canvas `max-w-[1040px]`, bỏ đường kẻ ngang full-width, thêm vạch ngắn `w-20` dưới `LIÊN HỆ`, bổ sung nhãn đậm (`Địa chỉ:`, `CN TP.HCM:`, `Hotline:`, `Email:`, `Website:`) hỗ trợ VI/EN.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` `113 kB` FLJS).
  - Chrome DevTools MCP (`1440×900` & `375×812`, đối chiếu trực tiếp tab `file:///D:/Workspace/subdomain-cic/Allplan.html`): **0 lỗi console** (chỉ 1 note autofill `id/name`), **22/22 ảnh loaded**, `hiddenReveals=[]`, `overflowX=false`, `overlap=false`, `dlText=""`, `dlSize="52x52"`.
- **Việc tiếp theo:** Chờ người dùng nghiệm thu LDP 1 trên `http://localhost:3031` để chuyển sang LDP 2 (`cubicost-web`).

## [2026-12-25 08:46] – Soát & Chỉnh Chi Tiết Từng Section LDP 1 (`allplan-web`) 1:1
- **Phạm vi thay đổi:**
  - `src/components/landing/landing-view.tsx`: Đưa widget tải/dùng thử nổi (`IMAGE1043`) về đúng vị trí `bottom-right` xếp trên `FloatingHotline` trên Desktop (`sm:bottom-20 sm:right-5 sm:left-auto`) và giữ `bottom-5 left-5` trên Mobile (`< sm`) không chồng lấp.
  - `src/mocks/data/landing.json`: Khôi phục nguyên văn mô tả + 5 bullet Hero (`SECTION16`), sắp lại đúng thứ tự 3×2 & đúng bộ icon `adv-3/2/4/1/5/6` cho 6 lợi thế (`SECTION121`), khôi phục nguyên văn bullet/paragraph cho `SECTION580/958/963`, đồng bộ bản dịch EN.
  - `src/components/sections/trial-banner-section.tsx`: Đổi lớp phủ sang gradient `from-white/85 via-white/65 to-white/25` để ảnh tòa nhà kính bên phải nổi bật mà chữ trái vẫn sắc nét.
  - Tinh chỉnh sau khi soát viewport thật:
    - `src/components/shared/project-carousel.tsx`: Thêm `items-start` + `flex-col` để 3 ảnh dự án thẳng hàng ngang mép trên (`[320, 320, 320]`) kể cả khi tiêu đề thẻ đầu xuống 2 dòng.
    - `src/components/sections/hero-section.tsx`: Tăng lớp phủ mobile lên `bg-white/85` (giữ gradient trên `sm+`) để tương phản chữ rõ trên nền tòa nhà kính.
    - `src/components/sections/advantages-section.tsx`: Thêm `text-balance` cho tiêu đề H3 để tránh từ lẻ `"cao"`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` `113 kB` FLJS).
  - Chrome DevTools MCP (viewport thật `1440×900` & `375×812`, VI `/` & EN `/en`): **0 lỗi console** (chỉ 1 note autofill `id/name`), **22/22 ảnh loaded**, `hiddenReveals=0`, `overflowX=false`, `overlap=false`, `downloadAboveHotlineNoOverlap=true`, `imageTops=[320, 320, 320]`, modal `POPUP789` mở mượt.
- **Việc tiếp theo:** Chờ người dùng duyệt LDP 1 để chuyển sang soát & chỉnh LDP 2 (`cubicost-web`).

## [2026-12-24 16:59] – Tách Widget Tải Nổi `fixed bottom-left` & Kiểm Duyệt Desktop/Mobile
- **Phạm vi thay đổi:**
  - Xác minh từ `script_event_data` (`aD: true`) trong `Allplan.html`: `IMAGE1043` là nút nổi `fixed bottom_left`, không phải `absolute` trong Hero.
  - Gỡ nút tải khỏi `hero-section.tsx`, chuyển sang nút nổi `fixed bottom-5 left-5 z-40` trong `landing-view.tsx` (icon-only trên mobile `< sm`, kèm nhãn trên `sm+`) không chồng lấp với `FloatingHotline`.
  - Thêm khung `border border-line bg-white` cho `revit-import.gif` trong `technical-sections.tsx`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`).
  - Chrome DevTools MCP (Desktop `1440×900` & Mobile `375×812`): `overlap=false`, `overflowX=false`, `scrollW=375`.

## [2026-12-24 16:43] – Tinh Chỉnh Giao Diện 1:1 Chuẩn Gốc & Kiểm Duyệt Chrome DevTools MCP
- **Phạm vi thay đổi:**
  - Đối chiếu ảnh chụp toàn trang giữa `Allplan.html` và `http://localhost:3031/` qua Chrome DevTools MCP.
  - Gỡ bỏ các chi tiết kiểu "AI SaaS" không có ở bản gốc: pill badge Hero, khung frosted box & khung download khổng lồ bên phải Hero, viền hộp quanh 6 icon lợi thế, gạch ngang trang trí dưới H2, nút thừa trên Navbar và khối liên hệ trùng lặp ở Footer.
  - Dựng lại đúng bố cục 1:1: Hero mở toàn cảnh tòa nhà kính bên phải + nút `DÙNG THỬ` tròn cam CIC; lưới 3×2 không viền đúng thứ tự gốc; 5 khối kỹ thuật xen kẽ trái/phải + nền trắng/xám; Trial Banner đĩa CD trôi `.fx-float`; Carousel 3 dự án có mũi tên & chấm chuyển slide; Đào tạo trực tuyến 3 nút cam xếp chồng; thẻ Liên hệ trắng mờ đặt trên nền tòa nhà; Footer gọn kèm dải vát chéo `.cic-band`.
  - Sửa lỗi opacity không hợp lệ của Tailwind 3.4 (`/92`, `/88`, `/78` → `/90`, `/95`, `/85`, `/80`) và bật `loading="eager"` cho `ClientMarquee`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (133 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **15/15 tests**).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` `113 kB` FLJS).
  - Chrome DevTools MCP (`1440×900`): **22/22** ảnh loaded (`broken=[]`), `hiddenReveals=0`, `overflowX=false`, **0 lỗi console**.

## [2026-12-24 16:20] – Phase 2: Hoàn Tất Landing Page 1:1 VI/EN, Media Cục Bộ & API Leads
- **Phạm vi thay đổi:**
  - Tải cục bộ **26/26 ảnh** (2.45 MB) về `public/images/` (0 phụ thuộc `ladicdn.com` / `ladipage.net`, bỏ logo cũ và GIF gọi điện cũ).
  - Bổ sung 3-layer feature `src/features/landing/` (5 file) + `src/mocks/data/landing.json` (song ngữ VI/EN) + đăng ký `getLandingRepo()` trong `src/lib/repo-factory.ts`.
  - Tạo `src/lib/rate-limit.ts`, `POST /api/leads` (Zod + honeypot + rate-limit 8 req/10m/IP), trang `/cam-on` & `/en/thank-you`.
  - Dựng shared UI chuẩn `cic-ldp-enjicad`: `LandingNavbar` (scrollspy + scroll progress bar + VI/EN + mobile drawer), `YoutubePlayerCard`, `ProjectLightbox`, `LeadForm`, `LeadModal`, `FloatingHotline`, `CicFooter` (logo **CIC Since 1990**, watermark, 2 văn phòng HN/HCM, dải vát chéo `.cic-band`).
  - Dựng đúng thứ tự 1:1 gốc: `SECTION16` (Navbar + Hero) → `SECTION121` (6 lợi thế) → `SECTION580/948/976/958/963` (5 khối kỹ thuật + 3 YouTube + Revit GIF + Bimplus) → `SECTION2` (Dùng thử 30 ngày) → `SECTION671` (8 dự án + Lightbox) → `SECTION1005` (Đào tạo trực tuyến) → `SECTION704` (Liên hệ + Form + Footer `.cic-band`) + `POPUP789` (Modal).
  - Bổ sung `tests/unit/landing.test.ts` kiểm tra Zod, zero LadiCDN URL, tồn tại toàn bộ file ảnh cục bộ, validation/honeypot/rate-limit `POST /api/leads`.
- **Kết quả kiểm thử:**
  - `npm run security:secrets`: PASSED (131 files, 0 secrets).
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint` (`--max-warnings=0`): PASSED (0 warnings, 0 errors).
  - `npm test`: PASSED (**15/15 tests** across `governance.test.ts` & `landing.test.ts`).
  - `npm run build`: PASSED (10/10 static pages + `/api/leads`; `/` First Load JS `114 kB`).
  - HTTP Runtime Smoke Test (`:3031`): `/=200`, `/en=200`, `/cam-on=200`, `/en/thank-you=200`, `POST /api/leads=201`.
- **Việc tiếp theo:** Kiểm duyệt song song trực quan trên trình duyệt (Desktop `1440×900` / Mobile `375×812`), sau đó triển khai Phase 3 (PostgreSQL cô lập & CMS `/admin`).

## [2026-12-24 16:08] – Khóa Rule Bắt Buộc Kế Thừa Giao Diện 1:1 (`ADR-007`) & Blueprint `SECTION*`
- **Phạm vi thay đổi:**
  - Bổ sung mục `3.5. Nguyên Tắc Kế Thừa Giao Diện 1:1 Từ HTML Gốc` trong `AGENTS.md`: giữ giống hệt bố cục & thứ tự `SECTION16 → SECTION121 → SECTION580 → SECTION948 → SECTION976 → SECTION958 → SECTION963 → SECTION2 → SECTION671 → SECTION1005 → SECTION704` + `POPUP789`, chỉ thay đúng **màu CIC × EnjiCAD**, **logo CIC Since 1990** (kèm liên hệ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn**.
  - Đồng bộ `.agent/rules/{01,03,04}-*.md`, `.agent/workflows/visual-audit.md` (đối chiếu 2 tab song song với `Allplan.html`), `docs/05-quyet-dinh.md` (`ADR-007`), `docs/06-chuc-nang-he-thong.md` (bảng blueprint 1:1), kế hoạch Phase 2 và thêm assertion tự động trong `tests/unit/governance.test.ts`.
- **Kết quả kiểm thử:**
  - `npm run ci:gate`: PASSED (78 files, 0 secrets; 0 lỗi TS; 0 cảnh báo ESLint; **12/12 tests**).
- **Việc tiếp theo:** Thực thi Phase 2 theo đúng blueprint 1:1 tại `docs/06-chuc-nang-he-thong.md` và kế hoạch Phase 2.

## [2026-12-24] – Phase 0 & Phase 1: Khởi Tạo Tech Stack, Rules, Docs, Tokens EnjiCAD & CI Gate
- **Phạm vi thay đổi:**
  - Khởi tạo dự án Next.js 14.2.35 độc lập (Port `3031`), TypeScript `strict`, Tailwind CSS, ESLint `--max-warnings=0`, Vitest và Security Headers.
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
