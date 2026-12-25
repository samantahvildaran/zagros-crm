import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const payrollTrendChartSeries: ChartSeries = [{ name: "Net Pay", data: [148200, 151600, 154800, 158200, 160100, 162250] }];

export const payrollTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "area", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" }, formatter: (v) => "$" + Math.round(v / 1000) + "K" } },
      colors: [c.primary],
      stroke: { curve: "smooth", width: 2.5 },
      fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 100] } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const payrollCompositionChartSeries: ChartSeries = [162250, 24150, 8600];

export const payrollCompositionChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 220, fontFamily: "inherit" },
  labels: ["Net Pay", "Deductions", "Bonuses"],
      colors: [c.primary, c.danger, c.info],
      legend: { position: "bottom", fontSize: "11px" },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] }
    });
