import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const cryptoAnalyticsRoutes: RouteItem[] = [
  {
    id: "179",
    path: route.portfolioExplorer,
    name: "PortfolioExplorer",
    element: lazyRoute(
      () =>
        import("../../views/crypto-analytics/portfolio-explorer/portfolioExplorer"),
      "blank",
    ),
    meta_title: "Portfolio Explorer",
  },
  {
    id: "180",
    path: route.portfolioAssetAdd,
    name: "PortfolioAssetAdd",
    element: lazyRoute(
      () =>
        import("../../views/crypto-analytics/portfolio-explorer/portfolioAssetAdd"),
      "blank",
    ),
    meta_title: "Add Asset",
  },
  {
    id: "181",
    path: route.rebalancing,
    name: "Rebalancing",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/portfolio-explorer/rebalancing"),
      "blank",
    ),
    meta_title: "Rebalancing",
  },
  {
    id: "182",
    path: route.assetAllocation,
    name: "AssetAllocation",
    element: lazyRoute(
      () =>
        import("../../views/crypto-analytics/portfolio-explorer/assetAllocation"),
      "blank",
    ),
    meta_title: "Asset Allocation",
  },
  {
    id: "183",
    path: route.watchlist,
    name: "Watchlist",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/watchlist/watchlist"),
      "blank",
    ),
    meta_title: "Watchlist",
  },
  {
    id: "184",
    path: route.watchlistAdd,
    name: "WatchlistAdd",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/watchlist/watchlistAdd"),
      "blank",
    ),
    meta_title: "Add to Watchlist",
  },
  {
    id: "185",
    path: route.secureWallet,
    name: "SecureWallet",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/secure-wallet/secureWallet"),
      "blank",
    ),
    meta_title: "Secure Wallet",
  },
  {
    id: "186",
    path: route.walletRecovery,
    name: "WalletRecovery",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/secure-wallet/walletRecovery"),
      "blank",
    ),
    meta_title: "Wallet Recovery",
  },
  {
    id: "187",
    path: route.userSecurity,
    name: "UserSecurity",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/secure-wallet/userSecurity"),
      "blank",
    ),
    meta_title: "Security",
  },
  {
    id: "188",
    path: route.cryptoPredictions,
    name: "CryptoPredictions",
    element: lazyRoute(
      () =>
        import("../../views/crypto-analytics/crypto-predictions/cryptoPredictions"),
      "blank",
    ),
    meta_title: "Trends",
  },
  {
    id: "467",
    path: route.marketAlerts,
    name: "MarketAlerts",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/watchlist/marketAlerts"),
      "blank",
    ),
    meta_title: "Alerts",
  },
  {
    id: "468",
    path: route.marketAlertAdd,
    name: "MarketAlertAdd",
    element: lazyRoute(
      () => import("../../views/crypto-analytics/watchlist/marketAlertAdd"),
      "blank",
    ),
    meta_title: "New Price Alert",
  },
];
