import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, Spasi, Teks, Warna } from '@/theme/tokens';

type Props = {
  onAngka: (n: string) => void;
  onHapus: () => void;
  nonaktif?: boolean;
};

const BARIS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['', '0', 'hapus'],
];

export function Keypad({ onAngka, onHapus, nonaktif = false }: Props) {
  return (
    <View style={styles.grid}>
      {BARIS.map((baris, i) => (
        <View key={i} style={styles.baris}>
          {baris.map((tombol) => {
            if (tombol === '') return <View key="kosong" style={styles.kotak} />;

            const hapus = tombol === 'hapus';
            return (
              <Pressable
                key={tombol}
                accessibilityRole="button"
                accessibilityLabel={hapus ? 'Hapus digit' : `Angka ${tombol}`}
                disabled={nonaktif}
                onPress={() => (hapus ? onHapus() : onAngka(tombol))}
                style={({ pressed }) => [
                  styles.kotak,
                  styles.tombol,
                  { borderColor: Warna.border },
                  pressed && { backgroundColor: Warna.primarySoft },
                  nonaktif && { opacity: 0.45 },
                ]}>
                {hapus ? (
                  <Text style={{ ...Teks.h3, color: Warna.text }}>Hapus</Text>
                ) : (
                  <Text style={[styles.angka, Teks.h2]}>{tombol}</Text>
                )}
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: Spasi.s3 },
  baris: { flexDirection: 'row', gap: Spasi.s3 },
  kotak: { flex: 1, height: 56 },
  tombol: {
    borderRadius: Radius.md,
    borderWidth: 1,
    backgroundColor: Warna.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  angka: {
    color: Warna.text,
    fontVariant: ['tabular-nums'],
  },
});