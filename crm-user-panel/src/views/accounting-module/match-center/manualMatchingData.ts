export interface UnmatchedBankItem {
  id: string;
  label: string;
  date: string;
  amount: string;
  defaultChecked: boolean;
  surfaceClass: string;
}

export const UNMATCHED_BANK_ITEMS: UnmatchedBankItem[] = [
  {
    id: "bank-1",
    label: "STRIPE PAYOUT 8821X",
    date: "Jul 21, 2026",
    amount: "+$48,200.00",
    defaultChecked: true,
    surfaceClass: "u-background-color-primary-50_border-1-5px-solid-color-primary",
  },
  {
    id: "bank-2",
    label: "WIRE TRANSFER REF 4471",
    date: "Jul 19, 2026",
    amount: "-$6,140.00",
    defaultChecked: false,
    surfaceClass: "u-background-surface-sunken",
  },
];

export interface UnmatchedLedgerEntry {
  id: string;
  label: string;
  date: string;
  amount: string;
  defaultChecked: boolean;
  surfaceClass: string;
}

export const UNMATCHED_LEDGER_ENTRIES: UnmatchedLedgerEntry[] = [
  {
    id: "ledger-1",
    label: "JE-08421 · Sales Revenue",
    date: "Jul 21, 2026",
    amount: "$48,200.00",
    defaultChecked: true,
    surfaceClass: "u-background-color-primary-50_border-1-5px-solid-color-primary",
  },
  {
    id: "ledger-2",
    label: "JE-08419 · Accounts Payable",
    date: "Jul 19, 2026",
    amount: "$6,140.00",
    defaultChecked: false,
    surfaceClass: "u-background-surface-sunken",
  },
];
