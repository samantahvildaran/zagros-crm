import AmountInput from "../../../components/amount-input/AmountInput";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const BookingEdit = () => {
  return (
    <>
      <>
        <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                to={all_routes.bookingDetails}
                className="header-icon-btn"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[15px]" />
              </Link>
              <div>
                <h1 className="font-display font-bold text-[19px]">
                  Edit Booking · BK-7712
                </h1>
                <p className="text-[12px] mt-0.5 text-tertiary">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-check text-[11px] text-success-500" />
                    Autosaved 3s ago · Version 2
                  </span>
                </p>
              </div>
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
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                      Guest Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Renee Foster"
                      className="w-full field-control"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="bookEdit1">
                      وضعیت
                    </label>
                    <Select
                      inputId="bookEdit1"
                      options={[
                        { value: "Confirmed", label: "Confirmed" },
                        { value: "Pending", label: "Pending" },
                        { value: "Cancelled", label: "Cancelled" },
                      ]}
                      defaultValue="Confirmed"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                      Seat
                    </label>
                    <input
                      type="text"
                      defaultValue="4A"
                      className="w-full field-control"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                      مبلغ (ریال)
                    </label>
                    <AmountInput
                      defaultValue="$2,840"
                      className="w-full field-control"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="xl:col-span-4 space-y-4">
              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-3.5">
                  تاریخچه نسخه‌ها
                </h2>
                <div className="timeline-rail">
                  <div className="relative ps-4 pb-4">
                    <span className="timeline-dot badge-solid-primary" />
                    <p className="text-[12.5px] font-semibold">
                      Version 2 (current)
                    </p>
                    <p className="text-[11px] text-tertiary">
                      Renee Foster · Jul 20, 2026
                    </p>
                  </div>
                  <div className="relative ps-4">
                    <span className="timeline-dot badge-solid-neutral" />
                    <p className="text-[12.5px] font-semibold">
                      Booking created
                    </p>
                    <p className="text-[11px] text-tertiary">Jul 15, 2026</p>
                    <button
                      type="button"
                      className="text-[11px] font-semibold mt-1 text-primary-600"
                    >
                      <i className="icon-rotate-ccw text-[10px]" /> Restore this
                      version
                    </button>
                  </div>
                </div>
              </div>
              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-3.5">
                  گزارش ممیزی
                </h2>
                <p className="text-[12px]">
                  <span className="font-semibold">Seat</span> changed from 12C
                  to 4A
                </p>
                <p className="text-[11px] mt-1 text-tertiary">
                  By Renee Foster · Jul 20, 2026
                </p>
              </div>
            </div>
          </div>
        </main>
        <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
          <div className="flex items-center justify-between max-w-[1400px] mx-auto">
            <Link
              to={all_routes.bookingCancellation}
              className="btn btn-ghost !text-[12.5px] text-danger-600"
            >
              <i className="icon-x text-[13px]" />
              Cancel Booking
            </Link>
            <div className="flex items-center gap-2">
              <button type="button" className="btn btn-outline !text-[12.5px]">
                <i className="icon-save text-[13px]" />
                ذخیره پیش‌نویس
              </button>
              <button type="button" className="btn btn-primary !text-[12.5px]">
                <i className="icon-check text-[13px]" />
                ذخیره تغییرات
              </button>
            </div>
          </div>
        </div>
      </>
    </>
  );
};

export default BookingEdit;
