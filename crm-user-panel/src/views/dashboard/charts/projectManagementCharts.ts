import type { ChartPalette } from "../../../utils/chartPalette";

export const kpiSparklines = (c: ChartPalette) => [
  { color: c.primary, data: [110, 118, 112, 124, 120, 130, 126, 136, 132, 140, 136, 148] },
  { color: c.success600, data: [60, 64, 62, 70, 68, 74, 72, 80, 78, 86, 84, 96] },
  { color: c.danger600, data: [360, 352, 348, 336, 330, 322, 318, 326, 320, 314, 318, 312] },
  { color: c.info600, data: [86, 88, 87, 90, 89, 92, 91, 93, 92, 94, 95, 96] },
];
