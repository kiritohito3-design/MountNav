import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
    catatSalah,
    resetSalah,
    sedangTerkunci,
} from '@/features/auth/logic/kunci';
import { hashPin } from '@/features/auth/logic/pin';
import { Keypad } from '@/features/auth/ui/keypad';
import { Radius, Spasi, Teks, Warna } from '@/theme/tokens';

type Props = {
  salt: string;
  hash: string;
  onBerhasil: () => void;
  onBatal?: () => void;
};

export function LayarKunci({ salt, hash, onBerhasil }: Props) {
  const [pin, setPin] = useState('');
  const [galat, setGalat] = useState('');
  const [sisaDetik, setSisaDetik] = useState(0);

  useEffect(() => {
    if (sisaDetik <= 0) return;
    const t = setInterval(() => {
      const s = sedangTerkunci();
      setSisaDetik(s.terkunci ? s.sisaDetik : 0);
    }, 1000);
    return () => clearInterval(t);
  }, [sisaDetik]);

  async function masukkan(angka: string) {
    if (sisaDetik > 0) return;
    if (pin.length >= 6) return;

    const baru = pin + angka;
    setPin(baru);
    setGalat('');

    if (baru.length < 6) return;

    const cocok = (await hashPin(baru, salt)) === hash;

    if (cocok) {
      resetSalah();
      onBerhasil();
      return;
    }

    const status = catatSalah();
    setPin('');

    if (status.terkunci) {
      setSisaDetik(status.sisaDetik);
      setGalat(`Terlalu banyak percobaan. Tunggu ${status.sisaDetik} detik.`);
    } else {
      setGalat('PIN salah. Coba lagi.');
    }
  }

  const terkunci = sisaDetik > 0;

  return (
    <View style={styles.layar}>
      <View style={styles.atas}>
        <View style={styles.logo}>
          <Text style={[Teks.h1, { color: Warna.primary }]}>MN</Text>
        </View>
        <Text style={[Teks.h1, { color: Warna.text }]}>Masukkan PIN</Text>
        <Text style={[Teks.body, { color: Warna.textVariant, textAlign: 'center' }]}>
          Data medis dan kontak darurat Anda terlindungi.
        </Text>
      </View>

      <View style={styles.tengah}>
        <View style={styles.titikBaris}>
          {Array.from({ length: 6 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.titik,
                i < pin.length
                  ? { backgroundColor: Warna.primary, borderColor: Warna.primary }
                  : { backgroundColor: Warna.surfaceRaised, borderColor: Warna.border },
              ]}
            />
          ))}
        </View>

        {galat ? (
          <Text style={[Teks.caption, { color: Warna.error, textAlign: 'center' }]}>
            {galat}
          </Text>
        ) : null}
      </View>

      <View style={styles.kaki}>
        <Keypad onAngka={masukkan} onHapus={() => setPin((p) => p.slice(0, -1))} nonaktif={terkunci} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: Warna.surface, paddingHorizontal: Spasi.s4 },
  atas: { alignItems: 'center', gap: Spasi.s2, paddingTop: Spasi.s7 },
  logo: {
    width: 64,
    height: 64,
    borderRadius: Radius.lg,
    backgroundColor: Warna.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spasi.s3,
  },
  tengah: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spasi.s4 },
  titikBaris: { flexDirection: 'row', gap: Spasi.s4 },
  titik: { width: 16, height: 16, borderRadius: Radius.full, borderWidth: 2 },
  kaki: { paddingBottom: Spasi.s4 },
});