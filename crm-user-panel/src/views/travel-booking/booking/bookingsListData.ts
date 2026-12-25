export type BookingMeta = { icon: string; text: string };

export type Booking = {
  no: string;
  guest: string;
  avatar: string;
  service: string;
  amount: string;
  payment: string;
  paymentBadge: string;
  date: string;
  status: string;
  badge: string;
  icon: string;
  // Grid-card fields.
  chip: string;
  serviceIcon: string;
  ref: string;
  metas: BookingMeta[];
};

export const BOOKINGS: Booking[] = [
  {
    no: "BK-7712",
    guest: "Renee Foster",
    avatar: "",
    service: "DL 1842 · Business",
    amount: "$2,840",
    payment: "Paid",
    paymentBadge: "badge-success",
    date: "Jul 15, 2026",
    status: "Confirmed",
    badge: "badge-success",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-plane",
    ref: "Booked via website · Ref #DL18429",
    metas: [
      { icon: "icon-user", text: "1 passenger" },
      { icon: "icon-armchair", text: "Window seat" },
    ],
  },
  {
    no: "BK-7710",
    guest: "Tom Baxter",
    avatar: "",
    service: "DL 1842 · Economy",
    amount: "$482",
    payment: "Pending",
    paymentBadge: "badge-warning",
    date: "Jul 15, 2026",
    status: "Confirmed",
    badge: "badge-success",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-plane",
    ref: "Booked via app · Ref #DL18430",
    metas: [
      { icon: "icon-user", text: "1 passenger" },
      { icon: "icon-armchair", text: "Aisle seat" },
    ],
  },
  {
    no: "BK-7690",
    guest: "Nora Whitfield",
    avatar: "",
    service: "Grand Hyatt Tokyo",
    amount: "$1,240",
    payment: "Refunded",
    paymentBadge: "badge-danger",
    date: "Jun 8, 2026",
    status: "Cancelled",
    badge: "badge-danger",
    icon: "",
    chip: "is-danger",
    serviceIcon: "icon-hotel",
    ref: "Booked via website · Ref #HTL-8821",
    metas: [
      { icon: "icon-moon", text: "3 nights" },
      { icon: "icon-users", text: "2 guests" },
    ],
  },
  {
    no: "BK-7688",
    guest: "Marcus Webb",
    avatar: "",
    service: "The Ritz-Carlton Bali",
    amount: "$3,120",
    payment: "Paid",
    paymentBadge: "badge-success",
    date: "Jun 2, 2026",
    status: "Confirmed",
    badge: "badge-success",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-hotel",
    ref: "Booked via agent · Ref #HTL-7743",
    metas: [
      { icon: "icon-moon", text: "5 nights" },
      { icon: "icon-users", text: "2 guests" },
    ],
  },
  {
    no: "BK-7671",
    guest: "Ava Thornton",
    avatar: "",
    service: "DL 2201 · Business",
    amount: "$1,960",
    payment: "Pending",
    paymentBadge: "badge-warning",
    date: "May 27, 2026",
    status: "Pending",
    badge: "badge-warning",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-plane",
    ref: "Booked via agent · Ref #DL22014",
    metas: [
      { icon: "icon-user", text: "2 passengers" },
      { icon: "icon-armchair", text: "Window seat" },
    ],
  },
  {
    no: "BK-7658",
    guest: "Derek Simmons",
    avatar: "",
    service: "Hilton Garden Inn NYC",
    amount: "$684",
    payment: "Paid",
    paymentBadge: "badge-success",
    date: "May 19, 2026",
    status: "Confirmed",
    badge: "badge-success",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-hotel",
    ref: "Booked via app · Ref #HTL-6650",
    metas: [
      { icon: "icon-moon", text: "2 nights" },
      { icon: "icon-users", text: "1 guest" },
    ],
  },
  {
    no: "BK-7642",
    guest: "Priya Anand",
    avatar: "",
    service: "DL 0932 · Economy",
    amount: "$356",
    payment: "Refunded",
    paymentBadge: "badge-danger",
    date: "May 11, 2026",
    status: "Cancelled",
    badge: "badge-danger",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-plane",
    ref: "Booked via app · Ref #DL09321",
    metas: [
      { icon: "icon-user", text: "1 passenger" },
      { icon: "icon-armchair", text: "Middle seat" },
    ],
  },
  {
    no: "BK-7625",
    guest: "Julian Cross",
    avatar: "",
    service: "Marina Bay Sands",
    amount: "$2,410",
    payment: "Paid",
    paymentBadge: "badge-success",
    date: "Apr 30, 2026",
    status: "Confirmed",
    badge: "badge-success",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-hotel",
    ref: "Booked via app · Ref #HTL-9012",
    metas: [
      { icon: "icon-moon", text: "4 nights" },
      { icon: "icon-users", text: "2 guests" },
    ],
  },
  {
    no: "BK-7601",
    guest: "Lena Brooks",
    avatar: "",
    service: "DL 4410 · Business",
    amount: "$2,180",
    payment: "Pending",
    paymentBadge: "badge-warning",
    date: "Apr 22, 2026",
    status: "Pending",
    badge: "badge-warning",
    icon: "",
    chip: "is-primary",
    serviceIcon: "icon-plane",
    ref: "Booked via website · Ref #DL44105",
    metas: [
      { icon: "icon-user", text: "1 passenger" },
      { icon: "icon-armchair", text: "Aisle seat" },
    ],
  },
];

export const BOOKING_STATUSES = ["Confirmed", "Pending", "Cancelled"];
export const PAYMENT_STATUSES = ["Paid", "Pending", "Refunded"];
export const SERVICE_TYPES = ["All Services", "Flights", "Hotels", "Packages"];

export const amountOf = (booking: Booking) =>
  Number(booking.amount.replace(/[^0-9.]/g, "")) || 0;
// The card's chip icon tells a flight booking from a hotel one.
export const serviceTypeOf = (booking: Booking) =>
  booking.serviceIcon === "icon-plane" ? "Flights" : "Hotels";

export const BOOKING_FILTERS = {
  checks: {
    Status: { options: BOOKING_STATUSES, initial: ["Confirmed", "Pending"] },
    Payment: { options: PAYMENT_STATUSES, initial: ["Paid"] },
  },
  selects: { service: { options: SERVICE_TYPES } },
  ranges: { amount: { min: 0, max: 3200, prefix: "$" } },
  tags: { options: [], initial: [] },
};
