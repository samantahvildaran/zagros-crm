import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const accountingModuleRoutes: RouteItem[] = [
  {
    id: "137",
    path: route.invoiceWorkspace,
    name: "InvoiceWorkspace",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/invoiceWorkspace"),
      "blank",
    ),
    meta_title: "Invoice Workspace",
  },
  {
    id: "138",
    path: route.invoicesList,
    name: "InvoicesList",
    element: lazyRoute(
      () => import("../../views/accounting-module/invoice-workspace/invoicesList"),
      "blank",
    ),
    meta_title: "Invoices",
  },
  {
    id: "139",
    path: route.invoicesKanban,
    name: "InvoicesKanban",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/invoicesKanban"),
      "blank",
    ),
    meta_title: "Invoices Kanban",
  },
  {
    id: "140",
    path: route.invoiceAdd,
    name: "InvoiceAdd",
    element: lazyRoute(
      () => import("../../views/accounting-module/invoice-workspace/invoiceAdd"),
      "blank",
    ),
    meta_title: "Create Invoice",
  },
  {
    id: "141",
    path: route.invoiceDetails,
    name: "InvoiceDetails",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/invoiceDetails"),
      "blank",
    ),
    meta_title: "Invoice Details",
  },
  {
    id: "142",
    path: route.invoiceAttachments,
    name: "InvoiceAttachments",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/invoiceAttachments"),
      "blank",
    ),
    meta_title: "Invoice Attachments",
  },
  {
    id: "143",
    path: route.invoiceTemplates,
    name: "InvoiceTemplates",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/invoiceTemplates"),
      "blank",
    ),
    meta_title: "Invoice Templates",
  },
  {
    id: "144",
    path: route.digitalSignature,
    name: "DigitalSignature",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/digitalSignature"),
      "blank",
    ),
    meta_title: "Digital Signature",
  },
  {
    id: "145",
    path: route.ledgerExplorer,
    name: "LedgerExplorer",
    element: lazyRoute(
      () => import("../../views/accounting-module/ledger-explorer/ledgerExplorer"),
      "blank",
    ),
    meta_title: "Ledger Explorer",
  },
  {
    id: "146",
    path: route.ledgerEntries,
    name: "LedgerEntries",
    element: lazyRoute(
      () => import("../../views/accounting-module/ledger-explorer/ledgerEntries"),
      "blank",
    ),
    meta_title: "Ledger Entries",
  },
  {
    id: "147",
    path: route.ledgerDocuments,
    name: "LedgerDocuments",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/ledger-explorer/ledgerDocuments"),
      "blank",
    ),
    meta_title: "Ledger Documents",
  },
  {
    id: "148",
    path: route.ledgerAuditTrail,
    name: "LedgerAuditTrail",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/ledger-explorer/ledgerAuditTrail"),
      "blank",
    ),
    meta_title: "Ledger Audit Trail",
  },
  {
    id: "149",
    path: route.matchCenter,
    name: "MatchCenter",
    element: lazyRoute(
      () => import("../../views/accounting-module/match-center/matchCenter"),
      "blank",
    ),
    meta_title: "Match Center",
  },
  {
    id: "150",
    path: route.taxFilingCenter,
    name: "TaxFilingCenter",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/tax-filing-center/taxFilingCenter"),
      "blank",
    ),
    meta_title: "Tax Filing Center",
  },
  {
    id: "151",
    path: route.gstSummary,
    name: "GstSummary",
    element: lazyRoute(
      () => import("../../views/accounting-module/tax-filing-center/gstSummary"),
      "blank",
    ),
    meta_title: "GST Summary",
  },
  {
    id: "152",
    path: route.chartOfAccounts,
    name: "ChartOfAccounts",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/ledger-explorer/chartOfAccounts"),
      "blank",
    ),
    meta_title: "Chart of Accounts",
  },
  {
    id: "153",
    path: route.journalEntries,
    name: "JournalEntries",
    element: lazyRoute(
      () => import("../../views/accounting-module/ledger-explorer/journalEntries"),
      "blank",
    ),
    meta_title: "New Journal Entry",
  },
  {
    id: "154",
    path: route.journalApproval,
    name: "JournalApproval",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/ledger-explorer/journalApproval"),
      "blank",
    ),
    meta_title: "Journal Approval",
  },
  {
    id: "155",
    path: route.invoiceApproval,
    name: "InvoiceApproval",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/invoiceApproval"),
      "blank",
    ),
    meta_title: "Approval Flow",
  },
  {
    id: "156",
    path: route.reminderCenter,
    name: "ReminderCenter",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/invoice-workspace/reminderCenter"),
      "blank",
    ),
    meta_title: "Reminder Center",
  },
  {
    id: "157",
    path: route.manualMatching,
    name: "ManualMatching",
    element: lazyRoute(
      () => import("../../views/accounting-module/match-center/manualMatching"),
      "blank",
    ),
    meta_title: "Manual Matching",
  },
  {
    id: "158",
    path: route.corporateTax,
    name: "CorporateTax",
    element: lazyRoute(
      () => import("../../views/accounting-module/tax-filing-center/corporateTax"),
      "blank",
    ),
    meta_title: "Corporate Tax",
  },
  {
    id: "159",
    path: route.customsDuty,
    name: "CustomsDuty",
    element: lazyRoute(
      () => import("../../views/accounting-module/tax-filing-center/customsDuty"),
      "blank",
    ),
    meta_title: "Customs Duty",
  },
  {
    id: "160",
    path: route.filingStatus,
    name: "FilingStatus",
    element: lazyRoute(
      () => import("../../views/accounting-module/tax-filing-center/filingStatus"),
      "blank",
    ),
    meta_title: "Filing Status",
  },
  {
    id: "161",
    path: route.vatReport,
    name: "VatReport",
    element: lazyRoute(
      () => import("../../views/accounting-module/tax-filing-center/vatReport"),
      "blank",
    ),
    meta_title: "VAT Report",
  },
  {
    id: "162",
    path: route.vatReportGermany,
    name: "VatReportGermany",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/tax-filing-center/vatReportGermany"),
      "blank",
    ),
    meta_title: "VAT Report",
  },
  {
    id: "163",
    path: route.withholdingTax,
    name: "WithholdingTax",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/tax-filing-center/withholdingTax"),
      "blank",
    ),
    meta_title: "Withholding Tax",
  },
  {
    id: "164",
    path: route.taxExceptions,
    name: "TaxExceptions",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/tax-filing-center/taxExceptions"),
      "blank",
    ),
    meta_title: "Tax Exceptions",
  },
  {
    id: "165",
    path: route.accountMapping,
    name: "AccountMapping",
    element: lazyRoute(
      () => import("../../views/accounting-module/ledger-explorer/accountMapping"),
      "blank",
    ),
    meta_title: "Account Mapping",
  },
  {
    id: "166",
    path: route.accountMappingAdd,
    name: "AccountMappingAdd",
    element: lazyRoute(
      () =>
        import("../../views/accounting-module/ledger-explorer/accountMappingAdd"),
      "blank",
    ),
    meta_title: "Add Account Mapping",
  },
  {
    id: "463",
    path: route.reconciliationExceptions,
    name: "ReconciliationExceptions",
    element: lazyRoute(
      () => import("../../views/accounting-module/match-center/reconciliationExceptions"),
      "blank",
    ),
    meta_title: "Reconciliation Exceptions",
  },
  {
    id: "464",
    path: route.differenceAnalysis,
    name: "DifferenceAnalysis",
    element: lazyRoute(
      () => import("../../views/accounting-module/match-center/differenceAnalysis"),
      "blank",
    ),
    meta_title: "Difference Analysis",
  },
];
