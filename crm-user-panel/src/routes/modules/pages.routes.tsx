import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const pagesRoutes: RouteItem[] = [
  {
    id: "474",
    path: route.faq,
    name: "Faq",
    element: lazyRoute(
      () => import("../../views/pages/faq"),
      "blank",
    ),
    meta_title: "FAQ",
  },
];
