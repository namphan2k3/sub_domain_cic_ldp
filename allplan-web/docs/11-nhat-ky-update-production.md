# 11. Nhật Ký Update Production (`allplan_web`)

> **Bắt buộc ghi bổ sung** mỗi khi thay đổi Database (`supabase/migrations/**`), Auth/RBAC, Biến môi trường (`.env.example`), Storage (`allplan-media`), hoặc script Deploy.
> Toàn bộ SQL Production bắt buộc cô lập 100% trong schema **`allplan_web`**.

## Checklist Cutover Production (Dự kiến Phase 3–4)
1. Thiết lập biến môi trường Production (`DATA_SOURCE=db`, `SUPABASE_DB_SCHEMA=allplan_web`, `SUPABASE_STORAGE_BUCKET=allplan-media`, `NEXT_PUBLIC_SITE_URL=https://allplan.cic.com.vn`, `ADMIN_SESSION_SECRET >= 32` ký tự, SMTP & reCAPTCHA/Turnstile).
2. Chạy migrations cô lập schema `allplan_web` (tuyệt đối không chạy `--reset` đè DB dùng chung).
3. Đồng bộ media cục bộ lên bucket `allplan-media`.
4. Chạy kiểm tra đối chiếu dữ liệu, test form gửi Lead + SMTP + SSL trên `https://allplan.cic.com.vn`.

---

## [2026-12-24] – Phase 0 & 1: Khởi tạo cấu hình nền & `.env.example`
- **Phạm vi:** Thiết lập `.env.example` chuẩn với schema mặc định `allplan_web` và bucket `allplan-media`.
- **Tác động Production DB:** Chưa có migration SQL (đang chạy `DATA_SOURCE=mock`).
