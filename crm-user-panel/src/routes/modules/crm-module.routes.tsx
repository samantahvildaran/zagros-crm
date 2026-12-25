import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const crmModuleRoutes: RouteItem[] = [
  {
    id: "100",
    path: route.customerSegments,
    name: "CustomerSegments",
    element: lazyRoute(
      () => import("../../views/crm-module/customer-segments/customerSegments"),
      "blank",
    ),
    meta_title: "Customer Segments",
  },
  {
    id: "101",
    path: route.segmentAdd,
    name: "SegmentAdd",
    element: lazyRoute(
      () => import("../../views/crm-module/customer-segments/segmentAdd"),
      "blank",
    ),
    meta_title: "New Segment",
  },
  {
    id: "102",
    path: route.viewSegments,
    name: "ViewSegments",
    element: lazyRoute(
      () => import("../../views/crm-module/customer-segments/viewSegments"),
      "blank",
    ),
    meta_title: "Segment — VIP Customers",
  },
  {
    id: "shipping-companies",
    path: route.companies,
    name: "ShippingCompanies",
    element: lazyRoute(
      () =>
        import("../../views/logistics-module/shipping-companies/shippingCompanies"),
      "blank",
    ),
    meta_title: "شرکت‌های باربری",
  },
  {
    id: "104",
    path: route.companyAdd,
    name: "CompanyAdd",
    element: lazyRoute(
      () => import("../../views/crm-module/companies/companyAdd"),
      "blank",
    ),
    meta_title: "Add Company",
  },
  {
    id: "105",
    path: route.companyView,
    name: "CompanyView",
    element: lazyRoute(
      () => import("../../views/crm-module/companies/companyView"),
      "blank",
    ),
    meta_title: "Company Profile",
  },
  {
    id: "106",
    path: route.activities,
    name: "Activities",
    element: lazyRoute(
      () => import("../../views/crm-module/activities/activities"),
      "blank",
    ),
    meta_title: "Activities",
  },
  {
    id: "107",
    path: route.activityAdd,
    name: "ActivityAdd",
    element: lazyRoute(
      () => import("../../views/crm-module/activities/activityAdd"),
      "blank",
    ),
    meta_title: "Log Activity",
  },
  {
    id: "108",
    path: route.callsEmails,
    name: "CallsEmails",
    element: lazyRoute(
      () => import("../../views/crm-module/calls-emails/callsEmails"),
      "blank",
    ),
    meta_title: "Calls & Emails",
  },
];
