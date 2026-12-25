import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import { Link } from "react-router-dom";
import ActionModal, {
  type ActionRequest,
} from "../../../components/modal/ActionModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CabEdits = () => {
  const [actionRequest, setActionRequest] = useState<ActionRequest | null>(
    null,
  );

  return (
    <>
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.cabDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Edit Cab Booking
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] u-color-color-success-500" />
                  Autosaved just now · CB 5021
                </span>
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-lock text-[9px]" />
            Editing · changes tracked
          </span>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">
                Booking Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Rider Name{" "}
                    <span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="Renee Foster"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cabEdit1">
                    Operator
                  </label>
                  <Select
                    inputId="cabEdit1"
                    options={[
                      { value: "Uber", label: "Uber" },
                      { value: "Lyft", label: "Lyft" },
                      { value: "Ola", label: "Ola" },
                      { value: "Grab", label: "Grab" },
                      { value: "Local Fleet", label: "Local Fleet" },
                    ]}
                    defaultValue="Lyft"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    defaultValue="JFK Airport"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Drop-off Location
                  </label>
                  <input
                    type="text"
                    defaultValue="Manhattan"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Pickup Date
                  </label>
                  <DatePicker defaultValue="22-07-2026" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Pickup Time
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="18:20"
                      className="w-full field-control pe-9"
                      data-provider="timepickr"
                      data-time-hrs="true"
                      placeholder="--:--"
                    />
                    <i className="icon-clock absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cabEdit2">
                    Vehicle Type
                  </label>
                  <Select
                    inputId="cabEdit2"
                    options={[
                      { value: "Sedan", label: "Sedan" },
                      { value: "SUV", label: "SUV" },
                      { value: "Van", label: "Van" },
                      { value: "Luxury", label: "Luxury" },
                    ]}
                    defaultValue="Sedan"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cabEdit3">
                    وضعیت
                  </label>
                  <Select
                    inputId="cabEdit3"
                    options={[
                      { value: "Requested", label: "Requested" },
                      { value: "En Route", label: "En Route" },
                      { value: "Completed", label: "Completed" },
                      { value: "Cancelled", label: "Cancelled" },
                    ]}
                    defaultValue="En Route"
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">
                Driver &amp; Fare
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Driver Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Marcus Diaz"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    defaultValue="NY-4821"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Fare (ریال)
                  </label>
                  <AmountInput
                    defaultValue="48.20"
                    step="0.01"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Distance (mi)
                  </label>
                  <input
                    type="number"
                    defaultValue={17}
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Rider Contact
              </h2>
              <div className="space-y-3.5">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تلفن
                  </label>
                  <input
                    type="text"
                    defaultValue="+1 (415) 555-0198"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    defaultValue="renee.foster@email.com"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    یادداشت‌ها
                  </label>
                  <textarea
                    rows={3}
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue="Rider requested a child seat."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* ============ Sticky Action Footer ============ */}
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button
            type="button"
            className="btn btn-ghost !text-[12.5px] u-color-color-danger-600"
            onClick={() =>
              setActionRequest({
                title: "Cancel booking?",
                message: "This action cannot be undone. The rider will be notified.",
                icon: "icon-x-circle",
                bg: "var(--color-danger-100)",
                color: "var(--color-danger-700)",
                confirmBg: "var(--color-danger-600)",
                confirmLabel: "Cancel",
                onConfirm: () => undefined,
              })
            }
          >
            <i className="icon-x-circle text-[13px]" />
            Cancel Booking
          </button>
          <div className="flex items-center gap-2">
            <Link
              to={all_routes.cabDetails}
              className="btn btn-outline !text-[12.5px] order-last ms-auto"
            >
              انصراف
            </Link>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-check text-[13px]" />
              ذخیره تغییرات
            </button>
          </div>
        </div>
      </div>
      <ActionModal
        request={actionRequest}
        onClose={() => setActionRequest(null)}
      />
    </>
  );
};

export default CabEdits;
