import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ProductBrands = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.productExplorer}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <h1 className="font-display font-bold text-[19px]">Brands</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search brands..."
                className="py-2 ps-8 pe-3 rounded-lg text-[12.5px]! outline-none bg-sunken-bordered w-44 sm:w-56"
              />
              <div className="absolute top-1/2 start-3 -translate-y-1/2 pointer-events-none flex">
                <i className="icon-search text-[13px] text-tertiary" />
              </div>
            </div>
            <Link
              to={all_routes.brandAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Brand
            </Link>
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <span className="grid place-items-center size-8 rounded-lg mb-2 bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
              <i className="icon-tags text-[14px]" />
            </span>
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Total Brands
            </p>
            <p className="text-[19px] font-bold mt-0.5">9</p>
          </div>
          <div className="surface-card p-4">
            <span className="grid place-items-center size-8 rounded-lg mb-2 bg-[var(--color-success-50)] text-[var(--color-success-600)]">
              <i className="icon-check text-[14px]" />
            </span>
            <p className="text-[11px] text-[var(--text-tertiary)]">فعال</p>
            <p className="text-[19px] font-bold mt-0.5">8</p>
          </div>
          <div className="surface-card p-4">
            <span className="grid place-items-center size-8 rounded-lg mb-2 bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
              <i className="icon-star text-[14px]" />
            </span>
            <p className="text-[11px] text-[var(--text-tertiary)]">Top Rated</p>
            <p className="text-[19px] font-bold mt-0.5">SoundWave</p>
          </div>
          <div className="surface-card p-4">
            <span className="grid place-items-center size-8 rounded-lg mb-2 bg-[var(--color-accent-50)] text-[var(--color-accent-600)]">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <p className="text-[11px] text-[var(--text-tertiary)]">
              New This Month
            </p>
            <p className="text-[19px] font-bold mt-0.5">2</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="surface-card p-4 is-interactive">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-11 rounded-xl font-display font-bold text-[14px] text-white bg-[linear-gradient(135deg,#6366f1,#4338ca)]">
                SW
              </span>{" "}
              <span className="badge-soft badge-success !text-[10px]">
                تأییدشده
              </span>
            </div>
            <p className="text-[13.5px] font-semibold mt-3">SoundWave</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              Audio & Headphones
            </p>
            <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-[var(--border-subtle)]">
              <span className="text-[11.5px] font-medium flex items-center gap-1">
                <i className="icon-package text-[11px] text-[var(--text-tertiary)]" />
                18 products
              </span>{" "}
              <span className="text-[11.5px] font-semibold flex items-center gap-1 text-[var(--color-warning-600)]">
                <i className="icon-star text-[11px]" />
                4.8
              </span>
            </div>
          </div>
          <div className="surface-card p-4 is-interactive">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-11 rounded-xl font-display font-bold text-[14px] text-white bg-[linear-gradient(135deg,#22c55e,#15803d)]">
                FT
              </span>{" "}
              <span className="badge-soft badge-success !text-[10px]">
                تأییدشده
              </span>
            </div>
            <p className="text-[13.5px] font-semibold mt-3">FitTrack</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              Wearables & Fitness
            </p>
            <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-[var(--border-subtle)]">
              <span className="text-[11.5px] font-medium flex items-center gap-1">
                <i className="icon-package text-[11px] text-[var(--text-tertiary)]" />
                ۱۲ محصول
              </span>{" "}
              <span className="text-[11.5px] font-semibold flex items-center gap-1 text-[var(--color-warning-600)]">
                <i className="icon-star text-[11px]" />
                4.6
              </span>
            </div>
          </div>
          <div className="surface-card p-4 is-interactive">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-11 rounded-xl font-display font-bold text-[14px] text-white bg-[linear-gradient(135deg,#f97316,#c2410c)]">
                VX
              </span>{" "}
              <span className="badge-soft badge-neutral !text-[10px]">New</span>
            </div>
            <p className="text-[13.5px] font-semibold mt-3">Voltix</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              Charging & Power
            </p>
            <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-[var(--border-subtle)]">
              <span className="text-[11.5px] font-medium flex items-center gap-1">
                <i className="icon-package text-[11px] text-[var(--text-tertiary)]" />
                7 products
              </span>{" "}
              <span className="text-[11.5px] font-semibold flex items-center gap-1 text-[var(--color-warning-600)]">
                <i className="icon-star text-[11px]" />
                4.3
              </span>
            </div>
          </div>
          <div className="surface-card p-4 is-interactive">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-11 rounded-xl font-display font-bold text-[14px] text-white bg-[linear-gradient(135deg,#ec4899,#a21caf)]">
                LM
              </span>{" "}
              <span className="badge-soft badge-success !text-[10px]">
                تأییدشده
              </span>
            </div>
            <p className="text-[13.5px] font-semibold mt-3">LumaHome</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              Smart Home
            </p>
            <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-[var(--border-subtle)]">
              <span className="text-[11.5px] font-medium flex items-center gap-1">
                <i className="icon-package text-[11px] text-[var(--text-tertiary)]" />
                21 products
              </span>{" "}
              <span className="text-[11.5px] font-semibold flex items-center gap-1 text-[var(--color-warning-600)]">
                <i className="icon-star text-[11px]" />
                4.5
              </span>
            </div>
          </div>
          <div className="surface-card p-4 is-interactive">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-11 rounded-xl font-display font-bold text-[14px] text-white bg-[linear-gradient(135deg,#06b6d4,#0e7490)]">
                NX
              </span>{" "}
              <span className="badge-soft badge-success !text-[10px]">
                تأییدشده
              </span>
            </div>
            <p className="text-[13.5px] font-semibold mt-3">Nexara</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              Computer Accessories
            </p>
            <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-[var(--border-subtle)]">
              <span className="text-[11.5px] font-medium flex items-center gap-1">
                <i className="icon-package text-[11px] text-[var(--text-tertiary)]" />
                14 products
              </span>{" "}
              <span className="text-[11.5px] font-semibold flex items-center gap-1 text-[var(--color-warning-600)]">
                <i className="icon-star text-[11px]" />
                4.4
              </span>
            </div>
          </div>
          <div className="surface-card p-4 is-interactive opacity-[0.65]">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-11 rounded-xl font-display font-bold text-[14px] text-white bg-[linear-gradient(135deg,#64748b,#334155)]">
                GR
              </span>{" "}
              <span className="badge-soft badge-neutral !text-[10px]">
                غیرفعال
              </span>
            </div>
            <p className="text-[13.5px] font-semibold mt-3">GripRun</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              Sports & Outdoor
            </p>
            <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-[var(--border-subtle)]">
              <span className="text-[11.5px] font-medium flex items-center gap-1">
                <i className="icon-package text-[11px] text-[var(--text-tertiary)]" />
                5 products
              </span>{" "}
              <span className="text-[11.5px] font-semibold flex items-center gap-1 text-[var(--color-warning-600)]">
                <i className="icon-star text-[11px]" />
                3.9
              </span>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ProductBrands;
