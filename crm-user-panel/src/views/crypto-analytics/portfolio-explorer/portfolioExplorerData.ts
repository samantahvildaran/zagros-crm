export interface Holding {
  id: string;
  name: string;
  ticker: string;
  iconChipClass: string;
  iconClass: string;
  holdingsDisplay: string;
  priceDisplay: string;
  valueDisplay: string;
  changeDisplay: string;
  changeColorClass: string;
  allocationPercentDisplay: string;
  barFillClassName: string;
}

export const HOLDINGS: Holding[] = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    ticker: "BTC",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-warning-100_color-color-warning-700",
    iconClass: "icon-bitcoin text-[13px]",
    holdingsDisplay: "2.4820 BTC",
    priceDisplay: "$65,450.00",
    valueDisplay: "$162,400.00",
    changeDisplay: "+6.2%",
    changeColorClass: "u-color-color-success-600",
    allocationPercentDisplay: "57%",
    barFillClassName: "h-full rounded-full w-[57%] bg-[var(--color-warning-500)]",
  },
  {
    id: "ethereum",
    name: "Ethereum",
    ticker: "ETH",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-info-100_color-color-info-700",
    iconClass: "icon-coins text-[13px]",
    holdingsDisplay: "28.40 ETH",
    priceDisplay: "$2,964.79",
    valueDisplay: "$84,200.00",
    changeDisplay: "+11.8%",
    changeColorClass: "u-color-color-success-600",
    allocationPercentDisplay: "30%",
    barFillClassName: "h-full rounded-full u-width-30_background-color-info-500",
  },
  {
    id: "solana",
    name: "Solana",
    ticker: "SOL",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-primary-100_color-color-primary-700",
    iconClass: "icon-coins text-[13px]",
    holdingsDisplay: "1,240 SOL",
    priceDisplay: "$30.66",
    valueDisplay: "$38,020.40",
    changeDisplay: "-3.1%",
    changeColorClass: "u-color-color-danger-600",
    allocationPercentDisplay: "13%",
    barFillClassName: "h-full rounded-full w-[13%] bg-[var(--color-primary-500)]",
  },
  {
    id: "chainlink",
    name: "Chainlink",
    ticker: "LINK",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-accent-100_color-color-accent-700",
    iconClass: "icon-coins text-[13px]",
    holdingsDisplay: "1,850 LINK",
    priceDisplay: "$14.82",
    valueDisplay: "$27,417.00",
    changeDisplay: "+4.6%",
    changeColorClass: "u-color-color-success-600",
    allocationPercentDisplay: "10%",
    barFillClassName: "h-full rounded-full u-width-10_background-color-accent-500",
  },
  {
    id: "polygon",
    name: "Polygon",
    ticker: "MATIC",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-success-100_color-color-success-700",
    iconClass: "icon-coins text-[13px]",
    holdingsDisplay: "42,000 MATIC",
    priceDisplay: "$0.42",
    valueDisplay: "$17,640.00",
    changeDisplay: "-1.4%",
    changeColorClass: "u-color-color-danger-600",
    allocationPercentDisplay: "6%",
    barFillClassName: "h-full rounded-full w-[6%] bg-[var(--color-success-500)]",
  },
  {
    id: "avalanche",
    name: "Avalanche",
    ticker: "AVAX",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-danger-100_color-color-danger-700",
    iconClass: "icon-coins text-[13px]",
    holdingsDisplay: "410 AVAX",
    priceDisplay: "$34.10",
    valueDisplay: "$13,981.00",
    changeDisplay: "+2.9%",
    changeColorClass: "u-color-color-success-600",
    allocationPercentDisplay: "5%",
    barFillClassName: "h-full rounded-full w-[5%] bg-[var(--color-danger-500)]",
  },
  {
    id: "cardano",
    name: "Cardano",
    ticker: "ADA",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 bg-[var(--color-neutral-200)] text-[var(--color-neutral-700)]",
    iconClass: "icon-coins text-[13px]",
    holdingsDisplay: "18,400 ADA",
    priceDisplay: "$0.58",
    valueDisplay: "$10,672.00",
    changeDisplay: "+1.2%",
    changeColorClass: "u-color-color-success-600",
    allocationPercentDisplay: "4%",
    barFillClassName: "h-full rounded-full w-[4%] bg-[var(--color-neutral-500)]",
  },
  {
    id: "polkadot",
    name: "Polkadot",
    ticker: "DOT",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-info-100_color-color-info-700",
    iconClass: "icon-coins text-[13px]",
    holdingsDisplay: "1,120 DOT",
    priceDisplay: "$5.60",
    valueDisplay: "$6,272.00",
    changeDisplay: "-0.8%",
    changeColorClass: "u-color-color-danger-600",
    allocationPercentDisplay: "2%",
    barFillClassName: "h-full rounded-full u-width-2_background-color-info-500",
  },
];

