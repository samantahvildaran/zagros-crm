import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { DocumentPreviewDrawer } from "./ledgerExplorerModal";

const LedgerDocuments = () => {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="اسناد" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.ledgerExplorer}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Ledger Documents</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Supporting evidence attached to journal entries
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-upload text-[13px]" />
            بارگذاری
          </button>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <aside className="xl:col-span-3" aria-label="Folders">
            <div className="surface-card p-4">
              <h2 className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 u-color-text-tertiary">
                Folders
              </h2>
              <div className="space-y-1">
                <button
                  type="button"
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12.5px] font-semibold u-background-color-primary-50_color-color-primary-700"
                >
                  <i className="icon-folder-open text-[13px]" />
                  All Documents<span className="ms-auto text-[11px]">148</span>
                </button>
                <button
                  type="button"
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12.5px] u-color-text-secondary"
                >
                  <i className="icon-folder text-[13px]" />
                  Bank Statements<span className="ms-auto text-[11px]">42</span>
                </button>
                <button
                  type="button"
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12.5px] u-color-text-secondary"
                >
                  <i className="icon-folder text-[13px]" />
                  Vendor Invoices<span className="ms-auto text-[11px]">86</span>
                </button>
                <button
                  type="button"
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12.5px] u-color-text-secondary"
                >
                  <i className="icon-folder text-[13px]" />
                  Payroll Records<span className="ms-auto text-[11px]">20</span>
                </button>
              </div>
            </div>
          </aside>
          <div className="xl:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div
                className="surface-card p-4 cursor-pointer"
                onClick={() => setPreviewOpen(true)}
              >
                <div className="flex items-start justify-between">
                  <span className="icon-chip is-danger size-10">
                    <i className="icon-file-text text-[17px]" />
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="گزینه‌های بیشتر"
                  >
                    <i className="icon-more-vertical text-[13px]" />
                  </button>
                </div>
                <p className="text-[12.5px] font-semibold mt-3">
                  Stripe_Payout_Jul21.pdf
                </p>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  Linked to JE-08421 · 1.1 MB
                </p>
              </div>
              <div
                className="surface-card p-4 cursor-pointer"
                onClick={() => setPreviewOpen(true)}
              >
                <div className="flex items-start justify-between">
                  <span className="icon-chip is-danger size-10">
                    <i className="icon-file-text text-[17px]" />
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="گزینه‌های بیشتر"
                  >
                    <i className="icon-more-vertical text-[13px]" />
                  </button>
                </div>
                <p className="text-[12.5px] font-semibold mt-3">
                  AWS_Invoice_June2026.pdf
                </p>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  Linked to JE-08420 · 640 KB
                </p>
              </div>
              <div
                className="surface-card p-4 cursor-pointer"
                onClick={() => setPreviewOpen(true)}
              >
                <div className="flex items-start justify-between">
                  <span className="icon-chip is-success size-10">
                    <i className="icon-file-spreadsheet text-[17px]" />
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="گزینه‌های بیشتر"
                  >
                    <i className="icon-more-vertical text-[13px]" />
                  </button>
                </div>
                <p className="text-[12.5px] font-semibold mt-3">
                  Payroll_Register_Jul15.xlsx
                </p>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  Linked to JE-08418 · 210 KB
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <DocumentPreviewDrawer open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </>
  );
};

export default LedgerDocuments;
