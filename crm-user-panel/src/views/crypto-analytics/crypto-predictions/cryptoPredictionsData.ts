export interface ForecastCard {
  id: string;
  asset: string;
  signalText: string;
  signalBadgeClass: string;
  range: string;
  barClass: string;
  confidenceLabel: string;
  narrative: string;
}

export const FORECAST_CARDS: ForecastCard[] = [
  {
    id: "btc",
    asset: "Bitcoin (BTC)",
    signalText: "Bullish",
    signalBadgeClass: "badge-soft badge-success",
    range: "$63,200 – $71,400",
    barClass: "h-full rounded-full u-width-78_background-color-success-500",
    confidenceLabel: "78% confidence · 7-day horizon",
    narrative:
      "Accumulation on-chain, funding rates neutral, low exchange reserves support upside continuation.",
  },
  {
    id: "eth",
    asset: "Ethereum (ETH)",
    signalText: "Bullish",
    signalBadgeClass: "badge-soft badge-success",
    range: "$3,180 – $3,640",
    barClass: "h-full rounded-full w-[84%] bg-[var(--color-success-500)]",
    confidenceLabel: "84% confidence · 7-day horizon",
    narrative:
      "Staking inflows rising and L2 activity at all-time highs point to steady demand growth.",
  },
  {
    id: "sol",
    asset: "Solana (SOL)",
    signalText: "Neutral",
    signalBadgeClass: "badge-soft badge-warning",
    range: "$128 – $158",
    barClass: "h-full rounded-full u-width-52_background-color-warning-500",
    confidenceLabel: "52% confidence · 7-day horizon",
    narrative:
      "Mixed derivatives positioning and elevated volatility keep the near-term range wide.",
  },
];

export interface TrackedAsset {
  id: string;
  asset: string;
  signalText: string;
  signalBadgeClass: string;
  range: string;
  confidence: string;
}

export const TRACKED_ASSETS: TrackedAsset[] = [
  {
    id: "link",
    asset: "Chainlink (LINK)",
    signalText: "Bullish",
    signalBadgeClass: "badge-soft badge-success",
    range: "$13.10 – $16.40",
    confidence: "88%",
  },
  {
    id: "arb",
    asset: "Arbitrum (ARB)",
    signalText: "Bullish",
    signalBadgeClass: "badge-soft badge-success",
    range: "$0.82 – $1.05",
    confidence: "75%",
  },
  {
    id: "ada",
    asset: "Cardano (ADA)",
    signalText: "Bullish",
    signalBadgeClass: "badge-soft badge-success",
    range: "$0.38 – $0.46",
    confidence: "64%",
  },
  {
    id: "xrp",
    asset: "XRP",
    signalText: "Neutral",
    signalBadgeClass: "badge-soft badge-warning",
    range: "$0.52 – $0.61",
    confidence: "49%",
  },
  {
    id: "doge",
    asset: "Dogecoin (DOGE)",
    signalText: "Bearish",
    signalBadgeClass: "badge-soft badge-danger",
    range: "$0.11 – $0.14",
    confidence: "61%",
  },
];
