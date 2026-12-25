import { matchesGroup, matchesRange, matchesSelect, type FilterValues } from "../../../components/filter-drawer/useFilterDrawer";

export type ProductStatus = "Active" | "Low Stock" | "Out of Stock" | "Draft" | "Archived";
export type ProductCategory = "Electronics" | "Fashion" | "Home & Living" | "Beauty" | "Sports";
type Tone = "success" | "warning" | "danger";

export const PRODUCT_STATUS_LABEL: Record<ProductStatus, string> = {
  Active: "فعال",
  "Low Stock": "موجودی کم",
  "Out of Stock": "ناموجود",
  Draft: "پیش‌نویس",
  Archived: "بایگانی‌شده",
};

export const PRODUCT_CATEGORY_LABEL: Record<ProductCategory, string> = {
  Electronics: "الکترونیک",
  Fashion: "پوشاک",
  "Home & Living": "خانه و زندگی",
  Beauty: "زیبایی",
  Sports: "ورزش",
};

export const PRODUCT_TAG_LABEL: Record<string, string> = {
  Bestseller: "پرفروش",
  "New Arrival": "جدید",
  Seasonal: "فصلی",
  Clearance: "حراج",
  "Limited Edition": "نسخه محدود",
};


export type Product = {
  sku: string;
  name: string;
  // assets/img/product/<image>.png
  image: string;
  category: ProductCategory;
  subcategory: string;
  brand: string;
  status: ProductStatus;
  stock: number;
  // Width class of the inventory bar (literal, so Tailwind generates it) and its colour.
  stockBar: string;
  stockTone: Tone;
  sales: number;
  // "۱۸۷٫۴ هزار دلار", as shown; revenueValue sorts it.
  revenue: string;
  revenueValue: number;
  // Seven-point sparkline; none for drafts.
  trend?: { data: number[]; tone: "success" | "danger" | "primary" };
  rating?: number;
  modified: string;
  // Not shown in the tables: the filter drawer's Price and Tags filter by them.
  price: number;
  tags: string[];
};

export const PRODUCTS: Product[] = [
  {
    sku: "SKU-48120", name: "ساعت هوشمند اولترا", image: "product-1", category: "Electronics", subcategory: "پوشیدنی", brand: "نواتک",
    status: "Active", stock: 312, stockBar: "w-[89%]", stockTone: "success", sales: 3420, revenue: "۱۸۷٫۴ هزار دلار", revenueValue: 187400,
    trend: { data: [9, 12, 11, 15, 18, 20, 24], tone: "success" }, rating: 4.8, modified: "Jul 18, 2026", price: 54.8, tags: ["Bestseller"],
  },
  {
    sku: "SKU-48121", name: "هدست آرورا", image: "product-2", category: "Electronics", subcategory: "صوتی", brand: "ساوندکور",
    status: "Active", stock: 204, stockBar: "w-[68%]", stockTone: "success", sales: 2910, revenue: "۱۴۲٫۹ هزار دلار", revenueValue: 142900,
    trend: { data: [8, 10, 9, 13, 12, 15, 17], tone: "success" }, rating: 4.6, modified: "Jul 17, 2026", price: 49.1, tags: ["Bestseller", "New Arrival"],
  },
  {
    sku: "SKU-32209", name: "کاپشن کاسکید", image: "product-3", category: "Fashion", subcategory: "لباس بیرونی", brand: "نورث‌لاین",
    status: "Low Stock", stock: 18, stockBar: "w-[12%]", stockTone: "warning", sales: 1860, revenue: "۹۷٫۱ هزار دلار", revenueValue: 97100,
    trend: { data: [14, 13, 11, 10, 9, 8, 7], tone: "danger" }, rating: 4.3, modified: "Jul 15, 2026", price: 52.2, tags: ["Seasonal"],
  },
  {
    sku: "SKU-19044", name: "چراغ هوشمند هالو", image: "product-4", category: "Home & Living", subcategory: "روشنایی", brand: "لومیو",
    status: "Active", stock: 156, stockBar: "w-[52%]", stockTone: "success", sales: 1504, revenue: "۷۱٫۶ هزار دلار", revenueValue: 71600,
    trend: { data: [7, 8, 10, 9, 11, 13, 14], tone: "success" }, rating: 4.7, modified: "Jul 14, 2026", price: 47.6, tags: ["Limited Edition"],
  },
  {
    sku: "SKU-77310", name: "ست تمرینی فلکس", image: "product-5", category: "Sports", subcategory: "تناسب اندام", brand: "فلکس‌کور",
    status: "Out of Stock", stock: 0, stockBar: "w-0", stockTone: "danger", sales: 1120, revenue: "۴۴٫۸ هزار دلار", revenueValue: 44800,
    trend: { data: [10, 9, 7, 6, 4, 2, 1], tone: "danger" }, rating: 4.5, modified: "Jul 11, 2026", price: 40, tags: ["Clearance"],
  },
  {
    sku: "SKU-55123", name: "نظم‌دهنده میز اوربان", image: "product-6", category: "Home & Living", subcategory: "اداری", brand: "لومیو",
    status: "Draft", stock: 88, stockBar: "w-[29%]", stockTone: "success", sales: 0, revenue: "۰ دلار", revenueValue: 0,
    modified: "Jul 20, 2026", price: 36, tags: ["New Arrival"],
  },
  {
    sku: "SKU-61207", name: "ست ماگ سرامیکی ترا", image: "product-7", category: "Home & Living", subcategory: "آشپزخانه", brand: "نورث‌لاین",
    status: "Active", stock: 276, stockBar: "w-[79%]", stockTone: "success", sales: 980, revenue: "۲۹٫۴ هزار دلار", revenueValue: 29400,
    trend: { data: [6, 7, 6, 8, 9, 8, 10], tone: "success" }, rating: 4.4, modified: "Jul 13, 2026", price: 30, tags: ["Seasonal"],
  },
  {
    sku: "SKU-70884", name: "کوله‌پشتی وویجر", image: "product-8", category: "Fashion", subcategory: "کیف", brand: "ساوندکور",
    status: "Active", stock: 32, stockBar: "w-[18%]", stockTone: "warning", sales: 2240, revenue: "۸۹٫۶ هزار دلار", revenueValue: 89600,
    trend: { data: [11, 12, 10, 9, 8, 9, 8], tone: "primary" }, rating: 4.6, modified: "Jul 12, 2026", price: 40, tags: ["Bestseller"],
  },
  {
    sku: "SKU-48199", name: "دستبند ورزشی پالس", image: "product-9", category: "Electronics", subcategory: "پوشیدنی", brand: "نواتک",
    status: "Out of Stock", stock: 0, stockBar: "w-0", stockTone: "danger", sales: 1675, revenue: "۵۸٫۶ هزار دلار", revenueValue: 58600,
    trend: { data: [9, 8, 6, 5, 3, 2, 1], tone: "danger" }, rating: 4.2, modified: "Jul 10, 2026", price: 35, tags: ["Clearance"],
  },
  {
    sku: "SKU-77365", name: "چادر کمپینگ سامیت", image: "product-10", category: "Sports", subcategory: "فضای باز", brand: "فلکس‌کور",
    status: "Active", stock: 64, stockBar: "w-[32%]", stockTone: "success", sales: 842, revenue: "۵۰٫۵ هزار دلار", revenueValue: 50500,
    trend: { data: [5, 6, 8, 9, 12, 14, 16], tone: "success" }, rating: 4.9, modified: "Jul 9, 2026", price: 60, tags: ["New Arrival", "Seasonal"],
  },
];

