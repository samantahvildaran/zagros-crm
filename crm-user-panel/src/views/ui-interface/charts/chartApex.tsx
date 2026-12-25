import Chart from "react-apexcharts";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";
import { useThemeName } from "../../../hooks/useThemeName";
import { APEX_CHARTS, type ApexShowcaseChart } from "./chartApexOptions";

// This page's Copy buttons also lighten in dark mode.
const COPY_BUTTON_CLASS =
  "sticky float-end top-3 right-3 z-10 bg-gray-800 text-white text-sm px-2.5 py-1.5 rounded-md hover:bg-gray-700 flex items-center gap-1 dark:bg-gray-100";

const chartById = (id: string) => {
  const chart = APEX_CHARTS.find((item) => item.id === id);
  if (!chart) throw new Error(`Unknown chart ${id}`);
  return chart;
};

const ShowcaseChart = ({ chart }: { chart: ApexShowcaseChart }) => (
  <Chart type={chart.type} height={chart.height} options={chart.options} series={chart.series} />
);

const ChartApex = () => {
  // Charts are re-created on a theme switch: ApexCharts resolves gradient colours when it draws.
  const theme = useThemeName();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 lg:mb-6">
            <h1 className="text-gray-900 text-xl font-bold mb-0">Chart Apex</h1>
          </div>
          {/* Start grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <PreviewCodeToggle
              title="Apex Simple"
              buttonSize="sm"
              cardClassName="pb-0"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              preClassName="relative mt-4 p-0! bg-dark text-gray-100 text-sm dark:bg-white dark:text-gray-500 overflow-hidden"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="s-line" class="chart-set"></div>
	`}
              contentProps={{ id: "s-line" }}
            >
              <ShowcaseChart key={theme} chart={chartById("s-line")} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Area Chart"
              titleAs="h3"
              buttonSize="sm"
              cardClassName="pb-0"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="s-line-area" class="chart-set"></div>
	`}
              contentProps={{ id: "s-line-area" }}
            >
              <ShowcaseChart key={theme} chart={chartById("s-line-area")} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Column Chart"
              titleAs="h4"
              buttonSize="sm"
              cardClassName="pb-0"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="s-col" class="chart-set"></div>
	`}
              contentProps={{ id: "s-col" }}
            >
              <ShowcaseChart key={theme} chart={chartById("s-col")} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Column Stacked Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="pb-0"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="s-col-stacked" class="chart-set"></div>
	`}
              contentProps={{ id: "s-col-stacked" }}
            >
              <ShowcaseChart key={theme} chart={chartById("s-col-stacked")} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Bar Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="pb-0"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="s-bar" class="chart-set"></div>
	`}
              contentProps={{ id: "s-bar" }}
            >
              <ShowcaseChart key={theme} chart={chartById("s-bar")} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Mixed Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="pb-0"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="mixed-chart" class="chart-set"></div>
	`}
              contentProps={{ id: "mixed-chart" }}
            >
              <ShowcaseChart key={theme} chart={chartById("mixed-chart")} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Donut Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="donut-chart" class="chart-set"></div>
	`}
              contentProps={{ id: "donut-chart" }}
            >
              <ShowcaseChart key={theme} chart={chartById("donut-chart")} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Radial Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="pb-0"
              contentClassName="chart-set"
              codeMaxHeightClassName="max-h-[250px]"
              copyButtonClassName={COPY_BUTTON_CLASS}
              code={`
	<div id="radial-chart" class="chart-set"></div>
	`}
              contentProps={{ id: "radial-chart" }}
            >
              <ShowcaseChart key={theme} chart={chartById("radial-chart")} />
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default ChartApex;
