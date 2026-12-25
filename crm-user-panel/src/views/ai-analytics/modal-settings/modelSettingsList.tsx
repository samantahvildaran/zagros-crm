import { useState } from "react";
import { useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ModelSettingsFilterDrawer from "./modelSettingsFilterDrawer";
import { MODEL_FILTERS } from "./modelSettingsFilters";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";



const ModelSettingsList = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const filters = useFilterDrawer(MODEL_FILTERS);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[19px]">تنظیمات مدل</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        AI models powering insights, chat &amp; predictions
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <Link to={all_routes.modelApiKeys} className="btn btn-outline !text-[12.5px]">
        <i className="icon-key text-[13px]" />
        API Keys
      </Link>
      <Link
        to={all_routes.modelUsageLogs}
        className="btn btn-outline !text-[12.5px]"
      >
        <i className="icon-history text-[13px]" />
        گزارش مصرف
      </Link>
      <Link to={all_routes.modelAdd} className="btn btn-primary !text-[12.5px]">
        <i className="icon-plus text-[13px]" />
        Add Model
      </Link>
    </div>
  </div>
  {/* ============ Stats ============ */}
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div className="surface-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white model-settings-icon-primary">
          <i className="icon-cpu text-[17px]" />
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary">Active Models</p>
      <p className="text-[22px] font-display font-bold mt-1 leading-none">
        6{" "}
        <span className="text-[12px] font-normal u-color-text-tertiary">
          of 10
        </span>
      </p>
      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken mt-3">
        <div className="h-full rounded-full w-[60%] bg-[var(--color-primary-500)]" />
      </div>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white model-settings-icon-info">
          <i className="icon-activity text-[17px]" />
        </span>
        <span className="badge-soft badge-success !text-[10.5px]">
          <i className="icon-arrow-up-right text-[9px]" />
          12.4%
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary">Requests Today</p>
      <p className="text-[22px] font-display font-bold mt-1 leading-none">
        18.4K
      </p>
      <svg
        viewBox="0 0 100 28"
        preserveAspectRatio="none"
        className="w-full h-7 mt-3"
      >
        <polyline
          points="0,22 14,19 28,21 42,13 56,16 70,7 84,9 100,3"
          fill="none"
          stroke="var(--color-info-500)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white model-settings-icon-success">
          <i className="icon-timer text-[17px]" />
        </span>
        <span className="badge-soft badge-success !text-[10.5px]">
          <i className="icon-arrow-down-right text-[9px]" />
          6.2%
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary">Avg. Latency</p>
      <p className="text-[22px] font-display font-bold mt-1 leading-none">
        840ms
      </p>
      <svg
        viewBox="0 0 100 28"
        preserveAspectRatio="none"
        className="w-full h-7 mt-3"
      >
        <polyline
          points="0,6 14,10 28,9 42,14 56,12 70,18 84,16 100,22"
          fill="none"
          stroke="var(--color-success-500)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white model-settings-icon-warning">
          <i className="icon-dollar-sign text-[17px]" />
        </span>
        <span className="badge-soft badge-warning !text-[10.5px]">
          <i className="icon-arrow-up-right text-[9px]" />
          8.1%
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary">Cost This Month</p>
      <p className="text-[22px] font-display font-bold mt-1 leading-none">
        $3,020
      </p>
      <svg
        viewBox="0 0 100 28"
        preserveAspectRatio="none"
        className="w-full h-7 mt-3"
      >
        <polyline
          points="0,20 14,21 28,16 42,18 56,11 70,14 84,6 100,8"
          fill="none"
          stroke="var(--color-warning-500)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  </div>
  <div className="surface-card p-3">
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="relative flex-1 min-w-[200px]">
        <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
        <input
          type="text"
          placeholder="Search models…"
          className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
        />
      </div>
      <Select
        inputId="modalsettings_modelSettingsList_1"
        options={[
          { value: "All Statuses", label: "All Statuses" },
          { value: "Active", label: "Active" },
          { value: "Testing", label: "Testing" },
          { value: "Disabled", label: "Disabled" },
        ]}
        defaultValue="All Statuses"
      />
      <button
        type="button"
        className="btn btn-outline !text-[12.5px]"
        onClick={() => setFilterOpen(true)}
      >
        <i className="icon-sliders-horizontal text-[13px]" />
        فیلترها
        <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
          2
        </span>
      </button>
    </div>
  </div>
  {/* ============ Model Roster ============ */}
  <div className="space-y-5">
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary px-1">
        Conversational AI
      </p>
      <div className="surface-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-primary size-10 shrink-0">
              <i className="icon-cpu text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Claude Sonnet 5
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                claude-sonnet-5 · Chatbot, Insights
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">12.4K</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">780ms</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$820</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-success">فعال</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-primary size-10 shrink-0">
              <i className="icon-cpu text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Claude Opus 4.5
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                claude-opus-4-5 · Deep Reasoning
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">2.1K</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">1.4s</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$1,240</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-success">فعال</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-warning size-10 shrink-0">
              <i className="icon-cpu text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Claude Haiku 4.5
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                claude-haiku-4-5 · Quick replies
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">3.8K</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">220ms</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$80</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-success">فعال</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary px-1">
        Predictive &amp; Risk Models
      </p>
      <div className="surface-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-info size-10 shrink-0">
              <i className="icon-brain-circuit text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Prediction Engine v3
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                pred-engine-3.1 · Predictions
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">640</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">1.1s</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$340</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-success">فعال</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4 u-box-shadow-0-0-0-1px-var-color-warning-200">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-danger size-10 shrink-0">
              <i className="icon-shield-alert text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Fraud Detection Model
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                fraud-detect-2.0 · Risk Scoring
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">980</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">640ms</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$210</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-warning">Testing</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4 u-box-shadow-0-0-0-1px-var-color-danger-200">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-warning size-10 shrink-0">
              <i className="icon-alert-triangle text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Anomaly Detector
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                anomaly-v1.4 · Ops Monitoring
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">210</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">—</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$60</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-danger">
              <i className="icon-alert-triangle text-[9px]" />
              خطا
            </span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4 u-opacity-0-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="grid place-items-center size-10 rounded-lg shrink-0 u-background-surface-sunken_color-text-tertiary">
              <i className="icon-cpu text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Legacy Forecast Model
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                forecast-v1 · Not in use
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">0</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">—</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$0</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-neutral">Disabled</span>
            <label className="toggle-switch">
              <input type="checkbox" className="model-toggle" />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary px-1">
        Specialized Models
      </p>
      <div className="surface-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-success size-10 shrink-0">
              <i className="icon-message-square-text text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Sentiment Analyzer
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                sentiment-v2 · Support Tickets
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">420</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">310ms</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$120</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-success">فعال</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="icon-chip is-info size-10 shrink-0">
              <i className="icon-languages text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Translation Engine
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                translate-core-4 · Localization
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">310</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">460ms</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$150</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-success">فعال</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                defaultChecked
                className="model-toggle"
              />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link
                  to={all_routes.modelUsageLogs}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-history text-[13px]" />
                  گزارش مصرف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4 u-opacity-0-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <span className="grid place-items-center size-10 rounded-lg shrink-0 u-background-surface-sunken_color-text-tertiary">
              <i className="icon-image text-[16px]" />
            </span>
            <div className="min-w-0">
              <Link
                to={all_routes.modelDetails}
                className="text-[13px] font-semibold hover:underline block truncate"
              >
                Image Recognition v1
              </Link>
              <p className="text-[11px] u-color-text-tertiary truncate">
                image-rec-1 · Not in use
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-center">
            <div>
              <p className="text-[13px] font-display font-bold">0</p>
              <p className="text-[10px] u-color-text-tertiary">درخواست‌ها</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">—</p>
              <p className="text-[10px] u-color-text-tertiary">تأخیر</p>
            </div>
            <div>
              <p className="text-[13px] font-display font-bold">$0</p>
              <p className="text-[10px] u-color-text-tertiary">ماهانه</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto shrink-0">
            <span className="badge-soft badge-neutral">Disabled</span>
            <label className="toggle-switch">
              <input type="checkbox" className="model-toggle" />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[14px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link
                  to={all_routes.modelDetails}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-eye text-[13px]" />
                  مشاهده جزئیات
                </Link>
                <Link
                  to={all_routes.modelEdit}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>
      <ModelSettingsFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        resultCount={7}
      />
</>
  )
}

export default ModelSettingsList