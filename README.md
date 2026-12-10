# MountNav — Aplikasi Navigasi & Keselamatan Pendakian Gunung (Offline-First)

Dokumentasi perancangan UI/UX aplikasi mobile **MountNav**, disusun berdasarkan
**PRD v1.1 — Fitur Keselamatan Darurat**.

> Pendaki tidak punya sinyal di jalur. MountNav dirancang agar **peta, jejak, SOS,
> panduan P3K, dan check-in tetap berfungsi tanpa internet sama sekali**.

**Proyek:** Mata Kuliah Pemrograman Visual — Program Studi Teknik Informatika, STIKOM Poltek Cirebon
**Dosen Pengampu:** Rifky Hilmanudin, S.Kom., M.Kom.
**Platform:** Android Mobile (React Native + Expo) · Offline-first · SQLite lokal

---

## 📑 Daftar Isi

| Dokumen | Isi | Untuk siapa |
|---|---|---|
| **[DESIGN.md](./DESIGN.md)** | Design system lengkap: 30+ color token, type scale, spacing, 18 komponen, aturan copy, larangan | Developer, desainer, AI generator |
| **[STITCH_BRIEF.md](./STITCH_BRIEF.md)** | Prompt siap pakai untuk Google Stitch: 13 frame, snippet per layar, copy verbatim | Yang membuat mockup |
| **README.md** (ini) | Ringkasan proyek, daftar fitur, struktur data, cara pakai | Semua orang |

---

## 📊 Progres Pengembangan

> Diperbarui: **8 Desember 2026** · Tahap: **fondasi & alur masuk selesai**

### Ringkasan

| Fase | Lingkup | Status |
|---|---|---|
| **1. Fondasi data** | Skema SQLite 14 tabel, koneksi singleton, migrasi `user_version`, indeks jejak, foreign key | ✅ Selesai |
| **2. Logika inti** | Hash PIN (SHA-256 + salt), validasi format PIN, alur wizard yang bisa dilanjutkan, validasi nomor kontak | ✅ Selesai |
| **3. Design system** | Token warna/radius/spasi/tipografi dari `DESIGN.md`, komponen dasar (teks, tombol, input) | ✅ Selesai |
| **4. Alur masuk** | Setup 3 langkah (profil → PIN → kontak darurat), layar kunci PIN, navigasi 5 tab | ✅ Selesai |
| **5. Dashboard** | Kartu status GPS, cuaca cache, grafik elevasi, tombol cepat | ⬜ Belum dimulai |
| **6. Pendakian & peta** | GPS tracking, jejak balik, unduhan tile offline | ⬜ Belum dimulai |
| **7. Keselamatan** | SOS, layar darurat, SMS siap kirim, panduan P3K, check-in | ⬜ Belum dimulai |
| **8. Logbook & ekspor** | Riwayat, statistik, backup JSON, ekspor GPX/PDF | ⬜ Belum dimulai |

**Total kebutuhan fungsional (PRD v1.1): 46 butir** — **11 butir selesai** (Modal 1 sebagian + infrastruktur).

---

### ✅ Yang sudah jadi (teruji di perangkat)

| # | Fitur | Bukti |
|---|---|---|
| 1 | Database 14 tabel terbentuk otomatis saat app pertama dijalankan | Log: `TABEL: 14/14 · INDEKS: 1 · FOREIGN_KEYS: ON` |
| 2 | Wizard setup menyimpan per langkah — bisa dilanjutkan bila app ditutup | Log: `LANGKAH AWAL 1 → PROFIL 2 → PIN 3 → SELESAI 5` |
| 3 | Profil pendaki (nama, golongan darah, kondisi medis) tersimpan ke SQLite | F-1.1 |
| 4 | PIN 4–6 digit di-hash dengan salt, tidak pernah disimpan mentah | F-1.2 |
| 5 | Kontak darurat maks. 5, nomor dinormalisasi ke format `08`, cek duplikat | F-1.6 |
| 6 | Layar kunci PIN saat app dibuka, jeda 30 detik setelah 3× salah | F-1.3 |
| 7 | Navigasi 5 tab: Dashboard, Peta, Pendakian, Logbook, Pengaturan | Bab 7 PRD |
| 8 | Alur lengkap: setup → keluar → buka → PIN → Dashboard | Uji manual di Redmi 9A |

### ⬜ Yang belum dikerjakan

