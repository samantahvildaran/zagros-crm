import type { ApexOptions } from "apexcharts";

// Charts for the Hotel Management dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Guest experience score on the dark hero panel.
export const hotelScoreSeries: ChartSeries = [93];

export const hotelScoreOptions: ApexOptions = {
  chart: { type: "radialBar", sparkline: { enabled: true } },
  plotOptions: {
    radialBar: {
      hollow: { size: "58%" },
      track: { background: "rgba(255,255,255,0.14)" },
      dataLabels: {
        name: { show: false },
        value: { fontSize: "15px", fontWeight: 700, offsetY: 5, color: "#fff", formatter: (value) => `${value}%` },
      },
    },
  },
  colors: ["#DC9A2C"],
  fill: {
    type: "gradient",
    gradient: { shade: "light", type: "horizontal", gradientToColors: ["#5B5FE9"], stops: [0, 100] },
  },
  stroke: { lineCap: "round" },
};

// Today's revenue split across outlets ($).
const outletRevenue = [
  { name: "Rooms", amount: 19900 },
  { name: "Restaurant", amount: 18400 },
  { name: "Events", amount: 12900 },
  { name: "Spa", amount: 4600 },
  { name: "Other", amount: 400 },
];

export const revenueBreakdownSeries: ChartSeries = outletRevenue.map(({ name, amount }) => ({ name, data: [amount] }));

export const revenueBreakdownOptions: ApexOptions = {
  chart: { type: "bar", stacked: true, stackType: "100%", toolbar: { show: false } },
  colors: ["#DC9A2C", "#2FAE68", "#5B5FE9", "#3B9AE1", "#B8C0BB"],
  plotOptions: { bar: { horizontal: true, barHeight: "46%", borderRadius: 6, borderRadiusApplication: "around" } },
  xaxis: { categories: ["Today"], labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
  yaxis: { labels: { show: false } },
  grid: { show: false },
  stroke: { width: 3, colors: ["var(--surface-raised)"] },
  dataLabels: {
    enabled: true,
    // Show the amount rather than the stacked percentage.
    formatter: (_value, opts) => `$${(outletRevenue[opts?.seriesIndex ?? 0].amount / 1000).toFixed(1)}K`,
    style: { fontSize: "10.5px", fontWeight: 700, colors: ["#fff"] },
    dropShadow: { enabled: false },
  },
  tooltip: { y: { formatter: (value) => `$${value.toLocaleString()}` } },
  legend: { show: false },
};
