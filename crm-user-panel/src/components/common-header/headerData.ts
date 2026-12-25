import type { RouteKey } from "../../routes/all_routes";
import type { Language } from "../../utils/json/sidebarTranslations";
import type { ThemeMode } from "../../utils/theme";

// Content of the topbar menus.

export type IconLink = { label: string; icon: string; routeKey: RouteKey; tone: string };

export const exploreQuickLinks: IconLink[] = [
  { label: "سفارش‌ها", icon: "icon-shopping-bag", routeKey: "orders", tone: "text-[var(--color-info-600)]" },
  { label: "محصولات", icon: "icon-package", routeKey: "productsList", tone: "text-[var(--color-accent-600)]" },
  { label: "پیش‌فاکتورها", icon: "icon-receipt", routeKey: "customerInvoices", tone: "text-[var(--color-primary-600)]" },
  { label: "مشتریان", icon: "icon-users", routeKey: "customerExplorer", tone: "text-[var(--color-success-600)]" },
];

export const exploreColumns: { title: string; icon: string; links: IconLink[] }[] = [
  {
    title: "فروش",
    icon: "icon-layout-dashboard",
    links: [
      { label: "داشبورد", icon: "icon-layout-dashboard", routeKey: "dashboard", tone: "is-primary" },
      { label: "سفارش‌ها", icon: "icon-shopping-bag", routeKey: "orders", tone: "is-info" },
      { label: "محصولات", icon: "icon-package", routeKey: "productsList", tone: "is-accent" },
      { label: "پیش‌فاکتورها", icon: "icon-receipt", routeKey: "customerInvoices", tone: "is-success" },
      { label: "رزرو کالا", icon: "icon-package-check", routeKey: "reservationsList", tone: "is-warning" },
      { label: "درخواست کالا", icon: "icon-clipboard-list", routeKey: "productRequests", tone: "is-neutral" },
    ],
  },
  {
    title: "ارتباط با مشتری",
    icon: "icon-contact",
    links: [
      { label: "مشتریان", icon: "icon-users", routeKey: "customerExplorer", tone: "is-primary" },
      { label: "سرنخ‌ها", icon: "icon-target", routeKey: "leads", tone: "is-accent" },
      { label: "بخش‌بندی مشتریان", icon: "icon-contact", routeKey: "customerSegments", tone: "is-success" },
      { label: "گزارش خرید مشتریان", icon: "icon-chart-no-axes-column", routeKey: "customerPurchaseReport", tone: "is-neutral" },
      { label: "گفتگو", icon: "icon-message-circle", routeKey: "chat", tone: "is-info" },
      { label: "پیام‌ها", icon: "icon-mail", routeKey: "email", tone: "is-warning" },
    ],
  },
  {
    title: "لجستیک و برنامه‌ها",
    icon: "icon-grip",
    links: [
      { label: "موجودی انبار", icon: "icon-warehouse", routeKey: "stockSummaryReport", tone: "is-neutral" },
      { label: "بارگیری‌ها", icon: "icon-truck", routeKey: "liveMap", tone: "is-success" },
      { label: "شرکت‌های باربری", icon: "icon-truck", routeKey: "companies", tone: "is-info" },
      { label: "تأمین‌کنندگان", icon: "icon-package", routeKey: "suppliers", tone: "is-accent" },
      { label: "کاتالوگ کارخانه‌ها", icon: "icon-book-open", routeKey: "fileManager", tone: "is-primary" },
      { label: "وظایف", icon: "icon-kanban", routeKey: "kanbanBoard", tone: "is-warning" },
      { label: "یادداشت‌ها", icon: "icon-notebook-text", routeKey: "notes", tone: "is-neutral" },
    ],
  },
];

export const exploreFeatured: IconLink = {
  label: "گفتگوی هوش مصنوعی", icon: "icon-sparkle", routeKey: "aiChat", tone: "",
};

export const explorePageCount = new Set([
  ...exploreQuickLinks.map((link) => link.routeKey),
  ...exploreColumns.flatMap((column) => column.links.map((link) => link.routeKey)),
  exploreFeatured.routeKey,
]).size;

