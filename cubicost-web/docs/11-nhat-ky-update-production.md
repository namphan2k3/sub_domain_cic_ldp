# 11. Nhật Ký Update Production (`cubicost_web`)

> **Bắt buộc ghi bổ sung** mỗi khi thay đổi Database (`supabase/migrations/**`), Auth/RBAC, Biến môi trường (`.env.example`), Storage (`cubicost-media`), hoặc script Deploy.
> Toàn bộ SQL Production bắt buộc cô lập 100% trong schema **`cubicost_web`**.

## Checklist Cutover Production (Dự kiến Phase 3–4)
1. Thiết lập biến môi trường Production (`DATA_SOURCE=db`, `SUPABASE_DB_SCHEMA=cubicost_web`, `SUPABASE_STORAGE_BUCKET=cubicost-media`, `NEXT_PUBLIC_SITE_URL=https://cubicost.cic.com.vn`, `ADMIN_SESSION_SECRET >= 32` ký tự, SMTP & reCAPTCHA/Turnstile).
2. Chạy migrations cô lập schema `cubicost_web` (tuyệt đối không chạy `--reset` đè DB dùng chung).
3. Đồng bộ media cục bộ lên bucket `cubicost-media`.
4. Chạy kiểm tra đối chiếu dữ liệu, test form gửi Lead + SMTP + SSL trên `https://cubicost.cic.com.vn`.

---

## [2026-12-24] – Phase 0 & 1: Khởi tạo cấu hình nền & `.env.example`
- **Phạm vi:** Thiết lập `.env.example` chuẩn với schema mặc định `cubicost_web` và bucket `cubicost-media`.
- **Tác động Production DB:** Chưa có migration SQL (đang chạy `DATA_SOURCE=mock`).
