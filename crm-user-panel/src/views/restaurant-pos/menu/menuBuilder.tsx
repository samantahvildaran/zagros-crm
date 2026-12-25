import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import Select from "../../../components/select/Select";
import Toast from "../../../components/toast/Toast";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useToast } from "../../../hooks/useToast";
import { all_routes } from "../../../routes/all_routes";
import MenuCategorySalesChart from "./charts/menuCategorySalesChart";
import MenuCategoryMixChart from "./charts/menuCategoryMixChart";
import { MENU_ITEMS, type MenuItem } from "./menuBuilderData";
import {
  MenuItemConfirmModal,
  MenuItemEditModal,
  type MenuItemAction,
} from "./menuModal";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const STATUS_OPTIONS = toOptions([
  "All Statuses",
  "Active",
  "Out of Stock",
  "Draft",
]);
const SORT_OPTIONS = toOptions([
  "Sort by Name",
  "Sort by Price",
  "Sort by Popularity",
]);
const MENU_ACTION =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
// The template's tab labels keep their own counts.
const MENU_TABS = [
  { category: "All", label: "All (48)" },
  { category: "Starters", label: "Starters (8)" },
  { category: "Mains", label: "Mains (14)" },
  { category: "Sides", label: "Sides (7)" },
  { category: "Desserts", label: "Desserts (9)" },
  { category: "Beverages", label: "Beverages (10)" },
];

