import { Navigate } from "react-router-dom";
import type { RouteItem } from "../core/data/interface";
import Error500 from "../views/auth-pages/error500";
import { all_routes } from "./all_routes";
import { lazyRoute } from "./lazyRoute";

const route = all_routes;

export const authRoutes: RouteItem[] = [
  { id: "login", path: route.login, name: "Login", element: lazyRoute(() => import("../views/auth-pages/login"), "blank"), meta_title: "Sign In" },
  { id: "forgot-password", path: route.forgotPassword, name: "ForgotPassword", element: lazyRoute(() => import("../views/auth-pages/forgotPassword"), "blank"), meta_title: "Forgot Password" },
  { id: "reset-password", path: route.resetPassword, name: "ResetPassword", element: lazyRoute(() => import("../views/auth-pages/resetPassword"), "blank"), meta_title: "تعیین رمز عبور جدید" },
  { id: "otp-login", path: route.otpLogin, name: "OTPLogin", element: lazyRoute(() => import("../views/auth-pages/otpLogin"), "blank"), meta_title: "ورود با کد یکبار مصرف" },
  { id: "verify-otp", path: route.verifyOtp, name: "VerifyOtp", element: lazyRoute(() => import("../views/auth-pages/verifyOtp"), "blank"), meta_title: "Verify OTP" },
];

export const sessionRoutes: RouteItem[] = [];

export const errorRoutes: RouteItem[] = [
  { id: "404", path: route.error404, name: "Error404", element: lazyRoute(() => import("../views/auth-pages/error404"), "blank"), meta_title: "Page Not Found" },
  { id: "500", path: route.error500, name: "Error500", element: lazyRoute(async () => ({ default: Error500 }), "blank"), meta_title: "Server Error" },
];

