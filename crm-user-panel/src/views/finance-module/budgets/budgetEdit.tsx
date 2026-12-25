import AmountInput from "../../../components/amount-input/AmountInput";
import { useRowList } from "../../../hooks/useRowList";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const INITIAL_LINE_ITEMS = [
  ["Cloud Infrastructure", "$180,000"],
  ["Contractor Fees", "$220,000"],
];

const BudgetEdit = () => {
  const rows = useRowList(2);
  return (
    <>
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.budgetDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Edit Budget · Q3 Engineering
              </h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] text-success-500" />
                  Autosaved 8s ago · Revision 3
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">
                Budget Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Budget Name
                  </label>{" "}
                  <input
                    type="text"
                    className="w-full field-control"
                    defaultValue="Q3 Engineering Budget"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Total Amount (ریال)
                  </label>{" "}
                  <AmountInput
                    className="w-full field-control"
                    defaultValue="$480,000"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary"
                    htmlFor="budgetEdit_1"
                  >
                    وضعیت
                  </label>{" "}
                  <Select
                    inputId="budgetEdit_1"
                    options={[
                      { value: "Approved", label: "Approved" },
                      { value: "Pending Approval", label: "Pending Approval" },
                    ]}
                    defaultValue="Approved"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between mb-1 pt-3 border-t border-color-subtle">
                <h3 className="font-display font-bold text-[13px]">
                  ردیف‌های بودجه
                </h3>
                <button
                  type="button"
                  onClick={rows.add}
                  className="btn btn-outline !text-[11.5px] !py-1.5"
                >
                  <i className="icon-plus text-[12px]" />
                  افزودن
                </button>
              </div>
              <div className="space-y-2.5">
                {rows.ids.map((id) => (
                  <div
                    key={id}
                    className="flex items-center gap-2.5 p-3 rounded-lg bg-sunken"
                  >
                    <input
                      type="text"
                      className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                      defaultValue={INITIAL_LINE_ITEMS[id]?.[0]}
                    />{" "}
                    <input
                      type="text"
                      className="w-32 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                      defaultValue={INITIAL_LINE_ITEMS[id]?.[1]}
                    />
                    <button
                      type="button"
                      className="header-icon-btn !size-8 text-danger-600"
                      onClick={() => rows.remove(id)}
                      aria-label="حذف"
                    >
                      <i className="icon-circle-minus text-[14px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Revision History
              </h2>
              <div className="timeline-rail">
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-primary" />
                  <p className="text-[12.5px] font-semibold">
                    Revision 3 (current)
                  </p>
                  <p className="text-[11px] text-tertiary">
                    Aisha Rahman · Jul 20, 2026
                  </p>
                </div>
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-success" />
                  <p className="text-[12.5px] font-semibold">
                    Approved by Amelia Hart
                  </p>
                  <p className="text-[11px] text-tertiary">Jul 2, 2026</p>
                  <button
                    type="button"
                    className="text-[11px] font-semibold mt-1 text-primary-600"
                  >
                    <i className="icon-rotate-ccw text-[10px]" />
                    {" Restore this version"}
                  </button>
                </div>
                <div className="relative ps-4">
                  <span className="timeline-dot badge-solid-neutral" />
                  <p className="text-[12.5px] font-semibold">Budget created</p>
                  <p className="text-[11px] text-tertiary">Jun 20, 2026</p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                ردپای ممیزی
              </h2>
              <p className="text-[12px]">
                <span className="font-semibold">Cloud Infrastructure</span>
                {" increased from $140,000 to $180,000"}
              </p>
              <p className="text-[11px] mt-1 text-tertiary">
                By Aisha Rahman · Jun 28, 2026
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button type="button" className="btn btn-ghost !text-[12.5px]">
            <i className="icon-git-branch-plus text-[13px]" />
            Submit for Re-approval
          </button>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>{" "}
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-check text-[13px]" />
              ذخیره تغییرات
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BudgetEdit;
