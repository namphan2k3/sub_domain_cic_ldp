# AGENTS.md – Hiến Pháp & Quy Chuẩn Bắt Buộc Cho AI (`allplan-web` / CIC)

File này được nạp tự động vào ngữ cảnh ở **mọi lượt làm việc**. AI bắt buộc tuân thủ 100% các quy tắc dưới đây (kế thừa chặt chẽ từ `consoft-web` & `robot-web`, kết hợp hệ màu & hiệu ứng chuẩn `cic-ldp-enjicad`) trước khi viết code, tạo commit hoặc báo cáo hoàn thành.

---

## 0. Kỷ Luật Kế Hoạch & Ghi Log 3 Tầng Bắt Buộc (Mandatory Plan & Logging Rule)
1. **Đọc ngữ cảnh trước khi chạm code:** Trước mỗi task, bắt buộc kiểm tra `docs/04-task-board.md`, `docs/05-quyet-dinh.md` và mục mới nhất trong `docs/07-nhat-ky-lam-viec.md`.
2. **Không code khi chưa có Plan cho hạng mục lớn:** Mọi phase mới (Phase 2 Landing UI, Phase 3 DB `allplan_web`, Phase 4 CMS `/admin`) phải có kế hoạch chi tiết trong `docs/superpowers/plans/` trước khi thực thi.
3. **BẮT BUỘC ghi Nhật ký Phiên Làm Việc (`docs/07-nhat-ky-lam-viec.md`) ở MỌI lượt hoàn thành task:**
   - Chèn mục mới lên đầu Phần 2 theo định dạng `## [YYYY-MM-DD HH:mm] – <Tên Task / Phase>` gồm: *Phạm vi thay đổi*, *Danh sách file tạo/sửa*, *Kết quả chạy `npm run ci:gate` & Visual Audit*, *Việc tiếp theo / Lưu ý bàn giao*.
4. **BẮT BUỘC ghi Nhật ký Update Production (`docs/11-nhat-ky-update-production.md`)** bất cứ khi nào thay đổi chạm tới:
   - Database / SQL Migration (`supabase/migrations/**`), Auth / RBAC, Biến môi trường (`.env.example`), Storage (`allplan-media`), ETL Production hoặc Script vận hành/deploy (`scripts/**`).
   - Toàn bộ SQL Production bắt buộc cô lập 100% trong schema **`allplan_web`** (tuyệt đối không đụng `public.*`, `auth.*`, `consoft_web.*`, `cic_robotics.*`, `altus_web.*`, không chạy `--reset` hay `--seed` đè dữ liệu thật).

---

## 1. Kiến Trúc 3 Lớp Bất Biến (`UI → service → repository → mock | db`)
- **Luồng dữ liệu duy nhất:**
  `src/app/**` & `src/components/**` → `src/features/<entity>/service.ts` → `repository.ts` → `mock.repo.ts | db.repo.ts`.
- **CẤM TUYỆT ĐỐI** import `mock.repo`, `db.repo`, JSON mock (`src/mocks/data/*.json`) hoặc `@supabase/supabase-js` trực tiếp trong `src/app/**` hoặc `src/components/**` (kiểm tra tự động bởi `tests/unit/governance.test.ts`).
- **Điểm chọn nguồn dữ liệu duy nhất:** `src/lib/repo-factory.ts` thông qua `DATA_SOURCE=mock|db` (hỗ trợ ghi đè từng thực thể qua `DATA_SOURCE_<ENTITY>=db`).
- **Chỉ hiển thị `status = "published"`** trên mọi trang công khai. Chế độ xem nháp (`?preview=1`) **bắt buộc xác thực phiên Admin hợp lệ trên Server Component**.
- **Quy chuẩn song ngữ VI/EN (`1 row = 1 entity`):** Tuyệt đối không tạo bảng `*_en`. Dữ liệu tiếng Anh lưu tại `en_data` JSONB hoặc các cột `*_en` đồng nhất trên cùng bản ghi, theo schema Zod `camelCase`.
- **Quy trình thêm/sửa trường dữ liệu (`/add-field`):** Đồng bộ theo chuỗi `docs/02-data-model.md` → `schema.ts` → `db.repo.ts` (`to<Entity>`) → `supabase/migrations/` → `src/mocks/data/*.json`.

---

