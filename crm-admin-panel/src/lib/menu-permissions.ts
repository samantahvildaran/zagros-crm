export const ADMIN_MENU_PERMISSION_GROUPS = [
  {
    id: "main",
    label: "اصلی",
    items: [
      { id: "dashboard.view", name: "داشبورد", path: "/" },
      {
        id: "broadcast.send",
        name: "ارسال پیام سراسری",
        path: "/communications/broadcast",
      },
      {
        id: "sales.quotes",
        name: "پیش‌فاکتورها",
        path: "/quotes",
      },
      {
        id: "sales.product-requests",
        name: "درخواست‌های کالا",
        path: "/sales/product-requests",
      },
      {
        id: "sales.reservations",
        name: "رزروهای کالا",
        path: "/reservations",
      },
    ],
  },
  {
    id: "customers",
    label: "مشتریان",
    items: [
      { id: "customers.list", name: "لیست مشتریان", path: "/customers/list" },
      {
        id: "customers.credits",
        name: "اعتبار مشتریان",
        path: "/customer-credits",
      },
      {
        id: "customers.create",
        name: "ثبت مشتری جدید",
        path: "/customers/new",
      },
      { id: "customers.types", name: "نوع مشتری", path: "/customers/types" },
      {
        id: "customers.purchase-powers",
        name: "قدرت خرید",
        path: "/customers/purchase-powers",
      },
      {
        id: "customers.industries",
        name: "صنعت",
        path: "/customers/industries",
      },
      {
        id: "customers.credit-parameters",
        name: "پارامتر تعیین اعتبار مشتری",
        path: "/customers/credit-parameters",
      },
    ],
  },
  {
    id: "products",
    label: "محصولات",
    items: [
      {
        id: "products.factories",
        name: "کارخانه‌ها",
        path: "/products/factories",
      },
      {
        id: "products.categories",
        name: "دسته‌بندی محصولات",
        path: "/products/categories",
      },
      {
        id: "products.warehouses",
        name: "انبارها",
        path: "/products/warehouses",
      },
      {
        id: "products.inventory",
        name: "موجودی کالا",
        path: "/products/inventory",
      },
      {
        id: "products.inventory.announce",
        name: "اعلام موجودی",
        path: "/products/inventory/announce",
      },
      { id: "products.brands", name: "برندها", path: "/products/brands" },
      {
        id: "products.specifications",
        name: "مشخصات کالا",
        path: "/products/specifications",
      },
      { id: "products.create", name: "ایجاد محصول", path: "/products/new" },
      { id: "products.prices", name: "لیست قیمت", path: "/products/prices" },
    ],
  },
  {
    id: "employees",
    label: "کارمندان",
    items: [
      {
        id: "employees.manage",
        name: "مدیریت کارمندان",
        path: "/employees/manage",
      },
      {
        id: "employees.teams",
        name: "تیم‌ها",
        path: "/employees/teams",
      },
      {
        id: "employees.create",
        name: "افزودن مدیر",
        path: "/employees/new",
      },
      {
        id: "employees.permissions",
        name: "سطح دسترسی و سمت",
        path: "/employees/permissions",
      },
      {
        id: "employees.commissions",
        name: "تعیین پورسانت",
        path: "/employees/commissions",
      },
    ],
  },
  {
    id: "sales",
    label: "فروش و سرنخ",
    items: [
      {
        id: "sales.leads.manage",
        name: "مدیریت سرنخ‌ها",
        path: "/sales/leads",
      },
      {
        id: "sales.leads.sources",
        name: "منبع سرنخ / راه آشنایی",
        path: "/sales/leads/sources",
      },
      {
        id: "sales.leads.statuses",
        name: "وضعیت سرنخ فروش",
        path: "/sales/leads/statuses",
      },
      { id: "sales.stages", name: "مرحله فروش", path: "/sales/stages" },
      { id: "sales.targets", name: "تارگت فروش", path: "/sales/targets" },
    ],
  },
  {
    id: "activities",
    label: "فعالیت‌ها",
    items: [
      {
        id: "activities.calendar",
        name: "تقویم و تسک‌ها",
        path: "/calendar",
      },
      {
        id: "activities.types",
        name: "نوع فعالیت",
        path: "/activities/types",
      },
      {
        id: "activities.statuses",
        name: "وضعیت فعالیت",
        path: "/activities/statuses",
      },
    ],
  },
  {
    id: "campaigns",
    label: "کمپین‌ها",
    items: [
      {
        id: "campaigns.manage",
        name: "مدیریت کمپین‌ها",
        path: "/campaigns",
      },
      {
        id: "campaigns.types",
        name: "نوع کمپین",
        path: "/campaigns/types",
      },
      {
        id: "campaigns.statuses",
        name: "وضعیت کمپین",
        path: "/campaigns/statuses",
      },
      {
        id: "campaigns.target-audiences",
        name: "جامعه هدف",
        path: "/campaigns/target-audiences",
      },
    ],
  },
  {
    id: "operations",
    label: "عملیات",
    items: [
      {
        id: "operations.shipping-companies",
        name: "شرکت‌های باربری",
        path: "/operations/shipping-companies",
      },
      {
        id: "operations.shipments",
        name: "لیست بارگیری",
        path: "/operations/shipments",
      },
    ],
  },
  {
    id: "finance",
    label: "مالی",
    items: [
      {
        id: "finance.reports",
        name: "گزارشات مالی",
        path: "/finance/reports",
      },
    ],
  },
  {
    id: "settings",
    label: "تنظیمات",
    items: [{ id: "settings.manage", name: "تنظیمات", path: "/settings" }],
  },
] as const;

