import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const hrmModuleRoutes: RouteItem[] = [
  {
    id: "330",
    path: route.payrollList,
    name: "PayrollList",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/PayrollList"),
      "blank",
    ),
    meta_title: "Payroll List",
  },
  {
    id: "331",
    path: route.employeeAdd,
    name: "EmployeeAdd",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeeAdd"),
      "blank",
    ),
    meta_title: "Employee Add",
  },
  {
    id: "332",
    path: route.employeeDetails,
    name: "EmployeeDetails",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeeDetails"),
      "blank",
    ),
    meta_title: "Employee Details",
  },
  {
    id: "333",
    path: route.employeesList,
    name: "EmployeesList",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeesList"),
      "blank",
    ),
    meta_title: "Employees List",
  },
  {
    id: "334",
    path: route.leaveRequestsList,
    name: "LeaveRequestsList",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/leaveRequestsList"),
      "blank",
    ),
    meta_title: "Leave Requests List",
  },
  {
    id: "335",
    path: route.payrollRunAdd,
    name: "PayrollRunAdd",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/payrollRunAdd"),
      "blank",
    ),
    meta_title: "Payroll Run Add",
  },
  {
    id: "336",
    path: route.payslipDetails,
    name: "PayslipDetails",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/payslipDetails"),
      "blank",
    ),
    meta_title: "Payslip Details",
  },
  {
    id: "337",
    path: route.payslipEdit,
    name: "PayslipEdit",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/payslipEdit"),
      "blank",
    ),
    meta_title: "Payslip Edit",
  },
  {
    id: "338",
    path: route.reviewsList,
    name: "ReviewsList",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/reviewsList"),
      "blank",
    ),
    meta_title: "Reviews List",
  },
  {
    id: "408",
    path: route.employeeEdit,
    name: "EmployeeEdit",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeeEdit"),
      "blank",
    ),
    meta_title: "Edit Employee",
  },
  {
    id: "409",
    path: route.employeesGrid,
    name: "EmployeesGrid",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeesGrid"),
      "blank",
    ),
    meta_title: "Employees Grid",
  },
  {
    id: "410",
    path: route.employeeActivity,
    name: "EmployeeActivity",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeeActivity"),
      "blank",
    ),
    meta_title: "Employee Activity",
  },
  {
    id: "411",
    path: route.employeeAssets,
    name: "EmployeeAssets",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeeAssets"),
      "blank",
    ),
    meta_title: "Employee Assets",
  },
  {
    id: "412",
    path: route.employeeDocuments,
    name: "EmployeeDocuments",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeeDocuments"),
      "blank",
    ),
    meta_title: "Employee Documents",
  },
  {
    id: "413",
    path: route.employeeSalary,
    name: "EmployeeSalary",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/employeeSalary"),
      "blank",
    ),
    meta_title: "Employee Salary",
  },
  {
    id: "414",
    path: route.leaveRequestAdd,
    name: "LeaveRequestAdd",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/leaveRequestAdd"),
      "blank",
    ),
    meta_title: "Add Leave Request",
  },
  {
    id: "415",
    path: route.leaveRequestDetails,
    name: "LeaveRequestDetails",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/leaveRequestDetails"),
      "blank",
    ),
    meta_title: "Leave Request Details",
  },
  {
    id: "416",
    path: route.leaveBalance,
    name: "LeaveBalance",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/leaveBalance"),
      "blank",
    ),
    meta_title: "Leave Balance",
  },
  {
    id: "417",
    path: route.leaveCalendar,
    name: "LeaveCalendar",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/leaveCalendar"),
      "blank",
    ),
    meta_title: "Leave Calendar",
  },
  {
    id: "418",
    path: route.reviewDetails,
    name: "ReviewDetails",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/reviewDetails"),
      "blank",
    ),
    meta_title: "Review Details",
  },
  {
    id: "419",
    path: route.reviewEdit,
    name: "ReviewEdit",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/reviewEdit"),
      "blank",
    ),
    meta_title: "Edit Review",
  },
  {
    id: "420",
    path: route.reviewGoals,
    name: "ReviewGoals",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/reviewGoals"),
      "blank",
    ),
    meta_title: "Review Goals",
  },
  {
    id: "421",
    path: route.payrollImport,
    name: "PayrollImport",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/payrollImport"),
      "blank",
    ),
    meta_title: "Import Payroll",
  },
  {
    id: "422",
    path: route.payrollExport,
    name: "PayrollExport",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/payrollExport"),
      "blank",
    ),
    meta_title: "Export Payroll",
  },
  {
    id: "472",
    path: route.goalAdd,
    name: "GoalAdd",
    element: lazyRoute(
      () => import("../../views/hrm-module/employees-list/goalAdd"),
      "blank",
    ),
    meta_title: "Add Goal",
  },
];
