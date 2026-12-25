import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const financeModuleRoutes: RouteItem[] = [
  {
    id: "120",
    path: route.accounts,
    name: "Accounts",
    element: lazyRoute(
      () => import("../../views/finance-module/accounts/accounts"),
      "blank",
    ),
    meta_title: "Accounts",
  },
  {
    id: "121",
    path: route.transactionsList,
    name: "TransactionsList",
    element: lazyRoute(
      () =>
        import("../../views/finance-module/transactions-list/transactionsList"),
      "blank",
    ),
    meta_title: "Transactions",
  },
  {
    id: "122",
    path: route.budgets,
    name: "Budgets",
    element: lazyRoute(
      () => import("../../views/finance-module/budgets/budgets"),
      "blank",
    ),
    meta_title: "Budgets",
  },
  {
    id: "123",
    path: route.expensesList,
    name: "ExpensesList",
    element: lazyRoute(
      () => import("../../views/finance-module/expenses-list/expensesList"),
      "blank",
    ),
    meta_title: "Expenses",
  },
  {
    id: "124",
    path: route.accountAdd,
    name: "AccountAdd",
    element: lazyRoute(
      () => import("../../views/finance-module/accounts/accountAdd"),
      "blank",
    ),
    meta_title: "Add Account",
  },
  {
    id: "125",
    path: route.accountEdit,
    name: "AccountEdit",
    element: lazyRoute(
      () => import("../../views/finance-module/accounts/accountEdit"),
      "blank",
    ),
    meta_title: "Edit Account",
  },
  {
    id: "126",
    path: route.accountDetails,
    name: "AccountDetails",
    element: lazyRoute(
      () => import("../../views/finance-module/accounts/accountDetails"),
      "blank",
    ),
    meta_title: "Account Details",
  },
  {
    id: "127",
    path: route.accountActivityLog,
    name: "AccountActivityLog",
    element: lazyRoute(
      () => import("../../views/finance-module/accounts/accountActivityLog"),
      "blank",
    ),
    meta_title: "Account Activity",
  },
  {
    id: "128",
    path: route.transactionAdd,
    name: "TransactionAdd",
    element: lazyRoute(
      () => import("../../views/finance-module/transactions-list/transactionAdd"),
      "blank",
    ),
    meta_title: "Add Transaction",
  },
  {
    id: "129",
    path: route.transactionEdit,
    name: "TransactionEdit",
    element: lazyRoute(
      () => import("../../views/finance-module/transactions-list/transactionEdit"),
      "blank",
    ),
    meta_title: "Edit Transaction",
  },
  {
    id: "130",
    path: route.transactionDetails,
    name: "TransactionDetails",
    element: lazyRoute(
      () =>
        import("../../views/finance-module/transactions-list/transactionDetails"),
      "blank",
    ),
    meta_title: "Transaction Details",
  },
  {
    id: "131",
    path: route.budgetAdd,
    name: "BudgetAdd",
    element: lazyRoute(
      () => import("../../views/finance-module/budgets/budgetAdd"),
      "blank",
    ),
    meta_title: "Add Budget",
  },
  {
    id: "132",
    path: route.budgetDetails,
    name: "BudgetDetails",
    element: lazyRoute(
      () => import("../../views/finance-module/budgets/budgetDetails"),
      "blank",
    ),
    meta_title: "Budget Details",
  },
  {
    id: "133",
    path: route.expenseAdd,
    name: "ExpenseAdd",
    element: lazyRoute(
      () => import("../../views/finance-module/expenses-list/expenseAdd"),
      "blank",
    ),
    meta_title: "Add Expense",
  },
  {
    id: "134",
    path: route.expenseEdit,
    name: "ExpenseEdit",
    element: lazyRoute(
      () => import("../../views/finance-module/expenses-list/expenseEdit"),
      "blank",
    ),
    meta_title: "Edit Expense",
  },
  {
    id: "135",
    path: route.expenseDetails,
    name: "ExpenseDetails",
    element: lazyRoute(
      () => import("../../views/finance-module/expenses-list/expenseDetails"),
      "blank",
    ),
    meta_title: "Expense Details",
  },
  {
    id: "136",
    path: route.expenseActivityLog,
    name: "ExpenseActivityLog",
    element: lazyRoute(
      () => import("../../views/finance-module/expenses-list/expenseActivityLog"),
      "blank",
    ),
    meta_title: "Expense Activity",
  },
  {
    id: "471",
    path: route.budgetEdit,
    name: "BudgetEdit",
    element: lazyRoute(
      () => import("../../views/finance-module/budgets/budgetEdit"),
      "blank",
    ),
    meta_title: "Edit Budget",
  },
];
