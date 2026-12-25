# 06. Kiểm Toán Tệp Gốc & Blueprint Giao Diện 1:1 (`allplan-web`)

## 1. Thông Tin Tệp Di Sản Gốc (Chỉ Đọc)
- **Tệp nguồn:** `../Allplan.html` (`Allplan.html`)
- **Nguyên tắc bắt buộc (ADR-007):** **Giữ nguyên 1:1 bố cục & thứ tự các `SECTION*` / `POPUP*` bên dưới** — chỉ thay đúng màu thương hiệu **CIC × EnjiCAD**, thay logo **CIC Since 1990** (kèm thông tin liên hệ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn**.
- **Thống kê:** 39 URL ảnh (`ladicdn.com` / `static.ladipage.net`) · 2 form đăng ký.

## 2. Bảng Blueprint 1:1 Theo Từng Section Gốc
| ID Gốc | Bố cục & Nội dung gốc cần giữ nguyên 1:1 | Nâng cấp màu, logo & hiệu ứng chuẩn EnjiCAD |
| :--- | :--- | :--- |
| `SECTION16` | Top Nav dính (`Lợi thế \| Liên hệ \| Dùng thử \| Dự án` + nút `DÙNG THỬ`) + Hero 2 cột (Tiêu đề `ALLPLAN ENGINEERING`, mô tả + 5 gạch đầu dòng lợi ích + ảnh visual) | Logo **CIC Since 1990** + Allplan, thanh scroll progress cam–hổ phách, `.fx-hero-in`, `.fx-float`, nút `.cic-gradient-btn .fx-btn .fx-shine`, chuyển ngữ `VI / EN` |
| `SECTION121` | `LỢI THẾ TỪ ALLPLAN` — 6 khối lợi thế (Parasolid Siemens, bản vẽ 2D/3D, BIM, bóc tách KL, trao đổi dữ liệu, làm việc nhóm) + nút Hotline nổi | Thẻ `.fx-lift` + icon `.fx-icon`, `[data-reveal]` stagger, thay GIF gọi cũ bằng nút `.fx-pulse` với icon `PhoneCall` |
| `SECTION580` | `Nền tảng 3D mạnh mẽ` — Bố cục nội dung + hình/video minh họa 2D/3D đa màn hình | Nền sáng sạch CIC, `[data-reveal="left"/"right"]`, viền nhấn `border-brand-primary-border` |
| `SECTION948` | `Mô hình thép và thống kê thép hiệu quả nhất` — 4 lợi ích cốt lõi chuẩn Việt Nam | Stagger `[data-reveal]`, bullet nhấn `text-brand-accent` |
| `SECTION976` | `TỰ ĐỘNG TẠO, RẢI THÉP, THỐNG KÊ CHO DẦM` — 3 ý chính + minh họa | Card nhấn sáng `bg-surface-warm`, hiệu ứng hover `.fx-lift` |
| `SECTION958` | `Xem trước các tệp nhập trực tiếp từ Revit` & chuyển đổi tọa độ UTM NTv2 | `[data-reveal="fade"]`, khung ảnh bo góc `shadow-card` |
| `SECTION963` | `Tương tác giữa Allplan và Allplan Bimplus` — BIM Explorer trực tiếp | `[data-reveal]`, thẻ sáng tinh gọn |
| `SECTION2` | `DÙNG THỬ ALLPLAN` — Banner lời kêu gọi + 3 lợi ích + nút `DÙNG THỬ` mở popup | Tông cam–hổ phách CIC × EnjiCAD, nút `.cic-gradient-btn .fx-btn .fx-shine` (bỏ ghi cứng `Allplan 2021`, quản trị động) |
| `SECTION671` | `CÁC DỰ ÁN THỰC HIỆN BỞI ALLPLAN` — Lưới 8 dự án quốc tế (Olten & Aarau, Costabella, Nepal, Katwijk, Sava Bridge, Jizan, Tamina Bridge, Firth of Forth) | Lưới 4×2 giữ đúng bố cục gốc, thêm `.fx-lift`, ảnh zoom mượt + Modal xem chi tiết |
| `SECTION1005` | `ĐÀO TẠO TRỰC TUYẾN` — 3 mục (`Sự kiện chuyên môn`, `Hội thảo trực tuyến`, `Allplan Community`) + 3 video YouTube (`da1GaR4h--M`, `vZGcLJ0CjRc`, `s0qppxOn5-I`) | Nền `bg-surface-editorial`, thẻ `.fx-lift`, liên kết hover mượt |
| `SECTION704` | `LIÊN HỆ` — 2 cột: thông tin pháp nhân CIC + Form đăng ký dùng thử ngay trên trang | Đồng bộ **VG Building, 235 Nguyễn Trãi** + **Chi nhánh TP.HCM**, Hotline BIM `088 691 6666` / `088 645 2020`, Email `cic.dcs@cic.com.vn`, Footer **CIC Since 1990** + dải vát chéo `.cic-band` |
| `POPUP789` | Modal `THÔNG TIN ĐĂNG KÝ DÙNG THỬ` (Họ tên, Email, SĐT, Công ty, Địa chỉ, nút `Gửi`) | Modal chuẩn thiết kế CIC (`.fx-drop`, đóng `Escape`), submit về `POST /api/leads` |

## 3. Các Lỗi / Điểm Cũ Cần Làm Sạch Khi Chuyển Đổi
- Thay thế địa chỉ/email cũ (`37 Lê Đại Hành - Hai Bà Trưng - Hà Nội (Bộ Xây dựng)`, `info@cic.com.vn`) sang dữ liệu động trong `siteConfig`.
- Tải cục bộ toàn bộ ảnh cần giữ từ `ladicdn.com` về `public/images/` (bỏ GIF gọi điện lạc hậu, thay bằng icon `PhoneCall` + `.fx-pulse`).
- Thay thế script gửi form LadiPage bằng `POST /api/leads` có Zod validation, rate-limit, honeypot và chuyển trang `/cam-on`.
- Đảm bảo Responsive mượt từ Mobile `375px` đến Desktop `1440px` (không khóa tọa độ pixel cứng kiểu LadiPage).
