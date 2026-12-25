import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const bankingModuleRoutes: RouteItem[] = [
  {
    id: "167",
    path: route.bankWorkspace,
    name: "BankWorkspace",
    element: lazyRoute(
      () => import("../../views/banking-module/bank-workspace/bankWorkspace"),
      "blank",
    ),
    meta_title: "Bank Workspace",
  },
  {
    id: "168",
    path: route.accountStatements,
    name: "AccountStatements",
    element: lazyRoute(
      () => import("../../views/banking-module/bank-workspace/accountStatements"),
      "blank",
    ),
    meta_title: "Statements",
  },
  {
    id: "169",
    path: route.accountDirectory,
    name: "AccountDirectory",
    element: lazyRoute(
      () => import("../../views/banking-module/bank-workspace/accountDirectory"),
      "blank",
    ),
    meta_title: "Account Directory",
  },
  {
    id: "170",
    path: route.transactionTimeline,
    name: "TransactionTimeline",
    element: lazyRoute(
      () =>
        import("../../views/banking-module/bank-workspace/transactionTimeline"),
      "blank",
    ),
    meta_title: "Transaction Timeline",
  },
  {
    id: "171",
    path: route.cardGallery,
    name: "CardGallery",
    element: lazyRoute(
      () => import("../../views/banking-module/card-gallery/cardGallery"),
      "blank",
    ),
    meta_title: "Card Gallery",
  },
  {
    id: "172",
    path: route.cardUsage,
    name: "CardUsage",
    element: lazyRoute(
      () => import("../../views/banking-module/card-gallery/cardUsage"),
      "blank",
    ),
    meta_title: "Card Usage",
  },
  {
    id: "173",
    path: route.cardRequests,
    name: "CardRequests",
    element: lazyRoute(
      () => import("../../views/banking-module/card-gallery/cardRequests"),
      "blank",
    ),
    meta_title: "Card Requests",
  },
  {
    id: "174",
    path: route.internationalWires,
    name: "InternationalWires",
    element: lazyRoute(
      () =>
        import("../../views/banking-module/international-wires/internationalWires"),
      "blank",
    ),
    meta_title: "International Wires",
  },
  {
    id: "175",
    path: route.loanWorkspace,
    name: "LoanWorkspace",
    element: lazyRoute(
      () => import("../../views/banking-module/loan-workspace/loanWorkspace"),
      "blank",
    ),
    meta_title: "Loan Workspace",
  },
  {
    id: "176",
    path: route.transferCenter,
    name: "TransferCenter",
    element: lazyRoute(
      () => import("../../views/banking-module/transfer-center/transferCenter"),
      "blank",
    ),
    meta_title: "Transfer Center",
  },
  {
    id: "177",
    path: route.transferApproval,
    name: "TransferApproval",
    element: lazyRoute(
      () => import("../../views/banking-module/transfer-center/transferApproval"),
      "blank",
    ),
    meta_title: "Transfer Approval Flow",
  },
  {
    id: "178",
    path: route.transferHistory,
    name: "TransferHistory",
    element: lazyRoute(
      () => import("../../views/banking-module/transfer-center/transferHistory"),
      "blank",
    ),
    meta_title: "Transfer History",
  },
  {
    id: "465",
    path: route.beneficiaries,
    name: "Beneficiaries",
    element: lazyRoute(
      () => import("../../views/banking-module/bank-workspace/beneficiaries"),
      "blank",
    ),
    meta_title: "Beneficiaries",
  },
  {
    id: "466",
    path: route.beneficiaryAdd,
    name: "BeneficiaryAdd",
    element: lazyRoute(
      () => import("../../views/banking-module/bank-workspace/beneficiaryAdd"),
      "blank",
    ),
    meta_title: "Add Beneficiary",
  },
];
