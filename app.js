/* ============================================
   SEGORO TOPENG KALIWUNGU 2026 - APP.JS
   ============================================ */

// ---- STATE ----
let appData = null;
let currentPage = 'beranda';
let undanganTerbuka = false;

// ---- BACA PARAMETER DARI URL ----
// Contoh URL: index.html?nama=Ahmad+Fauzi&kategori=VVIP&tiket=STK-001
function getURLParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    nama     : params.get('nama')      || null,
    kategori : params.get('kategori')  || null,
    tiket    : params.get('tiket')     || null,
    untuk    : params.get('untuk')     || null,
  };
}

// ---- LOAD DATA ----
async function loadData() {
  try {
    const response = await fetch('data.json');
    appData = await response.json();
  } catch (error) {
    // Fallback data jika fetch gagal (misal buka file:// langsung)
    appData = {
      event: {
        nama: "Segoro Topeng Kaliwungu 2026",
        subtitle: "Festival Budaya & Pesta Rakyat",
        lokasi: "Pantai Watu Pecak Kaliwungu, Lumajang",
        tanggal: "Sabtu, 15 Agustus 2026",
        waktu: "08.00 WIB s/d Selesai",
        tentang: "Segoro Topeng Kaliwungu merupakan festival budaya yang menampilkan seni tari topeng khas Lumajang sebagai bentuk pelestarian budaya lokal dan promosi wisata daerah.",
        maps_url: "https://maps.google.com/?q=Pantai+Watu+Pecak+Kaliwungu+Lumajang"
      },
      rundown: [
        { jam: "08.00", kegiatan: "Registrasi & Penyambutan Tamu" },
        { jam: "09.00", kegiatan: "Pembukaan Acara" },
        { jam: "09.30", kegiatan: "Sambutan Bupati Lumajang" },
        { jam: "10.00", kegiatan: "Pertunjukan Topeng Kaliwungu" },
        { jam: "12.00", kegiatan: "Penutupan & Ramah Tamah" }
      ],
      tamu: {
        nama: "NAMA TAMU",
        kategori: "VVIP",
        kode_tiket: "STK-2026-VVIP-001",
        berlaku_untuk: 1
      },
      buku_tamu: [
        {
          nama: "Agus Setiawan",
          jabatan: "Kadis Parbud Lumajang",
          pesan: "Semoga acara berjalan lancar dan budaya kita semakin dikenal dunia.",
          waktu: "10 Mei 2026, 09.30 WIB"
        },
        {
          nama: "Siti Nurhaliza",
          jabatan: "Kecamatan Tempeh",
          pesan: "Lestarikan budayaku, maju daerahku!",
          waktu: "10 Mei 2026, 09.45 WIB"
        },
        {
          nama: "Heri Santoso",
          jabatan: "Komunitas Budaya Lumajang",
          pesan: "Bangga dengan budaya Topeng Kaliwungu.",
          waktu: "10 Mei 2026, 10.10 WIB"
        }
      ]
    };
  }

  // Override data tamu dari URL jika ada
  const urlParams = getURLParams();
  if (urlParams.nama)     appData.tamu.nama          = decodeURIComponent(urlParams.nama);
  if (urlParams.kategori) appData.tamu.kategori       = decodeURIComponent(urlParams.kategori).toUpperCase();
  if (urlParams.tiket)    appData.tamu.kode_tiket     = decodeURIComponent(urlParams.tiket);
  if (urlParams.untuk)    appData.tamu.berlaku_untuk  = parseInt(urlParams.untuk) || 1;

  initApp();
}

// ---- INIT ----
function initApp() {
  renderCover();
  renderInfoPage();
  renderRundownPage();
  renderQRCode();
  renderBukuTamu();
  createParticles();
}

// ---- RENDER COVER ----
function renderCover() {
  const { tamu } = appData;
  const namaTamu = document.getElementById('cover-nama-tamu');
  if (namaTamu) namaTamu.textContent = tamu.nama;
}

// ---- RENDER INFO ----
function renderInfoPage() {
  const { event } = appData;
  setTextById('info-lokasi', event.lokasi);
  setTextById('info-tanggal', event.tanggal);
  setTextById('info-waktu', event.waktu);
  setTextById('info-tentang', event.tentang);
}

// ---- RENDER RUNDOWN ----
function renderRundownPage() {
  const { rundown } = appData;
  const container = document.getElementById('rundown-list');
  if (!container) return;

  container.innerHTML = rundown.map((item, i) => `
    <div class="rundown-item" style="animation-delay:${i * 0.08}s">
      <div class="rundown-dot"></div>
      <div class="rundown-jam">${item.jam}</div>
      <div class="rundown-kegiatan">${item.kegiatan}</div>
    </div>
  `).join('');
}

