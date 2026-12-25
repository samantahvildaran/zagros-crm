import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const stockLevelChartSeries: ChartSeries = [
        { name: "In Stock", data: [184, 32, 420, 18, 96] },
        { name: "Reorder Level", data: [50, 60, 100, 40, 75] }
      ];

export const stockLevelChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 220, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Headphones", "USB-C Cable", "Crew Socks", "Mug Set", "Notebook"], labels: { style: { fontSize: "10px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.success, c.danger],
      plotOptions: { bar: { borderRadius: 4, columnWidth: "60%" } },
      dataLabels: { enabled: false },
      legend: { position: "bottom", fontSize: "11px" },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
