import type { ApexOptions } from "apexcharts";

// Charts for the Banking dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const axisLabelColor = "#98A29B";

// Payment volume by channel ($M).
export const paymentVolumeSeries: ChartSeries = [{ name: "Volume ($M)", data: [412, 286, 198, 164, 121, 96, 58, 34] }];

export const paymentVolumeOptions: ApexOptions = {
  chart: { type: "bar", toolbar: { show: false } },
  xaxis: {
    categories: ["Card Pay", "Wire", "SWIFT", "Mobile", "Online", "ACH/UPI", "QR", "POS"],
    labels: { style: { colors: axisLabelColor, fontSize: "10.5px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: { colors: axisLabelColor, fontSize: "11px" }, formatter: (value) => `$${value}M` } },
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 4, distributed: true } },
  colors: ["#1E3FA0", "#2A56C4", "#3E7EAD", "#4C79D6", "#7FA3E6", "#C4901D", "#DDA92C", "#98A29B"],
  legend: { show: false },
  dataLabels: { enabled: false },
  grid: { borderColor: "var(--border-subtle)", strokeDashArray: 4 },
  tooltip: { theme: "dark", y: { formatter: (value) => `$${value}M` } },
};