export const appsGrid: IconLink[] = [
  { label: "تقویم", icon: "icon-calendar-days", routeKey: "calendar", tone: "badge-solid-primary" },
  { label: "پیام‌ها", icon: "icon-mail", routeKey: "email", tone: "badge-solid-success" },
  { label: "گفتگوی هوش مصنوعی", icon: "icon-message-circle", routeKey: "aiChat", tone: "badge-solid-info" },
  { label: "وظایف", icon: "icon-list-todo", routeKey: "kanbanBoard", tone: "badge-solid-accent" },
  { label: "کاتالوگ کارخانه‌ها", icon: "icon-book-open", routeKey: "fileManager", tone: "badge-solid-danger" },
  { label: "یادداشت‌ها", icon: "icon-notebook-text", routeKey: "notes", tone: "badge-solid-neutral" },
  { label: "مشتریان", icon: "icon-users", routeKey: "customerExplorer", tone: "badge-solid-accent" },
  { label: "فاکتورها", icon: "icon-receipt", routeKey: "orders", tone: "badge-solid-success" },
  { label: "بارگیری‌ها", icon: "icon-truck", routeKey: "liveMap", tone: "badge-solid-danger" },
];

export const quickCreateLinks: IconLink[] = [
  { label: "پیش‌فاکتور جدید", icon: "icon-receipt", routeKey: "quotationAdd", tone: "" },
  { label: "افزودن مشتری", icon: "icon-user-plus", routeKey: "quickCustomerAdd", tone: "" },
  { label: "سرنخ جدید", icon: "icon-target", routeKey: "leadQuickAdd", tone: "" },
  { label: "رزرو کالا", icon: "icon-package-check", routeKey: "reservationAdd", tone: "" },
  { label: "درخواست کالا", icon: "icon-clipboard-list", routeKey: "productRequestAdd", tone: "" },
  { label: "وظیفه جدید", icon: "icon-kanban", routeKey: "taskAdd", tone: "" },
];

export const themeOptions: { mode: ThemeMode; label: string; icon: string }[] = [
  { mode: "light", label: "روشن", icon: "icon-sun-medium" },
  { mode: "dark", label: "تیره", icon: "icon-moon" },
  { mode: "system", label: "سیستم", icon: "icon-monitor" },
];

export const themeIcon: Record<ThemeMode, string> = {
  light: "icon-sun-medium",
  dark: "icon-moon",
  system: "icon-monitor",
};

export const languageOptions: { code: Language; label: string; flag: string }[] = [
  { code: "fa", label: "فارسی", flag: "🇮🇷" },
];

export type NotificationItem = {
  title: string;
  time: string;
  // Message split around one bold phrase: [before, bold, after].
  message: [string, string, string];
  tag: string;
  tagClass: string;
  icon?: string;
  iconClass?: string;
  avatar?: string;
  unread?: boolean;
  group: "Today" | "Earlier";
};

export const notifications: NotificationItem[] = [
  {
    group: "Today",
    title: "پرداخت دریافت شد",
    time: "5m",
    message: ["مبلغ ۲٬۴۸۰ دلار از ", "Nova Retail", " به حساب شما واریز شد."],
    tag: "مالی",
    tagClass: "bg-[color-mix(in_oklab,var(--color-success-500)_14%,transparent)] text-[var(--color-success-600)]",
    icon: "icon-check",
    iconClass: "badge-solid-success",
    unread: true,
  },
  {
    group: "Today",
    title: "هشدار کمبود موجودی",
    time: "42m",
    message: ["موجودی ", "SKU-2291", " از حد سفارش مجدد کمتر شده است."],
    tag: "موجودی",
    tagClass: "bg-[color-mix(in_oklab,var(--color-warning-500)_16%,transparent)] text-[var(--color-warning-600)]",
    icon: "icon-alert-triangle",
    iconClass: "badge-solid-warning",
    unread: true,
  },
  {
    group: "Earlier",
    title: "عضو جدید تیم",
    time: "3h",
    message: ["", "Sofia Reyes", " به تیم طراحی پیوست."],
    tag: "تیم",
    tagClass: "bg-[color-mix(in_oklab,var(--color-primary-500)_14%,transparent)] text-[var(--color-primary-600)]",
    avatar: "assets/img/avatar/avatar-16.jpg",
  },
  {
    group: "Earlier",
    title: "بینش هفتگی هوش مصنوعی آماده است",
    time: "Yesterday",
    message: ["گزارش عملکرد اختصاصی شما پیشنهادهای جدیدی دارد.", "", ""],
    tag: "بینش هوش مصنوعی",
    tagClass: "bg-[color-mix(in_oklab,var(--color-accent-500)_16%,transparent)] text-[var(--color-accent-600)]",
    icon: "icon-sparkle",
    iconClass: "badge-solid-accent",
  },
];

