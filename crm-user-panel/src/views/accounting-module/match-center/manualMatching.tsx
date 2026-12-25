import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { UNMATCHED_BANK_ITEMS, UNMATCHED_LEDGER_ENTRIES } from "./manualMatchingData";

const ManualMatching = () => {
  return (
    <>
      <Breadcrumb title="Manual Matching" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.matchCenter} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Manual Matching</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Select one item from each side to pair them
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-4 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14px]">Unmatched Bank Items</h2>
            </div>
            <div className="p-3 space-y-2">
              {UNMATCHED_BANK_ITEMS.map((item) => (
                <label
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${item.surfaceClass}`}
                >
                  <input
                    type="radio"
                    name="bank"
                    defaultChecked={item.defaultChecked}
                    className="size-4 u-accent-color-color-primary-600"
                  />
                  <span className="block flex-1">
                    <span className="block text-[12.5px] font-semibold">{item.label}</span>
                    <span className="block text-[11px] u-color-text-tertiary">{item.date}</span>
                  </span>
                  <span className="font-semibold text-[12.5px]">{item.amount}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-4 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14px]">Unmatched Ledger Entries</h2>
            </div>
            <div className="p-3 space-y-2">
              {UNMATCHED_LEDGER_ENTRIES.map((item) => (
                <label
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${item.surfaceClass}`}
                >
                  <input
                    type="radio"
                    name="ledger"
                    defaultChecked={item.defaultChecked}
                    className="size-4 u-accent-color-color-primary-600"
                  />
                  <span className="block flex-1">
                    <span className="block text-[12.5px] font-semibold">{item.label}</span>
                    <span className="block text-[11px] u-color-text-tertiary">{item.date}</span>
                  </span>
                  <span className="font-semibold text-[12.5px]">{item.amount}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-4 surface-card p-4 flex items-center justify-between u-border-color-color-primary-300">
          <p className="text-[12.5px] font-medium">
            Selected pair: <span className="font-bold u-color-color-success-600">Amounts match exactly</span>
          </p>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            Confirm Match
          </button>
        </div>
      </main>
    </>
  );
};

export default ManualMatching;
