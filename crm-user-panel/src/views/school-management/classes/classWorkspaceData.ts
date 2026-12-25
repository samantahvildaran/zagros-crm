export interface RosterStudent {
  id: string;
  name: string;
  avatar: string;
  attendance: number;
  homework: number;
  grade: number;
  status: string;
  statusBadgeClass: string;
  barClass: string;
}

export const ROSTER: RosterStudent[] = [
  { id: "emma-whitfield", name: "Emma Whitfield", avatar: "assets/img/avatar/avatar-18.jpg", grade: 96, attendance: 100, homework: 98, status: "On Track", statusBadgeClass: "badge-success", barClass: "u-background-color-success-500" },
  { id: "noah-patel", name: "Noah Patel", avatar: "assets/img/avatar/avatar-03.jpg", grade: 93, attendance: 96, homework: 91, status: "On Track", statusBadgeClass: "badge-success", barClass: "u-background-color-success-500" },
  { id: "sofia-reyes", name: "Sofia Reyes", avatar: "assets/img/avatar/avatar-21.jpg", grade: 91, attendance: 94, homework: 84, status: "On Track", statusBadgeClass: "badge-success", barClass: "u-background-color-success-500" },
  { id: "marcus-bello", name: "Marcus Bello", avatar: "assets/img/avatar/avatar-09.jpg", grade: 76, attendance: 82, homework: 68, status: "Watch", statusBadgeClass: "badge-warning", barClass: "u-background-color-warning-500" },
  { id: "liam-osei", name: "Liam Osei", avatar: "assets/img/avatar/avatar-14.jpg", grade: 62, attendance: 71, homework: 45, status: "At Risk", statusBadgeClass: "badge-danger", barClass: "u-background-color-danger-500" },
  { id: "grace-muller", name: "Grace Muller", avatar: "assets/img/avatar/avatar-27.jpg", grade: 58, attendance: 79, homework: 38, status: "At Risk", statusBadgeClass: "badge-danger", barClass: "u-background-color-danger-500" },
];

export interface SubjectScore {
  subject: string;
  score: number;
  barClass: string;
}

export const SUBJECT_PERFORMANCE: SubjectScore[] = [
  { subject: "Mathematics", score: 84, barClass: "u-background-color-primary-500" },
  { subject: "Physics", score: 78, barClass: "u-background-color-primary-500" },
  { subject: "English Lit.", score: 88, barClass: "u-background-color-success-500" },
  { subject: "Chemistry", score: 75, barClass: "u-background-color-danger-500" },
  { subject: "World History", score: 80, barClass: "u-background-color-warning-500" },
  { subject: "Phys. Ed.", score: 92, barClass: "u-background-color-success-500" },
];

export interface CurriculumUnit {
  title: string;
  detail: string;
  detailClass: string;
  state: "done" | "active" | "upcoming";
  progress?: number;
}

export const CURRICULUM: CurriculumUnit[] = [
  { title: "Unit 5 · Poetry & Figurative Language", detail: "Completed Jul 12 · Avg. score 86%", detailClass: "u-color-text-tertiary", state: "done" },
  { title: "Unit 6 · To Kill a Mockingbird — Themes of Justice", detail: "In progress · Chapters 1–18 covered", detailClass: "u-color-color-primary-600 font-semibold", state: "active", progress: 65 },
  { title: "Unit 7 · Shakespearean Drama — Macbeth", detail: "Starts Aug 4 · 3 weeks", detailClass: "u-color-text-tertiary", state: "upcoming" },
  { title: "Unit 8 · Persuasive & Argumentative Essay Writing", detail: "Starts Aug 25 · 2 weeks", detailClass: "u-color-text-tertiary", state: "upcoming" },
];

export interface UpcomingSession {
  title: string;
  time: string;
  icon: string;
  chipClass: string;
}

export const UPCOMING_SESSIONS: UpcomingSession[] = [
  { title: "Essay Workshop · Room 214", time: "Tomorrow, 9:00 AM", icon: "icon-book-open", chipClass: "is-primary" },
  { title: "Chemistry Unit Test", time: "Jul 30, 10:40 AM", icon: "icon-clipboard-list", chipClass: "is-warning" },
  { title: "Parent–Teacher Conference", time: "Aug 2, 2:00 – 6:00 PM", icon: "icon-users", chipClass: "is-info" },
  { title: "Macbeth Unit Kickoff", time: "Aug 4, 8:50 AM", icon: "icon-drama", chipClass: "" },
];

export interface ClassResource {
  name: string;
  detail: string;
  icon: string;
  chipClass: string;
  actionIcon: string;
  actionLabel: string;
}

export const CLASS_RESOURCES: ClassResource[] = [
  { name: "To Kill a Mockingbird – Study Guide.pdf", detail: "2.4 MB · Added Jul 18", icon: "icon-file-text", chipClass: "is-danger", actionIcon: "icon-download", actionLabel: "Download" },
  { name: "Themes of Justice – Lecture Recording", detail: "48 min · Added Jul 15", icon: "icon-video", chipClass: "is-primary", actionIcon: "icon-play", actionLabel: "Play" },
  { name: "Essay Rubric & Grading Criteria", detail: "Google Doc · Added Jul 10", icon: "icon-link", chipClass: "is-info", actionIcon: "icon-external-link", actionLabel: "Open in new tab" },
];

