import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ProductGrid = () => {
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
            <h1 className="font-display font-bold text-[19px]">Product Grid</h1>
          </div>
          <Link
            to={all_routes.productList}
            className="header-icon-btn"
            aria-label="نمای فهرستی"
          >
            <i className="icon-list text-[14px]" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
          >
            <span className="absolute top-2 left-2 badge-soft badge-warning !text-[9px] z-10">
              Bestseller
            </span>
            <div className="h-24 grid place-items-center relative bg-[linear-gradient(135deg,var(--color-primary-100),var(--color-primary-300))]">
              <i className="icon-headphones text-[22px] text-[var(--color-primary-700)]" />
            </div>
            <div className="p-2.5">
              <p className="text-[11.5px] font-semibold truncate">
                Wireless Headphones
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
                <span className="text-[10px] text-[var(--text-tertiary)]">
                  4.8 (240)
                </span>
              </div>
              <p className="text-[11px] font-semibold mt-0.5">$129.00</p>
            </div>
          </Link>{" "}
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow"
          >
            <div className="h-24 grid place-items-center relative bg-[linear-gradient(135deg,var(--color-warning-100),var(--color-warning-300))]">
              <i className="icon-briefcase text-[22px] text-[var(--color-warning-700)]" />
            </div>
            <div className="p-2.5">
              <p className="text-[11.5px] font-semibold truncate">
                Leather Backpack
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
                <span className="text-[10px] text-[var(--text-tertiary)]">
                  4.6 (98)
                </span>
              </div>
              <p className="text-[11px] font-semibold mt-0.5">$84.00</p>
            </div>
          </Link>{" "}
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
          >
            <span className="absolute top-2 left-2 badge-soft badge-danger !text-[9px] z-10">
              Low stock
            </span>
            <div className="h-24 grid place-items-center relative bg-[linear-gradient(135deg,var(--color-success-100),var(--color-success-300))]">
              <i className="icon-watch text-[22px] text-[var(--color-success-700)]" />
            </div>
            <div className="p-2.5">
              <p className="text-[11.5px] font-semibold truncate">
                Fitness Tracker Band
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
                <span className="text-[10px] text-[var(--text-tertiary)]">
                  4.6 (156)
                </span>
              </div>
              <p className="text-[11px] font-semibold mt-0.5">$58.00</p>
            </div>
          </Link>{" "}
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow relative"
          >
            <span className="absolute top-2 left-2 badge-soft badge-success !text-[9px] z-10">
              New
            </span>
            <div className="h-24 grid place-items-center relative bg-[linear-gradient(135deg,var(--color-accent-100),var(--color-accent-300))]">
              <i className="icon-usb text-[22px] text-[var(--color-accent-700)]" />
            </div>
            <div className="p-2.5">
              <p className="text-[11.5px] font-semibold truncate">
                65W GaN Fast Charger
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
                <span className="text-[10px] text-[var(--text-tertiary)]">
                  4.3 (72)
                </span>
              </div>
              <p className="text-[11px] font-semibold mt-0.5">$29.00</p>
            </div>
          </Link>{" "}
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow"
          >
            <div className="h-24 grid place-items-center relative bg-[linear-gradient(135deg,var(--color-info-100),var(--color-info-300))]">
              <i className="icon-house text-[22px] text-[var(--color-info-700)]" />
            </div>
            <div className="p-2.5">
              <p className="text-[11.5px] font-semibold truncate">
                Smart LED Bulb
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
                <span className="text-[10px] text-[var(--text-tertiary)]">
                  4.5 (114)
                </span>
              </div>
              <p className="text-[11px] font-semibold mt-0.5">$19.00</p>
            </div>
          </Link>{" "}
          <Link
            to={all_routes.productDetails}
            className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow opacity-[0.6]"
          >
            <div className="h-24 grid place-items-center relative bg-[var(--surface-sunken)]">
              <i className="icon-package text-[22px] text-[var(--text-tertiary)]" />
            </div>
            <div className="p-2.5">
              <p className="text-[11.5px] font-semibold truncate">
                Travel Duffel Bag
              </p>
              <p className="text-[10px] mt-0.5 text-[var(--color-danger-600)]">
                Out of stock
              </p>
              <p className="text-[11px] font-semibold mt-0.5">$64.00</p>
            </div>
          </Link>
        </div>
      </main>
    </>
  );
};

export default ProductGrid;
