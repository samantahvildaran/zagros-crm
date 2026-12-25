import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link } from "react-router-dom";
import ActionModal, {
  type ActionRequest,
} from "../../../components/modal/ActionModal";
import Select from "../../../components/select/Select";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const CruiseEdit = () => {
  const [actionRequest, setActionRequest] = useState<ActionRequest | null>(
    null,
  );

  return (
    <>
      <Breadcrumb title="Edit Cruise" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.cruiseDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Edit Cruise Sailing
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] u-color-color-success-500" />
                  Autosaved just now · RC 3041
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
                Sailing Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Sailing Number{" "}
                    <span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="RC 3041"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cruiseEdit1">
                    Cruise Line{" "}
                    <span className="u-color-color-danger-500">*</span>
                  </label>
                  <Select
                    inputId="cruiseEdit1"
                    options={[
                      { value: "Royal Caribbean", label: "Royal Caribbean" },
                      { value: "Carnival", label: "Carnival" },
                      { value: "Norwegian", label: "Norwegian" },
                      { value: "MSC Cruises", label: "MSC Cruises" },
                      { value: "Princess Cruises", label: "Princess Cruises" },
                    ]}
                    defaultValue="Royal Caribbean"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Departure Port
                  </label>
                  <input
                    type="text"
                    defaultValue="Miami"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Destination Port
                  </label>
                  <input
                    type="text"
                    defaultValue="Nassau"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Departure Date &amp; Time
                  </label>
                  <DatePicker
                    dateFormat="Y-m-d\TH:i"
                    enableTime
                    defaultValue="2026-07-25T16:00"
                    className="w-full field-control"
                    placeholder="انتخاب تاریخ و ساعت"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Return Date &amp; Time
                  </label>
                  <DatePicker
                    dateFormat="Y-m-d\TH:i"
                    enableTime
                    defaultValue="2026-07-29T08:00"
                    className="w-full field-control"
                    placeholder="انتخاب تاریخ و ساعت"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Ship
                  </label>
                  <input
                    type="text"
                    defaultValue="Symphony of the Seas"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cruiseEdit2">
                    وضعیت
                  </label>
                  <Select
                    inputId="cruiseEdit2"
                    options={[
                      { value: "On Schedule", label: "On Schedule" },
                      { value: "Delayed", label: "Delayed" },
                      { value: "Boarding", label: "Boarding" },
                      { value: "Cancelled", label: "Cancelled" },
                    ]}
                    defaultValue="On Schedule"
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">
                Cabins &amp; Capacity
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Booked Cabins
                  </label>
                  <input
                    type="number"
                    defaultValue={2180}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Total Cabins
                  </label>
                  <input
                    type="number"
                    defaultValue={2435}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cruiseEdit3">
                    Default Cabin Class
                  </label>
                  <Select
                    inputId="cruiseEdit3"
                    options={[
                      { value: "Interior", label: "Interior" },
                      { value: "Ocean View", label: "Ocean View" },
                      { value: "Balcony", label: "Balcony" },
                      { value: "Suite", label: "Suite" },
                    ]}
                    defaultValue="Balcony"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Starting Fare (ریال)
                  </label>
                  <AmountInput
                    defaultValue={899.0}
                    step="0.01"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Itinerary Notes
              </h2>
              <div className="space-y-3.5">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Ports of Call
                  </label>
                  <textarea
                    rows={3}
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue="Nassau, Perfect Day at CocoCay"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    یادداشت‌ها
                  </label>
                  <textarea
                    rows={3}
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue="Peak season sailing, expect high demand."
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
                title: "Cancel sailing?",
                message: "This action cannot be undone. Passengers will be notified.",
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
            Cancel Sailing
          </button>
          <div className="flex items-center gap-2">
            <Link
              to={all_routes.cruiseDetails}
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

export default CruiseEdit;
