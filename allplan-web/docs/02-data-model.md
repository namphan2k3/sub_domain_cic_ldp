# 02. Mô Hình Dữ Liệu Cô Lập (`schema: allplan_web`)

Toàn bộ bảng PostgreSQL ở Phase 3 bắt buộc đặt trong schema **`allplan_web`**, tuân thủ nguyên tắc **`1 row = 1 entity`** (song ngữ qua `en_data` JSONB hoặc cột `*_en`, cấm tạo bảng `*_en` riêng).

## 1. Thực thể nền tảng đã dựng (Phase 1)
### `site_settings` (`src/features/settings/`)
| Cột SQL (`snake_case`) | Trường TS (`camelCase`) | Kiểu | Ghi chú |
| :--- | :--- | :--- | :--- |
| `id` | `id` | `text` PK | Mặc định `"default"` |
| `site_name` | `siteName` | `text` | CIC Allplan |
| `product_name` / `product_name_en` | `productName` / `productNameEn` | `text` | Tên sản phẩm song ngữ |
| `company_name` / `company_name_en` | `companyName` / `companyNameEn` | `text` | Pháp nhân CIC |
| `slogan` / `slogan_en` | `slogan` / `sloganEn` | `text` | Nhịp bước cùng công nghệ |
| `seo_title` / `seo_title_en` | `seoTitle` / `seoTitleEn` | `text` | Tiêu đề SEO mặc định |
| `seo_description` / `seo_description_en` | `seoDescription` / `seoDescriptionEn` | `text` | Mô tả SEO mặc định |
| `contact_json` | `contact` | `jsonb` | Hotline Bắc/Nam, Chuyên viên, Email, Địa chỉ HN/HCM |
| `lead_notification_email` | `leadNotificationEmail` | `text` NULL | Email nhận thông báo Lead |
| `updated_at` | `updatedAt` | `timestamptz` | Tự cập nhật qua trigger |

### `leads` (`src/features/leads/`)
| Cột SQL (`snake_case`) | Trường TS (`camelCase`) | Kiểu | Ghi chú |
| :--- | :--- | :--- | :--- |
| `id` | `id` | `uuid` PK | |
| `full_name` | `fullName` | `text` | Bắt buộc |
| `email` | `email` | `text` | Bắt buộc |
| `phone` | `phone` | `text` | Bắt buộc (9–12 chữ số) |
| `company` | `company` | `text` NULL | Công ty / Đơn vị |
| `address` | `address` | `text` NULL | Địa chỉ |
| `need_type` | `needType` | `text` | `trial \| consultation \| quote \| training` |
| `message` | `message` | `text` NULL | Ghi chú thêm |
| `locale` | `locale` | `text` | `vi \| en` |
| `status` | `status` | `text` | `new \| processing \| completed \| spam` |
| `source_page` | `sourcePage` | `text` | URL gửi form |
| `created_at` / `updated_at` | `createdAt` / `updatedAt` | `timestamptz` | |

## 2. Thực thể nội dung dự kiến (Phase 2–3)
- `features` (Lợi thế kỹ thuật & tính năng cốt lõi Parasolid/BIM/thép 3D)
- `projects` (8 công trình thực hiện bởi Allplan: Olten & Aarau, Sava Bridge, Tamina Bridge, Firth of Forth...)
- `videos` (3 video YouTube đào tạo trực tuyến & hội thảo)
- `resources` (Sự kiện chuyên môn, Hội thảo trực tuyến, Allplan Community)
- `landing_sections` (Quản trị linh hoạt tiêu đề, mô tả, CTA, thứ tự khối, `status: draft | published`)
- `media_assets`, `admin_users`, `audit_logs` (Phase 4)
