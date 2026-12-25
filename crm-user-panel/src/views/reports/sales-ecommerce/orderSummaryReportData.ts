export interface OrderRow {
  id: string;
  customer: string;
  channel: string;
  items: number;
  amount: string;
  status: string;
  badge: string;
  date: string;
}

export const orderRows: OrderRow[] = [
  { id: "#ORD-48231", customer: "Priya Nair", channel: "Web", items: 3, amount: "$286.40", status: "Delivered", badge: "badge-success", date: "Jul 20, 2026" },
  { id: "#ORD-48230", customer: "Marcus Webb", channel: "Mobile", items: 1, amount: "$142.00", status: "Shipped", badge: "badge-info", date: "Jul 20, 2026" },
  { id: "#ORD-48229", customer: "Elena Cruz", channel: "Web", items: 5, amount: "$519.90", status: "Packed", badge: "badge-warning", date: "Jul 20, 2026" },
  { id: "#ORD-48228", customer: "Tobias Reinhardt", channel: "POS", items: 2, amount: "$78.20", status: "Processing", badge: "badge-primary", date: "Jul 20, 2026" },
  { id: "#ORD-48227", customer: "Sofia Almeida", channel: "Marketplace", items: 1, amount: "$63.00", status: "Cancelled", badge: "badge-danger", date: "Jul 20, 2026" },
  { id: "#ORD-48226", customer: "Aiko Tanaka", channel: "Web", items: 4, amount: "$210.75", status: "Placed", badge: "badge-neutral", date: "Jul 20, 2026" },
  { id: "#ORD-48225", customer: "Jonas Weber", channel: "Mobile", items: 2, amount: "$132.80", status: "Delivered", badge: "badge-success", date: "Jul 19, 2026" },
  { id: "#ORD-48222", customer: "Hana Suzuki", channel: "Web", items: 3, amount: "$276.30", status: "Shipped", badge: "badge-info", date: "Jul 19, 2026" },
  { id: "#ORD-48219", customer: "Liam Foster", channel: "Marketplace", items: 1, amount: "$95.10", status: "Placed", badge: "badge-neutral", date: "Jul 19, 2026" },
  { id: "#ORD-48216", customer: "Diego Fernandez", channel: "Web", items: 1, amount: "$49.90", status: "Shipped", badge: "badge-info", date: "Jul 18, 2026" },
  { id: "#ORD-48214", customer: "Grace Kim", channel: "POS", items: 6, amount: "$154.60", status: "Processing", badge: "badge-primary", date: "Jul 18, 2026" },
  { id: "#ORD-48211", customer: "Nadia Petrov", channel: "Web", items: 2, amount: "$340.00", status: "Placed", badge: "badge-neutral", date: "Jul 17, 2026" },
  { id: "#ORD-48208", customer: "Owen Baptiste", channel: "Mobile", items: 1, amount: "$62.40", status: "Processing", badge: "badge-primary", date: "Jul 17, 2026" },
];
