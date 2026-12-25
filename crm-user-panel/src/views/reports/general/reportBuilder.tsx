import { useState } from "react";
import Chart from "react-apexcharts";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import Select from "../../../components/select/Select";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  builderPreviewChartOptions,
  builderPreviewChartSeries,
} from "./charts/reportBuilderCharts";
import {
  CHANNEL_CONTRIBUTION,
  COMPARISON_CARDS,
  DATA_SOURCES,
  FILTER_FIELDS,
  FILTER_OPERATORS,
  PREVIEW_ROWS,
  REPORT_FIELDS,
  SAVED_TEMPLATES,
  SCHEDULES,
  VISUALIZATIONS,
} from "./reportBuilderData";

const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }));

type Condition = { id: string; field: string; operator: string; value: string };

const ReportBuilder = () => {
  const palette = useChartPalette();
  const [exportOpen, setExportOpen] = useState(false);
  const [logic, setLogic] = useState<"AND" | "OR">("AND");
  const [visualization, setVisualization] = useState("Table");
  const [conditions, setConditions] = useState<Condition[]>([
    { id: "C-1", field: FILTER_FIELDS[0], operator: FILTER_OPERATORS[0], value: "" },
  ]);

  return (
    <>
      <Breadcrumb title="گزارش‌ساز سفارشی" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              گزارش‌ساز سفارشی
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Configure fields &amp; filters, preview, then generate
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              Save as Template
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-play text-[13px]" />
              Generate Report
            </button>
          </div>
        </div>

        {/* ============ Comparison Strip ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {COMPARISON_CARDS.map((card) => (
            <div key={card.label} className="surface-card p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold u-color-text-tertiary uppercase tracking-wide">
                  {card.label}
                </p>
                <span
                  className={`size-7 rounded-full flex items-center justify-center leading-none ${card.chip}`}
                >
                  <i
                    className={`${card.icon} text-[13px] leading-none ${card.iconClass}`}
                  />
                </span>
              </div>
              <div className="flex items-end gap-2.5">
                <div>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Last period
                  </p>
                  <p className="font-display font-bold text-[17px] u-color-text-tertiary">
                    {card.last}
                  </p>
                </div>
                <i className="icon-arrow-right text-[15px] mb-1 leading-none u-color-text-tertiary" />
                <div>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    This period
                  </p>
                  <p className="font-display font-bold text-[19px]">
                    {card.current}
                  </p>
                </div>
              </div>
              <span
                className={`badge-soft ${card.badge} !text-[10.5px] mt-3 inline-block`}
              >
                {card.delta}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Builder Panel ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                1. Data Source
              </h2>
              <Select
                aria-label="Data source"
                options={toOptions(DATA_SOURCES)}
                defaultValue={DATA_SOURCES[0]}
              />
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                2. Fields
              </h2>
              <div className="space-y-2 max-h-[220px] overflow-y-auto scroll-thin pe-1">
                {REPORT_FIELDS.map((field) => (
                  <label
                    key={field.label}
                    className="flex items-center gap-2.5 text-[12.5px]"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={field.defaultOn}
                      className="size-4 rounded u-accent-color-color-primary-600"
                    />
                    {field.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display font-bold text-[14px]">
                  3. Filters
                </h2>
                <div className="flex items-center rounded-full overflow-hidden text-[10.5px] font-semibold u-border-1px-solid-border-subtle">
                  {(["AND", "OR"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={
                        logic === option
                          ? "px-2.5 py-1 u-background-color-primary-600_color-fff"
                          : "px-2.5 py-1"
                      }
                      onClick={() => setLogic(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                {conditions.map((condition, index) => (
                  <div key={condition.id} className="grid grid-cols-3 gap-1.5">
                    <Select
                      aria-label={`Condition ${index + 1} field`}
                      options={toOptions(FILTER_FIELDS)}
                      value={condition.field}
                      onChange={(value) =>
                        setConditions((current) =>
                          current.map((entry) =>
                            entry.id === condition.id
                              ? { ...entry, field: value ?? FILTER_FIELDS[0] }
                              : entry,
                          ),
                        )
                      }
                    />
                    <Select
                      aria-label={`Condition ${index + 1} operator`}
                      options={toOptions(FILTER_OPERATORS)}
                      value={condition.operator}
                      onChange={(value) =>
                        setConditions((current) =>
                          current.map((entry) =>
                            entry.id === condition.id
                              ? {
                                  ...entry,
                                  operator: value ?? FILTER_OPERATORS[0],
                                }
                              : entry,
                          ),
                        )
                      }
                    />
                    <input
                      type="text"
                      placeholder="مقدار"
                      aria-label={`Condition ${index + 1} value`}
                      className="py-1.5 px-2 rounded-lg text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={condition.value}
                      onChange={(event) =>
                        setConditions((current) =>
                          current.map((entry) =>
                            entry.id === condition.id
                              ? { ...entry, value: event.target.value }
                              : entry,
                          ),
                        )
                      }
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5 mt-2"
                onClick={() =>
                  setConditions((current) => [
                    ...current,
                    {
                      id: `C-${Date.now()}`,
                      field: FILTER_FIELDS[0],
                      operator: FILTER_OPERATORS[0],
                      value: "",
                    },
                  ])
                }
              >
                <i className="icon-plus text-[12px]" />
                Add condition
              </button>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                4. Visualization
              </h2>
              <div className="grid grid-cols-4 gap-2">
                {VISUALIZATIONS.map((option) => {
                  const active = visualization === option.label;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      className={
                        active
                          ? "rounded-lg p-2.5 text-center bg-[var(--color-primary-50)] [border:1.5px_solid_var(--color-primary-500)]"
                          : "rounded-lg p-2.5 text-center u-background-surface-sunken"
                      }
                      onClick={() => setVisualization(option.label)}
                    >
                      <i
                        className={`${option.icon} text-[16px] ${
                          active
                            ? "u-color-color-primary-600"
                            : "u-color-text-tertiary"
                        }`}
                      />
                      <span className="block text-[10px] font-semibold mt-1">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                5. Schedule
              </h2>
              <div className="flex items-center justify-between gap-2 text-[12.5px] mb-3">
                <span>Email this report automatically</span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <Select
                aria-label="زمان‌بندی"
                options={toOptions(SCHEDULES)}
                defaultValue={SCHEDULES[0]}
              />
            </div>
          </div>

          {/* ============ Live Preview ============ */}
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <h2 className="font-display font-bold text-[15px]">
                    Live Preview
                  </h2>
                  <p className="text-[11.5px] u-color-text-tertiary">
                    Sales Summary &middot; Last 30 days &middot; grouped by
                    Channel
                  </p>
                </div>
                <span className="badge-soft badge-info !text-[10.5px]">
                  Preview updates automatically
                </span>
              </div>
              <div className="mt-3">
                <Chart
                  options={builderPreviewChartOptions(palette)}
                  series={builderPreviewChartSeries}
                  type="bar"
                  height={240}
                />
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-4 pb-0">
                <h2 className="font-display font-bold text-[15px]">
                  Preview Data
                </h2>
              </div>
              <div className="overflow-x-auto scroll-thin p-4">
                <table className="data-table w-full min-w-[500px]">
                  <thead>
                    <tr>
                      <th scope="col">کانال</th>
                      <th scope="col">سفارش‌ها</th>
                      <th scope="col">درآمد</th>
                      <th scope="col">Avg. Order Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PREVIEW_ROWS.map((row) => (
                      <tr key={row.channel}>
                        <td className="font-medium">{row.channel}</td>
                        <td>{row.orders}</td>
                        <td className="font-semibold">{row.revenue}</td>
                        <td className="u-color-text-tertiary">{row.aov}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display font-bold text-[15px]">
                  Channel Contribution
                </h2>
                <span className="text-[11.5px] u-color-text-tertiary">
                  Share of total revenue
                </span>
              </div>
              <div className="space-y-3">
                {CHANNEL_CONTRIBUTION.map((row) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between text-[12px] mb-1">
                      <span className="font-medium">{row.label}</span>
                      <span className="u-color-text-tertiary">
                        {row.detail}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                      <div
                        className={`h-full rounded-full ${row.width} ${row.bar}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-4 pt-3.5 text-[11.5px] [border-top:1px_solid_var(--border-subtle)]">
                <span className="u-color-text-tertiary">
                  Peak day:{" "}
                  <span className="font-semibold text-[var(--text-primary)]">
                    Fri, Jul 25
                  </span>
                </span>
                <span className="u-color-text-tertiary">
                  Top rep:{" "}
                  <span className="font-semibold text-[var(--text-primary)]">
                    A. Kessler
                  </span>
                </span>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="px-5 pt-4 pb-2 flex items-center justify-between">
                <h2 className="text-[13.5px] font-semibold">
                  Saved Report Templates
                </h2>
                <span className="text-[11.5px] u-color-text-tertiary">
                  4 templates
                </span>
              </div>
              <ul className="divide-y divide-[var(--border-subtle)]">
                {SAVED_TEMPLATES.map((template) => (
                  <li
                    key={template.name}
                    className="flex items-center justify-between px-5 py-3"
                  >
                    <div>
                      <p className="text-[12.5px] font-semibold">
                        {template.name}
                      </p>
                      <p className="text-[11.5px] u-color-text-tertiary">
                        {template.meta}
                      </p>
                    </div>
                    <button type="button" className="btn btn-outline !text-[12px]">
                      <i className="icon-play text-[12px]" />
                      Run
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Report"
      />
    </>
  );
};

export default ReportBuilder;
