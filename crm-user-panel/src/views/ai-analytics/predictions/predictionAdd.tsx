import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const PredictionAdd = () => {
  return (
    <><>
  <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
    <div className="flex items-center gap-3 mb-4">
      <Link
        to={all_routes.predictionsList}
        className="header-icon-btn"
        aria-label="بازگشت"
      >
        <i className="icon-arrow-left text-[15px]" />
      </Link>
      <div>
        <h1 className="font-display font-bold text-[19px]">New Prediction</h1>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          Configure a new forecasting model
        </p>
      </div>
    </div>
    <form className="space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Prediction Type
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 select-card-group">
          <button
            type="button"
            className="select-card is-active p-3 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary"
            data-active-class="u-background-color-primary-50_border-1-5px-solid-color-primary"
            data-inactive-class="u-background-surface-sunken_border-1-5px-solid-transparent"
            data-icon-active-class="text-primary-600"
            data-icon-inactive-class="text-tertiary"
          >
            <i className="select-card-icon icon-user-round-x text-[16px] text-primary-600" />
            <span className="block text-[11px] font-semibold mt-1.5">
              Churn Risk
            </span>
          </button>
          <button
            type="button"
            className="select-card p-3 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent"
            data-active-class="u-background-color-primary-50_border-1-5px-solid-color-primary"
            data-inactive-class="u-background-surface-sunken_border-1-5px-solid-transparent"
            data-icon-active-class="text-primary-600"
            data-icon-inactive-class="text-tertiary"
          >
            <i className="select-card-icon icon-line-chart text-[16px] text-tertiary" />
            <span className="block text-[11px] font-semibold mt-1.5">
              درآمد
            </span>
          </button>
          <button
            type="button"
            className="select-card p-3 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent"
            data-active-class="u-background-color-primary-50_border-1-5px-solid-color-primary"
            data-inactive-class="u-background-surface-sunken_border-1-5px-solid-transparent"
            data-icon-active-class="text-primary-600"
            data-icon-inactive-class="text-tertiary"
          >
            <i className="select-card-icon icon-package text-[16px] text-tertiary" />
            <span className="block text-[11px] font-semibold mt-1.5">
              Demand
            </span>
          </button>
          <button
            type="button"
            className="select-card p-3 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent"
            data-active-class="u-background-color-primary-50_border-1-5px-solid-color-primary"
            data-inactive-class="u-background-surface-sunken_border-1-5px-solid-transparent"
            data-icon-active-class="text-primary-600"
            data-icon-inactive-class="text-tertiary"
          >
            <i className="select-card-icon icon-target text-[16px] text-tertiary" />
            <span className="block text-[11px] font-semibold mt-1.5">
              تبدیل
            </span>
          </button>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">Data Source</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Model Name
            </label>
            <input
              type="text"
              placeholder="e.g. Customer Churn Forecast"
              className="w-full field-control"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="predictions_predictionAdd_1">
              Training Dataset
            </label>
            <Select
              inputId="predictions_predictionAdd_1"
              options={[
                { value: "Customer Activity (18 months)", label: "Customer Activity (18 months)" },
                { value: "Support Tickets", label: "Support Tickets" },
              ]}
              defaultValue="Customer Activity (18 months)"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="predictions_predictionAdd_2">
              Update Frequency
            </label>
            <Select
              inputId="predictions_predictionAdd_2"
              options={[
                { value: "Daily", label: "Daily" },
                { value: "Weekly", label: "Weekly" },
              ]}
              defaultValue="Daily"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Alert Threshold
            </label>
            <input
              type="text"
              defaultValue="80%"
              className="w-full field-control"
            />
          </div>
        </div>
      </div>
    </form>
  </main>
  <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
    <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
      <Link
        to={all_routes.predictionsList}
        className="btn btn-outline !text-[12.5px] order-last ms-auto"
      >
        انصراف
      </Link>
      <button type="button" className="btn btn-primary !text-[12.5px]">
        <i className="icon-wand-sparkles text-[13px]" />
        Train Model
      </button>
    </div>
  </div>
</>
</>
  )
}

export default PredictionAdd