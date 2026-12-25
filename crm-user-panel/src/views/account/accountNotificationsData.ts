export type AccountNotification = {
  id: string;
  chip: string;
  icon: string;
  title: string;
  body: string;
  time?: string;
  unread: boolean;
  // The approval row shows Approve / Review instead of a timestamp.
  actions?: boolean;
};

export const ACCOUNT_NOTIFICATIONS: AccountNotification[] = [
  {
    id: "invoice-overdue",
    chip: "grid place-items-center size-9 rounded-full shrink-0 u-background-color-danger-100_color-color-danger-700",
    icon: "icon-bell-ring text-[16px]",
    title: "Invoice INV-3421 is overdue",
    body: "Payment of $4,280.00 from Marcus Lee was due on Jul 18. Follow up required.",
    time: "10 min ago",
    unread: true,
  },
  {
    id: "mention",
    chip: "icon-chip is-primary size-9 shrink-0",
    icon: "icon-at-sign text-[14px]",
    title: "Priya Nair mentioned you in a comment",
    body: '"@Amelia can you confirm the tax code on this filing before we submit?"',
    time: "32 min ago",
    unread: true,
  },
  {
    id: "po-approval",
    chip: "grid place-items-center size-9 rounded-full shrink-0 u-background-color-warning-100_color-color-warning-700",
    icon: "icon-clock text-[16px]",
    title: "Purchase order PO-2214 awaiting your approval",
    body: "Submitted by Daniel Osei · $12,600.00 · expires in 18 hours",
    unread: true,
    actions: true,
  },
  {
    id: "new-signin",
    chip: "grid place-items-center size-9 rounded-full shrink-0 bg-sunken-text-tertiary",
    icon: "icon-shield-alert text-[16px]",
    title: "New sign-in from an unrecognized device",
    body: "Edge on Windows · Austin, TX. If this wasn't you, secure your account.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: "journal-approved",
    chip: "grid place-items-center size-9 rounded-full shrink-0 u-background-color-success-100_color-color-success-700",
    icon: "icon-check text-[16px]",
    title: "Journal entry JE-08421 approved",
    body: "Approved by Rachel Kim and posted to the general ledger.",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "low-stock",
    chip: "grid place-items-center size-9 rounded-full shrink-0 bg-sunken-text-tertiary",
    icon: "icon-package text-[16px]",
    title: "Low stock alert: Amoxicillin 500mg",
    body: "Only 18 units remaining at Central Pharmacy. Reorder recommended.",
    time: "5 hours ago",
    unread: false,
  },
  {
    id: "role-joined",
    chip: "grid place-items-center size-9 rounded-full shrink-0 bg-sunken-text-tertiary",
    icon: "icon-users text-[16px]",
    title: "Marcus Lee joined the Finance Analyst role",
    body: "Access granted by Amelia Hart.",
    time: "Yesterday, 4:15 PM",
    unread: false,
  },
  {
    id: "order-shipped",
    chip: "grid place-items-center size-9 rounded-full shrink-0 bg-sunken-text-tertiary",
    icon: "icon-truck text-[16px]",
    title: "Order #48212 has shipped",
    body: "Carrier: FedEx · Tracking DWN-9921-AC",
    time: "Yesterday, 11:02 AM",
    unread: false,
  },
];

export const DELIVERY_CHANNELS = [
  { label: "Email", icon: "icon-mail", badge: "badge-success", state: "On" },
  { label: "Push", icon: "icon-bell", badge: "badge-success", state: "On" },
  { label: "Slack", icon: "icon-message-circle", badge: "badge-neutral", state: "Off" },
];

export const WEEK_SUMMARY = [
  { label: "Approvals", value: "6" },
  { label: "Mentions", value: "3" },
  { label: "System alerts", value: "10" },
  { label: "Security", value: "1" },
];
