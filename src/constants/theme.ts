/**
 * Theme — Color tokens matching the original Navy + Gold design system.
 * All colors are defined here for light and dark modes.
 */

export const Colors = {
  light: {
    background: '#f4f5f8',
    foreground: '#161a22',
    card: '#ffffff',
    cardForeground: '#161a22',
    primary: '#1b3052',
    primaryForeground: '#c4a55a',
    secondary: '#e4e8f0',
    secondaryForeground: '#1b3052',
    muted: '#eef0f3',
    mutedForeground: '#6b7280',
    accent: '#b89836',
    accentForeground: '#1b3052',
    destructive: '#d63031',
    destructiveForeground: '#ffffff',
    border: '#e2e5ea',
    success: '#2d8a5e',
    successForeground: '#ffffff',
    warning: '#e6930a',
    warningForeground: '#ffffff',
    info: '#2d7dd2',
    infoForeground: '#ffffff',
    gold: '#b89836',
    goldLight: '#f0e6c0',
  },
  dark: {
    background: '#0f1218',
    foreground: '#e8eaf0',
    card: '#171c25',
    cardForeground: '#e8eaf0',
    primary: '#c4a24d',
    primaryForeground: '#0f1218',
    secondary: '#1e2430',
    secondaryForeground: '#d5d8e0',
    muted: '#1c2129',
    mutedForeground: '#8a909c',
    accent: '#c4a24d',
    accentForeground: '#0f1218',
    destructive: '#7a2021',
    destructiveForeground: '#ffffff',
    border: '#262d38',
    success: '#3aaf6e',
    successForeground: '#ffffff',
    warning: '#e6a030',
    warningForeground: '#ffffff',
    info: '#4a9ae6',
    infoForeground: '#ffffff',
    gold: '#b89836',
    goldLight: '#3a3020',
  },
};

export type ThemeColors = typeof Colors.light;