const MenuBuilder = () => {
  const [items, setItems] = useState(MENU_ITEMS);
  const [category, setCategory] = useState("All");
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [confirm, setConfirm] = useState<{ action: MenuItemAction; item: MenuItem } | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const toast = useToast();

  const visibleItems =
    category === "All" ? items : items.filter((item) => item.category === category);
  usePrelineDropdowns(visibleItems.map((item) => `${item.id}:${item.eightySixed}`).join());

  const askConfirm = (action: MenuItemAction, item: MenuItem) =>
    setConfirm({ action, item });

  const saveEdit = (updated: MenuItem) => {
    setItems((current) =>
      current.map((item) => (item.id === updated.id ? updated : item)),
    );
    setEditing(null);
    toast.show(`${updated.name} updated`);
  };

  const applyConfirm = () => {
    if (!confirm) return;
    const { action, item } = confirm;
    if (action === "duplicate") {
      setItems((current) => {
        const index = current.findIndex((entry) => entry.id === item.id);
        const copy = { ...item, id: `${item.id}-copy-${Date.now()}` };
        return [...current.slice(0, index + 1), copy, ...current.slice(index + 1)];
      });
      toast.show(`${item.name} duplicated`);
    } else if (action === "toggle86") {
      setItems((current) =>
        current.map((entry) =>
          entry.id === item.id ? { ...entry, eightySixed: !entry.eightySixed } : entry,
        ),
      );
      toast.show(
        item.eightySixed
          ? `${item.name} restored to menu`
          : `${item.name} marked 86'd — hidden from ordering`,
      );
    } else {
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      toast.show(`${item.name} removed`);
    }
    setConfirm(null);
  };

  return (
    <>
      <Breadcrumb title="منو" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">Menu Builder</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              48 items across 6 categories · 44 active · 4 out of stock
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link
              to={all_routes.menuCategories}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-layout-grid text-[13px]" />
              دسته‌بندی‌ها
            </Link>
            <Link
              to={all_routes.menuItemAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              افزودن مورد
            </Link>
          </div>
        </div>
        {/* ============ Summary Cards ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-primary-500">
            <p className="text-[11.5px] u-color-text-tertiary">Total Items</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              48
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              Across 6 categories
            </p>
          </div>
          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-success-500">
            <p className="text-[11.5px] u-color-text-tertiary">
              Active on Menu
            </p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5 u-color-color-success-600">
              44
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-color-success-600">
              <i className="icon-check text-[9px]" /> Visible to guests
            </p>
          </div>
          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-danger-500">
            <p className="text-[11.5px] u-color-text-tertiary">ناموجود</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5 u-color-color-danger-600">
              4
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-color-danger-600">
              <i className="icon-alert-triangle text-[9px]" /> Needs restock
            </p>
          </div>
          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-warning-500">
            <p className="text-[11.5px] u-color-text-tertiary">Avg. Price</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              $12.85
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              Across all items
            </p>
          </div>
        </div>
        {/* ============ Category Performance ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-4 xl:col-span-8">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[13.5px]">
                Items Sold by Category (This Week)
              </h2>
            </div>
            <div id="menuCategorySalesChart" className="mt-2">
              <MenuCategorySalesChart/>
            </div>
          </div>
          <div className="surface-card p-4 xl:col-span-4">
            <h2 className="font-display font-bold text-[13.5px] mb-1">
              Category Mix
            </h2>
            <div id="menuCategoryMixChart">
              <MenuCategoryMixChart/>
            </div>
          </div>
        </div>
        {/* ============ Filters ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search menu items…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <Select aria-label="وضعیت" options={STATUS_OPTIONS} defaultValue="All Statuses" />
            <Select aria-label="Sort" options={SORT_OPTIONS} defaultValue="Sort by Name" />
          </div>
          <div
            id="menuCategoryTabs"
            className="flex items-center gap-1.5 overflow-x-auto scroll-thin pt-2.5 mt-2.5 border-t u-border-color-border-subtle"
          >
            {MENU_TABS.map((tab) => (
              <button
                key={tab.label}
                type="button"
                className={`shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                  category === tab.category
                    ? "u-background-color-primary-600_color-fff"
                    : "u-background-surface-sunken_color-text-tertiary"
                }`}
                onClick={() => setCategory(tab.category)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        {/* ============ Menu Item Grid ============ */}
        <div
          id="menuItemGrid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {visibleItems.map((item) => (
            <div key={item.id} className="surface-card !p-0 overflow-hidden group">
              <div className="relative h-32 overflow-hidden">
                <ImageWithBasePath
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 mnbd-cx-1" />
                {item.badge && (
                  <span
                    className={`absolute top-2.5 left-2.5 badge-soft ${item.badge.cls} !text-[9.5px] !bg-white/90`}
                  >
                    <i className={`${item.badge.icon} text-[8px]`} />
                    {item.badge.text}
                  </span>
                )}
                <span className="absolute bottom-2.5 left-2.5 badge-soft !text-[9px] !bg-white/85 !text-neutral-700">
                  <i className="icon-clock text-[8px]" />
                  {item.prepTime}
                </span>
              </div>
              <div className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[12.5px] font-semibold leading-snug">
                    {item.name}
                  </p>
                  <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-6"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[12px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <button
                        type="button"
                        className={MENU_ACTION}
                        onClick={() => setEditing(item)}
                      >
                        <i className="icon-edit text-[13px]" />
                        Edit Item
                      </button>
                      <button
                        type="button"
                        className={MENU_ACTION}
                        onClick={() => askConfirm("duplicate", item)}
                      >
                        <i className="icon-copy text-[13px]" />
                        تکثیر
                      </button>
                      <button
                        type="button"
                        className={MENU_ACTION}
                        onClick={() => askConfirm("toggle86", item)}
                      >
                        <i
                          className={`${item.eightySixed ? "icon-rotate-ccw" : "icon-ban"} text-[13px]`}
                        />
                        {item.eightySixed ? "Restore Item" : "Mark 86'd"}
                      </button>
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className={`${MENU_ACTION} u-color-color-danger-600`}
                        onClick={() => askConfirm("delete", item)}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  {item.category}
                </p>
                <div className="flex items-center justify-between mt-2.5">
                  <span className="text-[13px] font-bold u-color-color-primary-600">
                    {item.price}
                  </span>
                  <span className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-star text-[10px] u-color-color-warning-500" />
                    {item.rating}
                  </span>
                </div>
                <div className="mt-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] u-color-text-tertiary">
                      Sold this week
                    </span>
                    <span className="text-[10px] font-semibold">{item.sold}</span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className={`h-full rounded-full ${item.barClass}`} />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t u-border-color-border-subtle">
                  <span className={`badge-soft ${item.footCls} !text-[9.5px]`}>
                    {item.footText}
                  </span>
                  <Link
                    to={
                      item.manage === "variants"
                        ? all_routes.menuVariants
                        : all_routes.menuAllergens
                    }
                    className="text-[10.5px] font-semibold inline-flex items-center gap-1 u-color-color-primary-600"
                  >
                    مدیریت
                    <i className="icon-arrow-right text-[9px]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center pt-2">
          <button type="button" className="btn btn-outline !text-[12.5px]">
            <i className="icon-chevron-down text-[13px]" />
            Load more items
          </button>
        </div>
      </main>
      <MenuItemEditModal item={editing} onClose={() => setEditing(null)} onSave={saveEdit} />
      <MenuItemConfirmModal
        request={confirm}
        onClose={() => setConfirm(null)}
        onConfirm={applyConfirm}
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Menu Items"
      />
      <Toast message={toast.message} />
    </>
  );
};

export default MenuBuilder;
