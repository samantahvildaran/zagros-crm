export interface ScheduledExam {
  id: string;
  subject: string;
  grade: string;
  dateLabel: string;
  month: string;
  day: string;
  timeLabel: string;
  hall: string;
  invigilator: string;
  daysAway: string;
  daysBadgeClass: string;
  icon: string;
  iconChipClass: string;
  status: string;
  statusBadgeClass: string;
}

export const EXAMS: ScheduledExam[] = [
  { id: "math-final-g10", subject: "Mathematics Final", grade: "Grade 10", dateLabel: "Aug 4, 2026", month: "Aug", day: "4", timeLabel: "9:00 – 11:00 AM", hall: "Hall A", invigilator: "R. Kapoor", daysAway: "2 days", daysBadgeClass: "badge-warning", icon: "icon-sigma", iconChipClass: "is-primary", status: "Confirmed", statusBadgeClass: "badge-success" },
  { id: "physics-final-g10", subject: "Physics Final", grade: "Grade 10", dateLabel: "Aug 6, 2026", month: "Aug", day: "6", timeLabel: "9:00 – 11:00 AM", hall: "Hall B", invigilator: "S. Menon", daysAway: "4 days", daysBadgeClass: "badge-neutral", icon: "icon-atom", iconChipClass: "is-info", status: "Confirmed", statusBadgeClass: "badge-success" },
  { id: "chemistry-final-g10", subject: "Chemistry Final", grade: "Grade 10", dateLabel: "Aug 8, 2026", month: "Aug", day: "8", timeLabel: "9:00 – 11:00 AM", hall: "Hall A", invigilator: "P. Nair", daysAway: "6 days", daysBadgeClass: "badge-neutral", icon: "icon-flask-conical", iconChipClass: "is-accent", status: "Confirmed", statusBadgeClass: "badge-success" },
  { id: "english-lit-g11", subject: "English Literature", grade: "Grade 11", dateLabel: "Aug 11, 2026", month: "Aug", day: "11", timeLabel: "10:00 AM – 12:00 PM", hall: "Hall C", invigilator: "A. Fernandes", daysAway: "9 days", daysBadgeClass: "badge-neutral", icon: "icon-globe", iconChipClass: "is-success", status: "Pending Setup", statusBadgeClass: "badge-warning" },
  { id: "computer-science-g12", subject: "Computer Science", grade: "Grade 12", dateLabel: "Aug 13, 2026", month: "Aug", day: "13", timeLabel: "9:00 – 11:30 AM", hall: "Lab 2", invigilator: "D. Okafor", daysAway: "11 days", daysBadgeClass: "badge-neutral", icon: "icon-cpu", iconChipClass: "", status: "Confirmed", statusBadgeClass: "badge-success" },
  { id: "biology-final-g10", subject: "Biology Final", grade: "Grade 10", dateLabel: "Aug 15, 2026", month: "Aug", day: "15", timeLabel: "9:00 – 11:00 AM", hall: "Hall B", invigilator: "S. Menon", daysAway: "13 days", daysBadgeClass: "badge-neutral", icon: "icon-dna", iconChipClass: "is-info", status: "Draft", statusBadgeClass: "badge-neutral" },
];

export const EXAM_GRADES = ["All Grades", "Grade 9", "Grade 10", "Grade 11", "Grade 12"];
