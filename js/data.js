/* ============================================
   DATA STORE — mock data dùng chung toàn app
   ============================================ */

const DB = {
  giaiDau: [
    { id: 1, ten: 'V.League 1', moTa: 'Giải VĐQG Việt Nam', soMua: 12, trangThai: 'active' },
    { id: 2, ten: 'V.League 2', moTa: 'Hạng nhất Quốc gia', soMua: 8,  trangThai: 'active' },
    { id: 3, ten: 'Cúp Quốc gia', moTa: 'Vòng loại', soMua: 5, trangThai: 'upcoming' },
    { id: 4, ten: 'U23 Quốc gia', moTa: 'Giải trẻ', soMua: 3, trangThai: 'done' },
  ],
  muaGiai: [
    { id: 1, giaiDauId: 1, ten: '2024–25', soTran: 26,  soDoiDK: 14, soTrongTai: 8,  trangThai: 'active' },
    { id: 2, giaiDauId: 1, ten: '2023–24', soTran: 182, soDoiDK: 14, soTrongTai: 12, trangThai: 'done' },
    { id: 3, giaiDauId: 1, ten: '2022–23', soTran: 182, soDoiDK: 14, soTrongTai: 10, trangThai: 'done' },
    { id: 4, giaiDauId: 2, ten: '2024–25', soTran: 20,  soDoiDK: 12, soTrongTai: 6,  trangThai: 'active' },
    { id: 5, giaiDauId: 3, ten: '2024',    soTran: 16,  soDoiDK: 8,  soTrongTai: 4,  trangThai: 'upcoming' },
  ],
  doiBong: [
    { id: 1, ten: 'Hà Nội FC',    vietTat: 'HN', thanhPho: 'Hà Nội',    sanId: 1, avClass: 'av-blue'   },
    { id: 2, ten: 'TP.HCM FC',    vietTat: 'SG', thanhPho: 'TP.HCM',    sanId: 2, avClass: 'av-green'  },
    { id: 3, ten: 'Hải Phòng FC', vietTat: 'HP', thanhPho: 'Hải Phòng', sanId: 3, avClass: 'av-purple' },
    { id: 4, ten: 'Bình Định FC', vietTat: 'BĐ', thanhPho: 'Bình Định', sanId: 4, avClass: 'av-red'    },
    { id: 5, ten: 'Đà Nẵng FC',   vietTat: 'ĐN', thanhPho: 'Đà Nẵng',   sanId: 5, avClass: 'av-amber'  },
  ],
  sanVanDong: [
    { id: 1, ten: 'Sân Hàng Đẫy',    diaChi: 'Hà Nội',    sucChua: 22500 },
    { id: 2, ten: 'Sân Thống Nhất',   diachi: 'TP.HCM',    sucChua: 15000 },
    { id: 3, ten: 'Sân Lạch Tray',    diaChia: 'Hải Phòng', sucChua: 30000 },
    { id: 4, ten: 'Sân Quy Nhơn',     diaChia: 'Bình Định', sucChua: 20000 },
    { id: 5, ten: 'Sân Chi Lăng',     diaChia: 'Đà Nẵng',   sucChua: 18000 },
  ],
  cauThu: [
    { id: 1,  doiId: 1, soAo: 10, hoTen: 'Nguyễn Văn Quyết',   viTri: 'TV', quocTich: 'Việt Nam', ngaySinh: '12/04/1989' },
    { id: 2,  doiId: 1, soAo: 9,  hoTen: 'Vũ Minh Tuấn',       viTri: 'TĐ', quocTich: 'Việt Nam', ngaySinh: '03/07/1995' },
    { id: 3,  doiId: 1, soAo: 1,  hoTen: 'Nguyễn Văn Toản',    viTri: 'TM', quocTich: 'Việt Nam', ngaySinh: '15/09/1998' },
    { id: 4,  doiId: 1, soAo: 5,  hoTen: 'Thái Quý',           viTri: 'HV', quocTich: 'Việt Nam', ngaySinh: '20/02/1997' },
    { id: 5,  doiId: 1, soAo: 88, hoTen: 'Rimario Gordon',      viTri: 'TĐ', quocTich: 'Jamaica',  ngaySinh: '05/11/1998' },
    { id: 6,  doiId: 1, soAo: 3,  hoTen: 'Đỗ Duy Mạnh',        viTri: 'HV', quocTich: 'Việt Nam', ngaySinh: '11/01/1996' },
    { id: 7,  doiId: 1, soAo: 7,  hoTen: 'Hoàng Vũ Samson',    viTri: 'TV', quocTich: 'Cameroon', ngaySinh: '02/03/1988' },
    { id: 8,  doiId: 1, soAo: 14, hoTen: 'Bùi Hoàng Việt Anh', viTri: 'HV', quocTich: 'Việt Nam', ngaySinh: '22/06/2001' },
    { id: 9,  doiId: 1, soAo: 22, hoTen: 'Phí Minh Long',      viTri: 'TM', quocTich: 'Việt Nam', ngaySinh: '24/09/2001' },
    { id: 10, doiId: 1, soAo: 11, hoTen: 'Đỗ Văn Thuận',       viTri: 'TĐ', quocTich: 'Việt Nam', ngaySinh: '08/07/1997' },
    { id: 11, doiId: 2, soAo: 9,  hoTen: 'Nguyễn Công Phượng', viTri: 'TĐ', quocTich: 'Việt Nam', ngaySinh: '21/01/1995' },
    { id: 12, doiId: 2, soAo: 1,  hoTen: 'Bùi Tấn Trường',     viTri: 'TM', quocTich: 'Việt Nam', ngaySinh: '17/04/1985' },
    { id: 13, doiId: 3, soAo: 8,  hoTen: 'Hoàng Đức',          viTri: 'TV', quocTich: 'Việt Nam', ngaySinh: '04/09/1998' },
    { id: 14, doiId: 3, soAo: 7,  hoTen: 'Trần Minh Vương',    viTri: 'TV', quocTich: 'Việt Nam', ngaySinh: '22/01/1997' },
  ],
  dangKyDoiBong: [
    { muaGiaiId: 1, doiId: 1, ngayDK: '12/01/2024' },
    { muaGiaiId: 1, doiId: 2, ngayDK: '13/01/2024' },
    { muaGiaiId: 1, doiId: 3, ngayDK: '14/01/2024' },
    { muaGiaiId: 1, doiId: 4, ngayDK: '15/01/2024' },
    { muaGiaiId: 1, doiId: 5, ngayDK: '16/01/2024' },
  ],
  trangThai: {
    active:   { label: 'Đang diễn ra', cls: 'badge-success' },
    upcoming: { label: 'Chuẩn bị',     cls: 'badge-info'    },
    done:     { label: 'Kết thúc',     cls: 'badge-warn'    },
    live:     { label: 'Đang diễn ra', cls: 'badge-danger'  },
  },
  viTriMap: {
    TM: { label: 'Thủ môn', cls: 'pos-gk' },
    HV: { label: 'Hậu vệ',  cls: 'pos-df' },
    TV: { label: 'Tiền vệ', cls: 'pos-mf' },
    TĐ: { label: 'Tiền đạo',cls: 'pos-fw' },
  },
};

