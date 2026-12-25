import type { ReactNode } from "react";

export type TemplateCategory = "standard" | "recurring" | "specialty";

export interface TemplateCard {
  id: string;
  category: TemplateCategory;
  title: string;
  uses: number;
  editedDate: string;
  cardClassName?: string;
  ribbon?: { icon: string; label: string; badgeClass: string };
  previewBg: string;
  preview: ReactNode;
}

export const TEMPLATE_CARDS: TemplateCard[] = [
  {
    id: "standard-invoice",
    category: "standard",
    title: "Standard Invoice",
    uses: 284,
    editedDate: "Jul 12",
    cardClassName: "border-[1.5px] border-[var(--color-primary-400)]",
    ribbon: { icon: "icon-check text-[8px]", label: "Default", badgeClass: "badge-soft badge-primary" },
    previewBg: "u-background-color-primary-50",
    preview: (
      <>
        <div className="flex items-center justify-between pb-1.5 mb-1.5 [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-10 rounded-full badge-solid-primary opacity-[.85]" />
          <span className="text-[7px] font-semibold u-color-text-tertiary">INV-3421</span>
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-4/5 rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-3/5 rounded-full u-background-surface-sunken" />
        </div>
        <div className="flex items-center justify-end mt-2 pt-1.5 [border-top:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-8 rounded-full u-background-color-primary-300" />
        </div>
      </>
    ),
  },
  {
    id: "enterprise-contract-invoice",
    category: "standard",
    title: "Enterprise Contract Invoice",
    uses: 62,
    editedDate: "Jun 28",
    previewBg: "u-background-color-info-100_color-color-info-600 bg-[var(--color-info-50)]",
    preview: (
      <>
        <div className="flex items-center justify-between pb-1.5 mb-1.5 [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-10 rounded-full bg-[var(--color-info-500)]" />
          <span className="text-[7px] font-semibold u-color-text-tertiary">INV-3422</span>
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-4/5 rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-2/3 rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-3/5 rounded-full u-background-surface-sunken" />
        </div>
        <div className="flex items-center justify-end mt-2 pt-1.5 [border-top:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-8 rounded-full bg-[var(--color-info-300)]" />
        </div>
      </>
    ),
  },
  {
    id: "recurring-subscription",
    category: "recurring",
    title: "Recurring Subscription",
    uses: 148,
    editedDate: "Jul 3",
    ribbon: { icon: "icon-flame text-[8px]", label: "Popular", badgeClass: "badge-soft badge-accent" },
    previewBg: "bg-[var(--color-accent-100)]",
    preview: (
      <>
        <div className="flex items-center justify-between pb-1.5 mb-1.5 [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-10 rounded-full bg-[var(--color-accent-500)]" />
          <i className="icon-repeat text-[9px] u-color-color-accent-600" />
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-3/5 rounded-full u-background-surface-sunken" />
        </div>
        <div className="flex items-center justify-between mt-2 pt-1.5 [border-top:1px_solid_var(--border-subtle)]">
          <span className="text-[7px] font-semibold u-color-text-tertiary">Renews monthly</span>
          <span className="h-1.5 w-6 rounded-full bg-[var(--color-accent-300)]" />
        </div>
      </>
    ),
  },
  {
    id: "international-multi-currency",
    category: "specialty",
    title: "International (Multi-Currency)",
    uses: 24,
    editedDate: "May 20",
    previewBg: "bg-[var(--color-success-100)]",
    preview: (
      <>
        <div className="flex items-center justify-between pb-1.5 mb-1.5 [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-10 rounded-full bg-[var(--color-success-500)]" />
          <i className="icon-globe text-[9px] u-color-color-success-600" />
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-4/5 rounded-full u-background-surface-sunken" />
        </div>
        <div className="flex items-center justify-between mt-2 pt-1.5 [border-top:1px_solid_var(--border-subtle)]">
          <span className="text-[7px] font-semibold u-color-text-tertiary">USD &middot; EUR &middot; GBP</span>
          <span className="h-1.5 w-6 rounded-full bg-[var(--color-success-300)]" />
        </div>
      </>
    ),
  },
  {
    id: "project-milestone-billing",
    category: "specialty",
    title: "Project Milestone Billing",
    uses: 41,
    editedDate: "Jul 8",
    previewBg: "bg-[var(--color-warning-100)]",
    preview: (
      <>
        <div className="flex items-center justify-between pb-1.5 mb-1.5 [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-10 rounded-full bg-[var(--color-warning-500)]" />
          <i className="icon-hammer text-[9px] u-color-color-warning-600" />
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-2/3 rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-4/5 rounded-full u-background-surface-sunken" />
        </div>
        <div className="flex items-center justify-end mt-2 pt-1.5 [border-top:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-8 rounded-full bg-[var(--color-warning-300)]" />
        </div>
      </>
    ),
  },
  {
    id: "freight-logistics",
    category: "specialty",
    title: "Freight & Logistics",
    uses: 33,
    editedDate: "Jun 15",
    previewBg: "bg-[var(--color-danger-100)]",
    preview: (
      <>
        <div className="flex items-center justify-between pb-1.5 mb-1.5 [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-10 rounded-full bg-[var(--color-danger-500)]" />
          <i className="icon-truck text-[9px] u-color-color-danger-600" />
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-3/5 rounded-full u-background-surface-sunken" />
        </div>
        <div className="flex items-center justify-end mt-2 pt-1.5 [border-top:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-8 rounded-full bg-[var(--color-danger-300)]" />
        </div>
      </>
    ),
  },
  {
    id: "discounted-promo-invoice",
    category: "specialty",
    title: "Discounted / Promo Invoice",
    uses: 19,
    editedDate: "Jun 2",
    previewBg: "bg-[var(--color-primary-100)]",
    preview: (
      <>
        <div className="flex items-center justify-between pb-1.5 mb-1.5 [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="h-1.5 w-10 rounded-full bg-[var(--color-primary-500)]" />
          <i className="icon-percent text-[9px] u-color-color-primary-600" />
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full u-background-surface-sunken" />
          <span className="block h-1 w-4/5 rounded-full u-background-surface-sunken" />
        </div>
        <div className="flex items-center justify-between mt-2 pt-1.5 [border-top:1px_solid_var(--border-subtle)]">
          <span className="text-[7px] font-semibold u-color-color-danger-600">-15% applied</span>
          <span className="h-1.5 w-6 rounded-full bg-[var(--color-primary-300)]" />
        </div>
      </>
    ),
  },
];

export const TEMPLATE_FILTERS: { key: "all" | TemplateCategory; label: string }[] = [
  { key: "all", label: "All Templates" },
  { key: "standard", label: "Standard" },
  { key: "recurring", label: "Recurring" },
  { key: "specialty", label: "Specialty" },
];

export const TEMPLATE_BUILDER_BLOCKS: { icon: string; iconClass: string; label: string }[] = [
  { icon: "icon-building-2", iconClass: "u-color-color-primary-600", label: "Company Header" },
  { icon: "icon-table", iconClass: "u-color-color-info-600", label: "Line Items Table" },
  { icon: "icon-percent", iconClass: "u-color-color-warning-600", label: "Tax Breakdown" },
  { icon: "icon-calendar-clock", iconClass: "u-color-color-accent-600", label: "Payment Terms" },
  { icon: "icon-pen-line", iconClass: "u-color-color-success-600", label: "Signature Block" },
  { icon: "icon-message-square", iconClass: "u-color-text-tertiary", label: "Custom Note" },
];
