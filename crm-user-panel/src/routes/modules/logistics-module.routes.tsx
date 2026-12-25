import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const logisticsModuleRoutes: RouteItem[] = [
  {
    id: "93",
    path: route.inventory,
    name: "Inventory",
    element: lazyRoute(
      () => import("../../views/logistics-module/inventory/inventory"),
      "blank",
    ),
    meta_title: "Inventory",
  },
  {
    id: "94",
    path: route.stockTransfer,
    name: "StockTransfer",
    element: lazyRoute(
      () => import("../../views/logistics-module/stock-transfer/stockTransfer"),
      "blank",
    ),
    meta_title: "Stock Transfer",
  },
  {
    id: "95",
    path: route.purchaseOrders,
    name: "PurchaseOrders",
    element: lazyRoute(
      () => import("../../views/logistics-module/purchase-orders/purchaseOrders"),
      "blank",
    ),
    meta_title: "Purchase Orders",
  },
  {
    id: "96",
    path: route.purchaseOrderAdd,
    name: "PurchaseOrderAdd",
    element: lazyRoute(
      () =>
        import("../../views/logistics-module/purchase-orders/purchaseOrderAdd"),
      "blank",
    ),
    meta_title: "New Purchase Order",
  },
  {
    id: "97",
    path: route.purchaseOrderEdit,
    name: "PurchaseOrderEdit",
    element: lazyRoute(
      () =>
        import("../../views/logistics-module/purchase-orders/purchaseOrderEdit"),
      "blank",
    ),
    meta_title: "Edit Purchase Order",
  },
  {
    id: "98",
    path: route.suppliers,
    name: "Suppliers",
    element: lazyRoute(
      () => import("../../views/logistics-module/suppliers/suppliers"),
      "blank",
    ),
    meta_title: "Suppliers",
  },
  {
    id: "99",
    path: route.shipments,
    name: "Shipments",
    element: lazyRoute(
      () => import("../../views/logistics-module/shipments/shipments"),
      "blank",
    ),
    meta_title: "Shipments",
  },
];
