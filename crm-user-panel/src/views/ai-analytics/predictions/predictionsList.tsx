import { useState } from "react";
import { useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import PredictionsFilterDrawer from "./predictionsFilterDrawer";
import { PREDICTION_FILTERS } from "./predictionsFilters";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const PredictionsList = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const filters = useFilterDrawer(PREDICTION_FILTERS);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[19px]">پیش‌بینی‌ها</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        12 active forecasting models
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <Link
        to={all_routes.predictionsExport}
        className="btn btn-outline !text-[12.5px]"
      >
        <i className="icon-download text-[13px]" />
        خروجی
      </Link>
      <Link to={all_routes.predictionAdd} className="btn btn-primary !text-[12.5px]">
        <i className="icon-plus text-[13px]" />
        New Prediction
      </Link>
    </div>
  </div>
  {/* ============ Stats ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="grid grid-cols-2 lg:grid-cols-4">
      <div className="p-4 border-e u-border-color-border-subtle">
        <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
          <i className="icon-brain-circuit text-[11px]" />
          Active Models
        </p>
        <p className="text-[19px] font-display font-bold mt-1">12</p>
      </div>
      <div className="p-4 lg:border-e u-border-color-border-subtle">
        <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
          <i className="icon-triangle-alert text-[11px]" />
          ریسک بالا
        </p>
        <p className="text-[19px] font-display font-bold mt-1 u-color-color-danger-600">
          3{" "}
          <span className="text-[11px] font-normal u-color-text-tertiary">
            forecasts
          </span>
        </p>
      </div>
      <div className="p-4 border-e u-border-color-border-subtle">
        <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
          <i className="icon-trending-up text-[11px]" />
          Growth Signals
        </p>
        <p className="text-[19px] font-display font-bold mt-1 u-color-color-success-600">
          5{" "}
          <span className="text-[11px] font-normal u-color-text-tertiary">
            forecasts
          </span>
        </p>
      </div>
      <div className="p-4">
        <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
          <i className="icon-gauge text-[11px]" />
          Avg. Confidence
        </p>
        <p className="text-[19px] font-display font-bold mt-1">87%</p>
      </div>
    </div>
  </div>
  {/* ============ AI Insight ============ */}
  <div className="ai-callout p-4 rounded-2xl relative overflow-hidden">
    <div className="absolute -top-8 -end-8 size-24 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
    <div className="flex items-start gap-3 relative">
      <span className="grid place-items-center size-8 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
        <i className="icon-sparkles text-[13px]" />
      </span>
      <p className="text-[12.5px]">
        <span className="font-semibold">Model health:</span> System Downtime
        Risk has the lowest confidence (78%) among active models — consider
        feeding it more recent incident data to sharpen its forecast.
      </p>
    </div>
  </div>
  <div className="surface-card p-3">
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="relative flex-1 min-w-[200px]">
        <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
        <input
          type="text"
          placeholder="Search predictions…"
          className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
        />
      </div>
      <Select
        inputId="predictions_predictionsList_1"
        options={[
          { value: "All Risk Levels", label: "All Risk Levels" },
          { value: "High Risk", label: "High Risk" },
          { value: "Attention", label: "Attention" },
          { value: "Steady", label: "Steady" },
          { value: "Growth", label: "Growth" },
        ]}
        defaultValue="All Risk Levels"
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
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-danger size-10">
            <i className="icon-user-round-x text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-danger">ریسک بالا</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Customer Churn Forecast
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          142 accounts at risk this month
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">89%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            GBM-v3.2
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            84K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            مشتریان
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">Updated 1h ago</p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-success size-10">
            <i className="icon-trending-up text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-success">رشد</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Revenue Forecast — Q3 2026
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Projected $4.2M
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">94%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            ARIMA-Prophet
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            312K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">درآمد</span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">Updated 3h ago</p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-warning size-10">
            <i className="icon-package text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-warning">Attention</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Inventory Demand Forecast
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          12 SKUs projected to stock out
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">86%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            XGBoost-v2
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            46K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            موجودی
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">Updated 5h ago</p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-info size-10">
            <i className="icon-target text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-info">Steady</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Lead Conversion Likelihood
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Scoring 1,840 active leads
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">91%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            LSTM-Net
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            128K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">سرنخ‌ها</span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">Updated 6h ago</p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-success size-10">
            <i className="icon-users text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-success">رشد</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Website Traffic Forecast
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Projected +18% next month
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">88%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            RandomForest-v4
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            96K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            عملیات
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated yesterday
        </p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-danger size-10">
            <i className="icon-triangle-alert text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-danger">ریسک بالا</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Employee Attrition Risk
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          8 employees flagged
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">82%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            GBM-v3.2
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            210K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            کارکنان
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated yesterday
        </p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-info size-10">
            <i className="icon-clock text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-info">Steady</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Support Ticket Volume Forecast
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          ~640 tickets projected next week
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">90%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            Prophet-Seasonal
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            58K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            عملیات
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated 2 days ago
        </p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-success size-10">
            <i className="icon-repeat text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-success">رشد</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Subscription Renewal Forecast
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Projected 96% renewal rate
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">93%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            XGBoost-v2
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            19K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">درآمد</span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated 2 days ago
        </p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-warning size-10">
            <i className="icon-credit-card text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-warning">Attention</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Payment Failure Risk
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          64 transactions flagged
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">84%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            LSTM-Net
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            164K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">درآمد</span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated 3 days ago
        </p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-danger size-10">
            <i className="icon-server-crash text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-danger">ریسک بالا</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          System Downtime Risk
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          3 clusters trending unstable
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">78%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            RandomForest-v4
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            72K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            عملیات
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated 3 days ago
        </p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-info size-10">
            <i className="icon-map-pin text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-info">Steady</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Regional Demand Distribution
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Balanced across 9 regions
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">87%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            ARIMA-Prophet
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            38K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            موجودی
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated 4 days ago
        </p>
      </div>
    </Link>
    <Link
      to={all_routes.predictionDetails}
      className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
    >
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="icon-chip is-success size-10">
            <i className="icon-star text-[17px] leading-none" />
          </span>
          <span className="badge-soft badge-success">رشد</span>
        </div>
        <p className="text-[13.5px] font-display font-bold mt-3">
          Customer Lifetime Value Uplift
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Projected +11% CLV growth
        </p>
        <div className="flex items-center justify-between mt-3 text-[10.5px] u-color-text-tertiary">
          <span>اطمینان</span>
          <span className="font-semibold text-[var(--text-primary)]">90%</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
          <span className="flex items-center gap-1">
            <i className="icon-cpu text-[10px]" />
            GBM-v3.2
          </span>
          <span className="flex items-center gap-1">
            <i className="icon-database text-[10px]" />
            145K pts
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="badge-soft badge-neutral !text-[10px]">
            مشتریان
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600">
            مشاهده
            <i className="icon-arrow-right text-[10px]" />
          </span>
        </div>
        <p className="text-[10px] mt-2 u-color-text-tertiary">
          Updated 5 days ago
        </p>
      </div>
    </Link>
  </div>
</main>
      <PredictionsFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        resultCount={5}
      />
</>
  )
}

export default PredictionsList