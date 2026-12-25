export type LeaveStatus = "Pending" | "Approved" | "Rejected";

export interface LeaveRequest {
  name: string;
  avatar: string;
  // Leave-type icon, e.g. "icon-thermometer".
  icon: string;
  type: string;
  dates: string;
  days: number;
  status: LeaveStatus;
}

export const LEAVE_STATUS_BADGE: Record<LeaveStatus, string> = {
  Pending: "badge-warning",
  Approved: "badge-success",
  Rejected: "badge-danger",
};

export const STATUS_TABS = ["Pending", "Approved", "Rejected", "All"] as const;

export const leaveRequests: LeaveRequest[] = [
  {
    name: "Priya Nair",
    avatar: "assets/img/avatar/avatar-16.jpg",
    icon: "icon-thermometer",
    type: "Sick Leave",
    dates: "Jul 21 – Jul 23, 2026",
    days: 3,
    status: "Pending",
  },
  {
    name: "Marcus Lee",
    avatar: "assets/img/avatar/avatar-05.jpg",
    icon: "icon-umbrella",
    type: "Vacation",
    dates: "Aug 4 – Aug 11, 2026",
    days: 8,
    status: "Pending",
  },
  {
    name: "Ahmed Hassan",
    avatar: "assets/img/avatar/avatar-08.jpg",
    icon: "icon-baby",
    type: "Parental Leave",
    dates: "Sep 1 – Oct 12, 2026",
    days: 42,
    status: "Approved",
  },
  {
    name: "Elena Petrova",
    avatar: "assets/img/avatar/avatar-11.jpg",
    icon: "icon-umbrella",
    type: "Vacation",
    dates: "Jul 28 – Aug 1, 2026",
    days: 5,
    status: "Pending",
  },
  {
    name: "David Okafor",
    avatar: "assets/img/avatar/avatar-19.jpg",
    icon: "icon-thermometer",
    type: "Sick Leave",
    dates: "Jul 20 – Jul 20, 2026",
    days: 1,
    status: "Rejected",
  },
  {
    name: "Sofia Martinez",
    avatar: "assets/img/avatar/avatar-02.jpg",
    icon: "icon-heart-pulse",
    type: "Medical Leave",
    dates: "Jul 25 – Jul 29, 2026",
    days: 4,
    status: "Pending",
  },
  {
    name: "James Whitfield",
    avatar: "assets/img/avatar/avatar-14.jpg",
    icon: "icon-umbrella",
    type: "Vacation",
    dates: "Aug 15 – Aug 22, 2026",
    days: 6,
    status: "Approved",
  },
  {
    name: "Aiko Tanaka",
    avatar: "assets/img/avatar/avatar-07.jpg",
    icon: "icon-thermometer",
    type: "Sick Leave",
    dates: "Jul 24 – Jul 25, 2026",
    days: 2,
    status: "Pending",
  },
  {
    name: "Ravi Chandran",
    avatar: "assets/img/avatar/avatar-20.jpg",
    icon: "icon-umbrella",
    type: "Vacation",
    dates: "Sep 3 – Sep 9, 2026",
    days: 7,
    status: "Rejected",
  },
];