export const TIMETABLE_LEGEND = [
  { label: "Math", colorClass: "u-background-color-primary-300" },
  { label: "Physics", colorClass: "bg-[var(--color-info-400)]" },
  { label: "Chemistry", colorClass: "bg-[var(--color-warning-400)]" },
  { label: "English", colorClass: "bg-[var(--color-success-400)]" },
  { label: "History", colorClass: "bg-[var(--color-danger-400)]" },
  { label: "PE", colorClass: "u-background-rgb-255-255-255-0-12" },
];

export interface TimetablePeriod {
  time: string;
  subject: string;
  colorClass: string;
}

export const TIMETABLE: { day: string; periods: TimetablePeriod[] }[] = [
  {
    day: "Mon",
    periods: [
      { time: "8:00", subject: "Math", colorClass: "u-color-color-primary-600" },
      { time: "8:50", subject: "Physics", colorClass: "u-color-color-info-600" },
      { time: "9:40", subject: "English", colorClass: "u-color-color-success-600" },
      { time: "10:40", subject: "Chemistry", colorClass: "u-color-color-warning-600" },
      { time: "11:30", subject: "History", colorClass: "u-color-color-danger-600" },
    ],
  },
  {
    day: "Tue",
    periods: [
      { time: "8:00", subject: "Physics", colorClass: "u-color-color-info-600" },
      { time: "8:50", subject: "English", colorClass: "u-color-color-success-600" },
      { time: "9:40", subject: "Chemistry", colorClass: "u-color-color-warning-600" },
      { time: "10:40", subject: "Math", colorClass: "u-color-color-primary-600" },
      { time: "11:30", subject: "PE", colorClass: "u-color-text-tertiary" },
    ],
  },
  {
    day: "Wed",
    periods: [
      { time: "8:00", subject: "Math", colorClass: "u-color-color-primary-600" },
      { time: "8:50", subject: "History", colorClass: "u-color-color-danger-600" },
      { time: "9:40", subject: "Physics", colorClass: "u-color-color-info-600" },
      { time: "10:40", subject: "English", colorClass: "u-color-color-success-600" },
      { time: "11:30", subject: "Chemistry", colorClass: "u-color-color-warning-600" },
    ],
  },
  {
    day: "Thu",
    periods: [
      { time: "8:00", subject: "Chemistry", colorClass: "u-color-color-warning-600" },
      { time: "8:50", subject: "Math", colorClass: "u-color-color-primary-600" },
      { time: "9:40", subject: "English", colorClass: "u-color-color-success-600" },
      { time: "10:40", subject: "History", colorClass: "u-color-color-danger-600" },
      { time: "11:30", subject: "Physics", colorClass: "u-color-color-info-600" },
    ],
  },
  {
    day: "Fri",
    periods: [
      { time: "8:00", subject: "PE", colorClass: "u-color-text-tertiary" },
      { time: "8:50", subject: "English", colorClass: "u-color-color-success-600" },
      { time: "9:40", subject: "Math", colorClass: "u-color-color-primary-600" },
      { time: "10:40", subject: "Physics", colorClass: "u-color-color-info-600" },
      { time: "11:30", subject: "History", colorClass: "u-color-color-danger-600" },
    ],
  },
];

export interface AssignmentSummary {
  title: string;
  subject: string;
  icon: string;
  chipClass: string;
  dueLabel: string;
  dueBadgeClass: string;
  submitted: number;
  total: number;
  barColor: string;
}

export const ASSIGNMENTS: AssignmentSummary[] = [
  { title: "Algebra Problem Set 8", subject: "Mathematics", icon: "icon-calculator", chipClass: "is-primary", dueLabel: "Due Jul 24", dueBadgeClass: "badge-warning", submitted: 27, total: 32, barColor: "bg-[var(--color-primary-500)]" },
  { title: "Lab Report: Motion", subject: "Physics", icon: "icon-atom", chipClass: "is-info", dueLabel: "Due Jul 27", dueBadgeClass: "badge-neutral", submitted: 14, total: 32, barColor: "bg-[var(--color-info-500)]" },
  { title: "Essay: To Kill a Mockingbird", subject: "English Literature", icon: "icon-book-open", chipClass: "is-success", dueLabel: "Due Jul 29", dueBadgeClass: "badge-neutral", submitted: 5, total: 32, barColor: "bg-[var(--color-success-500)]" },
];

export type AttendanceMark = "P" | "L" | "A";

export interface AttendanceRosterEntry {
  id: string;
  name: string;
  avatar: string;
  mark: AttendanceMark;
}

export const ATTENDANCE_ROSTER: AttendanceRosterEntry[] = [
  { id: "emma-whitfield", name: "Emma Whitfield", avatar: "assets/img/avatar/avatar-18.jpg", mark: "P" },
  { id: "noah-patel", name: "Noah Patel", avatar: "assets/img/avatar/avatar-03.jpg", mark: "P" },
  { id: "sofia-reyes", name: "Sofia Reyes", avatar: "assets/img/avatar/avatar-21.jpg", mark: "L" },
  { id: "liam-osei", name: "Liam Osei", avatar: "assets/img/avatar/avatar-14.jpg", mark: "A" },
];
