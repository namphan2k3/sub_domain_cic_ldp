# Module Doc – Hệ Thống Màu Sắc & Hiệu Ứng UI Chuẩn EnjiCAD (`cubicost-web`)

## 1. Triết Lý Thị Giác
- Kết hợp **màu cam–hổ phách tươi sáng của `cic-ldp-enjicad`** với **nền sáng, typography `clamp()` rõ nét của `robot-web` & `consoft-web`**.
- **Zero-JS Animation Library:** Cấm `framer-motion`, `gsap`, `aos`, `lottie-web`, `wow.js`. Toàn bộ chuyển động dùng CSS GPU thuần (`transform`, `opacity`).
- **Chống ẩn trắng nội dung:** Script nhỏ đầu trang thêm class `fx-on` vào `<html>`; tự gỡ sau `3.5s` nếu JS không khởi động. Tắt hoàn toàn khi `prefers-reduced-motion: reduce` hoặc `?preview=1`.

## 2. Bảng Màu Token Chuẩn (`tailwind.config.ts`)
| Token Class | Mã Hex | Vai trò |
| :--- | :--- | :--- |
| `brand-primary` | `#F77B44` | Nút CTA chính, nhấn thương hiệu ấm áp |
| `brand-primary-hover` | `#E86930` | Hover nút chính |
| `brand-primary-active` | `#E45000` | Liên kết nhấn đậm / active |
| `brand-accent` | `#FB5114` | Accent cam rực EnjiCAD, icon bubble, đường nhấn |
| `brand-accent-dark` | `#C93C0A` | Hover link footer, tiêu đề phụ nhấn |
| `brand-amber` / `brand-gold` | `#FD8A0C` / `#FFB005` | Dải gradient thương hiệu `.cic-band` & progress bar |
| `brand-primary-light` / `-soft` | `#FFF5F0` / `#FFF3EB` | Nền chip, badge, icon bubble |
| `brand-navy` / `brand-footer` | `#131B32` / `#0B1B36` | Tiêu đề đậm & nền nhấn |

## 3. Bộ Hiệu Ứng Sẵn Có (`src/app/globals.css` + `src/lib/motion.ts`)
| Class / Attr | Mô tả hiệu ứng |
| :--- | :--- |
| `.cic-gradient-btn` | Nút CTA chuyển sắc cam–hổ phách kèm bóng ấm |
| `.btn-sm`, `.btn-md`, `.btn-lg` | 3 cấp kích thước nút bấm chuẩn (`~36px / 42px / 48px`) |
| `.fx-btn` | Nhấc `-2px` khi hover, nhấn `scale(0.98)` |
| `.fx-shine` | Vệt sáng quét chéo qua nút khi hover |
| `.fx-lift` | Thẻ nội dung nhấc `-4px`, viền cam nhạt & bóng ấm |
| `.fx-icon` | Icon nảy nhẹ đàn hồi khi hover thẻ cha (`.group`) |
| `.fx-float` | Ảnh Hero bồng bềnh nhẹ chu kỳ `7s` |
| `.fx-pulse` | Vòng sáng lan tỏa cho nút hành động nổi |
| `.fx-hero-in` | Entrance trượt nhẹ cho Hero ngay frame đầu (không chờ scroll) |
| `[data-reveal="..."]` | Hiện dần khi cuộn tới (`up`, `fade`, `left`, `right`, `zoom`, `bar`, `band`) |
| `.cic-band` | Dải thương hiệu vát chéo cuối Footer (`Keeping pace with technology`) |
| `.marquee-track` + `.marquee-mask` | Marquee logo khách hàng GPU `translate3d`, fade 2 mép, pause on hover |
