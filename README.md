# Hệ thống Quản lý Giải đấu Bóng đá

Ứng dụng web demo thiết kế ERD hệ thống quản lý bóng đá — dùng HTML/CSS/JS thuần, không cần backend.

## Cấu trúc file

```
football-management/
├── index.html          ← Quản lý giải đấu & mùa giải
├── doi-bong.html       ← Quản lý đội bóng & cầu thủ
├── tran-dau.html       ← Quản lý trận đấu, sự kiện & danh sách thi đấu
├── css/
│   └── style.css       ← Design system dùng chung
├── js/
│   └── data.js         ← Mock data & utilities
└── README.md
```

## Deploy lên GitHub Pages

### Bước 1 — Tạo repository
1. Vào [github.com](https://github.com) → **New repository**
2. Đặt tên, ví dụ: `football-management`
3. Chọn **Public** → **Create repository**

### Bước 2 — Upload files
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/football-management.git
git push -u origin main
```

Hoặc dùng nút **Upload files** trực tiếp trên GitHub.

### Bước 3 — Bật GitHub Pages
1. Vào repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` / `/ (root)`
4. **Save**

Sau ~1 phút, truy cập: `https://<username>.github.io/football-management/`

## Tính năng

| Trang | Tính năng |
|-------|-----------|
| Giải đấu | Xem, thêm, xóa giải đấu; xem mùa giải theo từng giải |
| Đội bóng | Quản lý đội, cầu thủ; đăng ký mùa giải; lọc theo vị trí |
| Trận đấu | Tạo trận; ghi sự kiện (bàn thắng, thẻ, thay người); đăng ký danh sách 16 cầu thủ thi đấu |

## Liên hệ ERD

- `DANG_KY_DOI_BONG` → nút "Đăng ký" trong trang đội bóng
- `DANH_SACH_THI_DAU` → modal "Đăng ký danh sách thi đấu" (tối đa 16/30 cầu thủ)
- `SU_KIEN_TRAN_DAU` → chọn cầu thủ từ danh sách thi đấu, không phải toàn đội
