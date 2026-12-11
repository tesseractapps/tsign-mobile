// Centralized color tokens for consistent design across the app
export const colors = {
  sfBlue: '#0176d3',
  sfBlueDark: '#014486',
  background: '#f3f3f3',
  surface: '#ffffff',
  textPrimary: '#181818',
  textSecondary: '#706e6b',
  border: '#dddbda',
  error: '#c23934',
} as const;

export type ColorName = keyof typeof colors;