| Modul PRD | Kode | Status |
|---|---|---|
| Data medis di layar darurat | F-1.5 | ⬜ |
| Nomor darurat bawaan 112 / Basarnas 115 | F-1.7 | ⬜ |
| Dashboard: GPS, cuaca, grafik, tombol cepat | F-2.1 – F-2.5 | ⬜ |
| Perencanaan jalur & unduh peta offline | F-3.1 – F-3.5 | ⬜ |
| Pendakian aktif, rekam jejak, check-in, jejak balik, hemat daya | F-4.1 – F-4.11 | ⬜ |
| Logbook & statistik | F-5.1 – F-5.5 | ⬜ |
| Pesan darurat, SMS siap kirim, ekspor, backup | F-6.1 – F-6.8 | ⬜ |
| Panduan P3K offline | F-7.1 – F-7.7 | ⬜ |

---

### 🧱 Struktur kode saat ini

```
src/
├── app/                        Routing (Expo Router)
│   ├── _layout.tsx             Root Stack
│   ├── index.tsx               Penentu: setup / kunci / tabs
│   ├── kunci.tsx               Layar kunci PIN
│   ├── setup/                  Wizard: profil → pin → kontak
│   └── (tabs)/                 5 tab navigasi + placeholder
│
├── components/ui/              Komponen tampilan
│   ├── teks.tsx                Teks 9 varian
│   ├── tombol.tsx              Tombol 3 varian
│   ├── input.tsx               Input + label + galat
│   ├── keypad.tsx*             Keypad numerik 3×4
│   └── layar-kosong.tsx        Placeholder tab
│
├── db/
│   ├── schema.ts               14 tabel + indeks (DDL)
│   ├── index.ts                Koneksi singleton + migrasi
│   └── uji-db.ts               Skrip verifikasi skema
│
├── features/
│   ├── auth/
│   │   ├── logic/pin.ts        Validasi & hash PIN
│   │   ├── logic/kunci.ts      Jeda percobaan salah
│   │   └── ui/keypad.tsx       Keypad + layar-kunci.tsx
│   └── setup/
│       ├── logic/setup.ts      Wizard, profil, kontak, reset
│       ├── logic/kontak.ts     Validasi nomor telepon
│       └── ui/
│
└── theme/tokens.ts             Sumber tunggal warna, radius, spasi, tipografi
```

\* `keypad.tsx` berada di `src/features/auth/ui/`

---

### ⚠️ Catatan teknis penting

| Hal | Keterangan |
|---|---|
| **Pengujian** | Dilakukan di HP fisik **Redmi 9A (Android 10 / API 29)** via Expo Go + `adb reverse` |
| **Android SDK** | Belum terpasang di laptop; hanya **Platform-Tools** (`adb`) untuk `adb reverse`. Build APK nanti butuh JDK + SDK, atau EAS Build |
| **Peta** | `react-native-maps` **tidak tersedia di Expo Go**. Rencana: `react-native-webview` + Leaflet agar bisa diuji tanpa native build — **penyimpangan dari PRD**, akan dicatat di `docs/CATATAN-TEKNIS.md` |
| **Koneksi Metro** | Dua adapter jaringan aktif membuat QR salah alamat. Solusi: `adb reverse tcp:8081 tcp:8081` + buka `exp://127.0.0.1:8081` manual di Expo Go |
| **Hapus data uji** | Fungsi `resetSemuaData()` di `setup.ts` untuk mengulang alur setup |

---

### 🗺️ Rencana kerja berikutnya

| Prioritas | Pekerjaan |
|---|---|
| 1 | Hook `useLokasi` — izin GPS, posisi, akurasi, elevasi |
| 2 | Dashboard dengan status GPS & elevasi nyata |
| 3 | Mulai/Jeda/Selesai pendakian + rekam jejak ke `tabel_titik_lacak` |
| 4 | Kartu cuaca Open-Meteo dengan cache |
| 5 | Grafik profil elevasi dari waypoint |

---

---

## 🎯 Ringkasan Produk

| Atribut | Keterangan |
|---|---|
| **Nama aplikasi** | MountNav |
| **Tagline** | Navigasi & Keselamatan Pendakian Gunung — Offline-First |
| **Platform target** | Android (React Native + Expo), portrait, 390 × 844 dp |
| **Arsitektur** | Offline-first, **tanpa backend server terpusat** |
| **Penyimpanan** | SQLite lokal persisten (`expo-sqlite`) |
| **Bentuk keluaran** | Berkas APK Android untuk demonstrasi |
| **Kompatibilitas** | Android 8.0 (API 26) ke atas |
| **Bahasa UI** | Indonesia |

