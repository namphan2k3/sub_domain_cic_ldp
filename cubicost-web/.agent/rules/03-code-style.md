# Rule 03 – Quy Ước Code, Màu Sắc & Hiệu Ứng CIC × EnjiCAD

## 1. Đặt tên & Giới hạn kích thước
- File/thư mục: `kebab-case`. Component: `PascalCase`. Hàm/biến: `camelCase`.
- Giới hạn cứng: Mọi file `.ts` / `.tsx` trong `src/**` **<= 450 dòng** (ưu tiên `< 300 dòng`). Cấm gộp dòng lách luật.
- Mặc định mọi `page.tsx` là **Server Component**; chỉ tách phần tương tác sang Client Component nhỏ (`"use client"`).

## 2. Design Tokens Màu Sắc & Chữ (Chuẩn `cic-ldp-enjicad` + `robot-web`)
- **Kế thừa giao diện 1:1:** Giữ đúng cấu trúc & thứ tự `SECTION*` của `Cubicost public.html`; thay đồng bộ màu sang token CIC × EnjiCAD và logo sang **CIC Since 1990** (`siteConfig.logos`).
- **Nền sáng sạch:** `bg-white`, `bg-surface-soft`, `bg-surface-warm`. Cấm block/nút đen đặc (`bg-slate-800/900/950/black`).
- **Cam–Hổ phách EnjiCAD (Cấm gõ hex cứng trong `.tsx`):**
  - `brand-primary` (`#F77B44`), `brand-primary-hover` (`#E86930`), `brand-primary-active` (`#E45000`).
  - `brand-accent` (`#FB5114`), `brand-accent-dark` (`#C93C0A`), `brand-amber` (`#FD8A0C`), `brand-gold` (`#FFB005`).
  - Nền nhấn nhạt: `brand-primary-light`, `brand-primary-soft`, viền `brand-primary-border`, ring `brand-primary-ring`.
- **Chữ & viền:** `ink-primary`, `ink-heading`, `ink-body`, `ink-muted`, `line`, `line-warm`, `line-input`.
- **Cỡ chữ:** dùng token `clamp()` (`text-display-hero`, `text-heading-section`, `text-heading-card`, `text-title-card`) kèm `font-bold`/`font-extrabold`. **Cấm `text-[8px..11px]`**.
- **Nút bấm 3 cấp:** `.btn-sm`, `.btn-md`, `.btn-lg` và nút gradient `.cic-gradient-btn`.

## 3. Hiệu ứng GPU thuần & Zero-JS-Library
- **Cấm cài:** `framer-motion`, `gsap`, `aos`, `lottie-web`, `wow.js`.
- Sử dụng bộ class có sẵn trong `src/app/globals.css`: `.fx-btn`, `.fx-shine`, `.fx-lift`, `.fx-icon`, `.fx-float`, `.fx-pulse`, `.fx-hero-in`, `.fx-drop`, `[data-reveal]`, `.cic-band`, `.marquee-track`, `.marquee-mask`.
- Mọi hiệu ứng bắt buộc tôn trọng `prefers-reduced-motion: reduce` và hiển thị tức thì khi `?preview=1`.

## 4. Chất lượng, Song ngữ & SEO
- TypeScript `strict: true`, cấm `any`.
- Mọi nhãn dùng chung hỗ trợ `vi` và `en` qua `src/lib/i18n.ts`.
- Mọi trang công khai xuất `metadata` / `generateMetadata` đầy đủ `canonical` và `hreflang`.
