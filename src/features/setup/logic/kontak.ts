export type HasilNomor = { valid: true; normal: string } | { valid: false; pesan: string };

export function validasiNomor(input: string): HasilNomor {
  const bersih = input.replace(/[\s-]/g, '');

  if (!bersih) {
    return { valid: false, pesan: 'Nomor tidak boleh kosong.' };
  }

  if (/[^\d+]/.test(bersih)) {
    return { valid: false, pesan: 'Nomor hanya boleh berisi angka.' };
  }

  let normal = bersih;

  if (normal.startsWith('+62')) {
    normal = '0' + normal.slice(3);
  } else if (normal.startsWith('62')) {
    normal = '0' + normal.slice(2);
  } else if (normal.startsWith('8')) {
    normal = '0' + normal;
  }

  if (!normal.startsWith('08')) {
    return { valid: false, pesan: 'Nomor harus diawali 08, +62, atau 62.' };
  }

  if (normal.length < 10) {
    return { valid: false, pesan: 'Nomor terlalu pendek. Minimal 10 digit.' };
  }

  if (normal.length > 14) {
    return { valid: false, pesan: 'Nomor terlalu panjang. Maksimal 14 digit.' };
  }

  return { valid: true, normal };
}
