export type ActivityType = "enrollment" | "completion" | "badge" | "discussion" | "quiz" | "started" | "feedback";

export interface ActivityLink {
  label: string;
  target: "discussions" | "course-details";
}

export interface ActivityItem {
  id: string;
  avatar: string;
  name: string;
  type: ActivityType;
  badgeLabel: string;
  badgeClass: string;
  time: string;
  prefix: string;
  suffix?: string;
  link?: ActivityLink;
}

export const ACTIVITY_GROUPS: { label: string; items: ActivityItem[] }[] = [
  {
    label: "Today",
    items: [
      { id: "a1", avatar: "assets/img/avatar/avatar-03.jpg", name: "Jordan Blake", type: "badge", badgeLabel: "Badge", badgeClass: "badge-warning", time: "2 hours ago", prefix: "earned the", suffix: '"Consistent Learner" badge' },
      { id: "a2", avatar: "assets/img/avatar/avatar-15.jpg", name: "Liam Sanders", type: "discussion", badgeLabel: "Discussion", badgeClass: "badge-info", time: "5 hours ago", prefix: "posted in", link: { label: "Advanced React Patterns discussions", target: "discussions" } },
    ],
  },
  {
    label: "Yesterday",
    items: [
      { id: "a3", avatar: "assets/img/avatar/avatar-03.jpg", name: "Jordan Blake", type: "completion", badgeLabel: "Completed", badgeClass: "badge-success", time: "1 day ago", prefix: "completed", suffix: "React Fundamentals" },
      { id: "a4", avatar: "assets/img/avatar/avatar-08.jpg", name: "Ahmed Hassan", type: "quiz", badgeLabel: "Quiz", badgeClass: "badge-primary", time: "1 day ago", prefix: "submitted", suffix: "the Quiz – JavaScript Closures assignment" },
      { id: "a5", avatar: "assets/img/avatar/avatar-11.jpg", name: "Elena Petrova", type: "enrollment", badgeLabel: "Enrolled", badgeClass: "badge-info", time: "1 day ago", prefix: "enrolled in", link: { label: "System Design Fundamentals", target: "course-details" } },
    ],
  },
  {
    label: "Earlier this week",
    items: [
      { id: "a6", avatar: "assets/img/avatar/avatar-19.jpg", name: "David Kim", type: "discussion", badgeLabel: "Discussion", badgeClass: "badge-info", time: "2 days ago", prefix: "replied to a thread in", link: { label: "SQL Basics discussions", target: "discussions" } },
      { id: "a7", avatar: "assets/img/avatar/avatar-22.jpg", name: "Sofia Rossi", type: "badge", badgeLabel: "Badge", badgeClass: "badge-warning", time: "2 days ago", prefix: "earned the", suffix: '"Quiz Master" badge' },
      { id: "a8", avatar: "assets/img/avatar/avatar-14.jpg", name: "Thabo Nkosi", type: "completion", badgeLabel: "Completed", badgeClass: "badge-success", time: "3 days ago", prefix: "completed", suffix: "CSS Layout Mastery" },
      { id: "a9", avatar: "assets/img/avatar/avatar-07.jpg", name: "Grace Okafor", type: "started", badgeLabel: "Started", badgeClass: "badge-info", time: "3 days ago", prefix: "started", link: { label: "Security Fundamentals for Developers", target: "course-details" } },
      { id: "a10", avatar: "assets/img/avatar/avatar-20.jpg", name: "Lucas Meyer", type: "feedback", badgeLabel: "Feedback", badgeClass: "badge-primary", time: "4 days ago", prefix: "submitted", suffix: "feedback on Advanced React Patterns" },
    ],
  },
];

export const FILTER_TABS: { key: "all" | ActivityType; label: string }[] = [
  { key: "all", label: "All Activity" },
  { key: "enrollment", label: "Enrollments" },
  { key: "completion", label: "Completions" },
  { key: "badge", label: "Badges" },
  { key: "discussion", label: "Discussions" },
];

export const ACTIVE_NOW = [
  "assets/img/avatar/avatar-03.jpg",
  "assets/img/avatar/avatar-15.jpg",
  "assets/img/avatar/avatar-08.jpg",
  "assets/img/avatar/avatar-11.jpg",
  "assets/img/avatar/avatar-19.jpg",
];

export const TOP_LEARNERS = [
  { name: "Jordan Blake", avatar: "assets/img/avatar/avatar-03.jpg", hours: "14h learned", streak: "12d" },
  { name: "Sofia Rossi", avatar: "assets/img/avatar/avatar-22.jpg", hours: "11h learned", streak: "9d" },
  { name: "Thabo Nkosi", avatar: "assets/img/avatar/avatar-14.jpg", hours: "9h learned", streak: "6d" },
];

export const TRENDING_DISCUSSIONS = [
  { title: "SQL joins vs subqueries — performance?", detail: "SQL Basics · 9 replies" },
  { title: "Best way to type compound components in TS?", detail: "Advanced React Patterns · 4 replies" },
];
