import { useState } from "react";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import {
  ActivityDraftSavedModal,
  ActivityLoggedModal,
  SubjectRequiredModal,
} from "./dayPlannerActivityAddModal";

const DayPlannerActivityAdd = () => {
  const [activityType, setActivityType] = useState("Call");
  const [subject, setSubject] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [loggedOpen, setLoggedOpen] = useState(false);
  const [subjectRequiredOpen, setSubjectRequiredOpen] = useState(false);

  const publish = () => {
    if (!subject.trim()) {
      setSubjectRequiredOpen(true);
      return;
    }
    setLoggedOpen(true);
  };

  return (
    <>
    <Breadcrumb title="ثبت فعالیت" />
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        {/* ============ Header ============ */}
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.dayPlanner}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">ثبت فعالیت</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Record a call, meeting, task, email or note
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">
                Activity Details
              </h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  نوع<span className="u-color-color-danger-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1.5">
                  <label
                    className={`flex items-center justify-center gap-1.5 p-2.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                      activityType === "Call"
                        ? "u-background-color-primary-100_color-color-primary-700_border"
                        : "u-background-surface-sunken_border-1px-solid-border-subtle"
                    }`}
                  >
                    <input
                      type="radio"
                      name="activityType"
                      checked={activityType === "Call"}
                      onChange={() => setActivityType("Call")}
                      className="hidden"
                    />
                    <i className="icon-phone text-[13px]" />
                    Call
                  </label>
                  <label
                    className={`flex items-center justify-center gap-1.5 p-2.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                      activityType === "Meeting"
                        ? "u-background-color-primary-100_color-color-primary-700_border"
                        : "u-background-surface-sunken_border-1px-solid-border-subtle"
                    }`}
                  >
                    <input
                      type="radio"
                      name="activityType"
                      checked={activityType === "Meeting"}
                      onChange={() => setActivityType("Meeting")}
                      className="hidden"
                    />
                    <i className="icon-video text-[13px]" />
                    جلسه
                  </label>
                  <label
                    className={`flex items-center justify-center gap-1.5 p-2.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                      activityType === "Task"
                        ? "u-background-color-primary-100_color-color-primary-700_border"
                        : "u-background-surface-sunken_border-1px-solid-border-subtle"
                    }`}
                  >
                    <input
                      type="radio"
                      name="activityType"
                      checked={activityType === "Task"}
                      onChange={() => setActivityType("Task")}
                      className="hidden"
                    />
                    <i className="icon-list-todo text-[13px]" />
                    Task
                  </label>
                  <label
                    className={`flex items-center justify-center gap-1.5 p-2.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                      activityType === "Email"
                        ? "u-background-color-primary-100_color-color-primary-700_border"
                        : "u-background-surface-sunken_border-1px-solid-border-subtle"
                    }`}
                  >
                    <input
                      type="radio"
                      name="activityType"
                      checked={activityType === "Email"}
                      onChange={() => setActivityType("Email")}
                      className="hidden"
                    />
                    <i className="icon-mail text-[13px]" />
                    ایمیل
                  </label>
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  موضوع<span className="u-color-color-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="e.g. Call with Renee Foster"
                  className="w-full field-control"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Related To
                  </label>
                  <input
                    type="text"
                    placeholder="Contact or company"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="dayAct1">
                    مالک
                  </label>
                  <Select
                    inputId="dayAct1"
                    options={[
                      { value: "Marco Diaz", label: "Marco Diaz" },
                      { value: "Priya Sharma", label: "Priya Sharma" },
                    ]}
                    defaultValue="Marco Diaz"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تاریخ
                  </label>
                  <DatePicker />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    زمان
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full field-control pe-9"
                      data-provider="timepickr"
                      data-time-hrs="true"
                      placeholder="--:--"
                    />
                    <i className="icon-clock absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  یادداشت‌ها
                </label>
                <textarea
                  rows={4}
                  placeholder="Add notes about this activity…"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  defaultValue=""
                />
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="actStatus"
                  defaultChecked
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>تکمیل‌شده</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="actStatus"
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Scheduled / Upcoming</span>
              </label>
            </div>
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">اولویت</h2>
              <Select
                inputId="dayAct2"
                options={[
                  { value: "Low", label: "Low" },
                  { value: "Medium", label: "Medium" },
                  { value: "High", label: "High" },
                ]}
                defaultValue="Medium"
              />
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 u-color-color-primary-600" />
              <p className="text-[11.5px] u-color-text-secondary">
                Tip: Logging activities right after they happen keeps your
                team's timeline accurate and improves follow-up reminders.
              </p>
            </div>
          </div>
        </div>
      </main>
      {/* ============ Sticky Action Footer ============ */}
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link to={all_routes.dayPlanner} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              ثبت فعالیت
            </button>
          </div>
        </div>
      </div>
      <ActivityDraftSavedModal open={draftOpen} onClose={() => setDraftOpen(false)} />
      <ActivityLoggedModal open={loggedOpen} onClose={() => setLoggedOpen(false)} />
      <SubjectRequiredModal
        open={subjectRequiredOpen}
        onClose={() => setSubjectRequiredOpen(false)}
      />
    </>
  );
};

export default DayPlannerActivityAdd;
