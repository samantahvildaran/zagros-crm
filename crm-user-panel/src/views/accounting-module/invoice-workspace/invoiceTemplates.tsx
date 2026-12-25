import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { TEMPLATE_BUILDER_BLOCKS, TEMPLATE_CARDS, TEMPLATE_FILTERS, type TemplateCategory } from "./invoiceTemplatesData";

const InvoiceTemplates = () => {
  const [activeFilter, setActiveFilter] = useState<"all" | TemplateCategory>("all");

  return (
    <>
      <Breadcrumb title="Invoice Templates" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.invoicesList} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Invoice Templates</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Choose a starting point for your next invoice</p>
            </div>
          </div>
          <Link to={all_routes.invoiceAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Create Blank
          </Link>
        </div>

        {/* ============ Stat Strip ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[var(--border-subtle)]">
            <div className="p-4 flex items-center gap-3">
              <span className="icon-chip is-primary size-9 shrink-0">
                <i className="icon-layout-template text-[15px]" />
              </span>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Templates</p>
                <p className="text-[17px] font-display font-bold mt-0.5 counter-up">8</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-info-100_color-color-info-600">
                <i className="icon-send text-[15px]" />
              </span>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Invoices This Month</p>
                <p className="text-[17px] font-display font-bold mt-0.5 counter-up">312</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-success-100_color-color-success-600">
                <i className="icon-star text-[15px]" />
              </span>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Most Used</p>
                <p className="text-[17px] font-display font-bold mt-0.5">استاندارد</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-warning-100_color-color-warning-600">
                <i className="icon-timer text-[15px]" />
              </span>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Avg. Time to Send</p>
                <p className="text-[17px] font-display font-bold mt-0.5">2.4 min</p>
              </div>
            </div>
          </div>
        </div>

        {/* ============ Category Filter ============ */}
        <div className="flex items-center gap-1.5 overflow-x-auto scroll-thin">
          {TEMPLATE_FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              className={`template-filter-tab shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold${
                filter.key === activeFilter ? " u-background-color-primary-600_color-fff" : " u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* ============ Template Gallery (document-preview cards) ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEMPLATE_CARDS.filter((card) => activeFilter === "all" || card.category === activeFilter).map((card) => (
            <div
              key={card.id}
              className={`template-card group surface-card is-interactive animate-rise-in !p-0 overflow-hidden relative${
                card.cardClassName ? ` ${card.cardClassName}` : ""
              }`}
            >
              {card.ribbon && (
                <span className={`absolute top-2.5 end-2.5 z-10 ${card.ribbon.badgeClass} !text-[9.5px] !py-0.5`}>
                  <i className={card.ribbon.icon} />
                  {card.ribbon.label}
                </span>
              )}
              <div className={`relative h-32 p-3 overflow-hidden ${card.previewBg}`}>
                <div className="rounded-md h-full p-2.5 invoice-template-preview">{card.preview}</div>
                <div className="absolute inset-0 hidden group-hover:flex items-center justify-center gap-2 u-background-rgb-0-0-0-045">
                  <button type="button" className="btn !text-[11px] !py-1.5 u-background-fff_color-color-primary-700">
                    <i className="icon-eye text-[11px]" />
                    پیش‌نمایش
                  </button>
                  <Link to={all_routes.invoiceAdd} className="btn btn-primary !text-[11px] !py-1.5">
                    Use
                  </Link>
                </div>
              </div>
              <div className="p-3.5">
                <p className="text-[12.5px] font-semibold">{card.title}</p>
                <p className="text-[11px] mt-1 flex items-center gap-1.5 u-color-text-tertiary">
                  <i className="icon-repeat-2 text-[10px]" />
                  {card.uses} uses <span className="opacity-50">&middot;</span> edited {card.editedDate}
                </p>
              </div>
            </div>
          ))}
          <button
            type="button"
            className="template-card animate-rise-in surface-card p-3.5 text-start transition-shadow flex flex-col items-center justify-center gap-2 h-full min-h-[190px] border-[1.5px] border-dashed border-[var(--border-default)] bg-transparent"
          >
            <span className="grid place-items-center size-11 rounded-xl u-background-surface-sunken">
              <i className="icon-plus text-[18px] u-color-text-tertiary" />
            </span>
            <span className="block text-[12px] font-semibold u-color-text-tertiary">Create Custom Template</span>
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">Template Builder Blocks</h2>
            <p className="text-[12px] mb-3.5 u-color-text-tertiary">
              Drag blocks into the canvas to customize your template layout.
            </p>
            <div className="space-y-2">
              {TEMPLATE_BUILDER_BLOCKS.map((block) => (
                <div
                  key={block.label}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[12px] font-medium cursor-grab u-background-surface-sunken"
                >
                  <i className="icon-grip-vertical text-[11px] u-color-text-tertiary" />
                  <i className={`${block.icon} text-[13px] ${block.iconClass}`} />
                  {block.label}
                </div>
              ))}
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-7">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Live Preview &middot; Standard Invoice</h2>
              <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
                <i className="icon-eye text-[12px]" />
                Full Preview
              </button>
            </div>
            <div className="rounded-lg p-4 u-background-surface-sunken_border-1px-solid-border-subtle">
              <div className="flex items-center justify-between pb-3 mb-3 [border-bottom:1px_solid_var(--border-default)]">
                <div className="flex items-center gap-2">
                  <span className="icon-chip is-primary size-7">
                    <i className="icon-building-2 text-[13px]" />
                  </span>
                  <span className="text-[12px] font-bold">راداسافت Inc.</span>
                </div>
                <span className="text-[11px] u-color-text-tertiary">INV-3421</span>
              </div>
              <div className="space-y-1.5 mb-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="u-color-text-tertiary">Wireless Noise-Cancelling Headphones &times; 2</span>
                  <span className="font-semibold">$158.00</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="u-color-text-tertiary">Leather Backpack &times; 1</span>
                  <span className="font-semibold">$24.00</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-2 [border-top:1px_solid_var(--border-default)] text-[var(--text-tertiary)]">
                <span>Tax (8%)</span>
                <span>$14.56</span>
              </div>
              <div className="flex items-center justify-between text-[12.5px] font-bold mt-1">
                <span>مبلغ قابل پرداخت</span>
                <span className="u-color-color-primary-600">$196.56</span>
              </div>
              <p className="text-[10.5px] mt-3 u-color-text-tertiary">Payment due within 30 days &middot; Net 30</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default InvoiceTemplates;