## 2. Giới Hạn Kích Thước File, Chống Hardcode & Bảo Toàn Di Sản
- **Giới hạn cứng `<= 450 dòng` cho mọi file `.ts` và `.tsx` trong `src/**`** (mục tiêu chuẩn `< 300 dòng`, tự động chặn bởi `tests/unit/governance.test.ts`).
  - **CẤM TUYỆT ĐỐI gộp dòng (Single-line Cramming)** bằng dấu `;` hoặc chuỗi JSX dài trên 1 dòng để lách luật đếm dòng.
- **Cấm Hardcode thông tin liên hệ & pháp nhân:** Mọi hiển thị Tên công ty, Slogan, Địa chỉ VG Building, Chi nhánh TP.HCM, Hotline (`088 691 6666` / `088 645 2020`), Chuyên viên phụ trách, Email trong `.tsx` bắt buộc đọc từ `siteConfig` (`src/config/site.ts`) hoặc `settingsService`.
- **Bảo toàn chỉ đọc tệp HTML gốc `../Allplan.html`:** Tuyệt đối không sửa hoặc xóa file gốc `Allplan.html`.

---

## 3. Hệ Thống Design Tokens CIC × EnjiCAD (`tailwind.config.ts` & `globals.css`)

### 3.1. Triết lý "Warm Precision" — Màu Sắc Sáng Sạch + Cam–Hổ Phách EnjiCAD
- Kế thừa bảng màu tươi sáng, bắt mắt của **`cic-ldp-enjicad`** kết hợp kỷ luật Design Token & nền sáng chuẩn **`robot-web` / `consoft-web`**.
- **CẤM gõ mã Hex thương hiệu cứng trong `.tsx`** (luôn dùng class token Tailwind):
  - Cam chủ đạo EnjiCAD: `bg-brand-primary` (`#F77B44`), hover `bg-brand-primary-hover` (`#E86930`), active `brand-primary-active` (`#E45000`).
  - Cam–Hổ phách nhấn CIC: `brand-accent` (`#FB5114`), `brand-accent-dark` (`#C93C0A`), `brand-amber` (`#FD8A0C`), `brand-gold` (`#FFB005`).
  - Nền nhấn nhạt: `bg-brand-primary-light` (`#FFF5F0`), `bg-brand-primary-soft` (`#FFF3EB`), viền `border-brand-primary-border` (`#FFD5BF`), ring `ring-brand-primary-ring` (`#FFE2CF`).
  - Navy & Footer: `text-brand-navy` (`#131B32`), `text-brand-navy-light` (`#2B3245`), Footer `bg-brand-footer` (`#0B1B36`).
  - Bề mặt sáng: `bg-white`, `bg-surface-soft` (`#F8FAFC`), `bg-surface-warm` (`#FFFBF8`), `bg-surface-editorial` (`#F1F5F9`).
  - Chữ nội dung: `text-ink-primary` (`#131B32`), `text-ink-heading` (`#242424`), `text-ink-body` (`#4A5468`), `text-ink-muted` (`#6A7387`), `text-ink-subtle` (`#94A3B8`).
  - Đường viền: `border-line` (`#E2E8F0`), `border-line-warm` (`#F3E6DC`), `border-line-input` (`#CBD5E1`).
- **CẤM dùng block / card / button full nền đen hoặc xám đen** (`bg-slate-800`, `bg-slate-900`, `bg-slate-950`, `bg-black`, `bg-zinc-900`) trong thân trang, form, modal và bảng CMS.
- **Logo chính thức:** Dùng logo **CIC Since 1990** tại `public/assets/cic-logo-since-1990.png` / `.webp` và watermark `public/assets/cic-mark-orange.webp`.
- **Font cục bộ duy nhất:** `Noto Sans` (`src/app/fonts/NotoSans-Regular.ttf`, `NotoSans-Bold.ttf`).

### 3.2. Typography Co Giãn `clamp()` & Cấm Chữ Li Ti
- Tiêu đề ưu tiên dùng trực tiếp class token `clamp()` kèm độ đậm rõ ràng trên mọi màn hình (`font-bold` / `font-extrabold`):
  - Hero: `text-display-hero font-extrabold`
  - Section: `text-heading-section font-extrabold`
  - Card lớn: `text-heading-card font-bold`
  - Card tiêu chuẩn: `text-title-card font-bold`
- **CẤM TUYỆT ĐỐI** các cỡ chữ li ti `text-[8px]`, `text-[9px]`, `text-[10px]`, `text-[11px]` (tối thiểu `12px` / `text-caption-min`).

