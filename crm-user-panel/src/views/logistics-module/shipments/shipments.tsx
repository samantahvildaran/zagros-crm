import { Fragment, useState, type ReactNode } from "react";
import Chart from "react-apexcharts";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import Select from "../../../components/select/Select";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  carrierCostOptions,
  carrierCostSeries,
  carrierGauges,
  gaugeOptions,
  shippingCostsOptions,
  shippingCostsSeries,
} from "../charts/shipmentsCharts";
import { TrackingModal } from "./shipmentsModal";

type Shipment = {
  tracking: string;
  carrier: "FedEx" | "DHL" | "UPS";
  customer: string;
  cost: number;
  // ETA / delivered date ("2026-07-21"); null when there is none.
  date: string | null;
  render: (track: () => void) => ReactNode;
};

const SHIPMENTS: Shipment[] = [
  {
    tracking: "1Z9F82X4",
    carrier: "FedEx",
    customer: "Priya Sharma",
    cost: 12.4,
    date: "2026-07-21",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))] text-[#fff]">
              <i className="icon-truck text-[15px] leading-none" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">1Z9F82X4</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">FedEx</p>
            </div>
          </div>
          <span className="badge-soft badge-info shrink-0">
            <i className="icon-truck text-[9px]" />
            در حال حمل
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-60_background-color-info-500" />
            </div>
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken" />
            <span className="size-2 rounded-full shrink-0 u-background-surface-sunken_border-1-5px-solid-border-subtle" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">2.4 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$12.40</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">Jul 21</p>
            <p className="text-[10px] text-tertiary">زمان تقریبی</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-09.jpg"
              className="size-5 rounded-full"
              alt="Priya Sharma avatar"
            />
            Priya Sharma
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "GX88301DE",
    carrier: "DHL",
    customer: "Marco Diaz",
    cost: 8.1,
    date: "2026-07-19",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-accent size-9 shrink-0">
              <i className="icon-package text-[15px]" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">GX88301DE</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">DHL</p>
            </div>
          </div>
          <span className="badge-soft badge-success shrink-0">
            <i className="icon-package-check text-[9px]" />
            تحویل‌شده
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-100_background-color-success-500" />
            </div>
            <span className="icon-chip is-success size-4 shrink-0" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">0.8 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$8.10</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold u-color-color-success-600">Jul 19</p>
            <p className="text-[10px] text-tertiary">تحویل‌شده</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-06.jpg"
              className="size-5 rounded-full"
              alt="Marco Diaz avatar"
            />
            Marco Diaz
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "UP440921X",
    carrier: "UPS",
    customer: "Wei Chen",
    cost: 21.8,
    date: "2026-07-23",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden u-box-shadow-0-0-0-1px-var-color-warning-200">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))] text-[#fff]">
              <i className="icon-box text-[15px] leading-none" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">UP440921X</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">UPS</p>
            </div>
          </div>
          <span className="badge-soft badge-warning shrink-0">
            <i className="icon-alert-triangle text-[9px]" />
            با تأخیر
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-40_background-color-warning-500" />
            </div>
            <i className="icon-alert-triangle text-[11px] shrink-0 u-color-color-warning-600" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken" />
            <span className="size-2 rounded-full shrink-0 u-background-surface-sunken_border-1-5px-solid-border-subtle" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">4.1 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$21.80</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold u-color-color-warning-600">Jul 23</p>
            <p className="text-[10px] text-tertiary">زمان تقریبی</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-11.jpg"
              className="size-5 rounded-full"
              alt="Wei Chen avatar"
            />
            Wei Chen
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "1Z9F83K1",
    carrier: "FedEx",
    customer: "Amara Osei",
    cost: 9.6,
    date: "2026-07-18",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))] text-[#fff]">
              <i className="icon-truck text-[15px] leading-none" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">1Z9F83K1</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">FedEx</p>
            </div>
          </div>
          <span className="badge-soft badge-success shrink-0">
            <i className="icon-package-check text-[9px]" />
            تحویل‌شده
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-100_background-color-success-500" />
            </div>
            <span className="icon-chip is-success size-4 shrink-0" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">1.2 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$9.60</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold u-color-color-success-600">Jul 18</p>
            <p className="text-[10px] text-tertiary">تحویل‌شده</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-17.jpg"
              className="size-5 rounded-full"
              alt="Amara Osei avatar"
            />
            Amara Osei
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "GX88302AB",
    carrier: "DHL",
    customer: "Owen Ng",
    cost: 17.2,
    date: "2026-07-22",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-accent size-9 shrink-0">
              <i className="icon-package text-[15px]" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">GX88302AB</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">DHL</p>
            </div>
          </div>
          <span className="badge-soft badge-info shrink-0">
            <i className="icon-truck text-[9px]" />
            در حال حمل
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-75_background-color-info-500" />
            </div>
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken" />
            <span className="size-2 rounded-full shrink-0 u-background-surface-sunken_border-1-5px-solid-border-subtle" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">3.6 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$17.20</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">Jul 22</p>
            <p className="text-[10px] text-tertiary">زمان تقریبی</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-13.jpg"
              className="size-5 rounded-full"
              alt="Owen Ng avatar"
            />
            Owen Ng
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "UP440922Y",
    carrier: "UPS",
    customer: "Renee Foster",
    cost: 24.9,
    date: null,
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden u-box-shadow-0-0-0-1px-var-color-danger-200">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))] text-[#fff]">
              <i className="icon-box text-[15px] leading-none" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">UP440922Y</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">UPS</p>
            </div>
          </div>
          <span className="badge-soft badge-danger shrink-0">
            <i className="icon-x text-[9px]" />
            لغوشده
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-25_background-color-danger-500" />
            </div>
            <i className="icon-x text-[11px] shrink-0 u-color-color-danger-600" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken" />
            <span className="size-2 rounded-full shrink-0 u-background-surface-sunken_border-1-5px-solid-border-subtle" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">5.0 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$24.90</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold u-color-color-danger-600">—</p>
            <p className="text-[10px] text-tertiary">زمان تقریبی</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-04.jpg"
              className="size-5 rounded-full"
              alt="Renee Foster avatar"
            />
            Renee Foster
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "1Z9F84M7",
    carrier: "FedEx",
    customer: "James Miller",
    cost: 6.4,
    date: "2026-07-17",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))] text-[#fff]">
              <i className="icon-truck text-[15px] leading-none" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">1Z9F84M7</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">FedEx</p>
            </div>
          </div>
          <span className="badge-soft badge-success shrink-0">
            <i className="icon-package-check text-[9px]" />
            تحویل‌شده
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-100_background-color-success-500" />
            </div>
            <span className="icon-chip is-success size-4 shrink-0" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">0.6 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$6.40</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold u-color-color-success-600">Jul 17</p>
            <p className="text-[10px] text-tertiary">تحویل‌شده</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-05.jpg"
              className="size-5 rounded-full"
              alt="James Miller avatar"
            />
            James Miller
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "GX88303CD",
    carrier: "DHL",
    customer: "Sofia Rossi",
    cost: 14.7,
    date: "2026-07-16",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-accent size-9 shrink-0">
              <i className="icon-package text-[15px]" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">GX88303CD</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">DHL</p>
            </div>
          </div>
          <span className="badge-soft badge-neutral shrink-0">
            <i className="icon-corner-up-left text-[9px]" />
            Returned
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-100_background-color-neutral-400" />
            </div>
            <span className="grid place-items-center size-4 rounded-full shrink-0 u-background-color-neutral-400" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">2.9 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$14.70</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">Jul 16</p>
            <p className="text-[10px] text-tertiary">Returned</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-08.jpg"
              className="size-5 rounded-full"
              alt="Sofia Rossi avatar"
            />
            Sofia Rossi
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "UP440923Z",
    carrier: "UPS",
    customer: "David Kim",
    cost: 11.3,
    date: "2026-07-22",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))] text-[#fff]">
              <i className="icon-box text-[15px] leading-none" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">UP440923Z</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">UPS</p>
            </div>
          </div>
          <span className="badge-soft badge-info shrink-0">
            <i className="icon-truck text-[9px]" />
            در حال حمل
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-50_background-color-info-500" />
            </div>
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken" />
            <span className="size-2 rounded-full shrink-0 u-background-surface-sunken_border-1-5px-solid-border-subtle" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">1.8 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$11.30</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">Jul 22</p>
            <p className="text-[10px] text-tertiary">زمان تقریبی</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-14.jpg"
              className="size-5 rounded-full"
              alt="David Kim avatar"
            />
            David Kim
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
  {
    tracking: "1Z9F85P2",
    carrier: "FedEx",
    customer: "Grace Okafor",
    cost: 16.0,
    date: "2026-07-24",
    render: (track) => (
      <div className="surface-card !p-0 overflow-hidden u-box-shadow-0-0-0-1px-var-color-warning-200">
        <div className="flex items-center justify-between gap-2 p-4 pb-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))] text-[#fff]">
              <i className="icon-truck text-[15px] leading-none" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold leading-tight">1Z9F85P2</p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">FedEx</p>
            </div>
          </div>
          <span className="badge-soft badge-warning shrink-0">
            <i className="icon-alert-triangle text-[9px]" />
            با تأخیر
          </span>
        </div>
        <div className="px-4 mt-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full shrink-0 badge-solid-success" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-35_background-color-warning-500" />
            </div>
            <i className="icon-alert-triangle text-[11px] shrink-0 u-color-color-warning-600" />
            <div className="h-1 flex-1 rounded-full overflow-hidden bg-sunken" />
            <span className="size-2 rounded-full shrink-0 u-background-surface-sunken_border-1-5px-solid-border-subtle" />
          </div>
        </div>
        <div className="px-4 mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[12.5px] font-display font-bold">3.3 kg</p>
            <p className="text-[10px] text-tertiary">وزن</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold">$16.00</p>
            <p className="text-[10px] text-tertiary">هزینه</p>
          </div>
          <div>
            <p className="text-[12.5px] font-display font-bold u-color-color-warning-600">Jul 24</p>
            <p className="text-[10px] text-tertiary">زمان تقریبی</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-18.jpg"
              className="size-5 rounded-full"
              alt="Grace Okafor avatar"
            />
            Grace Okafor
          </span>
          <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={track}>
            پیگیری<i className="icon-arrow-right text-[10px]" />
          </button>
        </div>
      </div>
    ),
  },
];

