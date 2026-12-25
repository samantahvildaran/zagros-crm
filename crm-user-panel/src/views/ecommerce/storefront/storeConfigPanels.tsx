import { Link } from "react-router-dom";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

// Cancel / Discard / Reset close the dialog; each panel's primary button saves.
export type StorePanelId =
  | "tpl-store-settings"
  | "tpl-homepage-builder"
  | "tpl-theme-customizer"
  | "tpl-navigation-menu"
  | "tpl-announcement-bar"
  | "tpl-banners-hero-sliders"
  | "tpl-storefront-landing-pages"
  | "tpl-seo-settings"
  | "tpl-domain-settings"
  | "tpl-store-languages"
  | "tpl-store-currencies"
  | "tpl-tax-settings"
  | "tpl-shipping-zones"
  | "tpl-payment-methods"
  | "tpl-checkout-customization"
  | "tpl-email-templates"
  | "tpl-notification-settings"
  | "tpl-product-media-library";

interface StoreConfigPanelProps {
  id: StorePanelId;
  onClose: () => void;
  // The primary button's label ("Save Settings", "Publish Changes"…).
  onSave: (action: string) => void;
}

const StoreConfigPanel = ({ id, onClose, onSave }: StoreConfigPanelProps) => {
  switch (id) {
    case "tpl-store-settings":
      return (
        <>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Business Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Store Name
                </label>
                <input type="text" defaultValue="Dream Admin Store" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Support Email
                </label>
                <input type="text" defaultValue="support@dreamsiot-store.com" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Support Phone
                </label>
                <input type="text" defaultValue="+1 (415) 555-0182" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Store Timezone
                </label>
                <Select
                  options={[
                    { value: "(GMT-08:00) Pacific Time", label: "(GMT-08:00) Pacific Time" },
                    { value: "(GMT-05:00) Eastern Time", label: "(GMT-05:00) Eastern Time" },
                    { value: "(GMT+00:00) UTC", label: "(GMT+00:00) UTC" },
                  ]}
                  defaultValue="(GMT-08:00) Pacific Time"
                />
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Business Location</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  آدرس
                </label>
                <input type="text" defaultValue="248 Market Street, Suite 400" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  شهر
                </label>
                <input type="text" defaultValue="San Francisco" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  کشور
                </label>
                <input type="text" defaultValue="United States" className="w-full field-control" />
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Store Policies</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Require account to checkout</span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Show refund & return policy on product pages</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Enable store-wide cookie consent banner</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-homepage-builder":
      return (
        <>
          <div className="flex items-center justify-end gap-2 mb-1">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-eye text-[13px]" />
              پیش‌نمایش
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Publish")}>
              <i className="icon-check text-[13px]" />
              Publish
            </button>
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Page Sections</h2>
              <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
                <i className="icon-plus text-[12px]" />
                Add Section
              </button>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  <i className="icon-image text-[14px] u-color-color-primary-600" />
                  Hero Slider
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">Visible</span>
                  <i className="icon-settings text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  <i className="icon-tag text-[14px] u-color-color-primary-600" />
                  Featured Collections
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">Visible</span>
                  <i className="icon-settings text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  <i className="icon-flame text-[14px] u-color-color-primary-600" />
                  Best Sellers Grid
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">Visible</span>
                  <i className="icon-settings text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  <i className="icon-message-square-quote text-[14px] u-color-color-primary-600" />
                  Customer Testimonials
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-warning">مخفی</span>
                  <i className="icon-settings text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  <i className="icon-mail text-[14px] u-color-color-primary-600" />
                  Newsletter Signup
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">Visible</span>
                  <i className="icon-settings text-[13px] u-color-text-tertiary" />
                </span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Layout Preview</h2>
            <div className="rounded-lg p-6 text-center u-background-surface-sunken_border-1px-dashed-border-default">
              <i className="icon-layout-template text-[26px] u-color-text-tertiary" />
              <p className="text-[12.5px] mt-2 font-medium">Live preview renders in the storefront canvas</p>
              <p className="text-[11px] mt-1 u-color-text-tertiary">Last saved 8 minutes ago by Amelia Hart</p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={onClose}>
              Discard
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Layout")}>
              <i className="icon-check text-[13px]" />
              Save Layout
            </button>
          </div>
        </>
      );
    case "tpl-theme-customizer":
      return (
        <>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Active Theme</h2>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                <i className="icon-paintbrush text-[14px] u-color-color-primary-600" />
                راداسافت <span className="text-[11px] font-normal u-color-text-tertiary">V1.0</span>
              </span>
              <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
                Browse Themes
              </button>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Color Palette</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  اصلی
                </label>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="size-8 rounded-lg shrink-0 u-background-color-primary-600_border-1px-solid-border-subtle" />
                  <input
                    type="text"
                    defaultValue="#187F65"
                    className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Accent
                </label>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="size-8 rounded-lg shrink-0 u-background-f59e0b_border-1px-solid-border-subtle" />
                  <input
                    type="text"
                    defaultValue="#F59E0B"
                    className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Background
                </label>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="size-8 rounded-lg shrink-0 u-background-ffffff_border-1px-solid-border-subtle" />
                  <input
                    type="text"
                    defaultValue="#FFFFFF"
                    className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Text
                </label>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="size-8 rounded-lg shrink-0 u-background-111827_border-1px-solid-border-subtle" />
                  <input
                    type="text"
                    defaultValue="#111827"
                    className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">تایپوگرافی</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Heading Font
                </label>
                <Select
                  options={[
                    { value: "Sora", label: "Sora" },
                    { value: "Poppins", label: "Poppins" },
                    { value: "Inter", label: "Inter" },
                  ]}
                  defaultValue="Sora"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Body Font
                </label>
                <Select
                  options={[
                    { value: "Inter", label: "Inter" },
                    { value: "Nunito Sans", label: "Nunito Sans" },
                    { value: "Roboto", label: "Roboto" },
                  ]}
                  defaultValue="Inter"
                />
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Layout</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="layout-option flex items-center gap-2.5 p-3 rounded-lg cursor-pointer u-background-surface-sunken_border-1px-solid-border-subtle">
                <input type="radio" name="modalLayout" className="u-accent-color-color-primary-600" />
                <span className="text-[12.5px] font-medium">Wide</span>
              </label>
              <label className="layout-option flex items-center gap-2.5 p-3 rounded-lg cursor-pointer bg-[var(--surface-sunken)] border border-[var(--color-primary-500)]">
                <input type="radio" name="modalLayout" defaultChecked className="u-accent-color-color-primary-600" />
                <span className="text-[12.5px] font-medium">Boxed</span>
              </label>
              <label className="layout-option flex items-center gap-2.5 p-3 rounded-lg cursor-pointer u-background-surface-sunken_border-1px-solid-border-subtle">
                <input type="radio" name="modalLayout" className="u-accent-color-color-primary-600" />
                <span className="text-[12.5px] font-medium">Full Bleed</span>
              </label>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={onClose}>
              Reset to Default
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Apply Theme")}>
              <i className="icon-check text-[13px]" />
              Apply Theme
            </button>
          </div>
        </>
      );
    case "tpl-navigation-menu":
      return (
        <>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Header Menu</h2>
              <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
                <i className="icon-plus text-[12px]" />
                Add Menu Item
              </button>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  خانه<span className="text-[11px] font-normal u-color-text-tertiary">→ /</span>
                </span>
                <i className="icon-pencil text-[13px] u-color-text-tertiary" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  Shop <span className="badge-soft badge-info !text-[10px]">Mega Menu</span>
                </span>
                <i className="icon-pencil text-[13px] u-color-text-tertiary" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  Collections <span className="text-[11px] font-normal u-color-text-tertiary">→ /collections</span>
                </span>
                <i className="icon-pencil text-[13px] u-color-text-tertiary" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  About Us <span className="text-[11px] font-normal u-color-text-tertiary">→ /about</span>
                </span>
                <i className="icon-pencil text-[13px] u-color-text-tertiary" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  تماس<span className="text-[11px] font-normal u-color-text-tertiary">→ /contact</span>
                </span>
                <i className="icon-pencil text-[13px] u-color-text-tertiary" />
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Footer Menu Columns</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 rounded-lg u-background-surface-sunken">
                <p className="text-[12px] font-semibold mb-1.5">شرکت</p>
                <p className="text-[11px] u-color-text-tertiary">About · Careers · Press</p>
              </div>
              <div className="p-3 rounded-lg u-background-surface-sunken">
                <p className="text-[12px] font-semibold mb-1.5">پشتیبانی</p>
                <p className="text-[11px] u-color-text-tertiary">Help Center · Returns · Shipping</p>
              </div>
              <div className="p-3 rounded-lg u-background-surface-sunken">
                <p className="text-[12px] font-semibold mb-1.5">Legal</p>
                <p className="text-[11px] u-color-text-tertiary">Privacy · Terms · Cookies</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Menu")}>
              <i className="icon-check text-[13px]" />
              Save Menu
            </button>
          </div>
        </>
      );
    case "tpl-announcement-bar":
      return (
        <>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-2.5 text-center text-[12px] font-medium u-background-color-primary-600_color-fff">
              {" "}
              Free shipping on orders over $50 · Use code <strong>SHIP50</strong> at checkout{" "}
            </div>
            <div className="p-4">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                Live Preview
              </p>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Message Content</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Announcement Text
                </label>
                <input
                  type="text"
                  defaultValue="Free shipping on orders over $50 · Use code SHIP50 at checkout"
                  className="w-full field-control"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Link URL
                  </label>
                  <input type="text" defaultValue="/collections/all" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Background Color
                  </label>
                  <input type="text" defaultValue="#4F46E5" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Text Color
                  </label>
                  <input type="text" defaultValue="#FFFFFF" className="w-full field-control" />
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Display Rules</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Show bar on all pages</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Allow customers to dismiss</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Rotate multiple messages</span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Changes")}>
              <i className="icon-check text-[13px]" />
              ذخیره تغییرات
            </button>
          </div>
        </>
      );
    case "tpl-banners-hero-sliders":
      return (
        <>
          <div className="flex items-center justify-end mb-1">
            <Link to={all_routes.bannerSlideAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Slide
            </Link>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Hero Slides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                <div className="h-24 grid place-items-center u-background-linear-gradient-135deg-color-primary-500-color-pr">
                  <i className="icon-image text-[22px] u-color-fff" />
                </div>
                <div className="p-3">
                  <p className="text-[12.5px] font-semibold">Summer Sale 2026</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">Slide 1 · Active</p>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                <div className="h-24 grid place-items-center u-background-linear-gradient-135deg-f59e0b-b45309">
                  <i className="icon-image text-[22px] u-color-fff" />
                </div>
                <div className="p-3">
                  <p className="text-[12.5px] font-semibold">New Arrivals</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">Slide 2 · Active</p>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                <div className="h-24 grid place-items-center u-background-linear-gradient-135deg-10b981-047857">
                  <i className="icon-image text-[22px] u-color-fff" />
                </div>
                <div className="p-3">
                  <p className="text-[12.5px] font-semibold">Free Shipping Week</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">Slide 3 · Scheduled</p>
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Slide Settings — Summer Sale 2026</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Heading
                </label>
                <input type="text" defaultValue="Summer Sale — Up to 40% Off" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Button Link
                </label>
                <input type="text" defaultValue="/collections/summer-sale" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Starts
                </label>
                <div className="relative">
                  <FlatpickrInput
                    className="w-full field-control pe-9"
                    placeholder="dd-mm-yyyy"
                    options={{ dateFormat: "d-m-Y" }}
                    defaultValue="25-07-2026"
                    valueFormat="Y-m-d"
                  />
                  <i className="icon-calendar absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Ends
                </label>
                <div className="relative">
                  <FlatpickrInput
                    className="w-full field-control pe-9"
                    placeholder="dd-mm-yyyy"
                    options={{ dateFormat: "d-m-Y" }}
                    defaultValue="15-08-2026"
                    valueFormat="Y-m-d"
                  />
                  <i className="icon-calendar absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Changes")}>
              <i className="icon-check text-[13px]" />
              ذخیره تغییرات
            </button>
          </div>
        </>
      );
    case "tpl-storefront-landing-pages":
      return (
        <>
          <div className="flex items-center justify-end mb-1">
            <Link to={all_routes.landingPageAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              New Landing Page
            </Link>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[12.5px]">
                <thead>
                  <tr className="text-left u-background-surface-sunken">
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Page
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      URL
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      وضعیت
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Visits
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    />
                  </tr>
                </thead>
                <tbody>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">Black Friday 2026</td>
                    <td className="px-4 py-3 u-color-text-tertiary">/lp/black-friday</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-warning">زمان‌بندی‌شده</span>
                    </td>
                    <td className="px-4 py-3">—</td>
                    <td className="px-4 py-3 text-right">
                      <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">Summer Sale</td>
                    <td className="px-4 py-3 u-color-text-tertiary">/lp/summer-sale</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">زنده</span>
                    </td>
                    <td className="px-4 py-3">12,480</td>
                    <td className="px-4 py-3 text-right">
                      <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">New Customer Welcome</td>
                    <td className="px-4 py-3 u-color-text-tertiary">/lp/welcome</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">زنده</span>
                    </td>
                    <td className="px-4 py-3">4,092</td>
                    <td className="px-4 py-3 text-right">
                      <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">Spring Preview (draft)</td>
                    <td className="px-4 py-3 u-color-text-tertiary">/lp/spring-preview</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-neutral">پیش‌نویس</span>
                    </td>
                    <td className="px-4 py-3">—</td>
                    <td className="px-4 py-3 text-right">
                      <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Page Templates</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <i className="icon-percent text-[16px] u-color-color-primary-600" />
                <p className="text-[12.5px] font-semibold mt-2">Sale & Discount</p>
              </div>
              <div className="p-3.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <i className="icon-package text-[16px] u-color-color-primary-600" />
                <p className="text-[12.5px] font-semibold mt-2">Product Launch</p>
              </div>
              <div className="p-3.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <i className="icon-gift text-[16px] u-color-color-primary-600" />
                <p className="text-[12.5px] font-semibold mt-2">Holiday Campaign</p>
              </div>
            </div>
          </div>
        </>
      );
    case "tpl-seo-settings":
      return (
        <>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Default Meta Tags</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Meta Title
                </label>
                <input
                  type="text"
                  defaultValue="Dream Admin Store — Smart Home & IoT Devices"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  className="w-full field-control"
                  defaultValue="Shop the latest smart home devices, sensors &amp; IoT gadgets with free shipping on orders over $50."
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Social Share Image
                </label>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="grid place-items-center size-14 rounded-lg u-background-surface-sunken_border-1px-dashed-border-default">
                    <i className="icon-image text-[16px] u-color-text-tertiary" />
                  </span>
                  <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
                    Upload Image
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Sitemap & Indexing</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-file-text text-[14px] u-color-color-primary-600" />
                  sitemap.xml
                </span>
                <span className="badge-soft badge-success">248 URLs indexed</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Auto-regenerate sitemap on publish</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Allow search engines to index store</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">robots.txt</h2>
            <textarea
              rows={4}
              className="w-full py-2 px-2.5 rounded-lg text-[12px] font-mono outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              defaultValue={
                "User-agent: *\nDisallow: /checkout/\nDisallow: /admin/\nSitemap: https://dreamsiot-store.com/sitemap.xml"
              }
            />
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-domain-settings":
      return (
        <>
          <div className="flex items-center justify-end mb-1">
            <Link to={all_routes.domainAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Domain
            </Link>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[12.5px]">
                <thead>
                  <tr className="text-left u-background-surface-sunken">
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      دامنه
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      نوع
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      SSL
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      وضعیت
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    />
                  </tr>
                </thead>
                <tbody>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">dreamsiot-store.com</td>
                    <td className="px-4 py-3 u-color-text-tertiary">اصلی</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">Secured</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">متصل</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <i className="icon-settings text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">www.dreamsiot-store.com</td>
                    <td className="px-4 py-3 u-color-text-tertiary">Redirect</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">Secured</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">متصل</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <i className="icon-settings text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">shop.dreamsiot.io</td>
                    <td className="px-4 py-3 u-color-text-tertiary">Secondary</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-warning">در انتظار</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-warning">Verifying</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <i className="icon-settings text-[13px] u-color-text-tertiary" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">DNS Records — shop.dreamsiot.io</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[12.5px]">
                <thead>
                  <tr className="text-left">
                    <th
                      className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      نوع
                    </th>
                    <th
                      className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Host
                    </th>
                    <th
                      className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      مقدار
                    </th>
                    <th
                      className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      TTL
                    </th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="py-2">A</td>
                    <td className="py-2">@</td>
                    <td className="py-2">76.76.21.61</td>
                    <td className="py-2">3600</td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="py-2">CNAME</td>
                    <td className="py-2">shop</td>
                    <td className="py-2">cname.dreamsiot-store.com</td>
                    <td className="py-2">3600</td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="py-2">TXT</td>
                    <td className="py-2">@</td>
                    <td className="py-2">dreamsiot-verify=8f2ad91</td>
                    <td className="py-2">3600</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-store-languages":
      return (
        <>
          <div className="flex items-center justify-end mb-1">
            <Link to={all_routes.languageAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Language
            </Link>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Active Languages</h2>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">English (US)</span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-info">پیش‌فرض</span>
                  <span className="badge-soft badge-success">100% translated</span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Spanish (ES)</span>
                <span className="badge-soft badge-success">100% translated</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">French (FR)</span>
                <span className="badge-soft badge-warning">86% translated</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">German (DE)</span>
                <span className="badge-soft badge-warning">72% translated</span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Translation Settings</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Auto-translate new products with AI</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Show language switcher in header</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Detect visitor language automatically</span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-store-currencies":
      return (
        <>
          <div className="flex items-center justify-end mb-1">
            <Link to={all_routes.currencyAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Currency
            </Link>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[12.5px]">
                <thead>
                  <tr className="text-left u-background-surface-sunken">
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      ارز
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Symbol
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Exchange Rate
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Rounding
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      وضعیت
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">US Dollar (USD)</td>
                    <td className="px-4 py-3">$</td>
                    <td className="px-4 py-3 u-color-text-tertiary">1.00</td>
                    <td className="px-4 py-3 u-color-text-tertiary">0.00</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-info">پیش‌فرض</span>
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">Euro (EUR)</td>
                    <td className="px-4 py-3">€</td>
                    <td className="px-4 py-3 u-color-text-tertiary">0.92</td>
                    <td className="px-4 py-3 u-color-text-tertiary">0.05</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">فعال</span>
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">British Pound (GBP)</td>
                    <td className="px-4 py-3">£</td>
                    <td className="px-4 py-3 u-color-text-tertiary">0.79</td>
                    <td className="px-4 py-3 u-color-text-tertiary">0.05</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">فعال</span>
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">Indian Rupee (INR)</td>
                    <td className="px-4 py-3">₹</td>
                    <td className="px-4 py-3 u-color-text-tertiary">83.12</td>
                    <td className="px-4 py-3 u-color-text-tertiary">1.00</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">فعال</span>
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">Australian Dollar (AUD)</td>
                    <td className="px-4 py-3">$</td>
                    <td className="px-4 py-3 u-color-text-tertiary">1.51</td>
                    <td className="px-4 py-3 u-color-text-tertiary">0.05</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-neutral">غیرفعال</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Display Settings</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Auto-detect customer currency by location</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Sync exchange rates daily</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-tax-settings":
      return (
        <>
          <div className="flex items-center justify-end mb-1">
            <Link to={all_routes.taxRegionAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Tax Region
            </Link>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[12.5px]">
                <thead>
                  <tr className="text-left u-background-surface-sunken">
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      منطقه
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Tax Name
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      نرخ
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      Applies To
                    </th>
                    <th
                      className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                      scope="col"
                    >
                      وضعیت
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">California, US</td>
                    <td className="px-4 py-3 u-color-text-tertiary">CA State Sales Tax</td>
                    <td className="px-4 py-3">7.25%</td>
                    <td className="px-4 py-3 u-color-text-tertiary">همه محصولات</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">فعال</span>
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">New York, US</td>
                    <td className="px-4 py-3 u-color-text-tertiary">NY State Sales Tax</td>
                    <td className="px-4 py-3">8.875%</td>
                    <td className="px-4 py-3 u-color-text-tertiary">همه محصولات</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">فعال</span>
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">European Union</td>
                    <td className="px-4 py-3 u-color-text-tertiary">VAT</td>
                    <td className="px-4 py-3">20%</td>
                    <td className="px-4 py-3 u-color-text-tertiary">همه محصولات</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-success">فعال</span>
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="px-4 py-3 font-medium">United Kingdom</td>
                    <td className="px-4 py-3 u-color-text-tertiary">UK VAT</td>
                    <td className="px-4 py-3">20%</td>
                    <td className="px-4 py-3 u-color-text-tertiary">همه محصولات</td>
                    <td className="px-4 py-3">
                      <span className="badge-soft badge-neutral">غیرفعال</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Tax Calculation</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Prices include tax</span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Charge tax on shipping</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Exempt wholesale & B2B customers</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-shipping-zones":
      return (
        <>
          <div className="flex items-center justify-end mb-1">
            <Link to={all_routes.shippingZoneAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Zone
            </Link>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Zones & Rates</h2>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">
                  Continental US <span className="text-[11px] font-normal u-color-text-tertiary">· 48 states</span>
                </span>
                <span className="text-[12px]">$4.99 · Free over $50</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Alaska & Hawaii</span>
                <span className="text-[12px]">$12.99</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Canada</span>
                <span className="text-[12px]">$14.99 · Free over $100</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">European Union</span>
                <span className="text-[12px]">€19.99</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Rest of World</span>
                <span className="text-[12px]">$29.99</span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Connected Carriers</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-truck text-[14px] u-color-color-primary-600" />
                  UPS
                </span>
                <span className="badge-soft badge-success">متصل</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-truck text-[14px] u-color-color-primary-600" />
                  FedEx
                </span>
                <span className="badge-soft badge-success">متصل</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-truck text-[14px] u-color-color-primary-600" />
                  USPS
                </span>
                <span className="badge-soft badge-success">متصل</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-truck text-[14px] u-color-text-tertiary" />
                  DHL Express
                </span>
                <button type="button" className="btn btn-outline !text-[11px] !py-1">
                  Connect
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-payment-methods":
      return (
        <>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Payment Gateways</h2>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-credit-card text-[14px] u-color-color-primary-600" />
                  Stripe{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">Cards, Apple Pay, Google Pay</span>
                </span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-credit-card text-[14px] u-color-color-primary-600" />
                  PayPal
                </span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-credit-card text-[14px] u-color-color-primary-600" />
                  Apple Pay
                </span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-credit-card text-[14px] u-color-color-primary-600" />
                  Google Pay
                </span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-coins text-[14px] u-color-text-tertiary" />
                  Klarna (Buy Now, Pay Later)
                </span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-bitcoin text-[14px] u-color-text-tertiary" />
                  Crypto (Coinbase Commerce)
                </span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Manual Payments</h2>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                <i className="icon-banknote text-[14px] u-color-text-tertiary" />
                Bank Transfer / Cash on Delivery
              </span>
              <label className="toggle-switch">
                <input type="checkbox" />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-checkout-customization":
      return (
        <>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Checkout Steps</h2>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold u-background-color-primary-100_color-color-primary-700">
                    1
                  </span>
                  Contact Information
                </span>
                <span className="badge-soft badge-success">Required</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold u-background-color-primary-100_color-color-primary-700">
                    2
                  </span>
                  Shipping Address
                </span>
                <span className="badge-soft badge-success">Required</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold u-background-color-primary-100_color-color-primary-700">
                    3
                  </span>
                  Delivery Method
                </span>
                <span className="badge-soft badge-success">Required</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold u-background-color-primary-100_color-color-primary-700">
                    4
                  </span>
                  پرداخت
                </span>
                <span className="badge-soft badge-success">Required</span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Custom Fields</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Collect order notes / gift message</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Require phone number</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Enable guest checkout</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Upsells & Order Bumps</h2>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                <i className="icon-shield-check text-[14px] u-color-color-primary-600" />
                Show extended warranty offer at checkout
              </span>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-email-templates":
      return (
        <>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Transactional Emails</h2>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-mail text-[14px] u-color-color-primary-600" />
                  Order Confirmation
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">فعال</span>
                  <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-truck text-[14px] u-color-color-primary-600" />
                  Shipping Confirmation
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">فعال</span>
                  <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-rotate-ccw text-[14px] u-color-color-primary-600" />
                  Refund Processed
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">فعال</span>
                  <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-shopping-cart text-[14px] u-color-color-primary-600" />
                  Abandoned Cart Reminder
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">فعال</span>
                  <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                </span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Marketing Emails</h2>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-gift text-[14px] u-color-color-primary-600" />
                  Welcome Series (3 emails)
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-success">فعال</span>
                  <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <i className="icon-star text-[14px] u-color-text-tertiary" />
                  Product Review Request
                </span>
                <span className="flex items-center gap-2">
                  <span className="badge-soft badge-neutral">Disabled</span>
                  <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                </span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Sender Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  From Name
                </label>
                <input type="text" defaultValue="Dream Admin Store" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  From Email
                </label>
                <input type="text" defaultValue="orders@dreamsiot-store.com" className="w-full field-control" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-notification-settings":
      return (
        <>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Admin Alerts</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">New order placed</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Low stock warning</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Payment failed</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">New customer review submitted</span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Customer Alerts</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Order status updates</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Back-in-stock alerts</span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Price drop alerts on wishlist items</span>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Delivery Channels</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2 text-[12.5px] font-medium">
                  <i className="icon-mail text-[13px] u-color-color-primary-600" />
                  ایمیل
                </span>
                <span className="badge-soft badge-success">On</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2 text-[12.5px] font-medium">
                  <i className="icon-message-square text-[13px] u-color-color-primary-600" />
                  SMS
                </span>
                <span className="badge-soft badge-success">On</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2 text-[12.5px] font-medium">
                  <i className="icon-bell text-[13px] u-color-text-tertiary" />
                  Push
                </span>
                <span className="badge-soft badge-neutral">Off</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => onSave("Save Settings")}>
              <i className="icon-check text-[13px]" />
              ذخیره تنظیمات
            </button>
          </div>
        </>
      );
    case "tpl-product-media-library":
      return (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="relative flex-1 min-w-[160px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search media…"
                className="w-full ps-8 pe-2.5 py-1.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <div className="flex items-center gap-2">
              <Select
                options={[
                  { value: "All Types", label: "All Types" },
                  { value: "Images", label: "Images" },
                  { value: "Videos", label: "Videos" },
                ]}
                defaultValue="All Types"
              />
              <button type="button" className="btn btn-primary !text-[12px]" onClick={() => onSave("Upload")}>
                <i className="icon-upload text-[12px]" />
                بارگذاری
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between mb-3 p-2.5 rounded-lg text-[11.5px] u-background-surface-sunken">
            <span className="u-color-text-tertiary">6.4 GB of 25 GB used</span>
            <div className="w-32 h-1.5 rounded-full overflow-hidden u-background-border-subtle">
              <div className="h-full rounded-full w-[26%] bg-[var(--color-primary-500)]" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <div className="group relative rounded-lg overflow-hidden u-background-surface-sunken">
              <ImageWithBasePath
                src="assets/img/card/card-01.jpg"
                className="w-full aspect-square object-cover"
                alt="Product cover image"
              />
              <span className="absolute top-1.5 start-1.5 badge-soft badge-primary !text-[9px] !px-1.5 !py-0">
                Cover
              </span>
              <button
                type="button"
                className="absolute top-1.5 end-1.5 grid place-items-center size-5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="بستن"
              >
                <i className="icon-x text-[10px]" />
              </button>
              <div className="p-1.5">
                <p className="text-[10.5px] font-medium truncate">headphones-hero.jpg</p>
                <p className="text-[9.5px] u-color-text-tertiary">1.2 MB · 2400×2400</p>
              </div>
            </div>
            <div className="group relative rounded-lg overflow-hidden u-background-surface-sunken">
              <ImageWithBasePath
                src="assets/img/card/card-02.jpg"
                className="w-full aspect-square object-cover"
                alt="Backpack angle product photo"
              />
              <button
                type="button"
                className="absolute top-1.5 end-1.5 grid place-items-center size-5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="بستن"
              >
                <i className="icon-x text-[10px]" />
              </button>
              <div className="p-1.5">
                <p className="text-[10.5px] font-medium truncate">backpack-angle.jpg</p>
                <p className="text-[9.5px] u-color-text-tertiary">890 KB · 1800×1800</p>
              </div>
            </div>
            <div className="group relative rounded-lg overflow-hidden u-background-surface-sunken">
              <ImageWithBasePath
                src="assets/img/card/card-03.jpg"
                className="w-full aspect-square object-cover"
                alt="Product photo with video preview"
              />
              <span className="absolute bottom-1.5 end-1.5 grid place-items-center size-5 rounded-full bg-black/60">
                <i className="icon-play text-[9px] u-color-fff" />
              </span>
              <button
                type="button"
                className="absolute top-1.5 end-1.5 grid place-items-center size-5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="بستن"
              >
                <i className="icon-x text-[10px]" />
              </button>
              <div className="p-1.5">
                <p className="text-[10.5px] font-medium truncate">unboxing-demo.mp4</p>
                <p className="text-[9.5px] u-color-text-tertiary">14.6 MB · 0:42</p>
              </div>
            </div>
            <div className="group relative rounded-lg overflow-hidden u-background-surface-sunken">
              <ImageWithBasePath
                src="assets/img/card/card-04.jpg"
                className="w-full aspect-square object-cover"
                alt="Mug set lifestyle photo"
              />
              <button
                type="button"
                className="absolute top-1.5 end-1.5 grid place-items-center size-5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="بستن"
              >
                <i className="icon-x text-[10px]" />
              </button>
              <div className="p-1.5">
                <p className="text-[10.5px] font-medium truncate">mug-set-lifestyle.jpg</p>
                <p className="text-[9.5px] u-color-text-tertiary">1.5 MB · 2000×2000</p>
              </div>
            </div>
            <div className="group relative rounded-lg overflow-hidden u-background-surface-sunken">
              <ImageWithBasePath
                src="assets/img/card/card-05.jpg"
                className="w-full aspect-square object-cover"
                alt="Fitness tracker band product photo"
              />
              <button
                type="button"
                className="absolute top-1.5 end-1.5 grid place-items-center size-5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="بستن"
              >
                <i className="icon-x text-[10px]" />
              </button>
              <div className="p-1.5">
                <p className="text-[10.5px] font-medium truncate">tracker-band.jpg</p>
                <p className="text-[9.5px] u-color-text-tertiary">760 KB · 1600×1600</p>
              </div>
            </div>
            <div className="group relative rounded-lg overflow-hidden u-background-surface-sunken">
              <ImageWithBasePath
                src="assets/img/card/card-06.jpg"
                className="w-full aspect-square object-cover"
                alt="Tent campsite product photo"
              />
              <button
                type="button"
                className="absolute top-1.5 end-1.5 grid place-items-center size-5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="بستن"
              >
                <i className="icon-x text-[10px]" />
              </button>
              <div className="p-1.5">
                <p className="text-[10.5px] font-medium truncate">tent-campsite.jpg</p>
                <p className="text-[9.5px] u-color-text-tertiary">2.1 MB · 2400×1600</p>
              </div>
            </div>
            <Link
              to={all_routes.productMediaLibrary}
              className="grid place-items-center gap-1.5 rounded-lg aspect-square text-center u-border-1-5px-dashed-border-default_background-surface-sunken"
            >
              <i className="icon-layout-grid text-[16px] u-color-color-primary-600" />
              <p className="text-[10.5px] font-semibold u-color-color-primary-600">View all 1,204</p>
            </Link>
          </div>
        </>
      );
  }
};

export default StoreConfigPanel;
