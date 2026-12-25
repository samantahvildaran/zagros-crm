export type SupplierStatus = "Preferred" | "Active" | "Inactive";

export const SUPPLIER_STATUS_LABEL: Record<SupplierStatus, string> = {
  Preferred: "ترجیحی",
  Active: "فعال",
  Inactive: "غیرفعال",
};

export type Supplier = {
  id: number;
  name: string;
  country: string;
  category: string;
  rating: number | null;
  orders: number;
  spend: string;
  status: SupplierStatus;
  onTime: number | null;
  phone: string;
  email: string;
  terms: string;
  // Share of total spend (%), and the card's colour classes.
  share: number;
  icon: string;
  iconColor: string;
  bar: string;
  shareText: string;
  shareBar: string;
  // The profile dialog's icon tile.
  solid: string;
  contract: { label: string; badge: string };
  // Not shown; the filter drawer's Region tags filter by them.
  regions: string[];
};

const emailFor = (_name: string) => "purchasing@vendor.example";

export const SUPPLIERS: Supplier[] = [
  {
    id: 1,
    name: "قطعات نوآور",
    country: "آلمان",
    category: "الکترونیک",
    rating: 4.8,
    orders: 142,
    spend: "۴۸۲ هزار دلار",
    status: "Preferred",
    onTime: 96,
    phone: "+49 30 5550 1287",
    email: emailFor("قطعات نوآور"),
    terms: "خالص ۳۰ روزه",
    share: 23,
    icon: "icon-truck",
    iconColor: "text-primary",
    bar: "u-background-color-primary-500",
    shareText: "u-color-color-primary-600",
    shareBar: "w-[23%] bg-[var(--color-primary-500)]",
    solid: "badge-solid-primary",
    contract: { label: "۱۲ روز تا پایان قرارداد", badge: "badge-danger" },
    regions: ["بین‌المللی", "قرارداد رو به پایان"],
  },
  {
    id: 2,
    name: "الکترونیک آفتاب",
    country: "تایوان",
    category: "الکترونیک",
    rating: 4.6,
    orders: 96,
    spend: "۳۱۸ هزار دلار",
    status: "Preferred",
    onTime: 94,
    phone: "+886 2 8797 3320",
    email: emailFor("الکترونیک آفتاب"),
    terms: "خالص ۳۰ روزه",
    share: 15,
    icon: "icon-smartphone",
    iconColor: "text-info",
    bar: "u-background-color-info-500",
    shareText: "u-color-color-info-600",
    shareBar: "w-[15%] bg-[var(--color-info-500)]",
    solid: "badge-solid-info",
    contract: { label: "بدون انقضای نزدیک", badge: "badge-neutral" },
    regions: ["بین‌المللی"],
  },
  {
    id: 3,
    name: "نساجی سدر",
    country: "ویتنام",
    category: "پوشاک",
    rating: 4.1,
    orders: 68,
    spend: "۱۹۶ هزار دلار",
    status: "Active",
    onTime: 89,
    phone: "+84 28 3822 4471",
    email: emailFor("نساجی سدر"),
    terms: "خالص ۳۰ روزه",
    share: 9,
    icon: "icon-shirt",
    iconColor: "text-accent",
    bar: "u-background-color-accent-500",
    shareText: "u-color-color-accent-600",
    shareBar: "w-[9%] bg-[var(--color-accent-500)]",
    solid: "badge-solid-accent",
    contract: { label: "بدون انقضای نزدیک", badge: "badge-neutral" },
    regions: ["بین‌المللی"],
  },
  {
    id: 4,
    name: "تأمین بار بندر",
    country: "هند",
    category: "لجستیک",
    rating: 4.3,
    orders: 57,
    spend: "۱۲۸ هزار دلار",
    status: "Active",
    onTime: 90,
    phone: "+91 22 6620 5583",
    email: emailFor("تأمین بار بندر"),
    terms: "خالص ۳۰ روزه",
    share: 6,
    icon: "icon-container",
    iconColor: "text-warning",
    bar: "u-background-color-warning-500",
    shareText: "u-color-color-warning-600",
    shareBar: "w-[6%] bg-[var(--color-warning-500)]",
    solid: "badge-solid-warning",
    contract: { label: "۲۸ روز تا پایان قرارداد", badge: "badge-warning" },
    regions: ["بین‌المللی", "قرارداد رو به پایان"],
  },
  {
    id: 5,
    name: "کالای خانه لومیو",
    country: "آمریکا",
    category: "خانه و زندگی",
    rating: 3.4,
    orders: 21,
    spend: "۴۲ هزار دلار",
    status: "Inactive",
    onTime: 71,
    phone: "+1 (312) 555-0148",
    email: emailFor("کالای خانه لومیو"),
    terms: "خالص ۳۰ روزه",
    share: 2,
    icon: "icon-lamp",
    iconColor: "text-gray-500",
    bar: "u-background-color-neutral-400",
    shareText: "",
    shareBar: "u-width-2_background-color-neutral-400",
    solid: "badge-solid-neutral",
    contract: { label: "۳۵ روز تا پایان قرارداد", badge: "badge-neutral" },
    regions: ["داخلی"],
  },
  {
    id: 6,
    name: "بسته‌بندی نصف‌النهار",
    country: "لهستان",
    category: "بسته‌بندی",
    rating: 4.5,
    orders: 79,
    spend: "۱۶۴ هزار دلار",
    status: "Preferred",
    onTime: 93,
    phone: "+48 22 460 7712",
    email: emailFor("بسته‌بندی نصف‌النهار"),
    terms: "خالص ۳۰ روزه",
    share: 8,
    icon: "icon-package",
    iconColor: "text-success",
    bar: "u-background-color-success-500",
    shareText: "u-color-color-success-600",
    shareBar: "w-[8%] bg-[var(--color-success-500)]",
    solid: "badge-solid-success",
    contract: { label: "بدون انقضای نزدیک", badge: "badge-neutral" },
    regions: ["بین‌المللی"],
  },
];

