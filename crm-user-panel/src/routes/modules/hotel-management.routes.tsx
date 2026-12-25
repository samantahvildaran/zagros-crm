import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const hotelManagementRoutes: RouteItem[] = [
  {
    id: "14a",
    path: route.roomExplorer,
    name: "RoomExplorer",
    element: lazyRoute(
      () => import("../../views/hotel-management/rooms/roomExplorer"),
      "blank",
    ),
    meta_title: "Room Explorer",
  },
  {
    id: "14b",
    path: route.roomGallery,
    name: "RoomGallery",
    element: lazyRoute(
      () => import("../../views/hotel-management/rooms/roomGallery"),
      "blank",
    ),
    meta_title: "Room Gallery",
  },
  {
    id: "14c",
    path: route.reservationTimeline,
    name: "ReservationTimeline",
    element: lazyRoute(
      () => import("../../views/hotel-management/reservation/reservationTimeline"),
      "blank",
    ),
    meta_title: "Reservation Timeline",
  },
  {
    id: "14d",
    path: route.guestAllocation,
    name: "GuestAllocation",
    element: lazyRoute(
      () => import("../../views/hotel-management/guests/guestAllocation"),
      "blank",
    ),
    meta_title: "Guest Allocation",
  },
  {
    id: "14e",
    path: route.guestDirectory,
    name: "GuestDirectory",
    element: lazyRoute(
      () => import("../../views/hotel-management/guests/guestDirectory"),
      "blank",
    ),
    meta_title: "Guest Directory",
  },
  {
    id: "14f",
    path: route.guestAdd,
    name: "GuestAdd",
    element: lazyRoute(
      () => import("../../views/hotel-management/guests/guestAdd"),
      "blank",
    ),
    meta_title: "Add Guest",
  },
  {
    id: "14g",
    path: route.guestStayHistory,
    name: "GuestStayHistory",
    element: lazyRoute(
      () => import("../../views/hotel-management/guests/guestStayHistory"),
      "blank",
    ),
    meta_title: "Guest Stay History",
  },
  {
    id: "14h",
    path: route.housekeepingTaskBoard,
    name: "HousekeepingTaskBoard",
    element: lazyRoute(
      () =>
        import("../../views/hotel-management/house-keeping/housekeepingTaskBoard"),
      "blank",
    ),
    meta_title: "Housekeeping Task Board",
  },
  {
    id: "14i",
    path: route.housekeepingTaskAdd,
    name: "HousekeepingTaskAdd",
    element: lazyRoute(
      () =>
        import("../../views/hotel-management/house-keeping/housekeepingTaskAdd"),
      "blank",
    ),
    meta_title: "New Housekeeping Task",
  },
  {
    id: "252",
    path: route.reservationAdd,
    name: "ReservationAdd",
    element: lazyRoute(
      () => import("../../views/hotel-management/reservation/reservationAdd"),
      "blank",
    ),
    meta_title: "Add Reservation",
  },
  {
    id: "294",
    path: route.laundry,
    name: "Laundry",
    element: lazyRoute(
      () => import("../../views/hotel-management/house-keeping/laundry"),
      "blank",
    ),
    meta_title: "Laundry",
  },
  {
    id: "295",
    path: route.laundryBatchAdd,
    name: "LaundryBatchAdd",
    element: lazyRoute(
      () => import("../../views/hotel-management/house-keeping/laundryBatchAdd"),
      "blank",
    ),
    meta_title: "Log Laundry Batch",
  },
  {
    id: "296",
    path: route.lostAndFound,
    name: "LostAndFound",
    element: lazyRoute(
      () => import("../../views/hotel-management/house-keeping/lostAndFound"),
      "blank",
    ),
    meta_title: "Lost & Found",
  },
  {
    id: "297",
    path: route.lostFoundItemAdd,
    name: "LostFoundItemAdd",
    element: lazyRoute(
      () => import("../../views/hotel-management/house-keeping/lostFoundItemAdd"),
      "blank",
    ),
    meta_title: "Log Lost & Found Item",
  },
];
