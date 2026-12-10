import { Spasi, Teks, Warna } from '@/theme/tokens';
import { StyleSheet, Text, View } from 'react-native';

export function LayarKosong({ judul, catatan }: { judul: string; catatan: string }) {
  return (
    <View style={styles.layar}>
      <Text style={[Teks.h1, { color: Warna.text }]}>{judul}</Text>
      <Text style={[Teks.body, { color: Warna.textVariant }]}>{catatan}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: Warna.surface, padding: Spasi.s4, gap: Spasi.s2 },
});