export type AdminPermissionKey =
  (typeof ADMIN_MENU_PERMISSION_GROUPS)[number]["items"][number]["id"];

const ALL_PERMISSION_KEYS = new Set<string>(
  ADMIN_MENU_PERMISSION_GROUPS.flatMap((group) =>
    group.items.map((item) => item.id),
  ),
);

const LEGACY_PERMISSION_MAP: Record<string, AdminPermissionKey[]> = {
  dashboard: ["dashboard.view"],
  marketing: ["broadcast.send"],
  customers: [
    "customers.list",
    "customers.credits",
    "customers.create",
    "customers.types",
    "customers.purchase-powers",
    "customers.industries",
    "customers.credit-parameters",
  ],
  products: [
    "products.factories",
    "products.categories",
    "products.warehouses",
    "products.inventory",
    "products.inventory.announce",
    "products.brands",
    "products.specifications",
    "products.create",
    "products.prices",
  ],
  employees: [
    "employees.manage",
    "employees.create",
    "employees.permissions",
    "employees.commissions",
  ],
  definitions: [
    "sales.quotes",
    "sales.reservations",
    "sales.leads.manage",
    "sales.leads.sources",
    "sales.leads.statuses",
    "sales.stages",
    "sales.product-requests",
    "sales.targets",
    "activities.calendar",
    "activities.types",
    "activities.statuses",
    "campaigns.manage",
    "campaigns.types",
    "campaigns.statuses",
    "campaigns.target-audiences",
    "operations.shipping-companies",
    "operations.shipments",
  ],
  finance: ["finance.reports"],
  settings: ["settings.manage"],
};

export function expandAdminPermissions(values: unknown): AdminPermissionKey[] {
  if (!Array.isArray(values)) return [];

  const result = new Set<AdminPermissionKey>();

  for (const raw of values) {
    if (typeof raw !== "string") continue;

    if (ALL_PERMISSION_KEYS.has(raw)) {
      result.add(raw as AdminPermissionKey);
      continue;
    }

    for (const permission of LEGACY_PERMISSION_MAP[raw] || []) {
      result.add(permission);
    }
  }

  return ADMIN_MENU_PERMISSION_GROUPS.flatMap((group) =>
    group.items.map((item) => item.id).filter((id) => result.has(id)),
  );
}

export function hasAdminPermission(
  values: unknown,
  permission: AdminPermissionKey,
) {
  return expandAdminPermissions(values).includes(permission);
}

