import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const utilizationChartSeries: ChartSeries = [{ name: "Utilization", data: [95, 110, 75, 103, 90, 55] }];

export const utilizationChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["E. Watson", "N. Bennett", "P. Nair", "L. Fletcher", "D. Okafor", "S. Jennings"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" }, formatter: (v) => v + "%" } },
      annotations: { yaxis: [{ y: 100, borderColor: "var(--text-tertiary)", strokeDashArray: 4, label: { text: "100% capacity", style: { fontSize: "10px" } } }] },
      plotOptions: { bar: { borderRadius: 5, columnWidth: "48%",
        colors: { ranges: [{ from: 0, to: 79, color: c.warning }, { from: 80, to: 100, color: c.success }, { from: 101, to: 200, color: c.danger }] }
      } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
