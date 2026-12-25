export const PROFILE_META = [
  { icon: "icon-map-pin", text: "San Francisco, CA" },
  { icon: "icon-calendar", text: "Joined Mar 2023" },
  { icon: "icon-id-card", text: "EMP-2231" },
];

export const PROFILE_STATS = [
  { chip: "badge-solid-primary", icon: "icon-activity", value: "1,284", label: "Actions Logged" },
  { chip: "badge-solid-info", icon: "icon-check-check", value: "42", label: "Approvals Handled" },
  { chip: "badge-solid-accent", icon: "icon-monitor-smartphone", value: "6", label: "Active Sessions" },
  { chip: "badge-solid-neutral", icon: "icon-hourglass", value: "3.2 yrs", label: "Tenure" },
];

export const PROFILE_SKILLS = [
  { label: "Access Control", badge: "badge-primary" },
  { label: "Platform Config", badge: "badge-info" },
  { label: "Change Management", badge: "badge-success" },
  { label: "Compliance", badge: "badge-warning" },
  { label: "SQL", badge: "badge-neutral" },
  { label: "API Design", badge: "badge-neutral" },
  { label: "Stakeholder Ops", badge: "badge-neutral" },
];

export const PERSONAL_INFO = [
  { label: "Full Name", value: "Amelia Hart", type: "text" },
  { label: "Email", value: "amelia.hart@dreamsadmin.com", type: "email" },
  { label: "Phone", value: "+1 (415) 555-0148", type: "text" },
  { label: "Department", value: "Platform Engineering", type: "text" },
  { label: "Location", value: "San Francisco, CA", type: "text" },
  { label: "Time Zone", value: "Pacific Time (UTC-8)", type: "text" },
  { label: "Manager", value: "Daniel Osei · VP Platform", type: "text" },
  { label: "Employment Type", value: "Full-time · Remote-friendly", type: "text" },
];

export const REPORTING_STRUCTURE = [
  { role: "Reports to", name: "Daniel Osei", avatar: "assets/img/avatar/avatar-05.jpg" },
  { role: "Peer", name: "Jonas Keller", avatar: "assets/img/avatar/avatar-09.jpg" },
  { role: "Direct report", name: "Riya Kapoor", avatar: "assets/img/avatar/avatar-14.jpg" },
];

export const PROFILE_DOCUMENTS = [
  {
    chip: "is-danger",
    name: "Offer Letter & Contract.pdf",
    meta: "412 KB · Uploaded Mar 12, 2023",
  },
  {
    chip: "is-info",
    name: "NDA & Security Policy Acknowledgement.pdf",
    meta: "198 KB · Uploaded Mar 14, 2023",
  },
  {
    chip: "is-success",
    name: "Q2 2026 Performance Review.pdf",
    meta: "276 KB · Uploaded Jul 02, 2026",
  },
];

export const PROFILE_CONTACT = [
  { icon: "icon-mail", text: "amelia.hart@dreamsadmin.com" },
  { icon: "icon-phone", text: "+1 (415) 555-0148" },
  { icon: "icon-map-pin", text: "San Francisco, CA" },
  { icon: "icon-globe", text: "ameliahart.dev" },
];

export const PROFILE_SOCIALS = [
  { label: "LinkedIn", icon: "fa-brands fa-linkedin" },
  { label: "GitHub", icon: "fa-brands fa-github" },
  { label: "X (Twitter)", icon: "fa-brands fa-x-twitter" },
];

export const SECURITY_ROWS = [
  { label: "Two-factor authentication", badge: "badge-success", value: "Enabled" },
  { label: "Password last changed", value: "42 days ago" },
  { label: "Recovery email", badge: "badge-success", value: "Verified" },
  { label: "Login alerts", badge: "badge-success", value: "On" },
];

export type ProfileSession = {
  icon: string;
  device: string;
  meta: string;
  current?: boolean;
};

export const PROFILE_SESSIONS: ProfileSession[] = [
  {
    icon: "icon-laptop",
    device: "Chrome on macOS",
    meta: "San Francisco, CA · This device",
    current: true,
  },
  { icon: "icon-smartphone", device: "Safari on iPhone", meta: "San Francisco, CA · 2h ago" },
  { icon: "icon-monitor", device: "Edge on Windows", meta: "Austin, TX · 1d ago" },
];

export const PROFILE_PREFERENCES = [
  { label: "Email digest", badge: "badge-primary", value: "Weekly" },
  { label: "Language", value: "English (US)" },
  { label: "Theme", value: "System default" },
];
