import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";
import { useChartJs } from "../../../hooks/useChartJs";
import { CHART_JS_CONFIGS } from "./chartJsConfigs";

const ChartJsCanvas = ({ id }: { id: string }) => {
  const canvasRef = useChartJs(CHART_JS_CONFIGS[id]);
  return <canvas ref={canvasRef} id={id} />;
};

const ChartJs = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 lg:mb-6">
            <h1 className="text-gray-900 text-xl font-bold mb-0">Chart JS</h1>
          </div>
          {/* Start grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <PreviewCodeToggle
              title="Bar Chart"
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartBar1"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartBar1" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Transparency"
              titleAs="h3"
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartBar2"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartBar2" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Gradient Bar Chart"
              titleAs="h4"
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartBar3"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartBar3" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Horizontal Bar Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartBar4"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartBar4" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Horizontal Bar Chart Style2"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartBar5"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartBar5" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Vertical Stacked Bar Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartStacked1"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartStacked1" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Horizontal Stacked Bar Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartStacked2"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartStacked2" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Line Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartLine1"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartLine1" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Donut Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartPie"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartPie" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Pie Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartDonut"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartDonut" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Scatter Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartRadar"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartRadar" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Area Line Chart"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              contentClassName="h-75"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="h-75">
		<canvas id="chartLine"></canvas>
	</div>
	`}
            >
              <ChartJsCanvas id="chartLine" />
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default ChartJs;
