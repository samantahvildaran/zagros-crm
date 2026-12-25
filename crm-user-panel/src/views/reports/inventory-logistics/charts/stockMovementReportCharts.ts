import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const stockMovementChartSeries: ChartSeries = [
        { name: "Inbound", data: [980, 1040, 1120, 1210, 1290, 1380] },
        { name: "Outbound", data: [820, 860, 940, 1010, 1080, 1130] }
      ];

export const stockMovementChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "line", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary500, c.warning400],
      stroke: { curve: "smooth", width: 2.5 },
      dataLabels: { enabled: false },
      legend: { show: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
