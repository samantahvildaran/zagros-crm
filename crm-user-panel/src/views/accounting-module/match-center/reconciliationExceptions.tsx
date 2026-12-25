import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ReconciliationExceptions = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.matchCenter}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Reconciliation Exceptions
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              12 unmatched items requiring investigation
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="surface-card p-4 u-border-color-color-danger-200">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <span className="icon-chip is-danger size-9 shrink-0">
                  <i className="icon-x text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">
                    Bank fee with no ledger equivalent
                  </p>
                  <p className="text-[12px] mt-1 u-color-text-tertiary">
                    A $45.00 wire transfer fee appears on the bank statement but
                    has no corresponding journal entry.
                  </p>
                </div>
              </div>
              <Link
                to={all_routes.differenceAnalysis}
                className="btn btn-outline !text-[11.5px] !py-1.5 shrink-0"
              >
                Investigate
              </Link>
            </div>
          </div>
          <div className="surface-card p-4 u-border-color-color-danger-200">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <span className="icon-chip is-danger size-9 shrink-0">
                  <i className="icon-x text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">
                    Duplicate deposit posted twice
                  </p>
                  <p className="text-[12px] mt-1 u-color-text-tertiary">
                    $4,200.00 from "Summit Retail Group" appears in the ledger
                    under both JE-08390 and JE-08405.
                  </p>
                </div>
              </div>
              <Link
                to={all_routes.differenceAnalysis}
                className="btn btn-outline !text-[11.5px] !py-1.5 shrink-0"
              >
                Investigate
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ReconciliationExceptions;
