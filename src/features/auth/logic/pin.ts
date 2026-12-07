import * as Crypto from 'expo-crypto';

export const PIN_PANJANG_MIN = 4;
export const PIN_PANJANG_MAKS = 6;
export const BATAS_SALAH = 3;
export const JEDA_MS = 30_000;

export type HasilValidasiPin =
  | { valid: true }
  | { valid: false; pesan: string };

export function validasiFormatPin(pin: string): HasilValidasiPin {
  if (!/^\d+$/.test(pin)) {
    return { valid: false, pesan: 'PIN hanya boleh berisi angka.' };
  }
  if (pin.length < PIN_PANJANG_MIN) {
    return { valid: false, pesan: `PIN minimal ${PIN_PANJANG_MIN} digit.` };
  }
  if (pin.length > PIN_PANJANG_MAKS) {
    return { valid: false, pesan: `PIN maksimal ${PIN_PANJANG_MAKS} digit.` };
  }
  return { valid: true };
}

export function buatSalt(): string {
  const bytes = Crypto.getRandomBytes(16);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function hashPin(pin: string, salt: string): Promise<string> {
  return await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `${salt}:${pin}`
  );
}

export async function verifikasiPin(
  pin: string,
  salt: string,
  hashTersimpan: string
): Promise<boolean> {
  const hash = await hashPin(pin, salt);
  return hash === hashTersimpan;
}
