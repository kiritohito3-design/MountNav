import { Text, type TextProps } from 'react-native';

import { Teks, Warna } from '@/theme/tokens';

type Varian = keyof typeof Teks;

type Props = TextProps & {
  varian?: Varian;
  warna?: string;
  second?: boolean;
};

export function T({ varian = 'body', warna, second, style, ...rest }: Props) {
  const warnaAkhir = warna ?? (second ? Warna.textVariant : Warna.text);

  return <Text {...rest} style={[Teks[varian], { color: warnaAkhir }, style]} />;
}
