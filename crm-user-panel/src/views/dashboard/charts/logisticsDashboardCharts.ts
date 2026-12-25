import type { ApexOptions } from "apexcharts";

// Charts for the Logistics dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Route efficiency by weekday (%).
export const routeEfficiencySeries: ChartSeries = [{ name: "Efficiency %", data: [88, 91, 87, 93, 95, 90, 93] }];

export const routeEfficiencyOptions: ApexOptions = {
  chart: { type: "bar", toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    labels: { style: { colors: "#98A29B", fontSize: "10px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { show: false },
  grid: { show: false, padding: { left: 0, right: 0, top: 0, bottom: 0 } },
  plotOptions: { bar: { columnWidth: "45%", borderRadius: 4 } },
  colors: ["#3E7EAD"],
  dataLabels: { enabled: false },
  tooltip: { theme: "dark", y: { formatter: (value) => `${value}%` } },
};
