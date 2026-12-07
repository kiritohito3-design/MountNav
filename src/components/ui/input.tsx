import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    View,
    type TextInputProps,
} from 'react-native';

import { Radius, Spasi, Teks, Warna } from '@/theme/tokens';

type Props = TextInputProps & {
  label: string;
  galat?: string;
  bantuan?: string;
  wajib?: boolean;
};

export function Input({ label, galat, bantuan, wajib, style, ...rest }: Props) {
  const [fokus, setFokus] = useState(false);

  const warnaTepi = galat ? Warna.error : fokus ? Warna.primary : Warna.border;

  return (
    <View style={styles.wadah}>
      <Text style={styles.label}>
        {label}
        {wajib && <Text style={{ color: Warna.accent }}> *</Text>}
      </Text>

      <TextInput
        {...rest}
        onFocus={(e) => {
          setFokus(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFokus(false);
          rest.onBlur?.(e);
        }}
        placeholderTextColor={Warna.textDisabled}
        style={[
          styles.kotak,
          {
            borderColor: warnaTepi,
            borderWidth: fokus || galat ? 2 : 1,
          },
          style,
        ]}
      />

      {galat ? (
        <Text style={[styles.bantuan, { color: Warna.error }]}>{galat}</Text>
      ) : bantuan ? (
        <Text style={styles.bantuan}>{bantuan}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wadah: {
    gap: Spasi.s2,
  },
  label: {
    ...Teks.label,
    color: Warna.textVariant,
  },
  kotak: {
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Warna.surfaceRaised,
    paddingHorizontal: Spasi.s3,
    ...Teks.body,
    color: Warna.text,
  },
  bantuan: {
    ...Teks.caption,
    color: Warna.textVariant,
  },
});