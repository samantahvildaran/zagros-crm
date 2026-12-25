export interface CardTransaction {
  merchant: string;
  category: string;
  date: string;
  amount: string;
}

export const CARD_TRANSACTIONS: CardTransaction[] = [
  { merchant: "Delta Airlines", category: "Travel", date: "Jul 19, 2026", amount: "$842.00" },
  { merchant: "Notion Labs", category: "Software", date: "Jul 15, 2026", amount: "$96.00" },
  { merchant: "The Wolseley", category: "Meals", date: "Jul 12, 2026", amount: "$184.00" },
];

export const CARD_USAGE_STATS = {
  thisMonth: "$4,280",
  monthlyLimit: "$6,000",
  transactions: 42,
  status: "Active",
};
