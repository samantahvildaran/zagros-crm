export interface JournalLineItem {
  id: number;
  account: string;
  description: string;
  debit: string;
  credit: string;
}

// Drawn from the same chart-of-accounts entries used elsewhere in this module.
export const JOURNAL_ACCOUNT_OPTIONS: string[] = [
  "4010 · Sales Revenue",
  "1010 · Operating Cash",
  "6210 · Cloud Infrastructure",
  "2010 · Accounts Payable",
];

export const INITIAL_JOURNAL_LINES: JournalLineItem[] = [
  { id: 1, account: "4010 · Sales Revenue", description: "", debit: "", credit: "48,200.00" },
  { id: 2, account: "1010 · Operating Cash", description: "", debit: "48,200.00", credit: "" },
];

export const parseAmount = (value: string) => Number(value.replace(/,/g, "")) || 0;

export const formatAmount = (value: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
