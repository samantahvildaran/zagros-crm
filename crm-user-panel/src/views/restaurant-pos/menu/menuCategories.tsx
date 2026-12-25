import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";

const MenuCategories = () => {
  const [deleted, setDeleted] = useState<string[]>([]);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  usePrelineDropdowns(deleted.join());

  const askDelete = (name: string, title: string, message: string) =>
    setDeleteRequest({
      title,
      message,
      onConfirm: () => setDeleted((current) => [...current, name]),
    });

  return (
   <>
   <Breadcrumb title="منو" />
   <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  {/* ============ Hero ============ */}
  <div className="surface-card !p-0 overflow-hidden relative animate-rise-in">
    <span className="absolute -top-20 -end-14 size-56 rounded-full pointer-events-none bg-[var(--color-primary-500)] opacity-[.14] blur-[56px]" />
    <span className="absolute -bottom-16 -start-8 size-44 rounded-full pointer-events-none bg-[var(--color-warning-500)] opacity-[.12] blur-[48px]" />
    <div className="relative flex flex-wrap items-start justify-between gap-4 p-5 lg:p-6">
      <div className="flex items-center gap-3.5">
        <Link
          to={all_routes.menuBuilder}
          className="header-icon-btn shrink-0"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <span className="grid place-items-center size-12 rounded-2xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))]">
          <i className="icon-layout-grid text-[20px] leading-none u-color-fff" />
        </span>
        <div>
          <h1 className="font-display font-bold text-[19px]">دسته‌بندی‌ها</h1>
          <p className="text-[12px] mt-1 u-color-text-tertiary">
            Organize your menu structure · drag to reorder
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          to={all_routes.menuCategoryAdd}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          Add Category
        </Link>
      </div>
    </div>
    <div className="relative grid grid-cols-2 lg:grid-cols-4">
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-primary-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-primary-50_color-color-primary-600">
          <i className="icon-layout-grid text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none">5</p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">دسته‌بندی‌ها</p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-success-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-success-50_color-color-success-600">
          <i className="icon-utensils text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none">44</p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">Menu Items</p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-warning-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-warning-50_color-color-warning-600">
          <i className="icon-star text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none">Mains</p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">Top Seller</p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-danger-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-danger-50_color-color-danger-600">
          <i className="icon-eye-off text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none u-color-color-danger-600">
          1
        </p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">مخفی</p>
      </div>
    </div>
  </div>
  {/* ============ Category List ============ */}
  <div className="space-y-2.5">
    {!deleted.includes("Starters") && (
      <div className="surface-card p-4 flex items-center gap-3.5 is-interactive">
        <i className="icon-grip-vertical text-[14px] shrink-0 cursor-grab u-color-text-tertiary" />
        <span className="grid place-items-center size-11 rounded-xl shrink-0 bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
          <i className="icon-soup text-[18px]" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[13px] font-semibold">Starters</p>
            <span className="badge-soft badge-warning !text-[10px]">
              18% of sales
            </span>
          </div>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            8 items · Avg. $8.40
          </p>
          <div className="w-full h-1.5 rounded-full overflow-hidden mt-2 max-w-[220px] bg-[var(--surface-sunken)]">
            <div className="h-full rounded-full w-[18%] bg-[var(--color-warning-500)]" />
          </div>
        </div>
        <span className="text-[11px] shrink-0 u-color-text-tertiary hidden sm:block">
          8 items
        </span>
        <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
          <button
            type="button"
            className="hs-dropdown-toggle header-icon-btn !size-8"
            aria-haspopup="menu"
            aria-expanded="false"
            aria-label="گزینه‌های بیشتر"
          >
            <i className="icon-more-vertical text-[14px]" />
          </button>
          <div
            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
            role="menu"
            aria-orientation="vertical"
          >
            <Link
              to={all_routes.menuCategoryAdd}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-edit text-[13px]" />
              ویرایش
            </Link>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-eye-off text-[13px]" />
              Hide
            </button>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] u-color-color-danger-600"
              onClick={() =>
                askDelete(
                  "Starters",
                  "Delete Starters?",
                  "This will permanently remove Starters and unassign its 8 menu items. This cannot be undone.",
                )
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              حذف
            </button>
          </div>
        </div>
      </div>
    )}
    {!deleted.includes("Mains") && (
      <div className="surface-card p-4 flex items-center gap-3.5 is-interactive">
        <i className="icon-grip-vertical text-[14px] shrink-0 cursor-grab u-color-text-tertiary" />
        <span className="grid place-items-center size-11 rounded-xl shrink-0 bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
          <i className="icon-utensils text-[18px]" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[13px] font-semibold">Mains</p>
            <span className="badge-soft badge-primary !text-[10px]">
              62% of sales
            </span>
          </div>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            18 items · Avg. $16.20
          </p>
          <div className="w-full h-1.5 rounded-full overflow-hidden mt-2 max-w-[220px] bg-[var(--surface-sunken)]">
            <div className="h-full rounded-full w-[62%] bg-[var(--color-primary-500)]" />
          </div>
        </div>
        <span className="text-[11px] shrink-0 u-color-text-tertiary hidden sm:block">
          18 items
        </span>
        <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
          <button
            type="button"
            className="hs-dropdown-toggle header-icon-btn !size-8"
            aria-haspopup="menu"
            aria-expanded="false"
            aria-label="گزینه‌های بیشتر"
          >
            <i className="icon-more-vertical text-[14px]" />
          </button>
          <div
            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
            role="menu"
            aria-orientation="vertical"
          >
            <Link
              to={all_routes.menuCategoryAdd}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-edit text-[13px]" />
              ویرایش
            </Link>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-eye-off text-[13px]" />
              Hide
            </button>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] u-color-color-danger-600"
              onClick={() =>
                askDelete(
                  "Mains",
                  "Delete Mains?",
                  "This will permanently remove Mains and unassign its 18 menu items. This cannot be undone.",
                )
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              حذف
            </button>
          </div>
        </div>
      </div>
    )}
    {!deleted.includes("Desserts") && (
      <div className="surface-card p-4 flex items-center gap-3.5 is-interactive">
        <i className="icon-grip-vertical text-[14px] shrink-0 cursor-grab u-color-text-tertiary" />
        <span className="grid place-items-center size-11 rounded-xl shrink-0 bg-[var(--color-accent-50)] text-[var(--color-accent-600)]">
          <i className="icon-cake-slice text-[18px]" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[13px] font-semibold">Desserts</p>
            <span className="badge-soft badge-neutral !text-[10px]">
              12% of sales
            </span>
          </div>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            6 items · Avg. $7.10
          </p>
          <div className="w-full h-1.5 rounded-full overflow-hidden mt-2 max-w-[220px] bg-[var(--surface-sunken)]">
            <div className="h-full rounded-full w-[12%] bg-[var(--color-accent-500)]" />
          </div>
        </div>
        <span className="text-[11px] shrink-0 u-color-text-tertiary hidden sm:block">
          6 items
        </span>
        <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
          <button
            type="button"
            className="hs-dropdown-toggle header-icon-btn !size-8"
            aria-haspopup="menu"
            aria-expanded="false"
            aria-label="گزینه‌های بیشتر"
          >
            <i className="icon-more-vertical text-[14px]" />
          </button>
          <div
            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
            role="menu"
            aria-orientation="vertical"
          >
            <Link
              to={all_routes.menuCategoryAdd}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-edit text-[13px]" />
              ویرایش
            </Link>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-eye-off text-[13px]" />
              Hide
            </button>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] u-color-color-danger-600"
              onClick={() =>
                askDelete(
                  "Desserts",
                  "Delete Desserts?",
                  "This will permanently remove Desserts and unassign its 6 menu items. This cannot be undone.",
                )
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              حذف
            </button>
          </div>
        </div>
      </div>
    )}
    {!deleted.includes("Beverages") && (
      <div className="surface-card p-4 flex items-center gap-3.5 is-interactive">
        <i className="icon-grip-vertical text-[14px] shrink-0 cursor-grab u-color-text-tertiary" />
        <span className="grid place-items-center size-11 rounded-xl shrink-0 bg-[var(--color-info-50)] text-[var(--color-info-600)]">
          <i className="icon-glass-water text-[18px]" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[13px] font-semibold">Beverages</p>
            <span className="badge-soft badge-info !text-[10px]">
              8% of sales
            </span>
          </div>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            10 items · Avg. $4.30
          </p>
          <div className="w-full h-1.5 rounded-full overflow-hidden mt-2 max-w-[220px] bg-[var(--surface-sunken)]">
            <div className="h-full rounded-full w-[8%] bg-[var(--color-info-500)]" />
          </div>
        </div>
        <span className="text-[11px] shrink-0 u-color-text-tertiary hidden sm:block">
          10 items
        </span>
        <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
          <button
            type="button"
            className="hs-dropdown-toggle header-icon-btn !size-8"
            aria-haspopup="menu"
            aria-expanded="false"
            aria-label="گزینه‌های بیشتر"
          >
            <i className="icon-more-vertical text-[14px]" />
          </button>
          <div
            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
            role="menu"
            aria-orientation="vertical"
          >
            <Link
              to={all_routes.menuCategoryAdd}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-edit text-[13px]" />
              ویرایش
            </Link>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-eye-off text-[13px]" />
              Hide
            </button>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] u-color-color-danger-600"
              onClick={() =>
                askDelete(
                  "Beverages",
                  "Delete Beverages?",
                  "This will permanently remove Beverages and unassign its 10 menu items. This cannot be undone.",
                )
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              حذف
            </button>
          </div>
        </div>
      </div>
    )}
    {!deleted.includes("Seasonal Specials") && (
      <div className="surface-card p-4 flex items-center gap-3.5 is-interactive opacity-[0.65]">
        <i className="icon-grip-vertical text-[14px] shrink-0 cursor-grab u-color-text-tertiary" />
        <span className="grid place-items-center size-11 rounded-xl shrink-0 bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
          <i className="icon-eye-off text-[18px]" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[13px] font-semibold">Seasonal Specials</p>
            <span className="badge-soft badge-neutral !text-[10px]">مخفی</span>
          </div>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            2 items · Not visible to guests
          </p>
          <div className="w-full h-1.5 rounded-full overflow-hidden mt-2 max-w-[220px] bg-[var(--surface-sunken)]">
            <div className="h-full rounded-full w-[0%]" />
          </div>
        </div>
        <span className="text-[11px] shrink-0 u-color-text-tertiary hidden sm:block">
          2 items
        </span>
        <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
          <button
            type="button"
            className="hs-dropdown-toggle header-icon-btn !size-8"
            aria-haspopup="menu"
            aria-expanded="false"
            aria-label="گزینه‌های بیشتر"
          >
            <i className="icon-more-vertical text-[14px]" />
          </button>
          <div
            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
            role="menu"
            aria-orientation="vertical"
          >
            <Link
              to={all_routes.menuCategoryAdd}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-edit text-[13px]" />
              ویرایش
            </Link>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-eye text-[13px]" />
              Unhide
            </button>
            <button
              type="button"
              className="w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] u-color-color-danger-600"
              onClick={() =>
                askDelete(
                  "Seasonal Specials",
                  "Delete Seasonal Specials?",
                  "This will permanently remove Seasonal Specials and unassign its 2 menu items. This cannot be undone.",
                )
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              حذف
            </button>
          </div>
        </div>
      </div>
    )}
    <Link
      to={all_routes.menuCategoryAdd}
      className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed u-border-color-border-subtle text-[12.5px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--color-primary-600)] hover:border-[var(--color-primary-400)] transition-colors"
    >
      <i className="icon-plus text-[13px]" />
      Add New Category
    </Link>
  </div>
</main>
   <ConfirmDeleteModal
     request={deleteRequest}
     onClose={() => setDeleteRequest(null)}
   />
   </>
  );
};

export default MenuCategories;

