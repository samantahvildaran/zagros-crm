import AmountInput from "../../../components/amount-input/AmountInput";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CabAdd = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.cabsList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Add Cab Booking
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Create a new cab reservation
            </p>
          </div>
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
                    placeholder="e.g. Renee Foster"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cabAdd1">
                    Operator
                  </label>
                  <Select
                    inputId="cabAdd1"
                    options={[
                      { value: "Select operator", label: "Select operator" },
                      { value: "Uber", label: "Uber" },
                      { value: "Lyft", label: "Lyft" },
                      { value: "Ola", label: "Ola" },
                      { value: "Grab", label: "Grab" },
                      { value: "Local Fleet", label: "Local Fleet" },
                    ]}
                    defaultValue="Select operator"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. JFK Airport"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Drop-off Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Manhattan"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Pickup Date
                  </label>
                  <DatePicker />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Pickup Time
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full field-control pe-9"
                      data-provider="timepickr"
                      data-time-hrs="true"
                      placeholder="--:--"
                    />
                    <i className="icon-clock absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cabAdd2">
                    Vehicle Type
                  </label>
                  <Select
                    inputId="cabAdd2"
                    options={[
                      { value: "Select vehicle type", label: "Select vehicle type" },
                      { value: "Sedan", label: "Sedan" },
                      { value: "SUV", label: "SUV" },
                      { value: "Van", label: "Van" },
                      { value: "Luxury", label: "Luxury" },
                    ]}
                    defaultValue="Select vehicle type"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cabAdd3">
                    وضعیت
                  </label>
                  <Select
                    inputId="cabAdd3"
                    options={[
                      { value: "Requested", label: "Requested" },
                      { value: "En Route", label: "En Route" },
                      { value: "Completed", label: "Completed" },
                      { value: "Cancelled", label: "Cancelled" },
                    ]}
                    defaultValue="Requested"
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
                    placeholder="e.g. Marcus Diaz"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. NY-4821"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Fare (ریال)
                  </label>
                  <AmountInput
                    placeholder="0.0"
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
                    placeholder="0"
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
                    placeholder="+1 (415) 555-0198"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    placeholder="name@email.com"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    یادداشت‌ها
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any special instructions…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* ============ Sticky Action Footer ============ */}
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-end gap-2 max-w-[1400px] mx-auto">
          <Link
            to={all_routes.cabsList}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            Save Booking
          </button>
        </div>
      </div>
    </>
  );
};

export default CabAdd;
