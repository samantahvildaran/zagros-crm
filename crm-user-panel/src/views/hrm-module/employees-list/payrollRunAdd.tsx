import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWizard } from "../../../hooks/useWizard";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const PayrollRunAdd = () => {
  const navigate = useNavigate();
  const wizard = useWizard(3, () => navigate(all_routes.payrollList));
  const [period, setPeriod] = useState("July 2026 (1–31)");
  const [payDate, setPayDate] = useState("31-07-2026");
  const [departments, setDepartments] = useState(
    "All Departments (248 employees)",
  );

  return (
    <>
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={all_routes.payrollList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Run Payroll</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Process pay for the current cycle
            </p>
          </div>
        </div>
        {/* ============ Step Indicator ============ */}
        <div className="flex items-center mb-5">
          <button
            type="button"
            className="flex items-center gap-2 wizard-step-nav"
            onClick={() => wizard.goToStep(1)}
          >
            <span
              className={`grid place-items-center size-7 rounded-full text-[12px] font-bold ${
                wizard.step >= 1
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
            >
              {wizard.step > 1 ? <i className="icon-check text-[11px]" /> : 1}
            </span>
            <span
              className={`text-[12.5px] ms-2 ${
                wizard.step === 1 ? "font-semibold" : ""
              }${wizard.step < 1 ? " u-color-text-tertiary" : ""}`}
            >
              Pay Cycle
            </span>
          </button>
          <div className="flex-1 h-px mx-3 u-background-color-primary-600" />
          <button
            type="button"
            className="flex items-center gap-2 wizard-step-nav"
            onClick={() => wizard.goToStep(2)}
          >
            <span
              className={`grid place-items-center size-7 rounded-full text-[12px] font-bold ${
                wizard.step >= 2
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
            >
              {wizard.step > 2 ? <i className="icon-check text-[11px]" /> : 2}
            </span>
            <span
              className={`text-[12.5px] ms-2 ${
                wizard.step === 2 ? "font-semibold" : ""
              }${wizard.step < 2 ? " u-color-text-tertiary" : ""}`}
            >
              Summary
            </span>
          </button>
          <div className="flex-1 h-px mx-3 u-background-border-default" />
          <button
            type="button"
            className="flex items-center gap-2 wizard-step-nav"
            onClick={() => wizard.goToStep(3)}
          >
            <span
              className={`grid place-items-center size-7 rounded-full text-[12px] font-bold ${
                wizard.step >= 3
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
            >
              {wizard.step > 3 ? <i className="icon-check text-[11px]" /> : 3}
            </span>
            <span
              className={`text-[12.5px] ms-2 ${
                wizard.step === 3 ? "font-semibold" : ""
              }${wizard.step < 3 ? " u-color-text-tertiary" : ""}`}
            >
              بررسی
            </span>
          </button>
        </div>
        {/* ============ Step 1: Pay Cycle ============ */}
        <div hidden={wizard.step !== 1}>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Pay Cycle
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_payrollRunAdd_1">
                  Pay Period
                </label>
                <Select
                  inputId="employeeslist_payrollRunAdd_1"
                  options={[
                    { value: "July 2026 (1–31)", label: "July 2026 (1–31)" },
                  ]}
                  value={period}
                  onChange={(value) => setPeriod(value ?? "")}
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Pay Date
                </label>
                <DatePicker
                  value={payDate}
                  onChange={(_dates, dateStr) => setPayDate(dateStr)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_payrollRunAdd_2">
                  Departments Included
                </label>
                <Select
                  inputId="employeeslist_payrollRunAdd_2"
                  options={[
                    { value: "All Departments (248 employees)", label: "All Departments (248 employees)" },
                  ]}
                  value={departments}
                  onChange={(value) => setDepartments(value ?? "")}
                />
              </div>
            </div>
          </div>
        </div>
        {/* ============ Step 2: Summary ============ */}
        <div hidden={wizard.step !== 2}>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-[11px] u-color-text-tertiary">کارکنان</p>
                <p className="text-[15px] font-bold mt-0.5">248</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">
                  Gross Payout
                </p>
                <p className="text-[15px] font-bold mt-0.5">$2.18M</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">
                  Est. Net Payout
                </p>
                <p className="text-[15px] font-bold mt-0.5">$1.82M</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t u-border-color-border-subtle">
              <label className="flex items-start gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  id="payrollWithholdingConfirm"
                  defaultChecked
                  className="size-4 rounded mt-0.5 u-accent-color-color-primary-600"
                />
                <span>
                  Tax withholdings and deductions have been verified for this
                  cycle.
                </span>
              </label>
            </div>
          </div>
        </div>
        {/* ============ Step 3: Review ============ */}
        <div hidden={wizard.step !== 3}>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Review &amp; Confirm
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                  Pay Cycle
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                  <div>
                    <p className="u-color-text-tertiary">Pay Period</p>
                    <p className="font-semibold">{period}</p>
                  </div>
                  <div>
                    <p className="u-color-text-tertiary">تاریخ پرداخت</p>
                    <p className="font-semibold">{payDate.trim() || "\u2014"}</p>
                  </div>
                  <div>
                    <p className="u-color-text-tertiary">Departments Included</p>
                    <p className="font-semibold">{departments}</p>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t u-border-color-border-subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                  Payout Summary
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-[12.5px]">
                  <div>
                    <p className="u-color-text-tertiary">کارکنان</p>
                    <p className="font-semibold">248</p>
                  </div>
                  <div>
                    <p className="u-color-text-tertiary">Gross Payout</p>
                    <p className="font-semibold">$2.18M</p>
                  </div>
                  <div>
                    <p className="u-color-text-tertiary">Est. Net Payout</p>
                    <p className="font-semibold">$1.82M</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link
              to={all_routes.payrollList}
              className="btn btn-outline !text-[12.5px] order-last ms-auto"
            >
              انصراف
            </Link>
            <button
              type="button"
              className={`btn btn-outline !text-[12.5px]${
                wizard.isFirst ? " hidden" : ""
              }`}
              onClick={wizard.back}
            >
              <i className="icon-arrow-left text-[13px]" />
              بازگشت
            </button>
          </div>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={wizard.next}
          >
            {wizard.isLast ? (
              <>
                <i className="icon-check text-[13px]" />
                Run Payroll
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
    </>
  );
};

export default PayrollRunAdd;
