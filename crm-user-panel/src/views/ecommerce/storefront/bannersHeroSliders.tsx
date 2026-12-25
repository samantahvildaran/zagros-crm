import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";

const BannersHeroSliders = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.storefront}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Banners & Hero Sliders
              </h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                Homepage & campaign creatives
              </p>
            </div>
          </div>
          <Link
            to={all_routes.bannerSlideAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Slide
          </Link>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Hero Slides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg overflow-hidden border-subtle">
              <div className="h-24 grid place-items-center u-background-linear-gradient-135deg-color-primary-500-color-pr">
                <i className="icon-image text-[22px] u-color-fff" />
              </div>
              <div className="p-3">
                <p className="text-[12.5px] font-semibold">Summer Sale 2026</p>
                <p className="text-[11px] mt-0.5 text-tertiary">
                  Slide 1 · Active
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border-subtle">
              <div className="h-24 grid place-items-center u-background-linear-gradient-135deg-f59e0b-b45309">
                <i className="icon-image text-[22px] u-color-fff" />
              </div>
              <div className="p-3">
                <p className="text-[12.5px] font-semibold">New Arrivals</p>
                <p className="text-[11px] mt-0.5 text-tertiary">
                  Slide 2 · Active
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border-subtle">
              <div className="h-24 grid place-items-center u-background-linear-gradient-135deg-10b981-047857">
                <i className="icon-image text-[22px] u-color-fff" />
              </div>
              <div className="p-3">
                <p className="text-[12.5px] font-semibold">
                  Free Shipping Week
                </p>
                <p className="text-[11px] mt-0.5 text-tertiary">
                  Slide 3 · Scheduled
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Slide Settings — Summer Sale 2026
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Heading
              </label>{" "}
              <input
                type="text"
                className="w-full field-control"
                defaultValue="Summer Sale — Up to 40% Off"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Button Link
              </label>{" "}
              <input
                type="text"
                className="w-full field-control"
                defaultValue="/collections/summer-sale"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Starts
              </label>
              <DatePicker defaultValue="25-07-2026" />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Ends
              </label>
              <DatePicker defaultValue="15-08-2026" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </button>{" "}
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            ذخیره تغییرات
          </button>
        </div>
      </main>
    </>
  );
};

export default BannersHeroSliders;
