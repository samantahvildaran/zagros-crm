import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  APPOINTMENT_DEPARTMENTS,
  APPOINTMENT_STATUSES,
  APPOINTMENTS,
  ROOMS_IN_USE,
  UPCOMING_TODAY,
  type Appointment,
} from "./appointmentsData";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const ROOM_BADGE: Record<"badge-danger" | "badge-success", string> = {
  "badge-danger": "badge-soft badge-danger !text-[10px]",
  "badge-success": "badge-soft badge-success !text-[10px]",
};

const Appointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(APPOINTMENTS);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [exportOpen, setExportOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  const term = search.trim().toLowerCase();
  const visible = appointments.filter(
    (appointment) =>
      (!term ||
        appointment.patientName.toLowerCase().includes(term) ||
        appointment.doctor.toLowerCase().includes(term)) &&
      (departmentFilter === "All Departments" || appointment.department === departmentFilter) &&
      (statusFilter === "All Statuses" || appointment.statusLabel === statusFilter),
  );
  const morning = visible.filter((appointment) => appointment.period === "Morning");
  const afternoon = visible.filter((appointment) => appointment.period === "Afternoon");

  usePrelineDropdowns(visible.map((appointment) => appointment.id).join());

  const askDelete = (appointment: Appointment) =>
    setDeleteRequest({
      title: appointment.deleteTitle,
      message: appointment.deleteMessage,
      onConfirm: () => setAppointments((current) => current.filter((item) => item.id !== appointment.id)),
    });

  const appointmentRow = (appointment: Appointment) => (
    <div key={appointment.id} className={`relative pb-4`}>
      <span
        className={`absolute size-2.5 rounded-full ring-4 ring-[var(--surface-raised)] ${appointment.dotClass} left-[-18px] top-[6px]`}
      />
      <div
        className={`flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken${
          appointment.muted ? " !opacity-70" : ""
        }`}
      >
        <span className="text-[12.5px] font-semibold w-16 shrink-0">{appointment.time}</span>
        <ImageWithBasePath
          src={appointment.avatar}
          className="size-8 rounded-full shrink-0"
          alt={`${appointment.patientName} profile photo`}
        />
        <div className="flex-1 min-w-0">
          <p className="text-[12.5px] font-semibold truncate">{appointment.patientName}</p>
          <p className="text-[11px] text-tertiary truncate">
            {appointment.doctor} · {appointment.department}
          </p>
        </div>
        <span className={`badge-soft ${appointment.statusBadgeClass} !text-[9.5px] shrink-0`}>
          <i className={`${appointment.statusIcon} text-[9px]`} />
          {appointment.statusLabel}
        </span>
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
            <a href="#" className={MENU_ITEM} onClick={(event) => event.preventDefault()}>
              <i className="icon-eye text-[13px]" />
              View Appointment
            </a>
            <a href="#" className={MENU_ITEM} onClick={(event) => event.preventDefault()}>
              <i className="icon-edit text-[13px]" />
              Reschedule
            </a>
            <a href="#" className={MENU_ITEM} onClick={(event) => event.preventDefault()}>
              <i className="icon-x-circle text-[13px]" />
              Cancel Appointment
            </a>
            <div className="my-1 border-top-subtle" />
            <button
              type="button"
              className={`w-full ${MENU_ITEM} text-start text-danger-600`}
              onClick={() => askDelete(appointment)}
            >
              <i className="icon-trash-2 text-[13px]" />
              حذف
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="نوبت‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">نوبت‌ها</h1>
            <p className="text-[12.5px] mt-1 text-tertiary">86 appointments today · 3 rooms in use</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.appointmentAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Appointment
            </Link>
          </div>
        </div>
        {/* ============ Summary Cards ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="p-4 border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="icon-chip is-primary size-9">
                  <i className="icon-calendar-check text-[16px]" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  9.1%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">86</p>
              <p className="text-[11.5px] mt-1.5 text-tertiary">Today's Appointments</p>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="icon-chip is-success size-9">
                  <i className="icon-circle-check text-[16px]" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  5.4%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">61</p>
              <p className="text-[11.5px] mt-1.5 text-tertiary">تأییدشده</p>
              <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
                <div className="h-full rounded-full w-[71%] bg-[var(--color-success-500)]" />
              </div>
            </div>
            <div className="p-4 border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="icon-chip is-warning size-9">
                  <i className="icon-clock text-[16px]" />
                </span>
                <span className="badge-soft badge-neutral !text-[10.5px]">Awaiting reply</span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">17</p>
              <p className="text-[11.5px] mt-1.5 text-tertiary">Pending Confirmation</p>
              <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
                <div className="h-full rounded-full w-[20%] bg-[var(--color-warning-500)]" />
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="icon-chip is-danger size-9">
                  <i className="icon-calendar-x text-[16px]" />
                </span>
                <span className="badge-soft badge-danger !text-[10.5px]">
                  <i className="icon-arrow-down-right text-[9px]" />
                  2.3%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">8</p>
              <p className="text-[11.5px] mt-1.5 text-tertiary">Cancelled / No-shows</p>
              <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
                <div className="h-full rounded-full w-[9%] bg-[var(--color-danger-500)]" />
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Filters ============ */}
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search by patient or doctor…"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                  />
                </div>
                <Select
                  options={[
                    { value: "All Departments", label: "All Departments" },
                    ...APPOINTMENT_DEPARTMENTS.map((department) => ({ value: department, label: department })),
                  ]}
                  value={departmentFilter}
                  onChange={(value) => setDepartmentFilter(value ?? "")}
                />
                <Select
                  options={[
                    { value: "All Statuses", label: "All Statuses" },
                    ...APPOINTMENT_STATUSES.map((status) => ({ value: status, label: status })),
                  ]}
                  value={statusFilter}
                  onChange={(value) => setStatusFilter(value ?? "")}
                />
              </div>
            </div>
            {/* ============ Schedule Timeline ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[14px] font-display font-bold">Today's Schedule</h2>
                <span className="text-[11.5px] text-tertiary">Jul 22, 2026</span>
              </div>
              <div className="relative ps-5">
                <div className="absolute top-1 bottom-1 w-px u-background-border-subtle left-[5px]" />
                {morning.length > 0 && (
                  <>
                    <div className="relative mb-3">
                      <p className="text-[10.5px] font-semibold uppercase tracking-wide text-tertiary mb-2 ps-2">
                        Morning
                      </p>
                    </div>
                    {morning.map((appointment) => appointmentRow(appointment))}
                  </>
                )}
                {afternoon.length > 0 && (
                  <>
                    <div className="relative mb-3">
                      <p className="text-[10.5px] font-semibold uppercase tracking-wide text-tertiary mb-2 ps-2">
                        Afternoon
                      </p>
                    </div>
                    {afternoon.map((appointment) => appointmentRow(appointment))}
                  </>
                )}
                {visible.length === 0 && (
                  <p className="text-[12.5px] text-tertiary ps-2">No appointments match your filters.</p>
                )}
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Rooms In Use</h2>
              <div className="space-y-2.5">
                {ROOMS_IN_USE.map((room) => (
                  <div
                    key={room.label}
                    className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken"
                  >
                    <span className="text-[12px] font-semibold">{room.label}</span>
                    <span className={ROOM_BADGE[room.statusBadgeClass]}>{room.statusLabel}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Upcoming Today</h2>
              <div className="space-y-3">
                {UPCOMING_TODAY.map((item) => (
                  <div key={item.time} className="flex items-start gap-2.5">
                    <span className="icon-chip is-primary size-8 shrink-0 mt-0.5">
                      <i className="icon-clock text-[13px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px]">
                        <span className="font-semibold">{item.time}</span> · {item.text}
                      </p>
                      <p className="text-[11px] mt-0.5 text-tertiary">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Appointments" />
    </>
  );
};

export default Appointments;
