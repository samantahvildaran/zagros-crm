import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";
import { copyText } from "../../../utils/copyText";
import StoreConfigPanel, { type StorePanelId } from "./storeConfigPanels";

// The hero's KPI strip. Classes are written out in full so Tailwind generates them.
const KPIS = [
  {
    label: "Store Visits Today",
    value: "8,420",
    change: "6.4%",
    icon: "icon-users",
    tile: "bg-primary",
    accent: "u-background-color-primary-600",
    bar: "w-[64%] bg-[var(--color-primary-500)]",
    border: "u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0 ",
  },
  {
    label: "Conversion Rate",
    value: "4.82%",
    change: "0.3%",
    icon: "icon-target",
    tile: "bg-success",
    accent: "u-background-color-success-600",
    bar: "w-[48%] bg-[var(--color-success-500)]",
    border: "u-border-color-border-subtle sm:border-e-0 lg:border-e last:border-e-0 ",
  },
  {
    label: "Page Speed Score",
    value: "92",
    suffix: "/100",
    change: "4pts",
    icon: "icon-gauge",
    tile: "bg-info",
    accent: "u-background-color-info-600",
    bar: "w-[92%] bg-[var(--color-info-500)]",
    border: "u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0 ",
  },
  {
    label: "Orders Today",
    value: "156",
    change: "12.1%",
    icon: "icon-shopping-bag",
    tile: "bg-warning",
    accent: "u-background-color-warning-600",
    bar: "w-[78%] bg-[var(--color-warning-500)]",
    border: "u-border-color-border-subtle sm:border-e-0 lg:border-e last:border-e-0 ",
  },
];

// The configuration cards and the dialog panel each opens.
const CONFIG_CARDS: {
  id: StorePanelId;
  title: string;
  description: string;
  icon: string;
  tile: string;
  tileSoft: string;
}[] = [
  {
    id: "tpl-store-settings",
    title: "Store Settings",
    description: "Business info, locations & policies",
    icon: "icon-store",
    tile: "bg-primary",
    tileSoft: "bg-primary/15",
  },
  {
    id: "tpl-homepage-builder",
    title: "Homepage Builder",
    description: "Drag & drop section editor",
    icon: "icon-layout-template",
    tile: "bg-accent",
    tileSoft: "bg-accent/15",
  },
  {
    id: "tpl-theme-customizer",
    title: "Theme Customizer",
    description: "Colors, fonts & layout presets",
    icon: "icon-paintbrush",
    tile: "bg-info",
    tileSoft: "bg-info/15",
  },
  {
    id: "tpl-navigation-menu",
    title: "Navigation Menu",
    description: "Header, footer & mega menus",
    icon: "icon-menu",
    tile: "bg-success",
    tileSoft: "bg-success/15",
  },
  {
    id: "tpl-announcement-bar",
    title: "Announcement Bar",
    description: "Site-wide banner messages",
    icon: "icon-megaphone",
    tile: "bg-gray-500",
    tileSoft: "bg-gray-500/15",
  },
  {
    id: "tpl-banners-hero-sliders",
    title: "Banners & Hero Sliders",
    description: "Homepage & campaign creatives",
    icon: "icon-image",
    tile: "bg-primary",
    tileSoft: "bg-primary/15",
  },
  {
    id: "tpl-storefront-landing-pages",
    title: "Landing Pages",
    description: "Custom campaign & promo pages",
    icon: "icon-file-text",
    tile: "bg-accent",
    tileSoft: "bg-accent/15",
  },
  {
    id: "tpl-seo-settings",
    title: "SEO Settings",
    description: "Meta tags, sitemap & robots.txt",
    icon: "icon-search-check",
    tile: "bg-info",
    tileSoft: "bg-info/15",
  },
  {
    id: "tpl-domain-settings",
    title: "Domain Settings",
    description: "Custom domains & DNS records",
    icon: "icon-globe",
    tile: "bg-success",
    tileSoft: "bg-success/15",
  },
  {
    id: "tpl-store-languages",
    title: "Store Languages",
    description: "4 languages · auto-translate",
    icon: "icon-languages",
    tile: "bg-gray-500",
    tileSoft: "bg-gray-500/15",
  },
  {
    id: "tpl-store-currencies",
    title: "Currencies",
    description: "USD default · 6 currencies enabled",
    icon: "icon-coins",
    tile: "bg-primary",
    tileSoft: "bg-primary/15",
  },
  {
    id: "tpl-tax-settings",
    title: "Tax Settings",
    description: "Regional tax rules & exemptions",
    icon: "icon-percent",
    tile: "bg-accent",
    tileSoft: "bg-accent/15",
  },
  {
    id: "tpl-shipping-zones",
    title: "Shipping Zones",
    description: "12 zones · 3 carriers connected",
    icon: "icon-truck",
    tile: "bg-info",
    tileSoft: "bg-info/15",
  },
  {
    id: "tpl-payment-methods",
    title: "Payment Methods",
    description: "Stripe, PayPal & 2 more active",
    icon: "icon-credit-card",
    tile: "bg-success",
    tileSoft: "bg-success/15",
  },
  {
    id: "tpl-checkout-customization",
    title: "Checkout Customization",
    description: "Fields, steps & upsells",
    icon: "icon-shopping-cart",
    tile: "bg-gray-500",
    tileSoft: "bg-gray-500/15",
  },
  {
    id: "tpl-email-templates",
    title: "Email Templates",
    description: "Order, shipping & marketing emails",
    icon: "icon-mail",
    tile: "bg-primary",
    tileSoft: "bg-primary/15",
  },
  {
    id: "tpl-notification-settings",
    title: "Notification Settings",
    description: "Admin & customer alerts",
    icon: "icon-bell",
    tile: "bg-accent",
    tileSoft: "bg-accent/15",
  },
  {
    id: "tpl-product-media-library",
    title: "Media Library",
    description: "1,204 images & videos · 6.4 GB used",
    icon: "icon-image-play",
    tile: "bg-info",
    tileSoft: "bg-info/15",
  },
];

