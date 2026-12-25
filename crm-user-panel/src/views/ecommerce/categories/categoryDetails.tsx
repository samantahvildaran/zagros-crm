import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import { all_routes } from "../../../routes/all_routes";

const SUB_CATEGORIES = [
  {
    name: "Wearables",
    products: 18,
    revenue: "$94.2K",
    health: 86,
    bar: "w-[86%] bg-[var(--color-success-500)]",
    status: "Active",
  },
  {
    name: "Audio",
    products: 14,
    revenue: "$71.8K",
    health: 64,
    bar: "w-[64%] bg-[var(--color-success-500)]",
    status: "Active",
  },
  {
    name: "Smart Home",
    products: 11,
    revenue: "$48.6K",
    health: 41,
    bar: "w-[41%] bg-[var(--color-warning-500)]",
    status: "Active",
  },
  {
    name: "Laptops & Tablets",
    products: 9,
    revenue: "$52.4K",
    health: 72,
    bar: "w-[72%] bg-[var(--color-success-500)]",
    status: "Active",
  },
  {
    name: "Cameras",
    products: 7,
    revenue: "$16.1K",
    health: 12,
    bar: "w-[12%] bg-[var(--color-danger-500)]",
    status: "Draft",
  },
  {
    name: "Gaming",
    products: 5,
    revenue: "$3.7K",
    health: 29,
    bar: "w-[29%] bg-[var(--color-warning-500)]",
    status: "Active",
  },
];

const TOP_PRODUCTS = [
  {
    name: "Smart Watch Ultra",
    alt: "Smart Watch Ultra",
    image: "product-1",
    meta: "Wearables · SKU-48120 · 1,284 units sold",
    bar: "w-[82%] bg-[var(--color-success-500)]",
    revenue: "$187.4K",
  },
  {
    name: "Aurora Headset",
    alt: "Aurora Headset",
    image: "product-2",
    meta: "Audio · SKU-48121 · 968 units sold",
    bar: "w-[68%] bg-[var(--color-success-500)]",
    revenue: "$142.9K",
  },
  {
    name: "Pulse Earbuds Pro",
    alt: "Pulse Earbuds Pro",
    image: "product-3",
    meta: "Audio · SKU-48133 · 742 units sold",
    bar: "w-[54%] bg-[var(--color-warning-500)]",
    revenue: "$98.6K",
  },
  {
    name: "NovaHub Mini (Smart Home)",
    alt: "NovaHub Mini",
    image: "product-4",
    meta: "Smart Home · SKU-48155 · 411 units sold · Low stock",
    bar: "w-[18%] bg-[var(--color-danger-500)]",
    revenue: "$61.2K",
  },
];

const TAGS = [
  "Warranty Required",
  "Serial Tracked",
  "Battery / Hazmat",
  "Gift Wrap Eligible",
  "Extended Return (60d)",
  "Bestseller",
];

const INVENTORY = [
  { chip: "is-success", icon: "icon-package-check", title: "48 products in stock", note: "Healthy inventory levels" },
  {
    chip: "is-warning",
    icon: "icon-triangle-alert",
    title: "11 products low stock",
    note: "Below 20% of reorder point",
  },
  { chip: "is-danger", icon: "icon-x", title: "5 products out of stock", note: "Needs immediate reorder" },
];

const MENU_ITEM =
  "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start";

