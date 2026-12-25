import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const DifferenceAnalysis = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.reconciliationExceptions}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Difference Analysis
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Bank fee with no ledger equivalent
            </p>
          </div>
        </div>
        <div className="surface-card p-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg p-4 u-background-surface-sunken">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                Bank Statement
              </p>
              <p className="text-[13px] font-semibold">Wire Transfer Fee</p>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Jul 19, 2026
              </p>
              <p className="text-[16px] font-bold mt-2">$45.00</p>
            </div>
            <div className="rounded-lg p-4 grid place-items-center text-center bg-[var(--color-danger-50)] border border-dashed [border-color:var(--color-danger-300)]">
              <div>
                <i className="icon-search-x text-[20px] u-color-color-danger-500" />
                <p className="text-[12px] font-semibold mt-1.5 u-color-color-danger-700">
                  No matching ledger entry
                </p>
              </div>
            </div>
          </div>
          <div className="text-center my-3">
            <i className="icon-scale text-[16px] u-color-text-tertiary" />
          </div>
          <div className="rounded-lg p-3 text-center text-[12.5px] font-semibold u-background-color-danger-50_color-color-danger-700">
            Difference: $45.00 unaccounted for
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Suggested Resolution
          </h2>
          <div className="flex items-center gap-2 p-3 rounded-lg text-[12.5px] mb-4 u-background-color-info-50_color-color-info-700">
            <i className="icon-info text-[14px]" />
            This looks like an unrecorded bank fee. Create a journal entry to
            account for it.
          </div>
          <Link
            to={all_routes.journalEntries}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Create Journal Entry for $45.00
          </Link>
        </div>
      </main>
    </>
  );
};

export default DifferenceAnalysis;
