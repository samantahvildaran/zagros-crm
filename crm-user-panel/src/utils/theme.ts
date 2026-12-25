export const THEME_STORAGE_KEY = "dreamscore-theme";
export const SYSTEM_DARK_QUERY = "(prefers-color-scheme: dark)";

export type ThemeMode = "light" | "dark" | "system";
export type Theme = "light" | "dark";

export const getStoredThemeMode = (): ThemeMode => {
  const mode = localStorage.getItem(THEME_STORAGE_KEY);
  return mode === "dark" || mode === "system" ? mode : "light";
};

export const resolveTheme = (mode: ThemeMode): Theme => {
  if (mode === "system") {
    return window.matchMedia(SYSTEM_DARK_QUERY).matches ? "dark" : "light";
  }
  return mode;
};
