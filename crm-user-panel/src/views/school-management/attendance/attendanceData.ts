import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export interface AttendanceRecord {
  id: string;
  name: string;
  avatar: string;
  department: string;
  checkIn: string;
  checkOut: string;
  hours: string;
  status: "Present" | "Late" | "Absent" | "On Leave";
  statusBadgeClass: string;
}

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
  { id: "jordan-blake", name: "Jordan Blake", avatar: "assets/img/avatar/avatar-03.jpg", department: "Engineering", checkIn: "09:02 AM", checkOut: "06:14 PM", hours: "9h 12m", status: "Present", statusBadgeClass: "badge-success" },
  { id: "priya-nair", name: "Priya Nair", avatar: "assets/img/avatar/avatar-16.jpg", department: "Design", checkIn: "—", checkOut: "—", hours: "—", status: "On Leave", statusBadgeClass: "badge-neutral" },
  { id: "marcus-lee", name: "Marcus Lee", avatar: "assets/img/avatar/avatar-05.jpg", department: "Sales", checkIn: "09:48 AM", checkOut: "06:02 PM", hours: "8h 14m", status: "Late", statusBadgeClass: "badge-warning" },
  { id: "ahmed-hassan", name: "Ahmed Hassan", avatar: "assets/img/avatar/avatar-08.jpg", department: "Operations", checkIn: "—", checkOut: "—", hours: "—", status: "Absent", statusBadgeClass: "badge-danger" },
  { id: "elena-petrova", name: "Elena Petrova", avatar: "assets/img/avatar/avatar-11.jpg", department: "Engineering", checkIn: "08:55 AM", checkOut: "05:58 PM", hours: "9h 03m", status: "Present", statusBadgeClass: "badge-success" },
  { id: "david-kim", name: "David Kim", avatar: "assets/img/avatar/avatar-19.jpg", department: "Sales", checkIn: "10:12 AM", checkOut: "06:30 PM", hours: "7h 48m", status: "Late", statusBadgeClass: "badge-warning" },
  { id: "sofia-rossi", name: "Sofia Rossi", avatar: "assets/img/avatar/avatar-22.jpg", department: "Design", checkIn: "09:00 AM", checkOut: "06:05 PM", hours: "9h 05m", status: "Present", statusBadgeClass: "badge-success" },
  { id: "thabo-nkosi", name: "Thabo Nkosi", avatar: "assets/img/avatar/avatar-14.jpg", department: "Operations", checkIn: "—", checkOut: "—", hours: "—", status: "On Leave", statusBadgeClass: "badge-neutral" },
  { id: "grace-okafor", name: "Grace Okafor", avatar: "assets/img/avatar/avatar-07.jpg", department: "Engineering", checkIn: "09:10 AM", checkOut: "06:20 PM", hours: "9h 10m", status: "Present", statusBadgeClass: "badge-success" },
  { id: "lucas-meyer", name: "Lucas Meyer", avatar: "assets/img/avatar/avatar-20.jpg", department: "Sales", checkIn: "—", checkOut: "—", hours: "—", status: "Absent", statusBadgeClass: "badge-danger" },
];

export const ATTENDANCE_EMPLOYEES = ["Jordan Blake", "Priya Nair", "Marcus Lee"];
export const ATTENDANCE_STATUS_OPTIONS = ["Present", "Late", "Absent", "On Leave"];
export const ATTENDANCE_EDIT_STATUS_OPTIONS = ["Late", "Present", "Absent"];
export const DEPARTMENTS = ["Engineering", "Sales", "Design", "Operations"];
export const REGULARIZE_REASONS = ["Traffic delay", "Client meeting", "System / biometric issue", "Other"];
export const LEAVE_TYPES = ["Casual Leave", "Sick Leave", "Earned Leave"];

export const ATTENDANCE_FILTERS: FilterDrawerConfig = {
  checks: {
    Status: { options: ["Present", "Late", "Absent", "On Leave"], initial: ["Present", "Late"] },
  },
  selects: {
    department: { options: ["All Departments", ...DEPARTMENTS] },
  },
  ranges: {
    hours: { min: 0, max: 12, initial: [0, 12] },
  },
};
