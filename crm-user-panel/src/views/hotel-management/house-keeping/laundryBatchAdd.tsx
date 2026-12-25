import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, {
  type PublishResult,
} from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const BATCH_TYPE_OPTIONS = ["Linen", "Guest Laundry", "Uniforms", "F&B Linen"].map(
  (value) => ({ value, label: value }),
);

const STAFF_OPTIONS = [
  "Unassigned",
  "Maria Gomez",
  "Daniel Osei",
  "Aisha Khan",
].map((value) => ({ value, label: value }));

const STATUS_OPTIONS = ["Pending Pickup", "In Wash", "Ready for Delivery"];

const LaundryBatchAdd = () => {
  const [batchType, setBatchType] = useState("Linen");
  const [count, setCount] = useState("");
  const [status, setStatus] = useState("Pending Pickup");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);

  const logBatch = () => {
    const trimmed = count.trim();
    const errors: string[] = [];
    if (!trimmed || isNaN(Number(trimmed)) || Number(trimmed) <= 0) {
      errors.push("A valid Item Count is required.");
    }
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: trimmed },
    );
  };

  const logAnother = () => {
    setResult(null);
    setBatchType("Linen");
    setCount("");
    setStatus("Pending Pickup");
    setFormKey((key) => key + 1);
  };

  return (
    <>
      <Breadcrumb title="Log Laundry Batch" />
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.laundry}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Log Laundry Batch
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Record a new linen or guest laundry batch
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Batch Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="batchId"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Batch ID
                  </label>
                  <input
                    type="text"
                    id="batchId"
                    defaultValue="LB-2026-0412"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    htmlFor="batchType"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Batch Type <span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select
                    inputId="batchType"
                    options={BATCH_TYPE_OPTIONS}
                    value={batchType}
                    onChange={(value) => setBatchType(value ?? "Linen")}
                  />
                </div>
                <div>
                  <label
                    htmlFor="batchSource"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Room / Source
                  </label>
                  <input
                    type="text"
                    id="batchSource"
                    placeholder="e.g. Room 214 or Housekeeping Store"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    htmlFor="batchCount"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Item Count <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="number"
                    id="batchCount"
                    placeholder="0"
                    className="w-full field-control"
                    value={count}
                    onChange={(event) => setCount(event.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="batchStaff"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Assigned Staff
                  </label>
                  <Select
                    inputId="batchStaff"
                    options={STAFF_OPTIONS}
                    defaultValue="Unassigned"
                  />
                </div>
                <div>
                  <label
                    htmlFor="batchReturn"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Expected Return
                  </label>
                  <DatePicker key={formKey} id="batchReturn" />
                </div>
              </div>
              <div className="mt-4">
                <label
                  htmlFor="batchNotes"
                  className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                >
                  یادداشت‌ها
                </label>
                <textarea
                  id="batchNotes"
                  rows={3}
                  placeholder="Special handling, stains, damages, etc.…"
                  className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                {STATUS_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="batchStatus"
                      className="u-accent-color-color-primary-600"
                      checked={status === option}
                      onChange={() => setStatus(option)}
                    />
                    <span className="text-[12.5px] font-medium">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                پیشنهادهای هوش مصنوعی
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Batches with an assigned staff member and expected return date are
                tracked 40% faster.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.laundry} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={logBatch}
            >
              <i className="icon-check text-[13px]" />
              Log Batch
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish logging this batch anytime."
        goLabel="Go to Laundry"
        goTo={all_routes.laundry}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={logAnother}
        successTitle="Batch logged"
        successMessage={(items) =>
          `A new ${batchType} batch of ${items} items has been logged.`
        }
        failTitle="Can't log batch yet"
        failMessage="Please fix the following before logging:"
        viewLabel="View Laundry"
        viewTo={all_routes.laundry}
        addAnotherLabel="Log Another"
      />
    </>
  );
};

export default LaundryBatchAdd;
