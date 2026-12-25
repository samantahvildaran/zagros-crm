export interface AmortizationYear {
  id: string;
  year: string;
  totalPayment: string;
  principal: string;
  interest: string;
  balanceRemaining: string;
}

export const AMORTIZATION_SCHEDULE: AmortizationYear[] = [
  {
    id: "year-1",
    year: "Year 1",
    totalPayment: "$69,800",
    principal: "$46,200",
    interest: "$23,600",
    balanceRemaining: "$453,800",
  },
  {
    id: "year-2",
    year: "Year 2",
    totalPayment: "$69,800",
    principal: "$48,100",
    interest: "$21,700",
    balanceRemaining: "$405,700",
  },
  {
    id: "year-3",
    year: "Year 3",
    totalPayment: "$69,800",
    principal: "$50,300",
    interest: "$19,500",
    balanceRemaining: "$355,400",
  },
  {
    id: "year-4",
    year: "Year 4",
    totalPayment: "$69,800",
    principal: "$52,700",
    interest: "$17,100",
    balanceRemaining: "$302,700",
  },
  {
    id: "year-5",
    year: "Year 5",
    totalPayment: "$69,800",
    principal: "$55,400",
    interest: "$14,400",
    balanceRemaining: "$247,300",
  },
  {
    id: "year-6",
    year: "Year 6",
    totalPayment: "$69,800",
    principal: "$58,200",
    interest: "$11,600",
    balanceRemaining: "$189,100",
  },
];

export interface LoanPaymentHistoryRow {
  id: string;
  paymentNumber: string;
  date: string;
  principal: string;
  interest: string;
  total: string;
  statusLabel: "Paid" | "Upcoming";
  badgeClass: string;
}

export const PAYMENT_HISTORY: LoanPaymentHistoryRow[] = [
  {
    id: "payment-42",
    paymentNumber: "#42",
    date: "Jul 1, 2026",
    principal: "$4,120.00",
    interest: "$1,698.00",
    total: "$5,818.00",
    statusLabel: "Paid",
    badgeClass: "badge-soft badge-success",
  },
  {
    id: "payment-41",
    paymentNumber: "#41",
    date: "Jun 1, 2026",
    principal: "$4,098.00",
    interest: "$1,720.00",
    total: "$5,818.00",
    statusLabel: "Paid",
    badgeClass: "badge-soft badge-success",
  },
  {
    id: "payment-40",
    paymentNumber: "#40",
    date: "May 1, 2026",
    principal: "$4,076.00",
    interest: "$1,742.00",
    total: "$5,818.00",
    statusLabel: "Paid",
    badgeClass: "badge-soft badge-success",
  },
  {
    id: "payment-39",
    paymentNumber: "#39",
    date: "Apr 1, 2026",
    principal: "$4,054.00",
    interest: "$1,764.00",
    total: "$5,818.00",
    statusLabel: "Paid",
    badgeClass: "badge-soft badge-success",
  },
  {
    id: "payment-43",
    paymentNumber: "#43",
    date: "Aug 1, 2026",
    principal: "$4,142.00",
    interest: "$1,676.00",
    total: "$5,818.00",
    statusLabel: "Upcoming",
    badgeClass: "badge-soft badge-warning",
  },
];

export interface EmiUpcomingPayment {
  id: string;
  date: string;
  paymentNumber: string;
  amount: string;
}

export const EMI_UPCOMING_PAYMENTS: EmiUpcomingPayment[] = [
  { id: "emi-43", date: "Aug 1, 2026", paymentNumber: "Payment #43", amount: "$5,818.00" },
  { id: "emi-44", date: "Sep 1, 2026", paymentNumber: "Payment #44", amount: "$5,818.00" },
  { id: "emi-45", date: "Oct 1, 2026", paymentNumber: "Payment #45", amount: "$5,818.00" },
];