/* ============================================
   UTILS
   ============================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function badge(trangThai) {
  const t = DB.trangThai[trangThai] || { label: trangThai, cls: 'badge-gray' };
  return `<span class="badge ${t.cls}">${t.label}</span>`;
}

function posBadge(vt) {
  const v = DB.viTriMap[vt] || { label: vt, cls: '' };
  return `<span class="pos ${v.cls}">${vt}</span>`;
}

function avatar(vietTat, avClass, size = 36) {
  return `<div class="avatar ${avClass}" style="width:${size}px;height:${size}px;font-size:${Math.round(size*0.33)}px">${vietTat}</div>`;
}

function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-item[data-page]').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

function renderSidebar(container) {
  const nav = [
    { page: 'index.html',      icon: 'ti-trophy',          label: 'Giải đấu'   },
    { page: 'doi-bong.html',   icon: 'ti-shirt',           label: 'Đội bóng'   },
    { page: 'tran-dau.html',   icon: 'ti-ball-football',   label: 'Trận đấu'   },
    { page: 'trong-tai.html',  icon: 'ti-whistle',         label: 'Trọng tài'  },
    { page: 'san-van-dong.html',icon: 'ti-building-stadium',label: 'Sân vận động'},
  ];
  container.innerHTML = `
    <div class="sidebar-logo">
      <i class="ti ti-ball-football" aria-hidden="true"></i>
      <span>FootballMS</span>
    </div>
    ${nav.map(n => `
      <a class="nav-item" href="${n.page}" data-page="${n.page}">
        <i class="ti ${n.icon}" aria-hidden="true"></i>
        <span>${n.label}</span>
      </a>`).join('')}
  `;
  setActiveNav();
}

// Toast notification
function toast(msg, type = 'success') {
  const t = document.createElement('div');
  t.style.cssText = `position:fixed;bottom:24px;right:24px;z-index:999;background:${type==='success'?'#185FA5':'#A32D2D'};color:#fff;font-size:13px;padding:10px 16px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.15);transition:opacity .3s`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 2200);
}
