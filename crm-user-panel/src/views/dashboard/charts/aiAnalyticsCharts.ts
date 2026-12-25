import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Chart data and options for the AI Analytics dashboard, built from the current theme palette.

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Inference volume: requests per day over the last 14 days (millions).
export const inferenceVolumeSeries: ChartSeries = [
  { name: "درخواست‌ها", data: [6.1, 6.4, 6.2, 6.8, 7.1, 7.4, 7.2, 7.8, 8.1, 8.4, 8.2, 8.6, 8.9, 8.92] },
];

export const inferenceVolumeOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: {
    categories: [
      "۹ ژوئیه",
      "۱۰ ژوئیه",
      "۱۱ ژوئیه",
      "۱۲ ژوئیه",
      "۱۳ ژوئیه",
      "۱۴ ژوئیه",
      "۱۵ ژوئیه",
      "۱۶ ژوئیه",
      "۱۷ ژوئیه",
      "۱۸ ژوئیه",
      "۱۹ ژوئیه",
      "۲۰ ژوئیه",
      "۲۱ ژوئیه",
      "۲۲ ژوئیه",
    ],
    labels: { style: { fontSize: "10.5px" } },
  },
  yaxis: { labels: { style: { fontSize: "10.5px" }, formatter: (value) => `${value}M` } },
  colors: [c.primary500],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.4,
      gradientToColors: [c.accent],
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 0.85,
      stops: [0, 100],
    },
  },
  plotOptions: { bar: { columnWidth: "70%", borderRadius: 4 } },
  dataLabels: { enabled: false },
  grid: { strokeDashArray: 4, borderColor: c.border },
  tooltip: { y: { formatter: (value) => `${value} میلیون درخواست` } },
});

// Token usage by workload type this month (millions).
export const tokenUsageSeries: ChartSeries = [104, 78, 62, 34];

export const tokenUsageOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", fontFamily: "inherit" },
  labels: ["تکمیل گفتگو", "تولید کد", "بردارسازی", "خلاصه‌سازی"],
  colors: [c.primary, c.primary400, c.accent, c.primary200],
  stroke: { width: 2, colors: [c.surface] },
  legend: {
    show: true,
    position: "bottom",
    horizontalAlign: "left",
    fontSize: "11.5px",
    markers: { offsetY: 1 },
    itemMargin: { horizontal: 8, vertical: 4 },
  },
  dataLabels: { enabled: false },
  tooltip: { y: { formatter: (value) => `${value} میلیون توکن` } },
  plotOptions: {
    pie: {
      donut: {
        size: "72%",
        labels: {
          show: true,
          name: { show: true, fontSize: "11.5px", offsetY: -4 },
          value: { show: true, fontSize: "20px", fontWeight: "bold", offsetY: 2, formatter: (value) => `${value}M` },
          total: {
            show: true,
            fontSize: "10.5px",
            label: "کل توکن‌ها",
            color: c.subtleText,
            fontWeight: "normal",
            formatter: (w) => `${w.globals.seriesTotals.reduce((sum: number, value: number) => sum + value, 0)}M`,
          },
        },
      },
    },
  },
});