### Target Pengguna

1. Pendaki gunung rekreasional (pemula–menengah) melalui jalur resmi
2. Anggota mapala / komunitas pecinta alam yang mencatat dan membagikan data perjalanan
3. Ketua rombongan atau pemandu yang bertanggung jawab atas keselamatan kelompok

---

## 🔥 Tiga Kapabilitas Inti

### 1. Navigasi peta offline
Peta tile yang sudah diunduh, posisi GPS real-time, jalur, dan waypoint
(basecamp, pos, sumber air, puncak) tampil tanpa internet.

### 2. Pelacakan & keselamatan
Perekaman jejak otomatis, **jejak balik (backtrack)**, tombol SOS,
kontak darurat, pengingat check-in, SMS siap kirim berkoordinat,
serta **panduan P3K offline**.

### 3. Informasi lingkungan dengan cache
Prakiraan cuaca (Open-Meteo) dan elevasi (OpenTopoData) disimpan lokal
untuk dipakai saat offline, plus logbook dan rekap pendakian.

---

## ✨ Daftar Fitur — 7 Modul, 46 Kebutuhan Fungsional

### Modul 1 — Identitas & Keamanan Akun Lokal

| Kode | Fitur |
|---|---|
| F-1.1 | Profil pendaki: nama, golongan darah, alergi/kondisi medis, nomor identitas opsional |
| F-1.2 | PIN 4–6 digit, disimpan sebagai hash |
| F-1.3 | Layar kunci PIN saat app dibuka; jeda waktu setelah 3× salah |
| F-1.4 | Ubah PIN + kelola kontak darurat (min. 1) |
| F-1.5 | Data medis tampil di layar darurat tanpa membuka seluruh app |
| F-1.6 | Kontak darurat (maks. 5): nama, nomor HP, nomor WA, hubungan, prioritas; aksi langsung telepon/SMS/WhatsApp |
| F-1.7 | Kontak & data medis bisa dibuka dari layar darurat; nomor bawaan **112** dan **Basarnas 115** |

### Modul 2 — Pusat Kendali (Dashboard)

| Kode | Fitur |
|---|---|
| F-2.1 | Ringkasan: status GPS, posisi, elevasi, status paket peta |
| F-2.2 | Kartu cuaca dari cache + waktu pembaruan terakhir |
| F-2.3 | Grafik profil elevasi jalur & tren statistik bulanan |
| F-2.4 | Tombol cepat: Mulai Pendakian, Buka Peta, **Panduan P3K**, SOS |
| F-2.5 | Peringatan bila cache cuaca >6 jam atau peta belum diunduh |

### Modul 3 — Perencanaan Jalur & Peta Offline

| Kode | Fitur |
|---|---|
| F-3.1 | CRUD gunung, jalur, waypoint + data contoh bawaan |
| F-3.2 | Unduh/kelola/hapus paket tile offline dengan progres & ukuran |
| F-3.3 | Elevasi waypoint dari OpenTopoData → cache |
| F-3.4 | Estimasi waktu per segmen (jarak + kenaikan elevasi) |
| F-3.5 | Checklist perlengkapan per pendakian |

### Modul 4 — Mode Pendakian Aktif

| Kode | Fitur |
|---|---|
| F-4.1 | Mulai/Jeda/Selesai + perekaman GPS berkala (interval dapat diatur) |
| F-4.2 | Peta offline: posisi, jejak ditempuh, arah waypoint berikutnya |
| F-4.3 | Statistik otomatis: jarak, durasi, kecepatan, total naik/turun |
| F-4.4 | Penanda cepat: pos, sumber air, bahaya |
| F-4.5 | **SOS tekan-tahan 3 dtk** + hitung mundur + batal → layar darurat |
| F-4.6 | **Pengingat check-in** lokal + tombol "Saya aman", toleransi 30 menit |
| F-4.7 | Mode hemat daya: layar redup, interval lebih lebar, tema gelap |
| F-4.8 | **Jejak balik (backtrack)** — garis panduan kembali ke basecamp |
| F-4.9 | Panah arah, jarak ke titik berikutnya, sisa jarak; radius 15 m |
| F-4.10 | Peringatan visual + getar bila menyimpang >30 m |
| F-4.11 | Backtrack bisa diaktifkan kapan saja; fallback ke koordinat basecamp |

### Modul 5 — Rekapitulasi & Logbook

