import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ShareModal from "../../../components/modal/ShareModal";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";
import { ProductConfirmModal } from "./productsModal";

const NAME = "Aurora Wireless Headphones";
const IMAGES = [1, 2, 3, 4, 5, 6, 7].map((n) => `assets/img/product/product-0${n}.jpg`);

const STATS = [
  { label: "In Stock", value: "534 units" },
  { label: "Units Sold", value: "2,148" },
  { label: "Revenue (90d)", value: "$41,920" },
];

const SPECS = [
  ["Connectivity", "Bluetooth 5.3"],
  ["Battery Life", "30 hours"],
  ["Weight", "254g"],
  ["Noise Cancellation", "Active (ANC)"],
  ["Charging", "USB-C, Fast Charge"],
  ["Warranty", "2 years"],
];

const VARIANTS = [
  {
    name: "Midnight Black",
    swatch: "bg-[#1E211F]",
    sku: "ELEC-4821-BLK",
    price: "$129.00",
    stock: 312,
    stockTone: "badge-success",
    status: "Active",
  },
  {
    name: "Arctic Silver",
    swatch: "bg-[#C0C6C2]",
    sku: "ELEC-4821-SLV",
    price: "$129.00",
    stock: 204,
    stockTone: "badge-success",
    status: "Active",
  },
  {
    name: "Copper Rose",
    swatch: "u-background-color-accent-500",
    sku: "ELEC-4821-CPR",
    price: "$139.00",
    stock: 18,
    stockTone: "badge-warning",
    status: "Active",
  },
  {
    name: "Ocean Blue",
    swatch: "u-background-color-info-500",
    sku: "ELEC-4821-BLU",
    price: "$129.00",
    stock: 0,
    stockTone: "badge-danger",
    status: "Draft",
  },
];

const RATING_BARS = [
  { stars: 5, bar: "w-[72%] bg-[var(--color-warning-500)]" },
  { stars: 4, bar: "u-width-18_background-color-warning-500" },
  { stars: 3, bar: "u-width-6_background-color-warning-500" },
  { stars: 2, bar: "u-width-3_background-color-warning-500" },
  { stars: 1, bar: "u-width-1_background-color-warning-500" },
];

const REVIEWS = [
  {
    name: "Priya Nair",
    avatar: "avatar-08",
    when: "3 days ago",
    stars: 5,
    text: "Excellent noise cancellation and the battery genuinely lasts the full week for me. Very comfortable for long sessions.",
  },
  {
    name: "Marcus Lee",
    avatar: "avatar-15",
    when: "1 week ago",
    stars: 4,
    text: "Sound quality is great, though the case feels a bit bulky for travel. Still, happy with the purchase overall.",
  },
  {
    name: "Linda Park",
    avatar: "avatar-21",
    when: "2 weeks ago",
    stars: 5,
    text: "Best headphones I've owned. Pairing is instant and the app EQ presets are a nice touch.",
  },
];

const STOCK_HEALTH = [
  { name: "Midnight Black", count: "312", countClass: "font-semibold", bar: "u-width-78_background-color-success-500" },
  { name: "Arctic Silver", count: "204", countClass: "font-semibold", bar: "u-width-51_background-color-success-500" },
  {
    name: "Copper Rose",
    count: "18",
    countClass: "font-semibold u-color-color-warning-600",
    bar: "u-width-5_background-color-warning-500",
  },
  {
    name: "Ocean Blue",
    count: "0",
    countClass: "font-semibold u-color-color-danger-600",
    bar: "u-width-0_background-color-danger-500",
  },
];

const CHANNELS = [
  { label: "Online Store", icon: "icon-store", checked: true },
  { label: "Point of Sale", icon: "icon-shopping-bag", checked: true },
  { label: "Marketplaces", icon: "icon-truck", checked: false },
];

type Tab = "overview" | "variants" | "reviews" | "activity";
const TABS: { key: Tab; label: string; panel: string }[] = [
  { key: "overview", label: "Overview", panel: "pdOverview" },
  { key: "variants", label: "Variants", panel: "pdVariants" },
  { key: "reviews", label: "Reviews", panel: "pdReviews" },
  { key: "activity", label: "Activity", panel: "pdActivity" },
];

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const SPEC_ROW = "flex items-center justify-between py-1.5 border-b u-border-color-border-subtle";

const Stars = ({ count, size }: { count: number; size: string }) => (
  <>
    {Array.from({ length: count }, (_, index) => (
      <i key={index} className={`icon-star ${size}`} />
    ))}
  </>
);

