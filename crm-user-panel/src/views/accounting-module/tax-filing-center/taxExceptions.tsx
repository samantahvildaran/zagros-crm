import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const TaxExceptions = () => {
  return (
    <>
      <Breadcrumb title="Tax Exceptions" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.taxFilingCenter} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Tax Exceptions</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Items flagged for review before filing</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="surface-card p-4 u-border-color-color-danger-200">
            <div className="flex items-start gap-3">
              <span className="icon-chip is-danger size-9 shrink-0">
                <i className="icon-triangle-alert text-[16px]" />
              </span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold">Missing tax ID for vendor "Northstar Supplies"</p>
                <p className="text-[12px] mt-1 u-color-text-tertiary">
                  3 invoices ($6,140 total) cannot be filed without a valid vendor tax ID on record.
                </p>
                <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5 mt-2.5">
                  Request Tax ID
                </button>
              </div>
            </div>
          </div>

          <div className="surface-card p-4 u-border-color-color-warning-200">
            <div className="flex items-start gap-3">
              <span className="icon-chip is-warning size-9 shrink-0">
                <i className="icon-triangle-alert text-[16px]" />
              </span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold">Rate mismatch on Germany VAT return</p>
                <p className="text-[12px] mt-1 u-color-text-tertiary">
                  2 line items were taxed at 19% but should use the reduced 7% rate for digital services.
                </p>
                <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5 mt-2.5">
                  Review Line Items
                </button>
              </div>
            </div>
          </div>

          <div className="surface-card p-4 u-border-color-color-warning-200">
            <div className="flex items-start gap-3">
              <span className="icon-chip is-warning size-9 shrink-0">
                <i className="icon-triangle-alert text-[16px]" />
              </span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold">Duplicate input tax credit claim detected</p>
                <p className="text-[12px] mt-1 u-color-text-tertiary">
                  Invoice INV-3280 appears to be claimed in both Q1 and Q2 GST filings.
                </p>
                <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5 mt-2.5">
                  Resolve Duplicate
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default TaxExceptions;