| Kode | Fitur |
|---|---|
| F-5.1 | Daftar riwayat: jarak, durasi, kenaikan, tanggal |
| F-5.2 | Detail: peta jejak, grafik elevasi, pos dilalui, catatan pribadi |
| F-5.3 | Statistik kumulatif: total jarak, total gunung, pendakian terlama |
| F-5.4 | Pencarian & filter (gunung / rentang tanggal) |
| F-5.5 | Hapus & edit dengan konfirmasi |

### Modul 6 — Ekspor Laporan & Pesan Darurat

| Kode | Fitur |
|---|---|
| F-6.1 | Template pesan darurat: nama, kondisi medis, koordinat desimal, akurasi, elevasi, waktu, tautan peta |
| F-6.2 | Ekspor ringkasan → teks terstruktur atau PDF |
| F-6.3 | Ekspor jejak → GPX |
| F-6.4 | Backup/restore JSON |
| F-6.5 | **SMS siap kirim** (`expo-sms`) — draf terisi, pengguna menekan kirim |
| F-6.6 | Format SMS singkat **<160 karakter** dengan jenis kondisi (tersesat/cedera/evakuasi) |
| F-6.7 | Layar darurat: koordinat besar + tombol salin |
| F-6.8 | Log pesan di `tabel_log_sos` + kirim ulang satu ketukan |

### Modul 7 — Panduan P3K Offline

| Kode | Fitur |
|---|---|
| F-7.1 | Akses 100% offline, ≤2 ketukan dari Dashboard / SOS / pendakian aktif |
| F-7.2 | **8 kategori**: hipotermia, patah tulang & dislokasi, dehidrasi, luka & perdarahan, keseleo, kelelahan panas, AMS, pingsan & henti napas |
| F-7.3 | Struktur: gejala → langkah bernomor → larangan → kapan evakuasi |
| F-7.4 | Pencarian lokal (kondisi/gejala) + ikon besar ≥48×48 dp |
| F-7.5 | **Mode langkah demi langkah**: 1 instruksi per layar, teks besar, dark mode |
| F-7.6 | Tombol cepat ke SOS + data medis dari dalam panduan |
| F-7.7 | Sumber referensi + disclaimer "bukan pengganti tenaga medis" |

---

## 🧭 Struktur Navigasi

### 5 Tab Bawah (tetap, tidak boleh lebih)

| Tab | Isi |
|---|---|
| **Dashboard** | Status GPS, cuaca, grafik, check-in, tombol cepat |
| **Peta** | Jalur & Peta Offline — unduhan tile, waypoint, checklist |
| **Pendakian** | Mode pendakian aktif + strip jejak balik |
| **Logbook** | Riwayat & statistik pendakian |
| **Pengaturan** | Profil, kontak darurat, PIN, tema, backup/restore, ekspor |

### Di luar tab (jalur cepat darurat)

| Layar | Aturan akses |
|---|---|
| **Layar Darurat** | ≤2 ketukan, terbuka **<2 detik** |
| **Panduan P3K** | ≤2 ketukan dari Dashboard, SOS, dan pendakian aktif |
| **Jejak Balik & Check-in** | Di dalam mode pendakian aktif |

### Alur pertama membuka aplikasi

```
Splash → cek tabel_pengguna
   ├─ kosong  → Onboarding → Setup (Profil → PIN → Kontak → Unduh peta) → Dashboard
   └─ ada     → Layar PIN → Dashboard
```

---

## 🗄️ Skema Basis Data (14 Tabel)

| # | Tabel | Fungsi |
|---|---|---|
| 1 | `tabel_pengguna` | Profil pendaki + PIN hash + tema |
| 2 | `tabel_gunung` | Daftar gunung & basecamp |
| 3 | `tabel_jalur` | Jalur pendakian per gunung |
| 4 | `tabel_waypoint` | Titik penting (pos/air/puncak/camp) |
| 5 | `tabel_pendakian` | Sesi pendakian (logbook) |
| 6 | `tabel_titik_lacak` | Jejak GPS per sesi · sumber data backtrack |
| 7 | `tabel_kontak_darurat` | Kontak + nomor HP/WA + prioritas |
| 8 | `tabel_cache_cuaca` | Cache Open-Meteo |
| 9 | `tabel_cache_elevasi` | Cache OpenTopoData |
| 10 | `tabel_peta_offline` | Metadata paket tile |
| 11 | `tabel_checklist` | Perlengkapan pendakian |
| 12 | `tabel_panduan_p3k` | Konten P3K offline (seed) |
| 13 | `tabel_checkin` | Jadwal & status pengingat check-in |
| 14 | `tabel_log_sos` | Riwayat pesan darurat |

