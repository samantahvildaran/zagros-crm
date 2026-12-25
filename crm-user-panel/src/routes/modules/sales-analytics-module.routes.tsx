import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const salesAnalyticsModuleRoutes: RouteItem[] = [
  {
    id: "87",
    path: route.leads,
    name: "Leads",
    element: lazyRoute(
      () => import("../../views/sales-analytics-module/leads/leads"),
      "blank",
    ),
    meta_title: "Leads",
  },
  {
    id: "88",
    path: route.leadView,
    name: "LeadView",
    element: lazyRoute(
      () => import("../../views/sales-analytics-module/leads/leadView"),
      "blank",
    ),
    meta_title: "Lead — Renee Foster",
  },
  {
    id: "89",
    path: route.deals,
    name: "Deals",
    element: lazyRoute(
      () => import("../../views/sales-analytics-module/deals/deals"),
      "blank",
    ),
    meta_title: "Deals",
  },
  {
    id: "90",
    path: route.dealView,
    name: "DealView",
    element: lazyRoute(
      () => import("../../views/sales-analytics-module/deals/dealView"),
      "blank",
    ),
    meta_title: "Deal — Northwind – POS Rollout",
  },
  {
    id: "91",
    path: route.quotations,
    name: "Quotations",
    element: lazyRoute(
      () => import("../../views/sales-analytics-module/quotations/quotations"),
      "blank",
    ),
    meta_title: "Quotations",
  },
  {
    id: "92",
    path: route.pipeline,
    name: "Pipeline",
    element: lazyRoute(
      () => import("../../views/sales-analytics-module/pipeline/pipeline"),
      "blank",
    ),
    meta_title: "Pipeline",
  },
];
