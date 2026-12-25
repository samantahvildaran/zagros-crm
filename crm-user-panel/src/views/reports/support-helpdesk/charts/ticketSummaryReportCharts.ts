import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const ticketStatusChartSeries: ChartSeries = [34, 24, 28, 14];

export const ticketStatusChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 130, width: 130, fontFamily: "inherit" },
  labels: ["Open", "Pending", "Resolved", "Closed"],
      colors: [c.info400, c.warning400, c.success400, c.neutral],
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] },
      plotOptions: { pie: { donut: { size: "68%" } } }
    });

export const ticketPriorityChartSeries: ChartSeries = [{ name: "Tickets", data: [42, 68, 34] }];

export const ticketPriorityChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 220, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["High", "Medium", "Low"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.danger],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "40%",
        colors: { ranges: [{ from: 0, to: 1000, color: c.primary500 }] }
      } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