const ProductDetails = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState(0);
  const [tab, setTab] = useState<Tab>("overview");
  const [archived, setArchived] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [confirm, setConfirm] = useState<"archive" | "delete" | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  const step = (delta: number) => setImage((current) => (current + delta + IMAGES.length) % IMAGES.length);

  const confirmAction = () => {
    if (confirm === "delete") {
      setConfirm(null);
      navigate(all_routes.productsList);
      return;
    }
    setArchived(true);
    setConfirm(null);
  };

  return (
    <>
      <Breadcrumb title="Product Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link to={all_routes.productsList} className="header-icon-btn" aria-label="بازگشت">
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <span className="grid place-items-center size-20 rounded-2xl overflow-hidden shrink-0 p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_8%,var(--surface-sunken))]">
                <ImageWithBasePath src={IMAGES[0]} alt={NAME} className="w-full h-full object-cover" />
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-[20px]">{NAME}</h1>
                  {archived ? (
                    <span className="badge-soft badge-neutral">
                      <i className="icon-archive text-[9px]" />
                      Archived
                    </span>
                  ) : (
                    <span className="badge-soft badge-success">
                      <i className="icon-check text-[9px]" />
                      فعال
                    </span>
                  )}
                  <span className="badge-soft badge-warning">
                    <i className="icon-sparkle text-[9px]" />
                    Bestseller
                  </span>
                </div>
                <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                  SKU: ELEC-4821 · Electronics · Audio · Novatech
                </p>
                <p className="text-[18px] font-display font-extrabold mt-1.5 u-color-color-primary-600">$129.00</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link to={all_routes.productAdd} className="btn btn-outline !text-[12.5px]">
                <i className="icon-edit text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
                onClick={() =>
                  setNotice({ title: "Product duplicated", message: `A copy of ${NAME} was saved as a draft.` })
                }
              >
                <i className="icon-copy text-[13px]" />
                تکثیر
              </button>
              <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setShareOpen(true)}>
                <i className="icon-share-2 text-[13px]" />
                اشتراک‌گذاری
              </button>
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle header-icon-btn"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="گزینه‌های بیشتر"
                >
                  <i className="icon-more-vertical text-[16px]" />
                </button>
                <div
                  className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <button type="button" className={MENU_ITEM} onClick={() => window.print()}>
                    <i className="icon-printer text-[13px]" />
                    چاپ
                  </button>
                  {!archived && (
                    <button type="button" className={MENU_ITEM} onClick={() => setConfirm("archive")}>
                      <i className="icon-archive text-[13px]" />
                      Archive
                    </button>
                  )}
                  <div className="h-px my-1 u-background-border-subtle" />
                  <button
                    type="button"
                    className={`${MENU_ITEM} u-color-color-danger-600`}
                    onClick={() => setConfirm("delete")}
                  >
                    <i className="icon-trash-2 text-[13px]" />
                    حذف
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-5">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-xl p-3.5 text-center u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">{stat.label}</p>
                <p className="text-[15px] font-display font-bold mt-1">{stat.value}</p>
              </div>
            ))}
            <div className="rounded-xl p-3.5 text-center u-background-surface-sunken">
              <p className="text-[10.5px] u-color-text-tertiary">امتیاز</p>
              <p className="text-[15px] font-display font-bold mt-1 flex items-center justify-center gap-1">
                4.6
                <i className="icon-star text-[12px] u-color-color-warning-500" />
              </p>
            </div>
            <div className="rounded-xl p-3.5 text-center u-background-surface-sunken">
              <p className="text-[10.5px] u-color-text-tertiary">حاشیه سود</p>
              <p className="text-[15px] font-display font-bold mt-1 u-color-color-success-600">58.0%</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* ============ Left: Gallery + Tabs ============ */}
          <div className="xl:col-span-8 space-y-4">
            {/* Image Gallery */}
            <div className="surface-card p-4">
              <div className="relative rounded-xl overflow-hidden mb-3 bg-[var(--surface-sunken)] aspect-[16/9]">
                <ImageWithBasePath src={IMAGES[image]} alt={NAME} className="w-full h-full object-cover" />
                <button
                  type="button"
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 -translate-y-1/2 grid place-items-center size-9 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
                  onClick={() => step(-1)}
                >
                  <i className="icon-chevron-left text-[16px]" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center size-9 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
                  onClick={() => step(1)}
                >
                  <i className="icon-chevron-right text-[16px]" />
                </button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
                {IMAGES.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show image ${index + 1}`}
                    aria-pressed={image === index}
                    className={`pd-thumb rounded-lg overflow-hidden${image === index ? " is-active" : ""} ${
                      index === 0
                        ? "aspect-[1] border-2 border-[var(--color-primary-500)]"
                        : "u-aspect-ratio-1_border-2px-solid-transparent"
                    }`}
                    style={{ borderColor: image === index ? "var(--color-primary-500)" : "transparent" }}
                    onClick={() => setImage(index)}
                  >
                    <ImageWithBasePath
                      src={src}
                      className="w-full h-full object-cover"
                      alt={`${NAME} thumbnail ${index + 1}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Tabbed Content */}
            <div className="surface-card !p-0 overflow-hidden" data-tabs>
              <div
                className="flex items-center gap-1 px-2 pt-2 border-b overflow-x-auto scroll-thin u-border-color-border-subtle"
                role="tablist"
              >
                {TABS.map((item, index) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`px-3.5 py-2.5 text-[12.5px] font-semibold shrink-0${index === 0 ? "" : " u-color-text-tertiary"}${
                      tab === item.key ? " active" : ""
                    }`}
                    data-tab-trigger={item.key}
                    aria-controls={item.panel}
                    aria-selected={tab === item.key}
                    role="tab"
                    onClick={() => setTab(item.key)}
                  >
                    {item.label}
                    {item.key === "reviews" && (
                      <>
                        {" "}
                        <span className="badge-soft badge-neutral !text-[9.5px] !py-0 !px-1.5">128</span>
                      </>
                    )}
                  </button>
                ))}
              </div>

              {/* Overview */}
              <div id="pdOverview" role="tabpanel" className={`${tab === "overview" ? "" : "hidden "}p-5`}>
                <h2 className="font-display font-bold text-[14px] mb-2">توضیحات</h2>
                <p className="text-[12.5px] u-color-text-secondary">
                  Premium over-ear wireless headphones with active noise cancellation, spatial audio, and a 30-hour
                  battery life. Designed for all-day comfort with memory-foam ear cushions and a foldable aluminum
                  frame.
                </p>
                <h2 className="font-display font-bold text-[14px] mt-5 mb-2.5">Specifications</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[12.5px]">
                  {SPECS.map(([label, value]) => (
                    <div key={label} className={SPEC_ROW}>
                      <span className="u-color-text-tertiary">{label}</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
                <h2 className="font-display font-bold text-[14px] mt-5 mb-2.5">Attributes</h2>
                <div className="flex flex-wrap gap-1.5">
                  <span className="badge-soft badge-primary">Color: Midnight Black</span>
                  <span className="badge-soft badge-neutral">پرفروش</span>
                  <span className="badge-soft badge-neutral">New Arrival</span>
                </div>
              </div>

              {/* Variants */}
              <div id="pdVariants" role="tabpanel" className={tab === "variants" ? undefined : "hidden"}>
                <div className="overflow-x-auto scroll-thin">
                  <table className="data-table w-full min-w-[560px]">
                    <thead>
                      <tr>
                        <th scope="col">Variant</th>
                        <th scope="col">SKU</th>
                        <th scope="col">قیمت</th>
                        <th scope="col">موجودی</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VARIANTS.map((variant) => (
                        <tr key={variant.sku}>
                          <td>
                            <span className="flex items-center gap-2">
                              <span className={`size-3 rounded-full shrink-0 ${variant.swatch}`} />
                              {variant.name}
                            </span>
                          </td>
                          <td className="u-color-text-tertiary">{variant.sku}</td>
                          <td className="font-semibold">{variant.price}</td>
                          <td>
                            <span className={`badge-soft ${variant.stockTone}`}>{variant.stock} in stock</span>
                          </td>
                          <td>
                            <span
                              className={`badge-soft ${variant.status === "Active" ? "badge-success" : "badge-neutral"}`}
                            >
                              {variant.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 border-t u-border-color-border-subtle">
                  <Link to={all_routes.productAdd} className="btn btn-outline !text-[12.5px]">
                    <i className="icon-plus text-[13px]" />
                    Add Variant
                  </Link>
                </div>
              </div>

              {/* Reviews */}
              <div id="pdReviews" role="tabpanel" className={`${tab === "reviews" ? "" : "hidden "}p-5 space-y-4`}>
                <div className="flex items-center gap-5 pb-4 border-b u-border-color-border-subtle">
                  <div className="text-center shrink-0">
                    <p className="text-[32px] font-display font-bold leading-none">4.6</p>
                    <span className="flex items-center gap-0.5 justify-center mt-1 u-color-color-warning-500">
                      <Stars count={4} size="text-[11px]" />
                      <i className="icon-star-half text-[11px]" />
                    </span>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">128 reviews</p>
                  </div>
                  <div className="flex-1 space-y-1">
                    {RATING_BARS.map((row) => (
                      <div key={row.stars} className="flex items-center gap-2">
                        <span className="text-[10.5px] w-6 u-color-text-tertiary">{row.stars}</span>
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <div className={`h-full rounded-full ${row.bar}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {REVIEWS.map((review) => (
                  <div key={review.name} className="flex items-start gap-3">
                    <ImageWithBasePath
                      src={`assets/img/avatar/${review.avatar}.jpg`}
                      className="size-8 rounded-full object-cover shrink-0"
                      alt={`${review.name}, reviewer`}
                    />
                    <div className="flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[12.5px]">{review.name}</span>
                        <span className="text-[10.5px] u-color-text-tertiary">{review.when}</span>
                      </span>
                      <span className="flex items-center gap-0.5 mt-0.5 u-color-color-warning-500">
                        <Stars count={review.stars} size="text-[10px]" />
                      </span>
                      <p className="text-[12px] mt-1.5 u-color-text-secondary">{review.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Activity */}
              <div id="pdActivity" role="tabpanel" className={tab === "activity" ? undefined : "hidden"}>
                <p className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  امروز
                </p>
                <div className="flex items-start gap-3 px-5 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-package text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Stock replenished <span className="font-normal u-color-text-tertiary">· +120 units</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Amelia Hart</p>
                  </div>
                  <span className="text-[10.5px] shrink-0 u-color-text-tertiary">2h ago</span>
                </div>
                <p className="px-5 pt-3 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Earlier
                </p>
                <div className="flex items-start gap-3 px-5 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-dollar-sign text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Price updated <span className="font-normal u-color-text-tertiary">$119.00 → $129.00</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Marcus Lee</p>
                  </div>
                  <span className="text-[10.5px] shrink-0 u-color-text-tertiary">دیروز</span>
                </div>
                <div className="flex items-start gap-3 px-5 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-image text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">Gallery images updated</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Priya Nair</p>
                  </div>
                  <span className="text-[10.5px] shrink-0 u-color-text-tertiary">4d ago</span>
                </div>
                <div className="flex items-start gap-3 px-5 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-sparkle text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1 pb-2">
                    <p className="text-[12.5px] font-semibold truncate">Product created</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Amelia Hart</p>
                  </div>
                  <span className="text-[10.5px] shrink-0 u-color-text-tertiary">Jun 14</span>
                </div>
              </div>
            </div>
          </div>

          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Pricing</h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Base Price</span>
                  <span className="font-semibold">$129.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Compare-at Price</span>
                  <span className="font-semibold u-text-decoration-line-through_color-text-tertiary">$159.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Cost per Item</span>
                  <span className="font-semibold">$54.20</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t u-border-color-border-subtle">
                  <span className="u-color-text-tertiary">حاشیه سود</span>
                  <span className="font-semibold u-color-color-success-600">58.0%</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">موجودی</h2>
              <div className="space-y-2 text-[12.5px]">
                {[
                  ["SKU", "ELEC-4821"],
                  ["Barcode", "0 194252 118273"],
                  ["Warehouse", "West Coast – A12"],
                  ["Reorder Point", "50 units"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="u-color-text-tertiary">{label}</span>
                    <span className="font-semibold">{value}</span>
                  </div>
                ))}
              </div>
              <Link to={all_routes.productsList} className="btn btn-outline w-full !text-[12px] mt-3">
                <i className="icon-boxes text-[13px]" />
                Manage Inventory
              </Link>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Organization</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">دسته‌بندی</span>
                  <Link to={all_routes.categories} className="font-semibold u-color-color-primary-600">
                    Electronics
                  </Link>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">برند</span>
                  <span className="font-semibold">Novatech</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">فروشنده</span>
                  <span className="font-semibold">Novatech Supply Co.</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className="badge-soft badge-primary">پرفروش</span>
                <span className="badge-soft badge-neutral">New Arrival</span>
                <span className="badge-soft badge-neutral">Audio</span>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Sales Channels</h2>
              <div className="space-y-2.5">
                {CHANNELS.map((channel) => (
                  <label key={channel.label} className="flex items-center justify-between text-[12.5px] font-medium">
                    <span className="flex items-center gap-2">
                      <i className={`${channel.icon} text-[13px] u-color-text-tertiary`} />
                      {channel.label}
                    </span>
                    <input
                      type="checkbox"
                      defaultChecked={channel.checked}
                      className="size-4 rounded u-accent-color-color-primary-600"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Stock Level */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">سلامت موجودی</h2>
              <div className="space-y-3">
                {STOCK_HEALTH.map((row) => (
                  <div key={row.name}>
                    <div className="flex items-center justify-between text-[12px] mb-1">
                      <span>{row.name}</span>
                      <span className={row.countClass}>{row.count}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className={`h-full rounded-full ${row.bar}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title="Share Product"
        link="https://dreamsadmin-store.com/p/aurora-wireless-headphones"
        compact
      />
      <ProductConfirmModal kind={confirm} onClose={() => setConfirm(null)} onConfirm={confirmAction} />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default ProductDetails;
