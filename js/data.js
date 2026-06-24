/* ============================================
   HOSPITAL MANAGEMENT — Shared Data & Utils
   ============================================ */

const DB = {
  benhVien: { id: 1, ten: 'Bệnh viện Đa khoa Trung ương', diaChi: 'Hà Nội' },

  khoa: [
    { id: 1, ten: 'Nội tổng hợp',  moTa: 'Khám và điều trị bệnh nội khoa' },
    { id: 2, ten: 'Ngoại tổng hợp', moTa: 'Phẫu thuật và điều trị ngoại khoa' },
    { id: 3, ten: 'Tim mạch',       moTa: 'Chuyên khoa tim mạch' },
    { id: 4, ten: 'Thần kinh',      moTa: 'Chuyên khoa thần kinh' },
    { id: 5, ten: 'Nhi khoa',       moTa: 'Chăm sóc trẻ em' },
  ],

  bacSi: [
    { id: 1, khoaId: 1, hoTen: 'BS. Nguyễn Văn An',   chuyenKhoa: 'Nội tổng hợp', avClass: 'av-teal'   },
    { id: 2, khoaId: 1, hoTen: 'BS. Trần Thị Bình',   chuyenKhoa: 'Nội tiết',     avClass: 'av-blue'   },
    { id: 3, khoaId: 2, hoTen: 'BS. Lê Hoàng Cường',  chuyenKhoa: 'Phẫu thuật',   avClass: 'av-purple' },
    { id: 4, khoaId: 3, hoTen: 'BS. Phạm Minh Đức',   chuyenKhoa: 'Tim mạch',     avClass: 'av-coral'  },
    { id: 5, khoaId: 4, hoTen: 'BS. Hoàng Thị Lan',   chuyenKhoa: 'Thần kinh',    avClass: 'av-amber'  },
  ],

  yTa: [
    { id: 1, khoaId: 1, hoTen: 'YT. Nguyễn Thị Mai',  avClass: 'av-teal'   },
    { id: 2, khoaId: 1, hoTen: 'YT. Lê Văn Phúc',     avClass: 'av-blue'   },
    { id: 3, khoaId: 2, hoTen: 'YT. Trần Thị Quỳnh',  avClass: 'av-purple' },
    { id: 4, khoaId: 3, hoTen: 'YT. Phạm Thị Hoa',    avClass: 'av-coral'  },
  ],

  benhNhan: [
    { id: 1, hoTen: 'Nguyễn Minh Khoa',  ngaySinh: '15/03/1985', sdt: '0912345678', avClass: 'av-blue'   },
    { id: 2, hoTen: 'Trần Thị Lan Anh',  ngaySinh: '22/07/1990', sdt: '0987654321', avClass: 'av-teal'   },
    { id: 3, hoTen: 'Lê Quốc Hùng',      ngaySinh: '10/11/1978', sdt: '0934567890', avClass: 'av-purple' },
    { id: 4, hoTen: 'Phạm Thu Hương',    ngaySinh: '05/02/2000', sdt: '0965432109', avClass: 'av-coral'  },
    { id: 5, hoTen: 'Đỗ Văn Thắng',      ngaySinh: '18/09/1965', sdt: '0978901234', avClass: 'av-amber'  },
  ],

  caTruc: [
    { id: 1, bacSiId: 1, batDau: '08:00 16/06/2024', ketThuc: '16:00 16/06/2024', phongKham: 'P.101' },
    { id: 2, bacSiId: 2, batDau: '08:00 16/06/2024', ketThuc: '16:00 16/06/2024', phongKham: 'P.102' },
    { id: 3, bacSiId: 3, batDau: '13:00 16/06/2024', ketThuc: '21:00 16/06/2024', phongKham: 'P.201' },
    { id: 4, bacSiId: 4, batDau: '08:00 17/06/2024', ketThuc: '16:00 17/06/2024', phongKham: 'P.301' },
    { id: 5, bacSiId: 1, batDau: '08:00 17/06/2024', ketThuc: '16:00 17/06/2024', phongKham: 'P.101' },
  ],

  khamBenh: [
    { id: 1, benhNhanId: 1, caTrucId: 1, thoiGian: '09:30 16/06/2024', chuanDoan: 'Viêm dạ dày cấp', ghiChu: 'Bệnh nhân đau bụng vùng thượng vị', trangThai: 'done' },
    { id: 2, benhNhanId: 2, caTrucId: 2, thoiGian: '10:15 16/06/2024', chuanDoan: 'Tiểu đường type 2', ghiChu: 'Theo dõi đường huyết', trangThai: 'done' },
    { id: 3, benhNhanId: 3, caTrucId: 3, thoiGian: '14:00 16/06/2024', chuanDoan: 'Đang khám', ghiChu: '', trangThai: 'active' },
    { id: 4, benhNhanId: 4, caTrucId: 1, thoiGian: '11:00 16/06/2024', chuanDoan: 'Cảm cúm thông thường', ghiChu: '', trangThai: 'done' },
  ],

  xetNghiem: [
    { id: 1, khamBenhId: 1, caTrucThucHienId: 2, tenXN: 'Nội soi dạ dày', ketQua: 'Viêm niêm mạc dạ dày độ 2', thoiGian: '10:30 16/06/2024' },
    { id: 2, khamBenhId: 2, caTrucThucHienId: 2, tenXN: 'Xét nghiệm đường huyết', ketQua: 'HbA1c: 8.5%', thoiGian: '11:00 16/06/2024' },
    { id: 3, khamBenhId: 1, caTrucThucHienId: 1, tenXN: 'Tổng phân tích máu', ketQua: 'Trong giới hạn bình thường', thoiGian: '10:00 16/06/2024' },
  ],

  donThuoc: [
    { id: 1, khamBenhId: 1, ngayKe: '16/06/2024' },
    { id: 2, khamBenhId: 2, ngayKe: '16/06/2024' },
    { id: 3, khamBenhId: 4, ngayKe: '16/06/2024' },
  ],

  thuoc: [
    { id: 1, ten: 'Omeprazole 20mg',  donVi: 'Viên', moTa: 'Thuốc dạ dày' },
    { id: 2, ten: 'Metformin 500mg',  donVi: 'Viên', moTa: 'Thuốc tiểu đường' },
    { id: 3, ten: 'Paracetamol 500mg',donVi: 'Viên', moTa: 'Giảm đau, hạ sốt' },
    { id: 4, ten: 'Amoxicillin 500mg',donVi: 'Viên', moTa: 'Kháng sinh' },
    { id: 5, ten: 'Vitamin C 1000mg', donVi: 'Viên', moTa: 'Tăng đề kháng' },
  ],

  thuocTrongDon: [
    { donThuocId: 1, thuocId: 1, soLuong: 30, tanSuat: '1 viên sáng, 1 viên tối', ghiChu: 'Uống trước ăn 30 phút' },
    { donThuocId: 1, thuocId: 3, soLuong: 10, tanSuat: '1 viên khi đau', ghiChu: 'Không quá 4 viên/ngày' },
    { donThuocId: 2, thuocId: 2, soLuong: 60, tanSuat: '1 viên sáng + chiều', ghiChu: 'Uống sau ăn' },
    { donThuocId: 3, thuocId: 3, soLuong: 15, tanSuat: '1 viên × 3 lần/ngày', ghiChu: '' },
    { donThuocId: 3, thuocId: 4, soLuong: 21, tanSuat: '1 viên × 3 lần/ngày', ghiChu: 'Uống hết liệu trình' },
  ],

  giuongBenh: [
    { id: 1, khoaId: 1, maGiuong: 'N101', trangThai: 'occupied' },
    { id: 2, khoaId: 1, maGiuong: 'N102', trangThai: 'free' },
    { id: 3, khoaId: 2, maGiuong: 'NG201', trangThai: 'free' },
    { id: 4, khoaId: 3, maGiuong: 'TM301', trangThai: 'occupied' },
    { id: 5, khoaId: 1, maGiuong: 'N103', trangThai: 'free' },
  ],

  nhapVien: [
    { id: 1, khamBenhId: 1, giuongId: 1, ngayNhap: '16/06/2024', ngayXuat: null, lyDo: 'Viêm dạ dày nặng, cần điều trị nội trú' },
  ],

  chamSoc: [
    { nhapVienId: 1, yTaId: 1, thoiGianBatDau: '08:00 17/06/2024', ghiChu: 'Theo dõi sinh hiệu, phụ truyền dịch' },
    { nhapVienId: 1, yTaId: 2, thoiGianBatDau: '20:00 16/06/2024', ghiChu: 'Ca trực đêm, theo dõi đau bụng' },
  ],
};

