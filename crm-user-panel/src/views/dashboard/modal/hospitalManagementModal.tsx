import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import Modal from "../../../components/modal/Modal";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import Select from "../../../components/select/Select";

type Alert = "danger" | "warning";

export type Patient = {
  mrn: string;
  name: string;
  initials: string;
  initialsClass: string;
  age: string;
  location: string;
  priority: string;
  priorityAlert: Alert;
  diagnosis: string;
  attending: string;
  admitted: string;
  insurance: string;
  allergies: string;
  allergyAlert: boolean;
  vitals: { icon: string; label: string; value: string; alert?: Alert }[];
  timeline: { icon: string; text: string; alert?: Alert }[];
};

export type HospitalActionModal = "admitPatient" | "declareCode" | "dispatchAmbulance";

interface HospitalManagementModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
  patient: Patient | null;
  onPatientClose: () => void;
  actionModal: HospitalActionModal | null;
  onActionModalClose: () => void;
}

const toOptions = (labels: string[]) => labels.map((label) => ({ value: label, label }));
const wardOptions = toOptions(["ICU-A", "ICU-B", "General Ward", "Pediatric Ward"]);
const priorityOptions = toOptions(["Routine", "Urgent", "Critical"]);
const codeOptions = toOptions([
  "Code Blue – Cardiac/Respiratory Arrest",
  "Code Red – Fire",
  "Code Grey – Security",
  "Code Pink – Infant Abduction",
]);
const unitOptions = toOptions(["AMB-01 – On base", "AMB-03 – On base", "AMB-05 – On base"]);

const fieldLabelClass = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const alertText = (alert?: Alert) => (alert ? `u-color-color-${alert}-500` : "");

