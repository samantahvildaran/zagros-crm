import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  useFilterDrawer,
  type FilterDrawerState,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import Select from "../../../components/select/Select";
import { LAST_ROW_CELL_STYLE, useDataTable } from "../../../hooks/useDataTable";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";

// ============ Top-level categories (the "All Categories" ledger) ============

const LEDGER = [
  {
    name: "Electronics",
    image: "electronics",
    status: "Active",
    subs: 6,
    products: 64,
    revenue: "$286.8K",
    change: "12.4%",
    up: true,
    accent: "u-border-inline-start-3px-solid-color-primary-500",
    share: "w-[36.8%] bg-[var(--color-primary-500)]",
  },
  {
    name: "Fashion",
    image: "fashion",
    status: "Active",
    subs: 8,
    products: 58,
    revenue: "$178.2K",
    change: "3.1%",
    up: false,
    accent: "u-border-inline-start-3px-solid-color-accent-500",
    share: "w-[22.4%] bg-[var(--color-accent-500)]",
  },
  {
    name: "Home & Living",
    image: "home-living",
    status: "Active",
    subs: 5,
    products: 41,
    revenue: "$97.5K",
    change: "8.6%",
    up: true,
    accent: "u-border-inline-start-3px-solid-color-info-500",
    share: "w-[13.9%] bg-[var(--color-info-500)]",
  },
  {
    name: "Beauty",
    image: "beauty",
    status: "Active",
    subs: 4,
    products: 33,
    revenue: "$62.1K",
    change: "19.2%",
    up: true,
    accent: "u-border-inline-start-3px-solid-color-success-500",
    share: "w-[8.3%] bg-[var(--color-success-500)]",
  },
  {
    name: "Sports",
    image: "sports",
    status: "Active",
    subs: 3,
    products: 27,
    revenue: "$44.8K",
    change: "5.4%",
    up: true,
    accent: "u-border-inline-start-3px-solid-color-warning-500",
    share: "w-[6.5%] bg-[var(--color-warning-500)]",
  },
  {
    name: "Kids & Baby",
    image: "kids-baby",
    status: "Draft",
    subs: 2,
    products: 12,
    revenue: "$8.9K",
    change: "41.0%",
    up: true,
    accent: "u-border-inline-start-3px-solid-color-neutral-400",
    share: "w-[2.1%] bg-[var(--color-neutral-400)]",
  },
  {
    name: "Jewelry",
    image: "jewelry",
    status: "Active",
    subs: 3,
    products: 19,
    revenue: "$71.3K",
    change: "7.8%",
    up: true,
    accent: "u-border-inline-start-3px-solid-color-danger-500",
    share: "w-[9.1%] bg-[var(--color-danger-500)]",
  },
];

const TrendBadge = ({ up, change, className }: { up: boolean; change: string; className: string }) => (
  <span className={`badge-soft ${up ? "badge-success" : "badge-danger"} ${className}`}>
    <i className={`${up ? "icon-arrow-up-right" : "icon-arrow-down-right"} text-[9px]`} />
    {change}
  </span>
);

// ============ Sub-categories (the data table) ============

type Status = "Active" | "Inactive" | "Draft";
type SubCategory = {
  name: string;
  parent: string;
  products: number;
  revenue: string;
  revenueValue: number;
  featured: boolean;
  status: Status;
  added: string;
  // Not shown in the table; the drawer's Visibility filters by it.
  visibility: string;
};

const SUB_CATEGORIES: SubCategory[] = [
  {
    name: "Wearables",
    parent: "Electronics",
    products: 18,
    revenue: "$94.2K",
    revenueValue: 94200,
    featured: true,
    status: "Active",
    added: "Feb 12, 2026",
    visibility: "Storefront",
  },
  {
    name: "Audio",
    parent: "Electronics",
    products: 14,
    revenue: "$71.8K",
    revenueValue: 71800,
    featured: true,
    status: "Active",
    added: "Jan 28, 2026",
    visibility: "Storefront",
  },
  {
    name: "Smart Home",
    parent: "Electronics",
    products: 11,
    revenue: "$48.6K",
    revenueValue: 48600,
    featured: false,
    status: "Active",
    added: "Mar 03, 2026",
    visibility: "Navigation Menu",
  },
  {
    name: "Laptops & Tablets",
    parent: "Electronics",
    products: 9,
    revenue: "$52.4K",
    revenueValue: 52400,
    featured: false,
    status: "Active",
    added: "Apr 15, 2026",
    visibility: "Storefront",
  },
  {
    name: "Cameras",
    parent: "Electronics",
    products: 7,
    revenue: "$16.1K",
    revenueValue: 16100,
    featured: false,
    status: "Draft",
    added: "May 22, 2026",
    visibility: "Search Only",
  },
];

