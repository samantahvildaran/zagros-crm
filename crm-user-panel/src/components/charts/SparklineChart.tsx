import type { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

interface SparklineChartProps {
  data: number[];
  color: string;
  type?: "area" | "column" | "line";
  height?: number;
  // Starting opacity of the area gradient.
  fillFrom?: number;
  className?: string;
}

// Tiny trend chart for KPI cards and table rows.
const SparklineChart = ({
  data,
  color,
  type = "area",
  height = 46,
  fillFrom = 0.3,
  className,
}: SparklineChartProps) => {
  const options: ApexOptions = {
    chart: { sparkline: { enabled: true } },
    stroke: { curve: "smooth", width: 2 },
    colors: [color],
    tooltip: { enabled: false },
    ...(type === "area" && { fill: { type: "gradient", gradient: { opacityFrom: fillFrom, opacityTo: 0 } } }),
    ...(type === "column" && { plotOptions: { bar: { columnWidth: "55%", borderRadius: 2 } } }),
  };

  return (
    <div className={className}>
      <Chart
        options={options}
        series={[{ data }]}
        type={type === "column" ? "bar" : type}
        height={height}
        width="100%"
      />
    </div>
  );
};

export default SparklineChart;
