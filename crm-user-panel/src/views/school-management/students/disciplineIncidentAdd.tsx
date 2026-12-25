import { useState } from "react";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const INCIDENT_TYPES = ["Disruptive Behavior", "Bullying", "Tardiness", "Dress Code Violation", "Academic Dishonesty", "Property Damage"];
const SEVERITIES = ["Minor", "Moderate", "Major"];
const ACTIONS = ["Verbal Warning", "Written Warning", "Detention", "Suspension", "Parent Conference"];
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

const DisciplineIncidentAdd = () => {
  const [student, setStudent] = useState("");
  const [incidentType, setIncidentType] = useState(INCIDENT_TYPES[0]);
  const [severity, setSeverity] = useState(SEVERITIES[0]);
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [action, setAction] = useState(ACTIONS[0]);
  const [reportedBy, setReportedBy] = useState("");
  const [notifyParent, setNotifyParent] = useState(false);
  const [status, setStatus] = useState<"Open" | "Draft">("Open");
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);

  const saveDraft = () => {
    setStatus("Draft");
    setDraftOpen(true);
  };

  const logIncident = () => {
    if (!student.trim()) {
      setPublishResult({ published: false, errors: ["Select a student before logging this incident."] });
      return;
    }
    setStatus("Open");
    setPublishResult({ published: true, name: student });
  };

  const resetForm = () => {
    setStudent("");
    setIncidentType(INCIDENT_TYPES[0]);
    setSeverity(SEVERITIES[0]);
    setDate("");
    setLocation("");
    setDescription("");
    setAction(ACTIONS[0]);
    setReportedBy("");
    setNotifyParent(false);
    setStatus("Open");
    setPublishResult(null);
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.studentDiscipline} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">ثبت رخداد</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Record a new student discipline incident</p>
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
              <h2 className="font-display font-bold text-[14px] mb-4">Incident Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Student <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Search student by name or ID…"
                    className="w-full field-control"
                    value={student}
                    onChange={(event) => setStudent(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Incident Type
                  </label>
                  <Select
                    aria-label="Incident Type"
                    options={toOptions(INCIDENT_TYPES)}
                    value={incidentType}
                    onChange={(value) => setIncidentType(value ?? INCIDENT_TYPES[0])}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Severity
                  </label>
                  <Select
                    aria-label="Severity"
                    options={toOptions(SEVERITIES)}
                    value={severity}
                    onChange={(value) => setSeverity(value ?? SEVERITIES[0])}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تاریخ
                  </label>
                  <DatePicker value={date} onChange={(_dates, dateStr) => setDate(dateStr)} />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Cafeteria, Room 204"
                    className="w-full field-control"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">توضیحات</h2>
              <textarea
                rows={4}
                placeholder="Describe what happened, who was involved, and any witnesses…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Action Taken</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Disciplinary Action
                  </label>
                  <Select
                    aria-label="Disciplinary Action"
                    options={toOptions(ACTIONS)}
                    value={action}
                    onChange={(value) => setAction(value ?? ACTIONS[0])}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Reported By
                  </label>
                  <input
                    type="text"
                    placeholder="Staff / Teacher name"
                    className="w-full field-control"
                    value={reportedBy}
                    onChange={(event) => setReportedBy(event.target.value)}
                  />
                </div>
              </div>
              <label className="flex items-center gap-2.5 text-[12.5px] mt-4">
                <input
                  type="checkbox"
                  className="size-4 rounded u-accent-color-color-primary-600"
                  checked={notifyParent}
                  onChange={(event) => setNotifyParent(event.target.checked)}
                />
                <span>Notify parent / guardian</span>
              </label>
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="incStatus"
                    className="u-accent-color-color-primary-600"
                    checked={status === "Open"}
                    onChange={() => setStatus("Open")}
                  />
                  <span className="text-[12.5px] font-medium">باز</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="incStatus"
                    className="u-accent-color-color-primary-600"
                    checked={status === "Draft"}
                    onChange={() => setStatus("Draft")}
                  />
                  <span className="text-[12.5px] font-medium">پیش‌نویس</span>
                </label>
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Documenting incidents within 24 hours improves resolution accuracy and parent trust.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.studentDiscipline} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={saveDraft}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={logIncident}>
              <i className="icon-check text-[13px]" />
              Log Incident
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this incident anytime."
        goLabel="Go to Discipline Log"
        goTo={all_routes.studentDiscipline}
      />
      <PublishResultModal
        result={publishResult}
        onClose={() => setPublishResult(null)}
        onAddAnother={resetForm}
        successTitle="Incident logged"
        successMessage={(name) => `The discipline incident for ${name} has been recorded.`}
        failTitle="Can't log this incident yet"
        failMessage="Please fix the issues below and try again."
        viewLabel="View Log"
        viewTo={all_routes.studentDiscipline}
        addAnotherLabel="Log Another"
      />
    </>
  );
};

export default DisciplineIncidentAdd;
