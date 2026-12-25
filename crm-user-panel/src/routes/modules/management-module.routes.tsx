import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const managementModuleRoutes: RouteItem[] = [
  {
    id: "353",
    path: route.customerAdd,
    name: "CustomerAdd",
    element: lazyRoute(
      () => import("../../views/management-module/customers/customerAdd"),
      "blank",
    ),
    meta_title: "Customer Add",
  },
  {
    id: "354",
    path: route.customerExplorer,
    name: "CustomerExplorer",
    element: lazyRoute(
      () => import("../../views/management-module/customers/customerExplorer"),
      "blank",
    ),
    meta_title: "Customer Explorer",
  },
  {
    id: "355",
    path: route.customerProfile,
    name: "CustomerProfile",
    element: lazyRoute(
      () => import("../../views/management-module/customers/customerProfile"),
      "blank",
    ),
    meta_title: "Customer Profile",
  },
  {
    id: "356",
    path: route.supportTicketAdd,
    name: "SupportTicketAdd",
    element: lazyRoute(
      () => import("../../views/management-module/customers/supportTicketAdd"),
      "blank",
    ),
    meta_title: "Support Ticket Add",
  },
  {
    id: "357",
    path: route.customerInvoices,
    name: "CustomerInvoices",
    element: lazyRoute(
      () => import("../../views/management-module/invoices/customerInvoices"),
      "blank",
    ),
    meta_title: "Customer Invoices",
  },
  {
    id: "358",
    path: route.paymentCenter,
    name: "PaymentCenter",
    element: lazyRoute(
      () => import("../../views/management-module/payments/paymentCenter"),
      "blank",
    ),
    meta_title: "Payment Center",
  },
  {
    id: "359",
    path: route.paymentGatewayAdd,
    name: "PaymentGatewayAdd",
    element: lazyRoute(
      () => import("../../views/management-module/payments/paymentGatewayAdd"),
      "blank",
    ),
    meta_title: "Payment Gateway Add",
  },
  {
    id: "360",
    path: route.paymentGateways,
    name: "PaymentGateways",
    element: lazyRoute(
      () => import("../../views/management-module/payments/paymentGateways"),
      "blank",
    ),
    meta_title: "Payment Gateways",
  },
  {
    id: "361",
    path: route.permissionMatrix,
    name: "PermissionMatrix",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/permissionMatrix"),
      "blank",
    ),
    meta_title: "Permission Matrix",
  },
  {
    id: "362",
    path: route.roleAdd,
    name: "RoleAdd",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/roleAdd"),
      "blank",
    ),
    meta_title: "Role Add",
  },
  {
    id: "363",
    path: route.roleBuilder,
    name: "RoleBuilder",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/roleBuilder"),
      "blank",
    ),
    meta_title: "Role Builder",
  },
  {
    id: "364",
    path: route.roleMatrix,
    name: "RoleMatrix",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/roleMatrix"),
      "blank",
    ),
    meta_title: "Role Matrix",
  },
  {
    id: "365",
    path: route.userApiTokens,
    name: "UserApiTokens",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/userApiTokens"),
      "blank",
    ),
    meta_title: "User Api Tokens",
  },
  {
    id: "366",
    path: route.userDirectory,
    name: "UserDirectory",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/userDirectory"),
      "blank",
    ),
    meta_title: "User Directory",
  },
  {
    id: "367",
    path: route.userProfileDetail,
    name: "UserProfileDetail",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/userProfileDetail"),
      "blank",
    ),
    meta_title: "User Profile Detail",
  },
  {
    id: "368",
    path: route.userSessions,
    name: "UserSessions",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/userSessions"),
      "blank",
    ),
    meta_title: "User Sessions",
  },
  {
    id: "430",
    path: route.featureFlags,
    name: "FeatureFlags",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/featureFlags"),
      "blank",
    ),
    meta_title: "Feature Flags",
  },
  {
    id: "431",
    path: route.featureFlagAdd,
    name: "FeatureFlagAdd",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/featureFlagAdd"),
      "blank",
    ),
    meta_title: "Add Feature Flag",
  },
  {
    id: "432",
    path: route.userDevices,
    name: "UserDevices",
    element: lazyRoute(
      () => import("../../views/management-module/user-access/userDevices"),
      "blank",
    ),
    meta_title: "User Devices",
  },
  {
    id: "433",
    path: route.paymentPayouts,
    name: "PaymentPayouts",
    element: lazyRoute(
      () => import("../../views/management-module/payments/paymentPayouts"),
      "blank",
    ),
    meta_title: "Payment Payouts",
  },
  {
    id: "434",
    path: route.customerSupportTickets,
    name: "CustomerSupportTickets",
    element: lazyRoute(
      () => import("../../views/management-module/customers/customerSupportTickets"),
      "blank",
    ),
    meta_title: "Customer Support Tickets",
  },
  {
    id: "461",
    path: route.customerAddresses,
    name: "CustomerAddresses",
    element: lazyRoute(
      () => import("../../views/management-module/customers/customerAddresses"),
      "blank",
    ),
    meta_title: "Addresses",
  },
  {
    id: "462",
    path: route.addressAdd,
    name: "AddressAdd",
    element: lazyRoute(
      () => import("../../views/management-module/customers/addressAdd"),
      "blank",
    ),
    meta_title: "Add Address",
  },
];
