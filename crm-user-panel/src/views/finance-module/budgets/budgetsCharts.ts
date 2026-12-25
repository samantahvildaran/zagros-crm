import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";
import type { Budget } from "./budgetsData";

// The utilization gauge on each budget card.
export const gaugeColor = (palette: ChartPalette, color: Budget["gaugeColor"]) =>
  color === "danger" ? palette.danger : color === "warning" ? palette.warning : palette.primary;

export const gaugeOptions = (percent: number, color: string): ApexOptions => ({
  chart: { type: "radialBar", height: 92, width: 92, sparkline: { enabled: true } },
  colors: [color],
  plotOptions: {
    radialBar: {
      hollow: { size: "52%" },
      track: { background: "var(--surface-sunken)" },
      dataLabels: {
        name: { show: false },
        value: {
          offsetY: 5,
          fontSize: "13px",
          fontWeight: 700,
          color: "var(--text-primary)",
          formatter: () => `${percent}%`,
        },
      },
    },
  },
  stroke: { lineCap: "round" },
});