const ACTIVITY = [
  {
    icon: "icon-paintbrush",
    tile: "bg-success",
    time: "12 minutes ago",
    text: (
      <>
        <span className="font-semibold">Amelia Hart</span> published theme changes to{" "}
        <span className="font-semibold">Homepage Builder</span>
      </>
    ),
  },
  {
    icon: "icon-megaphone",
    tile: "bg-info",
    time: "1 hour ago",
    text: (
      <>
        New <span className="font-semibold">Announcement Bar</span> campaign scheduled for Jul 25
      </>
    ),
  },
  {
    icon: "icon-credit-card",
    tile: "bg-accent",
    time: "3 hours ago",
    text: (
      <>
        <span className="font-semibold">Apple Pay</span> was enabled as a payment method
      </>
    ),
  },
  {
    icon: "icon-search-check",
    tile: "bg-gray-500",
    time: "Yesterday, 6:42 PM",
    text: <>SEO sitemap regenerated · 248 URLs indexed</>,
  },
  {
    icon: "icon-globe",
    tile: "bg-primary",
    time: "Yesterday, 2:15 PM",
    text: (
      <>
        دامنه<span className="font-semibold">dreamsadmin-store.com</span> SSL certificate renewed
      </>
    ),
  },
];

const BYPASS_LINK = "https://dreamsadmin-store.com/?bypass=8f2ka91x";

