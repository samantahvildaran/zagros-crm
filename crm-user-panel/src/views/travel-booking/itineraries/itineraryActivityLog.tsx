import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const ItineraryActivityLog = () => {
  return (
    <>
        <Breadcrumb title="گزارش فعالیت" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.itineraryDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                گزارش فعالیت
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                London Business Itinerary
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]">
            <i className="icon-file-down text-[13px]" />
            Export Logs
          </button>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg text-[12px] font-semibold u-background-color-primary-600_color-fff"
            >
              همه
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg text-[12px] font-semibold u-background-surface-sunken_color-text-tertiary"
            >
              Edits
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg text-[12px] font-semibold u-background-surface-sunken_color-text-tertiary"
            >
              Sharing
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg text-[12px] font-semibold u-background-surface-sunken_color-text-tertiary"
            >
              اسناد
            </button>
          </div>
        </div>
        <div className="surface-card p-5">
          <div className="timeline-rail">
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-success" />
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold">
                  Itinerary marked as Finalized
                </p>
                <span className="text-[11px] u-color-text-tertiary">
                  Jul 12, 2026, 4:40 PM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                by Renee Foster
              </p>
            </div>
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-info" />
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold">
                  Priya Nair granted edit access
                </p>
                <span className="text-[11px] u-color-text-tertiary">
                  Jul 12, 2026, 2:05 PM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                by Renee Foster
              </p>
            </div>
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-primary" />
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold">
                  Uploaded Meeting_Agenda.pdf
                </p>
                <span className="text-[11px] u-color-text-tertiary">
                  Jul 14, 2026, 9:12 AM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                by Marcus Lee
              </p>
            </div>
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-warning" />
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold">
                  Day 2 activity rescheduled to 10:00 AM
                </p>
                <span className="text-[11px] u-color-text-tertiary">
                  Jul 13, 2026, 11:20 AM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                by Renee Foster
              </p>
            </div>
            <div className="relative ps-4">
              <span className="timeline-dot badge-solid-neutral" />
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold">Itinerary created</p>
                <span className="text-[11px] u-color-text-tertiary">
                  Jul 10, 2026, 3:00 PM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                by Renee Foster
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ItineraryActivityLog;