// ---- RENDER QR CODE ----
function renderQRCode() {
  const { tamu } = appData;
  const qrContainer = document.getElementById('qr-code');
  if (!qrContainer) return;

  setTextById('qr-kategori', tamu.kategori);
  setTextById('qr-kode-tiket', tamu.kode_tiket);
  setTextById('qr-berlaku', `Berlaku untuk ${tamu.berlaku_untuk} orang`);
  setTextById('qr-nama-tamu-display', tamu.nama);

  if (typeof QRCode !== 'undefined') {
    qrContainer.innerHTML = '';
    new QRCode(qrContainer, {
      text: `SEGORO-TOPENG-2026|${tamu.kode_tiket}|${tamu.nama}|${tamu.kategori}`,
      width: 170,
      height: 170,
      colorDark: '#6B0000',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  } else {
    qrContainer.innerHTML = `
      <div style="width:170px;height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:#f5f5f5;border-radius:8px;">
        <span style="font-size:40px;">📱</span>
        <span style="font-size:0.7rem;color:#6B0000;text-align:center;padding:0 12px;">${tamu.kode_tiket}</span>
      </div>
    `;
  }
}

// ---- RENDER BUKU TAMU ----
function renderBukuTamu() {
  const container = document.getElementById('pesan-list');
  if (!container) return;
  renderPesanList(container);
}

function renderPesanList(container) {
  const bukuTamu = appData.buku_tamu;
  container.innerHTML = bukuTamu.map((item, i) => {
    const initial = item.nama.charAt(0).toUpperCase();
    return `
      <div class="pesan-card" style="animation-delay:${i * 0.1}s">
        <div class="pesan-header">
          <div class="avatar">${initial}</div>
          <div class="pesan-info">
            <div class="nama">${item.nama}</div>
            <div class="jabatan">📌 ${item.jabatan}</div>
          </div>
        </div>
        <div class="pesan-teks">"${item.pesan}"</div>
        <div class="pesan-waktu">🕐 ${item.waktu}</div>
      </div>
    `;
  }).join('');
}

// ---- BUKA UNDANGAN ----
function bukaUndangan() {
  undanganTerbuka = true;

  const header = document.getElementById('main-header');
  const nav = document.getElementById('bottom-nav');
  if (header) header.style.display = 'flex';
  if (nav) nav.style.display = 'flex';

  navigateTo('informasi');
  showToast('🎉 Selamat datang!');
}

// ---- NAVIGATE ----
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  const targetPage = document.getElementById(`page-${page}`);
  if (targetPage) targetPage.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  const activeNav = document.getElementById(`nav-${page}`);
  if (activeNav) activeNav.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentPage = page;

  const header = document.getElementById('main-header');
  const nav = document.getElementById('bottom-nav');
  if (page === 'beranda') {
    if (undanganTerbuka) {
      if (header) header.style.display = 'flex';
      if (nav) nav.style.display = 'flex';
    } else {
      if (header) header.style.display = 'none';
      if (nav) nav.style.display = 'none';
    }
  }
}

// ---- GOOGLE MAPS ----
function bukaGoogleMaps() {
  const url = appData.event.maps_url || 'https://maps.google.com/?q=Pantai+Watu+Pecak+Lumajang';
  window.open(url, '_blank');
}

// ---- RSVP ----
function konfirmasiHadir() {
  const nama = document.getElementById('rsvp-nama').value.trim();
  const instansi = document.getElementById('rsvp-instansi').value.trim();
  const hp = document.getElementById('rsvp-hp').value.trim();

  if (!nama) { showToast('⚠️ Mohon isi nama lengkap Anda'); document.getElementById('rsvp-nama').focus(); return; }
  if (!hp)   { showToast('⚠️ Mohon isi nomor HP Anda'); document.getElementById('rsvp-hp').focus(); return; }

  const rsvpData = { nama, instansi, hp, status: 'hadir', waktu: new Date().toLocaleString('id-ID'), event: appData.event.nama };
  try {
    const existing = JSON.parse(localStorage.getItem('rsvp_segoro_topeng') || '[]');
    existing.push(rsvpData);
    localStorage.setItem('rsvp_segoro_topeng', JSON.stringify(existing));
  } catch(e) {}

  document.getElementById('rsvp-nama').value = '';
  document.getElementById('rsvp-instansi').value = '';
  document.getElementById('rsvp-hp').value = '';

  showToast('✅ Konfirmasi kehadiran berhasil!');
  setTimeout(() => {
    const qrSection = document.querySelector('.qr-section');
    if (qrSection) qrSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1000);
}

function konfirmasiTidakHadir() {
  const nama = document.getElementById('rsvp-nama').value.trim();
  const rsvpData = { nama: nama || 'Anonim', status: 'tidak_hadir', waktu: new Date().toLocaleString('id-ID'), event: appData.event.nama };
  try {
    const existing = JSON.parse(localStorage.getItem('rsvp_segoro_topeng') || '[]');
    existing.push(rsvpData);
    localStorage.setItem('rsvp_segoro_topeng', JSON.stringify(existing));
  } catch(e) {}

  document.getElementById('rsvp-nama').value = '';
  document.getElementById('rsvp-instansi').value = '';
  document.getElementById('rsvp-hp').value = '';
  showToast('📋 Ketidakhadiran telah dicatat. Terima kasih!');
}

// ---- MODAL ----
function openModal() {
  const modal = document.getElementById('modal-pesan');
  if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeModal() {
  const modal = document.getElementById('modal-pesan');
  if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
}

function submitPesan() {
  const nama  = document.getElementById('modal-nama').value.trim();
  const jabatan = document.getElementById('modal-jabatan').value.trim();
  const pesan = document.getElementById('modal-pesan-teks').value.trim();

  if (!nama)  { showToast('⚠️ Mohon isi nama Anda'); return; }
  if (!pesan) { showToast('⚠️ Mohon tulis pesan Anda'); return; }

  const now = new Date();
  const waktu = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    + ', ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

  appData.buku_tamu.unshift({ nama, jabatan: jabatan || 'Tamu Undangan', pesan, waktu });
  const container = document.getElementById('pesan-list');
  if (container) renderPesanList(container);

  try { localStorage.setItem('buku_tamu_segoro', JSON.stringify(appData.buku_tamu)); } catch(e) {}

  document.getElementById('modal-nama').value = '';
  document.getElementById('modal-jabatan').value = '';
  document.getElementById('modal-pesan-teks').value = '';
  closeModal();
  showToast('💌 Pesan Anda telah terkirim!');
}

document.getElementById('modal-pesan').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ---- DOWNLOAD QR ----
function downloadQR() {
  const qrContainer = document.getElementById('qr-code');
  const canvas = qrContainer.querySelector('canvas');
  if (canvas) {
    const link = document.createElement('a');
    link.download = `QR-Undangan-${appData.tamu.kode_tiket}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('💾 QR Code berhasil disimpan!');
  } else {
    showToast('⚠️ QR Code belum siap, coba lagi');
  }
}

// ---- MENU ----
function toggleMenu() {
  showToast('🎭 Segoro Topeng Kaliwungu 2026');
}

// ---- TOAST ----
function showToast(message, duration = 2800) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ---- HELPER ----
function setTextById(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ---- PARTICLES ----
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = (Math.random() * 3 + 2) + 'px';
    p.style.height = p.style.width;
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.opacity = Math.random() * 0.5;
    container.appendChild(p);
  }
}

// ---- LOAD BUKU TAMU TERSIMPAN ----
function loadSavedBukuTamu() {
  try {
    const saved = localStorage.getItem('buku_tamu_segoro');
    if (saved) {
      const savedData = JSON.parse(saved);
      const defaultNames = appData.buku_tamu.map(d => d.nama + d.waktu);
      const userPesan = savedData.filter(d => !defaultNames.includes(d.nama + d.waktu));
      appData.buku_tamu = [...userPesan, ...appData.buku_tamu];
    }
  } catch(e) {}
}

// ---- LOADING ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => loadingScreen.remove(), 800);
    }
  }, 2200);

  loadData().then(() => {
    loadSavedBukuTamu();
    renderBukuTamu();
  });
});

// ---- KEYBOARD NAVIGATION ----
document.addEventListener('keydown', (e) => {
  if (!undanganTerbuka) return;
  const pages = ['beranda', 'informasi', 'rundown', 'rsvp'];
  const current = pages.indexOf(currentPage);
  if (e.key === 'ArrowRight' && current < pages.length - 1) navigateTo(pages[current + 1]);
  if (e.key === 'ArrowLeft'  && current > 0)               navigateTo(pages[current - 1]);
});

// ---- SWIPE GESTURE ----
let touchStartX = 0;
let touchEndX   = 0;

document.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; });
document.addEventListener('touchend',   (e) => { touchEndX   = e.changedTouches[0].screenX; handleSwipe(); });

function handleSwipe() {
  if (!undanganTerbuka) return;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) < 60) return;
  const pages = ['beranda', 'informasi', 'rundown', 'rsvp'];
  const current = pages.indexOf(currentPage);
  if (diff > 0 && current < pages.length - 1) navigateTo(pages[current + 1]);
  else if (diff < 0 && current > 0)           navigateTo(pages[current - 1]);
}