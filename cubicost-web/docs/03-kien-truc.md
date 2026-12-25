# 03. Kiến Trúc 3 Lớp: Mock Trước – Nối PostgreSQL (`cubicost_web`) Sau Không Sửa UI

```
┌──────────────────────┐   gọi    ┌──────────────┐   gọi    ┌────────────────────────┐
│ Page / UI Component  │ ───────► │  service.ts  │ ───────► │ repository.ts (I/F)    │
└──────────────────────┘          └──────────────┘          └───────────┬────────────┘
                                                                        │ repo-factory.ts
                                                          ┌─────────────┴─────────────┐
                                                          ▼                           ▼
                                                   mock.repo.ts                 db.repo.ts
                                             (src/mocks/data/*.json)     (PostgreSQL cubicost_web)
```

## Chuyển Đổi Từng Thực Thể (`Per-Entity Switch`)
Điều khiển duy nhất tại `src/lib/repo-factory.ts`:
```env
DATA_SOURCE=mock
DATA_SOURCE_SETTINGS=db
DATA_SOURCE_LEADS=db
```