const STATUS_TONE: Record<Status, string> = {
  Active: "badge-success",
  Inactive: "badge-warning",
  Draft: "badge-neutral",
};

type ColumnKey = "category" | "parent" | "products" | "revenue" | "featured" | "status" | "added";
const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "category", label: "Category" },
  { key: "parent", label: "Parent" },
  { key: "products", label: "Products" },
  { key: "revenue", label: "Revenue" },
  { key: "featured", label: "Featured" },
  { key: "status", label: "Status" },
  { key: "added", label: "Date Added" },
];
const COLUMN_INDEX = Object.fromEntries(COLUMNS.map((column, index) => [column.key, index + 1])) as Record<
  ColumnKey,
  number
>;

const cellText = (row: SubCategory, key: ColumnKey) =>
  ({
    category: row.name,
    parent: row.parent,
    products: String(row.products),
    revenue: row.revenue,
    featured: row.featured ? "Featured" : "—",
    status: row.status,
    added: row.added,
  })[key];

const ACTIONS = {
  activate: {
    title: "Activate category?",
    titleBulk: "Activate categories?",
    message: "The category will become visible in the storefront.",
    icon: "icon-check-check",
    bg: "var(--color-success-100)",
    color: "var(--color-success-700)",
    confirmBg: "var(--color-success-600)",
    confirmLabel: "Activate",
  },
  deactivate: {
    title: "Deactivate category?",
    titleBulk: "Deactivate categories?",
    message: "The category will be hidden from the storefront until reactivated.",
    icon: "icon-eye-off",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "Deactivate",
  },
  feature: {
    title: "Mark category as featured?",
    titleBulk: "Mark categories as featured?",
    message: "The category will be highlighted on the homepage and navigation menu.",
    icon: "icon-star",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Mark Featured",
  },
  delete: {
    title: "Delete category?",
    titleBulk: "Delete categories?",
    message: "This action cannot be undone. The category and its sub-categories will be permanently removed.",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Delete",
  },
} as const;
type ActionKind = keyof typeof ACTIONS;

// ============ Filter drawer ============

const CATEGORY_FILTERS = {
  checks: { Status: { options: ["Active", "Inactive", "Draft", "Featured"], initial: ["Active"] } },
  selects: { parent: { options: ["All Parents", "Electronics", "Fashion", "Home & Living", "Beauty", "Sports"] } },
  ranges: { products: { min: 0, max: 65 } },
  tags: { options: ["Storefront", "Navigation Menu", "Search Only", "Hidden"], initial: ["Storefront"] },
};

const matchesDrawer = (row: SubCategory, filters: FilterValues | null) => {
  if (!filters) return true;
  const statuses = filters.checks.Status ?? [];
  // "Featured" isn't a status: a featured sub-category matches it.
  const statusMatch =
    !statuses.length || statuses.includes(row.status) || (statuses.includes("Featured") && row.featured);
  return (
    statusMatch &&
    matchesSelect(filters.selects.parent, "All Parents", row.parent) &&
    matchesRange(filters.ranges.products, row.products, CATEGORY_FILTERS.ranges.products) &&
    matchesGroup(filters.tags, row.visibility)
  );
};

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";

const CategoriesFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        Category Status
      </p>
      <div className="grid grid-cols-2 gap-2">
        {CATEGORY_FILTERS.checks.Status.options.map((status) => (
          <label
            key={status}
            className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken"
          >
            <input
              type="checkbox"
              className="filter-check size-4 rounded u-accent-color-color-primary-600"
              checked={filters.isChecked("Status", status)}
              onChange={() => filters.toggleCheck("Status", status)}
            />
            {status}
          </label>
        ))}
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-git-branch text-[12px]" />
        Parent Category
      </p>
      <Select
        aria-label="Parent category"
        options={CATEGORY_FILTERS.selects.parent.options.map((value) => ({ value, label: value }))}
        value={filters.values.selects.parent}
        onChange={(value) => filters.setSelect("parent", value ?? "All Parents")}
      />
    </div>

    <FilterRangeSlider
      label="Product Count"
      icon="icon-package"
      min={CATEGORY_FILTERS.ranges.products.min}
      max={CATEGORY_FILTERS.ranges.products.max}
      value={filters.values.ranges.products}
      onChange={(value) => filters.setRange("products", value)}
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        نمایش
      </p>
      <div className="flex flex-wrap gap-1.5">
        {CATEGORY_FILTERS.tags.options.map((tag, index) => {
          const active = filters.values.tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              className={`tag-btn${active ? " is-active" : ""} px-2.5 py-1 rounded-full text-[11px] ${
                index === 0 ? "font-semibold" : "font-medium"
              }`}
              style={toggleButtonStyle(active, TAG_ACTIVE_BG)}
              onClick={() => filters.toggleTag(tag)}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  </FilterDrawer>
);

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const STATUS_OPTIONS = ["All Statuses", "Active", "Inactive", "Draft"].map((value) => ({ value, label: value }));
const PARENT_OPTIONS = ["Parent: All", "Top-level only", "Electronics", "Fashion", "Home & Living"].map((value) => ({
  value,
  label: value,
}));
const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const Categories = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<"list" | "grid">("list");
  const [rows, setRows] = useState(SUB_CATEGORIES);
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [parentFilter, setParentFilter] = useState("Parent: All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [share, setShare] = useState({ open: false, link: "https://dreamsadmin-store.com/categories/wearables" });
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(CATEGORY_FILTERS);
  const columns = useManagedColumns(COLUMNS);

  // The toolbar's date range ("Date added") only relabels: the sub-categories were added before its default
  // Jul 1 – Jul 20 range.
  const matchesToolbar = (row: SubCategory) =>
    (statusFilter === "All Statuses" || row.status === statusFilter) &&
    (parentFilter === "Parent: All" || (parentFilter !== "Top-level only" && row.parent === parentFilter));
  const visible = rows.filter((row) => matchesToolbar(row) && matchesDrawer(row, filters.applied));
  const draftCount = rows.filter((row) => matchesToolbar(row) && matchesDrawer(row, filters.values)).length;

  const table = useDataTable(visible, {
    cellText: (row, column) => cellText(row, COLUMNS[column - 1]?.key ?? "category"),
    rowText: (row) => COLUMNS.map((column) => cellText(row, column.key)).join("\n"),
    sortValue: (row, column) => {
      const key = COLUMNS[column - 1]?.key;
      if (key === "products") return row.products;
      if (key === "revenue") return row.revenueValue;
      if (key === "featured") return row.featured ? 1 : 0;
      if (key === "added") return new Date(row.added).getTime();
      return undefined;
    },
  });
  usePrelineDropdowns(table.rows.map((row) => row.name).join());
  const selection = useRowSelection(
    table.rows.map((row) => row.name),
    rows.map((row) => row.name),
  );

  const apply = (kind: ActionKind, names: string[]) => {
    const targets = new Set(names);
    setRows((current) =>
      kind === "delete"
        ? current.filter((row) => !targets.has(row.name))
        : current.map((row) => {
            if (!targets.has(row.name)) return row;
            if (kind === "activate") return { ...row, status: "Active" as const };
            if (kind === "deactivate") return { ...row, status: "Inactive" as const };
            return { ...row, featured: true };
          }),
    );
  };

  const openAction = (kind: ActionKind, names: string[], bulk = false) => {
    const { titleBulk, ...copy } = ACTIONS[kind];
    setAction({
      ...copy,
      title: bulk ? titleBulk : copy.title,
      message: bulk ? `This will apply to ${names.length} selected item(s).` : copy.message,
      onConfirm: () => {
        apply(kind, names);
        if (bulk) selection.clear();
      },
    });
  };

  const openRow = (event: KeyboardEvent<HTMLTableRowElement>) => {
    if (event.key === "Enter") navigate(all_routes.categoryDetails);
  };
  const lastRow = table.rows[table.rows.length - 1]?.name;

  const renderCell = (row: SubCategory, key: ColumnKey, cellStyle?: CSSProperties) => {
    switch (key) {
      case "category":
        return (
          <td key={key} className="font-semibold" style={cellStyle}>
            <span className="flex items-center gap-2">
              <i className="icon-corner-down-right text-[12px] u-color-text-tertiary" />
              {row.name}
            </span>
          </td>
        );
      case "parent":
        return (
          <td key={key} className="u-color-text-tertiary" style={cellStyle}>
            {row.parent}
          </td>
        );
      case "products":
        return (
          <td key={key} style={cellStyle}>
            {row.products}
          </td>
        );
      case "revenue":
        return (
          <td key={key} className="font-semibold" style={cellStyle}>
            {row.revenue}
          </td>
        );
      case "featured":
        return row.featured ? (
          <td key={key} style={cellStyle}>
            <i className="icon-check-check text-[13px] text-success-500" aria-label="ویژه" />
          </td>
        ) : (
          <td key={key} className="text-tertiary" style={cellStyle}>
            —
          </td>
        );
      case "status":
        return (
          <td key={key} style={cellStyle}>
            <span className={`badge-soft ${STATUS_TONE[row.status]}`}>{row.status}</span>
          </td>
        );
      case "added":
        return (
          <td key={key} className="u-color-text-tertiary" style={cellStyle}>
            {row.added}
          </td>
        );
    }
  };

  return (
    <>
      <Breadcrumb title="دسته‌بندی‌ها" />
      <main className="p-4 lg:p-6 !pb-0 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">دسته‌بندی‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">12 top-level categories · 46 sub-categories</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.addCategories} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Category
            </Link>
          </div>
        </div>

        {/* ============ Category Ledger (list / grid) ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 p-4 pb-3">
            <h2 className="font-display font-bold text-[14px]">All Categories</h2>
            <div className="flex items-center rounded-lg overflow-hidden border-subtle">
              <button
                type="button"
                className={`header-icon-btn !size-8 !rounded-none${view === "list" ? " bg-sunken" : ""}`}
                aria-label="نمای فهرستی"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
              >
                <i className="icon-list text-[14px]" />
              </button>
              <button
                type="button"
                className={`header-icon-btn !size-8 !rounded-none${view === "grid" ? " bg-sunken" : ""}`}
                aria-label="نمای شبکه‌ای"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
              >
                <i className="icon-grid-3x3 text-[14px]" />
              </button>
            </div>
          </div>

          {/* Grid view */}
          <div
            className={`${view === "grid" ? "" : "hidden "}grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4`}
          >
            {LEDGER.map((category) => (
              <Link
                key={category.name}
                to={all_routes.categoryDetails}
                className={`surface-card is-interactive p-4 flex flex-col items-start gap-2.5 ${category.accent}`}
              >
                <div className="flex items-center justify-between w-full">
                  <ImageWithBasePath
                    src={`assets/img/categories/${category.image}.jpg`}
                    className="size-11 rounded-lg object-cover"
                    alt={category.name}
                  />
                  <span
                    className={`badge-soft ${category.status === "Active" ? "badge-success" : "badge-neutral"} !text-[10px] !py-0 !px-1.5`}
                  >
                    {category.status}
                  </span>
                </div>
                <h3 className="font-semibold text-[13px]">{category.name}</h3>
                <p className="text-[11px] u-color-text-tertiary">
                  {category.subs} sub-categories · {category.products} products
                </p>
                <p className="text-[14px] font-display font-bold text-primary-600">
                  {category.revenue}{" "}
                  <TrendBadge up={category.up} change={category.change} className="!text-[10.5px] align-middle" />
                </p>
              </Link>
            ))}
            <Link
              to={all_routes.addCategories}
              className="surface-card is-interactive p-4 flex flex-col items-center justify-center gap-2 text-center u-border-1-5px-dashed-border-default_background-surface-sunken"
            >
              <span className="grid place-items-center size-10 rounded-lg u-background-surface-card">
                <i className="icon-plus text-[17px] text-primary-600" />
              </span>
              <p className="text-[12.5px] font-semibold text-primary-600">Add New Category</p>
            </Link>
          </div>

          <div className={`${view === "list" ? "" : "hidden "}overflow-x-auto scroll-thin`}>
            <table className="data-table w-full min-w-[760px]">
              <thead>
                <tr>
                  <th scope="col">دسته‌بندی</th>
                  <th scope="col">محصولات</th>
                  <th scope="col">درآمد</th>
                  <th scope="col">روند</th>
                  <th scope="col">اشتراک‌گذاری</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {LEDGER.map((category) => (
                  <tr
                    key={category.name}
                    className={`cursor-pointer ${category.accent}`}
                    tabIndex={0}
                    onClick={() => navigate(all_routes.categoryDetails)}
                    onKeyDown={openRow}
                  >
                    <td>
                      <span className="flex items-center gap-2.5">
                        <ImageWithBasePath
                          src={`assets/img/categories/${category.image}.jpg`}
                          className="size-10 rounded-lg object-cover shrink-0"
                          alt={category.name}
                        />
                        <span className="min-w-0">
                          <span className="flex items-center gap-2">
                            <span className="font-semibold truncate">{category.name}</span>
                            <span
                              className={`badge-soft ${category.status === "Active" ? "badge-success" : "badge-neutral"} !text-[10px] !py-0 !px-1.5`}
                            >
                              {category.status}
                            </span>
                          </span>
                          <span className="block text-[10.5px] u-color-text-tertiary">
                            {category.subs} sub-categories
                          </span>
                        </span>
                      </span>
                    </td>
                    <td>{category.products}</td>
                    <td className="font-semibold text-primary-600">{category.revenue}</td>
                    <td>
                      <TrendBadge up={category.up} change={category.change} className="!text-[10.5px]" />
                    </td>
                    <td>
                      <div className="w-24 h-1.5 rounded-full overflow-hidden bg-sunken">
                        <div className={`h-full rounded-full ${category.share}`} />
                      </div>
                    </td>
                    <td>
                      <i className="icon-chevron-right text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link
            to={all_routes.addCategories}
            className="flex items-center justify-center gap-2 py-3 text-[12.5px] font-semibold hover:bg-[var(--surface-sunken)] transition-colors u-color-color-primary-600_border-top-1px-solid-border-subtle"
          >
            <i className="icon-plus text-[13px]" />
            Add New Category
          </Link>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Statuses")}
            />
            <Select
              aria-label="Parent category"
              options={PARENT_OPTIONS}
              value={parentFilter}
              onChange={(value) => setParentFilter(value ?? "Parent: All")}
            />
            <DateRangePicker
              aria-label="Date added"
              placeholder="Date added"
              defaultValue={[new Date(2026, 6, 1), new Date(2026, 6, 20)]}
            />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDrawerOpen(true)}>
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
            <div className="hs-dropdown [--auto-close:outside] relative ms-auto">
              <button
                type="button"
                className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-columns-3 text-[13px]" />
                ستون‌ها
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration w-56 surface-card !p-2 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <p className="px-2 py-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  مدیریت ستون‌ها
                </p>
                <ManageColumnsList manager={columns} />
              </div>
            </div>
          </div>
        </div>

        {/* ============ Bulk Actions Bar (shown while rows are selected) ============ */}
        <div className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> categories selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("activate", selection.selectedIds, true)}
              >
                <i className="icon-check-check text-[12px]" />
                Activate
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("deactivate", selection.selectedIds, true)}
              >
                <i className="icon-eye-off text-[12px]" />
                Deactivate
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("feature", selection.selectedIds, true)}
              >
                <i className="icon-star text-[12px]" />
                Mark Featured
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setExportOpen(true)}
              >
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={() => openAction("delete", selection.selectedIds, true)}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Data Table (Sub-Categories) ============ */}
        <div className="surface-card !p-3.5 overflow-hidden">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h3 className="text-[15px] font-display font-bold">Sub-Category List · Electronics</h3>
            <div className="flex items-center">
              <div>
                <DataTableSearch value={table.search} onChange={table.setSearch} />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="datatable data-table w-full min-w-[1040px]">
              <thead>
                <tr>
                  <DataTableTh className="w-10" sort={table.sort} onSort={table.toggleSort}>
                    <SelectAllCheckbox
                      indeterminate={selection.someSelected}
                      aria-label="Select all sub-categories"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                    />
                  </DataTableTh>
                  {columns.visible.map((key) => (
                    <DataTableTh key={key} column={COLUMN_INDEX[key]} sort={table.sort} onSort={table.toggleSort}>
                      {COLUMNS[COLUMN_INDEX[key] - 1].label}
                    </DataTableTh>
                  ))}
                  <DataTableTh className="w-10" sort={table.sort} onSort={table.toggleSort} />
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => {
                  const cellStyle = row.name === lastRow ? LAST_ROW_CELL_STYLE : undefined;
                  const active = row.status === "Active";
                  return (
                    <tr key={row.name}>
                      <td style={cellStyle}>
                        <input
                          type="checkbox"
                          aria-label={`Select ${row.name}`}
                          className="row-select size-4 rounded u-accent-color-color-primary-600"
                          checked={selection.isSelected(row.name)}
                          onChange={() => selection.toggle(row.name)}
                        />
                      </td>
                      {columns.visible.map((key) => renderCell(row, key, cellStyle))}
                      <td style={cellStyle}>
                        <div className="hs-dropdown [--placement:bottom-end] relative">
                          <button
                            type="button"
                            className="hs-dropdown-toggle header-icon-btn !size-8"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            aria-label="گزینه‌های بیشتر"
                          >
                            <i className="icon-more-vertical text-[15px]" />
                          </button>
                          <div
                            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                            role="menu"
                            aria-orientation="vertical"
                          >
                            <Link to={all_routes.categoryDetails} className={MENU_LINK}>
                              <i className="icon-eye text-[13px]" />
                              مشاهده
                            </Link>
                            <Link to={all_routes.addCategories} className={MENU_LINK}>
                              <i className="icon-edit text-[13px]" />
                              ویرایش
                            </Link>
                            {active ? (
                              <button
                                type="button"
                                className={MENU_ITEM}
                                onClick={() => openAction("feature", [row.name])}
                              >
                                <i className="icon-star text-[13px]" />
                                Mark Featured
                              </button>
                            ) : (
                              <button
                                type="button"
                                className={MENU_ITEM}
                                onClick={() => openAction("activate", [row.name])}
                              >
                                <i className="icon-check-check text-[13px]" />
                                Activate
                              </button>
                            )}
                            <button
                              type="button"
                              className={MENU_ITEM}
                              onClick={() =>
                                setShare({
                                  open: true,
                                  link: `https://dreamsadmin-store.com/categories/${slug(row.name)}`,
                                })
                              }
                            >
                              <i className="icon-share-2 text-[13px]" />
                              اشتراک‌گذاری
                            </button>
                            <div className="h-px my-1 u-background-border-subtle" />
                            {active && (
                              <button
                                type="button"
                                className={MENU_ITEM}
                                onClick={() => openAction("deactivate", [row.name])}
                              >
                                <i className="icon-eye-off text-[13px]" />
                                Deactivate
                              </button>
                            )}
                            <button
                              type="button"
                              className={`${MENU_ITEM} u-color-color-danger-600`}
                              onClick={() => openAction("delete", [row.name])}
                            >
                              <i className="icon-trash-2 text-[13px]" />
                              حذف
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* DataTables Controls */}
          <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
            <div className="sm:col-span-6 col-span-12">
              <div className="flex justify-center sm:block">
                <DataTableLength value={table.pageSize} onChange={table.setPageSize} />
              </div>
            </div>
            <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center">
              <div className="flex justify-center sm:block">
                <DataTablePagination page={table.page} totalPages={table.totalPages} onChange={table.setPage} />
              </div>
            </div>
            <div className="hidden">{table.info}</div>
          </div>
        </div>

        {/* ============ Empty State (no sub-category matches) ============ */}
        <div className={`${table.total === 0 ? "flex" : "hidden"} surface-card p-10 flex-col items-center text-center`}>
          <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
            <i className="icon-inbox text-[24px] u-color-text-tertiary" />
          </span>
          <h3 className="font-display font-bold text-[15px]">No categories found</h3>
          <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
            Try adjusting your search or filters to find the category you're looking for.
          </p>
          <Link to={all_routes.addCategories} className="btn btn-primary !text-[12.5px] mt-4">
            <i className="icon-plus text-[13px]" />
            Add Category
          </Link>
        </div>
      </main>

      <CategoriesFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ActionModal
        request={action}
        onClose={() => setAction(null)}
        selectOptions={["Electronics", "Fashion", "Home & Living"]}
      />
      <ShareModal
        open={share.open}
        onClose={() => setShare((current) => ({ ...current, open: false }))}
        title="Share Category"
        link={share.link}
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Categories"
        selectedCount={selection.count}
      />
    </>
  );
};

export default Categories;
