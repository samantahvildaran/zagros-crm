import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const travelBookingRoutes: RouteItem[] = [
  {
    id: "261",
    path: route.flightsList,
    name: "FlightsList",
    element: lazyRoute(
      () => import("../../views/travel-booking/flights/flightsList"),
      "blank",
    ),
    meta_title: "Flights",
  },
  {
    id: "262",
    path: route.flightsImport,
    name: "FlightsImports",
    element: lazyRoute(
      () => import("../../views/travel-booking/flights/flightsImport"),
      "blank",
    ),
    meta_title: "Import Flights",
  },
  {
    id: "263",
    path: route.flightDetails,
    name: "FlightsDetails",
    element: lazyRoute(
      () => import("../../views/travel-booking/flights/flightDetails"),
      "blank",
    ),
    meta_title: "Flights Details",
  },
  {
    id: "264",
    path: route.flightActivityLog,
    name: "FlightsActivityLog",
    element: lazyRoute(
      () => import("../../views/travel-booking/flights/flightActivityLog"),
      "blank",
    ),
    meta_title: "Flights Activity",
  },
  {
    id: "265",
    path: route.flightEdit,
    name: "FlightsEdit",
    element: lazyRoute(
      () => import("../../views/travel-booking/flights/flightEdit"),
      "blank",
    ),
    meta_title: "Flights Edits",
  },
  {
    id: "266",
    path: route.cabsList,
    name: "CabsList",
    element: lazyRoute(
      () => import("../../views/travel-booking/cabs/cabsList"),
      "blank",
    ),
    meta_title: "Cabs",
  },
  {
    id: "267",
    path: route.cabAdd,
    name: "CabsAdd",
    element: lazyRoute(
      () => import("../../views/travel-booking/cabs/cabAdd"),
      "blank",
    ),
    meta_title: "Add Cab Booking",
  },
  {
    id: "268",
    path: route.cabDetails,
    name: "CabsDetails",
    element: lazyRoute(
      () => import("../../views/travel-booking/cabs/cabDetails"),
      "blank",
    ),
    meta_title: "Cab Booking Details",
  },
  {
    id: "269",
    path: route.cabEdit,
    name: "CabsEdit",
    element: lazyRoute(
      () => import("../../views/travel-booking/cabs/cabEdits"),
      "blank",
    ),
    meta_title: "Edit Cab Booking",
  },
  {
    id: "270",
    path: route.cruisesList,
    name: "CruisesList",
    element: lazyRoute(
      () => import("../../views/travel-booking/cruises/cruisesList"),
      "blank",
    ),
    meta_title: "Cruises",
  },
  {
    id: "271",
    path: route.cruiseAdd,
    name: "CruisesAdd",
    element: lazyRoute(
      () => import("../../views/travel-booking/cruises/cruiseAdd"),
      "blank",
    ),
    meta_title: "Cruises",
  },
  {
    id: "478",
    path: route.cruiseDetails,
    name: "CruisesDetails",
    element: lazyRoute(
      () => import("../../views/travel-booking/cruises/cruiseDetails"),
      "blank",
    ),
    meta_title: "Cruises Sailing Details",
  },
  {
    id: "272",
    path: route.cruiseEdit,
    name: "CruisesEdits",
    element: lazyRoute(
      () => import("../../views/travel-booking/cruises/cruiseEdit"),
      "blank",
    ),
    meta_title: "Edit Cruises",
  },
  {
    id: "273",
    path: route.tripsList,
    name: "Trips",
    element: lazyRoute(
      () => import("../../views/travel-booking/trips/tripsList"),
      "blank",
    ),
    meta_title: "Trips",
  },
  {
    id: "274",
    path: route.tripAdd,
    name: "TripAdd",
    element: lazyRoute(
      () => import("../../views/travel-booking/trips/tripAdd"),
      "blank",
    ),
    meta_title: "Create Trips",
  },
  {
    id: "275",
    path: route.tripEdit,
    name: "TripEdit",
    element: lazyRoute(
      () => import("../../views/travel-booking/trips/tripEdit"),
      "blank",
    ),
    meta_title: "Edit Trips",
  },
  {
    id: "276",
    path: route.tripDetails,
    name: "TripDetails",
    element: lazyRoute(
      () => import("../../views/travel-booking/trips/tripDetails"),
      "blank",
    ),
    meta_title: "Trips Details",
  },
  {
    id: "277",
    path: route.tripActivityLog,
    name: "TripActivityLog",
    element: lazyRoute(
      () => import("../../views/travel-booking/trips/tripActivityLog"),
      "blank",
    ),
    meta_title: "Trips Activity",
  },
  {
    id: "278",
    path: route.tripSettings,
    name: "TripSettings",
    element: lazyRoute(
      () => import("../../views/travel-booking/trips/tripSettings"),
      "blank",
    ),
    meta_title: "Trips Settings",
  },
  {
    id: "279",
    path: route.bookingsList,
    name: "BookingsList",
    element: lazyRoute(
      () => import("../../views/travel-booking/booking/bookingsList"),
      "blank",
    ),
    meta_title: "Bookings",
  },
  {
    id: "280",
    path: route.bookingAdd,
    name: "BookingsAdd",
    element: lazyRoute(
      () => import("../../views/travel-booking/booking/bookingAdd"),
      "blank",
    ),
    meta_title: "Add Bookings",
  },
  {
    id: "281",
    path: route.bookingDetails,
    name: "BookingsDetails",
    element: lazyRoute(
      () => import("../../views/travel-booking/booking/bookingDetails"),
      "blank",
    ),
    meta_title: "Bookings Detials",
  },
  {
    id: "282",
    path: route.bookingPayment,
    name: "BookingsPayment",
    element: lazyRoute(
      () => import("../../views/travel-booking/booking/bookingPayment"),
      "blank",
    ),
    meta_title: "Bookings Payments",
  },
  {
    id: "283",
    path: route.itinerariesList,
    name: "ItinerariesList",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/itinerariesList"),
      "blank",
    ),
    meta_title: "Itineraries List",
  },
  {
    id: "284",
    path: route.dayPlanner,
    name: "DayPlanner",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/dayPlanner"),
      "blank",
    ),
    meta_title: "Day Planner",
  },
  {
    id: "285",
    path: route.dayPlannerActivityAdd,
    name: "DayPlannerActivityAdd",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/dayPlannerActivityAdd"),
      "blank",
    ),
    meta_title: "Log Activity",
  },
  {
    id: "286",
    path: route.itineraryDetails,
    name: "ItineraryDetails",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/itineraryDetails"),
      "blank",
    ),
    meta_title: "Itinerary Details",
  },
  {
    id: "287",
    path: route.sharedItineraries,
    name: "SharedItineraries",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/sharedItineraries"),
      "blank",
    ),
    meta_title: "Shared Itineraries",
  },
  {
    id: "288",
    path: route.itineraryDocuments,
    name: "ItineraryDocuments",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/itineraryDocuments"),
      "blank",
    ),
    meta_title: "Itinerary Documents",
  },
  {
    id: "289",
    path: route.itineraryActivityLog,
    name: "ItineraryActivityLog",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/itineraryActivityLog"),
      "blank",
    ),
    meta_title: "Itinerary Activity Log",
  },
  {
    id: "291",
    path: route.bookingEdit,
    name: "BookingEdit",
    element: lazyRoute(
      () => import("../../views/travel-booking/booking/bookingEdit"),
      "blank",
    ),
    meta_title: "Edit Booking",
  },
  {
    id: "292",
    path: route.bookingCancellation,
    name: "BookingCancellation",
    element: lazyRoute(
      () => import("../../views/travel-booking/booking/bookingCancellation"),
      "blank",
    ),
    meta_title: "Booking Cancellation",
  },
  {
    id: "293",
    path: route.itineraryEdit,
    name: "ItineraryEdit",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/itineraryEdit"),
      "blank",
    ),
    meta_title: "Edit Itinerary",
  },
  {
    id: "307",
    path: route.itineraryAdd,
    name: "ItineraryAdd",
    element: lazyRoute(
      () => import("../../views/travel-booking/itineraries/itineraryAdd"),
      "blank",
    ),
    meta_title: "Create Itinerary",
  },
  {
    id: "308",
    path: route.bookingHistory,
    name: "BookingHistory",
    element: lazyRoute(
      () => import("../../views/travel-booking/booking/bookingHistory"),
      "blank",
    ),
    meta_title: "Booking History",
  },
  {
    id: "329",
    path: route.flightAdd,
    name: "FlightAdd",
    element: lazyRoute(
      () => import("../../views/travel-booking/flights/flightAdd"),
      "blank",
    ),
    meta_title: "Add Flight",
  },
];
