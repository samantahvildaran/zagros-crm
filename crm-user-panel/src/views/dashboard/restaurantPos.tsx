import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { useChartPalette } from "../../hooks/useChartPalette";
import { useKanban } from "../../hooks/useKanban";
import { all_routes } from "../../routes/all_routes";
import {
  categorySplitOptions,
  categorySplitSeries,
  heroSparklineOptions,
  heroSparklineSeries,
  performanceGaugeOptions,
  performanceGaugeSeries,
  topDishesOptions,
  topDishesSeries,
  weeklyRevenueOptions,
  weeklyRevenueSeries,
} from "./charts/restaurantPosCharts";
import RestaurantPosModal, { type PosOrder, type PosOrderStage } from "./modal/restaurantPosModal";
import { posOrderColumns } from "./restaurantPosOrders";

const RestaurantPos = () => {
  const palette = useChartPalette();
  const ordersBoard = useKanban(posOrderColumns);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [copilotOpen, setCopilotOpen] = useState(false);

  const orderCards = (stage: PosOrderStage) =>
    ordersBoard.columns.find((column) => column.stage === stage)?.cards ?? [];
  const selectedColumn = ordersBoard.columns.find((column) => column.cards.some((card) => card.id === selectedOrderId));
  const selectedCard = selectedColumn?.cards.find((card) => card.id === selectedOrderId);
  const selectedOrder =
    selectedColumn && selectedCard ? { order: selectedCard, stage: selectedColumn.stage as PosOrderStage } : null;

  const renderOrderCard = (order: PosOrder) => (
    <div
      key={order.id}
      {...ordersBoard.getCardProps(order)}
      className={`${order.className}${ordersBoard.isDragging(order.id) ? " is-dragging" : ""}`}
      tabIndex={0}
      aria-label={`Open order #${order.id}`}
      onClick={() => setSelectedOrderId(order.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setSelectedOrderId(order.id);
        }
      }}
    >
      {order.content}
    </div>
  );

  return (
    <>
      <Breadcrumb title="صندوق رستوران" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Hero Header ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-bold text-[21px]">Restaurant POS &amp; Operations Command Center</h1>
              <span className="badge-soft badge-success">
                <span className="relative flex size-1.5 me-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-success-500" />
                </span>
                Service live · 15 open tickets
              </span>
            </div>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              The Copper Fork · Lunch rush · Saturday, Jul 22 · updated 6s ago
            </p>
          </div>
        </div>
        {/* ============ Executive Restaurant Intelligence Hero (Command Deck) ============ */}
        <div className="p-6 lg:p-7 animate-rise-in relative overflow-hidden rpos-hero-section">
          <div className="absolute inset-0 pointer-events-none rpos-hero-dots" />
          <div className="absolute -top-24 -right-24 size-72 rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(76,140,245,0.35),transparent_70%)] blur-[10px]" />
          <div className="absolute -bottom-28 left-1/3 size-80 rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(36,153,124,0.30),transparent_70%)] blur-[10px]" />
          <div className="relative flex flex-wrap items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center size-7 rounded-lg u-background-rgba-255-255-255-0-08">
                <i className="icon-radar text-[13px] u-color-7fe0c4" />
              </span>
              <p className="text-[11.5px] font-semibold tracking-wide uppercase text-[rgba(255,255,255,0.55)] [letter-spacing:.06em]">
                Command Deck
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold px-2.5 py-1 rounded-full bg-[rgba(127,224,196,0.12)] text-[#7FE0C4] [border:1px_solid_rgba(127,224,196,0.25)]">
              <span className="relative flex size-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-7fe0c4" />
                <span className="relative inline-flex rounded-full size-1.5 u-background-7fe0c4" />
              </span>
              Live · updated 6s ago
            </span>
          </div>
          <div className="relative grid grid-cols-12 gap-7 items-center">
            {/* Orbit score */}
            <div className="col-span-12 lg:col-span-3 flex flex-col items-center text-center">
              <div className="relative grid place-items-center size-[168px]">
                <div className="absolute inset-0">
                  <Chart
                    type="radialBar"
                    height={168}
                    options={performanceGaugeOptions}
                    series={performanceGaugeSeries}
                  />
                </div>
                <div className="relative flex flex-col items-center">
                  <span className="font-display font-extrabold text-[34px] leading-none u-color-fff-2 counter-up">
                    94
                  </span>
                  <span className="text-[10px] font-semibold mt-0.5 u-color-rgba-255-255-255-0-45">/ 100 SCORE</span>
                </div>
              </div>
              <p className="text-[11.5px] font-semibold mt-3 text-[rgba(255,255,255,0.85)]">Restaurant Performance</p>
              <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold mt-1.5 u-color-7fe0c4">
                <i className="icon-arrow-up-right text-[9px]" />
                +3.6 pts vs last week
              </span>
            </div>
            {/* Metric constellation */}
            <div className="col-span-12 lg:col-span-6">
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">درآمد امروز</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">$8,412.60</p>
                  <span className="text-[9.5px] font-semibold u-color-7fe0c4">+14.2%</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">Orders Processed</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">246</p>
                  <span className="text-[9.5px] font-semibold u-color-7fe0c4">+8.1%</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">Avg Order Value</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">$34.20</p>
                  <span className="text-[9.5px] font-semibold u-color-7fe0c4">+2.4%</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">Table Occupancy</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">71%</p>
                  <span className="text-[9.5px] font-semibold u-color-f5b942">17/24 tables</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">Kitchen Efficiency</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">92%</p>
                  <span className="text-[9.5px] font-semibold u-color-7fe0c4">+1.9%</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">Delivery Performance</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">96%</p>
                  <span className="text-[9.5px] font-semibold u-color-7fe0c4">On-time</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">رضایت مشتری</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">4.7/5</p>
                  <span className="text-[9.5px] font-semibold u-color-7fe0c4">312 reviews</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">Food Quality Score</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">95%</p>
                  <span className="text-[9.5px] font-semibold u-color-7fe0c4">+0.8%</span>
                </div>
                <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                  <p className="text-[10px] font-medium u-color-rgba-255-255-255-0-5">Staff Productivity</p>
                  <p className="font-display font-extrabold text-[18px] mt-1 u-color-fff-2 counter-up">88%</p>
                  <span className="text-[9.5px] font-semibold u-color-f5b942">2 call-outs</span>
                </div>
              </div>
            </div>
            {/* Signal + AI */}
            <div className="col-span-12 lg:col-span-3 flex flex-col gap-3.5">
              <div className="p-3.5 u-border-radius-5px_background-rgba-255-255-255-0-045_border-1">
                <p className="text-[10px] font-medium mb-1 u-color-rgba-255-255-255-0-5">Revenue Trend · 12h</p>
                <div className="h-[64px]">
                  <Chart type="area" height={64} options={heroSparklineOptions} series={heroSparklineSeries} />
                </div>
              </div>
              <div className="rounded-2xl p-3.5 bg-[linear-gradient(135deg,rgba(76,140,245,0.16),rgba(36,153,124,0.16))] [border:1px_solid_rgba(127,224,196,0.22)]">
                <p className="text-[11px] font-semibold flex items-center gap-1.5 u-color-fff-2">
                  <i className="icon-sparkles text-[11px] u-color-7fe0c4" />
                  AI Executive Summary
                </p>
                <p className="text-[11px] leading-relaxed mt-1.5 text-[rgba(255,255,255,0.72)]">
                  Restaurant Running Optimally — revenue pacing +14% ahead of forecast, one grill bottleneck flagged,
                  salmon stock needs reorder within 35 min.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Live POS Transaction Center ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Live POS Transaction Center</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Order flow &amp; revenue timeline · last 12 hours
                </p>
              </div>
              <span className="badge-soft badge-info !text-[10.5px]">Updated 6s ago</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 mb-4">
              <div className="rounded-xl p-2.5 text-center bg-[color-mix(in_srgb,var(--color-neutral-400)_12%,transparent)]">
                <p className="font-display font-extrabold text-[16px]">4</p>
                <p className="text-[9.5px] u-color-text-tertiary">در صف</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-color-mix-in-srgb-color-info-500-12-transparent">
                <p className="font-display font-extrabold text-[16px] u-color-color-info-500">3</p>
                <p className="text-[9.5px] u-color-text-tertiary">در حال آماده‌سازی</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-color-mix-in-srgb-color-success-500-12-transparen">
                <p className="font-display font-extrabold text-[16px] u-color-color-success-600">4</p>
                <p className="text-[9.5px] u-color-text-tertiary">آماده</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-color-mix-in-srgb-color-primary-500-12-transparen">
                <p className="font-display font-extrabold text-[16px] u-color-color-primary-600">218</p>
                <p className="text-[9.5px] u-color-text-tertiary">تکمیل‌شده</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-color-mix-in-srgb-color-danger-500-12-transparent">
                <p className="font-display font-extrabold text-[16px] u-color-color-danger-500">13</p>
                <p className="text-[9.5px] u-color-text-tertiary">لغوشده</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-color-mix-in-srgb-color-warning-500-12-transparen">
                <p className="font-display font-extrabold text-[16px] u-color-color-warning-500">3</p>
                <p className="text-[9.5px] u-color-text-tertiary">بازپرداخت‌ها</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 mb-4">
              <div className="rounded-xl p-3 bg-[linear-gradient(135deg,rgba(36,153,124,0.14),rgba(36,153,124,0.03))] [border:1px_solid_rgba(36,153,124,0.18)]">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">Peak Hour</p>
                <p className="font-display font-extrabold text-[17px] mt-1">4 PM</p>
                <p className="text-[10px] mt-0.5 u-color-color-success-600">1,180 orders</p>
              </div>
              <div className="rounded-xl p-3 bg-[linear-gradient(135deg,rgba(76,140,245,0.14),rgba(76,140,245,0.03))] [border:1px_solid_rgba(76,140,245,0.18)]">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">Avg Ticket</p>
                <p className="font-display font-extrabold text-[17px] mt-1">$40.93</p>
                <p className="text-[10px] mt-0.5 u-color-color-info-600">per completed order</p>
              </div>
              <div className="rounded-xl p-3 bg-[linear-gradient(135deg,rgba(232,131,15,0.14),rgba(232,131,15,0.03))] [border:1px_solid_rgba(232,131,15,0.18)]">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Order Velocity
                </p>
                <p className="font-display font-extrabold text-[17px] mt-1">
                  +29
                  <span className="text-[11px] font-semibold u-color-text-tertiary">/hr</span>
                </p>
                <p className="text-[10px] mt-0.5 u-color-color-accent-600">4–5 PM surge</p>
              </div>
            </div>
            <div className="rounded-xl p-3.5 u-background-surface-sunken">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10.5px] font-semibold u-color-text-tertiary">Hourly Order Flow</p>
                <div className="flex items-center gap-3 text-[9.5px] font-semibold">
                  <span className="flex items-center gap-1 u-color-text-secondary">
                    <span className="size-1.5 rounded-full u-background-color-success-600" />
                    درآمد
                  </span>
                  <span className="flex items-center gap-1 u-color-text-secondary">
                    <span className="size-1.5 rounded-full u-background-color-info-500" />
                    سفارش‌ها
                  </span>
                </div>
              </div>
              <div className="flex items-end justify-between gap-1.5 h-[116px]">
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[15%] u-background-color-success-500 u-opacity-0-85" />
                  <span className="text-[9px] u-color-text-tertiary">9a</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[20%] u-background-color-success-500 u-opacity-0-85" />
                  <span className="text-[9px] u-color-text-tertiary">10a</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[10%] u-background-color-success-500 u-opacity-0-85" />
                  <span className="text-[9px] u-color-text-tertiary">11a</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[8%] u-background-color-success-500 u-opacity-0-85" />
                  <span className="text-[9px] u-color-text-tertiary">12p</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[27%] u-background-color-success-500 u-opacity-0-85" />
                  <span className="text-[9px] u-color-text-tertiary">1p</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[47%] u-background-color-success-500 u-opacity-0-85" />
                  <span className="text-[9px] u-color-text-tertiary">2p</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[80%] u-background-color-info-500" />
                  <span className="text-[9px] u-color-text-tertiary">3p</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-full u-background-color-info-500" />
                  <span className="text-[9px] font-semibold">4p</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[86%] u-background-color-info-500" />
                  <span className="text-[9px] u-color-text-tertiary">5p</span>
                </div>
                <div className="flex flex-col items-center justify-end gap-1 flex-1 h-full">
                  <div className="w-full rounded-t-sm h-[73%] u-background-color-info-500 u-opacity-0-7" />
                  <span className="text-[9px] u-color-text-tertiary">6p</span>
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Live Billing Queue</h2>
              <span className="badge-soft badge-warning !text-[10px]">5 waiting</span>
            </div>
            <ul>
              <li className="py-2.5 u-border-bottom-1px-dashed-border-subtle">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className="size-1.5 rounded-full shrink-0 u-background-color-warning-500" />
                    <span className="text-[12px] font-semibold truncate">T-06 · card auth pending</span>
                  </span>
                  <span className="text-[13px] font-bold shrink-0">$142.80</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1 ps-3">
                  <span className="text-[10.5px] u-color-text-tertiary">Rina K.</span>
                  <span className="text-[10px] font-semibold u-color-color-warning-500">45s · awaiting card</span>
                </div>
              </li>
              <li className="py-2.5 u-border-bottom-1px-dashed-border-subtle">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className="size-1.5 rounded-full shrink-0 u-background-color-info-500" />
                    <span className="text-[12px] font-semibold truncate">T-13 · split bill x4</span>
                  </span>
                  <span className="text-[13px] font-bold shrink-0">$212.40</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1 ps-3">
                  <span className="text-[10.5px] u-color-text-tertiary">Maya S.</span>
                  <span className="text-[10px] font-semibold u-color-color-info-500">Printing receipts</span>
                </div>
              </li>
              <li className="py-2.5 u-border-bottom-1px-dashed-border-subtle">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className="size-1.5 rounded-full shrink-0 u-background-color-neutral-400" />
                    <span className="text-[12px] font-semibold truncate">T-02 · cash tendered</span>
                  </span>
                  <span className="text-[13px] font-bold shrink-0">$106.50</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1 ps-3">
                  <span className="text-[10.5px] u-color-text-tertiary">Amara T.</span>
                  <span className="text-[10px] font-semibold u-color-text-tertiary">Change due</span>
                </div>
              </li>
              <li className="py-2.5 u-border-bottom-1px-dashed-border-subtle">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className="size-1.5 rounded-full shrink-0 u-background-color-danger-500" />
                    <span className="text-[12px] font-semibold truncate">T-09 · card declined</span>
                  </span>
                  <span className="text-[13px] font-bold shrink-0">$76.20</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1 ps-3">
                  <span className="text-[10.5px] u-color-text-tertiary">Devon P.</span>
                  <span className="text-[10px] font-semibold u-color-color-danger-500">Retry needed</span>
                </div>
              </li>
              <li className="py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className="size-1.5 rounded-full shrink-0 u-background-color-info-500" />
                    <span className="text-[12px] font-semibold truncate">Online #4831</span>
                  </span>
                  <span className="text-[13px] font-bold shrink-0">$54.10</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1 ps-3">
                  <span className="text-[10.5px] truncate u-color-text-tertiary">Gift card · Uber Eats-style</span>
                  <span className="text-[10px] font-semibold shrink-0 u-color-color-info-500">Verifying</span>
                </div>
              </li>
            </ul>
            <button type="button" className="btn btn-outline w-full !text-[11.5px] mt-3.5">
              <i className="icon-banknote text-[12px]" />
              Open register
            </button>
          </div>
        </div>
        {/* ============ Interactive Dining Floor ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Interactive Dining Floor</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  24 tables · main floor, patio &amp; private room
                </p>
              </div>
              <div className="flex items-center gap-2.5 text-[10px] flex-wrap justify-end u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded u-background-color-success-500" />
                  رایگان
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded u-background-color-danger-500" />
                  اشغال
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded u-background-color-warning-500" />
                  Needs bill
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded u-background-color-info-500" />
                  Reserved
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded u-background-color-accent-500" />
                  ویژه
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded u-background-surface-sunken_border-1px-dashed-border-default" />
                  Cleaning
                </span>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-2">
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                T01
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-success-500"
              >
                T02
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                T03
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-warning-500"
              >
                T04
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-info-500"
              >
                T05
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold u-background-surface-sunken_border-1px-dashed-border-default_c"
              >
                T06
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-success-500"
              >
                T07
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                T08
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                T09
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-success-500"
              >
                T10
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                T11
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-warning-500"
              >
                T12
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-accent-500"
              >
                T13
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                T14
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-success-500"
              >
                T15
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold u-background-surface-sunken_border-1px-dashed-border-default_c"
              >
                T16
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-success-500"
              >
                T17
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                T18
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-success-500"
              >
                P01
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-info-500"
              >
                P02
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-success-500"
              >
                P03
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold u-background-surface-sunken_border-1px-dashed-border-default_c"
              >
                P04
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-warning-500"
              >
                P05
              </button>
              <button
                type="button"
                className="aspect-square rounded-lg grid place-items-center text-[11px] font-bold text-white u-background-color-danger-500"
              >
                P06
              </button>
            </div>
            <p className="text-[11px] mt-3.5 u-color-text-tertiary">
              Avg table turn: <span className="font-semibold u-color-text-secondary">52 min</span> · Fastest today:{" "}
              <span className="font-semibold u-color-color-success-600">T-07, 31 min</span>
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="surface-card pos-gradient-card is-interactive p-5 lg:p-6 animate-rise-in">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Table Availability</h2>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-success-500-12-transparen">
                  <p className="font-display font-extrabold text-[20px] u-color-color-success-600 counter-up">7</p>
                  <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">رایگان</p>
                </div>
                <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-danger-500-12-transparent">
                  <p className="font-display font-extrabold text-[20px] u-color-color-danger-500 counter-up">10</p>
                  <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">اشغال</p>
                </div>
                <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-warning-500-12-transparen">
                  <p className="font-display font-extrabold text-[20px] u-color-color-warning-500 counter-up">3</p>
                  <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">Needs bill</p>
                </div>
                <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-info-500-12-transparent">
                  <p className="font-display font-extrabold text-[20px] u-color-color-info-500 counter-up">4</p>
                  <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">رزروشده</p>
                </div>
              </div>
            </div>
            <div className="surface-card pos-gradient-card is-interactive p-5 lg:p-6 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[14px]">Waitlist</h2>
                <span className="badge-soft badge-warning !text-[10px]">5 parties</span>
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center gap-3 py-2">
                  <span className="relative grid place-items-center size-9 rounded-full shrink-0 font-display font-bold text-[12px] bg-[color-mix(in_srgb,var(--color-danger-500)_14%,transparent)] text-[var(--color-danger-500)]">
                    1
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx={18}
                        cy={18}
                        r={16}
                        fill="none"
                        stroke="var(--color-danger-500)"
                        strokeWidth={2}
                        strokeDasharray="88 100"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Nguyen, party of 4</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Quoted 15 min</span>
                  </span>
                  <span className="text-end shrink-0">
                    <span className="block text-[12.5px] font-bold u-color-color-danger-500">22 min</span>
                    <span className="block text-[9px] u-color-text-tertiary">over quote</span>
                  </span>
                </li>
                <li className="flex items-center gap-3 py-2">
                  <span className="relative grid place-items-center size-9 rounded-full shrink-0 font-display font-bold text-[12px] bg-[color-mix(in_srgb,var(--color-warning-500)_14%,transparent)] text-[var(--color-warning-500)]">
                    2
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx={18}
                        cy={18}
                        r={16}
                        fill="none"
                        stroke="var(--color-warning-500)"
                        strokeWidth={2}
                        strokeDasharray="60 100"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Alvarez, party of 2</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Quoted 10 min</span>
                  </span>
                  <span className="text-end shrink-0">
                    <span className="block text-[12.5px] font-bold u-color-color-warning-500">9 min</span>
                    <span className="block text-[9px] u-color-text-tertiary">left</span>
                  </span>
                </li>
                <li className="flex items-center gap-3 py-2">
                  <span className="relative grid place-items-center size-9 rounded-full shrink-0 font-display font-bold text-[12px] bg-[color-mix(in_srgb,var(--color-success-500)_14%,transparent)] text-[var(--color-success-500)]">
                    3
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx={18}
                        cy={18}
                        r={16}
                        fill="none"
                        stroke="var(--color-success-500)"
                        strokeWidth={2}
                        strokeDasharray="16 100"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Okafor, party of 6</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Quoted 25 min</span>
                  </span>
                  <span className="text-end shrink-0">
                    <span className="block text-[12.5px] font-bold u-color-color-success-500">3 min</span>
                    <span className="block text-[9px] u-color-text-tertiary">left</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="surface-card pos-gradient-card is-interactive sm:col-span-2 p-5 lg:p-6 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[14px]">Upcoming Reservations · Tonight</h2>
                <span className="badge-soft badge-info !text-[10px]">2 booked</span>
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center gap-3 py-2">
                  <span className="text-[11px] font-mono font-semibold w-11 shrink-0 u-color-text-tertiary">6:00p</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium truncate">Whitfield, party of 8</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Patio · birthday</span>
                  </span>
                  <span className="badge-soft badge-info shrink-0 !text-[10px]">P02</span>
                </li>
                <li className="flex items-center gap-3 py-2">
                  <span className="text-[11px] font-mono font-semibold w-11 shrink-0 u-color-text-tertiary">6:30p</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium truncate">Rossi, party of 2</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Window seat requested</span>
                  </span>
                  <span className="badge-soft badge-info shrink-0 !text-[10px]">T05</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* ============ Kitchen Display System ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Kitchen Display System</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">6 stations · live ticket routing</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="badge-soft badge-info !text-[10px]">7 cooking</span>
                <span className="badge-soft badge-success !text-[10px]">4 ready</span>
                <span className="badge-soft badge-danger !text-[10px]">1 delayed</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-flame text-[12px] u-color-color-danger-500" />
                    Grill
                  </span>
                  <span className="badge-soft badge-danger !text-[9.5px]">3 tickets</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full w-[88%] bg-[var(--color-danger-500)]" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Amara T. · 1 rush tag</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-utensils-crossed text-[12px] u-color-color-warning-500" />
                    Fry
                  </span>
                  <span className="badge-soft badge-warning !text-[9.5px]">2 tickets</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-55_background-color-warning-500" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Diego P. · on pace</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-soup text-[12px] u-color-color-success-500" />
                    Salad
                  </span>
                  <span className="badge-soft badge-success !text-[9.5px]">1 ticket</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-20_background-color-success-500" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Priya N. · on pace</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-cake text-[12px] u-color-color-accent-500" />
                    Dessert
                  </span>
                  <span className="badge-soft badge-neutral !text-[9.5px]">0 tickets</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full w-[0%] bg-[var(--color-accent-500)]" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Luca M. · idle</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-snowflake text-[12px] u-color-color-info-500" />
                    Cold
                  </span>
                  <span className="badge-soft badge-info !text-[9.5px]">2 tickets</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-46_background-color-info-500" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Jordan B. · on pace</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-clipboard-check text-[12px] u-color-color-primary-500" />
                    Expo
                  </span>
                  <span className="badge-soft badge-primary !text-[9.5px]">3 plating</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-70_background-color-primary-500" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Luca M. · final check</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-pizza text-[12px] u-color-color-warning-500" />
                    Pizza
                  </span>
                  <span className="badge-soft badge-warning !text-[9.5px]">2 tickets</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-42_background-color-warning-500" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Marco S. · on pace</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-martini text-[12px] u-color-color-accent-500" />
                    Bar
                  </span>
                  <span className="badge-soft badge-neutral !text-[9.5px]">1 ticket</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full w-[15%] bg-[var(--color-accent-500)]" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Sofia R. · on pace</p>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold flex items-center gap-1.5">
                    <i className="icon-croissant text-[12px] u-color-color-success-500" />
                    Bakery
                  </span>
                  <span className="badge-soft badge-success !text-[9.5px]">0 tickets</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1.5 u-background-surface-raised">
                  <div className="h-full rounded-full w-[0%] bg-[var(--color-success-500)]" />
                </div>
                <p className="text-[10.5px] u-color-text-tertiary">Emma K. · idle</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="size-2 rounded-full u-background-color-success-500" />
                <span className="u-color-text-tertiary">On pace:</span>
                <span className="font-semibold">4 stations</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="size-2 rounded-full u-background-color-danger-500" />
                <span className="u-color-text-tertiary">Rush tagged:</span>
                <span className="font-semibold">1 ticket · Grill</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <i className="icon-clock text-[11px] u-color-text-tertiary" />
                <span className="u-color-text-tertiary">Avg fire-to-plate:</span>
                <span className="font-semibold">7m 40s</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px] ms-auto">
                <i className="icon-users text-[11px] u-color-text-tertiary" />
                <span className="u-color-text-tertiary">5 cooks on line</span>
              </span>
            </div>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="grid place-items-center size-7 rounded-lg u-background-color-mix-in-srgb-color-danger-500-12-transparent">
                  <i className="icon-flame text-[12px] u-color-color-danger-500" />
                </span>
                <h2 className="font-display font-bold text-[15px]">Live Kitchen Queue</h2>
              </div>
              <span className="badge-soft badge-info !text-[10px]">11 active</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="relative grid place-items-center size-9 rounded-full shrink-0 bg-[color-mix(in_srgb,var(--color-danger-500)_14%,transparent)]">
                  <i className="icon-beef text-[14px] u-color-color-danger-500" />
                  <span className="absolute -top-1 -end-1 grid place-items-center size-4 rounded-full text-[8.5px] font-bold text-white u-background-color-danger-500">
                    !
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12.5px] font-semibold truncate">#4809 · T-02</span>
                    <span className="text-[11px] font-bold shrink-0 u-color-color-danger-500">14:20</span>
                  </span>
                  <span className="block text-[10.5px] truncate mt-0.5 u-color-text-tertiary">
                    3× Lamb Chops · Grill station
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-sunken">
                    <span className="block h-full rounded-full u-width-96_background-color-danger-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-color-mix-in-srgb-color-warning-500-14-transparen-2">
                  <i className="icon-flame text-[16px] u-color-color-warning-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12.5px] font-semibold truncate">#4816 · T-08</span>
                    <span className="text-[11px] font-bold shrink-0 u-color-color-warning-500">6:52</span>
                  </span>
                  <span className="block text-[10.5px] truncate mt-0.5 u-color-text-tertiary">
                    2× Grilled Salmon · Grill station
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-sunken">
                    <span className="block h-full rounded-full u-width-68_background-color-warning-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-color-mix-in-srgb-color-warning-500-14-transparen-2">
                  <i className="icon-utensils text-[16px] u-color-color-warning-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12.5px] font-semibold truncate">#4818 · T-14</span>
                    <span className="text-[11px] font-bold shrink-0 u-color-color-warning-500">5:10</span>
                  </span>
                  <span className="block text-[10.5px] truncate mt-0.5 u-color-text-tertiary">
                    1× Truffle Pasta · Fry station
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-sunken">
                    <span className="block h-full rounded-full u-width-52_background-color-warning-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[color-mix(in_srgb,var(--color-info-500)_14%,transparent)]">
                  <i className="icon-snowflake text-[16px] u-color-color-info-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12.5px] font-semibold truncate">#4820 · T-11</span>
                    <span className="text-[11px] font-bold shrink-0 u-color-text-tertiary">2:15</span>
                  </span>
                  <span className="block text-[10.5px] truncate mt-0.5 u-color-text-tertiary">
                    1× Miso Glazed Cod · Cold station
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-sunken">
                    <span className="block h-full rounded-full u-width-22_background-color-info-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[color-mix(in_srgb,var(--color-neutral-400)_16%,transparent)]">
                  <i className="icon-bike text-[16px] u-color-text-tertiary" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12.5px] font-semibold truncate">#4823 · Online</span>
                    <span className="text-[11px] font-bold shrink-0 u-color-text-tertiary">0:41</span>
                  </span>
                  <span className="block text-[10.5px] truncate mt-0.5 u-color-text-tertiary">
                    1× Pad Thai · Fry station
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-sunken">
                    <span className="block h-full rounded-full u-width-6_background-color-neutral-400" />
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Sales & Revenue Analytics ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Sales &amp; Revenue Analytics</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Hourly revenue trend · last 7 days</p>
              </div>
              <span className="badge-soft badge-success !text-[10.5px]">32% gross margin</span>
            </div>
            {/* No fixed-height wrapper: with its legend and axis the chart is taller than 260px. */}
            <Chart type="line" height={260} options={weeklyRevenueOptions(palette)} series={weeklyRevenueSeries} />
            <p className="text-[11px] mt-3 u-color-text-tertiary">
              AI forecast: revenue projected to reach{" "}
              <span className="font-semibold u-color-text-secondary">$56,400</span> this week, +9% over last week.
            </p>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Revenue by Category</h2>
              <span className="badge-soft badge-neutral !text-[10px]">امروز</span>
            </div>
            <div className="u-height-240px">
              <Chart type="donut" height={240} options={categorySplitOptions(palette)} series={categorySplitSeries} />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2 text-center">
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Food</p>
                <p className="font-semibold text-[13px]">$5,890</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Beverage</p>
                <p className="font-semibold text-[13px]">$1,680</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Dessert</p>
                <p className="font-semibold text-[13px]">$842</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Menu Performance Intelligence ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Popular Dishes</h2>
              <span className="badge-soft badge-success !text-[10px]">By units sold</span>
            </div>
            {/* No fixed-height wrapper: with its axis the chart is taller than 200px. */}
            <Chart type="bar" height={200} options={topDishesOptions(palette)} series={topDishesSeries} />
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Menu Engineering Quadrant</h2>
              <span className="badge-soft badge-info !text-[10px]">Popularity × Profitability</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl p-3.5 bg-[color-mix(in_srgb,var(--color-success-500)_10%,transparent)] [border:1px_solid_color-mix(in_srgb,var(--color-success-500)_30%,transparent)]">
                <p className="text-[11.5px] font-bold flex items-center gap-1.5 u-color-color-success-600">
                  <i className="icon-star text-[11px]" />
                  Stars
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">High popularity · high margin</p>
                <p className="text-[12px] font-medium mt-1.5">Ribeye 12oz, Truffle Pasta, Margherita</p>
              </div>
              <div className="rounded-xl p-3.5 bg-[color-mix(in_srgb,var(--color-info-500)_10%,transparent)] [border:1px_solid_color-mix(in_srgb,var(--color-info-500)_30%,transparent)]">
                <p className="text-[11.5px] font-bold flex items-center gap-1.5 u-color-color-info-500">
                  <i className="icon-puzzle text-[11px]" />
                  Puzzles
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">Low popularity · high margin</p>
                <p className="text-[12px] font-medium mt-1.5">Heirloom Tomato Burrata, Lamb Chops</p>
              </div>
              <div className="rounded-xl p-3.5 bg-[color-mix(in_srgb,var(--color-warning-500)_10%,transparent)] [border:1px_solid_color-mix(in_srgb,var(--color-warning-500)_30%,transparent)]">
                <p className="text-[11.5px] font-bold flex items-center gap-1.5 u-color-color-warning-500">
                  <i className="icon-trending-up text-[11px]" />
                  Plow Horses
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">High popularity · low margin</p>
                <p className="text-[12px] font-medium mt-1.5">Cheeseburger, Pad Thai, Caesar Salad</p>
              </div>
              <div className="rounded-xl p-3.5 bg-[color-mix(in_srgb,var(--color-danger-500)_10%,transparent)] [border:1px_solid_color-mix(in_srgb,var(--color-danger-500)_30%,transparent)]">
                <p className="text-[11.5px] font-bold flex items-center gap-1.5 u-color-color-danger-500">
                  <i className="icon-dog text-[11px]" />
                  Dogs
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">Low popularity · low margin</p>
                <p className="text-[12px] font-medium mt-1.5">Iced Tea combo, Side Salad</p>
              </div>
            </div>
            <p className="text-[11px] mt-3 u-color-text-tertiary">
              AI tip: retire or reprice the 2 Dogs items, they consume 6% of prep time for 1.2% of revenue.
            </p>
          </div>
        </div>
        {/* ============ Bento: Today's Specials + Chef Performance + AI Menu Suggestion ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in overflow-hidden relative">
            <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-accent-500),var(--color-primary-500))]" />
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Today's Specials</h2>
              <span className="badge-soft badge-primary !text-[10px]">3 active</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center justify-between gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="flex items-center gap-3 min-w-0">
                  <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-accent shadow-sm">
                    <i className="icon-soup text-[16px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold truncate">Truffle Pasta</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">$28 · 22 sold today</span>
                  </span>
                </span>
                <span className="flex flex-col items-end gap-1 shrink-0">
                  <span className="badge-soft badge-success !text-[10px]">68% margin</span>
                  <span className="h-1 w-12 rounded-full overflow-hidden u-background-surface-sunken">
                    <span className="block h-full rounded-full u-width-68_background-color-success-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="flex items-center gap-3 min-w-0">
                  <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-primary shadow-sm">
                    <i className="icon-fish text-[16px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold truncate">Miso Glazed Cod</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">$32 · 18 sold today</span>
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0 !text-[10px]">
                  <i className="icon-alert-triangle text-[9px]" />
                  Low stock
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-2.5">
                <span className="flex items-center gap-3 min-w-0">
                  <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-danger shadow-sm">
                    <i className="icon-cake text-[16px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold truncate">Basque Cheesecake</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">$11 · 31 sold today</span>
                  </span>
                </span>
                <span className="flex flex-col items-end gap-1 shrink-0">
                  <span className="badge-soft badge-success !text-[10px]">72% margin</span>
                  <span className="h-1 w-12 rounded-full overflow-hidden u-background-surface-sunken">
                    <span className="block h-full rounded-full u-width-72_background-color-success-500" />
                  </span>
                </span>
              </li>
            </ul>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in overflow-hidden relative">
            <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-success-500),var(--color-info-500))]" />
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Chef Performance</h2>
              <span className="badge-soft badge-success !text-[10px]">امروز</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center justify-between gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="flex items-center gap-3">
                  <span className="grid place-items-center size-9 rounded-full text-[10.5px] font-bold shadow-sm u-background-color-danger-500_color-fff">
                    AT
                  </span>
                  <span>
                    <span className="block text-[12.5px] font-medium">Amara T. · Grill</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">58 tickets · avg 8.4 min</span>
                  </span>
                </span>
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[10px] font-bold bg-[conic-gradient(var(--color-success-500)_98%,var(--surface-sunken)_0)] text-[var(--text-secondary)]">
                  <span className="grid place-items-center size-7 rounded-full u-background-surface-card">98%</span>
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="flex items-center gap-3">
                  <span className="grid place-items-center size-9 rounded-full text-[10.5px] font-bold shadow-sm u-background-color-success-600_color-fff">
                    DP
                  </span>
                  <span>
                    <span className="block text-[12.5px] font-medium">Diego P. · Fry</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">44 tickets · avg 5.1 min</span>
                  </span>
                </span>
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[10px] font-bold bg-[conic-gradient(var(--color-success-500)_96%,var(--surface-sunken)_0)] text-[var(--text-secondary)]">
                  <span className="grid place-items-center size-7 rounded-full u-background-surface-card">96%</span>
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-2.5">
                <span className="flex items-center gap-3">
                  <span className="grid place-items-center size-9 rounded-full text-[10.5px] font-bold shadow-sm u-background-color-accent-500_color-fff">
                    LM
                  </span>
                  <span>
                    <span className="block text-[12.5px] font-medium">Luca M. · Expo</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">102 plates checked</span>
                  </span>
                </span>
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[10px] font-bold bg-[conic-gradient(var(--color-warning-500)_89%,var(--surface-sunken)_0)] text-[var(--text-secondary)]">
                  <span className="grid place-items-center size-7 rounded-full u-background-surface-card">89%</span>
                </span>
              </li>
            </ul>
          </div>
          <div className="ai-callout col-span-12 lg:col-span-4 rounded-2xl p-5 lg:p-6 animate-rise-in relative overflow-hidden">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="grid place-items-center size-9 rounded-xl badge-solid-accent shadow-sm">
                <i className="icon-sparkles text-[16px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">AI Menu Suggestion</h2>
                <span className="text-[10px] font-semibold u-color-color-success-600">96% confidence</span>
              </div>
            </div>
            <p className="text-[12px] leading-relaxed">
              Bundle Ribeye 12oz + Truffle Pasta as a "Chef's Duo" at $52 — projected +14% attach rate on high-margin
              items based on last 30 days of pairing data.
            </p>
            <div className="flex gap-2 mt-3">
              <button type="button" className="btn btn-primary !text-[11px] !py-1.5">
                Create bundle
              </button>
              <button type="button" className="btn btn-outline !text-[11px] !py-1.5">
                Dismiss
              </button>
            </div>
          </div>
        </div>
        {/* ============ Inventory & Delivery + Right widgets ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Inventory &amp; Stock Intelligence</h2>
              <span className="badge-soft badge-danger !text-[10px]">4 alerts</span>
            </div>
            <ul className="space-y-2 mb-3.5">
              <li className="flex items-center justify-between gap-3 ps-3 pe-2.5 py-2 u-background-surface-sunken_border-inline-start-3px-solid-colo-4">
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold truncate">Salmon fillet</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">4 lbs left · critical</span>
                </span>
                <span className="badge-soft badge-danger shrink-0 !text-[10px]">سفارش مجدد</span>
              </li>
              <li className="flex items-center justify-between gap-3 ps-3 pe-2.5 py-2 u-background-surface-sunken_border-inline-start-3px-solid-colo">
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold truncate">Heavy cream</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">2 qt left</span>
                </span>
                <span className="badge-soft badge-warning shrink-0 !text-[10px]">کم</span>
              </li>
              <li className="flex items-center justify-between gap-3 ps-3 pe-2.5 py-2 u-background-surface-sunken_border-inline-start-3px-solid-colo">
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold truncate">Basil (fresh)</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Expires tomorrow</span>
                </span>
                <span className="badge-soft badge-warning shrink-0 !text-[10px]">Expiring</span>
              </li>
            </ul>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Delivery Operations</h2>
              <span className="badge-soft badge-info !text-[10px]">6 active</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3.5 text-center">
              <div className="rounded-xl p-2.5 bg-[var(--surface-sunken)] [border-top:2px_solid_var(--color-info-500)]">
                <p className="font-display font-extrabold text-[16px]">6</p>
                <p className="text-[9.5px] u-color-text-tertiary">Out now</p>
              </div>
              <div className="rounded-xl p-2.5 bg-[var(--surface-sunken)] [border-top:2px_solid_var(--color-primary-500)]">
                <p className="font-display font-extrabold text-[16px]">28m</p>
                <p className="text-[9.5px] u-color-text-tertiary">Avg time</p>
              </div>
              <div className="rounded-xl p-2.5 bg-[var(--surface-sunken)] [border-top:2px_solid_var(--color-success-500)]">
                <p className="font-display font-extrabold text-[16px] u-color-color-success-600">96%</p>
                <p className="text-[9.5px] u-color-text-tertiary">On-time</p>
              </div>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="grid place-items-center size-7 rounded-lg shrink-0 badge-solid-danger">
                    <i className="icon-car text-[12px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-medium truncate">#4823 · DoorDash-style</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Driver: M. Osei</span>
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0 !text-[10px]">En route</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="grid place-items-center size-7 rounded-lg shrink-0 badge-solid-primary">
                    <i className="icon-bike text-[12px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-medium truncate">#4804 · HopEats-style</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Driver: T. Reyes</span>
                  </span>
                </span>
                <span className="badge-soft badge-success shrink-0 !text-[10px]">آماده</span>
              </li>
            </ul>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-3.5">Quick Actions</h2>
            <div className="grid grid-cols-3 gap-2.5">
              <Link
                to={all_routes.orderWorkspace}
                title="New Order"
                aria-label="New Order"
                className="grid place-items-center rounded-xl py-4 transition-colors hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                <span className="grid place-items-center size-10 rounded-lg badge-solid-primary">
                  <i className="icon-plus text-[16px]" />
                </span>
              </Link>
              <Link
                to={all_routes.billing}
                title="Open Register"
                aria-label="Open Register"
                className="grid place-items-center rounded-xl py-4 transition-colors hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                <span className="grid place-items-center size-10 rounded-lg badge-solid-success">
                  <i className="icon-banknote text-[16px]" />
                </span>
              </Link>
              <button
                type="button"
                title="Add Waitlist"
                aria-label="Add Waitlist"
                className="grid place-items-center rounded-xl py-4 transition-colors hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                <span className="grid place-items-center size-10 rounded-lg badge-solid-accent">
                  <i className="icon-user-plus text-[16px]" />
                </span>
              </button>
              <Link
                to={all_routes.tableFloorMap}
                title="Seat Table"
                aria-label="Seat Table"
                className="grid place-items-center rounded-xl py-4 transition-colors hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                <span className="grid place-items-center size-10 rounded-lg badge-solid-info">
                  <i className="icon-armchair text-[16px]" />
                </span>
              </Link>
              <Link
                to={all_routes.addCategories}
                title="86 an Item"
                aria-label="86 an Item"
                className="grid place-items-center rounded-xl py-4 transition-colors hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                <span className="grid place-items-center size-10 rounded-lg badge-solid-warning">
                  <i className="icon-utensils-crossed text-[16px]" />
                </span>
              </Link>
              <Link
                to={all_routes.generatedReports}
                title="Print Z-Report"
                aria-label="Print Z-Report"
                className="grid place-items-center rounded-xl py-4 transition-colors hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                <span className="grid place-items-center size-10 rounded-lg badge-solid-danger">
                  <i className="icon-printer text-[16px]" />
                </span>
              </Link>
            </div>
          </div>
        </div>
        {/* ============ Customer Experience + Loyalty + Food Cost ============ */}
        <div className="bento-grid">
          <div className="surface-card pos-gradient-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-warning-500),var(--color-accent-500))]" />
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Customer Experience Center</h2>
              <span className="flex items-center gap-1 badge-soft badge-warning !text-[11px] font-bold">
                <i className="icon-star text-[11px]" />
                4.7
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-4 text-center">
              <div className="rounded-xl py-2 u-background-surface-sunken">
                <p className="font-display font-extrabold text-[17px] counter-up">142</p>
                <p className="text-[9.5px] u-color-text-tertiary">Walk-in</p>
              </div>
              <div className="rounded-xl py-2 u-background-surface-sunken">
                <p className="font-display font-extrabold text-[17px] counter-up">96</p>
                <p className="text-[9.5px] u-color-text-tertiary">Returning</p>
              </div>
              <div className="rounded-xl py-2 u-background-surface-sunken">
                <p className="font-display font-extrabold text-[17px] u-color-color-accent-500 counter-up">18</p>
                <p className="text-[9.5px] u-color-text-tertiary">ویژه</p>
              </div>
              <div className="rounded-xl py-2 u-background-surface-sunken">
                <p className="font-display font-extrabold text-[17px] counter-up">64</p>
                <p className="text-[9.5px] u-color-text-tertiary">Loyalty</p>
              </div>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 text-[10px] font-bold u-background-color-success-500_color-fff">
                  JW
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="flex text-[10px] u-color-color-warning-500">
                      <i className="icon-star" />
                      <i className="icon-star" />
                      <i className="icon-star" />
                      <i className="icon-star" />
                      <i className="icon-star" />
                    </span>
                    <span className="text-[10.5px] u-color-text-tertiary">T-06 · 8m ago</span>
                  </div>
                  <p className="text-[12px] u-color-text-secondary">
                    "Salmon was cooked perfectly, service was fast even during the rush." — J. Whitfield
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 text-[10px] font-bold u-background-color-info-500_color-fff">
                  DA
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="flex text-[10px] u-color-color-warning-500">
                      <i className="icon-star" />
                      <i className="icon-star" />
                      <i className="icon-star" />
                      <i className="icon-star" />
                    </span>
                    <span className="text-[10.5px] u-color-text-tertiary">Online #4790 · 22m ago</span>
                  </div>
                  <p className="text-[12px] u-color-text-secondary">
                    "Great food but delivery packaging leaked a little." — D. Alvarez
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-warning-500),var(--color-neutral-400),var(--color-info-500))]" />
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Loyalty &amp; Rewards</h2>
              <span className="badge-soft badge-primary !text-[10px]">3,842 members</span>
            </div>
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[color-mix(in_srgb,var(--color-warning-500)_15%,transparent)]">
                  <i className="icon-medal text-[14px] u-color-color-warning-500" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Gold tier</span>
                    <span className="u-color-text-tertiary">412 members</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[11%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[color-mix(in_srgb,var(--color-neutral-400)_15%,transparent)]">
                  <i className="icon-medal text-[14px] u-color-color-neutral-400" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Silver tier</span>
                    <span className="u-color-text-tertiary">1,286 members</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[33%] bg-[var(--color-neutral-400)]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-mix-in-srgb-color-info-500-15-transparent">
                  <i className="icon-award text-[14px] u-color-color-info-500" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">استاندارد</span>
                    <span className="u-color-text-tertiary">2,144 members</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[56%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 u-border-top-1px-solid-border-subtle">
              <span className="text-[11px] u-color-text-tertiary">Points redeemed today</span>
              <span className="font-display font-bold text-[13px]">18,420</span>
            </div>
          </div>
          <div className="surface-card pos-gradient-card is-interactive col-span-12 sm:col-span-6 lg:col-span-3 p-5 lg:p-6 animate-rise-in relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-danger-500),var(--color-success-500))]" />
            <h2 className="font-display font-bold text-[15px] mb-4">Food Cost &amp; Profitability</h2>
            <div className="grid place-items-center mb-4">
              <span className="grid place-items-center size-24 rounded-full bg-[conic-gradient(var(--color-success-500)_35%,var(--surface-sunken)_0)]">
                <span className="grid place-items-center size-[74px] rounded-full text-center u-background-surface-card">
                  <span>
                    <span className="block font-display font-extrabold text-[19px] u-color-color-success-600">
                      35.0%
                    </span>
                    <span className="block text-[9px] u-color-text-tertiary">margin</span>
                  </span>
                </span>
              </span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between">
                <span className="text-[12px] font-medium">Food cost %</span>
                <span className="font-semibold text-[12.5px]">29.4%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-[12px] font-medium">Labor cost %</span>
                <span className="font-semibold text-[12.5px]">31.8%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-[12px] font-medium">Avg cost / dish</span>
                <span className="font-semibold text-[12.5px]">$8.60</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Advanced POS Orders Table ============ */}
        <div className="surface-card pos-gradient-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">POS Orders</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">246 orders today · live feed</p>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[1080px]">
              <thead>
                <tr>
                  <th scope="col">Order ID</th>
                  <th scope="col">مشتری</th>
                  <th scope="col">Table</th>
                  <th scope="col">Order Type</th>
                  <th scope="col">موارد</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">پرداخت</th>
                  <th scope="col">Cashier</th>
                  <th scope="col">وضعیت</th>
                  <th scope="col">زمان</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">#4823</td>
                  <td>Walk-in guest</td>
                  <td>—</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px]">Delivery</span>
                  </td>
                  <td>1× Pad Thai, 1× Spring Rolls</td>
                  <td className="font-semibold">$38.90</td>
                  <td>Mobile wallet</td>
                  <td>Rina K.</td>
                  <td>
                    <span className="badge-soft badge-warning !text-[10px]">En route</span>
                  </td>
                  <td>12:41p</td>
                </tr>
                <tr>
                  <td className="font-semibold">#4816</td>
                  <td>Table 08 guest</td>
                  <td>T-08</td>
                  <td>
                    <span className="badge-soft badge-neutral !text-[10px]">حضوری</span>
                  </td>
                  <td>2× Grilled Salmon, 2× Iced Tea</td>
                  <td className="font-semibold">$94.40</td>
                  <td>—</td>
                  <td>Diego P.</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px]">در حال آماده‌سازی</span>
                  </td>
                  <td>12:35p</td>
                </tr>
                <tr>
                  <td className="font-semibold">#4809</td>
                  <td>Table 02 guest</td>
                  <td>T-02</td>
                  <td>
                    <span className="badge-soft badge-neutral !text-[10px]">حضوری</span>
                  </td>
                  <td>3× Lamb Chops, 1× Truffle Risotto</td>
                  <td className="font-semibold">$106.50</td>
                  <td>—</td>
                  <td>Amara T.</td>
                  <td>
                    <span className="badge-soft badge-danger !text-[10px]">Running late</span>
                  </td>
                  <td>12:21p</td>
                </tr>
                <tr>
                  <td className="font-semibold">#4804</td>
                  <td>Walk-in guest</td>
                  <td>—</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px]">Delivery</span>
                  </td>
                  <td>1× Butter Chicken, 2× Naan</td>
                  <td className="font-semibold">$31.90</td>
                  <td>Mobile wallet</td>
                  <td>Maya S.</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">آماده</span>
                  </td>
                  <td>12:18p</td>
                </tr>
                <tr>
                  <td className="font-semibold">#4801</td>
                  <td>Table 11 guest</td>
                  <td>T-11</td>
                  <td>
                    <span className="badge-soft badge-neutral !text-[10px]">حضوری</span>
                  </td>
                  <td>2× Cheeseburger, 2× Fries</td>
                  <td className="font-semibold">$46.80</td>
                  <td>کارت</td>
                  <td>Jordan B.</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">آماده</span>
                  </td>
                  <td>12:10p</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* ============ Live Orders Board (kanban) ============ */}
        <div className="surface-card pos-gradient-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Live Orders Board</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Tap a ticket to open order detail · timers colour-shift as tickets age
              </p>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin -mx-1 pb-1">
            <div className="flex items-start gap-4 px-1 min-w-[1040px]">
              {/* New */}
              <div className="flex-1 min-w-[230px]">
                <div className="flex items-center justify-between mb-2.5 px-0.5">
                  <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <span className="size-2 rounded-full u-background-color-neutral-400" />
                    New
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">{orderCards("new").length}</span>
                </div>
                <div
                  className={`space-y-2.5 min-h-[40px] rounded-xl transition-colors${ordersBoard.isDropTarget("new") ? " is-drop-target" : ""}`}
                  {...ordersBoard.getListProps("new")}
                >
                  {orderCards("new").map(renderOrderCard)}
                </div>
              </div>
              {/* Preparing */}
              <div className="flex-1 min-w-[230px]">
                <div className="flex items-center justify-between mb-2.5 px-0.5">
                  <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <span className="size-2 rounded-full u-background-color-info-500" />
                    در حال آماده‌سازی
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                    {orderCards("preparing").length}
                  </span>
                </div>
                <div
                  className={`space-y-2.5 min-h-[40px] rounded-xl transition-colors${ordersBoard.isDropTarget("preparing") ? " is-drop-target" : ""}`}
                  {...ordersBoard.getListProps("preparing")}
                >
                  {orderCards("preparing").map(renderOrderCard)}
                </div>
              </div>
              {/* Ready */}
              <div className="flex-1 min-w-[230px]">
                <div className="flex items-center justify-between mb-2.5 px-0.5">
                  <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <span className="size-2 rounded-full u-background-color-success-500" />
                    آماده
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                    {orderCards("ready").length}
                  </span>
                </div>
                <div
                  className={`space-y-2.5 min-h-[40px] rounded-xl transition-colors${ordersBoard.isDropTarget("ready") ? " is-drop-target" : ""}`}
                  {...ordersBoard.getListProps("ready")}
                >
                  {orderCards("ready").map(renderOrderCard)}
                </div>
              </div>
              {/* Served */}
              <div className="flex-1 min-w-[230px]">
                <div className="flex items-center justify-between mb-2.5 px-0.5">
                  <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <span className="size-2 rounded-full u-background-color-primary-500" />
                    سرو‌شده
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                    {orderCards("served").length}
                  </span>
                </div>
                <div
                  className={`space-y-2.5 min-h-[40px] rounded-xl transition-colors${ordersBoard.isDropTarget("served") ? " is-drop-target" : ""}`}
                  {...ordersBoard.getListProps("served")}
                >
                  {orderCards("served").map(renderOrderCard)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <RestaurantPosModal
        order={selectedOrder}
        onOrderClose={() => setSelectedOrderId(null)}
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
      />
    </>
  );
};

export default RestaurantPos;