export const GRID_EXTRA_PRODUCTS: Product[] = [
  {
    sku: "SKU-77311", name: "کفش دویدن ولوسیتی", image: "product-7", category: "Sports", subcategory: "کفش", brand: "فلکس‌کور",
    status: "Active", stock: 140, stockBar: "w-[47%]", stockTone: "success", sales: 1455, revenue: "۵۸٫۲ هزار دلار", revenueValue: 58200,
    rating: 4.4, modified: "Jul 16, 2026", price: 40, tags: ["New Arrival"],
  },
  {
    sku: "SKU-19045", name: "ست گلدان چینی", image: "product-8", category: "Home & Living", subcategory: "دکور", brand: "لومیو",
    status: "Active", stock: 95, stockBar: "w-[32%]", stockTone: "success", sales: 1012, revenue: "۳۶٫۴ هزار دلار", revenueValue: 36400,
    rating: 4.9, modified: "Jul 8, 2026", price: 36, tags: ["Limited Edition"],
  },
];

// Inventory bar colours, written out so Tailwind generates them.
export const STOCK_BAR_COLOR: Record<Tone, string> = {
  success: "bg-[var(--color-success-500)]",
  warning: "bg-[var(--color-warning-500)]",
  danger: "bg-[var(--color-danger-500)]",
};

export const STATUS_TONE: Record<ProductStatus, string> = {
  Active: "badge-success",
  "Low Stock": "badge-warning",
  "Out of Stock": "badge-danger",
  Draft: "badge-neutral",
  Archived: "badge-neutral",
};

