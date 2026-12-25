import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const businessIntelligenceModuleRoutes: RouteItem[] = [
  {
    id: "83",
    path: route.biOverview,
    name: "BiOverview",
    element: lazyRoute(
      () =>
        import("../../views/business-intelligence-module/bi-overview/biOverview"),
      "blank",
    ),
    meta_title: "BI Overview",
  },
  {
    id: "84",
    path: route.dataSources,
    name: "DataSources",
    element: lazyRoute(
      () =>
        import("../../views/business-intelligence-module/data-sources/dataSources"),
      "blank",
    ),
    meta_title: "Data Sources",
  },
  {
    id: "85",
    path: route.kpiBuilder,
    name: "KpiBuilder",
    element: lazyRoute(
      () =>
        import("../../views/business-intelligence-module/kpi-builder/kpiBuilder"),
      "blank",
    ),
    meta_title: "KPI Builder",
  },
  {
    id: "86",
    path: route.insights,
    name: "Insights",
    element: lazyRoute(
      () => import("../../views/business-intelligence-module/insights/insights"),
      "blank",
    ),
    meta_title: "Insights",
  },
];
