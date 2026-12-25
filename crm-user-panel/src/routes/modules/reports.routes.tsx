import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const reportsRoutes: RouteItem[] = [
  {
    id: "369",
    path: route.crmActivityReport,
    name: "CrmActivityReport",
    element: lazyRoute(
      () => import("../../views/reports/crm-salespipeline/crmActivityReport"),
      "blank",
    ),
    meta_title: "Crm Activity Report",
  },
  {
    id: "370",
    path: route.dealsPipelineReport,
    name: "DealsPipelineReport",
    element: lazyRoute(
      () => import("../../views/reports/crm-salespipeline/dealsPipelineReport"),
      "blank",
    ),
    meta_title: "Deals Pipeline Report",
  },
  {
    id: "371",
    path: route.leadConversionReport,
    name: "LeadConversionReport",
    element: lazyRoute(
      () => import("../../views/reports/crm-salespipeline/leadConversionReport"),
      "blank",
    ),
    meta_title: "Lead Conversion Report",
  },
  {
    id: "372",
    path: route.salesRepPerformanceReport,
    name: "SalesRepPerformanceReport",
    element: lazyRoute(
      () => import("../../views/reports/crm-salespipeline/salesRepPerformanceReport"),
      "blank",
    ),
    meta_title: "Sales Rep Performance Report",
  },
  {
    id: "373",
    path: route.auditLogReport,
    name: "AuditLogReport",
    element: lazyRoute(
      () => import("../../views/reports/general/auditLogReport"),
      "blank",
    ),
    meta_title: "Audit Log Report",
  },
  {
    id: "374",
    path: route.reportBuilder,
    name: "ReportBuilder",
    element: lazyRoute(
      () => import("../../views/reports/general/reportBuilder"),
      "blank",
    ),
    meta_title: "Report Builder",
  },
  {
    id: "375",
    path: route.systemUsageReport,
    name: "SystemUsageReport",
    element: lazyRoute(
      () => import("../../views/reports/general/systemUsageReport"),
      "blank",
    ),
    meta_title: "System Usage Report",
  },
  {
    id: "376",
    path: route.trafficReport,
    name: "TrafficReport",
    element: lazyRoute(
      () => import("../../views/reports/general/trafficReport"),
      "blank",
    ),
    meta_title: "Traffic Report",
  },
  {
    id: "377",
    path: route.userActivityReport,
    name: "UserActivityReport",
    element: lazyRoute(
      () => import("../../views/reports/general/userActivityReport"),
      "blank",
    ),
    meta_title: "User Activity Report",
  },
  {
    id: "378",
    path: route.employeePerformanceReport,
    name: "EmployeePerformanceReport",
    element: lazyRoute(
      () => import("../../views/reports/hrm/employeePerformanceReport"),
      "blank",
    ),
    meta_title: "Employee Performance Report",
  },
  {
    id: "379",
    path: route.hrAttendanceReport,
    name: "HrAttendanceReport",
    element: lazyRoute(
      () => import("../../views/reports/hrm/hrAttendanceReport"),
      "blank",
    ),
    meta_title: "Hr Attendance Report",
  },
  {
    id: "380",
    path: route.leaveReport,
    name: "LeaveReport",
    element: lazyRoute(
      () => import("../../views/reports/hrm/leaveReport"),
      "blank",
    ),
    meta_title: "Leave Report",
  },
  {
    id: "381",
    path: route.payrollReport,
    name: "PayrollReport",
    element: lazyRoute(
      () => import("../../views/reports/hrm/payrollReport"),
      "blank",
    ),
    meta_title: "Payroll Report",
  },
  {
    id: "382",
    path: route.purchaseOrderReport,
    name: "PurchaseOrderReport",
    element: lazyRoute(
      () => import("../../views/reports/inventory-logistics/purchaseOrderReport"),
      "blank",
    ),
    meta_title: "Purchase Order Report",
  },
  {
    id: "383",
    path: route.shipmentDeliveryReport,
    name: "ShipmentDeliveryReport",
    element: lazyRoute(
      () => import("../../views/reports/inventory-logistics/shipmentDeliveryReport"),
      "blank",
    ),
    meta_title: "Shipment Delivery Report",
  },
  {
    id: "384",
    path: route.stockMovementReport,
    name: "StockMovementReport",
    element: lazyRoute(
      () => import("../../views/reports/inventory-logistics/stockMovementReport"),
      "blank",
    ),
    meta_title: "Stock Movement Report",
  },
  {
    id: "385",
    path: route.stockSummaryReport,
    name: "StockSummaryReport",
    element: lazyRoute(
      () => import("../../views/reports/inventory-logistics/stockSummaryReport"),
      "blank",
    ),
    meta_title: "Stock Summary Report",
  },
  {
    id: "386",
    path: route.supplierPerformanceReport,
    name: "SupplierPerformanceReport",
    element: lazyRoute(
      () => import("../../views/reports/inventory-logistics/supplierPerformanceReport"),
      "blank",
    ),
    meta_title: "Supplier Performance Report",
  },
  {
    id: "387",
    path: route.projectProgressReport,
    name: "ProjectProgressReport",
    element: lazyRoute(
      () => import("../../views/reports/project-managment/projectProgressReport"),
      "blank",
    ),
    meta_title: "Project Progress Report",
  },
  {
    id: "388",
    path: route.resourceUtilizationReport,
    name: "ResourceUtilizationReport",
    element: lazyRoute(
      () => import("../../views/reports/project-managment/resourceUtilizationReport"),
      "blank",
    ),
    meta_title: "Resource Utilization Report",
  },
  {
    id: "389",
    path: route.taskCompletionReport,
    name: "TaskCompletionReport",
    element: lazyRoute(
      () => import("../../views/reports/project-managment/taskCompletionReport"),
      "blank",
    ),
    meta_title: "Task Completion Report",
  },
  {
    id: "390",
    path: route.timeTrackingReport,
    name: "TimeTrackingReport",
    element: lazyRoute(
      () => import("../../views/reports/project-managment/timeTrackingReport"),
      "blank",
    ),
    meta_title: "Time Tracking Report",
  },
  {
    id: "391",
    path: route.cartAbandonmentReport,
    name: "CartAbandonmentReport",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/cartAbandonmentReport"),
      "blank",
    ),
    meta_title: "Cart Abandonment Report",
  },
  {
    id: "392",
    path: route.customerPurchaseReport,
    name: "CustomerPurchaseReport",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/customerPurchaseReport"),
      "blank",
    ),
    meta_title: "Customer Purchase Report",
  },
  {
    id: "393",
    path: route.discountCouponReport,
    name: "DiscountCouponReport",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/discountCouponReport"),
      "blank",
    ),
    meta_title: "Discount Coupon Report",
  },
  {
    id: "394",
    path: route.orderSummaryReport,
    name: "OrderSummaryReport",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/orderSummaryReport"),
      "blank",
    ),
    meta_title: "Order Summary Report",
  },
  {
    id: "395",
    path: route.productPerformanceReport,
    name: "ProductPerformanceReport",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/productPerformanceReport"),
      "blank",
    ),
    meta_title: "Product Performance Report",
  },
  {
    id: "396",
    path: route.revenueReport,
    name: "RevenueReport",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/revenueReport"),
      "blank",
    ),
    meta_title: "Revenue Report",
  },
  {
    id: "397",
    path: route.salesReport,
    name: "SalesReport",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/salesReport"),
      "blank",
    ),
    meta_title: "Sales Report",
  },
  {
    id: "398",
    path: route.agentPerformanceReport,
    name: "AgentPerformanceReport",
    element: lazyRoute(
      () => import("../../views/reports/support-helpdesk/agentPerformanceReport"),
      "blank",
    ),
    meta_title: "Agent Performance Report",
  },
  {
    id: "399",
    path: route.slaComplianceReport,
    name: "SlaComplianceReport",
    element: lazyRoute(
      () => import("../../views/reports/support-helpdesk/slaComplianceReport"),
      "blank",
    ),
    meta_title: "Sla Compliance Report",
  },
  {
    id: "400",
    path: route.ticketSummaryReport,
    name: "TicketSummaryReport",
    element: lazyRoute(
      () => import("../../views/reports/support-helpdesk/ticketSummaryReport"),
      "blank",
    ),
    meta_title: "Ticket Summary Report",
  },
  {
    id: "435",
    path: route.generatedReports,
    name: "GeneratedReports",
    element: lazyRoute(
      () => import("../../views/reports/general/generatedReports"),
      "blank",
    ),
    meta_title: "Generated Reports",
  },
  {
    id: "473",
    path: route.campaignAdd,
    name: "CampaignAdd",
    element: lazyRoute(
      () => import("../../views/reports/sales-ecommerce/campaignAdd"),
      "blank",
    ),
    meta_title: "New Campaign",
  },
];
