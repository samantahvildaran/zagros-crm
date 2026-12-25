import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ProductExplorer = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Product Explorer
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              1,240 products across 18 categories
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.productGrid}
              className="header-icon-btn"
              aria-label="نمای شبکه‌ای"
            >
              <i className="icon-layout-grid text-[14px]" />
            </Link>{" "}
            <Link
              to={all_routes.productList}
              className="header-icon-btn"
              aria-label="نمای فهرستی"
            >
              <i className="icon-list text-[14px]" />
            </Link>{" "}
            <Link
              to={all_routes.productAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Product
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to={all_routes.productCategories}
            className="surface-card p-4 block hover:shadow-md transition-shadow"
          >
            <span className="icon-chip is-primary size-9">
              <i className="icon-tags text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">دسته‌بندی‌ها</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              18 categories
            </p>
          </Link>{" "}
          <Link
            to={all_routes.productBrands}
            className="surface-card p-4 block hover:shadow-md transition-shadow"
          >
            <span className="icon-chip is-info size-9">
              <i className="icon-badge-check text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">Brands</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              42 brands
            </p>
          </Link>{" "}
          <Link
            to={all_routes.productCollections}
            className="surface-card p-4 block hover:shadow-md transition-shadow"
          >
            <span className="icon-chip is-success size-9">
              <i className="icon-boxes text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">مجموعه‌ها</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              12 collections
            </p>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow"
          >
            <div className="h-28 grid place-items-center u-background-surface-sunken">
              <i className="icon-package text-[22px] u-color-text-tertiary" />
            </div>
            <div className="p-3">
              <p className="text-[12.5px] font-semibold">Wireless Headphones</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                $129.00 · 842 in stock
              </p>
            </div>
          </Link>{" "}
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow"
          >
            <div className="h-28 grid place-items-center u-background-surface-sunken">
              <i className="icon-package text-[22px] u-color-text-tertiary" />
            </div>
            <div className="p-3">
              <p className="text-[12.5px] font-semibold">Leather Backpack</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                $84.00 · 12 in stock
              </p>
            </div>
          </Link>
        </div>
      </main>
    </>
  );
};

export default ProductExplorer;
