import { getDb } from '@/db';

export const LANGKAH_SETUP = {
  PROFIL: 1,
  PIN: 2,
  KONTAK: 3,
  PETA: 4,
  SELESAI: 5,
} as const;

export type LangkahSetup = (typeof LANGKAH_SETUP)[keyof typeof LANGKAH_SETUP];

export type ProfilPendaki = {
  id: number;
  nama: string;
  golongan_darah: string | null;
  kondisi_medis: string | null;
  nomor_identitas: string | null;
  pin_hash: string | null;
  sudah_onboarding: number;
  langkah_setup: number;
};

export async function ambilProfil(): Promise<ProfilPendaki | null> {
  const db = await getDb();
  return await db.getFirstAsync<ProfilPendaki>(
    'SELECT * FROM tabel_pengguna ORDER BY id LIMIT 1'
  );
}

export async function simulasiProfil(): Promise<ProfilPendaki | null> {
  if (__DEV__) {
    return {
      id: 1,
      nama: 'Pendaki Uji',
      golongan_darah: 'O',
      kondisi_medis: null,
      nomor_identitas: null,
      pin_hash: null,
      sudah_onboarding: 0,
      langkah_setup: 0,
    };
  }
  return null;
}

export async function mulaiSetup(profil: {
  nama: string;
  golongan_darah?: string;
  kondisi_medis?: string;
  nomor_identitas?: string;
}): Promise<number> {
  const db = await getDb();

  const ada = await ambilProfil();
  if (ada) {
    await db.runAsync(
      `UPDATE tabel_pengguna
         SET nama = ?, golongan_darah = ?, kondisi_medis = ?, nomor_identitas = ?
       WHERE id = ?`,
      [
        profil.nama,
        profil.golongan_darah ?? null,
        profil.kondisi_medis ?? null,
        profil.nomor_identitas ?? null,
        ada.id,
      ]
    );
    return ada.id;
  }

  const hasil = await db.runAsync(
    `INSERT INTO tabel_pengguna
       (nama, golongan_darah, kondisi_medis, nomor_identitas, pin_hash,
        tema, sudah_onboarding, langkah_setup, dibuat_pada)
     VALUES (?, ?, ?, ?, ?, 'otomatis', 0, ?, ?)`,
    [
      profil.nama,
      profil.golongan_darah ?? null,
      profil.kondisi_medis ?? null,
      profil.nomor_identitas ?? null,
      '',
      0,
      new Date().toISOString(),
    ]
  );
  return hasil.lastInsertRowId;
}

export async function simpanPin(pinHashDenganSalt: string): Promise<void> {
  const db = await getDb();
  const profil = await ambilProfil();
  if (!profil) throw new Error('Profil belum dibuat.');

  await db.runAsync(
    'UPDATE tabel_pengguna SET pin_hash = ?, langkah_setup = ? WHERE id = ?',
    [pinHashDenganSalt, LANGKAH_SETUP.PIN, profil.id]
  );
}

export async function selesaikanSetup(): Promise<void> {
  const db = await getDb();
  const profil = await ambilProfil();
  if (!profil) throw new Error('Profil belum dibuat.');

  await db.runAsync(
    'UPDATE tabel_pengguna SET sudah_onboarding = 1, langkah_setup = ? WHERE id = ?',
    [LANGKAH_SETUP.SELESAI, profil.id]
  );
}

export async function lanjutkanDariLangkah(): Promise<LangkahSetup> {
  const profil = await ambilProfil();
  if (!profil) return LANGKAH_SETUP.PROFIL;

  const langkah = profil.langkah_setup as LangkahSetup;

  if (profil.sudah_onboarding === 1) return LANGKAH_SETUP.SELESAI;
  if (langkah >= LANGKAH_SETUP.PIN) return LANGKAH_SETUP.KONTAK;
  if (profil.nama) return LANGKAH_SETUP.PIN;
  return LANGKAH_SETUP.PROFIL;
}

export async function resetSemuaData(): Promise<void> {
  const { DROP_TABLES_SQL, CREATE_TABLES_SQL } = await import('@/db/schema');
  const db = await getDb();
  await db.execAsync(DROP_TABLES_SQL);
  await db.execAsync(CREATE_TABLES_SQL);
}

export async function simpanKontakDarurat(kontak: {
  nama: string;
  nomor_hp: string;
  nomor_wa?: string;
  hubungan?: string;
}): Promise<void> {
  const db = await getDb();

  const jumlah = await db.getFirstAsync<{ n: number }>(
    'SELECT COUNT(*) as n FROM tabel_kontak_darurat'
  );
  if ((jumlah?.n ?? 0) >= 5) {
    throw new Error('Maksimal 5 kontak darurat.');
  }

  await db.runAsync(
    'INSERT INTO tabel_kontak_darurat (nama, nomor_hp, nomor_wa, hubungan, prioritas) VALUES (?, ?, ?, ?, ?)',
    [
      kontak.nama,
      kontak.nomor_hp,
      kontak.nomor_wa ?? null,
      kontak.hubungan ?? null,
      (jumlah?.n ?? 0) + 1,
    ]
  );

  const profil = await ambilProfil();
  if (profil) {
    await db.runAsync(
      'UPDATE tabel_pengguna SET langkah_setup = ? WHERE id = ?',
      [LANGKAH_SETUP.KONTAK, profil.id]
    );
  }
}

export async function ambilKontakDarurat() {
  const db = await getDb();
  return await db.getAllAsync<{
    id: number;
    nama: string;
    nomor_hp: string;
    nomor_wa: string | null;
    hubungan: string | null;
    prioritas: number;
  }>('SELECT * FROM tabel_kontak_darurat ORDER BY prioritas');
}
