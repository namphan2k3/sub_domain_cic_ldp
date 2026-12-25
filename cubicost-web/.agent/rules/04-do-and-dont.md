# Rule 04 – Nên & Không Nên

## Tuyệt Đối Không Bao Giờ
| Hành vi bị cấm | Lý do |
| :--- | :--- |
| Chỉnh sửa/xóa tệp HTML gốc `../Cubicost public.html` | Nguồn đối chiếu & trích xuất gốc chỉ đọc |
| Commit `.env.local`, `credentials/`, `legacy/`, file khóa `.pem`/`.key` | Bảo mật tuyệt đối |
| Tự ý đập bỏ, gom bớt hoặc đảo thứ tự bố cục các `SECTION*` gốc sang layout khác lạ | Mục tiêu bắt buộc: giao diện giống hệt 1:1 tệp `Cubicost public.html` |
| Giữ lại bảng màu cũ của LadiPage, logo cũ thiếu "SINCE 1990" hoặc ảnh GIF hotline cũ | Bắt buộc thay đúng màu CIC × EnjiCAD, logo CIC Since 1990 & hiệu ứng GPU thuần |
| Giữ lại địa chỉ cũ `37 Lê Đại Hành` hoặc email cũ `info@cic.com.vn` | Đã đồng bộ sang VG Building & `cic.dcs@cic.com.vn` |
| Phụ thuộc trực tiếp vào `w.ladicdn.com` / `static.ladipage.net` trên Production (Phase 2+) | Phải tải cục bộ về `public/images/` hoặc Storage `cubicost-media` |
| Cài thư viện animation nặng (`framer-motion`, `gsap`, `aos`, `lottie-web`, `wow.js`) | Phải dùng CSS GPU thuần chuẩn `cic-ldp-enjicad` |
| Dùng nút hoặc block nền đen đặc (`bg-slate-800/900/950/black`) | Giữ thẩm mỹ sáng sạch CIC |
| Dùng `text-[8px..11px]` hoặc `--turbo` trong `npm run dev` | Vi phạm chuẩn đọc & ổn định SSR Next 14 |
| Import `mock.repo`, `db.repo`, `mocks/data` hoặc Supabase trong `app/` / `components/` | Phá vỡ kiến trúc 3 lớp |
| Gõ cứng SĐT `088 691 6666` / `088 645 2020`, email hoặc mã Hex thương hiệu trong `.tsx` | Phải đọc từ `siteConfig` / Tailwind tokens |
| Gọi `window.confirm()`, `window.alert()`, `window.prompt()` | Dùng modal & toast chuẩn |
| Quên ghi log vào `docs/07-nhat-ky-lam-viec.md` cuối phiên | Đứt mạch truy vết |

## Luôn Luôn Thực Hiện
- Tách component/helper ngay khi gần đạt 300 dòng (giới hạn cứng `<= 450 dòng`).
- Đảm bảo hỗ trợ bàn phím (`focus-visible`, `Escape`), `alt` ảnh đầy đủ và responsive `375px / 768px / 1440px`.
- Chạy `npm run ci:gate` và `npm run build`, cập nhật `docs/04-task-board.md` + `docs/07-nhat-ky-lam-viec.md` trước khi báo xong.
