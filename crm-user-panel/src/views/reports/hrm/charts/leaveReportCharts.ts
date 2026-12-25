import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const leaveTypeChartSeries: ChartSeries = [34, 32, 24, 10];

export const leaveTypeChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 130, width: 130, fontFamily: "inherit" },
  labels: ["Sick", "Casual", "Annual", "Unpaid"],
      colors: [c.info400, c.primary500, c.accent400, c.danger400],
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] },
      plotOptions: { pie: { donut: { size: "68%" } } }
    });

export const leaveTrendChartSeries: ChartSeries = [{ name: "Requests", data: [42, 38, 54, 61, 48, 68] }];

export const leaveTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 200, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary500],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "45%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
