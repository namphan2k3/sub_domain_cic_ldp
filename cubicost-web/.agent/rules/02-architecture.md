# Rule 02 – Kiến Trúc 3 Lớp: UI → service → repository

```
page / component  →  service  →  repository (interface)  →  mock.repo.ts | db.repo.ts
```

## Cấu trúc chuẩn của mỗi thực thể trong `src/features/<entity>/`
| File | Trách nhiệm |
| :--- | :--- |
| `schema.ts` | Khai báo Zod schema + TypeScript type (`camelCase`). Nguồn duy nhất của kiểu dữ liệu. |
| `repository.ts` | Khai báo `interface` truy xuất dữ liệu. Mọi phương thức trả về `Promise`. |
| `mock.repo.ts` | Đọc dữ liệu từ `src/mocks/data/<entity>.json` qua `loadMockJson`, validate bằng Zod. |
| `db.repo.ts` | Truy vấn PostgreSQL trong schema `cubicost_web`, ánh xạ `snake_case → camelCase` qua `to<Entity>(row)`. |
| `service.ts` | Logic nghiệp vụ: lọc `published`, sắp xếp 3 tầng, chọn locale `vi \| en`, chuẩn hóa tìm kiếm. |

## Luật Bất Biến
1. `src/app/**` và `src/components/**` **chỉ được phép import** từ `service.ts` hoặc kiểu từ `schema.ts`.
2. Chọn `mock` hay `db` tại **một nơi duy nhất**: `src/lib/repo-factory.ts`.
3. `mock.repo.ts` và `db.repo.ts` phải trả về dữ liệu **cùng hình dạng 100%** với cùng đầu vào.
4. Chỉ Server Component và Route Handler được gọi `service.ts` có chứa `server-only`.
