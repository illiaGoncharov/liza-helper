/**
 * SkinSync Design System - Theme
 */

export const colors = {
  // === БАЗА ===
  
  background: {
    primary: '#FAFAFA',
    secondary: '#FFFFFF',
    tertiary: '#F5F5F5',
  },
  
  text: {
    primary: '#1A1A1A',
    secondary: '#6B6B6B',
    tertiary: '#9CA3AF',
    inverse: '#FFFFFF',
  },
  
  // === БРЕНД ===
  
  primary: {
    50: '#EEF2FF',
    100: '#E0E7FF',
    200: '#C7D2FE',
    300: '#A5B4FC',
    400: '#818CF8',
    500: '#6366F1',
    600: '#4F46E5',
    700: '#4338CA',
    800: '#3730A3',
    900: '#312E81',
  },
  
  secondary: {
    50: '#FDFCFB',
    100: '#F9F5F0',
    200: '#F0E6D8',
    300: '#E4D4BE',
    400: '#D4BC9A',
    500: '#C4A47A',
    600: '#A88B5F',
    700: '#8A704A',
    800: '#6D5939',
    900: '#5A4930',
  },
  
  // === РЕЙТИНГИ ===
  
  rating: {
    excellent: '#10B981',
    good: '#6EE7B7',
    okay: '#FCD34D',
    caution: '#FB923C',
    avoid: '#EF4444',
  },
  
  // === ТИПЫ КОЖИ ===
  
  skinType: {
    dry: '#93C5FD',
    oily: '#FCD34D',
    combination: '#A78BFA',
    sensitive: '#FDA4AF',
    normal: '#86EFAC',
  },
  
  // === ФУНКЦИОНАЛЬНЫЕ ===
  
  functional: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  
  overlay: {
    light: 'rgba(255, 255, 255, 0.9)',
    dark: 'rgba(0, 0, 0, 0.5)',
  },
} as const;

export const darkColors = {
  background: {
    primary: '#0F0F0F',
    secondary: '#1A1A1A',
    tertiary: '#262626',
  },
  text: {
    primary: '#FAFAFA',
    secondary: '#A1A1A1',
    tertiary: '#6B6B6B',
    inverse: '#1A1A1A',
  },
  primary: colors.primary,
  secondary: colors.secondary,
  rating: colors.rating,
  skinType: colors.skinType,
  functional: colors.functional,
  overlay: colors.overlay,
} as const;

export const fonts = {
  sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", Consolas, monospace',
} as const;

export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
} as const;

export const fontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const lineHeights = {
  tight: 1.25,
  normal: 1.5,
  relaxed: 1.75,
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const shadows = {
  none: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
} as const;

// Rating utilities
export const RATING_THRESHOLDS = {
  excellent: 80,
  good: 60,
  okay: 40,
  caution: 20,
  avoid: 0,
} as const;

export function getRatingColor(score: number): string {
  if (score >= RATING_THRESHOLDS.excellent) return colors.rating.excellent;
  if (score >= RATING_THRESHOLDS.good) return colors.rating.good;
  if (score >= RATING_THRESHOLDS.okay) return colors.rating.okay;
  if (score >= RATING_THRESHOLDS.caution) return colors.rating.caution;
  return colors.rating.avoid;
}

export type Theme = typeof colors;
export type DarkTheme = typeof darkColors;
