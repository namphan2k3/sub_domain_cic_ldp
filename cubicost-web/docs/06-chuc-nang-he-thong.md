# 06. Kiểm Toán Tệp Gốc & Blueprint Giao Diện 1:1 (`cubicost-web`)

## 1. Thông Tin Tệp Di Sản Gốc (Chỉ Đọc)
- **Tệp nguồn:** `../Cubicost public.html` (`Cubicost public.html`)
- **Nguyên tắc bắt buộc (ADR-007):** **Giữ nguyên 1:1 bố cục & thứ tự các `SECTION*` / `POPUP*` bên dưới** — chỉ thay đúng màu thương hiệu **CIC × EnjiCAD**, thay logo **CIC Since 1990** (kèm thông tin liên hệ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn**.
- **Thống kê:** 79 URL ảnh (`ladicdn.com` / `static.ladipage.net`) · 2 form đăng ký.

## 2. Bảng Blueprint 1:1 Theo Từng Section Gốc
| ID Gốc | Bố cục & Nội dung gốc cần giữ nguyên 1:1 | Nâng cấp màu, logo & hiệu ứng chuẩn EnjiCAD |
| :--- | :--- | :--- |
| `SECTION16` | Top Nav dính (`CubiCost \| Đào tạo \| Khách hàng \| Liên hệ` + nút `NHẬN TƯ VẤN`) + Hero giới thiệu bộ phần mềm **BIM Cubicost** (chuẩn IFC, hỗ trợ **Tiếng Việt**) + 4 thẻ phân hệ (`TASC`, `TRBC`, `TME`, `TBQ`) | Logo **CIC Since 1990** + Cubicost, scroll progress cam–hổ phách, `.fx-hero-in`, 4 thẻ `.fx-lift`, nút `.cic-gradient-btn .fx-btn .fx-shine`, chuyển ngữ `VI / EN` |
| `SECTION121` | `ƯU ĐIỂM CỦA CUBICOST` — `Tính năng nhận diện thông minh` (>90% cấu kiện) & `Đầu vào dữ liệu linh hoạt` (Revit, IFC, CAD, Vector/Scan PDF) + nút Hotline nổi | Bố cục 2 cụm so le 1:1 gốc, `[data-reveal="left"/"right"]`, thay GIF gọi cũ bằng nút `.fx-pulse` với icon `PhoneCall` |
| `SECTION2` | `Diễn giải 3D trên mô hình BIM` & `Hoàn thiện thông minh` (theo không gian phòng, trát dầm, nhiều lớp hoàn thiện) | Giữ đúng cấu trúc gốc trên nền sáng/ấm `bg-surface-warm`, thẻ `.fx-lift` + ảnh bo góc `shadow-card` |
| `SECTION580` | `Kiểm tra trên mô hình BIM` (kiểm tra ngược), `Xuất báo cáo tự động` & khối `VÀ CÒN HƠN THẾ NỮA ...` (`Hỗ trợ làm việc nhóm`, `Hỗ trợ tiêu chuẩn Việt Nam`) | Giữ đúng trình tự 4 khối nội dung, `[data-reveal]` stagger, icon `.fx-icon` |
| `SECTION853` | `DỊCH VỤ ĐÀO TẠO BIM 5D` — 4 gạch đầu dòng cam kết + liên hệ chuyên gia (`Mr. Lương Thành Hưng`) | Tông cam–hổ phách CIC × EnjiCAD, đọc SĐT/tên chuyên viên từ `siteConfig.contact` |
| `SECTION671` | `KHÁCH HÀNG CỦA CHÚNG TÔI` — 15 logo khách hàng | Nâng cấp thành marquee GPU mượt `.marquee-track` + `.marquee-mask` (pause on hover, fade 2 mép) hoặc lưới sạch responsive |
| `SECTION704` | `LIÊN HỆ` — 2 cột: thông tin pháp nhân CIC + Form đăng ký dùng thử ngay trên trang | Đồng bộ **VG Building, 235 Nguyễn Trãi** + **Chi nhánh TP.HCM**, Hotline BIM `088 691 6666` / `088 645 2020`, Email `cic.dcs@cic.com.vn`, Footer **CIC Since 1990** + dải vát chéo `.cic-band` |
| `POPUP789` | Modal `Điền thông tin nhận tư vấn & bản dùng thử` (Họ tên, Email, SĐT, Công ty, Địa chỉ, nút `Gửi`) | Modal chuẩn thiết kế CIC (`.fx-drop`, đóng `Escape`), submit về `POST /api/leads` |

## 3. Các Lỗi / Điểm Cũ Cần Làm Sạch Khi Chuyển Đổi
- Thay thế địa chỉ/email cũ (`37 Lê Đại Hành - Hai Bà Trưng - Hà Nội (Bộ Xây dựng)`, `info@cic.com.vn`) sang dữ liệu động trong `siteConfig`.
- Tải cục bộ toàn bộ ảnh cần giữ từ `ladicdn.com` về `public/images/` (bỏ GIF gọi điện lạc hậu, thay bằng icon `PhoneCall` + `.fx-pulse`).
- Thay thế script gửi form LadiPage bằng `POST /api/leads` có Zod validation, rate-limit, honeypot và chuyển trang `/cam-on`.
- Đảm bảo Responsive mượt từ Mobile `375px` đến Desktop `1440px` (không khóa tọa độ pixel cứng kiểu LadiPage).
