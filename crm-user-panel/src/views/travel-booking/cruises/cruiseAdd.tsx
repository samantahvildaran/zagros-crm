import AmountInput from "../../../components/amount-input/AmountInput";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const CruiseAdd = () => {
  return (
    <>
      <Breadcrumb title="Add Cruise" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.cruisesList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Add Cruise Sailing
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Schedule a new cruise sailing
            </p>
          </div>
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
                    placeholder="e.g. RC 3041"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cruiseAdd1">
                    Cruise Line{" "}
                    <span className="u-color-color-danger-500">*</span>
                  </label>
                  <Select
                    inputId="cruiseAdd1"
                    options={[
                      { value: "Select cruise line", label: "Select cruise line" },
                      { value: "Royal Caribbean", label: "Royal Caribbean" },
                      { value: "Carnival", label: "Carnival" },
                      { value: "Norwegian", label: "Norwegian" },
                      { value: "MSC Cruises", label: "MSC Cruises" },
                      { value: "Princess Cruises", label: "Princess Cruises" },
                    ]}
                    defaultValue="Select cruise line"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Departure Port
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Miami"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Destination Port
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Nassau"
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
                    placeholder="e.g. Symphony of the Seas"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cruiseAdd2">
                    وضعیت
                  </label>
                  <Select
                    inputId="cruiseAdd2"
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
                    placeholder="0"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Total Cabins
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cruiseAdd3">
                    Default Cabin Class
                  </label>
                  <Select
                    inputId="cruiseAdd3"
                    options={[
                      { value: "Select cabin class", label: "Select cabin class" },
                      { value: "Interior", label: "Interior" },
                      { value: "Ocean View", label: "Ocean View" },
                      { value: "Balcony", label: "Balcony" },
                      { value: "Suite", label: "Suite" },
                    ]}
                    defaultValue="Select cabin class"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Starting Fare (ریال)
                  </label>
                  <AmountInput
                    placeholder="0.0"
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
                    placeholder="e.g. Nassau, Perfect Day at CocoCay…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue=""
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    یادداشت‌ها
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any special notes…"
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
            to={all_routes.cruisesList}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            Save Sailing
          </button>
        </div>
      </div>
    </>
  );
};

export default CruiseAdd;
