import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import { COINS, WATCHLIST_FILTERS, type WatchlistCoin } from "./watchlistData";
import { AlertFormModal, AlertsModal, CoinDetailModal, TrendingModal, WatchlistFilterDrawer } from "./watchlistModal";

const matchesDrawer = (coin: WatchlistCoin, values: FilterValues | null) => {
  if (!values) return true;
  return (
    matchesGroup(values.checks.Type, coin.type) &&
    matchesSelect(values.selects.exchange, "All Exchanges", coin.exchange) &&
    matchesRange(values.ranges.change24h, coin.change24h, WATCHLIST_FILTERS.ranges.change24h) &&
    matchesGroup(values.tags, coin.highlightTags)
  );
};

type ViewMode = "table" | "grid";

const Watchlist = () => {
  const [coins, setCoins] = useState<WatchlistCoin[]>(COINS);
  const [view, setView] = useState<ViewMode>("grid");
  const [viewCoin, setViewCoin] = useState<WatchlistCoin | null>(null);
  const [alertCoin, setAlertCoin] = useState<WatchlistCoin | null>(null);
  const [trendingOpen, setTrendingOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const filters = useFilterDrawer(WATCHLIST_FILTERS);

  const visibleCoins = coins.filter((coin) => matchesDrawer(coin, filters.applied));
  const draftCount = coins.filter((coin) => matchesDrawer(coin, filters.values)).length;
  const tableCoins = visibleCoins.filter((coin) => coin.inTable);
  const selection = useRowSelection(tableCoins.map((coin) => coin.id));

  usePrelineDropdowns(visibleCoins.map((coin) => coin.id).join());

  const askRemove = (coin: WatchlistCoin) =>
    setAction({
      title: "Remove asset from watchlist?",
      message: "This asset will no longer appear in your watchlist. You can add it back anytime.",
      icon: "icon-star-off",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Remove",
      onConfirm: () => setCoins((current) => current.filter((item) => item.id !== coin.id)),
    });

  const askBulkSetAlert = () =>
    setAction({
      title: selection.count === 1 ? "Set alert for asset?" : "Set alerts for assets?",
      message: "You'll be notified when the price condition you configure is met.",
      icon: "icon-bell",
      bg: "var(--color-primary-100)",
      color: "var(--color-primary-700)",
      confirmBg: "var(--color-primary-600)",
      confirmLabel: "Set Alert",
      onConfirm: () => selection.clear(),
    });

  const askBulkRemove = () =>
    setAction({
      title: selection.count === 1 ? "Remove asset from watchlist?" : "Remove assets from watchlist?",
      message: "These assets will no longer appear in your watchlist. You can add them back anytime.",
      icon: "icon-star-off",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Remove",
      onConfirm: () => {
        const ids = new Set(selection.selectedIds);
        setCoins((current) => current.filter((item) => !ids.has(item.id)));
        selection.clear();
      },
    });

  const coinRowMenu = (coin: WatchlistCoin) => (
    <div className="hs-dropdown [--placement:bottom-end] relative">
      <button
        type="button"
        className="hs-dropdown-toggle header-icon-btn !size-8"
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className="icon-more-vertical text-[14px]" />
      </button>
      <div
        className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
        role="menu"
        aria-orientation="vertical"
      >
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
          onClick={() => setViewCoin(coin)}
        >
          <i className="icon-eye text-[13px]" />
          مشاهده
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
          onClick={() => setAlertCoin(coin)}
        >
          <i className="icon-bell text-[13px]" />
          Set Alert
        </button>
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
          onClick={() => askRemove(coin)}
        >
          <i className="icon-star-off text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="فهرست پیگیری" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">فهرست پیگیری</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">12 assets tracked</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setTrendingOpen(true)}
            >
              <i className="icon-flame text-[13px]" />
              Trending
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setAlertsOpen(true)}
            >
              <i className="icon-bell-ring text-[13px]" />
              هشدارها
            </button>
            <Link to={all_routes.watchlistAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Asset
            </Link>
          </div>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              options={[
                { value: "All Asset Types", label: "All Asset Types" },
                { value: "Crypto", label: "Crypto" },
                { value: "Stock", label: "Stock" },
                { value: "ETF", label: "ETF" },
              ]}
              defaultValue="All Asset Types"
            />
            <Select
              options={[
                { value: "All Exchanges", label: "All Exchanges" },
                { value: "Binance", label: "Binance" },
                { value: "Coinbase", label: "Coinbase" },
                { value: "NASDAQ", label: "NASDAQ" },
                { value: "NYSE", label: "NYSE" },
              ]}
              defaultValue="All Exchanges"
            />
            <Select
              options={[
                { value: "24h Change: All", label: "24h Change: All" },
                { value: "Gainers", label: "Gainers" },
                { value: "Losers", label: "Losers" },
              ]}
              defaultValue="24h Change: All"
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setFilterDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
          </div>
        </div>
        {/* ============ Bulk Actions Bar (hidden until rows selected) ============ */}
        <div
          className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> assets selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={askBulkSetAlert}
              >
                <i className="icon-bell text-[12px]" />
                Set Alert
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setTrendingOpen(true)}
              >
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={askBulkRemove}
              >
                <i className="icon-star-off text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
        {/* ============ Data Table ============ */}
        <div className="surface-card !p-3.5 overflow-hidden">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="text-[15px] font-display font-bold">فهرست پیگیری</h2>
            <div className="flex items-center gap-3">
              <div id="tablesearch" />
              <div className="flex items-center rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                <button
                  type="button"
                  className={`header-icon-btn !size-9 !rounded-none${view === "table" ? " u-background-surface-sunken" : ""}`}
                  aria-label="نمای فهرستی"
                  aria-pressed={view === "table"}
                  onClick={() => setView("table")}
                >
                  <i className="icon-list text-[15px]" />
                </button>
                <button
                  type="button"
                  className={`header-icon-btn !size-9 !rounded-none${view === "grid" ? " u-background-surface-sunken" : ""}`}
                  aria-label="نمای شبکه‌ای"
                  aria-pressed={view === "grid"}
                  onClick={() => setView("grid")}
                >
                  <i className="icon-grid-3x3 text-[15px]" />
                </button>
              </div>
            </div>
          </div>
          <div
            className={`${view === "table" ? "" : "hidden "}overflow-x-auto scroll-thin`}
          >
            <table className="datatable data-table w-full min-w-[960px]">
              <thead>
                <tr>
                  <th className="w-10 no-sort" scope="col">
                    <input
                      type="checkbox"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      aria-label="انتخاب همه"
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                    />
                  </th>
                  <th scope="col">دارایی</th>
                  <th scope="col">نوع</th>
                  <th scope="col">قیمت</th>
                  <th scope="col">24h</th>
                  <th scope="col">7d</th>
                  <th scope="col">ارزش بازار</th>
                  <th className="w-10 no-sort" scope="col" />
                </tr>
              </thead>
              <tbody>
                {tableCoins.map((coin) => (
                  <tr key={coin.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        aria-label={`Select ${coin.name}`}
                        checked={selection.isSelected(coin.id)}
                        onChange={() => selection.toggle(coin.id)}
                      />
                    </td>
                    <td className="font-semibold">
                      <span className="flex items-center gap-2.5">
                        <i className={`${coin.iconClass} text-[14px] ${coin.iconColorClassTable}`} />
                        {coin.name}{" "}
                        <span className="font-normal u-color-text-tertiary">{coin.ticker}</span>
                      </span>
                    </td>
                    <td>
                      <span className="badge-soft badge-neutral">{coin.type}</span>
                    </td>
                    <td>{coin.price}</td>
                    <td>
                      <span className={`text-[12px] font-semibold ${coin.change24hColorClass}`}>
                        {coin.change24hDisplay}
                      </span>
                    </td>
                    <td>
                      <span className={`text-[12px] font-semibold ${coin.change7dColorClass}`}>
                        {coin.change7dDisplay}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{coin.marketCap}</td>
                    <td>{coinRowMenu(coin)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* ============ Grid/Card View ============ */}
          <div
            className={`${view === "grid" ? "" : "hidden "}grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5`}
          >
            {visibleCoins.map((coin) => (
              <div
                key={coin.id}
                className={`surface-card is-interactive watch-tile !p-4 ${coin.tileAccentClass}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-surface-sunken">
                      <i className={`${coin.iconClass} text-[16px] ${coin.iconColorClassGrid}`} />
                    </span>
                    <span className="min-w-0">
                      <span className="font-semibold text-[13.5px] block truncate">{coin.name}</span>
                      <span className="text-[10.5px] u-color-text-tertiary block truncate">
                        {coin.ticker} · Rank #{coin.rank}
                      </span>
                    </span>
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="اعلان‌ها"
                    onClick={() => setAlertCoin(coin)}
                  >
                    <i className="icon-bell text-[13px]" />
                  </button>
                </div>
                <div className="flex items-end justify-between gap-2 mt-4">
                  <p className="text-[19px] font-display font-bold leading-none">{coin.price}</p>
                  <svg viewBox="0 0 100 28" className="w-20 h-7 shrink-0" preserveAspectRatio="none">
                    <polyline
                      points={coin.sparklinePoints}
                      fill="none"
                      stroke={coin.sparklineColor}
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <span
                    className={`badge-soft !text-[10.5px] !py-0.5 ${
                      coin.change24hColorClass === "u-color-color-danger-600" ? "badge-danger" : "badge-success"
                    }`}
                  >
                    <i
                      className={`${
                        coin.change24hColorClass === "u-color-color-danger-600"
                          ? "icon-arrow-down-right"
                          : "icon-arrow-up-right"
                      } text-[9px]`}
                    />
                    24h {coin.change24hDisplay}
                  </span>
                  <span
                    className={`badge-soft !text-[10.5px] !py-0.5 ${
                      coin.change7dColorClass === "u-color-color-danger-600" ? "badge-danger" : "badge-success"
                    }`}
                  >
                    <i
                      className={`${
                        coin.change7dColorClass === "u-color-color-danger-600"
                          ? "icon-arrow-down-right"
                          : "icon-arrow-up-right"
                      } text-[9px]`}
                    />
                    7d {coin.change7dDisplay}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3.5 pt-3 border-t u-border-color-border-subtle">
                  <span className="text-[10.5px] u-color-text-tertiary">Mkt Cap {coin.marketCap}</span>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-primary-600"
                    onClick={() => setViewCoin(coin)}
                  >
                    مشاهده<i className="icon-arrow-right text-[10px]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <CoinDetailModal coin={viewCoin} onClose={() => setViewCoin(null)} />
      <AlertFormModal coin={alertCoin} onClose={() => setAlertCoin(null)} />
      <TrendingModal open={trendingOpen} onClose={() => setTrendingOpen(false)} />
      <AlertsModal open={alertsOpen} onClose={() => setAlertsOpen(false)} />
      <ActionModal request={action} onClose={() => setAction(null)} />
      <WatchlistFilterDrawer
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
    </>
  );
};

export default Watchlist;
