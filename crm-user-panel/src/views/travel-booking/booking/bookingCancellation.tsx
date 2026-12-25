import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const BookingCancellation = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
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
              Cancel Booking
            </h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              BK-7712 · Renee Foster
            </p>
          </div>
        </div>
        <div className="surface-card p-5 u-border-color-color-danger-300">
          <div className="flex items-start gap-3">
            <i className="icon-alert-triangle text-[18px] text-warning-500" />
            <div>
              <h2 className="font-display font-bold text-[14px]">
                This action cannot be undone
              </h2>
              <p className="text-[12.5px] mt-1 text-secondary">
                Cancelling this booking will notify the guest and may incur a
                cancellation fee based on the airline's policy.
              </p>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Cancellation Details
          </h2>
          <div className="space-y-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="bookCancel1">
                دلیل
              </label>
              <Select
                inputId="bookCancel1"
                options={[
                  { value: "Change of plans", label: "Change of plans" },
                  { value: "Duplicate booking", label: "Duplicate booking" },
                  { value: "Airline cancelled flight", label: "Airline cancelled flight" },
                ]}
                defaultValue="Change of plans"
              />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-sunken">
              <span className="text-[12.5px]">Refund amount</span>
              <span className="text-[14px] font-semibold">
                $2,556.00{" "}
                <span className="text-[11px] font-normal text-tertiary">
                  (90% of $2,840)
                </span>
              </span>
            </div>
            <label className="flex items-center gap-2.5 text-[12.5px]">
              <input
                type="checkbox"
                className="size-4 rounded [accent-color:var(--color-danger-600)]"
              />
              I understand this cancellation is final
            </label>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2">
          <Link
            to={all_routes.bookingDetails}
            className="btn btn-outline !text-[12.5px]"
          >
            بازگشت
          </Link>
          <button
            type="button"
            className="btn !text-[12.5px] u-background-color-danger-600_color-fff"
          >
            <i className="icon-x text-[13px]" />
            Confirm Cancellation
          </button>
        </div>
      </main>
    </>
  );
};

export default BookingCancellation;
