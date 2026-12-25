import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const slaGaugeChartSeries: ChartSeries = [91.4];

export const slaGaugeChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "radialBar", height: 200, fontFamily: "inherit" },
  colors: [c.success],
      plotOptions: { radialBar: { hollow: { size: "65%" }, track: { background: "var(--surface-sunken)" }, dataLabels: { name: { show: false }, value: { fontSize: "26px", fontWeight: 700, offsetY: 8, formatter: (v) => v + "%" } } } }
    });

export const slaTrendChartSeries: ChartSeries = [{ name: "Compliance %", data: [88.2, 89.6, 90.1, 87.4, 92.0, 91.4] }];

export const slaTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "line", height: 220, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { min: 80, max: 100, labels: { style: { fontSize: "11px" }, formatter: (v) => v + "%" } },
      colors: [c.primary],
      stroke: { curve: "smooth", width: 2.5 },
      dataLabels: { enabled: false },
      markers: { size: 4 },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
