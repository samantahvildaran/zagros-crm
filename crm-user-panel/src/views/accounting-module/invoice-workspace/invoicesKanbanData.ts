import type { KanbanColumn } from "../../../hooks/useKanban";

export type InvoiceStage = "Draft" | "Sent" | "Overdue" | "Paid";

export interface KanbanInvoiceCard {
  id: string;
  client: string;
  number: string;
  initials: string;
  avatarClass: string;
  amount: string;
  borderClass: string;
  topRight: { type: "icon"; icon: string } | { type: "badge"; label: string; badgeClass: string };
  footerIcon: string;
  footerText: string;
  footerClass?: string;
}

export interface StageMeta {
  stage: InvoiceStage;
  icon: string;
  iconClass: string;
  badgeClass: string;
  totalCount: number;
}

export const STAGE_META: StageMeta[] = [
  { stage: "Draft", icon: "icon-file-edit", iconClass: "u-color-text-tertiary", badgeClass: "badge-soft badge-neutral", totalCount: 6 },
  { stage: "Sent", icon: "icon-send", iconClass: "u-color-color-info-600", badgeClass: "badge-soft badge-info", totalCount: 14 },
  { stage: "Overdue", icon: "icon-alert-triangle", iconClass: "u-color-color-warning-600", badgeClass: "badge-soft badge-warning", totalCount: 8 },
  { stage: "Paid", icon: "icon-check-circle-2", iconClass: "u-color-color-success-600", badgeClass: "badge-soft badge-success", totalCount: 384 },
];

