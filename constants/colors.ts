export const colors = {
  greenDark: '#1A7A2E',
  greenMid: '#2EAA3F',
  greenLight: '#4DC45F',
  yellow: '#F5A623',
  yellowLight: '#FFD04B',
  bgLight: '#F9FBF7',
  textDark: '#1A2E1C',
  textMuted: '#6B8C6E',
  surface: '#FFFFFF',
  surface2: '#EEF5EF',
  border: '#D4E8D6',
  redSoft: '#C24A3D',
} as const;

export type ColorKey = keyof typeof colors;
