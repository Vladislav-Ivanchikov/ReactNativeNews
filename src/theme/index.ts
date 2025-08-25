export const theme = {
  colors: {
    bg: '#0B0B0F',
    bgLight: '#1A1A24',
    card: '#14141B',
    text: '#FFFFFF',
    textMuted: '#9AA0A6',
    primary: '#4C94FF',
    danger: '#FF6B6B',
    border: '#262633',
  },
  spacing: (n: number) => 4 * n,
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
  },
};

export type AppTheme = typeof theme;