export const CATEGORIES: ProductCategory[] = ["Electronics", "Fashion", "Home & Living", "Beauty", "Sports"];
// The list's subtitle uses the short name ("Home · Lighting").
export const shortCategory = (category: ProductCategory) => (category === "Home & Living" ? "Home" : category);
export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const PRODUCT_ACTIONS = {
  duplicate: {
    title: "تکثیر محصول؟",
    message: "یک نسخه از این محصول به‌صورت پیش‌نویس ساخته می‌شود.",
    icon: "icon-copy",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "تکثیر",
  },
  archive: {
    title: "بایگانی محصول؟",
    message: "محصول بایگانی‌شده از ویترین پنهان می‌شود اما حذف نخواهد شد.",
    icon: "icon-archive",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "بایگانی",
  },
  publish: {
    title: "انتشار محصول؟",
    message: "این محصول در ویترین فروشگاه قابل مشاهده خواهد شد.",
    icon: "icon-badge-check",
    bg: "var(--color-success-100)",
    color: "var(--color-success-700)",
    confirmBg: "var(--color-success-600)",
    confirmLabel: "انتشار",
  },
  delete: {
    title: "حذف محصول؟",
    message: "این عملیات قابل بازگشت نیست و محصول برای همیشه حذف می‌شود.",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "حذف",
  },
  category: {
    title: "تخصیص دسته‌بندی",
    message: "دسته‌بندی موردنظر را برای محصولات انتخاب‌شده تعیین کنید.",
    icon: "icon-tag",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "اعمال",
  },
} as const;
export type ProductAction = keyof typeof PRODUCT_ACTIONS;

// The dialog for an action on one product or, in bulk, on `count` selected products.
export const productActionCopy = (action: ProductAction, count?: number) => {
  const copy = PRODUCT_ACTIONS[action];
  if (count === undefined) return { ...copy, showSelect: action === "category" };
  return {
    ...copy,
    title: copy.title.replace("product", "products"),
    message: `این عملیات روی ${count.toLocaleString("fa-IR")} محصول انتخاب‌شده اعمال می‌شود.`,
    showSelect: action === "category",
  };
};

// Applies a confirmed action to the products with these SKUs. Dates stay as they are, so the
// toolbar's date range doesn't hide a product the moment it's edited.
export const applyProductAction = (products: Product[], action: ProductAction, skus: string[], category?: string) => {
  const targets = new Set(skus);
  if (action === "delete") return products.filter((product) => !targets.has(product.sku));
  if (action === "duplicate") {
    return products.flatMap((product) => {
      if (!targets.has(product.sku)) return [product];
      const copy: Product = {
        ...product,
        sku: `${product.sku}-C${products.filter((p) => p.sku.startsWith(`${product.sku}-C`)).length + 1}`,
        name: `${product.name} (کپی)`,
        status: "Draft",
        sales: 0,
        revenue: "۰ دلار",
        revenueValue: 0,
        trend: undefined,
        rating: undefined,
      };
      return [product, copy];
    });
  }
  return products.map((product) => {
    if (!targets.has(product.sku)) return product;
    if (action === "publish") {
      const status: ProductStatus = product.stock === 0 ? "Out of Stock" : product.stockTone === "warning" ? "Low Stock" : "Active";
      return { ...product, status };
    }
    if (action === "archive") return { ...product, status: "Archived" as const };
    return { ...product, category: (category as ProductCategory) ?? product.category };
  });
};

export const PRODUCT_FILTERS = {
  checks: {
    Status: { options: ["Active", "Draft", "Low Stock", "Archived"], initial: ["Active", "Low Stock"] },
    Category: { options: CATEGORIES as string[], initial: ["Electronics"] },
  },
  rating: { options: ["4+", "3+", "2+", "1+"], initial: "4+" },
  tags: { options: ["Bestseller", "New Arrival", "Seasonal", "Clearance", "Limited Edition"], initial: ["Bestseller"] },
  selects: { brand: { options: ["All Brands", "نواتک", "ساوندکور", "نورث‌لاین", "لومیو", "فلکس‌کور"] } },
  ranges: { price: { min: 0, max: 1000, prefix: "$", initial: [24, 860] as [number, number] } },
};

export const matchesProductFilters = (product: Product, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = PRODUCT_FILTERS.ranges.price;
  const minRating = filters.rating ? Number(filters.rating.replace("+", "")) : 0;
  return (
    matchesGroup(filters.checks.Status, product.status) &&
    matchesGroup(filters.checks.Category, product.category) &&
    matchesSelect(filters.selects.brand, "All Brands", product.brand) &&
    matchesRange(filters.ranges.price, product.price, { min, max }) &&
    (!minRating || (product.rating ?? 0) >= minRating) &&
    matchesGroup(filters.tags, product.tags)
  );
};

// The toolbar's category / status selects and date range.
export const CATEGORY_OPTIONS = [
  { value: "All Categories", label: "همه دسته‌بندی‌ها" },
  ...CATEGORIES.map((value) => ({ value, label: PRODUCT_CATEGORY_LABEL[value] })),
];
export const STATUS_OPTIONS = [
  { value: "All Statuses", label: "همه وضعیت‌ها" },
  { value: "Active", label: PRODUCT_STATUS_LABEL.Active },
  { value: "Draft", label: PRODUCT_STATUS_LABEL.Draft },
  { value: "Archived", label: PRODUCT_STATUS_LABEL.Archived },
];
export const productDay = (product: Product) => new Date(product.modified).getTime();
