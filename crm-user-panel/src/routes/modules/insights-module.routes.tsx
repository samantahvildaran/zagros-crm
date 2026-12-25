import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const insightsModuleRoutes: RouteItem[] = [
  {
    id: "401",
    path: route.activityLog,
    name: "ActivityLog",
    element: lazyRoute(
      () => import("../../views/insights-module/activityLog"),
      "blank",
    ),
    meta_title: "Activity Log",
  },
  {
    id: "402",
    path: route.auditLog,
    name: "AuditLog",
    element: lazyRoute(
      () => import("../../views/insights-module/auditLog"),
      "blank",
    ),
    meta_title: "Audit Log",
  },
  {
    id: "407",
    path: route.auditDetails,
    name: "AuditDetails",
    element: lazyRoute(
      () => import("../../views/insights-module/auditDetails"),
      "blank",
    ),
    meta_title: "Audit Details",
  },
];
