import type { ApexOptions } from "apexcharts";

// Literal hex colors straight from the template's chart-data.js (billing-dept-revenue-chart) — not palette-substituted.
export const billingDeptRevenueSeries = [
  { name: "Revenue", data: [96400, 74100, 51800, 38200] },
];

export const billingDeptRevenueOptions: ApexOptions = {
  chart: { type: "bar", height: 240, toolbar: { show: false } },
  xaxis: { categories: ["Oncology", "Emergency", "Orthopedics", "Cardiology"] },
  plotOptions: { bar: { borderRadius: 4, horizontal: true, barHeight: "55%" } },
  colors: ["#24997C"],
  dataLabels: {
    enabled: true,
    formatter: (value: number) => "$" + (value / 1000).toFixed(1) + "K",
    style: { fontSize: "11px" },
  },
  grid: { borderColor: "#E8E9EC" },
  tooltip: { y: { formatter: (value: number) => "$" + value.toLocaleString() } },
};
