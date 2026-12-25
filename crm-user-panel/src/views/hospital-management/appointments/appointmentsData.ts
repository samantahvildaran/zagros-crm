export interface Appointment {
  id: string;
  time: string;
  period: "Morning" | "Afternoon";
  patientName: string;
  avatar: string;
  doctor: string;
  department: string;
  statusLabel: string;
  statusBadgeClass: "badge-success" | "badge-warning" | "badge-neutral" | "badge-danger";
  statusIcon: string;
  dotClass: string;
  muted?: boolean;
  deleteTitle: string;
  deleteMessage: string;
}

export const APPOINTMENT_DEPARTMENTS = ["Cardiology", "Orthopedics", "Pediatrics", "Emergency", "Dermatology"];
export const APPOINTMENT_STATUSES = ["Confirmed", "Pending", "Completed", "Cancelled"];

export const APPOINTMENTS: Appointment[] = [
  {
    id: "appt-0900",
    time: "9:00 AM",
    period: "Morning",
    patientName: "Renee Foster",
    avatar: "assets/img/avatar/avatar-03.jpg",
    doctor: "Dr. Aisha Rahman",
    department: "Cardiology",
    statusLabel: "Confirmed",
    statusBadgeClass: "badge-success",
    statusIcon: "icon-check",
    dotClass: "u-background-color-success-500",
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Renee Foster. This action cannot be undone.",
  },
  {
    id: "appt-0930",
    time: "9:30 AM",
    period: "Morning",
    patientName: "Marco Diaz",
    avatar: "assets/img/avatar/avatar-12.jpg",
    doctor: "Dr. Owen Ng",
    department: "Orthopedics",
    statusLabel: "Pending",
    statusBadgeClass: "badge-warning",
    statusIcon: "icon-clock",
    dotClass: "u-background-color-warning-500",
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Marco Diaz. This action cannot be undone.",
  },
  {
    id: "appt-1000",
    time: "10:00 AM",
    period: "Morning",
    patientName: "Wei Chen",
    avatar: "assets/img/avatar/avatar-15.jpg",
    doctor: "Dr. James Miller",
    department: "Emergency",
    statusLabel: "Confirmed",
    statusBadgeClass: "badge-success",
    statusIcon: "icon-check",
    dotClass: "u-background-color-success-500",
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Wei Chen. This action cannot be undone.",
  },
  {
    id: "appt-1030",
    time: "10:30 AM",
    period: "Morning",
    patientName: "Priya Sharma",
    avatar: "assets/img/avatar/avatar-04.jpg",
    doctor: "Dr. Sofia Rossi",
    department: "Pediatrics",
    statusLabel: "Completed",
    statusBadgeClass: "badge-neutral",
    statusIcon: "icon-check-check",
    dotClass: "u-background-color-neutral-400",
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Priya Sharma. This action cannot be undone.",
  },
  {
    id: "appt-1100",
    time: "11:00 AM",
    period: "Morning",
    patientName: "Ava Kensington",
    avatar: "assets/img/avatar/avatar-08.jpg",
    doctor: "Dr. Thabo Nkosi",
    department: "Oncology",
    statusLabel: "Cancelled",
    statusBadgeClass: "badge-danger",
    statusIcon: "icon-x",
    dotClass: "u-background-color-danger-500",
    muted: true,
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Ava Kensington. This action cannot be undone.",
  },
  {
    id: "appt-1300",
    time: "1:00 PM",
    period: "Afternoon",
    patientName: "Sofia Reyes",
    avatar: "assets/img/avatar/avatar-21.jpg",
    doctor: "Dr. Owen Ng",
    department: "Orthopedics",
    statusLabel: "Pending",
    statusBadgeClass: "badge-warning",
    statusIcon: "icon-clock",
    dotClass: "u-background-color-warning-500",
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Sofia Reyes. This action cannot be undone.",
  },
  {
    id: "appt-1330",
    time: "1:30 PM",
    period: "Afternoon",
    patientName: "Alex Morgan",
    avatar: "assets/img/avatar/avatar-05.jpg",
    doctor: "Dr. Sofia Rossi",
    department: "Pediatrics",
    statusLabel: "Completed",
    statusBadgeClass: "badge-neutral",
    statusIcon: "icon-check-check",
    dotClass: "u-background-color-neutral-400",
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Alex Morgan. This action cannot be undone.",
  },
  {
    id: "appt-1400",
    time: "2:00 PM",
    period: "Afternoon",
    patientName: "Grace Okafor",
    avatar: "assets/img/avatar/avatar-19.jpg",
    doctor: "Dr. James Miller",
    department: "Emergency",
    statusLabel: "Confirmed",
    statusBadgeClass: "badge-success",
    statusIcon: "icon-check",
    dotClass: "u-background-color-success-500",
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Grace Okafor. This action cannot be undone.",
  },
  {
    id: "appt-1430",
    time: "2:30 PM",
    period: "Afternoon",
    patientName: "Lucas Meyer",
    avatar: "assets/img/avatar/avatar-24.jpg",
    doctor: "Dr. Thabo Nkosi",
    department: "Dermatology",
    statusLabel: "Cancelled",
    statusBadgeClass: "badge-danger",
    statusIcon: "icon-x",
    dotClass: "u-background-color-danger-500",
    muted: true,
    deleteTitle: "Delete Appointment?",
    deleteMessage: "This will permanently delete the appointment for Lucas Meyer. This action cannot be undone.",
  },
];

export interface RoomInUse {
  label: string;
  statusLabel: string;
  statusBadgeClass: "badge-danger" | "badge-success";
}

export const ROOMS_IN_USE: RoomInUse[] = [
  { label: "Room 204 · Cardiology", statusLabel: "Occupied", statusBadgeClass: "badge-danger" },
  { label: "Room 112 · Orthopedics", statusLabel: "Occupied", statusBadgeClass: "badge-danger" },
  { label: "Room 301 · Pediatrics", statusLabel: "Available", statusBadgeClass: "badge-success" },
];

export interface UpcomingAppointment {
  time: string;
  text: string;
  meta: string;
}

export const UPCOMING_TODAY: UpcomingAppointment[] = [
  { time: "3:00 PM", text: "Nina Volkov with Dr. Aisha Rahman", meta: "Cardiology · Room 204" },
  { time: "3:30 PM", text: "Ben Carter with Dr. Owen Ng", meta: "Orthopedics · Room 112" },
  { time: "4:00 PM", text: "Layla Haddad with Dr. Sofia Rossi", meta: "Pediatrics · Room 301" },
  { time: "4:30 PM", text: "Tomas Novak with Dr. James Miller", meta: "Emergency · Room 108" },
  { time: "5:00 PM", text: "Hana Suzuki with Dr. Thabo Nkosi", meta: "Dermatology · Room 215" },
];
