export const Warna = {
  primary: '#1F4D3A',
  primaryPressed: '#173B2D',
  primarySoft: '#E4EDE8',
  onPrimary: '#F2F0EB',

  secondary: '#2A2F35',
  accent: '#E8622C',
  accentPressed: '#C94F1E',
  accentSoft: '#FBEAE3',
  dangerDeep: '#8C2F2F',

  success: '#3F9B6B',
  warning: '#D9A441',
  error: '#C33F3F',
  info: '#4A7A96',

  surface: '#F5F3EE',
  surfaceRaised: '#FFFFFF',
  border: '#E3DFD6',
  divider: '#EDEAE2',
  text: '#1A1F1D',
  textVariant: '#6A716F',
  textDisabled: '#A8AEAB',
  disabledBg: '#DAD5CB',

  darkSurface: '#161A1D',
  darkRaised: '#1F2429',
  darkBorder: '#2E353B',
  darkText: '#F2F0EB',
  darkTextVariant: '#A9B2AE',
} as const;

export const Radius = {
  sm: 4,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

export const Spasi = {
  s1: 4,
  s2: 8,
  s3: 12,
  s4: 16,
  s5: 24,
  s6: 32,
  s7: 48,
} as const;

export const Teks = {
  display: { fontSize: 40, lineHeight: 44, fontWeight: '700' as const, letterSpacing: -0.5 },
  metric: { fontSize: 32, lineHeight: 36, fontWeight: '700' as const, letterSpacing: -0.25 },
  h1: { fontSize: 28, lineHeight: 34, fontWeight: '600' as const, letterSpacing: -0.2 },
  h2: { fontSize: 22, lineHeight: 28, fontWeight: '600' as const },
  h3: { fontSize: 18, lineHeight: 24, fontWeight: '600' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' as const },
  label: { fontSize: 13, lineHeight: 18, fontWeight: '500' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
} as const;