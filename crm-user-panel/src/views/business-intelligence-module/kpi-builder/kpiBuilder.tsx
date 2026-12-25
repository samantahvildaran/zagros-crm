import { useId, useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import Select from "../../../components/select/Select";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

// The KPI library; picking one names the new metric after it.
const LIBRARY = [
  { label: "Revenue", icon: "icon-dollar-sign", tone: "u-color-color-primary-600", metric: "Total Revenue" },
  { label: "Profit", icon: "icon-trending-up", tone: "u-color-color-success-600", metric: "Net Profit" },
  { label: "Cost", icon: "icon-receipt", tone: "u-color-color-warning-600", metric: "Operating Cost" },
  { label: "CSAT", icon: "icon-smile", tone: "u-color-color-info-600", metric: "Customer Satisfaction (CSAT)" },
  { label: "Churn", icon: "icon-user-x", tone: "u-color-color-danger-600", metric: "Customer Churn Rate" },
  { label: "Conversion", icon: "icon-target", tone: "u-color-color-accent-600", metric: "Conversion Rate" },
  { label: "Retention", icon: "icon-repeat-2", tone: "u-color-color-primary-600", metric: "Customer Retention Rate" },
  { label: "Productivity", icon: "icon-zap", tone: "u-color-color-neutral-600", metric: "Team Productivity" },
];

const VIZ = [
  { key: "gauge", icon: "icon-gauge", label: "Gauge chart" },
  { key: "trend", icon: "icon-trending-up", label: "Trend chart" },
  { key: "bar", icon: "icon-bar-chart-4", label: "Bar chart" },
  { key: "number", icon: "icon-hash", label: "Number" },
];

const DEFAULTS = { name: "Customer Retention Rate", target: "90%", warning: "75%", library: "Retention", viz: "gauge" };
// The preview's sample reading of the metric.
const SAMPLE_VALUE = 91.4;

const percent = (value: string) => parseFloat(value.replace(/[^0-9.-]/g, ""));

const KpiBuilder = () => {
  const id = useId();
  const [search, setSearch] = useState("");
  const [library, setLibrary] = useState(DEFAULTS.library);
  const [name, setName] = useState(DEFAULTS.name);
  const [target, setTarget] = useState(DEFAULTS.target);
  const [warning, setWarning] = useState(DEFAULTS.warning);
  const [viz, setViz] = useState(DEFAULTS.viz);
  const [saved, setSaved] = useState([
    { name: "Monthly Recurring Revenue", live: true },
    { name: "Cart Abandonment Rate", live: true },
    { name: "First Response Time", live: false },
  ]);
  const [savedCount, setSavedCount] = useState(12);
  const [showErrors, setShowErrors] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const [formKey, setFormKey] = useState(0);

  const query = search.trim().toLowerCase();
  const libraryItems = LIBRARY.filter((item) => !query || item.label.toLowerCase().includes(query));
  const targetValue = percent(target);
  const warningValue = percent(warning);
  const status =
    isNaN(targetValue) || SAMPLE_VALUE >= targetValue
      ? { tone: "badge-success", icon: "icon-arrow-up-right", label: "Above target" }
      : !isNaN(warningValue) && SAMPLE_VALUE >= warningValue
        ? { tone: "badge-warning", icon: "icon-minus", label: "Watch" }
        : { tone: "badge-danger", icon: "icon-arrow-down-right", label: "Below target" };

  const reset = () => {
    setLibrary(DEFAULTS.library);
    setName(DEFAULTS.name);
    setTarget(DEFAULTS.target);
    setWarning(DEFAULTS.warning);
    setViz(DEFAULTS.viz);
    setShowErrors(false);
    setFormKey((current) => current + 1);
  };

  const save = () => {
    const metric = name.trim();
    if (!metric) {
      setShowErrors(true);
      return;
    }
    setSaved((current) => [{ name: metric, live: true }, ...current.filter((item) => item.name !== metric)]);
    setSavedCount((current) => current + 1);
    setNotice({ title: "KPI saved", message: `"${metric}" is now live on your dashboards.` });
  };

  return (
    <>
      <Breadcrumb title="سازنده شاخص عملکرد" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">سازنده شاخص عملکرد</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Design, preview and publish custom performance metrics
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[180px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[13px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="جستجو در کتابخانهٔ شاخص‌ها…"
                aria-label="جستجو در کتابخانهٔ شاخص‌ها"
                className="ps-8 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>
        </div>

        {/* ============ Saved KPI Library ============ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {libraryItems.map((item) => (
            <div
              key={item.label}
              role="button"
              tabIndex={0}
              aria-pressed={library === item.label}
              className={`surface-card is-interactive p-3 text-center${
                library === item.label ? " border-[var(--color-primary-400)]" : ""
              }`}
              onClick={() => {
                setLibrary(item.label);
                setName(item.metric);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setLibrary(item.label);
                setName(item.metric);
              }}
            >
              <i className={`${item.icon} text-[16px] ${item.tone}`} />
              <p className="text-[11.5px] font-semibold mt-1.5">{item.label}</p>
            </div>
          ))}
          {!libraryItems.length && (
            <p className="col-span-full text-[12px] u-color-text-tertiary">No KPIs match "{search.trim()}".</p>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Builder Form ============ */}
          <div key={formKey} className="surface-card p-5 xl:col-span-8">
            <h2 className="font-display font-bold text-[15px] mb-4">شاخص سفارشی جدید</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={LABEL} htmlFor={`${id}-name`}>
                  Metric Name
                </label>
                <input
                  id={`${id}-name`}
                  type="text"
                  className={`w-full field-control${showErrors && !name.trim() ? " !border-danger-500" : ""}`}
                  aria-invalid={(showErrors && !name.trim()) || undefined}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={LABEL}>سازندهٔ فرمول</label>
                <div className="flex items-center gap-2 mt-1.5 p-3 rounded-lg font-mono text-[12px] u-background-surface-sunken_border-1px-solid-border-subtle">
                  <span className="badge-soft badge-primary">مشتریان حفظ‌شده</span>
                  <span className="u-color-text-tertiary">÷</span>
                  <span className="badge-soft badge-info">Total Customers (Start)</span>
                  <span className="u-color-text-tertiary">×</span>
                  <span className="badge-soft badge-neutral">100</span>
                </div>
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-source`}>
                  Data Source
                </label>
                <Select
                  inputId={`${id}-source`}
                  options={options(["Postgres – Orders DB", "Stripe API", "Shopify Webhook"])}
                  defaultValue="Postgres – Orders DB"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-aggregation`}>
                  Aggregation
                </label>
                <Select
                  inputId={`${id}-aggregation`}
                  options={options(["Average", "Sum", "Count", "Max"])}
                  defaultValue="Average"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-target`}>
                  Target Value
                </label>
                <input
                  id={`${id}-target`}
                  type="text"
                  className="w-full field-control"
                  value={target}
                  onChange={(event) => setTarget(event.target.value)}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-warning`}>
                  Warning Threshold
                </label>
                <input
                  id={`${id}-warning`}
                  type="text"
                  className="w-full field-control"
                  value={warning}
                  onChange={(event) => setWarning(event.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={LABEL}>قواعد رنگ</label>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="badge-soft badge-success">≥ 90% Healthy</span>
                  <span className="badge-soft badge-warning">75–89% Watch</span>
                  <span className="badge-soft badge-danger">{"<"} 75% Critical</span>
                </div>
              </div>
              <div>
                <label className={LABEL}>نمایش بصری</label>
                <div className="flex items-center gap-2 mt-1.5" role="radiogroup" aria-label="نمایش بصری">
                  {VIZ.map((option) => {
                    const active = viz === option.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={option.label}
                        className={`viz-type-btn header-icon-btn !size-9${
                          active ? " is-active u-background-color-primary-600_color-fff" : ""
                        }`}
                        onClick={() => setViz(option.key)}
                      >
                        <i className={`${option.icon} text-[15px]`} />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-refresh`}>
                  Refresh Frequency
                </label>
                <Select
                  inputId={`${id}-refresh`}
                  options={options(["Every hour", "Every 6 hours", "Daily", "Weekly"])}
                  defaultValue="Every hour"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-6 pt-4 border-t u-border-color-border-subtle">
              <button type="button" className="btn btn-primary !text-[12.5px]" onClick={save}>
                <i className="icon-check text-[13px]" />
                Save KPI
              </button>
              <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={reset}>
                انصراف
              </button>
            </div>
          </div>

          {/* ============ Live Preview Panel ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 u-color-text-tertiary">
                Metric Preview
              </p>
              <div className="p-4 rounded-xl u-background-surface-sunken">
                <p className="text-[11.5px] u-color-text-tertiary">{name.trim() || "Untitled metric"}</p>
                <p className="text-[26px] font-display font-bold mt-1">{SAMPLE_VALUE}%</p>
                <span className={`badge-soft ${status.tone} !text-[10.5px] mt-1.5`}>
                  <i className={`${status.icon} text-[9px]`} />
                  {status.label}
                </span>
              </div>
            </div>
            <div className="surface-card p-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 u-color-text-tertiary">
                Formula Validation
              </p>
              <div className="space-y-2">
                {["Syntax valid", "Data source reachable", "No circular dependency"].map((check) => (
                  <div key={check} className="flex items-center gap-2 text-[12px]">
                    <i className="icon-check-circle-2 text-[13px] u-color-color-success-500" />
                    {check}
                  </div>
                ))}
              </div>
            </div>
            <div className="surface-card p-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 u-color-text-tertiary">
                Saved KPIs ({savedCount})
              </p>
              <div className="space-y-2">
                {saved.slice(0, 3).map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-[12.5px]">
                    <span>{item.name}</span>
                    <span className={`badge-soft ${item.live ? "badge-success" : "badge-neutral"}`}>
                      {item.live ? "Live" : "Draft"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default KpiBuilder;
