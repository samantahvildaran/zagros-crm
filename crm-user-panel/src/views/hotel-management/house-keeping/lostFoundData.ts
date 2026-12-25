export type LostFoundStatus = "Unclaimed" | "Returned to Guest";

export type LostFoundItem = {
  id: string;
  name: string;
  found: string;
  status: LostFoundStatus;
  chip: string;
};

export const LOST_FOUND_ITEMS: LostFoundItem[] = [
  {
    id: "LF-1",
    name: "Silver bracelet",
    found: "Found in Room 204 · Jul 20, 2026",
    status: "Unclaimed",
    chip: "is-info",
  },
  {
    id: "LF-2",
    name: "Phone charger",
    found: "Found in Room 118 · Jul 18, 2026",
    status: "Returned to Guest",
    chip: "is-success",
  },
];

export const LOST_FOUND_STATUS_BADGE: Record<LostFoundStatus, string> = {
  Unclaimed: "badge-warning",
  "Returned to Guest": "badge-success",
};