const Storefront = () => {
  const titleId = useId();
  const [panel, setPanel] = useState<{ id: StorePanelId; title: string } | null>(null);
  const [shownPanel, setShownPanel] = useState(panel);
  if (panel && panel !== shownPanel) setShownPanel(panel);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const [maintenance, setMaintenance] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const save = () => {
    const title = panel?.title ?? "Store settings";
    setPanel(null);
    setNotice({ title: `${title} updated`, message: "Your changes have been saved and are live on the storefront." });
  };

  return (
    <>
      <Breadcrumb title="ویترین فروشگاه" />
      <main className="p-4 lg:p-6 !pb-0 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Hero / Store Status ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="relative p-5 lg:p-6 overflow-hidden u-background-linear-gradient-135deg-color-primary-700-color-pr">
            <div className="absolute inset-0 opacity-[0.07] pointer-events-none [background-image:radial-gradient(circle_at_15%_25%,white_1px,transparent_1px)] [background-size:22px_22px]" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="grid place-items-center size-14 rounded-2xl shrink-0 bg-[rgb(255_255_255_/_0.12)] border border-[rgb(255_255_255_/_0.18)]">
                  <i className="icon-store text-[24px] u-color-fff" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">Dream Admin Store</h1>
                    {maintenance ? (
                      <span className="badge-soft badge-warning !bg-white/15 !text-white">
                        <i className="icon-power text-[10px]" />
                        Offline
                      </span>
                    ) : (
                      <span className="badge-soft badge-success !bg-white/15 !text-white">
                        <i className="icon-check-circle-2 text-[10px]" />
                        زنده
                      </span>
                    )}
                  </div>
                  <p className="text-[12.5px] mt-1 flex items-center gap-1.5 u-color-rgb-255-255-255-0-7">
                    <i className="icon-link text-[11px]" />
                    dreamsadmin-store.com
                    <span className="opacity-50">·</span>
                    <i className="icon-shield-check text-[11px]" />
                    SSL Secured
                    <span className="opacity-50">·</span>
                    Uptime 99.98%
                  </p>
                  <div className="flex items-center gap-2.5 mt-2.5">
                    <div className="flex -space-x-1.5">
                      {["avatar-02", "avatar-03", "avatar-04"].map((avatar) => (
                        <ImageWithBasePath
                          key={avatar}
                          src={`assets/img/avatar/${avatar}.jpg`}
                          className="size-5 rounded-full object-cover u-box-shadow-0-0-0-2px-color-primary-800"
                          alt="Collaborator profile photo"
                        />
                      ))}
                    </div>
                    <p className="text-[11.5px] text-[rgb(255_255_255_/_0.65)]">
                      3 collaborators · last published 12 min ago
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={all_routes.themeCustomizer}
                  className="btn !text-[12.5px] u-background-fff_color-color-primary-700"
                >
                  <i className="icon-paintbrush text-[13px]" />
                  Customize Theme
                </Link>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {KPIS.map((kpi) => (
              <div key={kpi.label} className={`relative p-4 lg:p-5 ${kpi.border}group`}>
                <span
                  className={`absolute inset-y-0 start-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform origin-center ${kpi.accent}`}
                />
                <div className="flex items-start justify-between">
                  <span
                    className={`size-10 rounded-xl ${kpi.tile} text-white flex items-center justify-center text-[17px]`}
                  >
                    <i className={kpi.icon} />
                  </span>
                  <span className="flex items-center gap-0.5 text-[11px] font-semibold u-color-color-success-600">
                    <i className="icon-trending-up text-[12px]" />
                    {kpi.change}
                  </span>
                </div>
                <p className="text-[23px] font-display font-bold leading-none mt-3.5">
                  {kpi.value}
                  {kpi.suffix && <span className="text-[12px] font-normal u-color-text-tertiary">{kpi.suffix}</span>}
                </p>
                <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">{kpi.label}</p>
                <div className="h-1 rounded-full mt-3 overflow-hidden u-background-surface-sunken">
                  <div className={`h-full rounded-full ${kpi.bar}`} />
                </div>
              </div>
            ))}
            <div className="relative p-4 lg:p-5 group">
              <span className="absolute inset-y-0 start-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform origin-center u-background-color-accent-600" />
              <div className="flex items-start justify-between">
                <span className="size-10 rounded-xl bg-accent text-white flex items-center justify-center text-[17px]">
                  <i className="icon-palette" />
                </span>
                <span className="badge-soft badge-accent !text-[10.5px]">v3.2</span>
              </div>
              <p className="text-[17px] font-display font-bold leading-tight mt-3.5">Dream Admin</p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">Active Theme</p>
              <div className="h-1 rounded-full mt-3 overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[100%] bg-[var(--color-accent-500)]" />
              </div>
            </div>
          </div>
        </div>

        {/* ============ Storefront Configuration Grid ============ */}
        <div>
          <h2 className="font-display font-bold text-[15px] mb-3">Store Configuration</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CONFIG_CARDS.map((card, index) => (
              <button
                key={card.id}
                type="button"
                className="surface-card is-interactive p-4 flex items-start gap-3.5 text-left w-full"
                onClick={() => setPanel({ id: card.id, title: card.title })}
              >
                <span className="relative size-11 shrink-0 flex items-center justify-center">
                  <span className={`absolute inset-0 rounded-2xl ${card.tile} rotate-6`} />
                  <span className={`absolute inset-0 rounded-2xl ${card.tileSoft} -rotate-6`} />
                  <span className={`relative text-white ${index === 0 ? "text-[20px]" : "text-[17px]"}`}>
                    <i className={card.icon} />
                  </span>
                </span>
                <span className="min-w-0">
                  {index === 0 ? (
                    <span className="flex items-center gap-1.5 font-semibold text-[13px]">
                      {card.title}
                      <i className="icon-arrow-right text-[11px] opacity-0 group-hover:opacity-100" />
                    </span>
                  ) : (
                    <span className="font-semibold text-[13px]">{card.title}</span>
                  )}
                  <span className="block text-[11.5px] mt-0.5 u-color-text-tertiary">{card.description}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ============ Activity + Maintenance ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="surface-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">Store Activity</h2>
              <Link to={all_routes.activityLog} className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <div className="space-y-4">
              {ACTIVITY.map((item) => (
                <div key={item.time} className="flex items-start gap-3">
                  <span
                    className={`size-8 shrink-0 mt-0.5 rounded-xl ${item.tile} text-white flex items-center justify-center text-[13px]`}
                  >
                    <i className={item.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">{item.text}</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="size-9 rounded-xl bg-danger text-white flex items-center justify-center text-[16px]">
                <i className="icon-power" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[14px]">Maintenance Mode</h2>
                <p className="text-[11px] u-color-text-tertiary" role="status">
                  {maintenance ? "Store is offline" : "Store is currently live"}
                </p>
              </div>
            </div>
            <p className="text-[12px] mb-4 u-color-text-tertiary">
              Temporarily take your storefront offline while you make changes. Shoppers will see a friendly holding page
              while admins and staff can still access the live store using a bypass link — no need to fully republish
              just to test something.
            </p>
            <label className="flex items-center justify-between p-3 rounded-lg mb-3 cursor-pointer u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">Enable maintenance mode</span>
              <span className="relative inline-block w-9 h-5 shrink-0">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={maintenance}
                  onChange={(event) => setMaintenance(event.target.checked)}
                />
                <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-danger-500)]" />
                <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
              </span>
            </label>

            <div className="mb-3">
              <label
                className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary"
                htmlFor={`${titleId}-bypass`}
              >
                Admin Bypass Link
              </label>
              <div className="flex items-center mt-1.5 rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                <input
                  id={`${titleId}-bypass`}
                  type="text"
                  readOnly
                  value={BYPASS_LINK}
                  className="flex-1 py-2 px-2.5 text-[11.5px] outline-none u-background-surface-sunken_color-text-secondary"
                />
                <div className="hs-tooltip [--placement:top] inline-block">
                  <button
                    type="button"
                    className="hs-tooltip-toggle header-icon-btn !size-9 !rounded-none"
                    aria-label="Copy bypass link"
                    onClick={async () => setCopied(await copyText(BYPASS_LINK))}
                  >
                    <i className="icon-copy text-[13px]" />
                    <span
                      role="tooltip"
                      className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 invisible transition-opacity duration-300 absolute z-90 inline-block px-2 py-1 text-xs text-white bg-gray-900 dark:bg-gray-100 dark:text-gray-900 rounded-lg shadow-sm"
                    >
                      {copied ? "Copied!" : "Copy link"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden" aria-hidden="true" />
      </main>

      {/* ============ Store Configuration Modal (generic) ============ */}
      <Modal
        open={!!panel}
        onClose={() => setPanel(null)}
        labelledBy={titleId}
        dialogClassName="!max-w-[720px] max-h-[85vh] flex flex-col !p-0"
      >
        <div className="flex items-center justify-between py-3 px-4 shrink-0 u-border-bottom-1px-solid-border-subtle">
          <h2 id={titleId} className="font-display font-bold text-[15px]">
            {shownPanel?.title}
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={() => setPanel(null)}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="p-5 space-y-4 overflow-y-auto">
          {shownPanel && <StoreConfigPanel id={shownPanel.id} onClose={() => setPanel(null)} onSave={save} />}
        </div>
      </Modal>
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default Storefront;
