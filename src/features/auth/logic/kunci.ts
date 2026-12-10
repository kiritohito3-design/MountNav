import { ambilProfil } from '@/features/setup/logic/setup';

export const MAKS_SALAH = 3;
export const JEDA_SALAH_MS = 30_000;

let jumlahSalah = 0;
let kunciSampai = 0;

export function sedangTerkunci(): { terkunci: boolean; sisaDetik: number } {
  const sisa = kunciSampai - Date.now();
  return { terkunci: sisa > 0, sisaDetik: Math.ceil(sisa / 1000) };
}

export function catatSalah(): { terkunci: boolean; sisaDetik: number } {
  jumlahSalah += 1;
  if (jumlahSalah >= MAKS_SALAH) {
    kunciSampai = Date.now() + JEDA_SALAH_MS;
    jumlahSalah = 0;
  }
  return sedangTerkunci();
}

export function resetSalah(): void {
  jumlahSalah = 0;
  kunciSampai = 0;
}

export async function ambilPinTersimpan(): Promise<{ salt: string; hash: string } | null> {
  const profil = await ambilProfil();
  if (!profil?.pin_hash) return null;

  const [salt, hash] = profil.pin_hash.split(':');
  if (!salt || !hash) return null;
  return { salt, hash };
}

export async function perluKunci(): Promise<boolean> {
  const profil = await ambilProfil();
  return Boolean(profil?.pin_hash);
}

