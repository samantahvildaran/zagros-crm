import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const restaurantPosRoutes: RouteItem[] = [
  {
    id: "246",
    path: route.orderBoard,
    name: "OrderBoard",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/order/orderBoard"),
      "blank",
    ),
    meta_title: "Order Board",
  },
  {
    id: "247",
    path: route.orderDinein,
    name: "OrderDinein",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/order/orderDinein"),
      "blank",
    ),
    meta_title: "Order Dine-in",
  },
  {
    id: "248",
    path: route.menuBuilder,
    name: "MenuBuilder",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuBuilder"),
      "blank",
    ),
    meta_title: "Menu Builder",
  },
  {
    id: "249",
    path: route.menuItemAdd,
    name: "MenuItemAdd",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuItemAdd"),
      "blank",
    ),
    meta_title: "Add Menu Item",
  },
  {
    id: "249a",
    path: route.menuCategories,
    name: "MenuCategories",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuCategories"),
      "blank",
    ),
    meta_title: "Menu Categories",
  },
  {
    id: "249b",
    path: route.menuCategoryAdd,
    name: "MenuCategoryAdd",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuCategoryAdd"),
      "blank",
    ),
    meta_title: "Add Menu Category",
  },
  {
    id: "250",
    path: route.tableFloorMap,
    name: "TableFloorMap",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/tables/tableFloorMap"),
      "blank",
    ),
    meta_title: "Table Floor Map",
  },
  {
    id: "251",
    path: route.tableReservations,
    name: "TableReservations",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/tables/tableReservations"),
      "blank",
    ),
    meta_title: "Table Reservations",
  },
  {
    id: "253",
    path: route.kdsQueue,
    name: "KDSQueue",
    element: lazyRoute(
      () =>
        import("../../views/restaurant-pos/kitchen-display/kds-queue/kdsQueue"),
      "blank",
    ),
    meta_title: "KDS Queue",
  },
  {
    id: "298",
    path: route.orderTakeaway,
    name: "OrderTakeaway",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/order/orderTakeaway"),
      "blank",
    ),
    meta_title: "Takeaway Orders",
  },
  {
    id: "299",
    path: route.orderTakeawayAdd,
    name: "OrderTakeawayAdd",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/order/orderTakeawayAdd"),
      "blank",
    ),
    meta_title: "New Takeaway Order",
  },
  {
    id: "300",
    path: route.menuVariants,
    name: "MenuVariants",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuVariants"),
      "blank",
    ),
    meta_title: "Variants",
  },
  {
    id: "301",
    path: route.menuAllergens,
    name: "MenuAllergens",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuAllergens"),
      "blank",
    ),
    meta_title: "Allergens",
  },
  {
    id: "302",
    path: route.menuOffers,
    name: "MenuOffers",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuOffers"),
      "blank",
    ),
    meta_title: "Offers",
  },
  {
    id: "303",
    path: route.menuOfferAdd,
    name: "MenuOfferAdd",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/menuOfferAdd"),
      "blank",
    ),
    meta_title: "Create Offer",
  },
  {
    id: "304",
    path: route.comboMeals,
    name: "ComboMeals",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/comboMeals"),
      "blank",
    ),
    meta_title: "Combo Meals",
  },
  {
    id: "305",
    path: route.comboMealAdd,
    name: "ComboMealAdd",
    element: lazyRoute(
      () => import("../../views/restaurant-pos/menu/comboMealAdd"),
      "blank",
    ),
    meta_title: "Create Combo",
  },
];
