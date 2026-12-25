import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

interface CleaningTask {
  bed: string;
  ward: string;
  detail: string;
  status: string;
  statusClass: string;
  iconChipClass: string;
  iconClass: string;
}

const CLEANING_TASKS: CleaningTask[] = [
  {
    bed: "Bed 304",
    ward: "Cardiology Ward",
    detail: "Discharge cleaning · Assigned to housekeeping team B",
    status: "In Progress",
    statusClass: "badge-soft badge-warning",
    iconChipClass: "icon-chip is-warning size-9",
    iconClass: "icon-spray-can text-[15px]",
  },
  {
    bed: "Bed 210",
    ward: "Pediatrics Ward",
    detail: "Terminal clean completed at 8:40 AM",
    status: "Ready",
    statusClass: "badge-soft badge-success",
    iconChipClass: "icon-chip is-success size-9",
    iconClass: "icon-check text-[15px]",
  },
];

const BedCleaning = () => {
  return (
    <>
      <Breadcrumb title="نظافت" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.floorLayout} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Cleaning Schedule</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">Bed turnover &amp; sanitation queue</p>
            </div>
          </div>
          <Link to={all_routes.cleaningLogAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Log Cleaning
          </Link>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="divide-y divide-[var(--border-subtle)]">
            {CLEANING_TASKS.map((task) => (
              <div key={task.bed} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <span className={task.iconChipClass}>
                    <i className={task.iconClass} />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      {task.bed} · {task.ward}
                    </p>
                    <p className="text-[11px] text-tertiary">{task.detail}</p>
                  </div>
                </div>
                <span className={task.statusClass}>{task.status}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default BedCleaning;
