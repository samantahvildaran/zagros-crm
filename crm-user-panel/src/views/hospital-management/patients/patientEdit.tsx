import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import { all_routes } from "../../../routes/all_routes";
import { PATIENT_DEPARTMENTS, PATIENT_DOCTORS } from "./patientsData";

const initialForm = () => ({
  fullName: "Renee Foster",
  dob: "12-04-1980",
  gender: "Female",
  bloodGroup: "O+",
  status: "Admitted",
  department: "Cardiology",
  doctor: "Dr. Aisha Rahman",
  email: "renee.foster@email.com",
  phone: "+1 (415) 555-0198",
  address: "412 Willow Creek Dr, San Mateo, CA",
  emergencyName: "Marcus Foster",
  emergencyRelationship: "Spouse",
  emergencyPhone: "+1 (415) 555-0173",
  allergyInput: "",
  conditionInput: "",
  notes: "Patient prefers morning appointments. Continue monitoring blood pressure at each visit.",
  insuranceProvider: "BlueCross BlueShield",
  insurancePolicy: "BC-4482910",
  insuranceValidThrough: "31-12-2026",
});

const PatientEdit = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm());
  const [allergies, setAllergies] = useState(["Penicillin"]);
  const [conditions, setConditions] = useState(["Hypertension", "Coronary Artery Disease"]);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const set = <K extends keyof ReturnType<typeof initialForm>>(key: K, value: ReturnType<typeof initialForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const askDischarge = () =>
    setAction({
      title: "Discharge patient?",
      message: "The patient will be marked as discharged and their bed will be released.",
      icon: "icon-check-check",
      bg: "var(--color-warning-100)",
      color: "var(--color-warning-700)",
      confirmBg: "var(--color-warning-600)",
      confirmLabel: "Discharge",
      onConfirm: () => set("status", "Discharged"),
    });

  return (
    <>
      <Breadcrumb title="Edit Patient" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        {/* ============ Header ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.patientProfile} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Edit Patient Record</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] u-color-color-success-500" />
                  Autosaved 4s ago · Renee Foster · MRN-88214
                </span>
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-lock text-[9px]" />
            Editing · changes tracked
          </span>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">اطلاعات عمومی</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نام و نام خانوادگی<span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.fullName}
                    onChange={(event) => set("fullName", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    MRN
                  </label>
                  <input type="text" defaultValue="MRN-88214" disabled className="w-full field-control opacity-60" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تاریخ تولد
                  </label>
                  <DatePicker value={form.dob} onChange={(_dates, dateStr) => set("dob", dateStr)} />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientEdit_1">
                    Gender
                  </label>
                  <Select
                    inputId="patientEdit_1"
                    options={[
                      { value: "Female", label: "Female" },
                      { value: "Male", label: "Male" },
                      { value: "Other", label: "Other" },
                    ]}
                    value={form.gender}
                    onChange={(value) => set("gender", (value ?? ""))}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientEdit_2">
                    Blood Group
                  </label>
                  <Select
                    inputId="patientEdit_2"
                    options={[
                      { value: "O+", label: "O+" },
                      { value: "O-", label: "O-" },
                      { value: "A+", label: "A+" },
                      { value: "A-", label: "A-" },
                      { value: "B+", label: "B+" },
                      { value: "B-", label: "B-" },
                      { value: "AB+", label: "AB+" },
                      { value: "AB-", label: "AB-" },
                    ]}
                    value={form.bloodGroup}
                    onChange={(value) => set("bloodGroup", (value ?? ""))}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientEdit_3">
                    وضعیت
                  </label>
                  <Select
                    inputId="patientEdit_3"
                    options={[
                      { value: "Admitted", label: "Admitted" },
                      { value: "Outpatient", label: "Outpatient" },
                      { value: "Discharged", label: "Discharged" },
                      { value: "Critical", label: "Critical" },
                    ]}
                    value={form.status}
                    onChange={(value) => set("status", (value ?? ""))}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientEdit_4">
                    واحد
                  </label>
                  <Select
                    inputId="patientEdit_4"
                    options={[
                      ...PATIENT_DEPARTMENTS.map((department) => ({ value: department, label: department })),
                    ]}
                    value={form.department}
                    onChange={(value) => set("department", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientEdit_5">
                    Attending Doctor
                  </label>
                  <Select
                    inputId="patientEdit_5"
                    options={[
                      ...PATIENT_DOCTORS.map((doctor) => ({ value: doctor, label: doctor })),
                    ]}
                    value={form.doctor}
                    onChange={(value) => set("doctor", value ?? "")}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">اطلاعات تماس</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    className="w-full field-control"
                    value={form.email}
                    onChange={(event) => set("email", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تلفن
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.phone}
                    onChange={(event) => set("phone", event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    آدرس
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.address}
                    onChange={(event) => set("address", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">تماس اضطراری</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نام
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.emergencyName}
                    onChange={(event) => set("emergencyName", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نسبت
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.emergencyRelationship}
                    onChange={(event) => set("emergencyRelationship", event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تلفن
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.emergencyPhone}
                    onChange={(event) => set("emergencyPhone", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Medical Information</h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Known Allergies
                </label>
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5 p-2 rounded-lg border u-border-color-border-subtle">
                  {allergies.map((allergy) => (
                    <span key={allergy} className="badge-soft badge-danger !text-[11px]">
                      {allergy}{" "}
                      <button
                        type="button"
                        aria-label={`Remove ${allergy}`}
                        onClick={() => setAllergies((current) => current.filter((item) => item !== allergy))}
                      >
                        <i className="icon-x text-[9px] ms-1" />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    placeholder="Add allergy…"
                    className="flex-1 min-w-[100px] text-[12px] outline-none bg-transparent"
                    value={form.allergyInput}
                    onChange={(event) => set("allergyInput", event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" || !form.allergyInput.trim()) return;
                      event.preventDefault();
                      setAllergies((current) => [...current, form.allergyInput.trim()]);
                      set("allergyInput", "");
                    }}
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Chronic Conditions
                </label>
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5 p-2 rounded-lg border u-border-color-border-subtle">
                  {conditions.map((condition) => (
                    <span key={condition} className="badge-soft badge-warning !text-[11px]">
                      {condition}{" "}
                      <button
                        type="button"
                        aria-label={`Remove ${condition}`}
                        onClick={() => setConditions((current) => current.filter((item) => item !== condition))}
                      >
                        <i className="icon-x text-[9px] ms-1" />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    placeholder="Add condition…"
                    className="flex-1 min-w-[100px] text-[12px] outline-none bg-transparent"
                    value={form.conditionInput}
                    onChange={(event) => set("conditionInput", event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" || !form.conditionInput.trim()) return;
                      event.preventDefault();
                      setConditions((current) => [...current, form.conditionInput.trim()]);
                      set("conditionInput", "");
                    }}
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  یادداشت‌ها
                </label>
                <textarea
                  rows={3}
                  className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={form.notes}
                  onChange={(event) => set("notes", event.target.value)}
                />
              </div>
            </div>
          </div>
          {/* ============ Insurance / Audit Trail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">بیمه</h2>
              <div className="space-y-3.5">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ارائه‌دهنده
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.insuranceProvider}
                    onChange={(event) => set("insuranceProvider", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Policy Number
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={form.insurancePolicy}
                    onChange={(event) => set("insurancePolicy", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Valid Through
                  </label>
                  <DatePicker
                    value={form.insuranceValidThrough}
                    onChange={(_dates, dateStr) => set("insuranceValidThrough", dateStr)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">تاریخچه نسخه‌ها</h2>
              <div className="timeline-rail">
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-primary" />
                  <p className="text-[12.5px] font-semibold">Version 3 (current)</p>
                  <p className="text-[11px] u-color-text-tertiary">Dr. Aisha Rahman · Jul 21, 2026</p>
                </div>
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-neutral" />
                  <p className="text-[12.5px] font-semibold">Version 2</p>
                  <p className="text-[11px] u-color-text-tertiary">Front Desk · Mar 3, 2026</p>
                  <button type="button" className="text-[11px] font-semibold mt-1 u-color-color-primary-600">
                    <i className="icon-rotate-ccw text-[10px]" /> Restore this version
                  </button>
                </div>
                <div className="relative ps-4">
                  <span className="timeline-dot badge-solid-neutral" />
                  <p className="text-[12.5px] font-semibold">Record created</p>
                  <p className="text-[11px] u-color-text-tertiary">Feb 8, 2019</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* ============ Sticky Action Footer ============ */}
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button
            type="button"
            className="btn btn-ghost !text-[12.5px] u-color-color-danger-600"
            onClick={askDischarge}
          >
            <i className="icon-check-check text-[13px]" />
            Discharge Patient
          </button>
          <div className="flex items-center gap-2">
            <Link to={all_routes.patientProfile} className="btn btn-outline !text-[12.5px] order-last ms-auto">
              انصراف
            </Link>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => navigate(all_routes.patientProfile)}
            >
              <i className="icon-check text-[13px]" />
              ذخیره تغییرات
            </button>
          </div>
        </div>
      </div>

      <ActionModal request={action} onClose={() => setAction(null)} />
    </>
  );
};

export default PatientEdit;
