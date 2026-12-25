import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const foodDeliveryRoutes: RouteItem[] = [
  {
    id: "254",
    path: route.liveMap,
    name: "LiveMap",
    element: lazyRoute(
      () => import("../../views/food-delivery/live-orders/liveMap"),
      "blank",
    ),
    meta_title: "بارگیری‌ها",
  },
  {
    id: "255",
    path: route.deliveryStatus,
    name: "DeliveryStatus",
    element: lazyRoute(
      () => import("../../views/food-delivery/live-orders/deliveryStatus"),
      "blank",
    ),
    meta_title: "Delivery Status",
  },
  {
    id: "256",
    path: route.deliveryEta,
    name: "DeliveryETA",
    element: lazyRoute(
      () => import("../../views/food-delivery/live-orders/deliveryEta"),
      "blank",
    ),
    meta_title: "Delivery ETA",
  },
  {
    id: "476",
    path: route.riderProfile,
    name: "RiderProfile",
    element: lazyRoute(
      () => import("../../views/food-delivery/riders/riderProfile"),
      "blank",
    ),
    meta_title: "Rider Profile",
  },
  {
    id: "477",
    path: route.partnerRestaurantProfile,
    name: "PartnerRestaurantProfile",
    element: lazyRoute(
      () =>
        import("../../views/food-delivery/resitaurants/partnerRestaurantProfile"),
      "blank",
    ),
    meta_title: "Restaurant Profile",
  },
  {
    id: "257",
    path: route.partnerRestaurantOrders,
    name: "PartnerRestaurantOrders",
    element: lazyRoute(
      () =>
        import("../../views/food-delivery/resitaurants/partnerRestaurantOrders"),
      "blank",
    ),
    meta_title: "Restaurant Orders",
  },
  {
    id: "258",
    path: route.deliveryZonesMap,
    name: "deliveryZoneMap",
    element: lazyRoute(
      () => import("../../views/food-delivery/danger-zone/deliveryZonesMap"),
      "blank",
    ),
    meta_title: "Delivery Zone Maps",
  },
  {
    id: "259",
    path: route.pricingRuleAdd,
    name: "pricingRuleAdd",
    element: lazyRoute(
      () => import("../../views/food-delivery/danger-zone/pricingRuleAdd"),
      "blank",
    ),
    meta_title: "Pricing Rule Add",
  },
  {
    id: "260",
    path: route.deliveryCoverage,
    name: "deliveryCoverage",
    element: lazyRoute(
      () => import("../../views/food-delivery/danger-zone/deliveryCoverage"),
      "blank",
    ),
    meta_title: "Coverage",
  },
  {
    id: "290",
    path: route.deliveryChat,
    name: "DeliveryChat",
    element: lazyRoute(
      () => import("../../views/food-delivery/live-orders/deliveryChat"),
      "blank",
    ),
    meta_title: "Delivery Chat",
  },
  {
    id: "306",
    path: route.deliveryPricingRules,
    name: "DeliveryPricingRules",
    element: lazyRoute(
      () => import("../../views/food-delivery/danger-zone/deliveryPricingRules"),
      "blank",
    ),
    meta_title: "Pricing Rules",
  },
];