**Relasi utama:**
```
tabel_gunung 1─N tabel_jalur 1─N tabel_waypoint
tabel_jalur  1─N tabel_pendakian 1─N tabel_titik_lacak
tabel_pendakian 1─N tabel_checkin
tabel_pendakian 1─N tabel_log_sos
tabel_panduan_p3k  (berdiri sendiri, diisi seed)
```

---

## 🛠️ Ringkasan Teknologi

| Komponen | Pustaka / Layanan | Peran |
|---|---|---|
| Framework | React Native + Expo | Kerangka aplikasi |
| Database | `expo-sqlite` | Penyimpanan persisten offline-first |
| GPS | `expo-location` | Posisi, pelacakan, izin lokasi |
| Peta | `react-native-maps` (UrlTile) | Render peta & overlay tile offline |
| Berkas | `expo-file-system` | Simpan tile & berkas ekspor |
| Cuaca | Open-Meteo API | Prakiraan (online + cache) |
| Elevasi | OpenTopoData API | Elevasi waypoint (online + cache) |
| SMS | `expo-sms` | Buka draf SMS terisi di app bawaan |
| Notifikasi | `expo-notifications` | Pengingat check-in lokal |
| Arah & getar | `expo-location` (heading), `expo-haptics` | Panah backtrack & peringatan menyimpang |

⚠️ `react-native-maps` dan pelacakan lokasi memerlukan **native module** —
pengujian harus di **development build / APK**, bukan Expo Go.

---

## 🎨 Design System — Ringkasan

Lihat **[DESIGN.md](./DESIGN.md)** untuk spesifikasi lengkap.

### Palet warna

| Token | Hex | Kegunaan |
|---|---|---|
| `primary` | `#1F4D3A` | Hijau hutan — tombol utama, garis jalur, elemen aktif |
| `secondary` | `#2A2F35` | Abu arang — header di atas peta, tombol sekunder |
| `accent` | `#E8622C` | **Orange — HANYA untuk SOS & aksi destruktif** |
| `dangerDeep` | `#8C2F2F` | Latar **layar darurat** (bukan orange) |
| `surface` | `#F5F3EE` | Latar app (kuat terang) |
| `surfaceDark` | `#161A1D` | Latar tema malam |
| `success` | `#3F9B6B` | GPS terkunci, online, selesai |
| `warning` | `#D9A441` | Cache kedaluwarsa, peta belum diunduh |
| `error` | `#C33F3F` | Validasi gagal, menyimpang dari jejak |

### Prinsip desain

- **Rugged instrument panel**, bukan aplikasi gaya hidup — tenang, kontras tinggi,
  terbaca di bawah terik matahari.
- **Angka adalah hero**: elevasi, jarak, durasi, koordinat memakai tipe terbesar.
- **Warna = status, bukan dekorasi.** Orange hanya untuk SOS.
- **Thumb-friendly**: aksi utama ≥48×48 dp di separuh bawah layar.
- **Mode gelap** untuk penggunaan dini hari dan hemat baterai.
- **Koordinat tidak pernah tampil tanpa akurasi + waktu** — posisi basi bisa
  mengarahkan tim SAR ke lokasi yang salah.

---

## 📱 Daftar Layar

| # | Layar | Catatan |
|---|---|---|
| 0 | Setup awal (4 langkah) | Profil → PIN → Kontak darurat → Unduh peta (opsional) |
| — | Kunci PIN | Muncul saat app dibuka |
| 1 | Dashboard / Pusat Kendali | Status, cuaca, grafik, tombol cepat |
| 2 | Jalur & Peta Offline | Unduh tile, waypoint, checklist |
| 3 | Pendakian Aktif | Peta penuh layar, statistik, backtrack, SOS |
| 4 | Logbook | Riwayat, statistik, filter |
| 5 | Pengaturan | Profil, kontak, PIN, tema, backup |
| 6 | Pratinjau Pesan Darurat | SMS/WA berkoordinat + pilihan kondisi |
| 7 | **Panduan P3K Offline** | 8 kategori, pencarian, mode langkah |
| 8 | **Layar Darurat** | Full-screen koordinat besar, data medis, kirim SMS |
| 9 | **Jejak Balik & Check-in** | Panah arah, jarak, peringatan menyimpang |

---

## 📐 Ruang Lingkup

### ✅ In-Scope (wajib selesai)

