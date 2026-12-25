import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const StoreLanguages = () => {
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
                Store Languages
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                4 languages · auto-translate
              </p>
            </div>
          </div>
          <Link
            to={all_routes.languageAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Language
          </Link>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Active Languages
          </h2>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">English (US)</span>{" "}
              <span className="flex items-center gap-2">
                <span className="badge-soft badge-info">پیش‌فرض</span>
                <span className="badge-soft badge-success">
                  100% translated
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">Spanish (ES)</span>{" "}
              <span className="badge-soft badge-success">100% translated</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">French (FR)</span>{" "}
              <span className="badge-soft badge-warning">86% translated</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">German (DE)</span>{" "}
              <span className="badge-soft badge-warning">72% translated</span>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Translation Settings
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Auto-translate new products with AI
              </span>{" "}
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Show language switcher in header
              </span>{" "}
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Detect visitor language automatically
              </span>{" "}
              <label className="toggle-switch">
                <input type="checkbox" />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </button>{" "}
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            ذخیره تنظیمات
          </button>
        </div>
      </main>
    </>
  );
};

export default StoreLanguages;
