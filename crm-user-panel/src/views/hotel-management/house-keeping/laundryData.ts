export type LaundryStatus = "Washing" | "Ready for Delivery";

export type LaundryBatch = {
  code: string;
  type: string;
  items: string;
  status: LaundryStatus;
};

export const LAUNDRY_BATCHES: LaundryBatch[] = [
  { code: "LB-2841", type: "Bed Linens", items: "86 sets", status: "Washing" },
  {
    code: "LB-2838",
    type: "Guest Laundry",
    items: "12 items · Room 512",
    status: "Ready for Delivery",
  },
];

export const LAUNDRY_STATUS_BADGE: Record<LaundryStatus, string> = {
  Washing: "badge-warning",
  "Ready for Delivery": "badge-success",
};