- Aplikasi Android mandiri (React Native / Expo)
- SQLite lokal offline-first
- Peta offline dengan unduhan tile terbatas + posisi GPS
- Perekaman jejak, logbook, statistik
- SOS dengan pesan darurat berkoordinat via SMS/WhatsApp
- Cache cuaca & elevasi
- Proteksi PIN, profil, kontak darurat lokal
- Backup/restore JSON + ekspor GPX/PDF/teks
- **Panduan P3K offline, jejak balik, SMS siap kirim, pengingat check-in**

### ❌ Out-of-Scope

iOS / desktop · sinkronisasi cloud · turn-by-turn otomatis ·
live tracking via server · integrasi Basarnas/SAR otomatis · login daring/komunitas ·
integrasi hardware (GPS handheld, smartwatch, radio) · payment gateway ·
pengiriman SMS otomatis tanpa tindakan pengguna · diagnosis medis / konsultasi dokter daring

---

## 🧪 Pengujian

**28 skenario** ada di Bab 8.2 PRD. Kelompok utamanya:

| Kelompok | Contoh kasus |
|---|---|
| Validasi input (1–5, 28) | Input kosong, PIN tidak valid, koordinat di luar rentang, kontak duplikat |
| Offline (6–8, 16–17) | Mode pesawat, cache kosong, cache kedaluwarsa, P3K tanpa internet |
| GPS (9–10, 19) | Izin ditolak, GPS belum lock, SOS tanpa posisi |
| Aktivitas (12, 22–27) | App ditutup saat tracking, check-in terlewat, backtrack menyimpang |
| Darurat (14–15, 18, 20–21) | SOS tanpa kontak, SOS tak sengaja, SMS tanpa sinyal, panjang SMS |
| Data (11, 13) | Penyimpanan penuh, restore JSON tidak valid |

### Kriteria keberhasilan

1. APK Android terbangun dan bisa didemokan langsung
2. Seluruh fitur In-Scope berjalan di perangkat fisik, **termasuk dalam mode pesawat**
3. Data bertahan setelah app ditutup dan dibuka kembali
4. Tidak ada crash kritis tersisa
5. Demo alur lengkap: PIN → unduh peta → mulai pendakian → atur check-in → tandai pos →
   buka P3K → aktifkan jejak balik → simulasi SOS & SMS → selesai → logbook → backup JSON

---

## 🚀 Cara Pakai Dokumen Ini

### Untuk membuat mockup di Google Stitch

1. Buka Google Stitch → **"Start with your design"**
2. Tempel seluruh isi **[DESIGN.md](./DESIGN.md)** ke field *"Paste existing DESIGN.md"*
3. Upload PRD (`.docx`) ke drop zone *"Upload code, images, fonts and logos"*
4. Tempel prompt dari **[STITCH_BRIEF.md](./STITCH_BRIEF.md)** ke *"Additional instructions"*
5. Generate bertahap — **layar keselamatan dulu** (Layar Darurat, P3K), baru layar biasa

### Untuk implementasi kode

1. Ikuti token warna, tipografi, dan radius dari `DESIGN.md` — jangan improvisasi hex
2. Buat tab navigasi tepat 5 item
3. Layar darurat & P3K bukan tab — akses lewat tombol cepat, maksimal 2 ketukan
4. Uji di **development build**, bukan Expo Go (butuh native module)

---

## 👥 Tim

| Nama | NIM |
|---|---|
| Ma`ruf Fairuz | 14524311 |
| Rachmanda Azzahra Putri | 24525402 |
| Muhammad Akmal Falah | 14524017 |
| Ahmad Khaerulli | 14524019 |
| Muhammad Hasbi Hawali | 14524003 |
| Dwi Ramdani | 14524204 |
| Teguh Hadi Rachmat | 14524212 |

**Kelas:** TI Semester 5 · **Mata Kuliah:** Pemrograman Visual

---

## 📄 Referensi

- [Open-Meteo API](https://open-meteo.com/) — prakiraan cuaca
- [OpenTopoData](https://www.opentopodata.org/) — data elevasi
- [OpenStreetMap Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/) — batasan unduhan tile
- [Expo Documentation](https://docs.expo.dev/)

> **Catatan kepatuhan:** unduhan tile OSM dibatasi pada area dan rentang zoom kecil
> untuk jalur yang direncanakan, disertai atribusi, dan sumber tile dibuat dapat dikonfigurasi.

---

**Versi dokumen:** 1.1 · **Terakhir diperbarui:** Desember 2026