// Overlays for the Hospital Management dashboard: the AI Clinical Copilot drawer (opened by "View full
// briefing"), the patient drawer (opened from Emergency Queue and Critical Patients), the Admit Patient /
// Declare Code / Dispatch Ambulance modals and scroll-to-top.
const HospitalManagementModal = ({
  copilotOpen,
  onCopilotClose,
  patient: selectedPatient,
  onPatientClose,
  actionModal,
  onActionModalClose,
}: HospitalManagementModalProps) => {
  // Keep showing the last patient while the drawer slides out after closing.
  const [patient, setPatient] = useState(selectedPatient);
  if (selectedPatient && selectedPatient !== patient) setPatient(selectedPatient);

  return (
    <>
      {/* ============ AI Copilot Slide-over Drawer ============ */}
      <Drawer
        open={copilotOpen}
        onClose={onCopilotClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin glass-panel"
        labelledBy="aiCopilotDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-135deg-color-primary-500-color-ac-2">
              <i className="icon-sparkles text-[14px] u-color-fff" />
            </span>
            <h2 id="aiCopilotDrawerTitle" className="font-display font-bold text-[15px]">
              AI Clinical Copilot
            </h2>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onCopilotClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <p className="text-[11.5px] mb-4 u-color-text-tertiary">
          Context-aware suggestions based on live ward, ICU and lab data.
        </p>
        <div className="space-y-3">
          <div className="ai-callout rounded-xl p-3">
            <p className="text-[12px] leading-snug font-medium">
              <i className="icon-alert-triangle text-[11px] me-1" />
              MRN-8821 vitals trending down — suggest immediate physician re-check and escalate to code team if SpO₂
              drops below 90%.
            </p>
          </div>
          <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[12px] leading-snug">
              <i className="icon-bed text-[11px] me-1 u-color-text-tertiary" />
              ICU-B at 92% — recommend pre-staging PW-2 beds 14–16 as overflow within the next 4–6 hours.
            </p>
          </div>
          <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[12px] leading-snug">
              <i className="icon-droplet text-[11px] me-1 u-color-text-tertiary" />
              Blood types O- and B- below 20% safety stock — auto-drafted donor outreach message ready to send.
            </p>
          </div>
          <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[12px] leading-snug">
              <i className="icon-clock text-[11px] me-1 u-color-text-tertiary" />
              OPD wait time up 22% vs. yesterday — suggest opening a third General Medicine counter for the 11am–2pm
              peak.
            </p>
          </div>
        </div>
        <div className="mt-5">
          <label htmlFor="copilotQuestion" className="text-[11px] font-semibold block mb-1.5 u-color-text-tertiary">
            Ask the copilot
          </label>
          <div className="flex items-center gap-2">
            <input
              id="copilotQuestion"
              type="text"
              placeholder="e.g. Which wards are near capacity?"
              className="w-full py-2.5 px-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
            <button type="button" className="btn btn-primary !px-3 !py-2.5" aria-label="ارسال">
              <i className="icon-send text-[13px]" />
            </button>
          </div>
        </div>
      </Drawer>

      {/* ============ Patient Detail Slide-over Drawer ============ */}
      <Drawer
        open={!!selectedPatient}
        onClose={onPatientClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin"
        labelledBy="patientDetailDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="patientDetailDrawerTitle" className="font-display font-bold text-[15px]">
            Patient Detail
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onPatientClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {patient && (
          <>
            <div className="flex items-center gap-3 mb-5">
              <span className="relative shrink-0">
                <span
                  className={`grid place-items-center size-14 rounded-full ${patient.initialsClass} text-[15px] font-bold`}
                >
                  {patient.initials}
                </span>
                <span
                  className={`absolute -bottom-0.5 -end-0.5 size-3.5 rounded-full border-2 u-background-color-${patient.priorityAlert}-500_border-color-surface-raised`}
                />
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold text-[15px] truncate">Patient {patient.name}</p>
                <p className="text-[12px] u-color-text-tertiary">
                  {patient.mrn} · {patient.age} · {patient.location}
                </p>
                <span className={`badge-soft badge-${patient.priorityAlert} mt-1.5`}>
                  <i className="icon-circle text-[7px]" />
                  {patient.priority}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-5">
              <button type="button" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-phone text-[12px]" />
                Family
              </button>
              <button type="button" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-file-text text-[12px]" />
                Chart
              </button>
              <button type="button" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-pill text-[12px]" />
                Meds
              </button>
            </div>
            <div className="space-y-2 text-[12px] mb-5">
              {[
                ["Diagnosis", patient.diagnosis],
                ["Attending", patient.attending],
                ["Admitted", patient.admitted],
                ["Insurance", patient.insurance],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="u-color-text-tertiary">حساسیت‌ها</span>
                <span className={`font-semibold${patient.allergyAlert ? " u-color-color-danger-500" : ""}`}>
                  {patient.allergies}
                </span>
              </div>
            </div>
            <h3 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">Live Vitals</h3>
            <ul className="space-y-2.5 text-[11.5px] mb-5">
              {patient.vitals.map((vital) => (
                <li key={vital.label} className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <i className={`${vital.icon} text-[11px] ${alertText(vital.alert) || "u-color-text-tertiary"}`} />
                    {vital.label}
                  </span>
                  <span className={`font-semibold ${alertText(vital.alert)}`}>{vital.value}</span>
                </li>
              ))}
            </ul>
            <h3 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">خط زمانی</h3>
            <ul className="space-y-2.5 text-[11.5px]">
              {patient.timeline.map((event) => (
                <li key={event.text} className="flex items-start gap-2">
                  <i
                    className={`${event.icon} text-[12px] mt-0.5 shrink-0 ${alertText(event.alert) || "u-color-text-tertiary"}`}
                  />
                  <span>{event.text}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Drawer>

      {/* ============ Admit Patient Modal ============ */}
      <Modal
        open={actionModal === "admitPatient"}
        onClose={onActionModalClose}
        dialogClassName="!max-w-[420px] p-5"
        labelledBy="admitPatientModalTitle"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="admitPatientModalTitle" className="font-display font-bold text-[15px]">
            Admit Patient
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onActionModalClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label htmlFor="admitPatientName" className={fieldLabelClass}>
              Patient Name
            </label>
            <input id="admitPatientName" type="text" placeholder="Full name" className="w-full field-control" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="admitPatientWard" className={fieldLabelClass}>
                Ward
              </label>
              <Select inputId="admitPatientWard" options={wardOptions} defaultValue={wardOptions[0].value} />
            </div>
            <div>
              <label htmlFor="admitPatientPriority" className={fieldLabelClass}>
                اولویت
              </label>
              <Select
                inputId="admitPatientPriority"
                options={priorityOptions}
                defaultValue={priorityOptions[0].value}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-5">
          <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onActionModalClose}>
            انصراف
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onActionModalClose}>
            Admit
          </button>
        </div>
      </Modal>

      {/* ============ Declare Code Modal ============ */}
      <Modal
        open={actionModal === "declareCode"}
        onClose={onActionModalClose}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
        labelledBy="declareCodeModalTitle"
      >
        <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-danger-100_color-color-danger-700">
          <i className="icon-siren text-[18px]" />
        </span>
        <p id="declareCodeModalTitle" className="font-display font-bold text-[15px] mb-1">
          Declare emergency code?
        </p>
        <p className="text-[12.5px] mb-4 u-color-text-tertiary">
          This will alert the on-call rapid-response team and page all relevant staff immediately.
        </p>
        <Select
          className="w-full mb-4 text-left"
          aria-label="Emergency code"
          options={codeOptions}
          defaultValue={codeOptions[0].value}
        />
        <div className="flex items-center gap-2 w-full">
          <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onActionModalClose}>
            انصراف
          </button>
          <button
            type="button"
            className="btn !text-[12.5px] flex-1 u-background-color-danger-600_color-fff"
            onClick={onActionModalClose}
          >
            Declare Code
          </button>
        </div>
      </Modal>

      {/* ============ Dispatch Ambulance Modal ============ */}
      <Modal
        open={actionModal === "dispatchAmbulance"}
        onClose={onActionModalClose}
        dialogClassName="!max-w-[420px] p-5"
        labelledBy="dispatchAmbulanceModalTitle"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="dispatchAmbulanceModalTitle" className="font-display font-bold text-[15px]">
            Dispatch Ambulance
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onActionModalClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label htmlFor="dispatchPickup" className={fieldLabelClass}>
              Pickup Location
            </label>
            <input
              id="dispatchPickup"
              type="text"
              placeholder="Address or coordinates"
              className="w-full field-control"
            />
          </div>
          <div>
            <label htmlFor="dispatchUnit" className={fieldLabelClass}>
              Available Unit
            </label>
            <Select inputId="dispatchUnit" options={unitOptions} defaultValue={unitOptions[0].value} />
          </div>
        </div>
        <div className="flex items-center gap-2 mt-5">
          <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onActionModalClose}>
            انصراف
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onActionModalClose}>
            Dispatch
          </button>
        </div>
      </Modal>

      <ScrollToTop />
    </>
  );
};

export default HospitalManagementModal;