### 3.3. Nút Bấm 3 Cấp & Hiệu Ứng EnjiCAD GPU Thuần (Zero-JS-Library)
- **3 cấp nút chuẩn (`globals.css`):** `.btn-sm`, `.btn-md`, `.btn-lg` + nút thương hiệu gradient `.cic-gradient-btn`.
- **CẤM TUYỆT ĐỐI** cài thư viện animation nặng (`framer-motion`, `gsap`, `aos`, `lottie-web`, `wow.js`).
- Mọi hiệu ứng chỉ chạy trên GPU Compositor (`transform`, `opacity`), gồm:
  - `.fx-btn`, `.fx-shine` (vệt sáng lướt khi hover nút), `.fx-lift` (nâng thẻ + bóng cam ấm), `.fx-icon` (icon nảy nhẹ khi hover nhóm), `.fx-float` (bồng bềnh 7s cho ảnh Hero), `.fx-pulse` (vòng sáng lan cho nút nổi).
  - `.fx-hero-in` (entrance Hero above-the-fold), `[data-reveal]` (`up | fade | left | right | zoom | bar | band`) do `src/lib/motion.ts` điều khiển (tự tắt khi `prefers-reduced-motion: reduce` hoặc `?preview=1`, tự gỡ `fx-on` sau `3.5s` nếu JS không chạy để **không bao giờ ẩn trắng nội dung**).
  - Dải thương hiệu vát chéo cuối Footer: `.cic-band` (`Keeping pace with technology`).
  - Marquee khách hàng mượt: `.marquee-track` (`translate3d`) + `.marquee-mask` (fade mờ 2 mép) + pause on hover.

### 3.4. Quy chuẩn Responsive, Touch & SEO
- **Dev server ổn định:** `next dev -p 3031` — **CẤM gắn `--turbo`**.
- Không khóa cứng chiều cao Hero/Banner bằng `h-[...]` kèm `overflow-hidden` trên mobile (dùng `min-h-[...]`).
- Không dùng `opacity-0 group-hover:opacity-100` ẩn nút/nội dung trên màn hình `< 1024px`.
- Không gắn `backdrop-blur` / `transform` trực tiếp lên `<header>` chứa Drawer `fixed inset-0`.
- Mọi `page.tsx` là **Server Component**, xuất `metadata` / `generateMetadata` đầy đủ (`title`, `description`, `alternates.canonical`, `alternates.languages` VI/EN).

### 3.5. Nguyên Tắc Kế Thừa Giao Diện 1:1 Từ HTML Gốc (Visual Layout Fidelity — BẮT BUỘC)
- **Mục tiêu cốt lõi:** Giao diện & bố cục **giống hệt 1:1** tệp HTML gốc (`../Allplan.html`). Mặc định **giữ nguyên bảng màu gốc, logo gốc** (chỉ thay logo CIC cũ sang **CIC Since 1990**), **SEO gốc** (`title`, `description`, `keywords`, `canonical`, `og:*`, `favicon`) và **số ngôn ngữ gốc** (chỉ trang gốc có 2 ngôn ngữ như `bim-web` mới giữ VI/EN; `allplan-web` & `cubicost-web` chỉ giữ tiếng Việt), đồng thời **nâng cấp hiệu ứng CSS GPU mượt hơn**.
- **Quy tắc màu sắc theo từng trang (`ADR-008`):**
  - **Chỉ đổi màu sang bảng màu CIC mới (Cam–Hổ phách `#F77B44/#FB5114/#FD8A0C`)** ở các trang gốc đang dùng màu xanh dương của logo CIC cũ (`cubicost-web`, `bim-web`).
  - Trang mang bản sắc màu riêng của hãng (`allplan-web` — charcoal `#353535`, xanh dương nút form `#4C86FA` / modal `#0067B7`, icon tải tròn xanh lá gốc) → **giữ nguyên bảng màu gốc**.
- **3 hạng mục luôn đồng bộ:**
  1. **Thay đúng Logo thương hiệu CIC Since 1990** (chỉ ở vị trí vốn có logo CIC cũ) và đồng bộ thông tin liên hệ mới (VG Building + Chi nhánh TP.HCM + Hotline BIM `088 691 6666` / `088 645 2020` + `cic.dcs@cic.com.vn`).
  2. **Nâng cấp hiệu ứng mượt & đẹp hơn chuẩn `cic-ldp-enjicad`** (CSS GPU thuần: `.fx-hero-in`, `.fx-float`, `.fx-btn`, `.fx-shine`, `.fx-lift`, `.fx-icon`, `.fx-pulse` thay GIF gọi cũ, `[data-reveal]`, `.marquee-track`, `.cic-band` ở chân trang, scroll progress bar).
  3. **Bảo toàn 100% SEO gốc & tài nguyên cục bộ** (tải về `public/images/`, không dẫn link `ladicdn.com`/`ladipage.net`).
