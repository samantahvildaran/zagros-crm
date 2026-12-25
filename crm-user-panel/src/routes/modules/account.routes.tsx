import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const accountRoutes: RouteItem[] = [
  { id: "account-wallet", path: route.myWallet, name: "MyWallet", element: lazyRoute(() => import("../../views/account/walletBalances"), "blank"), meta_title: "کیف پول من" },
  {
    id: "403",
    path: route.accountProfile,
    name: "AccountProfile",
    element: lazyRoute(
      () => import("../../views/account/accountProfile"),
      "blank",
    ),
    meta_title: "Profile",
  },
  {
    id: "404",
    path: route.profileSettings,
    name: "ProfileSettings",
    element: lazyRoute(
      () => import("../../views/account/profileSettings"),
      "blank",
    ),
    meta_title: "Settings",
  },
  {
    id: "405",
    path: route.accountNotifications,
    name: "AccountNotifications",
    element: lazyRoute(
      () => import("../../views/account/accountNotifications"),
      "blank",
    ),
    meta_title: "Notifications",
  },
];
