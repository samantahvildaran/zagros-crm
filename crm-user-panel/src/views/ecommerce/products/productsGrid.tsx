import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import ProductStatsStrip from "./ProductStatsStrip";
import {
  applyProductAction,
  CATEGORIES,
  CATEGORY_OPTIONS,
  GRID_EXTRA_PRODUCTS,
  matchesProductFilters,
  PRODUCT_FILTERS,
  PRODUCTS,
  productActionCopy,
  slug,
  STATUS_OPTIONS,
  STATUS_TONE,
  type Product,
  type ProductAction,
} from "./productsData";
import { ProductActivityModal, ProductsFilterDrawer } from "./productsModal";

// The grid's eight cards: the list's first six and its two own products.
const GRID_PRODUCTS = [...PRODUCTS.slice(0, 6), ...GRID_EXTRA_PRODUCTS];

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";

const ProductsGrid = () => {
  const [products, setProducts] = useState(GRID_PRODUCTS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [share, setShare] = useState({ open: false, link: "https://dreamsadmin-store.com/p/wireless-earbuds-pro" });
  const [activityOpen, setActivityOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(PRODUCT_FILTERS);

  const query = search.trim().toLowerCase();
  const matchesToolbar = (product: Product) =>
    (!query || [product.name, product.sku, product.brand].some((field) => field.toLowerCase().includes(query))) &&
    (categoryFilter === "All Categories" || product.category === categoryFilter) &&
    (statusFilter === "All Statuses" || product.status === statusFilter);
  const visible = products.filter(
    (product) => matchesToolbar(product) && matchesProductFilters(product, filters.applied),
  );
  const draftCount = products.filter(
    (product) => matchesToolbar(product) && matchesProductFilters(product, filters.values),
  ).length;

  usePrelineDropdowns(visible.map((product) => product.sku).join());
  const selection = useRowSelection(
    visible.map((product) => product.sku),
    products.map((product) => product.sku),
  );

  const openAction = (kind: ProductAction, skus: string[], bulk = false) =>
    setAction({
      ...productActionCopy(kind, bulk ? skus.length : undefined),
      onConfirm: (category) => {
        setProducts((current) => applyProductAction(current, kind, skus, category));
        if (bulk) selection.clear();
      },
    });

  return (
    <>
      <Breadcrumb title="محصولات" />
      <main className="p-4 lg:p-6 !pb-0 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">محصولات</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              248 products across 12 categories · $842.6K total inventory value
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.productAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Product
            </Link>
          </div>
        </div>

        {/* ============ Stats Strip ============ */}
        <ProductStatsStrip variant="grid" />

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search by name, SKU, or brand…"
                aria-label="Search products"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="دسته‌بندی"
              options={CATEGORY_OPTIONS}
              value={categoryFilter}
              onChange={(value) => setCategoryFilter(value ?? "All Categories")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Statuses")}
            />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDrawerOpen(true)}>
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
            <div className="flex items-center rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
              <Link
                to={all_routes.productsList}
                className="header-icon-btn !size-9 !rounded-none"
                aria-label="نمای فهرستی"
              >
                <i className="icon-list text-[15px]" />
              </Link>
              <button
                type="button"
                className="header-icon-btn !size-9 !rounded-none u-background-surface-sunken"
                aria-label="نمای شبکه‌ای"
                aria-pressed="true"
              >
                <i className="icon-grid-3x3 text-[15px]" />
              </button>
            </div>
          </div>
        </div>

        {/* ============ Bulk Actions Bar (shown while cards are selected) ============ */}
        <div className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> products selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5"
                onClick={() => openAction("publish", selection.selectedIds, true)}
              >
                <i className="icon-badge-check text-[12px]" />
                Publish
              </button>
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5"
                onClick={() => openAction("category", selection.selectedIds, true)}
              >
                <i className="icon-tag text-[12px]" />
                Assign Category
              </button>
              <button type="button" className="btn btn-ghost !text-[12px] !py-1.5" onClick={() => setExportOpen(true)}>
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5 u-color-color-danger-600"
                onClick={() => openAction("delete", selection.selectedIds, true)}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Product Grid ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visible.map((product, index) => {
            const draft = product.status === "Draft";
            const Heading = index === 0 ? "h2" : "h3";
            return (
              <div
                key={product.sku}
                className="surface-card is-interactive !p-0 overflow-hidden group/card transition-shadow hover:shadow-lg"
              >
                <div className="relative h-44 overflow-hidden u-background-surface-sunken">
                  <label className="absolute top-2.5 start-2.5 z-10 flex items-center justify-center size-6 rounded-md bg-white/90 shadow-sm">
                    <input
                      type="checkbox"
                      aria-label={`Select ${product.name}`}
                      className="row-select size-3.5 rounded u-accent-color-color-primary-600"
                      checked={selection.isSelected(product.sku)}
                      onChange={() => selection.toggle(product.sku)}
                    />
                  </label>
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      aria-expanded="false"
                      aria-haspopup="menu"
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8 !rounded-full absolute top-2.5 end-2.5 z-10 !bg-white/90 shadow-sm"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[14px]" />
                    </button>
                    <div
                      className="hidden top-9 mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <Link to={all_routes.productDetails} className={MENU_LINK}>
                        <i className="icon-eye text-[13px]" />
                        {draft ? "Preview" : "View"}
                      </Link>
                      <Link to={all_routes.productAdd} className={MENU_LINK}>
                        <i className="icon-edit text-[13px]" />
                        ویرایش
                      </Link>
                      {draft && (
                        <button
                          type="button"
                          className={MENU_ITEM}
                          onClick={() => openAction("publish", [product.sku])}
                        >
                          <i className="icon-badge-check text-[13px]" />
                          Publish
                        </button>
                      )}
                      <button
                        type="button"
                        className={MENU_ITEM}
                        onClick={() => openAction("duplicate", [product.sku])}
                      >
                        <i className="icon-copy text-[13px]" />
                        تکثیر
                      </button>
                      {!draft && (
                        <>
                          <button
                            type="button"
                            className={MENU_ITEM}
                            onClick={() =>
                              setShare({ open: true, link: `https://dreamsadmin-store.com/p/${slug(product.name)}` })
                            }
                          >
                            <i className="icon-share-2 text-[13px]" />
                            اشتراک‌گذاری
                          </button>
                          <button type="button" className={MENU_ITEM} onClick={() => setActivityOpen(true)}>
                            <i className="icon-history text-[13px]" />
                            فعالیت
                          </button>
                        </>
                      )}
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className={`${MENU_ITEM} u-color-color-danger-600`}
                        onClick={() => openAction("delete", [product.sku])}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        حذف
                      </button>
                    </div>
                  </div>
                  <Link to={all_routes.productDetails}>
                    <ImageWithBasePath
                      src={`assets/img/product/${product.image}.png`}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-[1.06]"
                    />
                  </Link>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <Heading className="font-semibold text-[13px] truncate">
                      <Link to={all_routes.productDetails} className="hover:underline">
                        {product.name}
                      </Link>
                    </Heading>
                    <span className={`badge-soft ${STATUS_TONE[product.status]} !text-[10px] !py-0 !px-1.5 shrink-0`}>
                      {product.status}
                    </span>
                  </div>
                  <p className="text-[11px] mt-1 u-color-text-tertiary">
                    {product.category} · {product.sku}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
                    <span className="font-bold text-[16px] u-color-color-primary-600">{product.revenue}</span>
                    {product.rating ? (
                      <span className="flex items-center gap-1 text-[11.5px] font-semibold u-color-color-warning-600 rounded-md px-1.5 py-0.5 u-background-surface-sunken">
                        <i className="icon-star fill-current text-[10px]" />
                        {product.rating}
                      </span>
                    ) : (
                      <span className="text-[11.5px] u-color-text-tertiary">—</span>
                    )}
                  </div>
                  <div className="mt-2.5">
                    <span className={`badge-soft badge-${product.stockTone} !text-[10.5px]`}>
                      {product.stock} in stock
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ============ Empty State (no product matches the search or filters) ============ */}
        <div
          className={`${visible.length === 0 ? "flex" : "hidden"} surface-card p-10 flex-col items-center text-center`}
        >
          <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
            <i className="icon-inbox text-[24px] u-color-text-tertiary" />
          </span>
          <h3 className="font-display font-bold text-[15px]">No products found</h3>
          <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
            Try adjusting your search or filters, or add your first product to get started.
          </p>
          <Link to={all_routes.productAdd} className="btn btn-primary !text-[12.5px] mt-4">
            <i className="icon-plus text-[13px]" />
            Add Product
          </Link>
        </div>
      </main>

      <ProductsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ActionModal request={action} onClose={() => setAction(null)} selectOptions={CATEGORIES} />
      <ShareModal
        open={share.open}
        onClose={() => setShare((current) => ({ ...current, open: false }))}
        title="Share Product"
        link={share.link}
      />
      <ProductActivityModal open={activityOpen} onClose={() => setActivityOpen(false)} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Products" />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Products"
        selectedCount={selection.count}
      />
    </>
  );
};

export default ProductsGrid;
