export const SCHEMA_VERSION = 1;

export const CREATE_TABLES_SQL = `
CREATE TABLE IF NOT EXISTS tabel_pengguna (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL,
  golongan_darah TEXT,
  kondisi_medis TEXT,
  nomor_identitas TEXT,
  pin_hash TEXT NOT NULL,
  tema TEXT NOT NULL DEFAULT 'otomatis',
  sudah_onboarding INTEGER NOT NULL DEFAULT 0,
  langkah_setup INTEGER NOT NULL DEFAULT 0,
  dibuat_pada TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tabel_gunung (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL,
  lokasi TEXT,
  elevasi_puncak INTEGER,
  lat_basecamp REAL,
  lon_basecamp REAL
);

CREATE TABLE IF NOT EXISTS tabel_jalur (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  gunung_id INTEGER NOT NULL,
  nama_jalur TEXT NOT NULL,
  jarak_km REAL,
  estimasi_jam REAL,
  tingkat_kesulitan TEXT,
  FOREIGN KEY (gunung_id) REFERENCES tabel_gunung(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tabel_waypoint (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  jalur_id INTEGER NOT NULL,
  nama TEXT NOT NULL,
  tipe TEXT NOT NULL,
  lat REAL NOT NULL,
  lon REAL NOT NULL,
  elevasi INTEGER,
  urutan INTEGER NOT NULL,
  FOREIGN KEY (jalur_id) REFERENCES tabel_jalur(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tabel_pendakian (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  jalur_id INTEGER NOT NULL,
  waktu_mulai TEXT NOT NULL,
  waktu_selesai TEXT,
  jarak_tempuh REAL DEFAULT 0,
  total_naik REAL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'berjalan',
  FOREIGN KEY (jalur_id) REFERENCES tabel_jalur(id)
);

CREATE TABLE IF NOT EXISTS tabel_titik_lacak (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pendakian_id INTEGER NOT NULL,
  lat REAL NOT NULL,
  lon REAL NOT NULL,
  elevasi INTEGER,
  akurasi REAL,
  waktu TEXT NOT NULL,
  FOREIGN KEY (pendakian_id) REFERENCES tabel_pendakian(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_lacak_pendakian ON tabel_titik_lacak(pendakian_id, waktu);

CREATE TABLE IF NOT EXISTS tabel_kontak_darurat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL,
  nomor_hp TEXT,
  nomor_wa TEXT,
  hubungan TEXT,
  prioritas INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS tabel_cache_cuaca (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lat REAL NOT NULL,
  lon REAL NOT NULL,
  data_json TEXT NOT NULL,
  diperbarui_pada TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tabel_cache_elevasi (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lat REAL NOT NULL,
  lon REAL NOT NULL,
  elevasi INTEGER NOT NULL,
  diperbarui_pada TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tabel_peta_offline (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama_area TEXT NOT NULL,
  batas_utara REAL, batas_selatan REAL,
  batas_timur REAL, batas_barat REAL,
  zoom_min INTEGER, zoom_maks INTEGER,
  ukuran_mb REAL,
  path_folder TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tabel_checklist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pendakian_id INTEGER NOT NULL,
  item TEXT NOT NULL,
  sudah_dibawa INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (pendakian_id) REFERENCES tabel_pendakian(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tabel_panduan_p3k (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kategori TEXT NOT NULL,
  judul TEXT NOT NULL,
  gejala TEXT,
  langkah_json TEXT NOT NULL,
  larangan TEXT,
  kapan_evakuasi TEXT,
  sumber TEXT,
  ikon TEXT,
  urutan INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS tabel_checkin (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pendakian_id INTEGER NOT NULL,
  waktu_perkiraan_tiba TEXT NOT NULL,
  toleransi_menit INTEGER NOT NULL DEFAULT 30,
  status TEXT NOT NULL DEFAULT 'aktif',
  notif_id TEXT,
  dikonfirmasi_pada TEXT,
  FOREIGN KEY (pendakian_id) REFERENCES tabel_pendakian(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tabel_log_sos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pendakian_id INTEGER,
  lat REAL, lon REAL, elevasi INTEGER,
  akurasi REAL,
  waktu_posisi TEXT,
  jenis_kondisi TEXT,
  kanal TEXT,
  isi_pesan TEXT,
  dibuat_pada TEXT NOT NULL
);
`;

export const DROP_TABLES_SQL = [
  'tabel_log_sos', 'tabel_checkin', 'tabel_panduan_p3k', 'tabel_checklist',
  'tabel_peta_offline', 'tabel_cache_elevasi', 'tabel_cache_cuaca',
  'tabel_kontak_darurat', 'tabel_titik_lacak', 'tabel_pendakian',
  'tabel_waypoint', 'tabel_jalur', 'tabel_gunung', 'tabel_pengguna',
].map((t) => `DROP TABLE IF EXISTS ${t};`).join('\n');