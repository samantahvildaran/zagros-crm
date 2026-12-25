import { useSyncExternalStore } from "react";

export type ThemeName = "light" | "dark";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

const getSnapshot = (): ThemeName =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

// The theme actually applied to <html> (resolves "system"), for code that reads CSS variables.
export function useThemeName() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
