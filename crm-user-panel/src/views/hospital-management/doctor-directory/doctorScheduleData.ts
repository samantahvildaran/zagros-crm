export interface ScheduleStat {
  label: string;
  value: string;
}

export const SCHEDULE_STATS: ScheduleStat[] = [
  { label: "Booked Today", value: "6" },
  { label: "Available Slots", value: "3" },
  { label: "New Patients", value: "2" },
  { label: "Next Appointment", value: "10:30 AM" },
];

export interface ScheduleEntry {
  time: string;
  kind: "appointment" | "break";
  patientName?: string;
  patientPhoto?: string;
  note?: string;
  statusLabel?: string;
  statusBadgeClass?: string;
  bg: string;
  label?: string;
  labelIcon?: string;
}

export const SCHEDULE_TIMELINE: ScheduleEntry[] = [
  {
    time: "09:00",
    kind: "appointment",
    patientName: "Renee Foster",
    patientPhoto: "assets/img/avatar/avatar-19.jpg",
    note: "Follow-up · 30 min",
    statusLabel: "Confirmed",
    statusBadgeClass: "badge-soft badge-success !text-[10px]",
    bg: "bg-[var(--color-success-50)]",
  },
  {
    time: "10:30",
    kind: "appointment",
    patientName: "Marcus Lee",
    patientPhoto: "assets/img/avatar/avatar-08.jpg",
    note: "New Patient · 45 min",
    statusLabel: "New",
    statusBadgeClass: "badge-soft badge-neutral !text-[10px]",
    bg: "bg-[var(--color-info-50)]",
  },
  {
    time: "12:00",
    kind: "break",
    label: "Lunch break",
    labelIcon: "icon-utensils",
    bg: "bg-[var(--surface-sunken)]",
  },
  {
    time: "14:00",
    kind: "appointment",
    patientName: "Priya Nair",
    patientPhoto: "assets/img/avatar/avatar-22.jpg",
    note: "Consultation · 30 min",
    statusLabel: "Confirmed",
    statusBadgeClass: "badge-soft badge-success !text-[10px]",
    bg: "bg-[var(--color-success-50)]",
  },
  {
    time: "15:30",
    kind: "break",
    label: "Admin block — Chart review",
    bg: "bg-[var(--surface-sunken)]",
  },
];
