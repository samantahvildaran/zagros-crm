export interface StudentCard {
  id: string;
  name: string;
  avatar: string;
  gradeSection: string;
  roll: string;
  status: string;
  statusBadgeClass: string;
  attendance: string;
  attendanceClass: string;
  gradeAvg: string;
  feeLabel: string;
  feeClass: string;
  guardian: string;
  phone: string;
  grade: string;
}

export const STUDENTS: StudentCard[] = [
  { id: "emma-whitfield", name: "Emma Whitfield", avatar: "assets/img/avatar/avatar-18.jpg", gradeSection: "Grade 10-A", roll: "4821", status: "Active", statusBadgeClass: "badge-success", attendance: "96%", attendanceClass: "text-success-500", gradeAvg: "A+", feeLabel: "Paid", feeClass: "text-success-500", guardian: "Marcus Whitfield", phone: "+1 (415) 555-0148", grade: "Grade 10" },
  { id: "liam-sanders", name: "Liam Sanders", avatar: "assets/img/avatar/avatar-15.jpg", gradeSection: "Grade 9-B", roll: "4790", status: "Fee Due", statusBadgeClass: "badge-warning", attendance: "88%", attendanceClass: "text-warning-500", gradeAvg: "B+", feeLabel: "$240", feeClass: "text-warning-500", guardian: "Diane Sanders", phone: "+1 (415) 555-0172", grade: "Grade 9" },
  { id: "noah-patel", name: "Noah Patel", avatar: "assets/img/avatar/avatar-03.jpg", gradeSection: "Grade 10-A", roll: "4655", status: "Active", statusBadgeClass: "badge-success", attendance: "99%", attendanceClass: "text-success-500", gradeAvg: "A", feeLabel: "Paid", feeClass: "text-success-500", guardian: "Anita Patel", phone: "+1 (415) 555-0113", grade: "Grade 10" },
  { id: "sofia-reyes", name: "Sofia Reyes", avatar: "assets/img/avatar/avatar-21.jpg", gradeSection: "Grade 11-C", roll: "4612", status: "Active", statusBadgeClass: "badge-success", attendance: "94%", attendanceClass: "text-success-500", gradeAvg: "A-", feeLabel: "Paid", feeClass: "text-success-500", guardian: "Carlos Reyes", phone: "+1 (415) 555-0189", grade: "Grade 11" },
  { id: "alex-morgan", name: "Alex Morgan", avatar: "assets/img/avatar/avatar-05.jpg", gradeSection: "Grade 9-A", roll: "4588", status: "Absent Today", statusBadgeClass: "badge-danger", attendance: "76%", attendanceClass: "text-danger-500", gradeAvg: "C+", feeLabel: "Paid", feeClass: "text-success-500", guardian: "Rachel Morgan", phone: "+1 (415) 555-0134", grade: "Grade 9" },
  { id: "david-kim", name: "David Kim", avatar: "assets/img/avatar/avatar-16.jpg", gradeSection: "Grade 12-B", roll: "4501", status: "Active", statusBadgeClass: "badge-success", attendance: "97%", attendanceClass: "text-success-500", gradeAvg: "A+", feeLabel: "Paid", feeClass: "text-success-500", guardian: "Susan Kim", phone: "+1 (415) 555-0167", grade: "Grade 12" },
  { id: "grace-okafor", name: "Grace Okafor", avatar: "assets/img/avatar/avatar-19.jpg", gradeSection: "Grade 10-B", roll: "4477", status: "Fee Due", statusBadgeClass: "badge-warning", attendance: "92%", attendanceClass: "text-success-500", gradeAvg: "B", feeLabel: "$180", feeClass: "text-warning-500", guardian: "Chidi Okafor", phone: "+1 (415) 555-0121", grade: "Grade 10" },
  { id: "ava-kensington", name: "Ava Kensington", avatar: "assets/img/avatar/avatar-08.jpg", gradeSection: "Grade 9-C", roll: "4453", status: "Active", statusBadgeClass: "badge-success", attendance: "95%", attendanceClass: "text-success-500", gradeAvg: "A-", feeLabel: "Paid", feeClass: "text-success-500", guardian: "Helen Kensington", phone: "+1 (415) 555-0156", grade: "Grade 9" },
  { id: "lucas-meyer", name: "Lucas Meyer", avatar: "assets/img/avatar/avatar-24.jpg", gradeSection: "Grade 11-A", roll: "4402", status: "Active", statusBadgeClass: "badge-success", attendance: "93%", attendanceClass: "text-success-500", gradeAvg: "B+", feeLabel: "Paid", feeClass: "text-success-500", guardian: "Karin Meyer", phone: "+1 (415) 555-0198", grade: "Grade 11" },
];

export const STUDENT_GRADE_SECTIONS = ["Grade 9-A", "Grade 10-A", "Grade 11-A", "Grade 12-A"];
