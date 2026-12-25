import { useMemo } from "react";
import { readChartPalette } from "../utils/chartPalette";
import { useThemeName } from "./useThemeName";

// Theme colours for ApexCharts, re-read whenever light/dark changes so charts restyle.
export function useChartPalette() {
  const theme = useThemeName();
  return useMemo(() => readChartPalette(theme), [theme]);
}
