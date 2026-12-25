export interface EnrolledCourse {
  title: string;
  detail: string;
  progress: number;
  gradientClass: string;
  icon: string;
  isComplete?: boolean;
}

export const ENROLLED_COURSES: EnrolledCourse[] = [
  { title: "Advanced React Patterns", detail: "Lesson 8 of 14 · 2h left", progress: 72, gradientClass: "u-background-linear-gradient-135deg-color-primary-400-color-pr", icon: "icon-book-open-check" },
  { title: "Data Structures & Algorithms", detail: "Lesson 9 of 20 · 5h left", progress: 45, gradientClass: "u-background-linear-gradient-135deg-color-info-400-color-info", icon: "icon-book-open-check" },
  { title: "UX Research Fundamentals", detail: "Completed · Jul 18, 2026", progress: 100, gradientClass: "u-background-linear-gradient-135deg-color-success-400-color-su", icon: "icon-check-circle-2", isComplete: true },
  { title: "Product Strategy Essentials", detail: "Lesson 2 of 11 · 8h left", progress: 18, gradientClass: "u-background-linear-gradient-135deg-color-accent-400-color-acc", icon: "icon-book-open-check" },
];

export const SKILLS = [
  { name: "React", level: "Advanced", pct: 88, barClass: "u-background-color-primary-500" },
  { name: "Algorithms", level: "Intermediate", pct: 54, barClass: "bg-[var(--color-info-500)]" },
  { name: "UX Research", level: "Advanced", pct: 92, barClass: "u-background-color-success-500" },
  { name: "Product Strategy", level: "Beginner", pct: 22, barClass: "u-background-color-accent-500" },
];

export interface AssessmentScore {
  title: string;
  detail: string;
  score: string;
  ok: boolean;
}

export const ASSESSMENT_SCORES: AssessmentScore[] = [
  { title: "Compound Components Quiz", detail: "Advanced React Patterns · Today, 9:14 AM", score: "92%", ok: true },
  { title: "Big-O Notation Assessment", detail: "Data Structures & Algorithms · Jul 27, 2026", score: "85%", ok: true },
  { title: "User Interview Techniques", detail: "UX Research Fundamentals · Jul 15, 2026", score: "68%", ok: false },
  { title: "Positioning & Roadmaps Quiz", detail: "Product Strategy Essentials · Jul 9, 2026", score: "90%", ok: true },
];

export interface Deadline {
  month: string;
  day: string;
  badgeClass: string;
  title: string;
  detail: string;
  actionLabel: string;
}

export const DEADLINES: Deadline[] = [
  { month: "AUG", day: "03", badgeClass: "badge-solid-danger", title: "Module 4 Assignment — Custom Hooks", detail: "Advanced React Patterns · Due in 2 days", actionLabel: "Start" },
  { month: "AUG", day: "06", badgeClass: "badge-solid-warning", title: "Live Q&A Session with Instructor", detail: "Data Structures & Algorithms · 4:00 PM CST", actionLabel: "Add to Calendar" },
  { month: "AUG", day: "12", badgeClass: "badge-solid-neutral", title: "Final Project Submission", detail: "Product Strategy Essentials · Milestone", actionLabel: "View" },
];

export const CERTIFICATES_PREVIEW = [
  { title: "UX Research Fundamentals", issued: "Issued Jul 18, 2026" },
  { title: "Intro to Web Accessibility", issued: "Issued May 2, 2026" },
  { title: "JavaScript Fundamentals", issued: "Issued Feb 14, 2026" },
];

export const CERTIFICATES_FULL = [
  { title: "React Fundamentals", earned: "Earned May 2026" },
  { title: "JavaScript Fundamentals", earned: "Earned Mar 2026" },
  { title: "Data Structures Basics", earned: "Earned Jan 2026" },
];

export const INSTRUCTOR_FEEDBACK = [
  { name: "Dana Whitfield", avatar: "assets/img/avatar/avatar-08.jpg", course: "Advanced React Patterns", note: "Strong grasp of compound components — consider pairing with a state-machine lesson next." },
  { name: "Marcus Nguyen", avatar: "assets/img/avatar/avatar-11.jpg", course: "UX Research", note: "Re-take the interview bias module before the next assignment — scored below 70%." },
];

export interface LearnerNote {
  id: string;
  course: string;
  courseBadgeClass: string;
  lesson: string;
  text: string;
}

export const LEARNER_NOTES: LearnerNote[] = [
  { id: "n1", course: "Advanced React Patterns", courseBadgeClass: "badge-primary", lesson: "Lesson 2.3", text: "Compound components let children implicitly share state via context — useful for tab/accordion UIs." },
  { id: "n2", course: "React Fundamentals", courseBadgeClass: "badge-info", lesson: "Lesson 4.1", text: "useEffect cleanup functions run before the next effect and on unmount." },
];

export interface LearnerBookmark {
  id: string;
  title: string;
  detail: string;
}

export const LEARNER_BOOKMARKS: LearnerBookmark[] = [
  { id: "b1", title: "Render Props Deep Dive", detail: "Advanced React Patterns · Lesson 3.2" },
  { id: "b2", title: "Custom Hooks Patterns", detail: "Advanced React Patterns · Lesson 1.4" },
];

export interface LearnerDiscussion {
  id: string;
  course: string;
  courseBadgeClass: string;
  title: string;
  detail: string;
  unread: boolean;
}

export const LEARNER_DISCUSSIONS: LearnerDiscussion[] = [
  { id: "d1", course: "Advanced React Patterns", courseBadgeClass: "badge-primary", title: "Best way to type compound components in TS?", detail: "4 replies · last reply 2h ago", unread: true },
  { id: "d2", course: "React Fundamentals", courseBadgeClass: "badge-info", title: "useEffect dependency array gotchas", detail: "2 replies · last reply 1d ago", unread: true },
];

export const SHARE_LINK = "https://app.meridian.io/learners/jordan-blake";
