export type LogStatus = "Completed" | "Awaiting" | "Missed";

export type CommLog = {
  id: string;
  name: string;
  avatar: string;
  company: string;
  email: string;
  time: string;
  type: "Call" | "Email";
  subject: string;
  // Call length, or the number of messages in an email thread.
  length: string;
  owner: { name: string; initials: string; avatar: string };
  status: LogStatus;
  notes: string;
};

const MARCO = { name: "Marco Diaz", initials: "MD", avatar: "u-background-color-accent-100_color-color-accent-700" };
const PRIYA = { name: "Priya Sharma", initials: "PS", avatar: "u-background-color-info-100_color-color-info-700" };

export const LOGS: CommLog[] = [
  {
    id: "t1",
    name: "Renee Foster",
    avatar: "avatar-11",
    company: "Northwind Corp",
    email: "darlee@example.com",
    time: "10:24 AM",
    type: "Call",
    subject: "Renewal terms discussion",
    length: "12 min",
    owner: MARCO,
    status: "Completed",
    notes:
      "Discussed renewal terms for the Q3 contract. Renee is happy with current usage and wants a call with procurement next week to finalize the 12-month renewal at the existing rate. Follow up with a written summary and calendar invite.",
  },
  {
    id: "t2",
    name: "Tom Baxter",
    avatar: "avatar-05",
    company: "Vantage Retail",
    email: "tom.baxter@example.com",
    time: "9:10 AM",
    type: "Email",
    subject: "Q3 pricing update",
    length: "3 messages",
    owner: PRIYA,
    status: "Awaiting",
    notes:
      "Sent the revised Q3 price sheet with the 8% volume discount. Tom is reviewing it with finance and expects to reply by Friday. Nudge him if there's no answer by then.",
  },
  {
    id: "t3",
    name: "Nora Whitfield",
    avatar: "avatar-16",
    company: "Solace Health",
    email: "nora.whitfield@example.com",
    time: "Yesterday",
    type: "Call",
    subject: "Missed – left voicemail",
    length: "1 min",
    owner: MARCO,
    status: "Missed",
    notes:
      "No answer on the direct line. Left a voicemail about scheduling the onboarding kickoff. Nora prefers email over calls, so follow up in writing rather than calling again.",
  },
  {
    id: "t4",
    name: "Carlos Mendez",
    avatar: "avatar-08",
    company: "BrightPath Inc",
    email: "carlos.mendez@example.com",
    time: "Yesterday",
    type: "Email",
    subject: "Contract renewal terms",
    length: "4 messages",
    owner: PRIYA,
    status: "Completed",
    notes:
      "Carlos confirmed the renewal terms in writing: 24-month term, annual billing and the same seat count. The contract has been sent for signature.",
  },
  {
    id: "t5",
    name: "Linda Park",
    avatar: "avatar-02",
    company: "Orbit Logistics",
    email: "linda.park@example.com",
    time: "Jul 19",
    type: "Call",
    subject: "Fleet contract follow-up",
    length: "18 min",
    owner: MARCO,
    status: "Completed",
    notes:
      "Walked Linda through the fleet contract pricing proposal. She wants two more vehicle tiers quoted before taking it to her director. Send the updated quote this week.",
  },
  {
    id: "t6",
    name: "Renee Foster",
    avatar: "avatar-11",
    company: "Northwind Corp",
    email: "darlee@example.com",
    time: "Jul 18",
    type: "Email",
    subject: "Invoice confirmation",
    length: "2 messages",
    owner: MARCO,
    status: "Awaiting",
    notes:
      "Asked Renee to confirm receipt of invoice INV-2041 and the PO number for the renewal. Waiting on her reply before passing it to accounts payable.",
  },
  {
    id: "t7",
    name: "Tom Baxter",
    avatar: "avatar-05",
    company: "Vantage Retail",
    email: "tom.baxter@example.com",
    time: "Jul 17",
    type: "Call",
    subject: "Annual license renewal",
    length: "9 min",
    owner: PRIYA,
    status: "Completed",
    notes:
      "Tom approved the annual license renewal for 120 seats. Send the renewal order form and update the account's contract end date.",
  },
];

export const STATUS_STYLES: Record<LogStatus, { badge: string; chip: string; icon: string; text: string }> = {
  Completed: {
    badge: "badge-success",
    chip: "is-success",
    icon: "icon-badge-check",
    text: "u-color-color-success-600",
  },
  Awaiting: {
    badge: "badge-warning",
    chip: "is-warning",
    icon: "icon-hourglass",
    text: "u-color-color-warning-600",
  },
  Missed: {
    badge: "badge-danger",
    chip: "is-danger",
    icon: "icon-phone-missed",
    text: "u-color-color-danger-600",
  },
};

export const TYPE_STYLES = {
  Call: { icon: "icon-phone", lengthLabel: "Duration", lengthIcon: "icon-clock-4" },
  Email: { icon: "icon-mail", lengthLabel: "Messages", lengthIcon: "icon-mails" },
};

export const LOG_STATUSES: LogStatus[] = ["Completed", "Awaiting", "Missed"];