- **Thứ tự `SECTION*` + `POPUP*` bắt buộc giữ nguyên 1:1:**
  `SECTION16` (Hero + Top Nav `Lợi thế | Liên hệ | Dùng thử | Dự án` + `DÙNG THỬ`) → `SECTION121` (`LỢI THẾ TỪ ALLPLAN` 6 lợi thế + hotline nổi) → `SECTION580` (`Nền tảng 3D mạnh mẽ`) → `SECTION948` (`Mô hình thép & thống kê thép chuẩn VN`) → `SECTION976` (`Tự động tạo, rải thép, thống kê cho dầm`) → `SECTION958` (`Nhập trực tiếp Revit & UTM NTv2`) → `SECTION963` (`Allplan & Allplan Bimplus`) → `SECTION2` (`DÙNG THỬ ALLPLAN`) → `SECTION671` (`CÁC DỰ ÁN THỰC HIỆN BỞI ALLPLAN` 8 dự án) → `SECTION1005` (`ĐÀO TẠO TRỰC TUYẾN` 3 mục + 3 video YouTube) → `SECTION704` (`LIÊN HỆ` 2 cột + Form đăng ký + Footer CIC `.cic-band`) + `POPUP789` (Modal đăng ký dùng thử).
- **Cấm tuyệt đối:** Tự ý thay đổi bố cục thành landing page khác lạ, bỏ bớt/gộp/đảo thứ tự các `SECTION*` gốc, giữ lại màu cũ/logo cũ thiếu "SINCE 1990" hoặc giữ lại ảnh `.gif` gọi điện cũ.

---

## 4. Quy Chuẩn Bảo Mật Zero-Trust & Quản Trị CMS (`/admin` — Phase 4)
1. **Guard Xác Thực trên 100% API Quản trị:** Mọi `src/app/api/admin/**/route.ts` (trừ `/auth/login`) và `/api/upload` bắt buộc gọi `requireAdminApiAuth(request, permission)`; `actorId` chỉ lấy từ phiên HMAC hợp lệ.
2. **Cấm Dialog Trình Duyệt Mặc Định:** Cấm `window.confirm()`, `window.alert()`, `window.prompt()`. Dùng `<AdminConfirmDialog />` và `<AdminAlertBanner />` (Floating Toast).
3. **Chính sách Bảng CMS Cấm Cuộn Ngang (`Zero Horizontal Scroll <= 960px`):** Không thumbnail trong bảng list, xếp tầng metadata 2 dòng/ô, cột Thao tác gọn `<= 130px`, Mobile tự chuyển Stacked Cards.
4. **Phân tầng SEO 3 Cấp:** Tầng 1 (Trang độc lập có `<AdminSeoBox />`), Tầng 2 (Trang lọc query URL), Tầng 3 (Khối/neo `#slug` cấm đặt `<AdminSeoBox />` riêng).

---

## 5. Cổng Nghiệm Thu (`/before-commit`)
1. Chạy `npm run ci:gate` (`security:secrets` + `typecheck` + `lint --max-warnings=0` + `vitest run`) đạt **0 lỗi, 0 cảnh báo**.
2. Chạy `npm run build` thành công sạch 100%.
3. Khi làm giao diện (Phase 2 & 4): **BẮT BUỘC dùng Chrome DevTools MCP** kiểm tra Desktop (`1440x900`) và Mobile (`375x812`), cả VI và EN, đảm bảo 0 lỗi console, 0 ảnh vỡ, không tràn ngang.
4. Cập nhật `docs/04-task-board.md` và ghi phiên làm việc vào `docs/07-nhat-ky-lam-viec.md` (kèm `docs/11-nhat-ky-update-production.md` nếu chạm DB/Env/Deploy).
5. **Git Commit Message:** Tiếng Anh theo chuẩn Conventional Commits (`feat(...)`, `fix(...)`, `docs(...)`, `refactor(...)`, `test(...)`, `chore(...)`).
