import type { FilterDrawerConfig, RangeValue } from "../../../components/filter-drawer/useFilterDrawer";

export interface WatchlistCoin {
  id: string;
  name: string;
  ticker: string;
  rank: number;
  type: string;
  price: string;
  change24hDisplay: string;
  change24hColorClass: string;
  // Numeric form of change24hDisplay, for the filter drawer's 24h Change range.
  change24h: number;
  change7dDisplay: string;
  change7dColorClass: string;
  marketCap: string;
  iconClass: string;
  iconColorClassTable: string;
  iconColorClassGrid: string;
  tileAccentClass: string;
  sparklinePoints: string;
  sparklineColor: string;
  // Two of the 12 tracked coins (Polygon, Litecoin) only appear in the grid view in the template —
  // the table body doesn't include a row for them.
  inTable: boolean;
  // Primary listing exchange, for the filter drawer's Exchange select.
  exchange: string;
  // Values from the filter drawer's Highlights tag group this coin qualifies for.
  highlightTags: string[];
}

export const COINS: WatchlistCoin[] = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    ticker: "BTC",
    rank: 1,
    type: "Crypto",
    price: "$65,480.00",
    change24hDisplay: "+2.4%",
    change24hColorClass: "u-color-color-success-600",
    change24h: 2.4,
    change7dDisplay: "+8.1%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$1.28T",
    iconClass: "icon-bitcoin",
    iconColorClassTable: "u-color-color-warning-500",
    iconColorClassGrid: "u-color-color-warning-500",
    tileAccentClass: "[--tile-accent:var(--color-warning-500)]",
    sparklinePoints: "0,22 14,20 28,16 42,18 56,10 70,12 84,6 100,2",
    sparklineColor: "var(--color-success-500)",
    inTable: true,
    exchange: "Binance",
    highlightTags: ["Top Gainers", "Alerts Set"],
  },
  {
    id: "ethereum",
    name: "Ethereum",
    ticker: "ETH",
    rank: 2,
    type: "Crypto",
    price: "$2,964.80",
    change24hDisplay: "+4.8%",
    change24hColorClass: "u-color-color-success-600",
    change24h: 4.8,
    change7dDisplay: "+11.2%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$356.4B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-info-500",
    iconColorClassGrid: "u-color-color-info-500",
    tileAccentClass: "[--tile-accent:var(--color-info-500)]",
    sparklinePoints: "0,24 14,19 28,20 42,14 56,15 70,8 84,9 100,2",
    sparklineColor: "var(--color-success-500)",
    inTable: true,
    exchange: "Coinbase",
    highlightTags: ["Top Gainers"],
  },
  {
    id: "solana",
    name: "Solana",
    ticker: "SOL",
    rank: 5,
    type: "Crypto",
    price: "$30.66",
    change24hDisplay: "-1.8%",
    change24hColorClass: "u-color-color-danger-600",
    change24h: -1.8,
    change7dDisplay: "-3.4%",
    change7dColorClass: "u-color-color-danger-600",
    marketCap: "$14.2B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-primary-500",
    iconColorClassGrid: "u-color-color-primary-500",
    tileAccentClass: "[--tile-accent:var(--color-primary-500)]",
    sparklinePoints: "0,6 14,9 28,8 42,14 56,13 70,19 84,18 100,24",
    sparklineColor: "var(--color-danger-500)",
    inTable: true,
    exchange: "Binance",
    highlightTags: ["Top Losers", "Alerts Set"],
  },
  {
    id: "cardano",
    name: "Cardano",
    ticker: "ADA",
    rank: 9,
    type: "Crypto",
    price: "$0.68",
    change24hDisplay: "+1.2%",
    change24hColorClass: "u-color-color-success-600",
    change24h: 1.2,
    change7dDisplay: "-2.6%",
    change7dColorClass: "u-color-color-danger-600",
    marketCap: "$24.1B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-accent-500",
    iconColorClassGrid: "u-color-color-accent-500",
    tileAccentClass: "[--tile-accent:var(--color-accent-500)]",
    sparklinePoints: "0,18 14,20 28,14 42,17 56,10 70,15 84,9 100,7",
    sparklineColor: "var(--color-success-500)",
    inTable: true,
    exchange: "Coinbase",
    highlightTags: ["Top Gainers"],
  },
  {
    id: "polkadot",
    name: "Polkadot",
    ticker: "DOT",
    rank: 14,
    type: "Crypto",
    price: "$5.60",
    change24hDisplay: "-0.9%",
    change24hColorClass: "u-color-color-danger-600",
    change24h: -0.9,
    change7dDisplay: "+3.7%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$8.0B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-info-500",
    iconColorClassGrid: "u-color-color-info-500",
    tileAccentClass: "[--tile-accent:var(--color-info-500)]",
    sparklinePoints: "0,10 14,13 28,11 42,16 56,14 70,18 84,15 100,20",
    sparklineColor: "var(--color-danger-500)",
    inTable: true,
    exchange: "Binance",
    highlightTags: ["Top Losers"],
  },
  {
    id: "arbitrum",
    name: "Arbitrum",
    ticker: "ARB",
    rank: 38,
    type: "Crypto",
    price: "$1.12",
    change24hDisplay: "+5.4%",
    change24hColorClass: "u-color-color-success-600",
    change24h: 5.4,
    change7dDisplay: "+9.8%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$4.5B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-success-500",
    iconColorClassGrid: "u-color-color-success-500",
    tileAccentClass: "[--tile-accent:var(--color-success-500)]",
    sparklinePoints: "0,23 14,19 28,20 42,13 56,15 70,8 84,10 100,3",
    sparklineColor: "var(--color-success-500)",
    inTable: true,
    exchange: "Coinbase",
    highlightTags: ["Top Gainers"],
  },
  {
    id: "optimism",
    name: "Optimism",
    ticker: "OP",
    rank: 42,
    type: "Crypto",
    price: "$1.84",
    change24hDisplay: "-2.1%",
    change24hColorClass: "u-color-color-danger-600",
    change24h: -2.1,
    change7dDisplay: "-4.3%",
    change7dColorClass: "u-color-color-danger-600",
    marketCap: "$3.2B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-danger-500",
    iconColorClassGrid: "u-color-color-danger-500",
    tileAccentClass: "[--tile-accent:var(--color-danger-500)]",
    sparklinePoints: "0,8 14,11 28,9 42,15 56,13 70,19 84,17 100,23",
    sparklineColor: "var(--color-danger-500)",
    inTable: true,
    exchange: "Binance",
    highlightTags: ["Top Losers"],
  },
  {
    id: "injective",
    name: "Injective",
    ticker: "INJ",
    rank: 61,
    type: "Crypto",
    price: "$22.40",
    change24hDisplay: "+9.7%",
    change24hColorClass: "u-color-color-success-600",
    change24h: 9.7,
    change7dDisplay: "+14.6%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$2.1B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-primary-500",
    iconColorClassGrid: "u-color-color-primary-500",
    tileAccentClass: "[--tile-accent:var(--color-primary-500)]",
    sparklinePoints: "0,24 14,20 28,21 42,14 56,12 70,7 84,5 100,1",
    sparklineColor: "var(--color-success-500)",
    inTable: true,
    exchange: "Coinbase",
    highlightTags: ["Top Gainers"],
  },
  {
    id: "chainlink",
    name: "Chainlink",
    ticker: "LINK",
    rank: 17,
    type: "Crypto",
    price: "$14.28",
    change24hDisplay: "+3.5%",
    change24hColorClass: "u-color-color-success-600",
    change24h: 3.5,
    change7dDisplay: "+6.9%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$8.9B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-neutral-400",
    iconColorClassGrid: "u-color-text-tertiary",
    tileAccentClass: "[--tile-accent:var(--color-neutral-400)]",
    sparklinePoints: "0,20 14,18 28,19 42,13 56,14 70,9 84,10 100,4",
    sparklineColor: "var(--color-success-500)",
    inTable: true,
    exchange: "Binance",
    highlightTags: ["Top Gainers"],
  },
  {
    id: "avalanche",
    name: "Avalanche",
    ticker: "AVAX",
    rank: 12,
    type: "Crypto",
    price: "$27.90",
    change24hDisplay: "-3.1%",
    change24hColorClass: "u-color-color-danger-600",
    change24h: -3.1,
    change7dDisplay: "-5.8%",
    change7dColorClass: "u-color-color-danger-600",
    marketCap: "$11.4B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-warning-500",
    iconColorClassGrid: "u-color-color-warning-500",
    tileAccentClass: "[--tile-accent:var(--color-warning-500)]",
    sparklinePoints: "0,6 14,9 28,7 42,13 56,12 70,17 84,16 100,23",
    sparklineColor: "var(--color-danger-500)",
    inTable: true,
    exchange: "Coinbase",
    highlightTags: ["Top Losers"],
  },
  {
    id: "polygon",
    name: "Polygon",
    ticker: "MATIC",
    rank: 22,
    type: "Crypto",
    price: "$0.94",
    change24hDisplay: "+2.9%",
    change24hColorClass: "u-color-color-success-600",
    change24h: 2.9,
    change7dDisplay: "+5.1%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$6.8B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-accent-500",
    iconColorClassGrid: "u-color-color-accent-500",
    tileAccentClass: "[--tile-accent:var(--color-accent-500)]",
    sparklinePoints: "0,19 14,17 28,18 42,12 56,13 70,8 84,9 100,5",
    sparklineColor: "var(--color-success-500)",
    inTable: false,
    exchange: "Binance",
    highlightTags: ["Top Gainers"],
  },
  {
    id: "litecoin",
    name: "Litecoin",
    ticker: "LTC",
    rank: 19,
    type: "Crypto",
    price: "$92.40",
    change24hDisplay: "-0.6%",
    change24hColorClass: "u-color-color-danger-600",
    change24h: -0.6,
    change7dDisplay: "+1.9%",
    change7dColorClass: "u-color-color-success-600",
    marketCap: "$7.0B",
    iconClass: "icon-coins",
    iconColorClassTable: "u-color-color-neutral-400",
    iconColorClassGrid: "u-color-text-tertiary",
    tileAccentClass: "[--tile-accent:var(--color-neutral-400)]",
    sparklinePoints: "0,14 14,15 28,13 42,17 56,15 70,11 84,13 100,9",
    sparklineColor: "var(--color-danger-500)",
    inTable: false,
    exchange: "Coinbase",
    highlightTags: ["Top Losers"],
  },
];

