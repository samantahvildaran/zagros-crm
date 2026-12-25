export const SETTINGS_NAV = [
  { id: "general", label: "General", icon: "icon-sliders-horizontal" },
  { id: "security", label: "Security", icon: "icon-shield-check" },
  { id: "notifications", label: "Notifications", icon: "icon-bell" },
  { id: "billing", label: "Billing", icon: "icon-credit-card" },
  { id: "sessions", label: "Sessions", icon: "icon-monitor" },
  { id: "api", label: "API Tokens", icon: "icon-key-round" },
  { id: "privacy", label: "Privacy & Data", icon: "icon-lock" },
  {
    id: "danger",
    label: "Danger Zone",
    icon: "icon-triangle-alert",
    className: "u-color-color-danger-600",
  },
];

export const SETTINGS_SUMMARY = [
  { value: "3", label: "Connected" },
  { value: "2", label: "Sessions" },
  { value: "On", label: "2FA", valueClass: "u-color-color-success-600" },
];

export const APPEARANCE_FIELDS = [
  {
    id: "settingsTheme",
    label: "Theme",
    options: ["System", "Light", "Dark"],
  },
  {
    id: "settingsLanguage",
    label: "Language",
    options: ["English (US)", "English (UK)", "Spanish", "French"],
  },
  {
    id: "settingsTimeZone",
    label: "Time Zone",
    options: ["Pacific Time (UTC-8)", "Eastern Time (UTC-5)", "UTC"],
  },
  {
    id: "settingsDateFormat",
    label: "Date Format",
    options: ["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"],
  },
];

export const LOGIN_ACTIVITY = [
  {
    chip: "is-success",
    icon: "icon-check",
    text: "Successful login · Chrome on macOS · San Francisco, CA",
    time: "Today, 8:02 AM",
  },
  {
    chip: "is-danger",
    icon: "icon-x",
    text: "Failed login attempt · Unrecognized device · Berlin, DE",
    time: "Jul 19, 11:47 PM",
  },
  {
    chip: "is-success",
    icon: "icon-check",
    text: "Successful login · Safari on iPhone · San Francisco, CA",
    time: "Jul 19, 6:14 PM",
  },
];

export const NOTIFICATION_PREFS = [
  { label: "Email notifications", defaultOn: true },
  { label: "Push notifications", defaultOn: true },
  { label: "Weekly digest summary", defaultOn: false },
  { label: "Approval requests", defaultOn: true },
];

export type SettingsSession = {
  icon: string;
  device: string;
  meta: string;
  current?: boolean;
};

export const SETTINGS_SESSIONS: SettingsSession[] = [
  {
    icon: "icon-laptop",
    device: "Chrome on macOS",
    meta: "San Francisco, CA · This device",
    current: true,
  },
  { icon: "icon-smartphone", device: "Safari on iPhone", meta: "San Francisco, CA · 2h ago" },
];

export type ApiToken = { name: string; scope: string; lastUsed: string };

export const API_TOKENS: ApiToken[] = [
  { name: "CI Deploy Key", scope: "Read/Write", lastUsed: "3 hours ago" },
  { name: "Analytics Export", scope: "Read only", lastUsed: "5 days ago" },
];

export const PRIVACY_PREFS = [
  {
    label: "Share usage analytics",
    hint: "Helps us improve product recommendations",
    defaultOn: true,
  },
  {
    label: "Personalized AI suggestions",
    hint: "Allow AI Insights to use your activity history",
    defaultOn: true,
  },
];