const CARRIERS = ["All Carriers", "FedEx", "DHL", "UPS"].map((value) => ({ value, label: value }));
const SORTS = ["Sort: Newest", "Sort: ETA", "Sort: Cost (High-Low)"].map((value) => ({ value, label: value }));

const Shipments = () => {
  const palette = useChartPalette();
  const gauges = carrierGauges(palette);
  const [search, setSearch] = useState("");
  const [carrier, setCarrier] = useState("All Carriers");
  const [sort, setSort] = useState("Sort: Newest");
  const [tracking, setTracking] = useState<Shipment | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const query = search.trim().toLowerCase();
  const visible = SHIPMENTS.filter(
    (shipment) =>
      (carrier === "All Carriers" || shipment.carrier === carrier) &&
      (!query || `${shipment.tracking} ${shipment.customer}`.toLowerCase().includes(query)),
  );
  if (sort === "Sort: ETA") visible.sort((a, b) => (a.date ?? "9999").localeCompare(b.date ?? "9999"));
  if (sort === "Sort: Cost (High-Low)") visible.sort((a, b) => b.cost - a.cost);

  return (
    <>
      <Breadcrumb title="ارسال‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden relative animate-rise-in">
          <span className="absolute -top-20 -end-14 size-56 rounded-full pointer-events-none bg-[var(--color-info-500)] opacity-[.14] blur-[56px]" />
          <span className="absolute -bottom-16 -start-8 size-44 rounded-full pointer-events-none bg-[var(--color-primary-500)] opacity-[.12] blur-[48px]" />
          <div className="relative flex flex-wrap items-start justify-between gap-4 p-5 lg:p-6">
            <div className="flex items-center gap-3.5">
              <span className="grid place-items-center size-12 rounded-2xl shrink-0 bg-[linear-gradient(135deg,var(--color-info-500),var(--color-primary-600))]">
                <i className="icon-truck text-[20px] leading-none u-color-fff" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-display font-bold text-[19px]">ارسال‌ها</h1>
                  <span className="badge-soft badge-info">
                    <span className="size-1.5 rounded-full animate-pulse u-background-color-info-500" />
                    68 in transit
                  </span>
                </div>
                <p className="text-[12px] mt-1 u-color-text-tertiary">
                  312 shipments today · 3 carriers connected · 93.4% average on-time rate
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
                <i className="icon-file-up text-[13px]" />
                ورود اطلاعات
              </button>
              <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setExportOpen(true)}>
                <i className="icon-file-down text-[13px]" />
                خروجی
              </button>
            </div>
          </div>
          <div className="relative grid grid-cols-2 lg:grid-cols-6">
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-primary-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-primary-50_color-color-primary-600">
                <i className="icon-package text-[14px] leading-none" />
              </span>
              <p className="text-[19px] font-display font-bold leading-none">312</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">امروز</p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-success-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-success-50_color-color-success-600">
                <i className="icon-badge-check text-[14px] leading-none" />
              </span>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-success-600">218</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">تحویل‌شده</p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-warning-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-warning-50_color-color-warning-600">
                <i className="icon-clock-4 text-[14px] leading-none" />
              </span>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-warning-600">14</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">با تأخیر</p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-info-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-info-50_color-color-info-600">
                <i className="icon-truck text-[14px] leading-none" />
              </span>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-info-600">68</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">در حال حمل</p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-danger-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-danger-50_color-color-danger-600">
                <i className="icon-x-circle text-[14px] leading-none" />
              </span>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-danger-600">5</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">لغوشده</p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-neutral-400" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-surface-sunken_color-text-secondary">
                <i className="icon-corner-up-left text-[14px] leading-none" />
              </span>
              <p className="text-[19px] font-display font-bold leading-none">7</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">Returned</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search tracking number or customer…"
                    aria-label="Search tracking number or customer"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <Select
                  aria-label="حمل‌کننده"
                  options={CARRIERS}
                  value={carrier}
                  onChange={(value) => setCarrier(value ?? "All Carriers")}
                />
                <Select
                  aria-label="Sort shipments"
                  className="ms-auto"
                  options={SORTS}
                  value={sort}
                  onChange={(value) => setSort(value ?? "Sort: Newest")}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {visible.map((shipment) => (
                <Fragment key={shipment.tracking}>{shipment.render(() => setTracking(shipment))}</Fragment>
              ))}
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-1">
                <h2 className="font-display font-bold text-[14px]">Carrier Comparison</h2>
                <span className="text-[11px] u-color-text-tertiary">On-time rate</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="mx-auto">
                    <Chart
                      type="radialBar"
                      height={100}
                      width="100%"
                      options={gaugeOptions(gauges[0].value, gauges[0].color, palette.primaryText)}
                      series={[gauges[0].value]}
                    />
                  </div>
                  <p className="text-[12px] font-semibold mt-1">FedEx</p>
                  <p className="text-[10.5px] u-color-text-tertiary">128 shipments</p>
                </div>
                <div>
                  <div className="mx-auto">
                    <Chart
                      type="radialBar"
                      height={100}
                      width="100%"
                      options={gaugeOptions(gauges[1].value, gauges[1].color, palette.primaryText)}
                      series={[gauges[1].value]}
                    />
                  </div>
                  <p className="text-[12px] font-semibold mt-1">DHL</p>
                  <p className="text-[10.5px] u-color-text-tertiary">104 shipments</p>
                </div>
                <div>
                  <div className="mx-auto">
                    <Chart
                      type="radialBar"
                      height={100}
                      width="100%"
                      options={gaugeOptions(gauges[2].value, gauges[2].color, palette.primaryText)}
                      series={[gauges[2].value]}
                    />
                  </div>
                  <p className="text-[12px] font-semibold mt-1">UPS</p>
                  <p className="text-[10.5px] u-color-text-tertiary">80 shipments</p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display font-bold text-[14px]">Shipping Costs (MTD)</h2>
                  <p className="text-[19px] font-display font-bold mt-1">$18,420</p>
                </div>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  9.4%
                </span>
              </div>
              <div className="-mx-2 mt-1">
                <Chart type="bar" height={100} options={shippingCostsOptions(palette)} series={shippingCostsSeries} />
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display font-bold text-[14px]">Cost by Carrier</h2>
                <span className="text-[11px] u-color-text-tertiary">MTD</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="shrink-0">
                  <Chart
                    type="donut"
                    height={100}
                    width={100}
                    options={carrierCostOptions(palette)}
                    series={carrierCostSeries}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 badge-solid-primary" />
                      FedEx
                    </span>
                    <span className="font-semibold">$8,120</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 badge-solid-info" />
                      DHL
                    </span>
                    <span className="font-semibold">$6,450</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 badge-solid-warning" />
                      UPS
                    </span>
                    <span className="font-semibold">$3,850</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Delivery Timeline · GX88301DE</h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-3">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-package text-[11px]" />
                  </span>
                  <p className="text-[12px]">Picked up · Jul 18</p>
                </div>
                <div className="flex items-start gap-3 pb-3">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-truck text-[11px]" />
                  </span>
                  <p className="text-[12px]">Out for delivery · Jul 19</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <p className="text-[12px]">Delivered · Jul 19, 2:14 PM</p>
                </div>
              </div>
            </div>
            <div className="ai-callout p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute -top-8 -end-8 size-28 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
              <div className="flex items-start gap-3 relative">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
                  <i className="icon-sparkles text-[15px]" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-[13px]">AI Carrier Insight</h3>
                  <p className="text-[11.5px] mt-1">
                    UPS delays have risen 6% this week, concentrated on the East Coast route. Consider shifting overflow
                    volume to FedEx for time-sensitive orders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <TrackingModal
        shipment={tracking}
        onClose={() => setTracking(null)}
        onTrack={(shipment) => {
          setTracking(null);
          setNotice({
            title: "Tracking updated",
            message: `Latest tracking events for ${shipment.tracking} have been loaded.`,
          });
        }}
        onPrint={(shipment) => {
          setTracking(null);
          setNotice({
            title: "Label sent to printer",
            message: `Shipping label for ${shipment.tracking} is printing.`,
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} iconShadow={false} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Shipments" />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Shipments" />
    </>
  );
};

export default Shipments;
