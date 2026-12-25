import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import NoticeModal, { type Notice } from "../shared/noticeModal";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";
const TYPES = [
  { label: "Call", icon: "icon-phone" },
  { label: "Meeting", icon: "icon-video" },
  { label: "Task", icon: "icon-list-todo" },
  { label: "Email", icon: "icon-mail" },
];
const OWNERS = ["Marco Diaz", "Priya Sharma"].map((value) => ({ value, label: value }));
const PRIORITIES = ["Low", "Medium", "High"].map((value) => ({ value, label: value }));
const DATE_OPTIONS = { dateFormat: "d-m-Y" };
const TIME_OPTIONS = { enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true };

const DRAFT_SAVED: Notice = {
  tone: "bg-success-soft",
  icon: "icon-check",
  title: "Draft Saved",
  message: "Your activity draft has been saved.",
  action: { label: "Continue" },
};
const LOGGED: Notice = {
  tone: "bg-success-soft",
  icon: "icon-check-circle-2",
  title: "Activity Logged",
  message: "The activity has been added to the timeline.",
  action: { label: "Back to Activities", to: all_routes.activities },
};
const SUBJECT_REQUIRED: Notice = {
  tone: "bg-danger-soft",
  icon: "icon-triangle-alert",
  title: "Subject Required",
  message: "Please enter a subject before logging this activity.",
  action: { label: "Got It" },
};

const ActivityAdd = () => {
  const id = useId();
  const [type, setType] = useState("Call");
  const [subject, setSubject] = useState("");
  const [showError, setShowError] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  const subjectMissing = !subject.trim();

  const logActivity = () => {
    setShowError(subjectMissing);
    setNotice(subjectMissing ? SUBJECT_REQUIRED : LOGGED);
  };

  return (
    <>
      <Breadcrumb title="ثبت فعالیت" />
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.activities} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">ثبت فعالیت</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">Record a call, meeting, task, email or note</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">Activity Details</h2>
              <div role="radiogroup" aria-labelledby={`${id}-type`}>
                <label id={`${id}-type`} className={LABEL}>
                  نوع<span className="text-danger-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1.5">
                  {TYPES.map((option) => (
                    <label
                      key={option.label}
                      className={`flex items-center justify-center gap-1.5 p-2.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                        type === option.label
                          ? "u-background-color-primary-100_color-color-primary-700_border"
                          : "bg-sunken-bordered"
                      }`}
                    >
                      <input
                        type="radio"
                        name="activityType"
                        className="hidden"
                        checked={type === option.label}
                        onChange={() => setType(option.label)}
                      />
                      <i className={`${option.icon} text-[13px]`} />
                      {option.label}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-subject`}>
                  موضوع<span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  id={`${id}-subject`}
                  placeholder="e.g. Call with Renee Foster"
                  className={`w-full field-control${showError && subjectMissing ? " !border-danger-500" : ""}`}
                  aria-invalid={(showError && subjectMissing) || undefined}
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL} htmlFor={`${id}-related`}>
                    Related To
                  </label>
                  <input
                    type="text"
                    id={`${id}-related`}
                    placeholder="Contact or company"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-owner`}>
                    مالک
                  </label>
                  <Select inputId={`${id}-owner`} options={OWNERS} defaultValue="Marco Diaz" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-date`}>
                    تاریخ
                  </label>
                  <div className="relative">
                    <FlatpickrInput
                      id={`${id}-date`}
                      className="w-full field-control pe-9"
                      placeholder="dd-mm-yyyy"
                      options={DATE_OPTIONS}
                    />
                    <i className="icon-calendar absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-time`}>
                    زمان
                  </label>
                  <div className="relative">
                    <FlatpickrInput
                      id={`${id}-time`}
                      className="w-full field-control pe-9"
                      placeholder="--:--"
                      options={TIME_OPTIONS}
                    />
                    <i className="icon-clock absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-notes`}>
                  یادداشت‌ها
                </label>
                <textarea
                  id={`${id}-notes`}
                  rows={4}
                  placeholder="Add notes about this activity…"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input type="radio" name="actStatus" defaultChecked className="size-4 accent-primary" />
                <span>تکمیل‌شده</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input type="radio" name="actStatus" className="size-4 accent-primary" />
                <span>Scheduled / Upcoming</span>
              </label>
            </div>
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">اولویت</h2>
              <Select aria-label="اولویت" options={PRIORITIES} defaultValue="Medium" />
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 text-primary-600" />
              <p className="text-[11.5px] text-secondary">
                Tip: Logging activities right after they happen keeps your team's timeline accurate and improves
                follow-up reminders.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link to={all_routes.activities} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setNotice(DRAFT_SAVED)}>
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={logActivity}>
              <i className="icon-check text-[13px]" />
              ثبت فعالیت
            </button>
          </div>
        </div>
      </div>

      <NoticeModal notice={notice} onClose={() => setNotice(null)} messageClassName="text-tertiary" />
    </>
  );
};

export default ActivityAdd;
