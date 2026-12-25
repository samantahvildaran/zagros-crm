import { useState } from "react";
import Select from "../../../../components/select/Select";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../../routes/all_routes";

const GENDER_OPTIONS = ["Male", "Female", "Other"];
const TRIAGE_LEVEL_OPTIONS = ["Critical", "Urgent", "Standard", "Non-urgent"];
const ARRIVAL_MODE_OPTIONS = ["Ambulance", "Walk-in", "Referral", "Transfer"];

const emptyForm = () => ({
  patientName: "",
  mrn: "",
  dob: "",
  gender: GENDER_OPTIONS[0],
  contact: "",
  triageLevel: TRIAGE_LEVEL_OPTIONS[0],
  arrivalMode: ARRIVAL_MODE_OPTIONS[0],
  physician: "",
  bed: "",
  chiefComplaint: "",
  notes: "",
  bp: "",
  heartRate: "",
  temp: "",
  spo2: "",
});

const emptyChecklist = () => ({
  identityVerified: true,
  vitalsRecorded: false,
  bedAssigned: false,
  physicianNotified: false,
});

const EmergencyCaseAdd = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm());
  const [checklist, setChecklist] = useState(emptyChecklist());
  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));
  const toggleCheck = (key: keyof ReturnType<typeof emptyChecklist>) =>
    setChecklist((current) => ({ ...current, [key]: !current[key] }));

  return (
    <>
      <Breadcrumb title="Log New Case" />
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.emergency} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Log New Case</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] u-color-color-success-500" />
                Autosaved just now
              </span>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Patient Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Patient Name <span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Search existing patient or enter new name"
                    className="w-full field-control"
                    value={form.patientName}
                    onChange={(event) => set("patientName", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    MRN
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. MRN-208441"
                    className="w-full field-control"
                    value={form.mrn}
                    onChange={(event) => set("mrn", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تاریخ تولد
                  </label>
                  <input
                    type="text"
                    placeholder="Jan 12, 1988"
                    className="w-full field-control"
                    value={form.dob}
                    onChange={(event) => set("dob", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="emergencyCaseAdd_1">
                    Gender
                  </label>
                  <Select
                    inputId="emergencyCaseAdd_1"
                    options={[
                      ...GENDER_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.gender}
                    onChange={(value) => set("gender", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Contact Number
                  </label>
                  <input
                    type="text"
                    placeholder="(555) 123-4567"
                    className="w-full field-control"
                    value={form.contact}
                    onChange={(event) => set("contact", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Case Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="emergencyCaseAdd_2">
                    Triage Level <span className="u-color-color-danger-500">*</span>
                  </label>
                  <Select
                    inputId="emergencyCaseAdd_2"
                    options={[
                      ...TRIAGE_LEVEL_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.triageLevel}
                    onChange={(value) => set("triageLevel", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="emergencyCaseAdd_3">
                    Arrival Mode
                  </label>
                  <Select
                    inputId="emergencyCaseAdd_3"
                    options={[
                      ...ARRIVAL_MODE_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.arrivalMode}
                    onChange={(value) => set("arrivalMode", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Attending Physician
                  </label>
                  <input
                    type="text"
                    placeholder="Dr. Name"
                    className="w-full field-control"
                    value={form.physician}
                    onChange={(event) => set("physician", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Assigned Bed
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ER-Bed 4"
                    className="w-full field-control"
                    value={form.bed}
                    onChange={(event) => set("bed", event.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Chief Complaint
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the presenting symptoms…"
                  className="w-full field-control"
                  value={form.chiefComplaint}
                  onChange={(event) => set("chiefComplaint", event.target.value)}
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  یادداشت‌ها
                </label>
                <textarea
                  rows={3}
                  placeholder="Additional clinical notes…"
                  className="w-full field-control"
                  value={form.notes}
                  onChange={(event) => set("notes", event.target.value)}
                />
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Vitals</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    BP (mmHg)
                  </label>
                  <input
                    type="text"
                    placeholder="120/80"
                    className="w-full field-control"
                    value={form.bp}
                    onChange={(event) => set("bp", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Heart Rate
                  </label>
                  <input
                    type="text"
                    placeholder="78 bpm"
                    className="w-full field-control"
                    value={form.heartRate}
                    onChange={(event) => set("heartRate", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Temp (°F)
                  </label>
                  <input
                    type="text"
                    placeholder="98.6"
                    className="w-full field-control"
                    value={form.temp}
                    onChange={(event) => set("temp", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    SpO2 (%)
                  </label>
                  <input
                    type="text"
                    placeholder="97"
                    className="w-full field-control"
                    value={form.spo2}
                    onChange={(event) => set("spo2", event.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">Case Preview</h2>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-danger size-10 shrink-0">
                  <i className="icon-ambulance text-[16px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">
                    {form.patientName || "New Emergency Case"}
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">Pending triage assignment</p>
                </div>
              </div>
              <span className="badge-soft badge-danger !text-[11px]">ذخیره‌نشده</span>
            </div>
            <div className="surface-card p-5 space-y-2.5">
              <h2 className="font-display font-bold text-[13px]">Intake Checklist</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  checked={checklist.identityVerified}
                  onChange={() => toggleCheck("identityVerified")}
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Identity verified</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  checked={checklist.vitalsRecorded}
                  onChange={() => toggleCheck("vitalsRecorded")}
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Vitals recorded</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  checked={checklist.bedAssigned}
                  onChange={() => toggleCheck("bedAssigned")}
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Bed assigned</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  checked={checklist.physicianNotified}
                  onChange={() => toggleCheck("physicianNotified")}
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Physician notified</span>
              </label>
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 u-color-color-primary-600" />
              <p className="text-[11.5px] u-color-text-secondary">
                Tip: Set the correct triage level first — it drives bed assignment priority and physician alerts.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1200px] mx-auto">
          <Link to={all_routes.emergency} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => navigate(all_routes.emergency)}
            >
              <i className="icon-check text-[13px]" />
              Log Case
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmergencyCaseAdd;
