import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const leadFunnelChartSeries: ChartSeries = [{ name: "Count", data: [1840, 882, 344, 93] }];

export const leadFunnelChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 240, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Leads", "Qualified", "Opportunity", "Won"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "50%", distributed: false } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const leadSourceChartSeries: ChartSeries = [612, 384, 298, 246, 300];

export const leadSourceChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 220, fontFamily: "inherit" },
  labels: ["Organic Search", "Referral Program", "LinkedIn Ads", "Webinar Signup", "Partner Network"],
      colors: [c.primary, c.info, c.accent, c.success, c.neutral],
      legend: { position: "bottom", fontSize: "11px" },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] }
    });
