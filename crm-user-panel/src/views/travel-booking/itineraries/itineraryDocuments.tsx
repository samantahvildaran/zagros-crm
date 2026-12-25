import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const ItineraryDocuments = () => {
  return (
    <>
      <Breadcrumb title="اسناد" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.itineraryDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">اسناد</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                London Business Itinerary · 6 files
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-upload text-[13px]" />
            Upload Document
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="surface-card p-4">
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
              Flight_Confirmations.pdf
            </p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">
              1.2 MB · Jul 10, 2026
            </p>
          </div>
          <div className="surface-card p-4">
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
              Hotel_Voucher_Savoy.pdf
            </p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">
              640 KB · Jul 11, 2026
            </p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <span className="icon-chip is-info size-10">
                <i className="icon-image text-[17px]" />
              </span>
              <button
                type="button"
                className="header-icon-btn !size-7"
                aria-label="گزینه‌های بیشتر"
              >
                <i className="icon-more-vertical text-[13px]" />
              </button>
            </div>
            <p className="text-[12.5px] font-semibold mt-3">Venue_Map.png</p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">
              340 KB · Jul 12, 2026
            </p>
          </div>
          <div className="surface-card p-4">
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
              Expense_Tracker.xlsx
            </p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">
              88 KB · Jul 13, 2026
            </p>
          </div>
          <div className="surface-card p-4">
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
              Meeting_Agenda.pdf
            </p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">
              210 KB · Jul 14, 2026
            </p>
          </div>
          <label className="surface-card p-4 grid place-items-center text-center cursor-pointer u-border-style-dashed">
            <span className="block">
              <i className="icon-upload-cloud text-[22px] u-color-text-tertiary" />
              <span className="block text-[12px] font-semibold mt-2">
                Drop files here
              </span>
              <span className="block text-[11px] u-color-text-tertiary">
                or click to browse
              </span>
            </span>
          </label>
        </div>
      </main>
    </>
  );
};

export default ItineraryDocuments;
