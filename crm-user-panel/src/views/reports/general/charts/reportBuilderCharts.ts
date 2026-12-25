import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const builderPreviewChartSeries: ChartSeries = [{ name: "Revenue", data: [212400, 148600, 68200, 57000] }];

export const builderPreviewChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 240, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Web", "Mobile", "POS", "Marketplace"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" }, formatter: (v) => "$" + Math.round(v / 1000) + "K" } },
      colors: [c.primary],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "45%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
