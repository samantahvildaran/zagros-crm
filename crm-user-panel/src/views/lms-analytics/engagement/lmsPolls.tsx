import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const POLL_OPTIONS = [
  { label: "Server Components", pct: 62 },
  { label: "Suspense & Streaming", pct: 28 },
  { label: "State Machines", pct: 10 },
];

const LmsPolls = () => {
  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to={all_routes.lmsActivityFeed} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Polls</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Quick feedback from your learners</p>
          </div>
        </div>
        <Link to={all_routes.pollAdd} className="btn btn-primary !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          Create Poll
        </Link>
      </div>
      <div className="surface-card p-5">
        <p className="text-[13px] font-semibold mb-4">Which topic should we cover next in Advanced React?</p>
        <div className="space-y-2.5">
          {POLL_OPTIONS.map((option) => (
            <div key={option.label}>
              <div className="flex items-center justify-between text-[12.5px] mb-1">
                <span>{option.label}</span>
                <span className="font-semibold">{option.pct}%</span>
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full bg-[var(--color-primary-500)]" style={{ width: `${option.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] mt-3 u-color-text-tertiary">842 votes · Closes Jul 25, 2026</p>
      </div>
    </main>
  );
};

export default LmsPolls;
