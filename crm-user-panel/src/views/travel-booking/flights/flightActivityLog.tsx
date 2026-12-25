import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const FlightActivityLog = () => {
  return (
    <>
      <Breadcrumb title="Flight Activity" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.flightDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Flight Activity
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                DL 1842 · JFK → LHR
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]">
            <i className="icon-file-down text-[13px]" />
            Export Logs
          </button>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              inputId="flightLog1"
              options={[
                { value: "All Events", label: "All Events" },
                { value: "Status Changes", label: "Status Changes" },
                { value: "Crew", label: "Crew" },
                { value: "System", label: "System" },
              ]}
              defaultValue="All Events"
            />
          </div>
        </div>
        <div className="surface-card p-5">
          <div className="timeline-rail">
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-success" />
              <p className="text-[12.5px] font-semibold">
                Boarding pass issued to 212 passengers
              </p>
              <p className="text-[11px] u-color-text-tertiary">
                System · Jul 22, 2026, 7:10 PM
              </p>
            </div>
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-info" />
              <p className="text-[12.5px] font-semibold">
                Gate changed from B18 to B22
              </p>
              <p className="text-[11px] u-color-text-tertiary">
                Ops Team · Jul 20, 2026, 6:00 AM
              </p>
            </div>
            <div className="relative ps-4">
              <span className="timeline-dot badge-solid-neutral" />
              <p className="text-[12.5px] font-semibold">Flight scheduled</p>
              <p className="text-[11px] u-color-text-tertiary">
                Ops Team · Jun 1, 2026
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default FlightActivityLog;
