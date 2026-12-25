import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const repRevenueChartSeries: ChartSeries = [{ name: "Revenue", data: [286400, 241900, 213000, 178650, 142300] }];

export const repRevenueChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["P. Nathan", "M. Whitfield", "E. Ruiz", "D. Ovbiagele", "S. Lindqvist"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" }, formatter: (v) => "$" + Math.round(v / 1000) + "K" } },
      colors: [c.primary],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "48%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 },
      tooltip: { y: { formatter: (v) => "$" + v.toLocaleString() } }
    });

export const repQuotaChartSeries: ChartSeries = [2, 1, 2];

export const repQuotaChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 220, fontFamily: "inherit" },
  labels: ["110%+", "90-109%", "Below 90%"],
      colors: [c.success, c.warning, c.danger],
      legend: { position: "bottom", fontSize: "11px" },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] }
    });
