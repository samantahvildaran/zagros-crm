import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const EMPLOYEES = options(["Aisha Rahman", "Owen Ng", "James Miller", "You"]);
const PROJECTS = options(["Northwind POS", "Vantage Loyalty", "Solace Portal"]);
const BILLABLE = options(["Yes", "No"]);
const DATE_OPTIONS = { dateFormat: "d M, Y" };

const TimesheetAdd = () => {
  const id = useId();
  const [employee, setEmployee] = useState("Aisha Rahman");
  const [hours, setHours] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const hoursInvalid = !hours.trim() || isNaN(Number(hours)) || Number(hours) <= 0;

  const submit = () => {
    setShowErrors(hoursInvalid);
    setResult(
      hoursInvalid
        ? { published: false, errors: ["A valid number of Hours is required."] }
        : { published: true, name: `${hours.trim()}h logged for ${employee} and sent for approval.` },
    );
  };

  const logAnother = () => {
    setResult(null);
    setEmployee("Aisha Rahman");
    setHours("");
    setShowErrors(false);
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="ثبت زمان" />
      <main key={formKey} className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.timesheets} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">ثبت زمان</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Record hours worked against a project or task</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Time Entry</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL} htmlFor={`${id}-employee`}>
                    Employee <span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select
                    inputId={`${id}-employee`}
                    options={EMPLOYEES}
                    value={employee}
                    onChange={(value) => setEmployee(value ?? employee)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-date`}>
                    تاریخ<span className="u-color-color-danger-600">*</span>
                  </label>
                  <div className="relative">
                    <FlatpickrInput
                      id={`${id}-date`}
                      placeholder="Jul 22, 2026"
                      className="w-full field-control pr-[2rem]"
                      options={DATE_OPTIONS}
                    />
                    <i className="icon-calendar absolute end-3 top-1/2 -translate-y-1/2 text-[13px] u-color-text-tertiary" />
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-project`}>
                    Project <span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select inputId={`${id}-project`} options={PROJECTS} defaultValue="Northwind POS" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-task`}>
                    Task
                  </label>
                  <input
                    type="text"
                    id={`${id}-task`}
                    placeholder="e.g. Store rollout coordination"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-hours`}>
                    Hours <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="number"
                    id={`${id}-hours`}
                    step="0.25"
                    placeholder="0.0"
                    className={`w-full field-control${showErrors && hoursInvalid ? " !border-danger-500" : ""}`}
                    aria-invalid={(showErrors && hoursInvalid) || undefined}
                    value={hours}
                    onChange={(event) => setHours(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-billable`}>
                    قابل صورتحساب
                  </label>
                  <Select inputId={`${id}-billable`} options={BILLABLE} defaultValue="Yes" />
                </div>
              </div>
              <div className="mt-4">
                <label className={LABEL} htmlFor={`${id}-notes`}>
                  یادداشت‌ها
                </label>
                <textarea
                  id={`${id}-notes`}
                  rows={3}
                  placeholder="Describe the work completed…"
                  className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input type="radio" name="tsStatus" defaultChecked className="u-accent-color-color-primary-600" />
                  <span className="text-[12.5px] font-medium">Submit for Approval</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input type="radio" name="tsStatus" className="u-accent-color-color-primary-600" />
                  <span className="text-[12.5px] font-medium">ذخیره به‌عنوان پیش‌نویس</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Based on your recent entries, this looks like billable time on Northwind POS — mark it billable to keep
                utilization accurate.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.timesheets} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={submit}>
              <i className="icon-check text-[13px]" />
              Submit Entry
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your time entry has been saved. You can come back and submit it anytime from Timesheets."
        goLabel="Go to Timesheets"
        goTo={all_routes.timesheets}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={logAnother}
        successTitle="Time entry submitted"
        successMessage={(message) => message}
        failTitle="Can't submit yet"
        failMessage="Please fix the following before submitting:"
        viewLabel="View Timesheets"
        viewTo={all_routes.timesheets}
        addAnotherLabel="Log Another"
      />
    </>
  );
};

export default TimesheetAdd;
