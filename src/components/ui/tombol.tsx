import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { Radius, Spasi, Teks, Warna } from '@/theme/tokens';

type Varian = 'primer' | 'sekunder' | 'bahaya';

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  varian?: Varian;
  nonaktif?: boolean;
  penuh?: boolean;
};

export function Tombol({
  label,
  varian = 'primer',
  nonaktif = false,
  penuh = false,
  style,
  ...rest
}: Props) {
  const tampilan = GAYA[varian];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: nonaktif }}
      disabled={nonaktif}
      style={(state) => [
        styles.dasar,
        { backgroundColor: nonaktif ? Warna.disabledBg : tampilan.latar },
        penuh && styles.penuh,
        state.pressed && !nonaktif && { backgroundColor: tampilan.latarTekan },
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      <Text
        style={[
          Teks.bodyStrong,
          { color: nonaktif ? Warna.textDisabled : tampilan.teks },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const GAYA: Record<Varian, { latar: string; latarTekan: string; teks: string }> = {
  primer: {
    latar: Warna.primary,
    latarTekan: Warna.primaryPressed,
    teks: Warna.onPrimary,
  },
  sekunder: {
    latar: 'transparent',
    latarTekan: Warna.primarySoft,
    teks: Warna.text,
  },
  bahaya: {
    latar: Warna.accent,
    latarTekan: Warna.accentPressed,
    teks: Warna.onPrimary,
  },
};

const styles = StyleSheet.create({
  dasar: {
    height: 52,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spasi.s4,
  },
  penuh: {
    alignSelf: 'stretch',
  },
});