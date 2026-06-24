# Hệ thống Quản lý Bệnh viện — HospitalMS

Ứng dụng web demo thiết kế ERD hệ thống quản lý bệnh viện — HTML/CSS/JS thuần, không cần backend.

## Cấu trúc file

```
hospital-management/
├── index.html          ← Dashboard tổng quan
├── benh-nhan.html      ← Quản lý bệnh nhân
├── bac-si.html         ← Bác sĩ & ca trực
├── y-ta.html           ← Y tá & phân công
├── kham-benh.html      ← Khám bệnh, xét nghiệm, đơn thuốc, nhập viện
├── nhap-vien.html      ← Nội trú, giường bệnh, chăm sóc
├── thuoc.html          ← Danh mục thuốc
├── ca-truc.html        ← Lịch ca trực
├── css/
│   └── style.css       ← Design system
└── js/
    └── data.js         ← Mock data + utilities
```

## Deploy lên GitHub Pages

```bash
git init && git add .
git commit -m "HospitalMS initial"
git branch -M main
git remote add origin https://github.com/<username>/hospital-management.git
git push -u origin main
```

Vào **Settings → Pages → Deploy from branch main** → lấy link.

## Mapping ERD → Giao diện

| Bảng ERD | Trang |
|---|---|
| `BENH_NHAN` | benh-nhan.html |
| `BAC_SI` + `CA_TRUC` | bac-si.html |
| `KHAM_BENH` + `XET_NGHIEM` + `DON_THUOC` | kham-benh.html |
| `NHAP_VIEN` + `GIUONG_BENH` + `CHAM_SOC` + `Y_TA` | nhap-vien.html |
| `THUOC` + `THUOC_TRONG_DON` | thuoc.html |
