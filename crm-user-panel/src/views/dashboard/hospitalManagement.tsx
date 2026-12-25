import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { bloodBankOptions, bloodBankSeries } from "./charts/hospitalManagementCharts";
import HospitalManagementModal, { type HospitalActionModal, type Patient } from "./modal/hospitalManagementModal";

// Emergency Queue and Critical Patients list the same four patients, in this order.
const patients: Patient[] = [
  {
    mrn: "MRN-8821",
    name: "K. Ferro",
    initials: "KF",
    initialsClass: "badge-solid-danger",
    age: "54M",
    location: "ICU-B, Bed 4",
    priority: "Critical · P1",
    priorityAlert: "danger",
    diagnosis: "STEMI, suspected",
    attending: "Dr. Reyes",
    admitted: "Jul 22, 2026 · 7:52 AM",
    insurance: "BlueShield Premier",
    allergies: "Penicillin",
    allergyAlert: true,
    vitals: [
      { icon: "icon-heart-pulse", label: "Heart rate", value: "128 bpm", alert: "danger" },
      { icon: "icon-wind", label: "SpO₂", value: "91%", alert: "warning" },
      { icon: "icon-activity", label: "Blood pressure", value: "88 / 54 mmHg" },
      { icon: "icon-thermometer", label: "Temperature", value: "38.9°C" },
    ],
    timeline: [
      { icon: "icon-siren", text: "Escalated to ICU-B · 18 min ago", alert: "danger" },
      { icon: "icon-test-tube", text: "Troponin panel ordered stat · 22 min ago" },
      { icon: "icon-ambulance", text: "Arrived via Ambulance AMB-04 · 40 min ago" },
    ],
  },
  {
    mrn: "MRN-8834",
    name: "R. Danso",
    initials: "RD",
    initialsClass: "badge-solid-warning",
    age: "8M",
    location: "ICU-B, Bed 7",
    priority: "Critical · P1",
    priorityAlert: "danger",
    diagnosis: "Anaphylaxis",
    attending: "Dr. Okafor",
    admitted: "Jul 22, 2026 · 7:58 AM",
    insurance: "CarePlus Family",
    allergies: "Tree nuts",
    allergyAlert: true,
    vitals: [
      { icon: "icon-heart-pulse", label: "Heart rate", value: "104 bpm" },
      { icon: "icon-wind", label: "SpO₂", value: "96%" },
      { icon: "icon-activity", label: "Blood pressure", value: "102 / 68 mmHg" },
      { icon: "icon-thermometer", label: "Temperature", value: "37.4°C" },
    ],
    timeline: [
      { icon: "icon-bed", text: "Moved to ICU-B for observation · 8 min ago" },
      { icon: "icon-syringe", text: "Epinephrine administered · 12 min ago", alert: "danger" },
      { icon: "icon-ambulance", text: "Arrived at Bay ER-1 · 20 min ago" },
    ],
  },
  {
    mrn: "MRN-8790",
    name: "T. Wexler",
    initials: "TW",
    initialsClass: "badge-solid-info",
    age: "32F",
    location: "Post-Op, Bed 2",
    priority: "Urgent · P2",
    priorityAlert: "warning",
    diagnosis: "Compound fracture, tibia",
    attending: "Dr. Lindqvist",
    admitted: "Jul 22, 2026 · 6:40 AM",
    insurance: "Aetna Choice",
    allergies: "None known",
    allergyAlert: false,
    vitals: [
      { icon: "icon-heart-pulse", label: "Heart rate", value: "86 bpm" },
      { icon: "icon-wind", label: "SpO₂", value: "98%" },
      { icon: "icon-activity", label: "Blood pressure", value: "118 / 76 mmHg" },
      { icon: "icon-thermometer", label: "Temperature", value: "37.1°C" },
    ],
    timeline: [
      { icon: "icon-activity", text: "Moved to post-op recovery · 25 min ago" },
      { icon: "icon-scan", text: "X-ray reviewed by orthopedics · 1 hr ago" },
      { icon: "icon-ambulance", text: "Arrived at Bay ER-6 · 2 hr ago" },
    ],
  },
  {
    mrn: "MRN-8865",
    name: "N. Osei",
    initials: "NO",
    initialsClass: "badge-solid-success",
    age: "67M",
    location: "General Ward, Bed 19",
    priority: "Urgent · P2",
    priorityAlert: "warning",
    diagnosis: "Acute abdominal pain",
    attending: "Dr. Haddad",
    admitted: "Jul 22, 2026 · 8:05 AM",
    insurance: "Medicare Advantage",
    allergies: "Sulfa drugs",
    allergyAlert: true,
    vitals: [
      { icon: "icon-heart-pulse", label: "Heart rate", value: "78 bpm" },
      { icon: "icon-wind", label: "SpO₂", value: "99%" },
      { icon: "icon-activity", label: "Blood pressure", value: "122 / 80 mmHg" },
      { icon: "icon-thermometer", label: "Temperature", value: "37.6°C" },
    ],
    timeline: [
      { icon: "icon-scan", text: "CT abdomen scheduled · 5 min ago" },
      { icon: "icon-test-tube", text: "Bloods drawn · 11 min ago" },
      { icon: "icon-clipboard-plus", text: "Triaged at waiting bay · 14 min ago" },
    ],
  },
];

const admissionMrns = ["MRN-8821", "MRN-8834", "MRN-7742", "MRN-7715", "MRN-7702", "MRN-7688"];

