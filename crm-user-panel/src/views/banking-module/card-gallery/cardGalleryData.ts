import type { SelectOption } from "../../../components/select/Select";

export type CardNetwork = "Visa" | "Mastercard";
export type CardStatus = "active" | "frozen";
// Decorative premium-card theme for active cards; frozen cards always render the frozen theme.
export type CardTheme = "onyx" | "navy" | "emerald" | "plum";

export interface CardTile {
  id: string;
  cardHolder: string;
  last4: string;
  network: CardNetwork;
  status: CardStatus;
  theme: CardTheme;
  expires: string;
}

export const CARD_TILES: CardTile[] = [
  { id: "4821", cardHolder: "Jordan Blake", last4: "4821", network: "Visa", status: "active", theme: "onyx", expires: "08/28" },
  { id: "7710", cardHolder: "Priya Nair", last4: "7710", network: "Mastercard", status: "active", theme: "navy", expires: "03/27" },
  { id: "2290", cardHolder: "Marcus Lee", last4: "2290", network: "Visa", status: "frozen", theme: "onyx", expires: "11/26" },
  { id: "5510", cardHolder: "Wei Chen", last4: "5510", network: "Visa", status: "active", theme: "emerald", expires: "05/29" },
  { id: "3345", cardHolder: "Sofia Reyes", last4: "3345", network: "Mastercard", status: "active", theme: "plum", expires: "02/28" },
  { id: "8871", cardHolder: "Ahmed Hassan", last4: "8871", network: "Mastercard", status: "frozen", theme: "navy", expires: "09/27" },
  { id: "6602", cardHolder: "Amelia Hart", last4: "6602", network: "Visa", status: "active", theme: "onyx", expires: "12/28" },
  { id: "1129", cardHolder: "Daniel Osei", last4: "1129", network: "Mastercard", status: "active", theme: "navy", expires: "07/29" },
  { id: "4497", cardHolder: "Natasha Vale", last4: "4497", network: "Visa", status: "active", theme: "plum", expires: "04/28" },
];

export const CARD_GALLERY_STATS = {
  total: 9,
  active: 7,
  frozen: 2,
  monthlyLimit: "$42,000",
  spentThisMonth: "$27,100",
  spentPercent: "65%",
};

export const CARD_STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "All Status" },
  { value: "active", label: "Active" },
  { value: "frozen", label: "Frozen" },
];

export const CARD_NETWORK_OPTIONS: SelectOption[] = [
  { value: "all", label: "All Networks" },
  { value: "visa", label: "Visa" },
  { value: "mastercard", label: "Mastercard" },
];

export type CardAction = "freeze" | "unfreeze" | "limit" | "cancel";

export interface CardActionRequest {
  action: CardAction;
  cardId: string;
  cardHolder: string;
  cardLast4: string;
}

export const CARD_ACTION_CONTENT: Record<
  CardAction,
  {
    icon: string;
    iconBg: string;
    iconColor: string;
    title: string;
    message: (holder: string, last4: string) => string;
    showLimitField: boolean;
    confirmLabel: string;
    confirmClassName: string;
  }
> = {
  freeze: {
    icon: "icon-snowflake",
    iconBg: "var(--color-danger-100)",
    iconColor: "var(--color-danger-700)",
    title: "Freeze Card?",
    message: (holder, last4) =>
      `Freeze ${holder}'s card ending in ${last4}? This immediately blocks all new transactions.`,
    showLimitField: false,
    confirmLabel: "Freeze Card",
    confirmClassName: "u-background-color-danger-600_color-fff",
  },
  unfreeze: {
    icon: "icon-sun",
    iconBg: "var(--color-primary-100)",
    iconColor: "var(--color-primary-700)",
    title: "Unfreeze Card?",
    message: (holder, last4) => `Unfreeze ${holder}'s card ending in ${last4}? Transactions will be allowed again.`,
    showLimitField: false,
    confirmLabel: "Unfreeze Card",
    confirmClassName: "btn-primary",
  },
  limit: {
    icon: "icon-sliders-horizontal",
    iconBg: "var(--color-primary-100)",
    iconColor: "var(--color-primary-700)",
    title: "Set Spending Limit",
    message: (holder, last4) => `Update the monthly spending limit for ${holder}'s card ending in ${last4}.`,
    showLimitField: true,
    confirmLabel: "Save Limit",
    confirmClassName: "btn-primary",
  },
  cancel: {
    icon: "icon-x-circle",
    iconBg: "var(--color-danger-100)",
    iconColor: "var(--color-danger-700)",
    title: "Cancel Card?",
    message: (holder, last4) =>
      `Cancel ${holder}'s card ending in ${last4}? This can't be undone and any pending transactions may be declined.`,
    showLimitField: false,
    confirmLabel: "Cancel Card",
    confirmClassName: "u-background-color-danger-600_color-fff",
  },
};
