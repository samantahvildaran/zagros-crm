import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ProductCollections = () => {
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
            <h1 className="font-display font-bold text-[19px]">مجموعه‌ها</h1>
          </div>
          <Link
            to={all_routes.collectionAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Create Collection
          </Link>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Collections
            </p>
            <p className="text-[19px] font-bold mt-0.5">6</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">ویژه</p>
            <p className="text-[19px] font-bold mt-0.5">2</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Total Products
            </p>
            <p className="text-[19px] font-bold mt-0.5">168</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Top Performer
            </p>
            <p className="text-[19px] font-bold mt-0.5">Summer</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="surface-card !p-0 overflow-hidden is-interactive">
            <div className="h-28 grid place-items-center relative bg-[linear-gradient(135deg,var(--color-primary-400),var(--color-primary-600))]">
              <i className="icon-sun text-[26px] text-white" />{" "}
              <span className="absolute top-2.5 right-2.5 badge-soft badge-neutral !text-[10px]">
                ویژه
              </span>
            </div>
            <div className="p-3.5">
              <p className="text-[12.5px] font-semibold">Summer Essentials</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
                24 products · $18.4K revenue
              </p>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden is-interactive">
            <div className="h-28 grid place-items-center relative bg-[linear-gradient(135deg,#6366f1,#4338ca)]">
              <i className="icon-briefcase text-[26px] text-white" />{" "}
              <span className="absolute top-2.5 right-2.5 badge-soft badge-neutral !text-[10px]">
                ویژه
              </span>
            </div>
            <div className="p-3.5">
              <p className="text-[12.5px] font-semibold">Work From Home</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
                31 products · $24.1K revenue
              </p>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden is-interactive">
            <div className="h-28 grid place-items-center relative bg-[linear-gradient(135deg,#ec4899,#a21caf)]">
              <i className="icon-gift text-[26px] text-white" />
            </div>
            <div className="p-3.5">
              <p className="text-[12.5px] font-semibold">
                Gift Ideas Under $50
              </p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
                19 products · $9.2K revenue
              </p>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden is-interactive">
            <div className="h-28 grid place-items-center relative bg-[linear-gradient(135deg,#22c55e,#15803d)]">
              <i className="icon-leaf text-[26px] text-white" />
            </div>
            <div className="p-3.5">
              <p className="text-[12.5px] font-semibold">Eco-Friendly Picks</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
                27 products · $11.6K revenue
              </p>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden is-interactive">
            <div className="h-28 grid place-items-center relative bg-[linear-gradient(135deg,#f97316,#c2410c)]">
              <i className="icon-flame text-[26px] text-white" />
            </div>
            <div className="p-3.5">
              <p className="text-[12.5px] font-semibold">Trending Now</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
                42 products · $31.7K revenue
              </p>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden is-interactive opacity-[0.7]">
            <div className="h-28 grid place-items-center relative bg-[linear-gradient(135deg,var(--color-neutral-400),var(--color-neutral-600))]">
              <i className="icon-snowflake text-[26px] text-white" />{" "}
              <span className="absolute top-2.5 right-2.5 badge-soft badge-neutral !text-[10px]">
                Archived
              </span>
            </div>
            <div className="p-3.5">
              <p className="text-[12.5px] font-semibold">Winter Clearance</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
                25 products · $6.8K revenue
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ProductCollections;
