export type SalesPanelPermission = {
  group: string;
  items: { label: string; path: string }[];
};

export const SALES_PANEL_PERMISSIONS: SalesPanelPermission[] = [
  {
    group: "اصلی",
    items: [
      { label: "داشبورد", path: "/" },
      { label: "دستیار فروش هوشمند", path: "/assistant" },
      { label: "وظایف من", path: "/tasks" },
      { label: "پیام‌ها", path: "/letters" },
      { label: "یادداشت‌های من", path: "/notes" },
      { label: "مرکز تماس VOIP", path: "/voip" },
    ],
  },
  {
    group: "مشتریان",
    items: [
      { label: "همه مشتریان", path: "/customers/all" },
      { label: "افزودن مشتری", path: "/customers/new" },
    ],
  },
  {
    group: "فروش و بازاریابی",
    items: [
      { label: "سرنخ‌های فروش", path: "/sales/leads" },
      { label: "پیگیری‌های فروش", path: "/sales/follow-ups" },
      {
        label: "ثبت نتیجه پیگیری تلفنی (اپ)",
        path: "/mobile/follow-up-results",
      },
      { label: "لیست کمپین‌ها", path: "/campaigns/list-campaigns" },
      { label: "کمپین جدید", path: "/campaigns/new-campaigns" },
      { label: "لیست قیمت و موجودی", path: "/catalog/prices" },
      { label: "پیش‌فاکتور", path: "/sales/quotes" },
      { label: "رزرو کالا", path: "/sales/reservations" },
      { label: "درخواست کالا", path: "/sales/product-requests" },
      { label: "بارگیری", path: "/sales/shipments" },
    ],
  },
  {
    group: "کارها و ارتباطات",
    items: [
      { label: "تقویم و تسک‌ها", path: "/calendar" },
      { label: "اطلاعیه‌ها", path: "/announcements" },
    ],
  },
  {
    group: "هوش مصنوعی",
    items: [
      { label: "پیشنهادهای AI", path: "/ai/suggestions" },
      { label: "سرنخ‌های AI", path: "/ai/leads" },
    ],
  },
  {
    group: "مالی و پشتیبانی",
    items: [
      { label: "سوابق مالی", path: "/finance/history" },
      { label: "دریافت و پرداخت", path: "/finance/transactions" },
      { label: "تیکت‌های پشتیبانی", path: "/support/tickets" },
      { label: "تیکت‌های باز", path: "/support/open" },
      { label: "راهنمای استفاده", path: "/help" },
    ],
  },
];

export const ALL_SALES_PANEL_PATHS = SALES_PANEL_PERMISSIONS.flatMap((group) =>
  group.items.map((item) => item.path),
);
