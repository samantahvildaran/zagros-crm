import { useState } from "react";
import ConfirmDeleteModal from "../../../components/modal/ConfirmDeleteModal";
import type { DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";


const PredictionEdit = () => {
  const [pending, setPending] = useState<DeleteRequest | null>(null);

  return (
    <>
  <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
    <div className="flex items-center gap-3 mb-4">
      <Link
        to={all_routes.predictionDetails}
        className="header-icon-btn"
        aria-label="بازگشت"
      >
        <i className="icon-arrow-left text-[15px]" />
      </Link>
      <div>
        <h1 className="font-display font-bold text-[19px]">Edit Prediction</h1>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          Customer Churn Forecast
        </p>
      </div>
    </div>
    <form className="space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Model Parameters
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Model Name
            </label>
            <input
              type="text"
              defaultValue="Customer Churn Forecast"
              className="w-full field-control"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="predictions_predictionEdit_1">
              Update Frequency
            </label>
            <Select
              inputId="predictions_predictionEdit_1"
              options={[
                { value: "Daily", label: "Daily" },
                { value: "Weekly", label: "Weekly" },
              ]}
              defaultValue="Daily"
            />
          </div>
          <div className="sm:col-span-2">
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
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Signals Included
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            Login Frequency
          </label>
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            Support Ticket Volume
          </label>
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            Contract Renewal Date
          </label>
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            NPS Score
          </label>
        </div>
      </div>
      <div className="surface-card p-5 u-border-color-color-danger-200">
        <h2 className="font-display font-bold text-[14px] mb-1 u-color-color-danger-600">
          Danger Zone
        </h2>
        <p className="text-[12px] mb-3.5 u-color-text-tertiary">
          Deletes this model and stops all future predictions.
        </p>
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] u-color-color-danger-600_border-color-color-danger-300"
          onClick={() =>
            setPending({
              title: "Delete Model?",
              message:
                "This will delete this model and stop all future predictions. This action cannot be undone.",
              onConfirm: () => undefined,
            })
          }
        >
          <i className="icon-trash-2 text-[13px]" />
          Delete Model
        </button>
      </div>
    </form>
  </main>
  <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
    <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
      <Link
        to={all_routes.predictionDetails}
        className="btn btn-outline !text-[12.5px] order-last ms-auto"
      >
        انصراف
      </Link>
      <button type="button" className="btn btn-primary !text-[12.5px]">
        <i className="icon-check text-[13px]" />
        Save &amp; Retrain
      </button>
    </div>
  </div>
      <ConfirmDeleteModal request={pending} onClose={() => setPending(null)} />
</>

  )
}

export default PredictionEdit