const CategoryDetails = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);

  const toggleActive = () =>
    setAction(
      active
        ? {
            title: "Deactivate category?",
            message: "The category will be hidden from the storefront until reactivated.",
            icon: "icon-eye-off",
            bg: "var(--color-warning-100)",
            color: "var(--color-warning-700)",
            confirmBg: "var(--color-warning-600)",
            confirmLabel: "Deactivate",
            onConfirm: () => setActive(false),
          }
        : {
            title: "Activate category?",
            message: "The category will become visible in the storefront.",
            icon: "icon-check-check",
            bg: "var(--color-success-100)",
            color: "var(--color-success-700)",
            confirmBg: "var(--color-success-600)",
            confirmLabel: "Activate",
            onConfirm: () => setActive(true),
          },
    );

  const confirmDelete = () =>
    setAction({
      title: "Delete category?",
      message: "This action cannot be undone. The category and its sub-categories will be permanently removed.",
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Delete",
      onConfirm: () => navigate(all_routes.categories),
    });

  return (
    <>
      <Breadcrumb title="الکترونیک" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <Link to={all_routes.categories} className="header-icon-btn" aria-label="بازگشت">
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <ImageWithBasePath
                src="assets/img/categories/electronics.jpg"
                className="size-12 rounded-xl object-cover shrink-0"
                alt="Electronics"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-display font-bold text-[20px]">الکترونیک</h1>
                  {active ? (
                    <span className="badge-soft badge-success">
                      <i className="icon-circle-check text-[9px]" />
                      فعال
                    </span>
                  ) : (
                    <span className="badge-soft badge-warning">
                      <i className="icon-eye-off text-[9px]" />
                      غیرفعال
                    </span>
                  )}
                  <span className="badge-soft badge-info">
                    <i className="icon-star text-[9px]" />
                    ویژه
                  </span>
                </div>
                <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                  /electronics · 6 sub-categories · 64 products · Created Jan 4, 2022
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setShareOpen(true)}>
                <i className="icon-share-2 text-[13px]" />
                اشتراک‌گذاری
              </button>
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  عملیات
                  <i className="icon-chevron-down text-[9px] opacity-70" />
                </button>
                <div
                  className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <Link to={all_routes.addCategories} className={MENU_ITEM}>
                    <i className="icon-edit text-[14px] u-color-color-primary-600" />
                    Edit Category
                  </Link>
                  <Link to={all_routes.addCategories} className={MENU_ITEM}>
                    <i className="icon-plus text-[14px] u-color-color-primary-600" />
                    Add Sub-category
                  </Link>
                  <button type="button" className={MENU_ITEM} onClick={toggleActive}>
                    <i
                      className={`${active ? "icon-eye-off" : "icon-check-check"} text-[14px] u-color-color-primary-600`}
                    />
                    {active ? "Deactivate" : "Activate"}
                  </button>
                  <div className="my-1 h-px u-background-border-subtle" />
                  <button type="button" className={`${MENU_ITEM} u-color-color-danger-600`} onClick={confirmDelete}>
                    <i className="icon-trash-2 text-[14px]" />
                    Delete Category
                  </button>
                </div>
              </div>
              <Link to={all_routes.addCategories} className="btn btn-primary !text-[12.5px]">
                <i className="icon-edit text-[13px]" />
                Edit Category
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Sub-Categories */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-4 pb-3">
                <h2 className="font-display font-bold text-[14px]">Sub-Categories (6)</h2>
                <Link to={all_routes.addCategories} className="text-[11.5px] font-semibold u-color-color-primary-600">
                  <i className="icon-plus text-[11px]" /> Add Sub-category
                </Link>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[640px]">
                  <thead>
                    <tr>
                      <th scope="col">نام</th>
                      <th scope="col">محصولات</th>
                      <th scope="col">درآمد</th>
                      <th scope="col">سلامت موجودی</th>
                      <th scope="col">وضعیت</th>
                      <th className="w-10" scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    {SUB_CATEGORIES.map((sub) => (
                      <tr key={sub.name}>
                        <td className="font-semibold">
                          <span className="flex items-center gap-2">
                            <i className="icon-corner-down-right text-[12px] u-color-text-tertiary" />
                            {sub.name}
                          </span>
                        </td>
                        <td>{sub.products}</td>
                        <td className="font-semibold u-color-color-primary-600">{sub.revenue}</td>
                        <td className="w-32">
                          <div className="flex items-center gap-2">
                            <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
                              <div className={`h-full rounded-full ${sub.bar}`} />
                            </div>
                            <span className="text-[10.5px] u-color-text-tertiary shrink-0">{sub.health}%</span>
                          </div>
                        </td>
                        <td>
                          <span className={`badge-soft ${sub.status === "Active" ? "badge-success" : "badge-neutral"}`}>
                            {sub.status}
                          </span>
                        </td>
                        <td>
                          <i className="icon-chevron-right text-[13px] u-color-text-tertiary" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Products */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">Top Products in Category</h2>
                <Link to={all_routes.productsList} className="text-[11.5px] font-semibold u-color-color-primary-600">
                  View all →
                </Link>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {TOP_PRODUCTS.map((product) => (
                  <Link
                    key={product.name}
                    to={all_routes.productDetails}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-[var(--surface-sunken)] transition-colors"
                  >
                    <span className="grid place-items-center size-12 rounded-lg shrink-0 overflow-hidden u-background-surface-sunken">
                      <ImageWithBasePath
                        src={`assets/img/product/${product.image}.png`}
                        className="w-full h-full object-cover"
                        alt={product.alt}
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold truncate">{product.name}</p>
                      <p className="text-[11px] u-color-text-tertiary">{product.meta}</p>
                      <div className="w-32 h-1 rounded-full overflow-hidden bg-sunken mt-1.5">
                        <div className={`h-full rounded-full ${product.bar}`} />
                      </div>
                    </div>
                    <span className="font-semibold text-[13px] shrink-0">{product.revenue}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Attributes / Tags */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Category Attributes &amp; Tags</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {TAGS.map((tag) => (
                  <span key={tag} className="badge-soft badge-neutral">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[12px]">
                <div className="p-2.5 rounded-lg u-background-surface-sunken">
                  <p className="u-color-text-tertiary">Avg. Margin</p>
                  <p className="font-semibold text-[13px] mt-0.5">38.2%</p>
                </div>
                <div className="p-2.5 rounded-lg u-background-surface-sunken">
                  <p className="u-color-text-tertiary">Avg. Return Rate</p>
                  <p className="font-semibold text-[13px] mt-0.5">4.1%</p>
                </div>
                <div className="p-2.5 rounded-lg u-background-surface-sunken">
                  <p className="u-color-text-tertiary">Avg. Rating</p>
                  <p className="font-semibold text-[13px] mt-0.5">
                    <i className="icon-star text-[11px] u-color-color-warning-500" /> 4.6 / 5
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">Category Info</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Slug</span>
                  <span className="font-semibold">/electronics</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Parent</span>
                  <span className="font-semibold">Top-level</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">ویژه</span>
                  <span className="font-semibold">
                    <i className="icon-check-check text-[13px] u-color-color-success-500" aria-label="بله" />
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">نمایش</span>
                  <span className="font-semibold">{active ? "Storefront" : "Hidden"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Tax Class</span>
                  <span className="font-semibold">استاندارد</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Last Updated</span>
                  <span className="font-semibold">Jul 28, 2026</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">Revenue Share</h2>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11.5px] u-color-text-tertiary">of total store revenue</span>
                <span className="text-[11.5px] font-semibold">36.8%</span>
              </div>
              <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[36.8%] bg-[var(--color-primary-500)]" />
              </div>
              <div className="mt-4 pt-4 space-y-2 text-[12px] u-border-top-1px-solid-border-subtle">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Rank among categories</span>
                  <span className="font-semibold">#1 of 12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Conversion rate</span>
                  <span className="font-semibold u-color-color-success-600">5.8%</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">Inventory Status</h2>
              <div className="space-y-3">
                {INVENTORY.map((item) => (
                  <div key={item.title} className="flex items-center gap-2.5">
                    <span className={`icon-chip ${item.chip} size-8 shrink-0`}>
                      <i className={`${item.icon} text-[13px]`} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold">{item.title}</span>
                      <span className="block text-[10.5px] u-color-text-tertiary">{item.note}</span>
                    </span>
                  </div>
                ))}
              </div>
              <Link to={all_routes.productsList} className="btn btn-outline w-full justify-center !text-[11.5px] mt-4">
                <i className="icon-package text-[12px]" />
                View Stock Report
              </Link>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">Category Manager</h2>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-06.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Daniel Osei profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">Daniel Osei</span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">Merchandising Lead</span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-mail text-[12px]" />
                  daniel.osei@dreamsadmin.com
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0132
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link to={all_routes.email} className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link to={all_routes.voiceCall} className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title="Share Category"
        link="https://dreamsadmin-store.com/categories/electronics"
        showChannels={false}
      />
      <ActionModal request={action} onClose={() => setAction(null)} />
    </>
  );
};

export default CategoryDetails;
