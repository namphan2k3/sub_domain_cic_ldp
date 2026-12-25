# sub_domain_cic_ldp

3 landing page Next.js 14 độc lập của **Công ty Cổ phần Công nghệ và Tư vấn CIC** (kiến trúc 3 lớp, TypeScript `strict`, Tailwind CSS, local font `Open Sans`, hiệu ứng CSS GPU thuần, tự động kiểm tra bảo mật & governance).

| LDP | Thư mục | Port | Subdomain đích | Ngôn ngữ |
|---|---|---:|---|---|
| 1 | `allplan-web/` | `3031` | `https://allplan.cic.com.vn` | Tiếng Việt (`/`) |
| 2 | `cubicost-web/` | `3032` | `https://cubicost.cic.com.vn` | Tiếng Việt (`/`) |
| 3 | `bim-web/` | `3033` | `https://bim.cic.com.vn` | Song ngữ VI (`/`) & EN (`/en`) |

## Tech Stack
- Next.js `14.2.35` (App Router) & React 18
- TypeScript `strict` & Zod validation
- Tailwind CSS + self-hosted `Open Sans` (`next/font/local`)
- Vitest + ESLint `--max-warnings=0` + secret scan (`scripts/secret-scan.mjs`)

## Chạy cục bộ & Kiểm thử
```bash
cd <allplan-web | cubicost-web | bim-web>
npm install
npm run ci:gate   # secret-scan + typecheck + lint + test
npm run dev       # mở cổng 3031 / 3032 / 3033
```

## Tài liệu gốc
3 file HTML tham chiếu chỉ đọc tại thư mục gốc:
- `Allplan.html`
- `Cubicost public.html`
- `Tư vấn BIM.html`
