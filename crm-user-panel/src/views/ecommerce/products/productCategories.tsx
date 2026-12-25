import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ProductCategories = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.productExplorer}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <h1 className="font-display font-bold text-[19px]">دسته‌بندی‌ها</h1>
          </div>
          <Link
            to={all_routes.addCategories}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Category
          </Link>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Total Categories
            </p>
            <p className="text-[19px] font-bold mt-0.5">6</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Total Products
            </p>
            <p className="text-[19px] font-bold mt-0.5">612</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Top Category
            </p>
            <p className="text-[19px] font-bold mt-0.5">الکترونیک</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Empty Categories
            </p>
            <p className="text-[19px] font-bold mt-0.5">1</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="surface-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-10 rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <i className="icon-cpu text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">الکترونیک</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    284 products
                  </p>
                </div>
              </div>
              <span className="text-[11.5px] font-semibold">46%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[46%] bg-[var(--color-primary-500)]" />
            </div>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-10 rounded-lg bg-[var(--color-accent-50)] text-[var(--color-accent-600)]">
                  <i className="icon-headphones text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Accessories</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    142 products
                  </p>
                </div>
              </div>
              <span className="text-[11.5px] font-semibold">23%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[23%] bg-[var(--color-accent-500)]" />
            </div>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-10 rounded-lg bg-[var(--color-success-50)] text-[var(--color-success-600)]">
                  <i className="icon-house text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Smart Home</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    98 products
                  </p>
                </div>
              </div>
              <span className="text-[11.5px] font-semibold">16%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[16%] bg-[var(--color-success-500)]" />
            </div>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-10 rounded-lg bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
                  <i className="icon-dumbbell text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Sports & Outdoor</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    54 products
                  </p>
                </div>
              </div>
              <span className="text-[11.5px] font-semibold">9%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[9%] bg-[var(--color-warning-500)]" />
            </div>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-10 rounded-lg bg-[var(--color-info-50)] text-[var(--color-info-600)]">
                  <i className="icon-watch text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Wearables</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    32 products
                  </p>
                </div>
              </div>
              <span className="text-[11.5px] font-semibold">5%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[5%] bg-[var(--color-info-500)]" />
            </div>
          </div>
          <div className="surface-card p-4 opacity-[0.65]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-10 rounded-lg bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
                  <i className="icon-package-open text-[16px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Seasonal</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    0 products · empty
                  </p>
                </div>
              </div>
              <span className="text-[11.5px] font-semibold">0%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[0%] bg-[var(--text-tertiary)]" />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ProductCategories;
