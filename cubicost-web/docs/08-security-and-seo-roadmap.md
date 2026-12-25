# 08. Lộ Trình Bảo Mật Zero-Trust & SEO 3 Cấp (`cubicost-web`)

## 1. Bảo mật theo giai đoạn
- **Phase 1 (Đã kích hoạt):** HTTP Security Headers (HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy), Env Guard (`src/lib/env.ts`), `scripts/secret-scan.mjs`.
- **Phase 2:** Zod validation + honeypot + IP rate-limit cho `POST /api/leads`, sanitizer HTML cho mọi nội dung động, loại bỏ hoàn toàn script LadiPage.
- **Phase 3–4:** Cô lập schema `cubicost_web` + RLS, Turnstile / Google reCAPTCHA v2 + SMTP 2 chiều, HMAC-SHA256 session + `scrypt` RBAC cho `/admin`.

## 2. Chuẩn SEO 3 Cấp
- **Tầng 1 (Trang độc lập `/`, `/en`):** `generateMetadata` đầy đủ `title`, `description`, `alternates.canonical`, `alternates.languages` (`vi`, `en`), OpenGraph & Twitter Card.
- **Tầng 2 (Trang lọc / query URL nếu phát sinh):** Dynamic metadata theo query param.
- **Tầng 3 (Khối nội dung/neo `#slug` trên landing page):** Không đặt hộp SEO riêng từng khối con; đóng góp SEO qua Semantic HTML (`<h2>`, `<strong>`, `alt`) và JSON-LD (`SoftwareApplication` / `Service`, `Organization`, `FAQPage`).