export const protectedRoutes: RouteItem[] = [
  { id: "disc-assessment", path: route.discAssessment, name: "DiscAssessment", element: lazyRoute(() => import("../views/account/discAssessment"), "blank"), meta_title: "تست DISC" },
  { id: "training-center", path: route.trainingCenter, name: "TrainingCenter", element: lazyRoute(() => import("../views/lms-analytics/training-center/TrainingCenter"), "blank"), meta_title: "مرکز آموزش" },
  { id: "training-content", path: route.trainingCenter + "/:id", name: "TrainingContent", element: lazyRoute(() => import("../views/lms-analytics/training-center/TrainingCenter"), "blank"), meta_title: "مطلب آموزشی" },
  { id: "wallet-legacy-redirect", path: route.myWallet, name: "MyWallet", element: <Navigate to={`${route.dashboard}?wallet=1`} replace />, meta_title: "کیف پول من" },
  { id: "notifications-legacy-redirect", path: route.accountNotifications, name: "NotificationsRedirect", element: <Navigate to={`${route.dashboard}?notifications=1`} replace />, meta_title: "اعلان‌ها" },
  { id: "live-map", path: route.liveMap, name: "LiveMap", element: lazyRoute(() => import("../views/food-delivery/live-orders/liveMap"), "blank"), meta_title: "بارگیری‌ها" },
  { id: "dashboard", path: route.dashboard, name: "Dashboard", element: lazyRoute(() => import("../views/dashboard/dashboard"), "blank"), meta_title: "Dashboard" },
  { id: "ai-analytics-dashboard", path: route.aiAnalytics, name: "AiAnalytics", element: lazyRoute(() => import("../views/dashboard/aiAnalytics"), "blank"), meta_title: "AI Analytics" },
  { id: "province-analytics", path: route.analyticsEcommerce, name: "AnalyticsEcommerce", element: lazyRoute(() => import("../views/dashboard/analyticsEcommerce"), "blank"), meta_title: "جزئیات استان" },
  { id: "ai-recommendations", path: route.aiRecommendations, name: "AiRecommendations", element: lazyRoute(() => import("../views/ai-analytics/ai-insight/aiRecommendations"), "blank"), meta_title: "جزئیات راهکارهای دستیار فروش" },
  { id: "leads", path: route.leads, name: "Leads", element: lazyRoute(() => import("../views/sales-analytics-module/leads/leads"), "blank"), meta_title: "سرنخ‌ها" },
  { id: "customer-purchase-report", path: route.customerPurchaseReport, name: "CustomerPurchaseReport", element: lazyRoute(() => import("../views/reports/sales-ecommerce/customerPurchaseReport"), "blank"), meta_title: "گزارش خرید مشتریان" },
  { id: "stock-summary-report", path: route.stockSummaryReport, name: "StockSummaryReport", element: lazyRoute(() => import("../views/reports/inventory-logistics/stockSummaryReport"), "blank"), meta_title: "گزارش موجودی انبار" },
  { id: "lead-view", path: `${route.leadView}/:id`, name: "LeadView", element: lazyRoute(() => import("../views/sales-analytics-module/leads/leadView"), "blank"), meta_title: "جزئیات سرنخ" },
  { id: "orders", path: route.orders, name: "Orders", element: lazyRoute(() => import("../views/ecommerce/orders/orders"), "blank"), meta_title: "سفارش‌ها" },
  { id: "order-view", path: `${route.orderView}/:id`, name: "OrderView", element: lazyRoute(() => import("../views/ecommerce/orders/orderView"), "blank"), meta_title: "جزئیات سفارش" },
  { id: "customer-explorer", path: route.customerExplorer, name: "CustomerExplorer", element: lazyRoute(() => import("../views/management-module/customers/customerExplorer"), "blank"), meta_title: "مشتریان" },
  { id: "customer-add", path: route.customerAdd, name: "CustomerAdd", element: lazyRoute(() => import("../views/management-module/customers/customerAdd"), "blank"), meta_title: "افزودن مشتری" },
  { id: "customer-edit", path: `${route.customerEdit}/:id`, name: "CustomerEdit", element: lazyRoute(() => import("../views/management-module/customers/customerAdd"), "blank"), meta_title: "ویرایش مشتری" },
  { id: "quick-customer-add", path: route.quickCustomerAdd, name: "QuickCustomerAdd", element: lazyRoute(() => import("../views/management-module/customers/quickCustomerAdd"), "blank"), meta_title: "افزودن سریع مشتری" },
  { id: "customer-profile", path: `${route.customerProfile}/:id`, name: "CustomerProfile", element: lazyRoute(() => import("../views/management-module/customers/customerProfile"), "blank"), meta_title: "جزئیات مشتری" },
  { id: "customer-invoices", path: route.customerInvoices, name: "CustomerInvoices", element: lazyRoute(() => import("../views/management-module/invoices/customerInvoices"), "blank"), meta_title: "پیش‌فاکتورها" },
  { id: "archived-quotes", path: route.archivedQuotes, name: "ArchivedQuotes", element: lazyRoute(() => import("../views/management-module/invoices/customerInvoices").then(module => ({ default: module.ArchivedCustomerInvoices })), "blank"), meta_title: "بایگانی پیش‌فاکتورها" },
  { id: "quotation-add", path: route.quotationAdd, name: "QuotationAdd", element: lazyRoute(() => import("../views/sales-documents/quotationAdd"), "blank"), meta_title: "ایجاد پیش‌فاکتور" },
  { id: "quotation-edit", path: "/quotation-edit/:id", name: "QuotationEdit", element: lazyRoute(() => import("../views/sales-documents/quotationAdd"), "blank"), meta_title: "ویرایش پیش‌فاکتور" },
  { id: "quotation-details", path: "/quotation-details/:id", name: "QuotationDetails", element: lazyRoute(() => import("../views/sales-documents/salesDocumentDetails").then(module => ({ default: module.QuotationDetails })), "blank"), meta_title: "جزئیات پیش‌فاکتور" },
  { id: "reservation-details", path: "/reservation-details/:id", name: "ReservationDetails", element: lazyRoute(() => import("../views/sales-documents/salesDocumentDetails").then(module => ({ default: module.ReservationDetails })), "blank"), meta_title: "جزئیات رزرو کالا" },
  { id: "product-request-details", path: "/product-request-details/:id", name: "ProductRequestDetails", element: lazyRoute(() => import("../views/sales-documents/salesDocumentDetails").then(module => ({ default: module.ProductRequestDetails })), "blank"), meta_title: "جزئیات درخواست کالا" },
  { id: "invoice-details-record", path: "/invoice-details/:id", name: "InvoiceRecordDetails", element: lazyRoute(() => import("../views/sales-documents/salesDocumentDetails").then(module => ({ default: module.InvoiceRecordDetails })), "blank"), meta_title: "جزئیات فاکتور" },
  { id: "reservations", path: route.reservationsList, name: "ReservationsList", element: lazyRoute(() => import("../views/sales-documents/reservationsList"), "blank"), meta_title: "رزرو کالا" },
  { id: "reservation-add", path: route.reservationAdd, name: "ReservationAdd", element: lazyRoute(() => import("../views/sales-documents/reservationAdd"), "blank"), meta_title: "ایجاد رزرو کالا" },
  { id: "product-requests", path: route.productRequests, name: "ProductRequests", element: lazyRoute(() => import("../views/sales-documents/productRequestsList"), "blank"), meta_title: "درخواست کالا" },
  { id: "product-request-add", path: route.productRequestAdd, name: "ProductRequestAdd", element: lazyRoute(() => import("../views/sales-documents/productRequestAdd"), "blank"), meta_title: "ایجاد درخواست کالا" },
  { id: "sales-followup-add", path: route.salesFollowUpAdd, name: "SalesFollowUpAdd", element: lazyRoute(() => import("../views/sales-analytics-module/sales-followups/salesFollowUpAdd"), "blank"), meta_title: "ثبت پیگیری فروش" },
  { id: "customer-segments", path: route.customerSegments, name: "CustomerSegments", element: lazyRoute(() => import("../views/crm-module/customer-segments/customerSegments"), "blank"), meta_title: "بخش‌بندی مشتریان" },
  { id: "shipping-companies", path: route.companies, name: "ShippingCompanies", element: lazyRoute(() => import("../views/logistics-module/shipping-companies/shippingCompanies"), "blank"), meta_title: "شرکت‌های باربری" },
  { id: "suppliers", path: route.suppliers, name: "Suppliers", element: lazyRoute(() => import("../views/logistics-module/suppliers/suppliers"), "blank"), meta_title: "تأمین‌کنندگان" },
  { id: "products-list", path: route.productsList, name: "ProductsList", element: lazyRoute(() => import("../views/ecommerce/products/productsList"), "blank"), meta_title: "محصولات" },
  { id: "chat-legacy-redirect", path: route.chat, name: "ChatRedirect", element: <Navigate to={route.email} replace />, meta_title: "پیام‌ها" },
  { id: "ai-chat", path: route.aiChat, name: "AiChat", element: lazyRoute(() => import("../views/application/aiChat"), "blank"), meta_title: "گفتگوی هوش مصنوعی" },
  { id: "email", path: route.email, name: "Email", element: lazyRoute(() => import("../views/application/email"), "blank"), meta_title: "پیام‌ها" },
  { id: "email-view", path: route.emailView, name: "EmailView", element: lazyRoute(() => import("../views/application/emailView"), "blank"), meta_title: "مشاهده پیام" },
  { id: "email-compose", path: route.emailCompose, name: "EmailCompose", element: lazyRoute(() => import("../views/application/emailCompose"), "blank"), meta_title: "نوشتن پیام" },
  { id: "catalog", path: route.fileManager, name: "FactoryCatalog", element: lazyRoute(() => import("../views/application/factoryCatalog"), "blank"), meta_title: "کاتالوگ کارخانه‌ها" },
  { id: "kanban-board", path: route.kanbanBoard, name: "KanbanBoard", element: lazyRoute(() => import("../views/application/kanbanBoard"), "blank"), meta_title: "وظایف" },
  { id: "calendar", path: route.calendar, name: "Calendar", element: lazyRoute(() => import("../views/application/taskCalendar"), "blank"), meta_title: "تقویم وظایف" },
  { id: "task-add", path: route.taskAdd, name: "TaskAdd", element: lazyRoute(() => import("../views/application/taskAdd"), "blank"), meta_title: "افزودن وظیفه" },
  { id: "notes", path: route.notes, name: "Notes", element: lazyRoute(() => import("../views/application/notes"), "blank"), meta_title: "یادداشت‌ها" },
  { id: "account-profile", path: route.accountProfile, name: "AccountProfile", element: lazyRoute(() => import("../views/account/accountProfile"), "blank"), meta_title: "پروفایل کاربری" },
  { id: "user-security", path: route.userSecurity, name: "UserSecurity", element: lazyRoute(() => import("../views/crypto-analytics/secure-wallet/userSecurity"), "blank"), meta_title: "امنیت حساب" },
  { id: "profile-settings", path: route.profileSettings, name: "ProfileSettings", element: lazyRoute(() => import("../views/account/profileSettings"), "blank"), meta_title: "تنظیمات" },
];

export const notFoundRoute = lazyRoute(() => import("../views/auth-pages/error404"), "blank");
