import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const DATE_OPTIONS = { dateFormat: "d-m-Y" };
const LEADS = ["Ava Martinez", "Liam Chen", "Sofia Rossi", "Noah Patel"].map((value) => ({ value, label: value }));
const PRIORITIES = [
  {
    label: "Low",
    className:
      "bg-[var(--color-success-50)] text-[var(--color-success-700)] border-[1.5px_solid_var(--color-success-500)]",
  },
  {
    label: "Medium",
    className:
      "bg-[var(--color-warning-50)] text-[var(--color-warning-700)] border-[1.5px_solid_var(--color-warning-500)]",
  },
  {
    label: "High",
    className:
      "bg-[var(--color-danger-50)] text-[var(--color-danger-700)] border-[1.5px_solid_var(--color-danger-500)]",
  },
];

const ProjectAdd = () => {
  const id = useId();
  const [name, setName] = useState("");
  const [priority, setPriority] = useState("Medium");
  // The unpicked buttons dim only once a priority has been picked.
  const [priorityPicked, setPriorityPicked] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const nameMissing = !name.trim();

  const create = () => {
    setShowErrors(nameMissing);
    setResult(
      nameMissing
        ? { published: false, errors: ["Project Name is required."] }
        : { published: true, name: name.trim() },
    );
  };

  const addAnother = () => {
    setResult(null);
    setName("");
    setPriority("Medium");
    setPriorityPicked(false);
    setShowErrors(false);
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="New Project" />
      <main key={formKey} className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.projects} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">New Project</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Set up a new project, assign a team and define a budget
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Project Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor={`${id}-name`}>
                    Project Name <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id={`${id}-name`}
                    placeholder="e.g. Nimbus Checkout Redesign"
                    className={`w-full field-control${showErrors && nameMissing ? " !border-danger-500" : ""}`}
                    aria-invalid={(showErrors && nameMissing) || undefined}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor={`${id}-description`}>
                    توضیحات
                  </label>
                  <textarea
                    id={`${id}-description`}
                    rows={3}
                    placeholder="What is this project about…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-client`}>
                    Client / Department
                  </label>
                  <input
                    type="text"
                    id={`${id}-client`}
                    placeholder="e.g. Internal, or client name"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-budget`}>
                    بودجه (ریال)
                  </label>
                  <AmountInput id={`${id}-budget`} placeholder="$0.00" className="w-full field-control" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-start`}>
                    تاریخ شروع
                  </label>
                  <div className="relative">
                    <FlatpickrInput
                      id={`${id}-start`}
                      className="w-full field-control pe-9"
                      placeholder="dd-mm-yyyy"
                      options={DATE_OPTIONS}
                    />
                    <i className="icon-calendar absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-due`}>
                    Due Date
                  </label>
                  <div className="relative">
                    <FlatpickrInput
                      id={`${id}-due`}
                      className="w-full field-control pe-9"
                      placeholder="dd-mm-yyyy"
                      options={DATE_OPTIONS}
                    />
                    <i className="icon-calendar absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">تیم</h2>
              <div>
                <label className={LABEL} htmlFor={`${id}-lead`}>
                  Project Lead
                </label>
                <Select inputId={`${id}-lead`} options={LEADS} defaultValue="Ava Martinez" />
              </div>
              <div className="mt-4">
                <label className={LABEL} htmlFor={`${id}-members`}>
                  Team Members
                </label>
                <input
                  type="text"
                  id={`${id}-members`}
                  placeholder="Search and add team members…"
                  className="w-full field-control"
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="projectStatus"
                    defaultChecked
                    className="u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input type="radio" name="projectStatus" className="u-accent-color-color-primary-600" />
                  <span className="text-[12.5px] font-medium">Planning</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">اولویت</h2>
              <div className="grid grid-cols-3 gap-2">
                {PRIORITIES.map((option) => {
                  const active = option.label === priority;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      className={`priority-pick-btn${active ? " is-active" : ""} py-1.5 rounded-lg text-[11.5px] font-semibold ${option.className}`}
                      style={priorityPicked ? { opacity: active ? 1 : 0.5 } : undefined}
                      aria-pressed={active}
                      onClick={() => {
                        setPriority(option.label);
                        setPriorityPicked(true);
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Projects with a defined lead and due date on day one finish 27% closer to schedule.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.projects} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={create}>
              <i className="icon-check text-[13px]" />
              Create Project
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this project anytime."
        goLabel="Go to Projects"
        goTo={all_routes.projects}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={addAnother}
        successTitle="Project created"
        successMessage={(value) => `"${value}" is now live on your projects board.`}
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this project:"
        viewLabel="View Projects"
        viewTo={all_routes.projects}
      />
    </>
  );
};

export default ProjectAdd;
