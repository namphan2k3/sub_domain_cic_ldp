# Rule 05 – Bảo Mật Zero-Trust & Quy Chuẩn Quản Trị CMS (`/admin`)

1. **Xác thực bắt buộc ở tầng Route Handler (`Defense-in-Depth`):**
   - Mọi `src/app/api/admin/**/route.ts` (trừ `/auth/login`) và `/api/upload` bắt buộc gọi `await requireAdminApiAuth(request, permission)` ở dòng đầu tiên.
2. **Định danh người thao tác (`actorId`):**
   - `changed_by` trong `audit_logs` chỉ lấy từ phiên HMAC hợp lệ, cấm đọc từ `request.body`.
3. **Bảo vệ chế độ Xem Nháp (`?preview=1`):**
   - Server Component bắt buộc xác thực phiên quản trị; khách vãng lai chỉ nhận bản ghi `status = "published"`.
4. **Cập nhật một phần nguyên tử (`Atomic Partial PATCH`):**
   - Khi đổi nhanh `status` hoặc `sortOrder`, chỉ cập nhật đúng cột đó — không ghi đè mất `enData` hay SEO.
5. **Cô lập Schema PostgreSQL `cubicost_web`:**
   - Toàn bộ bảng, index, function, trigger, RLS đặt trong schema `cubicost_web`. Cấm động vào schema hệ thống hoặc ứng dụng khác.
6. **Chống XSS & Spam Form:**
   - Mọi HTML động phải qua sanitizer (loại bỏ `<script>`, `on*=`, `javascript:`).
   - `POST /api/leads` bắt buộc có Zod validation, rate-limit theo IP, honeypot và hỗ trợ Turnstile / Google reCAPTCHA v2.
7. **UX CMS thân thiện:**
   - Giao diện CMS 100% tiếng Việt dễ hiểu, hạn chế thuật ngữ kỹ thuật trên UI.
