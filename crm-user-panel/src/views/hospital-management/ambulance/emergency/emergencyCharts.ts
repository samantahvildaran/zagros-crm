import type { ApexOptions } from "apexcharts";

// Literal hex colors straight from the template's chart-data.js (er-triage-chart) — not palette-substituted.
export const erTriageSeries = [25, 33, 42];

export const erTriageOptions: ApexOptions = {
  chart: { type: "pie", height: 240 },
  labels: ["Critical", "Urgent", "Standard"],
  colors: ["#B33D3A", "#B87C1C", "#2E6690"],
  legend: { position: "bottom", fontSize: "11.5px" },
  dataLabels: { enabled: true, style: { fontSize: "11px" } },
  stroke: { width: 1 },
};
