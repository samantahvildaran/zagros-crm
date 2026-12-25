import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

type PurchaseDay = { date: string; label: string; revenue: number; salesShare?: number };

export default function ProvincePurchaseChart({ days, mode = "purchase", height = 112 }: { days: PurchaseDay[]; mode?: "purchase" | "share"; height?: number }) {
  const isShare = mode === "share";
  const values = days.map(day => isShare ? day.salesShare ?? 0 : day.revenue);
  const name = isShare ? "سهم فروش" : "خرید";
  const options: ApexOptions = {
    chart: { type: "area", sparkline: { enabled: true }, animations: { enabled: false }, toolbar: { show: false }, background: "transparent", fontFamily: "inherit" },
    colors: ["#ffffff"],
    stroke: { curve: "straight", width: 2.5 },
    fill: { type: "gradient", gradient: { shade: "light", opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 100] } },
    xaxis: { categories: days.map(day => day.label), crosshairs: { show: true } },
    yaxis: { min: 0, max: values.every(value => value === 0) ? 1 : undefined },
    markers: { size: days.length === 1 ? 4 : 0, hover: { size: 4 } },
    dataLabels: { enabled: false },
    tooltip: { theme: "dark", x: { show: true }, y: { title: { formatter: () => name }, formatter: value => `${value.toLocaleString("fa-IR", { maximumFractionDigits: isShare ? 1 : 0 })}${isShare ? "٪" : " ریال"}` } },
  };
  const ticks = [...new Set([0, Math.round((days.length - 1) / 3), Math.round(2 * (days.length - 1) / 3), days.length - 1])];

  return (
    <div className="relative mt-auto pt-6" dir="ltr" role="group" aria-label={isShare ? "نمودار سهم فروش روزانه استان از کل فروش" : "نمودار خرید روزانه استان به ریال"}>
      <p className="mb-2 text-[11px] text-white/80" dir="rtl">{isShare ? "سهم فروش روزانه از کل فروش · درصد" : "نمودار خرید روزانه · ریال"}</p>
      <Chart options={options} series={[{ name, data: values }]} type="area" height={height} width="100%" />
      <div className="mt-1 flex justify-between gap-2 text-[10px] text-white/70">
        {ticks.map(index => <span key={index}>{days[index]?.label}</span>)}
      </div>
    </div>
  );
}