// A supplier added on the page: no orders yet, primary colours.
export const newSupplier = (
  id: number,
  values: { name: string; email: string; phone: string; category: string; terms: string },
): Supplier => ({
  id,
  name: values.name,
  country: "—",
  category: values.category,
  rating: null,
  orders: 0,
  spend: "۰ دلار",
  status: "Active",
  onTime: null,
  phone: values.phone || "—",
  email: values.email || emailFor(values.name),
  terms: values.terms,
  share: 0,
  icon: "icon-building",
  iconColor: "text-primary",
  bar: "u-background-color-primary-500",
  shareText: "u-color-color-primary-600",
  shareBar: "w-[0%] bg-[var(--color-primary-500)]",
  solid: "badge-solid-primary",
  contract: { label: "بدون انقضای نزدیک", badge: "badge-neutral" },
  regions: ["داخلی"],
});

export const STATUS_BADGE: Record<SupplierStatus, string> = {
  Preferred: "badge-primary",
  Active: "badge-success",
  Inactive: "badge-neutral",
};
export const onTimeBadge = (onTime: number | null) =>
  onTime === null ? "badge-neutral" : onTime >= 90 ? "badge-success" : onTime >= 80 ? "badge-warning" : "badge-danger";

export const SUPPLIER_FILTERS = {
  checks: { Status: { options: ["Preferred", "Active", "Inactive"], initial: ["Preferred"] } },
  selects: { category: { options: ["همه دسته‌بندی‌ها", "الکترونیک", "پوشاک", "خانه و زندگی", "لجستیک"] } },
  ranges: { rating: { min: 0, max: 5, decimals: 1, initial: [3, 5] as [number, number] } },
  tags: { options: ["داخلی", "بین‌المللی", "قرارداد رو به پایان"], initial: ["داخلی"] },
};

export const TOOLBAR_CATEGORIES = SUPPLIER_FILTERS.selects.category.options;
export const TOOLBAR_STATUSES = ["همه وضعیت‌ها", "Preferred", "Active", "Inactive"];
export const TOOLBAR_RATINGS = ["امتیاز: همه", "۴٫۵ و بالاتر", "۴ و بالاتر", "کمتر از ۴"];
export const matchesRating = (filter: string, rating: number | null) => {
  const value = rating ?? 0;
  if (filter === "۴٫۵ و بالاتر") return value >= 4.5;
  if (filter === "۴ و بالاتر") return value >= 4;
  if (filter === "کمتر از ۴") return value < 4;
  return true;
};

// The Add / Edit form's options.
export const FORM_CATEGORIES = ["الکترونیک", "نساجی", "بسته‌بندی", "لجستیک"];
export const FORM_TERMS = ["خالص ۳۰ روزه", "خالص ۶۰ روزه", "پرداخت هنگام دریافت"];

// View Orders' sample list.
export const SAMPLE_ORDERS = [
  { po: "PO-8821", date: "۲ مرداد ۱۴۰۵", items: 3, amount: "۱۲٫۴ هزار دلار", status: "تحویل‌شده" },
  { po: "PO-8798", date: "۲۴ تیر ۱۴۰۵", items: 5, amount: "۸٫۱ هزار دلار", status: "در مسیر" },
  { po: "PO-8761", date: "۹ تیر ۱۴۰۵", items: 2, amount: "۴٫۶ هزار دلار", status: "تحویل‌شده" },
  { po: "PO-8710", date: "۲۲ خرداد ۱۴۰۵", items: 1, amount: "۱٫۹ هزار دلار", status: "لغوشده" },
];
export const ORDER_BADGE: Record<string, string> = {
  "تحویل‌شده": "badge-success",
  "در مسیر": "badge-info",
  "لغوشده": "badge-danger",
};

export const supplierSlug = (name: string) => encodeURIComponent(name.trim().toLowerCase().replace(/\s+/g, "-"));
