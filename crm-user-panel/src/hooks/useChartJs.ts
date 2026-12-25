import { useEffect, useRef } from "react";
import Chart, { type ChartConfiguration } from "chart.js/auto";
import { useThemeName } from "./useThemeName";

export type ChartJsColors = { border: string; label: string };

// Builds a chart's config; `context` is there for canvas gradients. Keep builders stable
// (module level): a new builder rebuilds the chart.
export type ChartJsConfigBuilder = (colors: ChartJsColors, context: CanvasRenderingContext2D) => ChartConfiguration;

/** A Chart.js chart on the returned canvas ref, destroyed on unmount and rebuilt when the theme changes. */
export function useChartJs(build: ChartJsConfigBuilder) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useThemeName();

  useEffect(() => {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;
    const style = getComputedStyle(document.documentElement);
    const colors = {
      border: style.getPropertyValue("--color-border-color").trim(),
      label: style.getPropertyValue("--color-default").trim(),
    };
    const chart = new Chart(context, build(colors, context));
    return () => chart.destroy();
  }, [build, theme]);

  return canvasRef;
}
