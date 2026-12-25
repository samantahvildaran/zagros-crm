import type { ThemeName } from "../hooks/useThemeName";

export type ChartPalette = {
  mode: ThemeName;
  primary: string;
  primary200: string;
  primary400: string;
  primary500: string;
  accent: string;
  info: string;
  success: string;
  warning: string;
  danger: string;
  info600: string;
  success600: string;
  warning600: string;
  danger600: string;
  accent400: string;
  info400: string;
  success400: string;
  warning400: string;
  danger400: string;
  neutral: string;
  neutral300: string;
  neutral200: string;
  gray300: string;
  gray400: string;
  text: string;
  primaryText: string;
  subtleText: string;
  border: string;
  surface: string;
};

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// `mode` must be the theme currently on <html>; the CSS variables are read for it.
export const readChartPalette = (mode: ThemeName): ChartPalette => ({
  mode,
  primary: cssVar("--color-primary-600"),
  primary200: cssVar("--color-primary-200"),
  primary400: cssVar("--color-primary-400"),
  primary500: cssVar("--color-primary-500"),
  accent: cssVar("--color-accent-500"),
  info: cssVar("--color-info-500"),
  success: cssVar("--color-success-500"),
  warning: cssVar("--color-warning-500"),
  danger: cssVar("--color-danger-500"),
  info600: cssVar("--color-info-600"),
  success600: cssVar("--color-success-600"),
  warning600: cssVar("--color-warning-600"),
  danger600: cssVar("--color-danger-600"),
  accent400: cssVar("--color-accent-400"),
  info400: cssVar("--color-info-400"),
  success400: cssVar("--color-success-400"),
  warning400: cssVar("--color-warning-400"),
  danger400: cssVar("--color-danger-400"),
  neutral: cssVar("--color-neutral-400"),
  neutral300: cssVar("--color-neutral-300"),
  neutral200: cssVar("--color-neutral-200"),
  gray300: cssVar("--color-gray-300"),
  gray400: cssVar("--color-gray-400"),
  text: cssVar("--text-secondary"),
  primaryText: cssVar("--text-primary"),
  subtleText: cssVar("--text-tertiary"),
  border: cssVar("--border-subtle"),
  surface: cssVar("--surface-raised"),
});

export const chartFontFamily = "Inter, sans-serif";

export const baseGrid = (palette: ChartPalette) => ({
  borderColor: palette.border,
  strokeDashArray: 4,
  padding: { left: 8, right: 8 },
});
