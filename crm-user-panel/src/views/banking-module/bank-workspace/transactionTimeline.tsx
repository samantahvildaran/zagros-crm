import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { TRANSACTION_TIMELINE } from "./transactionTimelineData";

const TransactionTimeline = () => {
  return (
    <>
      <Breadcrumb title="Transaction Timeline" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.bankWorkspace} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Transaction Timeline</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Operating Account · ···· 4821</p>
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="timeline-rail">
            {TRANSACTION_TIMELINE.map((entry, index) => (
              <div
                key={entry.id}
                className={`relative ps-4${index < TRANSACTION_TIMELINE.length - 1 ? " pb-4" : ""}`}
              >
                <span className={entry.dotClassName} />
                <div className="flex items-center justify-between">
                  <p className="text-[12.5px] font-semibold">{entry.label}</p>
                  <span
                    className={`font-semibold text-[12.5px]${entry.amountColorClass ? ` ${entry.amountColorClass}` : ""}`}
                  >
                    {entry.amountDisplay}
                  </span>
                </div>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">{entry.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default TransactionTimeline;
