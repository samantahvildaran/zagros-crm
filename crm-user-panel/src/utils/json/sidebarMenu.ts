import type { RouteKey } from "../../routes/all_routes";

// فقط صفحاتی که در Router فعال هستند در سایدبار نمایش داده می‌شوند.
// Labels are looked up in sidebarTranslations.ts.

export type SidebarLink = {
  label: string;
  routeKey?: RouteKey;
  search?: string;
  externalUrl?: string;
  icon?: string;
  badge?: string;
  badgeClass?: string;
};

export type SidebarGroup = {
  label: string;
  icon?: string;
  children: SidebarItem[];
};

export type SidebarItem = SidebarLink | SidebarGroup;

export type SidebarSection = {
  title: string;
  items: SidebarItem[];
};

export type FavoriteTile = {
  label: string;
  routeKey: RouteKey;
  icon: string;
  tileClass: string;
};

export const isSidebarGroup = (item: SidebarItem): item is SidebarGroup => "children" in item;

// هر دو Favorite به Route فعال متصل هستند.
export const favoriteTiles: FavoriteTile[] = [
  {
    label: "Dashboard",
    routeKey: "dashboard",
    icon: "icon-layout-dashboard",
    tileClass: "badge-solid-primary",
  },
  {
    label: "Customers",
    routeKey: "customerExplorer",
    icon: "icon-users",
    tileClass: "badge-solid-info",
  },
];

export const sidebarMenu: SidebarSection[] = [
  {
    title: "Main",
    items: [
      {
        label: "Dashboard",
        routeKey: "dashboard",
        icon: "icon-layout-dashboard",
      },
    ],
  },
  {
    title: "Applications",
    items: [
      {
        label: "AI Chat",
        routeKey: "aiChat",
        icon: "icon-bot",
      },
      {
        label: "پیام‌ها",
        routeKey: "email",
        icon: "icon-mail",
      },
      {
        label: "کاتالوگ کارخانه‌ها",
        routeKey: "fileManager",
        icon: "icon-book-open",
      },
      {
        label: "Kanban",
        routeKey: "kanbanBoard",
        icon: "icon-folder-kanban",
      },
      {
        label: "Calendar",
        routeKey: "calendar",
        icon: "icon-calendar",
      },
      {
        label: "Notes",
        routeKey: "notes",
        icon: "icon-notebook-text",
      },
    ],
  },
  {
    title: "Products",
    items: [
      {
        label: "Products",
        routeKey: "productsList",
        icon: "icon-boxes",
      },
      {
        label: "Orders",
        routeKey: "orders",
        icon: "icon-shopping-cart",
      },
    ],
  },
  {
    title: "بازاریابی و فروش",
    items: [
      { label: "پیگیری‌های فروش", routeKey: "salesFollowUpAdd", icon: "icon-list-checks" },
      {
        label: "Leads",
        routeKey: "leads",
        icon: "icon-target",
      },
      {
        label: "گزارش خرید مشتریان",
        routeKey: "customerPurchaseReport",
        icon: "icon-file-bar-chart",
      },
    ],
  },
  {
    title: "فاکتور فروش",
    items: [
      {
        label: "Quotations",
        routeKey: "customerInvoices",
        icon: "icon-file-text",
      },
      {
        label: "بایگانی",
        routeKey: "archivedQuotes",
        icon: "icon-archive",
      },
      {
        label: "Product Reservations",
        routeKey: "reservationsList",
        icon: "icon-package-check",
      },
      {
        label: "Product Requests",
        routeKey: "productRequests",
        icon: "icon-package-plus",
      },
    ],
  },
  {
    title: "Logistics",
    items: [
      {
        label: "موجودی انبار",
        routeKey: "stockSummaryReport",
        icon: "icon-warehouse",
      },
      {
        label: "بارگیری‌ها",
        routeKey: "liveMap",
        icon: "icon-route",
      },
      {
        label: "شرکت‌های باربری",
        routeKey: "companies",
        icon: "icon-truck",
      },
      {
        label: "Suppliers",
        routeKey: "suppliers",
        icon: "icon-factory",
      },
    ],
  },
  {
    title: "ارتباط با مشتریان",
    items: [
      {
        label: "همه مشتریان",
        routeKey: "customerExplorer",
        icon: "icon-users",
      },
      {
        label: "دسته‌بندی مشتریان",
        routeKey: "customerSegments",
        icon: "icon-users-round",
      },
      {
        label: "مشتریان طلایی ثابت",
        routeKey: "customerExplorer",
        search: "?filter=loyal",
        icon: "icon-crown",
      },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "مرکز آموزش", routeKey: "trainingCenter", icon: "icon-book-open" },
      {
        label: "Settings",
        routeKey: "profileSettings",
        icon: "icon-settings-2",
      },
    ],
  },
];
