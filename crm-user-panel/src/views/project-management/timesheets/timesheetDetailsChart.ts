import type { ApexOptions } from "apexcharts";

// Daily Hours – This Week.
export const dailyHoursSeries: NonNullable<ApexOptions["series"]> = [
  { name: "Billable", data: [7.5, 8.0, 6.5, 7.0, 7.5, 0, 0] },
  { name: "Non-billable", data: [0.5, 0, 1.0, 0.5, 0, 0, 0] },
];

export const dailyHoursOptions: ApexOptions = {
  chart: { type: "bar", height: 200, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: {
    categories: ["Mon 15", "Tue 16", "Wed 17", "Thu 18", "Fri 19", "Sat 20", "Sun 21"],
    labels: { style: { fontSize: "10.5px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: { fontSize: "10.5px" } } },
  grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 },
  plotOptions: { bar: { columnWidth: "45%", borderRadius: 4 } },
  stroke: { show: false },
  colors: ["#4F7DF3", "#E8830F"],
  legend: { show: true, fontSize: "11.5px", markers: { size: 5 } },
  dataLabels: { enabled: false },
  tooltip: { theme: "light" },
};
