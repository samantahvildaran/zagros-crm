import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const TripActivityLog = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.tripDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Trip Activity
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                London Business Trip
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]">
            <i className="icon-file-down text-[13px]" />
            Export Logs
          </button>
        </div>
        <div className="surface-card p-5">
          <div className="timeline-rail">
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-success" />
              <p className="text-[12.5px] font-semibold">
                Flight DL 1842 booked
              </p>
              <p className="text-[11px] u-color-text-tertiary">
                Renee Foster · Jul 15, 2026
              </p>
            </div>
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-info" />
              <p className="text-[12.5px] font-semibold">
                Visa approval document uploaded
              </p>
              <p className="text-[11px] u-color-text-tertiary">
                Renee Foster · Jul 12, 2026
              </p>
            </div>
            <div className="relative ps-4">
              <span className="timeline-dot badge-solid-neutral" />
              <p className="text-[12.5px] font-semibold">Trip created</p>
              <p className="text-[11px] u-color-text-tertiary">
                Renee Foster · Jul 10, 2026
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default TripActivityLog;
