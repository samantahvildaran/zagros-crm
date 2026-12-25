import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ProductMediaLibrary = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.productDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Media Library
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Wireless Headphones
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-upload text-[13px]" />
            بارگذاری
          </button>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Total Assets
            </p>
            <p className="text-[19px] font-bold mt-0.5">8</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">تصاویر</p>
            <p className="text-[19px] font-bold mt-0.5">6</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">Videos</p>
            <p className="text-[19px] font-bold mt-0.5">2</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Storage Used
            </p>
            <p className="text-[19px] font-bold mt-0.5">14.2 MB</p>
          </div>
        </div>
        <label className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl cursor-pointer border-2 border-dashed border-[var(--border-default)] bg-[var(--surface-sunken)]">
          <span className="grid place-items-center size-11 rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
            <i className="icon-image-up text-[18px]" />
          </span>{" "}
          <span className="block text-[12.5px] font-semibold">
            Drag & drop images or videos here
          </span>{" "}
          <span className="block text-[11.5px] text-[var(--text-tertiary)]">
            {"or "}
            <span className="text-[var(--color-primary-600)] font-semibold">
              browse to upload
            </span>
            {" · PNG, JPG, MP4 up to 20MB"}
          </span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="relative rounded-lg h-28 overflow-hidden group bg-[linear-gradient(135deg,var(--color-primary-300),var(--color-primary-500))]">
            <span className="absolute top-1.5 left-1.5 badge-soft badge-neutral !text-[9px] shadow-sm">
              اصلی
            </span>{" "}
            <span className="absolute bottom-1.5 right-1.5 grid place-items-center size-6 rounded-full bg-white/90">
              <i className="icon-more-vertical text-[12px]" />
            </span>
          </div>
          <div className="relative rounded-lg h-28 overflow-hidden bg-[linear-gradient(135deg,var(--color-accent-300),var(--color-accent-500))]" />
          <div className="relative rounded-lg h-28 overflow-hidden bg-[linear-gradient(135deg,var(--color-success-300),var(--color-success-500))]" />
          <div className="relative rounded-lg h-28 overflow-hidden bg-[linear-gradient(135deg,var(--color-warning-300),var(--color-warning-500))]" />
          <div className="relative rounded-lg h-28 overflow-hidden bg-[linear-gradient(135deg,var(--color-info-300),var(--color-info-500))]" />
          <div className="relative rounded-lg h-28 overflow-hidden flex items-center justify-center bg-[var(--color-neutral-900)]">
            <span className="grid place-items-center size-9 rounded-full bg-white/20">
              <i className="icon-play text-[16px] text-white" />
            </span>{" "}
            <span className="absolute bottom-1.5 left-1.5 text-[9px] font-semibold text-white bg-black/40 px-1.5 py-0.5 rounded">
              0:32
            </span>
          </div>
          <div className="relative rounded-lg h-28 overflow-hidden flex items-center justify-center bg-[var(--color-neutral-800)]">
            <span className="grid place-items-center size-9 rounded-full bg-white/20">
              <i className="icon-play text-[16px] text-white" />
            </span>{" "}
            <span className="absolute bottom-1.5 left-1.5 text-[9px] font-semibold text-white bg-black/40 px-1.5 py-0.5 rounded">
              1:14
            </span>
          </div>
          <div className="relative rounded-lg h-28 overflow-hidden bg-[linear-gradient(135deg,var(--color-danger-300),var(--color-danger-500))]" />
        </div>
      </main>
    </>
  );
};

export default ProductMediaLibrary;
