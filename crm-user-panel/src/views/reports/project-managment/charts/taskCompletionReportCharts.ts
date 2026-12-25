import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const taskStatusChartSeries: ChartSeries = [48, 28, 14, 10];

export const taskStatusChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 130, width: 130, fontFamily: "inherit" },
  labels: ["Done", "In Progress", "Overdue", "To Do"],
      colors: [c.success, c.primary500, c.danger, c.warning],
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] },
      plotOptions: { pie: { donut: { size: "68%" } } }
    });

export const taskTrendChartSeries: ChartSeries = [{ name: "Completed", data: [22, 28, 24, 34, 30, 38] }];

export const taskTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 220, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.success],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "48%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
