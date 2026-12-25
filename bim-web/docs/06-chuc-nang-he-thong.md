# 06. Kiểm Toán Tệp Gốc & Blueprint Giao Diện 1:1 (`bim-web`)

## 1. Thông Tin Tệp Di Sản Gốc (Chỉ Đọc)
- **Tệp nguồn:** `../Tư vấn BIM.html` (`Tư vấn BIM.html`)
- **Nguyên tắc bắt buộc (ADR-007):** **Giữ nguyên 1:1 bố cục & thứ tự các `SECTION*` / `POPUP*` bên dưới** — chỉ thay đúng màu thương hiệu **CIC × EnjiCAD**, thay logo **CIC Since 1990** (kèm thông tin liên hệ mới) và nâng cấp **hiệu ứng CSS GPU mượt hơn**.
- **Thống kê:** 60 URL ảnh (`ladicdn.com` / `static.ladipage.net`) · 2 form đăng ký.

## 2. Bảng Blueprint 1:1 Theo Từng Section Gốc
| ID Gốc | Bố cục & Nội dung gốc cần giữ nguyên 1:1 | Nâng cấp màu, logo & hiệu ứng chuẩn EnjiCAD |
| :--- | :--- | :--- |
| `SECTION16` | Top Nav dính (`Thực trạng \| Dịch vụ \| Hợp tác \| Đào tạo \| Khách hàng \| VI/EN` + nút `NHẬN TƯ VẤN`) + Hero giới thiệu `DỊCH VỤ BIM` của CIC | Logo **CIC Since 1990**, scroll progress cam–hổ phách, `.fx-hero-in`, nút `.cic-gradient-btn .fx-btn .fx-shine`, chuyển ngữ **thật** `VI / EN` (thay nút `ENG` giả cũ) |
| `SECTION977` | `THỰC TRẠNG ỨNG DỤNG BIM CỦA DOANH NGHIỆP` — 4 khối thách thức (`Ngại thay đổi`, `Thiếu chuyên môn`, `Chi phí phát sinh`, `Quản lý thông tin`) + nút Hotline nổi | Bố cục 4 khối giữ đúng 1:1 gốc, thẻ `.fx-lift` + `.fx-icon`, `[data-reveal]` stagger, thay GIF gọi cũ bằng nút `.fx-pulse` với icon `PhoneCall` |
| `SECTION2` | `DỊCH VỤ BIM CỦA CIC` — 3 trụ cột so le (`Dựng mô hình BIM`, `Bóc tách khối lượng và dự toán trên nền BIM`, `Mô phỏng tiến độ thi công`) + nút `ĐĂNG KÝ TƯ VẤN TỪ CHUYÊN GIA` | Nền sáng sạch CIC, `[data-reveal="left"/"right"]`, CTA `.cic-gradient-btn .fx-btn .fx-shine` |
| `SECTION1084` | `HÌNH THỨC HỢP TÁC – THỬ NGHIỆM MIỄN PHÍ` — Quy trình 5 bước (`Bước 1` → `Bước 5`: CDE → Digicost 5D DB → Gán code → Test BOQ → Đánh giá) | Timeline ngang/dọc mượt, số bước nhấn gradient cam–hổ phách, `[data-reveal]` stagger |
| `SECTION1025` | `DỊCH VỤ ĐÀO TẠO BIM 5D` — 4 cam kết + thông tin chuyên gia (`Mr. Lương Thành Hưng`) | Đọc SĐT/tên chuyên viên từ `siteConfig.contact`, nền ấm `bg-surface-warm` |
| `SECTION1119` | `CÁC DỰ ÁN ĐÃ THỰC HIỆN` — 7 dự án (Ecoba An Hưng, Đại học Cần Thơ, Văn phòng UDIC, Dân cư UDIC, Nhà xưởng Bình Dương ×2, Bệnh viện Gia Định) kèm nhãn 3D/4D/5D/6D | Giữ đúng lưới thẻ dự án gốc, bổ sung `.fx-lift`, zoom ảnh mượt + lightbox xem chi tiết |
| `SECTION671` | `KHÁCH HÀNG CỦA CHÚNG TÔI` — 7+ logo khách hàng | Nâng cấp marquee GPU mượt `.marquee-track` + `.marquee-mask` (pause on hover, fade 2 mép) |
| `SECTION704` | `LIÊN HỆ` — 2 cột: thông tin pháp nhân CIC + Form đăng ký tư vấn ngay trên trang | Đồng bộ **VG Building, 235 Nguyễn Trãi** + **Chi nhánh TP.HCM**, Hotline BIM `088 691 6666` / `088 645 2020`, Email `cic.dcs@cic.com.vn`, Footer **CIC Since 1990** + dải vát chéo `.cic-band` |
| `POPUP789` | Modal `Nhận tư vấn dịch vụ BIM` (Họ tên, Email, SĐT, Công ty, Địa chỉ, nút `Gửi`) | Modal chuẩn thiết kế CIC (`.fx-drop`, đóng `Escape`), submit về `POST /api/leads` |

## 3. Các Lỗi / Điểm Cũ Cần Làm Sạch Khi Chuyển Đổi
- Thay thế địa chỉ/email cũ (`VG Building (đã cập nhật, nhưng còn nút ENG giả và ảnh LadiCDN)`, `cic.dcs@cic.com.vn`) sang dữ liệu động trong `siteConfig`.
- Tải cục bộ toàn bộ ảnh cần giữ từ `ladicdn.com` về `public/images/` (bỏ GIF gọi điện lạc hậu, thay bằng icon `PhoneCall` + `.fx-pulse`).
- Thay thế script gửi form LadiPage bằng `POST /api/leads` có Zod validation, rate-limit, honeypot và chuyển trang `/cam-on`.
- Đảm bảo Responsive mượt từ Mobile `375px` đến Desktop `1440px` (không khóa tọa độ pixel cứng kiểu LadiPage).
