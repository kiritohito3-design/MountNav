import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Input } from '@/components/ui/input';
import { Tombol } from '@/components/ui/tombol';
import { validasiNomor } from '@/features/setup/logic/kontak';
import {
    ambilKontakDarurat,
    selesaikanSetup,
    simpanKontakDarurat,
} from '@/features/setup/logic/setup';
import { Radius, Spasi, Teks, Warna } from '@/theme/tokens';

const HUBUNGAN = ['Keluarga', 'Teman', 'Ketua Rombongan', 'Lainnya'] as const;

type Kontak = { id: number; nama: string; nomor_hp: string; hubungan: string | null };

export default function KontakScreen() {
  const router = useRouter();

  const [daftar, setDaftar] = useState<Kontak[]>([]);
  const [nama, setNama] = useState('');
  const [nomor, setNomor] = useState('');
  const [hubungan, setHubungan] = useState<string>('Keluarga');
  const [galatNama, setGalatNama] = useState('');
  const [galatNomor, setGalatNomor] = useState('');
  const [sibuk, setSibuk] = useState(false);

  async function tambah() {
    let adaGalat = false;

    if (nama.trim().length < 2) {
      setGalatNama('Nama minimal 2 karakter.');
      adaGalat = true;
    } else {
      setGalatNama('');
    }

    const cek = validasiNomor(nomor);
    if (!cek.valid) {
      setGalatNomor(cek.pesan);
      adaGalat = true;
    } else if (daftar.some((k) => k.nomor_hp === cek.normal)) {
      setGalatNomor('Nomor ini sudah ada di daftar.');
      adaGalat = true;
    } else {
      setGalatNomor('');
    }

    if (adaGalat || !cek.valid) return;

    if (daftar.length >= 5) {
      setGalatNomor('Maksimal 5 kontak darurat.');
      return;
    }

    setSibuk(true);
    try {
      await simpanKontakDarurat({
        nama: nama.trim(),
        nomor_hp: cek.normal,
        hubungan,
      });
      setDaftar(await ambilKontakDarurat());
      setNama('');
      setNomor('');
      setHubungan('Keluarga');
    } catch (e) {
      setGalatNomor('Gagal menyimpan kontak.');
      console.error('SIMPAN KONTAK GAGAL:', e);
    } finally {
      setSibuk(false);
    }
  }

  async function lanjut() {
    if (daftar.length === 0) {
      setGalatNama('Tambahkan minimal satu kontak darurat.');
      return;
    }

    setSibuk(true);
    try {
      await selesaikanSetup();
      console.log('SETUP SELESAI');
    } finally {
      setSibuk(false);
    }
  }

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.progres}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={[styles.segmen, i <= 3 && { backgroundColor: Warna.primary }]}
            />
          ))}
        </View>

        <View style={styles.judulBlok}>
          <Text style={[Teks.h1, { color: Warna.text }]}>Kontak Darurat</Text>
          <Text style={[Teks.body, { color: Warna.textVariant }]}>
            Pesan SOS dikirim ke kontak ini. Minimal satu kontak, maksimal lima.
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.isi} keyboardShouldPersistTaps="handled">
        {daftar.length > 0 && (
          <View style={styles.daftar}>
            {daftar.map((k) => (
              <View key={k.id} style={styles.kartuKontak}>
                <View style={styles.inisial}>
                  <Text style={[Teks.bodyStrong, { color: Warna.primary }]}>
                    {k.nama.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Teks.bodyStrong, { color: Warna.text }]}>{k.nama}</Text>
                  <Text style={[Teks.caption, { color: Warna.textVariant }]}>
                    {k.hubungan ?? '—'} · {k.nomor_hp}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.formulir}>
          <Text style={[Teks.h3, { color: Warna.text }]}>
            {daftar.length === 0 ? 'Tambah kontak pertama' : 'Tambah kontak lain'}
          </Text>

          <Input
            label="Nama kontak"
            wajib
            value={nama}
            onChangeText={(t) => {
              setNama(t);
              if (galatNama) setGalatNama('');
            }}
            placeholder="Contoh: Rachmanda"
            galat={galatNama || undefined}
          />

          <Input
            label="Nomor WhatsApp"
            wajib
            value={nomor}
            onChangeText={(t) => {
              setNomor(t);
              if (galatNomor) setGalatNomor('');
            }}
            placeholder="08xx atau +62xx"
            keyboardType="phone-pad"
            galat={galatNomor || undefined}
            bantuan="Dipakai untuk SOS via SMS atau WhatsApp"
          />

          <View style={styles.blok}>
            <Text style={[Teks.label, { color: Warna.textVariant }]}>Hubungan</Text>
            <View style={styles.pilBaris}>
              {HUBUNGAN.map((h) => {
                const aktif = hubungan === h;
                return (
                  <Pressable
                    key={h}
                    onPress={() => setHubungan(h)}
                    style={[
                      styles.pil,
                      aktif && {
                        backgroundColor: Warna.primarySoft,
                        borderColor: Warna.primary,
                      },
                    ]}>
                    <Text
                      style={[
                        Teks.label,
                        { color: aktif ? Warna.primary : Warna.text },
                      ]}>
                      {h}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Tombol
            label={sibuk ? 'Menyimpan…' : 'Tambah Kontak'}
            varian="sekunder"
            nonaktif={sibuk || daftar.length >= 5}
            penuh
            onPress={tambah}
          />

          {daftar.length >= 5 && (
            <Text style={[Teks.caption, { color: Warna.warning }]}>
              Batas 5 kontak sudah tercapai.
            </Text>
          )}
        </View>
      </ScrollView>

      <View style={styles.kaki}>
        <Tombol
          label={daftar.length === 0 ? 'Tambahkan 1 Kontak Dulu' : 'Lanjut'}
          nonaktif={daftar.length === 0 || sibuk}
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
  progres: { flexDirection: 'row', gap: Spasi.s2 },
  segmen: { flex: 1, height: 6, borderRadius: Radius.full, backgroundColor: Warna.border },
  judulBlok: { gap: Spasi.s2, paddingTop: Spasi.s2 },
  isi: { padding: Spasi.s4, gap: Spasi.s5 },
  daftar: { gap: Spasi.s2 },
  kartuKontak: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spasi.s3,
    padding: Spasi.s3,
    borderRadius: Radius.lg,
    backgroundColor: Warna.surfaceRaised,
    borderWidth: 1,
    borderColor: Warna.border,
  },
  inisial: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: Warna.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formulir: { gap: Spasi.s4 },
  blok: { gap: Spasi.s2 },
  pilBaris: { flexDirection: 'row', flexWrap: 'wrap', gap: Spasi.s2 },
  pil: {
    paddingHorizontal: Spasi.s3,
    height: 40,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Warna.border,
    backgroundColor: Warna.surfaceRaised,
    justifyContent: 'center',
  },
  kaki: { paddingHorizontal: Spasi.s4, paddingBottom: Spasi.s4, paddingTop: Spasi.s3 },
});