export const INVOICE_KANBAN_COLUMNS: KanbanColumn<KanbanInvoiceCard>[] = [
  {
    stage: "Draft",
    cards: [
      {
        id: "INV-3418",
        client: "Cedar Analytics",
        number: "INV-3418",
        initials: "CA",
        avatarClass: "u-background-color-neutral-500_color-fff",
        amount: "$14,200.00",
        borderClass: "u-border-inline-start-3px-solid-color-neutral-400",
        topRight: { type: "icon", icon: "icon-file-text text-[13px] shrink-0 u-color-text-tertiary" },
        footerIcon: "icon-calendar text-[10px]",
        footerText: "Due Aug 2, 2026",
      },
      {
        id: "INV-3424",
        client: "Harborview Supplies",
        number: "INV-3424",
        initials: "HS",
        avatarClass: "u-background-color-info-500_color-fff",
        amount: "$3,950.00",
        borderClass: "u-border-inline-start-3px-solid-color-neutral-400",
        topRight: { type: "icon", icon: "icon-file-text text-[13px] shrink-0 u-color-text-tertiary" },
        footerIcon: "icon-calendar text-[10px]",
        footerText: "Due Aug 4, 2026",
      },
      {
        id: "INV-3431",
        client: "Trailmark Retail",
        number: "INV-3431",
        initials: "TR",
        avatarClass: "u-background-color-accent-500_color-fff",
        amount: "$7,480.00",
        borderClass: "u-border-inline-start-3px-solid-color-neutral-400",
        topRight: { type: "icon", icon: "icon-file-text text-[13px] shrink-0 u-color-text-tertiary" },
        footerIcon: "icon-calendar text-[10px]",
        footerText: "Due Aug 6, 2026",
      },
    ],
  },
  {
    stage: "Sent",
    cards: [
      {
        id: "INV-3419",
        client: "Summit Retail Group",
        number: "INV-3419",
        initials: "SR",
        avatarClass: "u-background-color-primary-600_color-fff",
        amount: "$6,100.00",
        borderClass: "u-border-inline-start-3px-solid-color-info-500",
        topRight: { type: "badge", label: "Viewed", badgeClass: "badge-soft badge-info !text-[9.5px] !py-0.5" },
        footerIcon: "icon-calendar text-[10px]",
        footerText: "Due Jul 28, 2026",
      },
      {
        id: "INV-3425",
        client: "Pinecrest Logistics",
        number: "INV-3425",
        initials: "PL",
        avatarClass: "u-background-color-warning-500_color-fff",
        amount: "$9,320.00",
        borderClass: "u-border-inline-start-3px-solid-color-info-500",
        topRight: { type: "badge", label: "Unopened", badgeClass: "badge-soft badge-neutral !text-[9.5px] !py-0.5" },
        footerIcon: "icon-calendar text-[10px]",
        footerText: "Due Jul 30, 2026",
      },
      {
        id: "INV-3432",
        client: "Brightside Clinics",
        number: "INV-3432",
        initials: "BC",
        avatarClass: "u-background-color-success-500_color-fff",
        amount: "$4,275.00",
        borderClass: "u-border-inline-start-3px-solid-color-info-500",
        topRight: { type: "badge", label: "Viewed", badgeClass: "badge-soft badge-info !text-[9.5px] !py-0.5" },
        footerIcon: "icon-calendar text-[10px]",
        footerText: "Due Aug 1, 2026",
      },
      {
        id: "INV-3433",
        client: "Orbit Distribution",
        number: "INV-3433",
        initials: "OD",
        avatarClass: "u-background-color-neutral-500_color-fff",
        amount: "$2,690.00",
        borderClass: "u-border-inline-start-3px-solid-color-info-500",
        topRight: { type: "badge", label: "Unopened", badgeClass: "badge-soft badge-neutral !text-[9.5px] !py-0.5" },
        footerIcon: "icon-calendar text-[10px]",
        footerText: "Due Aug 3, 2026",
      },
    ],
  },
  {
    stage: "Overdue",
    cards: [
      {
        id: "INV-3421",
        client: "Northwind Traders",
        number: "INV-3421",
        initials: "NT",
        avatarClass: "u-background-color-danger-500_color-fff",
        amount: "$8,400.00",
        borderClass: "u-border-inline-start-3px-solid-color-warning-500",
        topRight: { type: "badge", label: "6d late", badgeClass: "badge-soft badge-warning !text-[9.5px] !py-0.5" },
        footerIcon: "icon-clock text-[10px]",
        footerText: "6 days overdue",
        footerClass: "u-color-color-warning-700",
      },
      {
        id: "INV-3426",
        client: "Fieldstone Media",
        number: "INV-3426",
        initials: "FM",
        avatarClass: "u-background-color-primary-600_color-fff",
        amount: "$5,150.00",
        borderClass: "u-border-inline-start-3px-solid-color-warning-500",
        topRight: { type: "badge", label: "2d late", badgeClass: "badge-soft badge-warning !text-[9.5px] !py-0.5" },
        footerIcon: "icon-clock text-[10px]",
        footerText: "2 days overdue",
        footerClass: "u-color-color-warning-700",
      },
      {
        id: "INV-3411",
        client: "Greywater Holdings",
        number: "INV-3411",
        initials: "GW",
        avatarClass: "u-background-color-accent-500_color-fff",
        amount: "$16,900.00",
        borderClass: "u-border-inline-start-3px-solid-color-danger-500",
        topRight: { type: "badge", label: "21d late", badgeClass: "badge-soft badge-danger !text-[9.5px] !py-0.5" },
        footerIcon: "icon-alert-octagon text-[10px]",
        footerText: "21 days overdue · final notice",
        footerClass: "u-color-color-danger-600",
      },
    ],
  },
  {
    stage: "Paid",
    cards: [
      {
        id: "INV-3420",
        client: "Blue Harbor Co.",
        number: "INV-3420",
        initials: "BH",
        avatarClass: "u-background-color-info-500_color-fff",
        amount: "$2,800.00",
        borderClass: "u-border-inline-start-3px-solid-color-success-500_opacity-92",
        topRight: { type: "icon", icon: "icon-check text-[13px] shrink-0 u-color-color-success-600" },
        footerIcon: "icon-credit-card text-[10px]",
        footerText: "Paid via card · Jul 18",
      },
      {
        id: "INV-3427",
        client: "Marlowe Studio",
        number: "INV-3427",
        initials: "MS",
        avatarClass: "u-background-color-accent-500_color-fff",
        amount: "$11,600.00",
        borderClass: "u-border-inline-start-3px-solid-color-success-500_opacity-92",
        topRight: { type: "icon", icon: "icon-check text-[13px] shrink-0 u-color-color-success-600" },
        footerIcon: "icon-building-bank text-[10px]",
        footerText: "Paid via bank transfer · Jul 16",
      },
      {
        id: "INV-3415",
        client: "Vantage Corp",
        number: "INV-3415",
        initials: "VC",
        avatarClass: "u-background-color-primary-600_color-fff",
        amount: "$19,240.00",
        borderClass: "u-border-inline-start-3px-solid-color-success-500_opacity-92",
        topRight: { type: "icon", icon: "icon-check text-[13px] shrink-0 u-color-color-success-600" },
        footerIcon: "icon-credit-card text-[10px]",
        footerText: "Paid via card · Jul 12",
      },
    ],
  },
];
