import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const EVENTS = [
  {
    badge: "badge-solid-danger",
    text: "James Miller's dinner expense rejected – over policy limit",
    meta: "Marco Diaz · Jul 10, 2026",
  },
  {
    badge: "badge-solid-success",
    text: "Owen Ng's Figma license expense reimbursed",
    meta: "System · Jul 15, 2026",
  },
  {
    badge: "badge-solid-info",
    text: "Aisha Rahman submitted flight expense for approval",
    meta: "Jul 19, 2026, 3:40 PM",
  },
];

const ExpenseActivityLog = () => {
  return (
    <>
      <Breadcrumb title="Expense Activity" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.expensesList} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Expense Activity</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Approval and reimbursement event log</p>
            </div>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]">
            <i className="icon-file-down text-[13px]" />
            Export Logs
          </button>
        </div>
        <div className="surface-card p-5">
          <div className="timeline-rail">
            {EVENTS.map((event, index) => (
              <div key={event.text} className={`relative ps-4${index < EVENTS.length - 1 ? " pb-4" : ""}`}>
                <span className={`timeline-dot ${event.badge}`} />
                <p className="text-[12.5px] font-semibold">{event.text}</p>
                <p className="text-[11px] u-color-text-tertiary">{event.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default ExpenseActivityLog;
