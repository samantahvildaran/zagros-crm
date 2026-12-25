export interface DirectoryAccount {
  id: string;
  name: string;
  bank: string;
  numberLabel: string;
  balanceDisplay: string;
  // Extra classes appended to the base card class ("surface-card p-4" for the modal grid,
  // "surface-card p-5 block hover:shadow-md transition-shadow" for the directory page grid).
  cardAccentClassName: string;
  nameClassName: string;
  descriptionClassName: string;
  frozen?: boolean;
}

// Shared by accountDirectory.tsx (standalone page) and the AllAccountsModal in
// bankWorkspaceModal.tsx (both render the same 6-account list).
export const DIRECTORY_ACCOUNTS: DirectoryAccount[] = [
  {
    id: "operating",
    name: "Operating Account",
    bank: "Chase",
    numberLabel: "···· 4821",
    balanceDisplay: "$842,600.00",
    cardAccentClassName: "u-background-linear-gradient-135deg-color-primary-600-color-pr",
    nameClassName: "text-[11px] opacity-80",
    descriptionClassName: "text-[12px] opacity-90 mt-0.5",
  },
  {
    id: "payroll",
    name: "Payroll Account",
    bank: "Chase",
    numberLabel: "···· 7710",
    balanceDisplay: "$186,200.00",
    cardAccentClassName: "",
    nameClassName: "text-[11px] text-tertiary",
    descriptionClassName: "text-[12px] mt-0.5 text-tertiary",
  },
  {
    id: "tax-reserve",
    name: "Tax Reserve",
    bank: "Silicon Valley Bank",
    numberLabel: "···· 2290",
    balanceDisplay: "$94,180.00",
    cardAccentClassName: "",
    nameClassName: "text-[11px] text-tertiary",
    descriptionClassName: "text-[12px] mt-0.5 text-tertiary",
  },
  {
    id: "uk-entity",
    name: "UK Entity Account",
    bank: "HSBC",
    numberLabel: "···· 8842",
    balanceDisplay: "£28,400.00",
    cardAccentClassName: "u-opacity-0-7",
    nameClassName: "text-[11px] text-tertiary",
    descriptionClassName: "text-[12px] mt-0.5 text-tertiary",
    frozen: true,
  },
  {
    id: "savings-reserve",
    name: "Savings Reserve",
    bank: "Chase",
    numberLabel: "···· 5510",
    balanceDisplay: "$420,000.00",
    cardAccentClassName: "",
    nameClassName: "text-[11px] text-tertiary",
    descriptionClassName: "text-[12px] mt-0.5 text-tertiary",
  },
  {
    id: "india-entity",
    name: "India Entity Account",
    bank: "HDFC Bank",
    numberLabel: "···· 3361",
    balanceDisplay: "₹18,42,600.00",
    cardAccentClassName: "",
    nameClassName: "text-[11px] text-tertiary",
    descriptionClassName: "text-[12px] mt-0.5 text-tertiary",
  },
];
