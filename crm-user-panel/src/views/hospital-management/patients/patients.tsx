import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { matchesGroup, matchesRange, matchesSelect, useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import { PATIENT_DEPARTMENTS, PATIENT_DOCTORS, PATIENT_FILTERS, PATIENTS, type Patient } from "./patientsData";
import { PatientsFilterDrawer } from "./patientsModal";

const DISCHARGE_TITLE = "Discharge patient?";
const DISCHARGE_MESSAGE = "The patient will be marked as discharged and their bed will be released.";
const DELETE_TITLE = "Delete patient record?";
const DELETE_MESSAGE = "This action cannot be undone. The patient record will be permanently removed.";

const ROOM_BED_CLASS: Record<Patient["roomBedVariant"], string> = {
  default: "font-medium",
  danger: "font-medium u-color-color-danger-600",
  muted: "u-color-text-tertiary",
};

const Patients = () => {
  const [patients, setPatients] = useState<Patient[]>(PATIENTS);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const filters = useFilterDrawer(PATIENT_FILTERS);

  const term = search.trim().toLowerCase();
  const matchesToolbar = (patient: Patient) =>
    (!term || patient.name.toLowerCase().includes(term) || patient.mrn.toLowerCase().includes(term)) &&
    (departmentFilter === "All Departments" || patient.department === departmentFilter) &&
    (statusFilter === "All Statuses" || patient.statusLabel === statusFilter);

  const matchesDrawer = (patient: Patient, values: typeof filters.values | null) =>
    !values ||
    (matchesGroup(values.checks.Status, patient.statusLabel) &&
      matchesSelect(values.selects.department, "All Departments", patient.department) &&
      matchesSelect(values.selects.doctor, "All Doctors", patient.doctor) &&
      matchesRange(values.ranges.age, patient.age, PATIENT_FILTERS.ranges.age));

  const visiblePatients = patients.filter((patient) => matchesToolbar(patient) && matchesDrawer(patient, filters.applied));
  const draftCount = patients.filter((patient) => matchesToolbar(patient) && matchesDrawer(patient, filters.values)).length;
  const selection = useRowSelection(visiblePatients.map((patient) => patient.id));

  usePrelineDropdowns(visiblePatients.map((patient) => patient.id).join());

  const askDischarge = (patient: Patient) =>
    setAction({
      title: DISCHARGE_TITLE,
      message: DISCHARGE_MESSAGE,
      icon: "icon-check-check",
      bg: "var(--color-warning-100)",
      color: "var(--color-warning-700)",
      confirmBg: "var(--color-warning-600)",
      confirmLabel: "Discharge",
      onConfirm: () =>
        setPatients((current) =>
          current.map((item) =>
            item.id === patient.id
              ? { ...item, statusLabel: "Discharged", statusBadgeClass: "badge-neutral", statusIcon: "icon-check-check", roomBed: "— released", roomBedVariant: "muted", canDischarge: false }
              : item,
          ),
        ),
    });

  const askDelete = (patient: Patient) =>
    setAction({
      title: DELETE_TITLE,
      message: DELETE_MESSAGE,
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Delete",
      onConfirm: () => setPatients((current) => current.filter((item) => item.id !== patient.id)),
    });

  const askBulkAssignDoctor = () =>
    setAction({
      title: "Assign doctor?",
      message: "Select an attending doctor to assign to this patient.",
      icon: "icon-stethoscope",
      bg: "var(--color-primary-100)",
      color: "var(--color-primary-700)",
      confirmBg: "var(--color-primary-600)",
      confirmLabel: "Assign Doctor",
      showSelect: true,
      onConfirm: (doctor) => {
        const ids = new Set(selection.selectedIds);
        setPatients((current) => current.map((item) => (ids.has(item.id) ? { ...item, doctor } : item)));
        selection.clear();
      },
    });

  const askBulkDischarge = () =>
    setAction({
      title: "Discharge patients?",
      message: DISCHARGE_MESSAGE,
      icon: "icon-check-check",
      bg: "var(--color-warning-100)",
      color: "var(--color-warning-700)",
      confirmBg: "var(--color-warning-600)",
      confirmLabel: "Discharge",
      onConfirm: () => {
        const ids = new Set(selection.selectedIds);
        setPatients((current) =>
          current.map((item) =>
            ids.has(item.id)
              ? { ...item, statusLabel: "Discharged", statusBadgeClass: "badge-neutral", statusIcon: "icon-check-check", roomBed: "— released", roomBedVariant: "muted", canDischarge: false }
              : item,
          ),
        );
        selection.clear();
      },
    });

  const askBulkDelete = () =>
    setAction({
      title: "Delete patient records?",
      message: DELETE_MESSAGE,
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Delete",
      onConfirm: () => {
        const ids = new Set(selection.selectedIds);
        setPatients((current) => current.filter((item) => !ids.has(item.id)));
        selection.clear();
      },
    });

  const patientRowMenu = (patient: Patient) => (
    <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
      <button
        type="button"
        className="hs-dropdown-toggle header-icon-btn !size-8"
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className="icon-more-vertical text-[14px]" />
      </button>
      <div
        className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link
          to={all_routes.patientProfile}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-eye text-[13px]" />
          View Patient
        </Link>
        <Link
          to={all_routes.patientEdit}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-edit text-[13px]" />
          Edit Record
        </Link>
        <Link
          to={all_routes.doctorSchedule}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-calendar text-[13px]" />
          Schedule Appointment
        </Link>
        {patient.canDischarge && (
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => askDischarge(patient)}
          >
            <i className="icon-check-check text-[13px]" />
            Discharge
          </button>
        )}
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
          onClick={() => askDelete(patient)}
        >
          <i className="icon-trash-2 text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="بیماران" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">بیماران</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              2,418 patients on record · 34 admitted today
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.patientAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Patient
            </Link>
          </div>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search by patient or MRN…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <Select
              options={[
                { value: "All Departments", label: "All Departments" },
                ...PATIENT_DEPARTMENTS.map((department) => ({ value: department, label: department })),
              ]}
              value={departmentFilter}
              onChange={(value) => setDepartmentFilter(value ?? "")}
            />
            <Select
              options={[
                { value: "All Statuses", label: "All Statuses" },
                { value: "Admitted", label: "Admitted" },
                { value: "Outpatient", label: "Outpatient" },
                { value: "Discharged", label: "Discharged" },
                { value: "Critical", label: "Critical" },
              ]}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] ms-auto"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
          </div>
        </div>
        {/* ============ Bulk Actions Bar (hidden until rows selected) ============ */}
        <div className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> patients selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={askBulkAssignDoctor}
              >
                <i className="icon-stethoscope text-[12px]" />
                Assign Doctor
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={askBulkDischarge}
              >
                <i className="icon-check-check text-[12px]" />
                Discharge
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setExportOpen(true)}
              >
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={askBulkDelete}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
        {/* ============ Patients Grid ============ */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="text-[15px] font-display font-bold">Patient Records</h2>
          <label className="flex items-center gap-2 text-[12.5px] font-medium px-1">
            <input
              type="checkbox"
              className="size-4 rounded u-accent-color-color-primary-600"
              checked={selection.allSelected}
              ref={(element) => {
                if (element) element.indeterminate = selection.someSelected;
              }}
              onChange={selection.toggleAll}
            />
            انتخاب همه
          </label>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visiblePatients.map((patient) => (
            <div key={patient.id} className="surface-card !p-0 overflow-hidden">
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <label className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      className="row-select size-4 rounded u-accent-color-color-primary-600 shrink-0"
                      checked={selection.isSelected(patient.id)}
                      onChange={() => selection.toggle(patient.id)}
                    />
                    <ImageWithBasePath
                      src={patient.avatar}
                      className="size-10 rounded-full shrink-0"
                      alt={`${patient.name} patient photo`}
                    />
                    <span className="min-w-0">
                      <span className="block font-display font-bold text-[13.5px] truncate">{patient.name}</span>
                      <span className="block text-[11px] u-color-text-tertiary">{patient.mrn}</span>
                    </span>
                  </label>
                  {patientRowMenu(patient)}
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className={`badge-soft ${patient.statusBadgeClass}`}>
                    <i className={`${patient.statusIcon} text-[9px]`} />
                    {patient.statusLabel}
                  </span>
                  {patient.conditionBadges.map((badge) => (
                    <span key={badge.label} className={`badge-soft ${badge.className} !text-[10px]`}>
                      {badge.icon && <i className={`${badge.icon} text-[9px]`} />}
                      {badge.label}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle text-[12px]">
                  <span className="u-color-text-tertiary">واحد</span>
                  <span className="font-medium">{patient.department}</span>
                </div>
                <div className="flex items-center justify-between mt-1.5 text-[12px]">
                  <span className="u-color-text-tertiary">Doctor</span>
                  <span className="font-medium">{patient.doctor}</span>
                </div>
                <div className="flex items-center justify-between mt-1.5 text-[12px]">
                  <span className="u-color-text-tertiary">Room / Bed</span>
                  <span className={ROOM_BED_CLASS[patient.roomBedVariant]}>{patient.roomBed}</span>
                </div>
                <div className="flex items-center justify-between mt-1.5 text-[12px]">
                  <span className="u-color-text-tertiary">Age / Gender</span>
                  <span className="font-medium">
                    {patient.age}, {patient.gender}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1.5 text-[12px]">
                  <span className="u-color-text-tertiary">تماس</span>
                  <span className="font-medium">{patient.contact}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle text-[11.5px]">
                  <span className="flex items-center gap-1 u-color-text-tertiary">
                    <i className="icon-calendar text-[11px]" />
                    {patient.visitDate}
                  </span>
                  <Link
                    to={all_routes.patientProfile}
                    className="inline-flex items-center gap-1 font-semibold u-color-color-primary-600"
                  >
                    مشاهده<i className="icon-arrow-right text-[10px]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <ActionModal request={action} onClose={() => setAction(null)} selectOptions={PATIENT_DOCTORS} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Patients"
        selectedCount={selection.count}
      />
      <PatientsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
    </>
  );
};

export default Patients;
