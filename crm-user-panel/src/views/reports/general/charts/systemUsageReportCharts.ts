import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const usageLoadChartSeries: ChartSeries = [{ name: "Requests/min", data: [420, 460, 380, 510, 590, 640, 720, 680, 610, 540, 480, 520] }];

export const usageLoadChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "area", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p", "8p"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.info],
      stroke: { curve: "smooth", width: 2.5 },
      fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.02, stops: [0, 100] } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const usageCpuGaugeSeries: ChartSeries = [62];

export const usageCpuGaugeOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "radialBar", height: 140, fontFamily: "inherit" },
  colors: [c.warning],
      plotOptions: { radialBar: { hollow: { size: "65%" }, track: { background: "var(--surface-sunken)" }, dataLabels: { name: { show: false }, value: { fontSize: "20px", fontWeight: 700, offsetY: 6, formatter: (v) => v + "%" } } } }
    });