export interface RecentTransaction {
  id: string;
  iconChipClass: string;
  iconClass: string;
  label: string;
  meta: string;
  amountDisplay: string;
  amountColorClass?: string;
}

export const RECENT_TRANSACTIONS: RecentTransaction[] = [
  {
    id: "buy-btc",
    iconChipClass: "grid place-items-center size-8 rounded-full shrink-0 u-background-color-success-100_color-color-success-700",
    iconClass: "icon-arrow-down-right text-[13px]",
    label: "Bought 0.42 BTC",
    meta: "Coinbase · Today, 9:12 AM",
    amountDisplay: "+$27,489.00",
  },
  {
    id: "sell-sol",
    iconChipClass: "grid place-items-center size-8 rounded-full shrink-0 u-background-color-danger-100_color-color-danger-700",
    iconClass: "icon-arrow-up-right text-[13px]",
    label: "Sold 120 SOL",
    meta: "Kraken · Yesterday, 4:20 PM",
    amountDisplay: "-$3,679.20",
    amountColorClass: "u-color-color-danger-600",
  },
  {
    id: "stake-eth",
    iconChipClass: "grid place-items-center size-8 rounded-full shrink-0 u-background-color-primary-100_color-color-primary-700",
    iconClass: "icon-layers text-[13px]",
    label: "Staking reward · ETH",
    meta: "Lido · Yesterday, 12:00 AM",
    amountDisplay: "+$84.20",
    amountColorClass: "u-color-color-success-600",
  },
  {
    id: "buy-link",
    iconChipClass: "grid place-items-center size-8 rounded-full shrink-0 u-background-color-success-100_color-color-success-700",
    iconClass: "icon-arrow-down-right text-[13px]",
    label: "Bought 500 LINK",
    meta: "Coinbase · Jul 20, 2026",
    amountDisplay: "+$7,410.00",
  },
  {
    id: "swap-matic",
    iconChipClass: "grid place-items-center size-8 rounded-full shrink-0 u-background-surface-sunken_color-text-tertiary",
    iconClass: "icon-arrow-left-right text-[13px]",
    label: "Swapped 2,000 MATIC → USDC",
    meta: "Uniswap · Jul 18, 2026",
    amountDisplay: "$840.00",
  },
  {
    id: "sell-avax",
    iconChipClass: "grid place-items-center size-8 rounded-full shrink-0 u-background-color-danger-100_color-color-danger-700",
    iconClass: "icon-arrow-up-right text-[13px]",
    label: "Sold 200 AVAX",
    meta: "Kraken · Jul 15, 2026",
    amountDisplay: "-$6,820.00",
    amountColorClass: "u-color-color-danger-600",
  },
];

export interface AllocationSlice {
  label: string;
  percentDisplay: string;
  dotClass: string;
}

export const ALLOCATION_BREAKDOWN: AllocationSlice[] = [
  { label: "Bitcoin", percentDisplay: "57%", dotClass: "size-2 rounded-full u-background-color-warning-500" },
  { label: "Ethereum", percentDisplay: "30%", dotClass: "size-2 rounded-full u-background-color-info-500" },
  { label: "Others", percentDisplay: "13%", dotClass: "size-2 rounded-full u-background-color-primary-500" },
];

export interface WatchlistPreviewItem {
  id: string;
  name: string;
  ticker: string;
  changeDisplay: string;
  changeColorClass: string;
  iconChipClass: string;
}

export const WATCHLIST_PREVIEW: WatchlistPreviewItem[] = [
  {
    id: "arbitrum",
    name: "Arbitrum",
    ticker: "ARB",
    changeDisplay: "+5.4%",
    changeColorClass: "u-color-color-success-600",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-success-100_color-color-success-700",
  },
  {
    id: "optimism",
    name: "Optimism",
    ticker: "OP",
    changeDisplay: "-2.1%",
    changeColorClass: "u-color-color-danger-600",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-danger-100_color-color-danger-700",
  },
  {
    id: "injective",
    name: "Injective",
    ticker: "INJ",
    changeDisplay: "+9.7%",
    changeColorClass: "u-color-color-success-600",
    iconChipClass: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-primary-100_color-color-primary-700",
  },
];

export interface MarketMoverItem {
  label: string;
  changeDisplay: string;
}

export const TOP_GAINERS: MarketMoverItem[] = [
  { label: "Injective (INJ)", changeDisplay: "+9.7%" },
  { label: "Ethereum (ETH)", changeDisplay: "+11.8%" },
];

export const TOP_LOSERS: MarketMoverItem[] = [
  { label: "Solana (SOL)", changeDisplay: "-3.1%" },
  { label: "Optimism (OP)", changeDisplay: "-2.1%" },
];
