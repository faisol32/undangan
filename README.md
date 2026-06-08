# 🎭 Undangan Online - Segoro Topeng Kaliwungu 2026

## Struktur File

```
undangan-segoro-topeng/
├── index.html      ← File utama (buka ini di browser)
├── style.css       ← Semua styling / tampilan
├── app.js          ← Logika aplikasi (JavaScript)
├── data.json       ← Data acara & tamu (pengganti database)
└── README.md       ← Panduan ini
```

---

## 🚀 Cara Menjalankan

### Opsi 1: Live Server (Disarankan)
1. Buka folder ini di **VS Code**
2. Install extension **"Live Server"** (klik Extensions → cari "Live Server" → Install)
3. Klik kanan `index.html` → **"Open with Live Server"**
4. Browser otomatis terbuka

### Opsi 2: Langsung Double Klik
> ⚠️ Beberapa fitur (fetch data.json) mungkin tidak berjalan karena CORS
- Double klik `index.html`
- Aplikasi tetap berjalan dengan data fallback bawaan

---

## ✏️ Cara Ubah Data Tamu

Buka `data.json`, ubah bagian `"tamu"`:

```json
"tamu": {
  "nama": "Bapak Ahmad Fauzi",       ← Ganti nama tamu
  "kategori": "VVIP",                ← VVIP / VIP / Umum
  "kode_tiket": "STK-2026-VVIP-001", ← Kode unik tiket
  "berlaku_untuk": 1                 ← Jumlah orang
}
```

---

## ✏️ Cara Ubah Info Acara

Buka `data.json`, ubah bagian `"event"`:

```json
"event": {
  "nama": "...",
  "lokasi": "...",
  "tanggal": "...",
  "waktu": "...",
  "tentang": "...",
  "maps_url": "https://maps.google.com/?q=..." ← Link Google Maps lokasi
}
```

---

## ✏️ Cara Ubah Rundown

Buka `data.json`, edit array `"rundown"`:

```json
"rundown": [
  { "jam": "08.00", "kegiatan": "Registrasi" },
  { "jam": "09.00", "kegiatan": "Pembukaan" },
  ...
]
```

---

## 🌐 Cara Deploy Online (Gratis)

### Via Netlify Drop
1. Buka https://app.netlify.com/drop
2. Drag & drop folder `undangan-segoro-topeng`
3. Dapatkan link undangan online instan!

### Via GitHub Pages
1. Upload folder ke repository GitHub
2. Settings → Pages → Deploy from branch → main
3. Akses di `https://username.github.io/nama-repo`

---

## 📱 Fitur Aplikasi

| Fitur | Keterangan |
|-------|-----------|
| Cover Undangan | Halaman muka dengan animasi elegan |
| Informasi Acara | Lokasi, tanggal, waktu, tentang acara |
| Rundown | Jadwal acara dengan timeline visual |
| Peta Lokasi | Tombol buka Google Maps |
| Konfirmasi Hadir | Form RSVP (data tersimpan di localStorage) |
| Buku Tamu | Pesan dari tamu, bisa tambah pesan baru |
| QR Code | Tiket digital otomatis dibuat & bisa disimpan |
| Swipe Navigation | Geser kiri/kanan untuk pindah halaman (mobile) |
| Loading Screen | Animasi loading saat buka undangan |
| Particles | Efek partikel dekoratif |

---

## 🎨 Kustomisasi Warna

Buka `style.css`, bagian `:root`:

```css
:root {
  --merah-tua: #6B0000;     ← Warna merah utama
  --emas: #C9A84C;           ← Warna emas utama
  --emas-muda: #E8C97A;      ← Emas muda
  ...
}
```

---

## 📦 Dependensi Eksternal (via CDN)

- **Google Fonts**: Cinzel, Playfair Display, Lato
- **QRCode.js**: Generate QR Code otomatis

> Pastikan ada koneksi internet saat pertama buka untuk memuat font dan library QR Code.

---

Dibuat dengan ❤️ untuk Segoro Topeng Kaliwungu 2026
