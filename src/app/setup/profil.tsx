import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Input } from '@/components/ui/input';
import { T } from '@/components/ui/teks';
import { Tombol } from '@/components/ui/tombol';
import { ambilProfil, mulaiSetup } from '@/features/setup/logic/setup';
import { Radius, Spasi, Warna } from '@/theme/tokens';

const DARAH = ['A', 'B', 'AB', 'O'] as const;

export default function ProfilScreen() {
  const router = useRouter();

  const [nama, setNama] = useState('');
  const [darah, setDarah] = useState<string | null>(null);
  const [medis, setMedis] = useState('');
  const [galatNama, setGalatNama] = useState('');
  const [menyimpan, setMenyimpan] = useState(false);

  async function lanjut() {
    const namaBersih = nama.trim();

    if (namaBersih.length === 0) {
      setGalatNama('Nama tidak boleh kosong.');
      return;
    }
    if (namaBersih.length < 2) {
      setGalatNama('Nama minimal 2 karakter.');
      return;
    }

    setGalatNama('');
    setMenyimpan(true);

    try {
      await mulaiSetup({
        nama: namaBersih,
        golongan_darah: darah ?? undefined,
        kondisi_medis: medis.trim() || undefined,
      });
      console.log('lanjut ke PIN')
    } catch (e) {
      setGalatNama('Gagal menyimpan. Coba lagi.');
      console.error('SIMPAN PROFIL GAGAL:', e);
    } finally {
      setMenyimpan(false);
    }
    const cek = await ambilProfil();
    console.log('PROFIL TERSIMPAN:', cek?.nama, cek?.golongan_darah, cek?.langkah_setup);
  }

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.barisAtas}>
          <Pressable
            accessibilityLabel="Kembali"
            onPress={() => router.back()}
            style={styles.tombolKembali}
            hitSlop={8}>
            <T varian="h2" warna={Warna.text}>
              ‹
            </T>
          </Pressable>
          <T varian="label" second>
            Langkah 1 dari 4
          </T>
          <View style={styles.tombolKembali} />
        </View>

        <View style={styles.progres}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={[
                styles.segmen,
                i <= 1 && { backgroundColor: Warna.primary },
              ]}
            />
          ))}
        </View>

        <View style={styles.judul}>
          <T varian="h1">Profil Pendaki</T>
          <T varian="body" second>
            Data ini dipakai di pesan darurat dan tampil di layar darurat agar
            penolong tahu kondisi medis Anda.
          </T>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.isi}
        keyboardShouldPersistTaps="handled">
        <Input
          label="Nama lengkap"
          wajib
          value={nama}
          onChangeText={(t) => {
            setNama(t);
            if (galatNama) setGalatNama('');
          }}
          placeholder="Contoh: Raka Pratama"
          galat={galatNama || undefined}
          autoCapitalize="words"
          returnKeyType="next"
        />

        <View style={styles.blok}>
          <T varian="label" second>
            Golongan darah
          </T>
          <View style={styles.pilBaris}>
            {DARAH.map((d) => {
              const aktif = darah === d;
              return (
                <Pressable
                  key={d}
                  accessibilityRole="button"
                  accessibilityState={{ selected: aktif }}
                  onPress={() => setDarah(aktif ? null : d)}
                  style={[
                    styles.pil,
                    aktif && {
                      backgroundColor: Warna.primarySoft,
                      borderColor: Warna.primary,
                    },
                  ]}>
                  <T
                    varian="bodyStrong"
                    warna={aktif ? Warna.primary : Warna.text}>
                    {d}
                  </T>
                </Pressable>
              );
            })}
          </View>
          <T varian="caption" second>
            Opsional. Bisa diisi nanti di Pengaturan.
          </T>
        </View>

        <Input
          label="Kondisi medis atau alergi"
          value={medis}
          onChangeText={setMedis}
          placeholder="Contoh: asma, alergi dingin"
          bantuan="Ditampilkan di layar darurat. Kosongkan bila tidak ada."
          multiline
          numberOfLines={3}
          style={styles.multibaris}
        />
      </ScrollView>

      <View style={[styles.kaki]}>
        <Tombol
          label={menyimpan ? 'Menyimpan…' : 'Lanjut'}
          nonaktif={menyimpan}
          penuh
          onPress={lanjut}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: Warna.surface },
  header: { paddingHorizontal: Spasi.s4, paddingTop: Spasi.s3, gap: Spasi.s4 },
  barisAtas: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tombolKembali: {
    width: Spasi.s7,
    height: Spasi.s7,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progres: { flexDirection: 'row', gap: Spasi.s2 },
  segmen: {
    flex: 1,
    height: 6,
    borderRadius: Radius.full,
    backgroundColor: Warna.border,
  },
  judul: { gap: Spasi.s2, paddingTop: Spasi.s2 },
  isi: { padding: Spasi.s4, gap: Spasi.s5 },
  blok: { gap: Spasi.s2 },
  pilBaris: { flexDirection: 'row', gap: Spasi.s2 },
  pil: {
    flex: 1,
    height: 48,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Warna.border,
    backgroundColor: Warna.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  multibaris: { height: 96, paddingTop: Spasi.s3, textAlignVertical: 'top' },
  kaki: { paddingHorizontal: Spasi.s4, paddingBottom: Spasi.s4, paddingTop: Spasi.s3 },
});