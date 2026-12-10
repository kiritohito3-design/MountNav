import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { buatSalt, hashPin, validasiFormatPin } from '@/features/auth/logic/pin';
import { Keypad } from '@/features/auth/ui/keypad';
import { simpanPin } from '@/features/setup/logic/setup';
import { Radius, Spasi, Teks, Warna } from '@/theme/tokens';

const PANJANG = 6;

export default function PinScreen() {
  const router = useRouter();

  const [tahap, setTahap] = useState<'baru' | 'ulang'>('baru');
  const [pertama, setPertama] = useState('');
  const [pin, setPin] = useState('');
  const [galat, setGalat] = useState('');
  const [menyimpan, setMenyimpan] = useState(false);

  function masukkan(angka: string) {
    if (pin.length >= PANJANG) return;
    setGalat('');

    const baru = pin + angka;
    setPin(baru);

    if (baru.length === PANJANG) {
      setTimeout(() => lanjutTahap(baru), 120);
    }
  }

  function hapus() {
    setGalat('');
    setPin((p) => p.slice(0, -1));
  }

  async function lanjutTahap(isi: string) {
    if (tahap === 'baru') {
      const cek = validasiFormatPin(isi);
      if (!cek.valid) {
        setGalat(cek.pesan);
        setPin('');
        return;
      }
      setPertama(isi);
      setPin('');
      setTahap('ulang');
      return;
    }

    if (isi !== pertama) {
      setGalat('PIN tidak sama. Ulangi dari awal.');
      setPin('');
      setPertama('');
      setTahap('baru');
      return;
    }

    setMenyimpan(true);
    try {
      const salt = buatSalt();
      const hash = await hashPin(isi, salt);
      await simpanPin(`${salt}:${hash}`);
      router.replace('/setup/kontak');
    } catch (e) {
      setGalat('Gagal menyimpan PIN. Coba lagi.');
      console.error('SIMPAN PIN GAGAL:', e);
      setPin('');
    } finally {
      setMenyimpan(false);
    }
  }

  const judul = tahap === 'baru' ? 'Buat PIN Keamanan' : 'Ulangi PIN Anda';
  const petunjuk =
    tahap === 'baru' ? 'Masukkan 6 digit PIN baru' : 'Masukkan PIN yang sama sekali lagi';

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.progres}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={[styles.segmen, i <= 2 && { backgroundColor: Warna.primary }]}
            />
          ))}
        </View>

        <View style={styles.judulBlok}>
          <Text style={[Teks.h1, { color: Warna.text }]}>{judul}</Text>
          <Text style={[Teks.body, { color: Warna.textVariant }]}>
            PIN melindungi data medis, kontak darurat, dan logbook Anda secara offline.
          </Text>
        </View>
      </View>

      <View style={styles.tengah}>
        <Text style={[Teks.label, { color: Warna.textVariant }]}>{petunjuk}</Text>

        <View style={styles.titikBaris}>
          {Array.from({ length: PANJANG }).map((_, i) => {
            const terisi = i < pin.length;
            return (
              <View
                key={i}
                style={[
                  styles.titik,
                  terisi
                    ? { backgroundColor: Warna.primary, borderColor: Warna.primary }
                    : { backgroundColor: Warna.surfaceRaised, borderColor: Warna.border },
                ]}
              />
            );
          })}
        </View>

        {galat ? (
          <Text style={[Teks.caption, { color: Warna.error, textAlign: 'center' }]}>
            {galat}
          </Text>
        ) : (
          <View style={styles.infoPil}>
            <Text style={[Teks.caption, { color: Warna.text }]}>
              Tersimpan lokal, tidak dikirim ke server
            </Text>
          </View>
        )}
      </View>

      <View style={styles.kaki}>
        <Keypad onAngka={masukkan} onHapus={hapus} nonaktif={menyimpan} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: Warna.surface },
  header: { paddingHorizontal: Spasi.s4, paddingTop: Spasi.s3, gap: Spasi.s4 },
  progres: { flexDirection: 'row', gap: Spasi.s2 },
  segmen: { flex: 1, height: 6, borderRadius: Radius.full, backgroundColor: Warna.border },
  judulBlok: { gap: Spasi.s2, paddingTop: Spasi.s2 },
  tengah: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spasi.s5 },
  titikBaris: { flexDirection: 'row', gap: Spasi.s4 },
  titik: { width: 16, height: 16, borderRadius: Radius.full, borderWidth: 2 },
  infoPil: {
    paddingHorizontal: Spasi.s3,
    paddingVertical: Spasi.s2,
    borderRadius: Radius.md,
    backgroundColor: Warna.primarySoft,
  },
  kaki: { paddingHorizontal: Spasi.s4, paddingBottom: Spasi.s4 },
});