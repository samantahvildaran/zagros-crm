export interface AllocationRow {
  label: string;
  percentDisplay: string;
  dotClass: string;
}

export const ASSET_ALLOCATION_ROWS: AllocationRow[] = [
  { label: "Bitcoin", percentDisplay: "57%", dotClass: "size-2.5 rounded-full bg-warning-500" },
  { label: "Ethereum", percentDisplay: "30%", dotClass: "size-2.5 rounded-full bg-info-500" },
  { label: "Solana", percentDisplay: "13%", dotClass: "size-2.5 rounded-full bg-primary-500" },
];
