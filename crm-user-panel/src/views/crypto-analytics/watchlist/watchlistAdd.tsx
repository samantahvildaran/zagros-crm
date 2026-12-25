import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { WatchlistAddedModal } from "./watchlistModal";

const ASSET_OPTIONS = [
  { name: "Cardano", ticker: "ADA", price: "$0.62", changeDisplay: "+3.1%", iconColorClass: "u-color-color-primary-500" },
  { name: "Polkadot", ticker: "DOT", price: "$6.84", changeDisplay: "-0.9%", iconColorClass: "u-color-color-info-500" },
  { name: "Chainlink", ticker: "LINK", price: "$14.22", changeDisplay: "+5.4%", iconColorClass: "u-color-color-accent-500" },
];

const emptyForm = () => ({
  assetPick: ASSET_OPTIONS[0].name,
  notifyAbove: "",
  notifyBelow: "",
  pushOnBigMoves: true,
});

const WatchlistAdd = () => {
  const [form, setForm] = useState(emptyForm());
  const [addedOpen, setAddedOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="افزودن دارایی به فهرست پیگیری" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link to={all_routes.watchlist} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">افزودن دارایی به فهرست پیگیری</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Track a new coin or token's price movement
            </p>
          </div>
        </div>
        <div className="surface-card p-5 space-y-4">
          <h2 className="font-display font-bold text-[14px]">جستجوی دارایی</h2>
          <div className="relative">
            <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
            <input
              type="text"
              placeholder="Search by name or symbol… e.g. Cardano, ADA"
              className="w-full ps-9 pe-3 py-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
          </div>
          <div className="space-y-2">
            {ASSET_OPTIONS.map((option) => (
              <label
                key={option.ticker}
                className="flex items-center gap-3 p-3 rounded-lg cursor-pointer asset-option u-background-surface-sunken_border-1px-solid-border-subtle"
              >
                <input
                  type="radio"
                  name="assetPick"
                  className="u-accent-color-color-primary-600"
                  checked={form.assetPick === option.name}
                  onChange={() => setForm({ ...form, assetPick: option.name })}
                />
                <i className={`icon-coins text-[16px] ${option.iconColorClass}`} />
                <span className="flex-1">
                  <span className="block text-[12.5px] font-semibold">{option.name}</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">
                    {option.ticker} · {option.price}
                  </span>
                </span>
                <span
                  className={`text-[11px] font-semibold ${
                    option.changeDisplay.startsWith("-") ? "u-color-color-danger-600" : "u-color-color-success-600"
                  }`}
                >
                  {option.changeDisplay}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div className="surface-card p-5 mt-4 space-y-4">
          <h2 className="font-display font-bold text-[14px]">تنظیمات هشدار</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Notify when price rises above (ریال)
              </label>
              <div className="relative mt-1.5">
                <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                  ریال
                </span>
                <AmountInput
                  placeholder="0.00"
                  className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={form.notifyAbove}
                  onValueChange={(rawValue) => setForm({ ...form, notifyAbove: rawValue })}
                />
              </div>
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Notify when price falls below (ریال)
              </label>
              <div className="relative mt-1.5">
                <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                  ریال
                </span>
                <AmountInput
                  placeholder="0.00"
                  className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={form.notifyBelow}
                  onValueChange={(rawValue) => setForm({ ...form, notifyBelow: rawValue })}
                />
              </div>
            </div>
          </div>
          <label className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
            <span className="text-[12.5px] font-medium">
              Send push notification on 24h moves &gt; 5%
            </span>
            <span className="relative inline-block w-9 h-5 shrink-0">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={form.pushOnBigMoves}
                onChange={(event) => setForm({ ...form, pushOnBigMoves: event.target.checked })}
              />
              <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />
              <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
            </span>
          </label>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.watchlist} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={() => setAddedOpen(true)}
          >
            <i className="icon-check text-[13px]" />
            Add to Watchlist
          </button>
        </div>
      </div>

      <WatchlistAddedModal open={addedOpen} onClose={() => setAddedOpen(false)} />
    </>
  );
};

export default WatchlistAdd;
