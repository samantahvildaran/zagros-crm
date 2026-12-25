import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useRef, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router-dom";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import {
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
  type RangeValue,
} from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { PRICE_ALERTS, TRENDING_COINS, WATCHLIST_FILTERS, type WatchlistCoin } from "./watchlistData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const selectOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

const CHANGE_MIN = WATCHLIST_FILTERS.ranges.change24h.min;
const CHANGE_MAX = WATCHLIST_FILTERS.ranges.change24h.max;

interface Change24hRangeSliderProps {
  value: RangeValue;
  onChange: (value: RangeValue) => void;
}

/** The 24h Change slider: same drag/keyboard-nudge/type-in-input behaviour as FilterRangeSlider, but
 * with a "%" suffix on the label and inputs instead of a "$"-style prefix. */
const Change24hRangeSlider = ({ value, onChange }: Change24hRangeSliderProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [low, high] = value;
  const toPercent = (v: number) => ((v - CHANGE_MIN) / (CHANGE_MAX - CHANGE_MIN)) * 100;

  const startDrag = (handle: "min" | "max") => (event: ReactPointerEvent<HTMLSpanElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    let current: RangeValue = value;
    const onMove = (move: PointerEvent) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect) return;
      const percent = Math.max(0, Math.min(100, ((move.clientX - rect.left) / rect.width) * 100));
      const next = Math.round(CHANGE_MIN + (percent / 100) * (CHANGE_MAX - CHANGE_MIN));
      current =
        handle === "min" ? [Math.min(next, current[1]), current[1]] : [current[0], Math.max(next, current[0])];
      onChange(current);
    };
    const onUp = () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };

  const nudge = (handle: "min" | "max") => (event: ReactKeyboardEvent<HTMLSpanElement>) => {
    const direction =
      event.key === "ArrowLeft" || event.key === "ArrowDown" ? -1 : event.key === "ArrowRight" || event.key === "ArrowUp" ? 1 : 0;
    if (!direction) return;
    event.preventDefault();
    onChange(
      handle === "min"
        ? [Math.max(CHANGE_MIN, Math.min(low + direction, high)), high]
        : [low, Math.min(CHANGE_MAX, Math.max(high + direction, low))],
    );
  };

  const setFromInputs = (nextLow: string, nextHigh: string) => {
    let a = Math.max(CHANGE_MIN, Math.min(Number(nextLow) || 0, CHANGE_MAX));
    let b = Math.max(CHANGE_MIN, Math.min(Number(nextHigh) || 0, CHANGE_MAX));
    if (a > b) [a, b] = [b, a];
    onChange([a, b]);
  };

  const lowPercent = toPercent(low);
  const highPercent = toPercent(high);

  return (
    <div className="surface-card p-3.5 range-slider" data-min={CHANGE_MIN} data-max={CHANGE_MAX}>
      <div className="flex items-center justify-between mb-2.5">
        <p className={`${SECTION_TITLE} !mb-0`}>
          <i className="icon-percent text-[12px]" />
          24h Change
        </p>
        <span className="range-label text-[11px] font-semibold">
          {low}% – {high}%
        </span>
      </div>
      <div
        ref={trackRef}
        className="range-track relative h-1.5 rounded-full mb-3 cursor-pointer u-background-border-subtle"
      >
        <div
          className="range-fill absolute inset-y-0 rounded-full bg-[var(--color-primary-500)]"
          style={{ left: `${lowPercent}%`, right: `${100 - highPercent}%` }}
        />
        <span
          role="slider"
          tabIndex={0}
          aria-label="24h Change from"
          aria-valuemin={CHANGE_MIN}
          aria-valuemax={high}
          aria-valuenow={low}
          className="range-handle-min absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-3.5 rounded-full ring-2 ring-white shadow cursor-grab bg-[var(--color-primary-600)] [touch-action:none]"
          style={{ left: `${lowPercent}%` }}
          onPointerDown={startDrag("min")}
          onKeyDown={nudge("min")}
        />
        <span
          role="slider"
          tabIndex={0}
          aria-label="24h Change to"
          aria-valuemin={low}
          aria-valuemax={CHANGE_MAX}
          aria-valuenow={high}
          className="range-handle-max absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-3.5 rounded-full ring-2 ring-white shadow cursor-grab bg-[var(--color-primary-600)] [touch-action:none]"
          style={{ left: `${highPercent}%` }}
          onPointerDown={startDrag("max")}
          onKeyDown={nudge("max")}
        />
      </div>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="number"
            aria-label="24h Change from"
            className="range-min-input w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={low}
            min={CHANGE_MIN}
            max={CHANGE_MAX}
            onChange={(event) => setFromInputs(event.target.value, String(high))}
          />
        </div>
        <span className="text-[12px] u-color-text-tertiary">to</span>
        <div className="relative flex-1">
          <input
            type="number"
            aria-label="24h Change to"
            className="range-max-input w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={high}
            min={CHANGE_MIN}
            max={CHANGE_MAX}
            onChange={(event) => setFromInputs(String(low), event.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

interface WatchlistFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const WatchlistFilterDrawer = ({ open, onClose, filters, resultCount }: WatchlistFilterDrawerProps) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-layers text-[12px]" />
        Asset Type
      </p>
      <div className="grid grid-cols-2 gap-2">
        {WATCHLIST_FILTERS.checks.Type.options.map((type) => (
          <label key={type} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Type", type)}
              onChange={() => filters.toggleCheck("Type", type)}
            />
            {type}
          </label>
        ))}
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-landmark text-[12px]" />
        Exchange
      </p>
      <Select
        aria-label="Exchange"
        options={selectOptions(WATCHLIST_FILTERS.selects.exchange.options)}
        value={filters.values.selects.exchange}
        onChange={(value) => filters.setSelect("exchange", value ?? "All Exchanges")}
      />
    </div>

    <Change24hRangeSlider
      value={filters.values.ranges.change24h}
      onChange={(value) => filters.setRange("change24h", value)}
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        Highlights
      </p>
      <div className="flex flex-wrap gap-1.5">
        {WATCHLIST_FILTERS.tags.options.map((tag, index) => {
          const active = filters.values.tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              className={`tag-btn${active ? " is-active" : ""} px-2.5 py-1 rounded-full text-[11px] ${
                index === 0 ? "font-semibold" : "font-medium"
              }`}
              style={toggleButtonStyle(active, TAG_ACTIVE_BG)}
              onClick={() => filters.toggleTag(tag)}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  </FilterDrawer>
);

interface CoinDetailModalProps {
  coin: WatchlistCoin | null;
  onClose: () => void;
}

export const CoinDetailModal = ({ coin, onClose }: CoinDetailModalProps) => {
  const id = useId();

  return (
    <Modal open={!!coin} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {coin?.name ?? "Coin"}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[24px] font-display font-bold">{coin?.price}</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">قیمت فعلی</p>
      <button type="button" className="btn btn-outline !text-[12.5px] w-full mt-4" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

interface AlertFormModalProps {
  coin: WatchlistCoin | null;
  onClose: () => void;
}

export const AlertFormModal = ({ coin, onClose }: AlertFormModalProps) => {
  const id = useId();

  return (
    <Modal open={!!coin} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {coin ? `Set Alert — ${coin.name}` : "Set Alert"}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="watchlistModal_1">
            Condition
          </label>
          <Select
            inputId="watchlistModal_1"
            options={[
              { value: "Price rises above", label: "Price rises above" },
              { value: "Price drops below", label: "Price drops below" },
            ]}
            defaultValue="Price rises above"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Target Price (ریال)
          </label>
          <AmountInput className="w-full field-control" />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onClose}>
          <i className="icon-bell text-[13px]" />
          Save Alert
        </button>
      </div>
    </Modal>
  );
};

interface TrendingModalProps {
  open: boolean;
  onClose: () => void;
}

export const TrendingModal = ({ open, onClose }: TrendingModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] !p-0 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Trending Coins
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="p-3 space-y-1.5">
        {TRENDING_COINS.map((coin) => (
          <div key={coin.ticker} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
            <span className="grid place-items-center size-4 rounded-full text-[10px] font-bold text-white u-background-color-primary-600">
              {coin.rank}
            </span>
            <span className="flex-1 text-[12.5px] font-semibold">
              {coin.name} <span className="font-normal u-color-text-tertiary">{coin.ticker}</span>
            </span>
            <span className="text-[12px] font-semibold u-color-color-success-600">{coin.changeDisplay}</span>
          </div>
        ))}
      </div>
    </Modal>
  );
};

interface AlertsModalProps {
  open: boolean;
  onClose: () => void;
}

export const AlertsModal = ({ open, onClose }: AlertsModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] !p-0 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Price Alerts
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="p-3 space-y-2">
        {PRICE_ALERTS.map((alert) => (
          <div key={alert.ticker} className="surface-card p-3">
            <div className="flex items-center justify-between">
              <p className="text-[12.5px] font-semibold">
                {alert.name} · {alert.ticker}
              </p>
              <span className="badge-soft badge-success !text-[10.5px]">فعال</span>
            </div>
            <p className="text-[11px] mt-1 u-color-text-tertiary">{alert.message}</p>
          </div>
        ))}
      </div>
    </Modal>
  );
};

interface WatchlistAddedModalProps {
  open: boolean;
  onClose: () => void;
}

// The "Added to watchlist" success dialog shown after submitting watchlist-add's form.
export const WatchlistAddedModal = ({ open, onClose }: WatchlistAddedModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-success-100_color-color-success-700">
        <i className="icon-check text-[18px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Added to watchlist
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        You’ll be notified when this asset hits your price alerts.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <Link to={all_routes.watchlistAdd} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
          افزودن مورد دیگر
        </Link>
        <Link to={all_routes.watchlist} className="btn btn-primary !text-[12.5px] flex-1 justify-center">
          View Watchlist
        </Link>
      </div>
    </Modal>
  );
};
