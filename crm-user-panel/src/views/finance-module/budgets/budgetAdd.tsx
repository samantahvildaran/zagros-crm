import AmountInput from "../../../components/amount-input/AmountInput";
import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import Select from "../../../components/select/Select";
import Toast from "../../../components/toast/Toast";
import { useToast } from "../../../hooks/useToast";
import { all_routes } from "../../../routes/all_routes";

const DEPARTMENT_OPTIONS = ["Engineering", "Marketing", "Finance"].map((value) => ({ value, label: value }));
const APPROVER_OPTIONS = ["Amelia Hart · Finance Director", "David Kim · VP Engineering", "Renee Foster · COO"].map(
  (value) => ({ value, label: value }),
);
const PRIORITY_OPTIONS = ["Normal", "High", "Urgent"].map((value) => ({ value, label: value }));
const STEPS = ["Overview", "Allocation", "Approval"];
const DATE_OPTIONS = { dateFormat: "M j, Y" };

type LineItem = { id: number; name: string; amount: string };

const BudgetAdd = () => {
  const [step, setStep] = useState(1);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: 1, name: "", amount: "" },
    { id: 2, name: "", amount: "" },
  ]);
  const toast = useToast();

  const addLineItem = () =>
    setLineItems((current) => [
      ...current,
      { id: Math.max(0, ...current.map((item) => item.id)) + 1, name: "", amount: "" },
    ]);
  const removeLineItem = (id: number) =>
    setLineItems((current) => (current.length > 1 ? current.filter((item) => item.id !== id) : current));
  const updateLineItem = (id: number, patch: Partial<LineItem>) =>
    setLineItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const dotClass = (index: number) =>
    index + 1 <= step
      ? "grid place-items-center size-7 rounded-full text-[12px] font-bold bg-primary-solid"
      : "grid place-items-center size-7 rounded-full text-[12px] font-bold bg-sunken-text-tertiary";
  const labelClass = (index: number) => {
    const n = index + 1;
    if (n === step) return "text-[12.5px] font-semibold";
    if (n < step) return "text-[12.5px]";
    return "text-[12.5px] text-tertiary";
  };

  const nextClick = () => {
    if (step === 3) {
      toast.show("Budget submitted for approval");
      return;
    }
    setStep((current) => Math.min(3, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const backClick = () => {
    setStep((current) => Math.max(1, current - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Breadcrumb title="Add Budget" />
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.budgets} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Budget</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] text-success-500" />
                Autosaved 4s ago
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center">
          {STEPS.map((label, index) => (
            <Fragment key={label}>
              <div className="flex items-center gap-2">
                <span className={dotClass(index)}>{index + 1}</span>
                <span className={labelClass(index)}>{label}</span>
              </div>
              {index < STEPS.length - 1 && <div className="flex-1 h-px mx-3 u-background-border-default" />}
            </Fragment>
          ))}
        </div>

        {step === 1 && (
          <div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Budget Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Budget Name <span className="text-danger-500">*</span>
                  </label>
                  <input type="text" placeholder="e.g. Q4 Engineering Budget" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    واحد<span className="text-danger-500">*</span>
                  </label>
                  <Select aria-label="واحد" options={DEPARTMENT_OPTIONS} defaultValue="Engineering" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Total Amount (ریال) <span className="text-danger-500">*</span>
                  </label>
                  <AmountInput placeholder="$0.00" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    تاریخ شروع
                  </label>
                  <FlatpickrInput
                    placeholder="Oct 1, 2026"
                    className="w-full field-control"
                    options={DATE_OPTIONS}
                    value={startDate}
                    onChange={([selected]) => setStartDate(selected ?? null)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    تاریخ پایان
                  </label>
                  <FlatpickrInput
                    placeholder="Dec 31, 2026"
                    className="w-full field-control"
                    options={startDate ? { ...DATE_OPTIONS, minDate: startDate } : DATE_OPTIONS}
                    value={endDate}
                    onChange={([selected]) => setEndDate(selected ?? null)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="surface-card p-5 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Line Item Allocation</h2>
                <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5" onClick={addLineItem}>
                  <i className="icon-plus text-[12px]" />
                  Add Line Item
                </button>
              </div>
              <div className="space-y-3">
                {lineItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-2.5 p-3 rounded-lg bg-sunken">
                    <input
                      type="text"
                      placeholder="Line item name"
                      aria-label="Line item name"
                      className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                      value={item.name}
                      onChange={(event) => updateLineItem(item.id, { name: event.target.value })}
                    />
                    <AmountInput
                      placeholder="$0.00"
                      aria-label="Line item amount"
                      className="w-32 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                      value={item.amount}
                      onValueChange={(rawValue) => updateLineItem(item.id, { amount: rawValue })}
                    />
                    <button
                      type="button"
                      className="header-icon-btn !size-8 text-danger-600"
                      aria-label="حذف"
                      onClick={() => removeLineItem(item.id)}
                    >
                      <i className="icon-circle-minus text-[14px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Approval</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Approver <span className="text-danger-500">*</span>
                  </label>
                  <Select
                    aria-label="Approver"
                    options={APPROVER_OPTIONS}
                    defaultValue="Amelia Hart · Finance Director"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    اولویت
                  </label>
                  <Select aria-label="اولویت" options={PRIORITY_OPTIONS} defaultValue="Normal" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Notes for Approver
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Add any context the approver should know..."
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[880px] mx-auto">
          <Link to={all_routes.budgets} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button type="button" className="btn btn-outline !text-[12.5px]" onClick={backClick}>
                <i className="icon-arrow-left text-[13px]" />
                بازگشت
              </button>
            )}
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={nextClick}>
              {step === 3 ? (
                <>
                  <i className="icon-check text-[13px]" />
                  Submit Budget
                </>
              ) : (
                <>
                  ادامه
                  <i className="icon-arrow-right text-[13px]" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <Toast message={toast.message} />
    </>
  );
};

export default BudgetAdd;
