import AmountInput from "../../../components/amount-input/AmountInput";
import { Fragment, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CATEGORY_OPTIONS = ["Travel", "Meals", "Software", "Office Supplies"].map(
  (value) => ({
    value,
    label: value,
  }),
);
const PROJECT_OPTIONS = [
  "Northwind POS Rollout",
  "Vantage Loyalty Platform",
  "None",
].map((value) => ({
  value,
  label: value,
}));
const STEPS = ["Expense Info", "Receipt", "Submit"];

const ExpenseAdd = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(1);
  const [maxUnlocked, setMaxUnlocked] = useState(1);
  const [category, setCategory] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [project, setProject] = useState("Northwind POS Rollout");
  const [date, setDate] = useState("");
  const total = STEPS.length;

  const goToStep = (n: number) => {
    if (n > maxUnlocked) return;
    setCurrent(n);
  };
  const next = () => {
    setCurrent((value) => {
      const nextValue = Math.min(total, value + 1);
      setMaxUnlocked((max) => Math.max(max, nextValue));
      return nextValue;
    });
  };
  const back = () => setCurrent((value) => Math.max(1, value - 1));

  const circleClass = (n: number) =>
    n === current || n < current
      ? "grid place-items-center size-7 rounded-full text-[12px] font-bold u-background-color-primary-600_color-fff"
      : "grid place-items-center size-7 rounded-full text-[12px] font-bold u-background-surface-sunken_color-text-tertiary";
  const labelClass = (n: number) => {
    if (n === current) return "text-[12.5px] font-semibold";
    if (n < current) return "text-[12.5px]";
    return "text-[12.5px] u-color-text-tertiary";
  };
  const lineClass = (n: number) =>
    n < current
      ? "flex-1 h-px mx-3 u-background-color-primary-500"
      : "flex-1 h-px mx-3 u-background-border-default";

  return (
    <>
      <Breadcrumb title="Add Expense" />
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.expensesList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Expense</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] u-color-color-success-500" />
                Autosaved just now
              </span>
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center">
            {STEPS.map((label, index) => {
              const n = index + 1;
              return (
                <Fragment key={label}>
                  <button
                    type="button"
                    className="flex items-center gap-2"
                    disabled={n > maxUnlocked}
                    onClick={() => goToStep(n)}
                  >
                    <span className={circleClass(n)}>
                      {n < current ? (
                        <i className="icon-check text-[12px]" />
                      ) : (
                        n
                      )}
                    </span>
                    <span className={labelClass(n)}>{label}</span>
                  </button>
                  {index < STEPS.length - 1 && <div className={lineClass(n)} />}
                </Fragment>
              );
            })}
          </div>

          {current === 1 && (
            <div>
              <div className="surface-card p-5 lg:p-6 space-y-5">
                <h2 className="font-display font-bold text-[14px]">
                  Expense Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      Category{" "}
                      <span className="u-color-color-danger-500">*</span>
                    </label>
                    <Select
                      aria-label="دسته‌بندی"
                      options={CATEGORY_OPTIONS}
                      placeholder="Select category…"
                      value={category}
                      onChange={(value) => setCategory(value)}
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      مبلغ (ریال)<span className="u-color-color-danger-500">*</span>
                    </label>
                    <AmountInput
                      placeholder="$0.00"
                      className="w-full field-control"
                      value={amount}
                      onValueChange={(rawValue) => setAmount(rawValue)}
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      Project
                    </label>
                    <Select
                      aria-label="Project"
                      options={PROJECT_OPTIONS}
                      value={project}
                      onChange={(value) =>
                        setProject(value ?? "Northwind POS Rollout")
                      }
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      Date Incurred
                    </label>
                    <input
                      type="text"
                      placeholder="Jul 19, 2026"
                      className="w-full field-control"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Justification
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Why was this expense incurred?"
                    className="w-full p-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                  <p className="text-[11px] mt-1 flex items-center gap-1 u-color-color-success-600">
                    <i className="icon-check-circle-2 text-[10px]" />
                    Within company travel policy
                  </p>
                </div>

                <label className="flex items-center gap-2.5 text-[12.5px]">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                  This is a reimbursable expense
                </label>
              </div>
            </div>
          )}

          {current === 2 && (
            <div>
              <div className="surface-card p-5 lg:p-6">
                <h2 className="font-display font-bold text-[14px] mb-4">
                  Receipt Upload
                </h2>
                <div className="flex items-center justify-center p-6 rounded-lg border-2 border-dashed text-center u-border-color-border-default">
                  <div>
                    <i className="icon-image-plus text-[22px] u-color-text-tertiary" />
                    <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                      Upload a photo or PDF of your receipt
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {current === 3 && (
            <div>
              <div className="surface-card p-5 lg:p-6 space-y-4">
                <h2 className="font-display font-bold text-[14px]">
                  Review &amp; Submit
                </h2>
                <p className="text-[12px] u-color-text-tertiary">
                  Confirm the details below, then submit this expense for
                  approval.
                </p>
                <div className="rounded-lg p-4 space-y-2.5 u-background-surface-sunken">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">دسته‌بندی</span>
                    <span className="font-semibold">{category || "—"}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">مبلغ</span>
                    <span className="font-semibold">{amount || "—"}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Project</span>
                    <span className="font-semibold">{project || "—"}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Date Incurred</span>
                    <span className="font-semibold">{date || "—"}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[880px] mx-auto">
          <Link
            to={all_routes.expensesList}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            {current !== 1 && (
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
                onClick={back}
              >
                <i className="icon-arrow-left text-[13px]" />
                بازگشت
              </button>
            )}
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            {current !== total && (
              <button
                type="button"
                className="btn btn-primary !text-[12.5px]"
                onClick={next}
              >
                بعدی
                <i className="icon-arrow-right text-[13px]" />
              </button>
            )}
            {current === total && (
              <button
                type="button"
                className="btn btn-primary !text-[12.5px]"
                onClick={() => navigate(all_routes.expensesList)}
              >
                <i className="icon-send text-[13px]" />
                Submit Expense
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpenseAdd;
