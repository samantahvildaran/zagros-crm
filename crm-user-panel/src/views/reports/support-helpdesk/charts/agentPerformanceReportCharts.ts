import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

// CSAT score per agent card, in card order.
export const CSAT_SCORES = [96, 93, 88, 84, 76];

const csatColor = (c: ChartPalette, score: number) =>
  score >= 90 ? c.success : score >= 80 ? c.primary : score >= 70 ? c.warning : c.danger;

export const csatGaugeOptions = (c: ChartPalette, score: number): ApexOptions => ({
  chart: { type: "radialBar", height: 90, width: 90, fontFamily: "inherit" },
  colors: [csatColor(c, score)],
  plotOptions: {
    radialBar: {
      hollow: { size: "58%" },
      track: { background: "var(--surface-sunken)" },
      dataLabels: {
        name: { show: false },
        value: { fontSize: "13px", fontWeight: 700, offsetY: 5, formatter: (v) => v + "%" },
      },
    },
  },
});
