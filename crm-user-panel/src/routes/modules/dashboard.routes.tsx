import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const dashboardRoutes: RouteItem[] = [
  {
    id: "1",
    path: route.dashboard,
    name: "Dashboard",
    element: lazyRoute(() => import("../../views/dashboard/dashboard"), "blank"),
    meta_title: "Dashboard",
  },
  {
    id: "2",
    path: route.aiAnalytics,
    name: "AiAnalytics",
    element: lazyRoute(() => import("../../views/dashboard/aiAnalytics"), "blank"),
    meta_title: "AI Analytics",
  },
  {
    id: "3",
    path: route.analyticsEcommerce,
    name: "AnalyticsEcommerce",
    element: lazyRoute(
      () => import("../../views/dashboard/analyticsEcommerce"),
      "blank",
    ),
    meta_title: "Business Intelligence",
  },
  {
    id: "4",
    path: route.salesAnalytics,
    name: "SalesAnalytics",
    element: lazyRoute(
      () => import("../../views/dashboard/salesAnalytics"),
      "blank",
    ),
    meta_title: "Sales Analytics",
  },
  {
    id: "5",
    path: route.projectManagement,
    name: "ProjectManagement",
    element: lazyRoute(
      () => import("../../views/dashboard/projectManagement"),
      "blank",
    ),
    meta_title: "Project Management",
  },
  {
    id: "6",
    path: route.financeDashboard,
    name: "FinanceDashboard",
    element: lazyRoute(
      () => import("../../views/dashboard/financeDashboard"),
      "blank",
    ),
    meta_title: "Finance Dashboard",
  },
  {
    id: "7",
    path: route.accountingDashboard,
    name: "AccountingDashboard",
    element: lazyRoute(
      () => import("../../views/dashboard/accountingDashboard"),
      "blank",
    ),
    meta_title: "Accounting Dashboard",
  },
  {
    id: "8",
    path: route.bankingDashboard,
    name: "BankingDashboard",
    element: lazyRoute(
      () => import("../../views/dashboard/bankingDashboard"),
      "blank",
    ),
    meta_title: "Banking Dashboard",
  },
  {
    id: "9",
    path: route.cryptoAnalytics,
    name: "CryptoAnalytics",
    element: lazyRoute(
      () => import("../../views/dashboard/cryptoAnalytics"),
      "blank",
    ),
    meta_title: "Crypto Analytics",
  },
  {
    id: "10",
    path: route.logisticsDashboard,
    name: "LogisticsDashboard",
    element: lazyRoute(
      () => import("../../views/dashboard/logisticsDashboard"),
      "blank",
    ),
    meta_title: "Logistics Dashboard",
  },
  {
    id: "11",
    path: route.hospitalManagement,
    name: "HospitalManagement",
    element: lazyRoute(
      () => import("../../views/dashboard/hospitalManagement"),
      "blank",
    ),
    meta_title: "Hospital Management Dashboard",
  },
  {
    id: "12",
    path: route.schoolManagement,
    name: "SchoolManagement",
    element: lazyRoute(
      () => import("../../views/dashboard/schoolManagement"),
      "blank",
    ),
    meta_title: "School Management",
  },
  {
    id: "13",
    path: route.lmsAnalytics,
    name: "LmsAnalytics",
    element: lazyRoute(
      () => import("../../views/dashboard/lmsAnalytics"),
      "blank",
    ),
    meta_title: "Learning Intelligence",
  },
  {
    id: "14",
    path: route.hotelManagement,
    name: "HotelManagement",
    element: lazyRoute(
      () => import("../../views/dashboard/hotelManagement"),
      "blank",
    ),
    meta_title: "Hotel Management Dashboard",
  },
  {
    id: "15",
    path: route.restaurantPos,
    name: "RestaurantPos",
    element: lazyRoute(
      () => import("../../views/dashboard/restaurantPos"),
      "blank",
    ),
    meta_title: "Restaurant POS",
  },
  {
    id: "16",
    path: route.foodDelivery,
    name: "FoodDelivery",
    element: lazyRoute(
      () => import("../../views/dashboard/foodDelivery"),
      "blank",
    ),
    meta_title: "Food Delivery Dashboard",
  },
  {
    id: "17",
    path: route.travelBooking,
    name: "TravelBooking",
    element: lazyRoute(
      () => import("../../views/dashboard/travelBooking"),
      "blank",
    ),
    meta_title: "Travel Booking Center",
  },
  {
    id: "18",
    path: route.seoAnalyticsDashboard,
    name: "SeoAnalyticsDashboard",
    element: lazyRoute(
      () => import("../../views/dashboard/seoAnalyticsDashboard"),
      "blank",
    ),
    meta_title: "SEO Analytics Dashboard",
  },
  {
    id: "19",
    path: route.crmDashboard,
    name: "CrmDashboard",
    element: lazyRoute(
      () => import("../../views/dashboard/crmDashboard"),
      "blank",
    ),
    meta_title: "CRM Dashboard",
  },
  {
    id: "20",
    path: route.hrmDashboard,
    name: "HrmDashboard",
    element: lazyRoute(
      () => import("../../views/dashboard/hrmDashboard"),
      "blank",
    ),
    meta_title: "HRM Dashboard",
  },
];
