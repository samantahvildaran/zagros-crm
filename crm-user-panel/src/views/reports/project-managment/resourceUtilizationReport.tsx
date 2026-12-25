import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  utilizationChartOptions,
  utilizationChartSeries,
} from "./charts/resourceUtilizationReportCharts";

const ResourceUtilizationReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Resource Utilization Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Team capacity vs. allocated hours
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
          
      onClick={() => setExportOpen(true)}
    >
            <i className="icon-download text-[13px]" />
            خروجی
          </button>
        </div>
        {/* ============ Capacity Health (radial ring widget) ============ */}
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">
                Team Capacity Health
              </h2>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Composite score blending balance, bench time &amp; overtime risk
                across the team
              </p>
            </div>
            <span className="badge-soft badge-warning !text-[11px]">
              <i className="icon-trending-down text-[11px] me-1" />
              -3.2 pts vs last week
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 items-center">
            {/* Primary radial ring */}
            <div className="flex items-center justify-center">
              <div className="relative size-[168px] rounded-full grid place-items-center resource-util-report-radial">
                <div className="absolute inset-[10px] rounded-full grid place-items-center text-center u-background-surface-base">
                  <div>
                    <p className="font-display font-bold text-[30px] leading-none">
                      72
                    </p>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                      Capacity Score
                    </p>
                    <span className="badge-soft badge-warning !text-[10px] mt-1.5 inline-block">
                      Fair
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Score breakdown + secondary metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-gauge text-[12px] leading-none u-color-color-primary-600" />
                    Workload Balance
                  </p>
                  <span className="text-[12px] font-bold font-display">
                    80/100
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                  <div className="h-full rounded-full w-[80%] bg-[var(--color-primary-600)]" />
                </div>
                <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
                  Avg. utilization 88% across 6 members · within target band
                </p>
              </div>
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-triangle-alert text-[12px] leading-none u-color-color-danger-500" />
                    Overtime Risk
                  </p>
                  <span className="text-[12px] font-bold font-display">
                    58/100
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                  <div className="h-full rounded-full w-[58%] bg-[var(--color-danger-500)]" />
                </div>
                <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
                  3 members &gt;100% capacity · 12 hrs combined overtime this
                  week
                </p>
              </div>
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-battery-low text-[12px] leading-none text-[var(--color-info-500)]" />
                    Bench Time
                  </p>
                  <span className="text-[12px] font-bold font-display">
                    70/100
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                  <div className="h-full rounded-full w-[70%] bg-[var(--color-info-500)]" />
                </div>
                <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
                  18 unassigned hrs across 2 members · 45% below capacity
                </p>
              </div>
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-target text-[12px] leading-none u-color-color-success-500" />
                    Forecast Next Week
                  </p>
                  <span className="text-[12px] font-bold font-display">
                    76/100
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                  <div className="h-full rounded-full w-[76%] bg-[var(--color-success-500)]" />
                </div>
                <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
                  Projected avg. utilization 91% · +3 pts improvement expected
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-1">
            Utilization by Team Member
          </h2>
          <Chart
            options={utilizationChartOptions(palette)}
            series={utilizationChartSeries}
            type="bar"
            height={260}
          />
        </div>
        {/* ============ Detail Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Team Capacity Detail
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[650px]">
              <thead>
                <tr>
                  <th scope="col">Team Member</th>
                  <th scope="col">Allocated Hrs</th>
                  <th scope="col">Capacity Hrs</th>
                  <th scope="col">بهره‌برداری</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Emma Watson</td>
                  <td>38</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-success">95%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Noah Bennett</td>
                  <td>44</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-danger">110%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Priya Nair</td>
                  <td>30</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-warning">75%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Liam Fletcher</td>
                  <td>41</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-danger">103%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">David Okafor</td>
                  <td>36</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-success">90%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Sarah Jennings</td>
                  <td>22</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-warning">55%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Marco Diaz</td>
                  <td>39</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-success">98%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Sofia Reyes</td>
                  <td>27</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-warning">68%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">James Whitfield</td>
                  <td>43</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-danger">108%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Aisha Coleman</td>
                  <td>34</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-success">85%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Ravi Menon</td>
                  <td>37</td>
                  <td>40</td>
                  <td>
                    <span className="badge-soft badge-success">93%</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Resource Utilization Data"
      />
    </>
  );
};

export default ResourceUtilizationReport;