// The Advanced Filters drawer's field config. Note: no coin currently carries a "New Listing"
// highlight — that tag renders and toggles like the others but never matches a coin.
export const WATCHLIST_FILTERS = {
  checks: {
    Type: { options: ["Crypto", "Stock", "ETF", "Forex"], initial: ["Crypto"] },
  },
  selects: {
    exchange: { options: ["All Exchanges", "Binance", "Coinbase", "NASDAQ", "NYSE"] },
  },
  ranges: {
    change24h: { min: -20, max: 20, initial: [-10, 10] as RangeValue },
  },
  tags: {
    options: ["Top Gainers", "Top Losers", "Alerts Set", "New Listing"],
    initial: ["Top Gainers"],
  },
} satisfies FilterDrawerConfig;

export interface TrendingCoin {
  rank: number;
  name: string;
  ticker: string;
  changeDisplay: string;
}

export const TRENDING_COINS: TrendingCoin[] = [
  { rank: 1, name: "Injective", ticker: "INJ", changeDisplay: "+9.7%" },
  { rank: 2, name: "Ethereum", ticker: "ETH", changeDisplay: "+11.2%" },
  { rank: 3, name: "Bitcoin", ticker: "BTC", changeDisplay: "+8.1%" },
  { rank: 4, name: "Arbitrum", ticker: "ARB", changeDisplay: "+5.4%" },
];

export interface PriceAlertPreview {
  name: string;
  ticker: string;
  message: string;
}

export const PRICE_ALERTS: PriceAlertPreview[] = [
  { name: "Bitcoin", ticker: "BTC", message: "Notify when price rises above $70,000" },
  { name: "Solana", ticker: "SOL", message: "Notify when price drops below $28.00" },
];