const routeRules: Array<{
  test: (pathname: string) => boolean;
  permission: AdminPermissionKey;
}> = [
  {
    test: (p) => p === "/quotes" || p.startsWith("/quotes/"),
    permission: "sales.quotes",
  },
  {
    test: (p) => p === "/reservations" || p.startsWith("/reservations/"),
    permission: "sales.reservations",
  },
  {
    test: (p) =>
      p === "/sales/product-requests" ||
      p.startsWith("/sales/product-requests/"),
    permission: "sales.product-requests",
  },
  {
    test: (p) => p === "/sales/targets" || p.startsWith("/sales/targets/"),
    permission: "sales.targets",
  },
  {
    test: (pathname) =>
      pathname === "/communications/broadcast" ||
      pathname.startsWith("/communications/broadcast/"),
    permission: "broadcast.send",
  },

  {
    test: (p) =>
      p === "/customer-credits" || p.startsWith("/customer-credits/"),
    permission: "customers.credits",
  },

  { test: (p) => p === "/customers/new", permission: "customers.create" },
  {
    test: (p) => p === "/customers/types" || p.startsWith("/customers/types/"),
    permission: "customers.types",
  },
  {
    test: (p) =>
      p === "/customers/purchase-powers" ||
      p.startsWith("/customers/purchase-powers/"),
    permission: "customers.purchase-powers",
  },
  {
    test: (p) =>
      p === "/customers/industries" || p.startsWith("/customers/industries/"),
    permission: "customers.industries",
  },
  {
    test: (p) =>
      p === "/customers/credit-parameters" ||
      p.startsWith("/customers/credit-parameters/"),
    permission: "customers.credit-parameters",
  },
  {
    test: (p) => p.startsWith("/customers"),
    permission: "customers.list",
  },

  {
    test: (p) =>
      p === "/products/categories" || p.startsWith("/products/categories/"),
    permission: "products.categories",
  },
  {
    test: (p) =>
      p === "/products/warehouses" || p.startsWith("/products/warehouses/"),
    permission: "products.warehouses",
  },
  {
    test: (p) =>
      p === "/products/inventory/announce" ||
      p.startsWith("/products/inventory/announce/"),
    permission: "products.inventory.announce",
  },
  {
    test: (p) => p === "/products/inventory",
    permission: "products.inventory",
  },
  { test: (p) => p === "/products/new", permission: "products.create" },
  {
    test: (p) =>
      p === "/products/factories" || p.startsWith("/products/factories/"),
    permission: "products.factories",
  },
  {
    test: (p) => p === "/products/brands" || p.startsWith("/products/brands/"),
    permission: "products.brands",
  },
  {
    test: (p) =>
      p === "/products/specifications" ||
      p.startsWith("/products/specifications/"),
    permission: "products.specifications",
  },
  {
    test: (p) => p === "/products/prices" || p.startsWith("/products/prices/"),
    permission: "products.prices",
  },

  {
    test: (p) => p === "/employees/teams" || p.startsWith("/employees/teams/"),
    permission: "employees.teams",
  },
  {
    test: (p) =>
      p === "/employees/commissions" || p.startsWith("/employees/commissions/"),
    permission: "employees.commissions",
  },
  {
    test: (p) =>
      p === "/employees/permissions" || p.startsWith("/employees/permissions/"),
    permission: "employees.permissions",
  },
  { test: (p) => p === "/employees/new", permission: "employees.create" },
  {
    test: (p) => p.startsWith("/employees"),
    permission: "employees.manage",
  },

  {
    test: (p) =>
      p === "/sales/leads/sources" || p.startsWith("/sales/leads/sources/"),
    permission: "sales.leads.sources",
  },
  {
    test: (p) =>
      p === "/sales/leads/statuses" || p.startsWith("/sales/leads/statuses/"),
    permission: "sales.leads.statuses",
  },
  {
    test: (p) => p === "/sales/stages" || p.startsWith("/sales/stages/"),
    permission: "sales.stages",
  },
  {
    test: (p) => p === "/sales/leads" || p.startsWith("/sales/leads/"),
    permission: "sales.leads.manage",
  },

  {
    test: (p) => p === "/calendar" || p.startsWith("/calendar/"),
    permission: "activities.calendar",
  },
  {
    test: (p) =>
      p === "/activities/types" || p.startsWith("/activities/types/"),
    permission: "activities.types",
  },
  {
    test: (p) =>
      p === "/activities/statuses" || p.startsWith("/activities/statuses/"),
    permission: "activities.statuses",
  },

  {
    test: (p) =>
      p === "/campaigns/target-audiences" ||
      p.startsWith("/campaigns/target-audiences/"),
    permission: "campaigns.target-audiences",
  },
  {
    test: (p) => p === "/campaigns/types" || p.startsWith("/campaigns/types/"),
    permission: "campaigns.types",
  },
  {
    test: (p) =>
      p === "/campaigns/statuses" || p.startsWith("/campaigns/statuses/"),
    permission: "campaigns.statuses",
  },
  {
    test: (p) => p === "/campaigns" || p.startsWith("/campaigns/"),
    permission: "campaigns.manage",
  },

  {
    test: (p) =>
      p === "/operations/shipments" || p.startsWith("/operations/shipments/"),
    permission: "operations.shipments",
  },

  {
    test: (p) =>
      p === "/operations/shipping-companies" ||
      p.startsWith("/operations/shipping-companies/"),
    permission: "operations.shipping-companies",
  },

  {
    test: (p) => p === "/finance/reports" || p.startsWith("/finance/reports/"),
    permission: "finance.reports",
  },

  {
    test: (p) => p === "/settings" || p.startsWith("/settings/"),
    permission: "settings.manage",
  },

  { test: (p) => p === "/", permission: "dashboard.view" },
];

export function requiredPermissionForAdminPath(
  pathname: string,
): AdminPermissionKey | null {
  return routeRules.find((rule) => rule.test(pathname))?.permission || null;
}

export function firstAllowedAdminPath(values: unknown) {
  const permissions = expandAdminPermissions(values);

  for (const group of ADMIN_MENU_PERMISSION_GROUPS) {
    for (const item of group.items) {
      if (permissions.includes(item.id)) return item.path;
    }
  }

  return "/";
}

/**
 * Legacy export kept for compatibility with older imports.
 * The admin permission system above is the canonical source for Admin Panel access.
 */
export const MENU_PERMISSION_OPTIONS: { value: string; label: string }[] = [
  { value: "/ai", label: "هوش مصنوعی" },
  { value: "/assistant", label: "دستیار هوش مصنوعی" },
  { value: "/customers", label: "مشتریان" },
  { value: "/campaigns", label: "کمپین‌های فروش" },
  { value: "/sales-marketing", label: "فروش و بازاریابی" },
  { value: "/sales/solutions", label: "راهکارهای فروش" },
  { value: "/rewards/new", label: "ایجاد امتیاز و پاداش" },
  { value: "/rewards/prizes", label: "جوایز و پاداش" },
  { value: "/rewards/lottery", label: "قرعه‌کشی" },
  { value: "/scoring", label: "نرخ امتیاز" },
  { value: "/sales-reports", label: "گزارشات فروش" },
  { value: "/finance", label: "مالی" },
];
