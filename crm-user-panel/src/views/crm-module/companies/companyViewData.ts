export const COMPANY = {
  name: "Northwind Corp",
  shareLink: "https://app.meridian.io/companies/northwind-corp",
};

export const CONTACTS = [
  {
    name: "Lena Ortiz",
    title: "VP of Operations",
    email: "lena.ortiz@northwindcorp.com",
    phone: "+1 12445-47881",
    primary: true,
  },
  {
    name: "Ryan Cole",
    title: "Procurement Manager",
    email: "ryan.cole@northwindcorp.com",
    phone: "+1 12445-47882",
    primary: false,
  },
  {
    name: "Priya Nair",
    title: "Finance Lead",
    email: "priya.nair@northwindcorp.com",
    phone: "+1 12445-47883",
    primary: false,
  },
];

export const DEALS = [
  { name: "Q3 Fleet Contract Renewal", stage: "Negotiation", badge: "badge-info", value: "$62,000", close: "Aug 22, 2026" },
  {
    name: "Warehouse Automation Upsell",
    stage: "Proposal Sent",
    badge: "badge-warning",
    value: "$41,500",
    close: "Sep 05, 2026",
  },
  {
    name: "Regional Expansion Package",
    stage: "Qualification",
    badge: "badge-neutral",
    value: "$28,000",
    close: "Sep 30, 2026",
  },
];

export const INVOICES = [
  { number: "INV-10432", detail: "Due Aug 12, 2026 · $15,400", status: "Due", badge: "badge-warning" },
  { number: "INV-10388", detail: "Due Jul 29, 2026 · $9,200", status: "Overdue", badge: "badge-danger" },
];

export const DOCUMENTS = [
  { name: "Master Service Agreement.pdf", uploaded: "Uploaded Mar 15, 2026" },
  { name: "Q2 Compliance Certificate.pdf", uploaded: "Uploaded Jun 02, 2026" },
];

export type CompanyNote = { id: number; author: string; initials: string; date: string; text: string };

export const NOTES: CompanyNote[] = [
  {
    id: 1,
    author: "Marco Diaz",
    initials: "MD",
    date: "Jun 28, 2026",
    text: "Key decision maker is Lena Ortiz. Prefers quarterly business reviews over ad-hoc calls.",
  },
  {
    id: 2,
    author: "Sofia Reyes",
    initials: "SR",
    date: "May 12, 2026",
    text: "Flagged for expansion — strong candidate for warehouse automation upsell next quarter.",
  },
];

// Notes written here are signed by the signed-in user.
export const newNote = (id: number, text: string): CompanyNote => ({
  id,
  author: "Amelia Hart",
  initials: "AH",
  date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
  text,
});