const HospitalManagement = () => {
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [actionModal, setActionModal] = useState<HospitalActionModal | null>(null);
  const [selectedAdmissions, setSelectedAdmissions] = useState<string[]>([]);
  const allAdmissionsSelected = selectedAdmissions.length === admissionMrns.length;

  const toggleAdmission = (mrn: string) =>
    setSelectedAdmissions((mrns) => (mrns.includes(mrn) ? mrns.filter((item) => item !== mrn) : [...mrns, mrn]));

  return (
    <>
      <Breadcrumb title="مدیریت بیمارستان" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Header ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide flex items-center gap-1.5 u-color-color-danger-500">
              <span className="relative flex size-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-danger-500" />
                <span className="relative inline-flex rounded-full size-1.5 u-background-color-danger-500" />
              </span>
              Smart Healthcare Operations Center
            </p>
            <h1 className="font-display font-bold text-[21px] mt-0.5">St. Aldric Medical Center — Command Console</h1>
          </div>
        </div>
        {/* ============ Hospital Vitals Command Bridge ============ */}
        <div className="vitals-bridge animate-rise-in">
          {/* Ambient ECG trace threading the top edge */}
          <svg className="vitals-bridge__ecg" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,30 L140,30 L160,10 L180,50 L200,30 L230,30 L250,4 L262,56 L274,30 L320,30 L340,30 L360,16 L380,44 L400,30 L1200,30" />
          </svg>
          <div className="vitals-bridge__grid">
            {/* Live status + score readout */}
            <div className="vitals-bridge__score">
              <p className="vitals-bridge__eyebrow">
                <span className="vitals-bridge__dot" />
                Live Hospital Vitals
              </p>
              <div className="vitals-bridge__score-row">
                <span className="vitals-bridge__score-num counter-up">97</span>
                <span className="vitals-bridge__score-unit">/100</span>
              </div>
              <p className="vitals-bridge__score-label">Operating Normally</p>
              <div className="vitals-bridge__score-foot">
                <i className="icon-trending-up" />
                +2.1 pts this week
              </div>
            </div>
            {/* Vital sign tiles */}
            <div className="vitals-bridge__tiles">
              <div className="vital-tile">
                <div className="vital-tile__head">
                  <i className="icon-smile" />
                  <span>Patient Satisfaction</span>
                </div>
                <div className="vital-tile__val">
                  94<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[94%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div className="vital-tile">
                <div className="vital-tile__head">
                  <i className="icon-siren" />
                  <span>Emergency Readiness</span>
                </div>
                <div className="vital-tile__val">
                  91<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[91%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div className="vital-tile">
                <div className="vital-tile__head">
                  <i className="icon-bed" />
                  <span>Bed Occupancy</span>
                </div>
                <div className="vital-tile__val">
                  87<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[87%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
              <div className="vital-tile vital-tile--alert">
                <div className="vital-tile__head">
                  <i className="icon-activity" />
                  <span>ICU Capacity</span>
                </div>
                <div className="vital-tile__val">
                  92<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[92%] bg-[var(--color-danger-500)]" />
                </div>
              </div>
              <div className="vital-tile">
                <div className="vital-tile__head">
                  <i className="icon-stethoscope" />
                  <span>Doctor Availability</span>
                </div>
                <div className="vital-tile__val">
                  75<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[75%] bg-[var(--color-info-500)]" />
                </div>
              </div>
              <div className="vital-tile">
                <div className="vital-tile__head">
                  <i className="icon-heart-pulse" />
                  <span>Surgery Success</span>
                </div>
                <div className="vital-tile__val">
                  98.6<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[98.6%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div className="vital-tile">
                <div className="vital-tile__head">
                  <i className="icon-shield-check" />
                  <span>Clinical Quality</span>
                </div>
                <div className="vital-tile__val">
                  96<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[96%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div className="vital-tile">
                <div className="vital-tile__head">
                  <i className="icon-gauge" />
                  <span>Hospital Efficiency</span>
                </div>
                <div className="vital-tile__val">
                  89<small>%</small>
                </div>
                <div className="vital-tile__bar">
                  <span className="w-[89%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
            </div>
            {/* AI Executive Summary */}
            <div className="vitals-bridge__ai">
              <div className="vitals-bridge__ai-head">
                <span className="vitals-bridge__ai-icon">
                  <i className="icon-sparkles" />
                </span>
                <div>
                  <h3>AI Executive Summary</h3>
                  <p>96% confidence · generated 2 min ago</p>
                </div>
              </div>
              <p className="vitals-bridge__ai-text">
                Hospital operating within normal parameters. ICU trending toward capacity in the next 6 hours — overflow
                protocol pre-staged. Surgery success rate up 0.4pt week-over-week; doctor availability is the
                lowest-scoring metric due to 6 staff on leave in Radiology and Neurology.
              </p>
              <div className="vitals-bridge__ai-tags">
                <span>
                  <i className="icon-alert-triangle" />3 critical alerts
                </span>
                <span>
                  <i className="icon-users" />6 staff on leave
                </span>
              </div>
              <button type="button" className="vitals-bridge__ai-cta" onClick={() => setCopilotOpen(true)}>
                View full briefing
                <i className="icon-arrow-right" />
              </button>
            </div>
          </div>
        </div>
        {/* ============ Bento Row 1: Emergency Queue focal + ICU Capacity + Ambulance Tracking ============ */}
        <div className="bento-grid">
          {/* Emergency Queue — gradient-border focal panel */}
          <article className="col-span-12 lg:col-span-5 rounded-2xl p-[1.5px] animate-rise-in hospital-emergency-queue-gradient">
            <div className="rounded-2xl h-full p-5 u-background-surface-raised">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-9 rounded-lg badge-solid-danger">
                    <i className="icon-siren text-[16px]" />
                  </span>
                  <div>
                    <h2 className="font-display font-bold text-[14.5px]">Emergency Queue</h2>
                    <p className="text-[10.5px] u-color-text-tertiary">Triage priority · live</p>
                  </div>
                </div>
                <span className="badge-soft badge-danger">
                  <span className="relative flex size-1.5 me-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-danger-500" />
                    <span className="relative inline-flex rounded-full size-1.5 u-background-color-danger-500" />
                  </span>
                  4 critical
                </span>
              </div>
              <ul className="space-y-2">
                <li
                  className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-background-color-mix-in-oklab-color-danger-500-8-surface-sun"
                  tabIndex={0}
                  aria-label={`View patient ${patients[0].name}`}
                  onClick={() => setSelectedPatient(patients[0])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedPatient(patients[0]);
                    }
                  }}
                >
                  <span className="relative shrink-0">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-02.jpg"
                      className="size-9 rounded-full object-cover"
                      alt="Patient K. Ferro profile photo"
                    />
                    <span className="absolute -top-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-danger-500_border-color-surface-raised" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="block text-[12.5px] font-semibold truncate">Patient K. Ferro · 54M</span>
                      <span className="badge-soft badge-danger text-[9px] shrink-0">P1 Critical</span>
                    </span>
                    <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">
                      MRN-8821 · Chest pain · STEMI suspected · Bay ER-3
                    </span>
                  </span>
                  <span className="text-[10.5px] font-semibold shrink-0 u-color-color-danger-500">0 min</span>
                </li>
                <li
                  className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-background-color-mix-in-oklab-color-danger-500-8-surface-sun"
                  tabIndex={0}
                  aria-label={`View patient ${patients[1].name}`}
                  onClick={() => setSelectedPatient(patients[1])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedPatient(patients[1]);
                    }
                  }}
                >
                  <span className="relative shrink-0">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-03.jpg"
                      className="size-9 rounded-full object-cover"
                      alt="Patient R. Danso profile photo"
                    />
                    <span className="absolute -top-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-danger-500_border-color-surface-raised" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="block text-[12.5px] font-semibold truncate">Patient R. Danso · 8M</span>
                      <span className="badge-soft badge-danger text-[9px] shrink-0">P1 Critical</span>
                    </span>
                    <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">
                      MRN-8834 · Severe allergic reaction · Bay ER-1
                    </span>
                  </span>
                  <span className="text-[10.5px] font-semibold shrink-0 u-color-color-danger-500">2 min</span>
                </li>
                <li
                  className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-background-color-mix-in-oklab-color-warning-500-8-surface-su"
                  tabIndex={0}
                  aria-label={`View patient ${patients[2].name}`}
                  onClick={() => setSelectedPatient(patients[2])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedPatient(patients[2]);
                    }
                  }}
                >
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    className="size-9 rounded-full object-cover shrink-0"
                    alt="Patient T. Wexler profile photo"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="block text-[12.5px] font-semibold truncate">Patient T. Wexler · 32F</span>
                      <span className="badge-soft badge-warning text-[9px] shrink-0">P2 Urgent</span>
                    </span>
                    <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">
                      MRN-8790 · Compound fracture, tibia · Bay ER-6
                    </span>
                  </span>
                  <span className="text-[10.5px] font-semibold shrink-0 u-color-color-warning-500">9 min</span>
                </li>
                <li
                  className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-background-color-mix-in-oklab-color-warning-500-8-surface-su"
                  tabIndex={0}
                  aria-label={`View patient ${patients[3].name}`}
                  onClick={() => setSelectedPatient(patients[3])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedPatient(patients[3]);
                    }
                  }}
                >
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-19.jpg"
                    className="size-9 rounded-full object-cover shrink-0"
                    alt="Patient N. Osei profile photo"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="block text-[12.5px] font-semibold truncate">Patient N. Osei · 67M</span>
                      <span className="badge-soft badge-warning text-[9px] shrink-0">P2 Urgent</span>
                    </span>
                    <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">
                      MRN-8865 · Acute abdominal pain · Waiting bay
                    </span>
                  </span>
                  <span className="text-[10.5px] font-semibold shrink-0 u-color-color-warning-500">14 min</span>
                </li>
              </ul>
            </div>
          </article>
          {/* ICU Capacity bed map */}
          <article className="surface-card is-interactive col-span-6 lg:col-span-3 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[11px] flex items-center gap-1.5 u-color-text-tertiary">
                <i className="icon-activity text-[11px]" />
                ICU Capacity
              </h2>
              <span className="badge-soft badge-danger text-[9.5px]">Near capacity</span>
            </div>
            <div className="flex items-end gap-2 mt-2">
              <span className="font-display font-extrabold text-[28px] leading-none counter-up">92%</span>
              <span className="text-[10.5px] mb-0.5 u-color-text-tertiary">33 / 36 beds</span>
            </div>
            <div className="grid grid-cols-6 gap-1 mt-3" title="Each square represents one ICU bed">
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded u-background-color-danger-500" />
              <span className="aspect-square rounded border-2 border-dashed u-border-color-color-success-500" />
              <span className="aspect-square rounded border-2 border-dashed u-border-color-color-success-500" />
              <span className="aspect-square rounded border-2 border-dashed u-border-color-color-success-500" />
            </div>
            <div className="flex items-center gap-3 mt-3 text-[10px] u-color-text-tertiary">
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-sm u-background-color-danger-500" />
                اشغال
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-sm border-2 border-dashed u-border-color-color-success-500" />
                باز
              </span>
            </div>
          </article>
          {/* Ambulance Tracking — ETA rail */}
          <div className="surface-card is-interactive col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in amb-rail">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[13px] flex items-center gap-1.5">
                <i className="icon-ambulance text-[13px]" />
                Ambulance Tracking
              </h2>
              <span className="badge-soft badge-info">
                <span className="relative flex size-1.5 me-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-info-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-info-500" />
                </span>
                6 en route
              </span>
            </div>
            <ul className="amb-rail__list scroll-thin">
              <li className="amb-rail__item amb-rail__item--critical">
                <span className="amb-rail__eta">
                  3<small>دقیقه</small>
                </span>
                <span className="amb-rail__track">
                  <span className="amb-rail__dot" />
                  <span className="amb-rail__line" />
                </span>
                <span className="amb-rail__body">
                  <span className="amb-rail__unit">
                    Unit AMB-04 <i className="icon-ambulance" />
                  </span>
                  <span className="amb-rail__note">Cardiac case · from I-40 exit 12</span>
                </span>
              </li>
              <li className="amb-rail__item amb-rail__item--warn">
                <span className="amb-rail__eta">
                  7<small>دقیقه</small>
                </span>
                <span className="amb-rail__track">
                  <span className="amb-rail__dot" />
                  <span className="amb-rail__line" />
                </span>
                <span className="amb-rail__body">
                  <span className="amb-rail__unit">
                    Unit AMB-11 <i className="icon-ambulance" />
                  </span>
                  <span className="amb-rail__note">MVA, 2 patients · Route 9</span>
                </span>
              </li>
              <li className="amb-rail__item">
                <span className="amb-rail__eta">
                  11<small>دقیقه</small>
                </span>
                <span className="amb-rail__track">
                  <span className="amb-rail__dot" />
                  <span className="amb-rail__line" />
                </span>
                <span className="amb-rail__body">
                  <span className="amb-rail__unit">
                    Unit AMB-02 <i className="icon-ambulance" />
                  </span>
                  <span className="amb-rail__note">Transfer from Riverside Clinic</span>
                </span>
              </li>
              <li className="amb-rail__item">
                <span className="amb-rail__eta">
                  14<small>دقیقه</small>
                </span>
                <span className="amb-rail__track">
                  <span className="amb-rail__dot" />
                  <span className="amb-rail__line" />
                </span>
                <span className="amb-rail__body">
                  <span className="amb-rail__unit">
                    Unit AMB-09 <i className="icon-ambulance" />
                  </span>
                  <span className="amb-rail__note">Fall injury · Maple Senior Living</span>
                </span>
              </li>
              <li className="amb-rail__item">
                <span className="amb-rail__eta">
                  18<small>دقیقه</small>
                </span>
                <span className="amb-rail__track">
                  <span className="amb-rail__dot" />
                  <span className="amb-rail__line" />
                </span>
                <span className="amb-rail__body">
                  <span className="amb-rail__unit">
                    Unit AMB-07 <i className="icon-ambulance" />
                  </span>
                  <span className="amb-rail__note">Non-urgent transport</span>
                </span>
              </li>
              <li className="amb-rail__item amb-rail__item--last">
                <span className="amb-rail__eta">
                  24<small>دقیقه</small>
                </span>
                <span className="amb-rail__track">
                  <span className="amb-rail__dot" />
                </span>
                <span className="amb-rail__body">
                  <span className="amb-rail__unit">
                    Unit AMB-13 <i className="icon-ambulance" />
                  </span>
                  <span className="amb-rail__note">Dialysis patient transport</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Patient Flow Monitor + Live Bed Occupancy ============ */}
        <div className="bento-grid">
          {/* Patient Flow Monitor — stepped funnel */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <h2 className="font-display font-bold text-[15px]">Patient Flow Monitor</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Admission → triage → treatment → discharge · today
                </p>
              </div>
              <button type="button" className="header-icon-btn" aria-label="Collapse panel" title="جمع‌شونده">
                <i className="icon-chevron-up text-[13px]" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <div className="rounded-xl py-4 u-background-color-mix-in-oklab-color-primary-500-12-surface-s">
                  <i className="icon-clipboard-plus text-[18px] u-color-color-primary-600" />
                  <p className="font-display font-bold text-[19px] mt-1.5 counter-up">128</p>
                  <p className="text-[10px] u-color-text-tertiary">بستری‌شده</p>
                </div>
              </div>
              <div className="text-center">
                <div className="rounded-xl py-4 u-background-color-mix-in-oklab-color-warning-500-12-surface-s">
                  <i className="icon-stethoscope text-[18px] u-color-color-warning-500" />
                  <p className="font-display font-bold text-[19px] mt-1.5 counter-up">96</p>
                  <p className="text-[10px] u-color-text-tertiary">Triaged</p>
                </div>
              </div>
              <div className="text-center">
                <div className="rounded-xl py-4 u-background-color-mix-in-oklab-color-info-500-12-surface-sunk">
                  <i className="icon-heart-pulse text-[18px] u-color-color-info-500" />
                  <p className="font-display font-bold text-[19px] mt-1.5 counter-up">71</p>
                  <p className="text-[10px] u-color-text-tertiary">In treatment</p>
                </div>
              </div>
              <div className="text-center">
                <div className="rounded-xl py-4 bg-[color-mix(in_oklab,var(--color-success-500)_14%,var(--surface-sunken))]">
                  <i className="icon-log-out text-[18px] u-color-color-success-600" />
                  <p className="font-display font-bold text-[19px] mt-1.5 counter-up">54</p>
                  <p className="text-[10px] u-color-text-tertiary">ترخیص‌شده</p>
                </div>
              </div>
            </div>
            <div className="flex items-center mt-3 h-2 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="w-full hospital-discharge-funnel-gradient" />
            </div>
            <p className="text-[10.5px] mt-2.5 u-color-text-tertiary">
              Avg. length of stay 2.4 days · 42% funnel conversion admission-to-discharge today
            </p>
          </div>
          {/* Live Bed Occupancy */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-1.5">
                <i className="icon-bed text-[14px]" />
                Live Bed Occupancy
              </h2>
              <span className="badge-soft badge-warning">87.4% full</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold">General Ward · GW-1</span>
                  <span className="u-color-text-tertiary">142 / 160</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[88.7%] hospital-progress-gradient-warning" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold">ICU-B</span>
                  <span className="u-color-text-tertiary">33 / 36</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[91.6%] hospital-progress-gradient-danger" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold">Pediatrics · PW-2</span>
                  <span className="u-color-text-tertiary">38 / 60</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[63.3%] hospital-progress-gradient-info" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold">Maternity · MW-1</span>
                  <span className="u-color-text-tertiary">21 / 40</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[52.5%] hospital-progress-gradient-success" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Doctor Availability + Nurse Assignment ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Doctor Availability</h2>
              <span className="badge-soft badge-success">18 on duty</span>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-01.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Dr. Reyes profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Dr. Reyes</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Cardiology</span>
                </span>
                <span className="badge-soft badge-success shrink-0">در دسترس</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Dr. Kwan profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Dr. Kwan</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Neurology</span>
                </span>
                <span className="badge-soft badge-success shrink-0">در دسترس</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Dr. Patel profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-warning-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Dr. Patel</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">In surgery</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">In surgery</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Dr. Ochoa profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Dr. Ochoa</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Pediatrics</span>
                </span>
                <span className="badge-soft badge-success shrink-0">در دسترس</span>
              </li>
            </ul>
            <button
              type="button"
              className="w-full text-center text-[11.5px] font-semibold mt-2 py-2 rounded-lg u-background-surface-sunken_color-text-secondary"
            >
              +10 more staff on duty
            </button>
          </div>
          {/* Nurse Assignment */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Nurse Assignment</h2>
              <Link to="#" className="text-[11.5px] font-semibold u-color-color-primary-600">
                Roster
              </Link>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-8 rounded-full object-cover shrink-0"
                  alt="Nurse J. Farrow profile photo"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Nurse J. Farrow</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">ICU-B · 6 patients</span>
                </span>
                <span className="badge-soft badge-danger">Full load</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-10.jpg"
                  className="size-8 rounded-full object-cover shrink-0"
                  alt="Nurse M. Castell profile photo"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Nurse M. Castell</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">General Ward GW-1 · 8 patients</span>
                </span>
                <span className="badge-soft badge-warning">High load</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-16.jpg"
                  className="size-8 rounded-full object-cover shrink-0"
                  alt="Nurse P. Nakamura profile photo"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Nurse P. Nakamura</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Pediatrics PW-2 · 4 patients</span>
                </span>
                <span className="badge-soft badge-success">عادی</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-22.jpg"
                  className="size-8 rounded-full object-cover shrink-0"
                  alt="Nurse E. Gallo profile photo"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Nurse E. Gallo</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Maternity MW-1 · 3 patients</span>
                </span>
                <span className="badge-soft badge-success">عادی</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-27.jpg"
                  className="size-8 rounded-full object-cover shrink-0"
                  alt="Nurse T. Ariyo profile photo"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Nurse T. Ariyo</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Post-Op Recovery · 7 patients</span>
                </span>
                <span className="badge-soft badge-warning">High load</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Pharmacy Alerts + Blood Bank Status + Medical Inventory ============ */}
        <div className="bento-grid">
          {/* Pharmacy Alerts */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px] flex items-center gap-1.5">
                <i className="icon-pill text-[13px]" />
                Pharmacy Alerts
              </h2>
              <span className="badge-soft badge-danger">3 low stock</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between p-2.5 rounded-xl u-background-color-mix-in-oklab-color-danger-500-6-surface-sun">
                <span className="text-[12px] font-medium">Epinephrine 1mg/mL</span>
                <span className="text-[11px] font-semibold u-color-color-danger-500">8 units left</span>
              </li>
              <li className="flex items-center justify-between p-2.5 rounded-xl u-background-color-mix-in-oklab-color-danger-500-6-surface-sun">
                <span className="text-[12px] font-medium">Insulin Glargine</span>
                <span className="text-[11px] font-semibold u-color-color-danger-500">14 units left</span>
              </li>
              <li className="flex items-center justify-between p-2.5 rounded-xl u-background-color-mix-in-oklab-color-warning-500-6-surface-su">
                <span className="text-[12px] font-medium">Amoxicillin 500mg</span>
                <span className="text-[11px] font-semibold u-color-color-warning-500">62 units left</span>
              </li>
            </ul>
          </div>
          {/* Blood Bank Status */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px] flex items-center gap-1.5">
                <i className="icon-droplet text-[13px]" />
                Blood Bank Status
              </h2>
              <Link to="#" className="text-[11px] font-semibold u-color-color-primary-600">
                Full inventory
              </Link>
            </div>
            <div className="u-height-130px">
              <Chart type="bar" height={130} options={bloodBankOptions} series={bloodBankSeries} />
            </div>
          </div>
          {/* Medical Inventory */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-4 flex items-center gap-1.5">
              <i className="icon-boxes text-[13px]" />
              Medical Inventory
            </h2>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-syringe text-[11px]" />
                    Surgical gloves (boxes)
                  </span>
                  <span className="font-semibold">1,240</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-78_background-color-success-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-package text-[11px]" />
                    IV fluid bags
                  </span>
                  <span className="font-semibold">420</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[46%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-scan text-[11px]" />
                    PPE / N95 masks
                  </span>
                  <span className="font-semibold">3,180</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-91_background-color-success-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-flask-conical text-[11px]" />
                    Suture kits
                  </span>
                  <span className="font-semibold">96</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[24%] bg-[var(--color-danger-500)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Critical Patients (vitals) + Insurance Approval Queue ============ */}
        <div className="bento-grid">
          {/* Critical Patients */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-1.5">
                <i className="icon-heart-pulse text-[14px] u-color-color-danger-500" />
                Critical Patients · Vitals
              </h2>
              <span className="badge-soft badge-danger">4 monitored</span>
            </div>
            <ul className="space-y-2.5">
              <li
                className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-border-1px-solid-border-subtle"
                tabIndex={0}
                aria-label={`View patient ${patients[0].name}`}
                onClick={() => setSelectedPatient(patients[0])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedPatient(patients[0]);
                  }
                }}
              >
                <span className="grid place-items-center size-9 rounded-full badge-solid-danger text-[10px] font-bold shrink-0">
                  KF
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">K. Ferro · ICU-B / Bed 4</span>
                  <span className="flex items-center gap-2.5 text-[10px] mt-0.5 u-color-text-tertiary">
                    <span>
                      HR <b className="u-color-color-danger-500">128</b>
                    </span>
                    <span>
                      SpO₂ <b className="u-color-color-warning-500">91%</b>
                    </span>
                    <span>BP 88/54</span>
                  </span>
                </span>
                <span className="badge-soft badge-danger shrink-0">Unstable</span>
              </li>
              <li
                className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-border-1px-solid-border-subtle"
                tabIndex={0}
                aria-label={`View patient ${patients[1].name}`}
                onClick={() => setSelectedPatient(patients[1])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedPatient(patients[1]);
                  }
                }}
              >
                <span className="grid place-items-center size-9 rounded-full badge-solid-warning text-[10px] font-bold shrink-0">
                  RD
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">R. Danso · ICU-B / Bed 7</span>
                  <span className="flex items-center gap-2.5 text-[10px] mt-0.5 u-color-text-tertiary">
                    <span>
                      HR <b className="u-color-text-secondary">104</b>
                    </span>
                    <span>
                      SpO₂ <b className="u-color-text-secondary">96%</b>
                    </span>
                    <span>BP 102/68</span>
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Guarded</span>
              </li>
              <li
                className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-border-1px-solid-border-subtle"
                tabIndex={0}
                aria-label={`View patient ${patients[2].name}`}
                onClick={() => setSelectedPatient(patients[2])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedPatient(patients[2]);
                  }
                }}
              >
                <span className="grid place-items-center size-9 rounded-full badge-solid-info text-[10px] font-bold shrink-0">
                  TW
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">T. Wexler · Post-Op / Bed 2</span>
                  <span className="flex items-center gap-2.5 text-[10px] mt-0.5 u-color-text-tertiary">
                    <span>
                      HR <b className="u-color-text-secondary">86</b>
                    </span>
                    <span>
                      SpO₂ <b className="u-color-text-secondary">98%</b>
                    </span>
                    <span>BP 118/76</span>
                  </span>
                </span>
                <span className="badge-soft badge-success shrink-0">پایدار</span>
              </li>
              <li
                className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer is-interactive u-border-1px-solid-border-subtle"
                tabIndex={0}
                aria-label={`View patient ${patients[3].name}`}
                onClick={() => setSelectedPatient(patients[3])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedPatient(patients[3]);
                  }
                }}
              >
                <span className="grid place-items-center size-9 rounded-full badge-solid-success text-[10px] font-bold shrink-0">
                  NO
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">N. Osei · General Ward / Bed 19</span>
                  <span className="flex items-center gap-2.5 text-[10px] mt-0.5 u-color-text-tertiary">
                    <span>
                      HR <b className="u-color-text-secondary">78</b>
                    </span>
                    <span>
                      SpO₂ <b className="u-color-text-secondary">99%</b>
                    </span>
                    <span>BP 122/80</span>
                  </span>
                </span>
                <span className="badge-soft badge-success shrink-0">پایدار</span>
              </li>
            </ul>
          </div>
          {/* Insurance Approval Queue */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Insurance Approval Queue</h2>
              <span className="badge-soft badge-info">6 pending</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Cardiac cath · MRN-8821</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    BlueShield Premier · submitted 40 min ago
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Reviewing</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">MRI — lumbar spine · MRN-7742</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    Meridian Health Plan · submitted yesterday
                  </span>
                </span>
                <span className="badge-soft badge-success shrink-0">تأییدشده</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Knee arthroscopy · MRN-7761</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    Cascade Mutual · submitted 2 days ago
                  </span>
                </span>
                <span className="badge-soft badge-danger shrink-0">Denied</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">In-patient stay ext. · MRN-7702</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    BlueShield Premier · submitted 3 hours ago
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Reviewing</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Infection Monitoring + Equipment Health ============ */}
        <div className="bento-grid">
          {/* Infection Monitoring */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in infect-card">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-1.5">
                <i className="icon-shield-check text-[14px] u-color-color-success-500" />
                Infection Monitoring
              </h2>
              <span className="badge-soft badge-success">Within threshold</span>
            </div>
            <div className="infect-card__grid">
              <div className="infect-card__ward">
                <p className="infect-card__code">ICU-B</p>
                <div className="infect-card__ring [--pct:0.4] [--clr:var(--color-success-500)]">
                  <span>
                    0.4<small>%</small>
                  </span>
                </div>
              </div>
              <div className="infect-card__ward">
                <p className="infect-card__code">GW-1</p>
                <div className="infect-card__ring [--pct:1.8] [--clr:var(--color-warning-500)]">
                  <span>
                    1.8<small>%</small>
                  </span>
                </div>
              </div>
              <div className="infect-card__ward">
                <p className="infect-card__code">PW-2</p>
                <div className="infect-card__ring [--pct:0.2] [--clr:var(--color-success-500)]">
                  <span>
                    0.2<small>%</small>
                  </span>
                </div>
              </div>
              <div className="infect-card__ward">
                <p className="infect-card__code">MW-1</p>
                <div className="infect-card__ring [--pct:0.01] [--clr:var(--color-success-500)]">
                  <span>
                    0.0<small>%</small>
                  </span>
                </div>
              </div>
              <div className="infect-card__ward infect-card__ward--alert">
                <p className="infect-card__code">Post-Op</p>
                <div className="infect-card__ring [--pct:3.1] [--clr:var(--color-danger-500)]">
                  <span>
                    3.1<small>%</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* Equipment Health */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Equipment Health</h2>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-success shrink-0">
                  <i className="icon-activity text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">CT Scanner · Radiology-2</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Last serviced Jul 10</span>
                </span>
                <span className="badge-soft badge-success">عملیاتی</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-warning shrink-0">
                  <i className="icon-heart-pulse text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Ventilator VT-06 · ICU-B</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Calibration due in 2 days</span>
                </span>
                <span className="badge-soft badge-warning">Maintenance due</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Appointment Timeline + Patient Admission Flow + Recent Medical Activities ============ */}
        <div className="bento-grid">
          {/* Appointment Timeline */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-4">Appointment Timeline</h2>
            <ul className="space-y-0">
              <li className="flex gap-3">
                <span className="text-[10.5px] font-semibold w-11 shrink-0 pt-0.5 u-color-text-tertiary">9:00a</span>
                <div className="min-w-0 flex-1 pb-4 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-primary-500" />
                  <p className="text-[12px] font-semibold">Follow-up · D. Voss</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Dr. Reyes · Cardiology, Room 204</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[10.5px] font-semibold w-11 shrink-0 pt-0.5 u-color-text-tertiary">10:30a</span>
                <div className="min-w-0 flex-1 pb-4 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-info-500" />
                  <p className="text-[12px] font-semibold">New consult · L. Brennan</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Dr. Kwan · Neurology, Room 118</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[10.5px] font-semibold w-11 shrink-0 pt-0.5 u-color-text-tertiary">1:00p</span>
                <div className="min-w-0 flex-1 pb-4 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-neutral-400" />
                  <p className="text-[12px] font-semibold">Prenatal checkup · E. Marsh</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Dr. Ochoa · Maternity, Room 302</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[10.5px] font-semibold w-11 shrink-0 pt-0.5 u-color-text-tertiary">2:30p</span>
                <div className="min-w-0 flex-1 pb-4 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-warning-500" />
                  <p className="text-[12px] font-semibold">Post-op review · T. Nakamura</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Dr. Reyes · Cardiology, Room 204</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[10.5px] font-semibold w-11 shrink-0 pt-0.5 u-color-text-tertiary">4:00p</span>
                <div className="min-w-0 flex-1 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-primary-500" />
                  <p className="text-[12px] font-semibold">Annual physical · R. Castillo</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Dr. Ochoa · General Medicine, Room 110</p>
                </div>
              </li>
            </ul>
          </div>
          {/* Patient Admission Flow */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-4">Patient Admission Flow</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-primary shrink-0 mt-0.5">
                  <i className="icon-clipboard-plus text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">MRN-8901 admitted to General Ward GW-1</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">4 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-danger shrink-0 mt-0.5">
                  <i className="icon-siren text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">MRN-8821 escalated to ICU-B, bed 4</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">18 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-success shrink-0 mt-0.5">
                  <i className="icon-log-out text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">MRN-7688 discharged from Post-Op Recovery</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">42 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-info shrink-0 mt-0.5">
                  <i className="icon-clipboard-plus text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">MRN-7702 transferred from Riverside Clinic</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">1 hour ago</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-warning shrink-0 mt-0.5">
                  <i className="icon-bed text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">MRN-8654 admitted to Cardiology, bed 12</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">1 hour 20 minutes ago</span>
                </span>
              </li>
            </ul>
          </div>
          {/* Recent Medical Activities */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-4">Recent Medical Activities</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-warning shrink-0 mt-0.5">
                  <i className="icon-pill text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">
                    Medication administered · MRN-8821 · Epinephrine
                  </span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">6 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-info shrink-0 mt-0.5">
                  <i className="icon-test-tube text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">Lab result posted · Troponin panel · MRN-8821</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">21 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-primary shrink-0 mt-0.5">
                  <i className="icon-stethoscope text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">Dr. Patel updated care plan · MRN-7742</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">35 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-success shrink-0 mt-0.5">
                  <i className="icon-file-text text-[12px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium">Discharge summary finalized · MRN-7688</span>
                  <span className="block text-[10px] mt-0.5 u-color-text-tertiary">44 minutes ago</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Radiology Report Queue + Discharge Readiness ============ */}
        <div className="bento-grid">
          {/* Radiology Report Queue */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-1.5">
                <i className="icon-scan text-[14px]" />
                Radiology Report Queue
              </h2>
              <span className="badge-soft badge-info">3 awaiting read</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[17px] counter-up">14</p>
                <p className="text-[10px] u-color-text-tertiary">Completed today</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                <p className="font-display font-bold text-[17px] counter-up">3</p>
                <p className="text-[10px] u-color-text-tertiary">Awaiting read</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-color-mix-in-oklab-color-danger-500-10-surface-su">
                <p className="font-display font-bold text-[17px] counter-up">1</p>
                <p className="text-[10px] u-color-text-tertiary">Critical finding</p>
              </div>
            </div>
            <ul className="space-y-2 text-[12px]">
              <li className="flex items-center justify-between p-2.5 rounded-xl u-background-color-mix-in-oklab-color-danger-500-6-surface-sun">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold truncate">CT Head · MRN-8821</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    Dr. Tran · flagged possible hemorrhage
                  </span>
                </span>
                <span className="badge-soft badge-danger shrink-0">بحرانی</span>
              </li>
              <li className="flex items-center justify-between p-2.5 rounded-xl u-background-surface-sunken">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold truncate">MRI Lumbar Spine · MRN-7742</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Dr. Tran · in read queue</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">در انتظار</span>
              </li>
              <li className="flex items-center justify-between p-2.5 rounded-xl u-background-surface-sunken">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold truncate">Chest X-Ray · MRN-7715</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Dr. Tran · in read queue</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">در انتظار</span>
              </li>
              <li className="flex items-center justify-between p-2.5 rounded-xl u-background-color-mix-in-oklab-color-success-500-6-surface-su">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold truncate">CT Abdomen · MRN-7702</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Dr. Tran · no acute findings</span>
                </span>
                <span className="badge-soft badge-success shrink-0">تکمیل‌شده</span>
              </li>
            </ul>
          </div>
          {/* Discharge Readiness Queue */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-1.5">
                <i className="icon-clipboard-check text-[14px]" />
                Discharge Readiness Queue
              </h2>
              <span className="badge-soft badge-success">4 ready</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-04.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Patient A-2291 profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">
                    Patient #A-2291 · General Ward GW-1
                  </span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    Checklist 5/5 · transport arranged 2:00 PM
                  </span>
                </span>
                <span className="badge-soft badge-success shrink-0">آماده</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-06.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Patient A-2304 profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Patient #A-2304 · Post-Op Recovery</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    Checklist 5/5 · pending pharmacy sign-off
                  </span>
                </span>
                <span className="badge-soft badge-success shrink-0">آماده</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Patient A-2318 profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-warning-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Patient #A-2318 · Pediatrics PW-2</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    Checklist 4/5 · awaiting attending sign-off
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0">In review</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-11.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Patient A-2327 profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Patient #A-2327 · Maternity MW-1</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    Checklist 5/5 · car seat check complete
                  </span>
                </span>
                <span className="badge-soft badge-success shrink-0">آماده</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-border-1px-solid-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-13.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Patient A-2340 profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-warning-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">
                    Patient #A-2340 · General Ward GW-1
                  </span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Checklist 3/5 · awaiting final labs</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">In review</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Advanced Patient Table ============ */}
        <div className="surface-card animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 p-5 lg:p-6 pb-0">
            <div>
              <h2 className="font-display font-bold text-[15px]">Patient Directory</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">642 records · showing 6</p>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin p-5 lg:p-6 lg:pt-0">
            <table className="data-table w-full min-w-[880px]">
              <thead>
                <tr>
                  <th scope="col">
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select all admissions"
                      checked={allAdmissionsSelected}
                      onChange={() => setSelectedAdmissions(allAdmissionsSelected ? [] : admissionMrns)}
                    />
                  </th>
                  <th scope="col">Patient ID</th>
                  <th scope="col">نام</th>
                  <th scope="col">Age / Gender</th>
                  <th scope="col">واحد</th>
                  <th scope="col">Doctor</th>
                  <th scope="col">Admission Date</th>
                  <th scope="col">Room</th>
                  <th scope="col">وضعیت</th>
                  <th scope="col">وضعیت</th>
                  <th scope="col">بیمه</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select MRN-8821"
                      checked={selectedAdmissions.includes("MRN-8821")}
                      onChange={() => toggleAdmission("MRN-8821")}
                    />
                  </td>
                  <td className="font-medium">MRN-8821</td>
                  <td className="font-medium">K. Ferro</td>
                  <td className="u-color-text-tertiary">54 / M</td>
                  <td>Cardiology</td>
                  <td>Dr. Reyes</td>
                  <td className="u-color-text-tertiary">Jul 23, 2026</td>
                  <td>ICU-B / 4</td>
                  <td>
                    <span className="badge-soft badge-danger !text-[10px]">Unstable</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-danger !text-[10px]">بحرانی</span>
                  </td>
                  <td className="u-color-text-tertiary">BlueShield Premier</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select MRN-8834"
                      checked={selectedAdmissions.includes("MRN-8834")}
                      onChange={() => toggleAdmission("MRN-8834")}
                    />
                  </td>
                  <td className="font-medium">MRN-8834</td>
                  <td className="font-medium">R. Danso</td>
                  <td className="u-color-text-tertiary">8 / M</td>
                  <td>اورژانس</td>
                  <td>Dr. Ochoa</td>
                  <td className="u-color-text-tertiary">Jul 23, 2026</td>
                  <td>ICU-B / 7</td>
                  <td>
                    <span className="badge-soft badge-warning !text-[10px]">Guarded</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-warning !text-[10px]">Observation</span>
                  </td>
                  <td className="u-color-text-tertiary">Meridian Health</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select MRN-7742"
                      checked={selectedAdmissions.includes("MRN-7742")}
                      onChange={() => toggleAdmission("MRN-7742")}
                    />
                  </td>
                  <td className="font-medium">MRN-7742</td>
                  <td className="font-medium">T. Wexler</td>
                  <td className="u-color-text-tertiary">32 / F</td>
                  <td>Orthopedics</td>
                  <td>Dr. Patel</td>
                  <td className="u-color-text-tertiary">Jul 21, 2026</td>
                  <td>Post-Op / 2</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">پایدار</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px]">Post-Op</span>
                  </td>
                  <td className="u-color-text-tertiary">Meridian Health Plan</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select MRN-7715"
                      checked={selectedAdmissions.includes("MRN-7715")}
                      onChange={() => toggleAdmission("MRN-7715")}
                    />
                  </td>
                  <td className="font-medium">MRN-7715</td>
                  <td className="font-medium">N. Osei</td>
                  <td className="u-color-text-tertiary">67 / M</td>
                  <td>General Medicine</td>
                  <td>Dr. Tran</td>
                  <td className="u-color-text-tertiary">Jul 20, 2026</td>
                  <td>GW-1 / 19</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">پایدار</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">بستری‌شده</span>
                  </td>
                  <td className="u-color-text-tertiary">Cascade Mutual</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select MRN-7702"
                      checked={selectedAdmissions.includes("MRN-7702")}
                      onChange={() => toggleAdmission("MRN-7702")}
                    />
                  </td>
                  <td className="font-medium">MRN-7702</td>
                  <td className="font-medium">E. Marsh</td>
                  <td className="u-color-text-tertiary">29 / F</td>
                  <td>Maternity</td>
                  <td>Dr. Kwan</td>
                  <td className="u-color-text-tertiary">Jul 19, 2026</td>
                  <td>MW-1 / 12</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">پایدار</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-neutral !text-[10px]">ترخیص‌شده</span>
                  </td>
                  <td className="u-color-text-tertiary">BlueShield Premier</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select MRN-7688"
                      checked={selectedAdmissions.includes("MRN-7688")}
                      onChange={() => toggleAdmission("MRN-7688")}
                    />
                  </td>
                  <td className="font-medium">MRN-7688</td>
                  <td className="font-medium">L. Brennan</td>
                  <td className="u-color-text-tertiary">29 / F</td>
                  <td>General Medicine</td>
                  <td>Dr. Voss</td>
                  <td className="u-color-text-tertiary">Jul 18, 2026</td>
                  <td>—</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">پایدار</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-neutral !text-[10px]">ترخیص‌شده</span>
                  </td>
                  <td className="u-color-text-tertiary">Cascade Mutual</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <HospitalManagementModal
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
        patient={selectedPatient}
        onPatientClose={() => setSelectedPatient(null)}
        actionModal={actionModal}
        onActionModalClose={() => setActionModal(null)}
      />
    </>
  );
};

export default HospitalManagement;
