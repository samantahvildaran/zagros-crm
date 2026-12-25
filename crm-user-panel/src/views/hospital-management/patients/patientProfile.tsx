import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { AllergiesModal, DischargeModal, DocumentsModal, PrescriptionModal } from "./patientProfileModal";

const PATIENT_NAME = "Renee Foster";
const PATIENT_MRN = "MRN-88214";
const PATIENT_DEPARTMENT = "Cardiology";

const ADMITTED_BADGE = { label: "Admitted", className: "badge-soft badge-info", icon: "icon-bed" };
const DISCHARGED_BADGE = {
  label: "Discharged",
  className: "badge-soft badge-neutral !bg-white/15 !text-white",
  icon: "icon-check-check",
};

const PatientProfile = () => {
  const [statusBadge, setStatusBadge] = useState(ADMITTED_BADGE);
  const [prescriptionOpen, setPrescriptionOpen] = useState(false);
  const [dischargeOpen, setDischargeOpen] = useState(false);
  const [allergiesOpen, setAllergiesOpen] = useState(false);
  const [documentsOpen, setDocumentsOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  usePrelineDropdowns(PATIENT_MRN);

  const savePrescription = () => {
    setPrescriptionOpen(false);
    setNotice({
      title: "Prescription saved",
      message: "The new prescription has been added to Renee Foster's medication list.",
    });
  };

  const dischargePatient = () => {
    setDischargeOpen(false);
    setStatusBadge(DISCHARGED_BADGE);
    setNotice({
      title: "Patient discharged",
      message: "Renee Foster has been discharged and the admission record is closed.",
    });
  };

  return (
    <>
      <Breadcrumb title="Patient Profile" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-4">
              <Link to={all_routes.patients} className="header-icon-btn" aria-label="بازگشت">
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <div className="relative shrink-0">
                <svg className="size-16 -rotate-90" viewBox="0 0 36 36">
                  <circle cx={18} cy={18} r={16} fill="none" stroke="var(--surface-sunken)" strokeWidth="2.5" />
                  <circle
                    cx={18}
                    cy={18}
                    r={16}
                    fill="none"
                    stroke="var(--color-success-500)"
                    strokeWidth="2.5"
                    strokeDasharray="82 100"
                    strokeLinecap="round"
                  />
                </svg>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="absolute inset-0 m-auto size-11 rounded-full object-cover ring-2 ring-[var(--surface-card)]"
                  alt="Renee Foster patient photo"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-[20px]">Renee Foster</h1>
                  <span className={statusBadge.className}>
                    <i className={`${statusBadge.icon} text-[9px]`} />
                    {statusBadge.label}
                  </span>
                  <span className="badge-soft badge-danger">
                    <i className="icon-triangle-alert text-[9px]" />
                    Penicillin Allergy
                  </span>
                </div>
                <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                  MRN-88214 · 46 yrs, Female · O+ · Cardiology · Attending: Dr. Aisha Rahman
                </p>
                <p className="text-[11px] mt-1 font-semibold u-color-color-success-600">
                  Health Score 82/100 · Stable
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => window.print()}>
                <i className="icon-printer text-[13px]" />
                Print Chart
              </button>
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle btn btn-primary !text-[12.5px]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  عملیات
                  <i className="icon-chevron-down text-[9px] opacity-70" />
                </button>
                <div
                  className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-60 surface-card p-1.5 z-50"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <Link
                    to={all_routes.patientEdit}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                  >
                    <i className="icon-edit text-[14px] u-color-color-primary-600" />
                    Edit Record
                  </Link>
                  <Link
                    to={all_routes.doctorSchedule}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                  >
                    <i className="icon-calendar text-[14px] u-color-color-primary-600" />
                    Schedule Appointment
                  </Link>
                  <Link
                    to={all_routes.consultation}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                  >
                    <i className="icon-stethoscope text-[14px] u-color-color-primary-600" />
                    Start Consultation
                  </Link>
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setPrescriptionOpen(true)}
                  >
                    <i className="icon-clipboard-list text-[14px] u-color-color-primary-600" />
                    New Prescription
                  </button>
                  <div className="my-1 h-px u-background-border-subtle" />
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                    onClick={() => setDischargeOpen(true)}
                  >
                    <i className="icon-log-out text-[14px]" />
                    Discharge Patient
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] u-background-surface-sunken">
              <i className="icon-calendar text-[12px] u-color-text-tertiary" />
              <span className="font-semibold">28</span>
              <span className="u-color-text-tertiary">visits</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] u-background-surface-sunken">
              <i className="icon-bed text-[12px] u-color-text-tertiary" />
              <span className="font-semibold">3</span>
              <span className="u-color-text-tertiary">admissions</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] u-background-surface-sunken">
              <i className="icon-clock text-[12px] u-color-text-tertiary" />
              <span className="u-color-text-tertiary">Last visit</span>
              <span className="font-semibold">Jul 21, 2026</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] u-background-surface-sunken">
              <i className="icon-calendar-clock text-[12px] u-color-text-tertiary" />
              <span className="u-color-text-tertiary">بعدی</span>
              <span className="font-semibold">Aug 12</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] u-background-color-danger-50">
              <i className="icon-dollar-sign text-[12px] u-color-color-danger-600" />
              <span className="u-color-color-danger-600">موجودی</span>
              <span className="font-bold u-color-color-danger-600">$420.00</span>
            </span>
          </div>
        </div>
        {/* ============ Allergy / Alert Banner ============ */}
        <div className="surface-card p-4 !bg-transparent u-background-color-danger-50 flex flex-wrap items-center gap-3">
          <span className="icon-chip is-danger size-10 shrink-0">
            <i className="icon-triangle-alert text-[16px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-semibold u-color-color-danger-700">
              Critical Alert · Penicillin Allergy (Severe)
            </p>
            <p className="text-[11.5px] mt-0.5 u-color-color-danger-600">
              Reaction: Hives and difficulty breathing. Verify before prescribing any beta-lactam antibiotics.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[11.5px] shrink-0 !border-[var(--color-danger-300)] u-color-color-danger-700"
            onClick={() => setAllergiesOpen(true)}
          >
            مشاهده جزئیات
          </button>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* About */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">درباره</h2>
              <p className="text-[12.5px] u-color-text-secondary">
                Renee Foster is a 46-year-old female with a history of hypertension and coronary artery disease,
                currently admitted under Dr. Aisha Rahman for observation and continued beta-blocker therapy
                following a follow-up visit.
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-4">
                <span className="badge-soft badge-warning !text-[11px]">Hypertension</span>
                <span className="badge-soft badge-warning !text-[11px]">Coronary Artery Disease</span>
                <span className="badge-soft badge-danger !text-[11px]">Penicillin Allergy</span>
                <span className="badge-soft badge-neutral !text-[11px]">Non-smoker</span>
              </div>
            </div>
            {/* Latest Vitals */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Latest Vitals</h2>
                <span className="text-[11px] u-color-text-tertiary">Recorded Jul 21, 2026 · 09:40 AM</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Blood Pressure</p>
                  <p className="text-[15px] font-bold mt-0.5">128/82</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Heart Rate</p>
                  <p className="text-[15px] font-bold mt-0.5">76 bpm</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">دما</p>
                  <p className="text-[15px] font-bold mt-0.5">98.4°F</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">SpO2</p>
                  <p className="text-[15px] font-bold mt-0.5">98%</p>
                </div>
              </div>
              <div className="mt-5 space-y-3 pt-4 u-border-top-1px-solid-border-subtle">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Blood Pressure Trend (Systolic target &lt;130)</span>
                    <span className="u-color-text-tertiary">128 / 130</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-warning-500 w-[92%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Heart Rate (Normal range)</span>
                    <span className="u-color-text-tertiary">76 bpm</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-success-500 w-[60%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">SpO2 Saturation</span>
                    <span className="u-color-text-tertiary">98%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-primary-500 w-[98%]" />
                  </div>
                </div>
              </div>
            </div>
            {/* Diagnosis & Conditions */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">Diagnoses &amp; Conditions</h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-warning size-10 shrink-0">
                    <i className="icon-heart-pulse text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold truncate">Essential Hypertension</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      ICD-10: I10 · Diagnosed Jan 2022 · Managed with medication
                    </p>
                  </div>
                  <span className="badge-soft badge-warning !text-[11px] shrink-0">Chronic</span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-danger size-10 shrink-0">
                    <i className="icon-activity text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold truncate">Coronary Artery Disease</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      ICD-10: I25.10 · Diagnosed Mar 2026 · Under observation
                    </p>
                  </div>
                  <span className="badge-soft badge-danger !text-[11px] shrink-0">فعال</span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-info size-10 shrink-0">
                    <i className="icon-flask-conical text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold truncate">Borderline Dyslipidemia</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      ICD-10: E78.5 · Diagnosed Jan 2026 · Diet-controlled
                    </p>
                  </div>
                  <span className="badge-soft badge-neutral !text-[11px] shrink-0">Monitoring</span>
                </div>
              </div>
            </div>
            {/* Current Medications */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Current Medications</h2>
                <button
                  type="button"
                  className="text-[11px] font-semibold u-color-color-primary-600"
                  onClick={() => setPrescriptionOpen(true)}
                >
                  <i className="icon-plus text-[10px] me-1" />
                  New Prescription
                </button>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="icon-chip is-primary size-9 shrink-0">
                      <i className="icon-pill text-[15px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold">Metoprolol 50mg</p>
                      <p className="text-[11px] u-color-text-tertiary">
                        1 tablet twice daily · 30 days · Prescribed Jul 21, 2026
                      </p>
                    </div>
                  </div>
                  <span className="badge-soft badge-success !text-[11px] shrink-0">فعال</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="icon-chip is-primary size-9 shrink-0">
                      <i className="icon-pill text-[15px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold">Atorvastatin 20mg</p>
                      <p className="text-[11px] u-color-text-tertiary">
                        1 tablet at night · 90 days · Prescribed Jan 14, 2026
                      </p>
                    </div>
                  </div>
                  <span className="badge-soft badge-neutral !text-[11px] shrink-0">تکمیل‌شده</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="icon-chip is-primary size-9 shrink-0">
                      <i className="icon-pill text-[15px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold">Aspirin 81mg</p>
                      <p className="text-[11px] u-color-text-tertiary">1 tablet daily · Ongoing · Prescribed Mar 3, 2026</p>
                    </div>
                  </div>
                  <span className="badge-soft badge-success !text-[11px] shrink-0">فعال</span>
                </div>
              </div>
            </div>
            {/* Lab Results */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">Recent Lab Results</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[12.5px]">
                  <thead>
                    <tr className="u-border-top-1px-solid-border-subtle u-border-bottom-1px-solid-border-subtle">
                      <th className="text-start font-semibold px-5 py-2.5 u-color-text-tertiary" scope="col">
                        Test
                      </th>
                      <th className="text-start font-semibold px-5 py-2.5 u-color-text-tertiary" scope="col">
                        Result
                      </th>
                      <th className="text-start font-semibold px-5 py-2.5 u-color-text-tertiary" scope="col">
                        Reference Range
                      </th>
                      <th className="text-start font-semibold px-5 py-2.5 u-color-text-tertiary" scope="col">
                        تاریخ
                      </th>
                      <th className="text-start font-semibold px-5 py-2.5 u-color-text-tertiary" scope="col">
                        Flag
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    <tr>
                      <td className="px-5 py-3 font-medium">LDL Cholesterol</td>
                      <td className="px-5 py-3">142 mg/dL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">&lt;130 mg/dL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">Jan 14, 2026</td>
                      <td className="px-5 py-3">
                        <span className="badge-soft badge-warning !text-[10px]">زیاد</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">HDL Cholesterol</td>
                      <td className="px-5 py-3">54 mg/dL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">&gt;40 mg/dL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">Jan 14, 2026</td>
                      <td className="px-5 py-3">
                        <span className="badge-soft badge-success !text-[10px]">عادی</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">Fasting Glucose</td>
                      <td className="px-5 py-3">96 mg/dL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">70–100 mg/dL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">Jan 14, 2026</td>
                      <td className="px-5 py-3">
                        <span className="badge-soft badge-success !text-[10px]">عادی</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">Troponin I</td>
                      <td className="px-5 py-3">0.02 ng/mL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">&lt;0.04 ng/mL</td>
                      <td className="px-5 py-3 u-color-text-tertiary">Mar 3, 2026</td>
                      <td className="px-5 py-3">
                        <span className="badge-soft badge-success !text-[10px]">عادی</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Visit History Timeline */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Visit History</h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-stethoscope text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Follow-up visit · <span className="font-semibold">Cardiology</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 21, 2026 · Dr. Aisha Rahman · Continuing beta-blocker regimen
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-warning size-8 shrink-0">
                      <i className="icon-bed text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Admitted · <span className="font-semibold">Chest pain observation</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Mar 3, 2026 · Discharged after 2 days · No complications
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-flask-conical text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Lipid Panel · <span className="font-semibold">Lab Results</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jan 14, 2026 · LDL slightly elevated, dietary advice given
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-user-check text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">Patient registered</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Mar 3, 2026 · Front Desk · Insurance verified
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Physician Notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">Physician Notes</h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Dr. Aisha Rahman avatar"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Dr. Aisha Rahman</span>{" "}
                      <span className="u-color-text-tertiary">· Jul 21, 2026, 09:52 AM</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Patient stable, BP trending down with current beta-blocker dose. Continue Metoprolol, recheck
                      lipid panel in 4 weeks, and advise low-sodium diet.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Nurse James Whitfield avatar"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Nurse James Whitfield</span>{" "}
                      <span className="u-color-text-tertiary">· Jul 21, 2026, 08:10 AM</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Vitals recorded on admission round. Patient reports mild dizziness in the morning, no chest
                      pain overnight.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add a clinical note…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            {/* Care Team */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Care Team</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Dr. Aisha Rahman avatar"
                  />
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold truncate">Dr. Aisha Rahman</span>
                    <span className="block text-[11px] truncate u-color-text-tertiary">Attending · Cardiology</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="James Whitfield avatar"
                  />
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold truncate">James Whitfield, RN</span>
                    <span className="block text-[11px] truncate u-color-text-tertiary">Primary Nurse · Ward B</span>
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button type="button" className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-mail text-[12px]" />
                  پیام
                </button>
                <button type="button" className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-phone text-[12px]" />
                  Call
                </button>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">تماس</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <p className="flex items-center gap-2">
                  <i className="icon-mail text-[13px] u-color-text-tertiary" />
                  renee.foster@email.com
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-phone text-[13px] u-color-text-tertiary" />
                  +1 (415) 555-0198
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-map-pin text-[13px] u-color-text-tertiary" />
                  412 Willow Creek Dr, San Mateo, CA
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-cake text-[13px] u-color-text-tertiary" />
                  DOB: Apr 12, 1980
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">تماس اضطراری</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <p className="flex items-center gap-2">
                  <i className="icon-user text-[13px] u-color-text-tertiary" />
                  Marcus Foster (Spouse)
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-phone text-[13px] u-color-text-tertiary" />
                  +1 (415) 555-0173
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Insurance &amp; Billing</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <p className="flex items-center gap-2">
                  <i className="icon-shield-check text-[13px] u-color-text-tertiary" />
                  BlueCross BlueShield
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-hash text-[13px] u-color-text-tertiary" />
                  Policy #BC-4482910
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-calendar text-[13px] u-color-text-tertiary" />
                  Valid thru Dec 2026
                </p>
              </div>
              <div className="mt-3 pt-3 flex items-center justify-between text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
                <span>Outstanding Balance</span>
                <span className="font-semibold u-color-color-danger-600">$420.00</span>
              </div>
              <button type="button" className="btn btn-outline w-full justify-center !text-[11.5px] mt-3">
                <i className="icon-credit-card text-[12px]" />
                Collect Payment
              </button>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Upcoming Appointments</h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="icon-chip is-primary size-7">
                      <i className="icon-stethoscope text-[11px]" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold">Dr. Aisha Rahman</p>
                      <p className="text-[10.5px] u-color-text-tertiary">Follow-up</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium u-color-text-tertiary">Aug 12</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="icon-chip is-info size-7">
                      <i className="icon-flask-conical text-[11px]" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold">Lab Services</p>
                      <p className="text-[10.5px] u-color-text-tertiary">Lipid panel recheck</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium u-color-text-tertiary">Aug 18</span>
                </div>
              </div>
              <Link
                to={all_routes.doctorSchedule}
                className="btn btn-outline w-full justify-center !text-[11.5px] mt-3"
              >
                <i className="icon-calendar-plus text-[12px]" />
                Schedule New
              </Link>
            </div>
            <button
              type="button"
              className="surface-card p-4 block text-start w-full hover:shadow-md transition-shadow"
              onClick={() => setAllergiesOpen(true)}
            >
              <span className="icon-chip is-danger size-9">
                <i className="icon-alert-triangle text-[16px]" />
              </span>
              <span className="block text-[13px] font-semibold mt-3">حساسیت‌ها</span>
              <span className="block text-[11.5px] mt-1 u-color-text-tertiary">1 known allergy · Penicillin</span>
            </button>
            <button
              type="button"
              className="surface-card p-4 block text-start w-full hover:shadow-md transition-shadow"
              onClick={() => setDocumentsOpen(true)}
            >
              <span className="icon-chip is-info size-9">
                <i className="icon-folder text-[16px]" />
              </span>
              <span className="block text-[13px] font-semibold mt-3">اسناد</span>
              <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
                Lab reports, imaging, consent forms
              </span>
            </button>
          </div>
        </div>
      </main>

      <AllergiesModal open={allergiesOpen} onClose={() => setAllergiesOpen(false)} />
      <DocumentsModal open={documentsOpen} onClose={() => setDocumentsOpen(false)} />
      <PrescriptionModal open={prescriptionOpen} onClose={() => setPrescriptionOpen(false)} onSave={savePrescription} />
      <DischargeModal
        open={dischargeOpen}
        onClose={() => setDischargeOpen(false)}
        onConfirm={dischargePatient}
        patientName={PATIENT_NAME}
        mrn={PATIENT_MRN}
        department={PATIENT_DEPARTMENT}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default PatientProfile;