export const profileLinks: (IconLink & { chipClass: string })[] = [
  {
    label: "کیف پول من",
    icon: "icon-wallet",
    routeKey: "myWallet",
    tone: "",
    chipClass: "bg-[color-mix(in_oklab,var(--color-primary-500)_14%,transparent)] text-[var(--color-primary-600)]",
  },
  {
    label: "پروفایل من",
    icon: "icon-user-round",
    routeKey: "accountProfile",
    tone: "",
    chipClass: "bg-[color-mix(in_oklab,var(--color-primary-500)_14%,transparent)] text-[var(--color-primary-600)]",
  },
  {
    label: "تنظیمات حساب",
    icon: "icon-settings",
    routeKey: "profileSettings",
    tone: "",
    chipClass: "bg-[color-mix(in_oklab,var(--text-tertiary)_14%,transparent)] text-[var(--text-secondary)]",
  },
  {
    label: "امنیت و حریم خصوصی",
    icon: "icon-shield-check",
    routeKey: "userSecurity",
    tone: "",
    chipClass: "bg-[color-mix(in_oklab,var(--color-success-500)_14%,transparent)] text-[var(--color-success-600)]",
  },
];

export type ChatConversation = {
  name: string;
  avatar: string;
  preview: string;
  time: string;
  online?: boolean;
  group: "This week" | "Earlier";
};

export const chatConversations: ChatConversation[] = [
  { group: "This week", name: "Ryan Cole", avatar: "assets/img/avatar/avatar-03.jpg", preview: "می‌توانید گزارش پیش‌بینی سه‌ماهه سوم را بررسی کنید؟", time: "2m", online: true },
  { group: "This week", name: "Priya Nair", avatar: "assets/img/avatar/avatar-16.jpg", preview: "فاکتور شماره ۴۴۷۱ تأیید شد ✅", time: "1h", online: true },
  { group: "This week", name: "Diego Fernandez", avatar: "assets/img/avatar/avatar-05.jpg", preview: "ارسال سفارش شماره ۸۸۲۱ با تأخیر مواجه شده", time: "3h" },
  { group: "Earlier", name: "Sofia Reyes", avatar: "assets/img/avatar/avatar-21.jpg", preview: "فایل‌های برند آماده بررسی هستند", time: "Mon" },
  { group: "Earlier", name: "Alex Morgan", avatar: "assets/img/avatar/avatar-04.jpg", preview: "ممنون بابت تحویل سریع! 🙌", time: "Mon" },
  { group: "Earlier", name: "Marcus Lee", avatar: "assets/img/avatar/avatar-15.jpg", preview: "می‌توانیم جلسه هماهنگی را به ساعت ۳ منتقل کنیم؟", time: "Fri" },
  { group: "Earlier", name: "Nova Retail Team", avatar: "assets/img/avatar/avatar-19.jpg", preview: "پرداخت ۲٬۴۸۰ دلار تأیید شد", time: "Thu" },
];

export const chatThreadMessages: { from: "them" | "me"; text: string }[] = [
  { from: "them", text: "سلام! هر وقت فرصت داشتی گزارش پیش‌بینی سه‌ماهه سوم را بررسی می‌کنی؟" },
  { from: "me", text: "حتماً، امروز بعدازظهر بررسی می‌کنم." },
  { from: "them", text: "ممنون! عجله‌ای نیست، تا پایان امروز خوب است." },
];

export type CommandItem = {
  label: string;
  icon: string;
  group: "Navigate" | "Quick actions";
} & ({ routeKey: RouteKey } | { action: "toggle-theme" });

export const commandItems: CommandItem[] = [
  { group: "Navigate", label: "نمای کلی داشبورد", icon: "icon-layout-dashboard", routeKey: "dashboard" },
  { group: "Navigate", label: "گزارش خرید مشتریان", icon: "icon-chart-no-axes-column", routeKey: "customerPurchaseReport" },
  { group: "Navigate", label: "سفارش‌ها", icon: "icon-shopping-bag", routeKey: "orders" },
  { group: "Navigate", label: "پیش‌فاکتورها", icon: "icon-receipt", routeKey: "customerInvoices" },
  { group: "Navigate", label: "رزرو کالا", icon: "icon-package-check", routeKey: "reservationsList" },
  { group: "Navigate", label: "درخواست کالا", icon: "icon-clipboard-list", routeKey: "productRequests" },
  { group: "Navigate", label: "مشتریان", icon: "icon-users", routeKey: "customerExplorer" },
  { group: "Navigate", label: "محصولات", icon: "icon-package", routeKey: "productsList" },
  { group: "Quick actions", label: "ایجاد پیش‌فاکتور جدید", icon: "icon-plus", routeKey: "quotationAdd" },
  { group: "Quick actions", label: "افزودن مشتری", icon: "icon-user-plus", routeKey: "quickCustomerAdd" },
  { group: "Quick actions", label: "تغییر پوسته", icon: "icon-sun-medium", action: "toggle-theme" },
];