/* ============================================
   UTILITIES
   ============================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function avatar(initials, avClass, size = 36) {
  return `<div class="avatar ${avClass}" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.33)}px">${initials}</div>`;
}

function initials(hoTen) {
  const parts = hoTen.replace(/^(BS\.|YT\.)\s*/, '').trim().split(' ');
  return parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : parts[0].slice(0,2).toUpperCase();
}

function badge(text, cls = 'badge-gray') {
  return `<span class="badge ${cls}">${text}</span>`;
}

function renderSidebar(container) {
  const page = location.pathname.split('/').pop() || 'index.html';
  const nav = [
    { section: 'Tổng quan' },
    { page: 'index.html',      icon: 'ti-layout-dashboard', label: 'Dashboard'    },
    { section: 'Nhân sự' },
    { page: 'bac-si.html',     icon: 'ti-stethoscope',      label: 'Bác sĩ'       },
    { page: 'y-ta.html',       icon: 'ti-nurse',            label: 'Y tá'         },
    { section: 'Bệnh nhân' },
    { page: 'benh-nhan.html',  icon: 'ti-user-heart',       label: 'Bệnh nhân'    },
    { page: 'kham-benh.html',  icon: 'ti-clipboard-heart',  label: 'Khám bệnh'    },
    { page: 'nhap-vien.html',  icon: 'ti-bed',              label: 'Nhập viện'    },
    { section: 'Quản lý' },
    { page: 'thuoc.html',      icon: 'ti-pill',             label: 'Thuốc'        },
    { page: 'ca-truc.html',    icon: 'ti-calendar-time',    label: 'Ca trực'      },
  ];
  container.innerHTML = `
    <div class="sidebar-logo">
      <i class="ti ti-heart-rate-monitor" aria-hidden="true"></i>
      <span>HospitalMS</span>
    </div>
    ${nav.map(n => n.section
      ? `<div class="nav-section">${n.section}</div>`
      : `<a class="nav-item ${n.page === page ? 'active' : ''}" href="${n.page}" data-page="${n.page}">
           <i class="ti ${n.icon}" aria-hidden="true"></i><span>${n.label}</span>
         </a>`
    ).join('')}
  `;
}

function openModal(id)  { const el = document.getElementById(id); if(el) el.style.display='flex'; }
function closeModal(id) { const el = document.getElementById(id); if(el) el.style.display='none'; }

function toast(msg, type = 'success') {
  const t = document.createElement('div');
  const bg = type === 'success' ? '#0F6E56' : '#A32D2D';
  t.style.cssText = `position:fixed;bottom:24px;right:24px;z-index:9999;background:${bg};color:#fff;font-size:13px;padding:10px 16px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.15);transition:opacity .3s;font-family:'Inter',sans-serif`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 2400);
}

function nextId(arr) { return arr.length ? Math.max(...arr.map(x => x.id)) + 1 : 1; }
