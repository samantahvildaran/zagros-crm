import { useState } from "react";
import Select from "../../../components/select/Select";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Toast from "../../../components/toast/Toast";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useToast } from "../../../hooks/useToast";
import { all_routes } from "../../../routes/all_routes";
import {
  PORTFOLIO_PERIODS,
  portfolioAllocationOptions,
  portfolioAllocationSeries,
  portfolioPerfOptions,
  portfolioRiskGaugeOptions,
  portfolioRiskGaugeSeries,
} from "./portfolioExplorerCharts";
import {
  ALLOCATION_BREAKDOWN,
  HOLDINGS,
  RECENT_TRANSACTIONS,
  TOP_GAINERS,
  TOP_LOSERS,
  WATCHLIST_PREVIEW,
  type Holding,
} from "./portfolioExplorerData";
import { AlertFormModal, CoinDetailModal, RebalanceModal } from "./portfolioExplorerModal";

const PERIOD_KEYS = ["1D", "1W", "1M", "1Y", "ALL"] as const;

const PortfolioExplorer = () => {
  const [viewCoin, setViewCoin] = useState<Holding | null>(null);
  const [alertCoin, setAlertCoin] = useState<Holding | null>(null);
  const [rebalanceOpen, setRebalanceOpen] = useState(false);
  const [period, setPeriod] = useState<(typeof PERIOD_KEYS)[number]>("1D");
  const toast = useToast();
  const palette = useChartPalette();
  const currentPeriod = PORTFOLIO_PERIODS[period];

  usePrelineDropdowns(HOLDINGS.map((holding) => holding.id).join());

  const holdingRowMenu = (holding: Holding) => (
    <div className="hs-dropdown [--placement:bottom-end] relative">
      <button
        type="button"
        className="hs-dropdown-toggle header-icon-btn !size-7"
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className="icon-more-vertical text-[14px]" />
      </button>
      <div
        className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-1 w-36 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
          onClick={() => setViewCoin(holding)}
        >
          <i className="icon-eye text-[13px]" />
          مشاهده
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
          onClick={() => setAlertCoin(holding)}
        >
          <i className="icon-bell text-[13px]" />
          Set Alert
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
          onClick={() => toast.show(`${holding.name} added to Watchlist`)}
        >
          <i className="icon-star text-[13px]" />
          Watchlist
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="Portfolio Explorer" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Portfolio Explorer</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Total value across 4 connected wallets
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setRebalanceOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Rebalance
            </button>
            <Link to={all_routes.portfolioAssetAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Asset
            </Link>
          </div>
        </div>
        {/* ============ Hero: Total value + performance chart ============ */}
        <div className="surface-card !p-0 overflow-hidden portfolio-hero-gradient">
          <div className="p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] opacity-70">Total Portfolio Value</p>
                <p className="font-display font-bold text-[32px] mt-1">{currentPeriod.total}</p>
                <p className="text-[12.5px] mt-1 inline-flex items-center gap-1 u-color-4ade80">
                  <i className="icon-trending-up text-[12px]" />
                  <span>{currentPeriod.delta}</span>
                </p>
              </div>
              <div className="flex items-center rounded-lg p-0.5 u-background-rgb-255-255-255-0-08">
                {PERIOD_KEYS.map((key) => {
                  const active = key === period;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`portfolio-period-btn px-3 py-1.5 rounded-md text-[11.5px] font-semibold${active ? " is-active bg-[#fff] text-[#0f172a]" : " u-color-rgb-255-255-255-0-7"}`}
                      onClick={() => setPeriod(key)}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-2 -mb-2 u-height-220px">
              <Chart
                type="area"
                height={140}
                options={portfolioPerfOptions(currentPeriod)}
                series={[{ name: "Portfolio Value", data: currentPeriod.data }]}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x u-border-color-rgb-255-255-255-0-1">
            <div className="p-4 u-border-color-rgb-255-255-255-0-1">
              <p className="text-[10.5px] opacity-60">Best Performer</p>
              <p className="text-[13px] font-semibold mt-1">
                Ethereum <span className="u-color-4ade80">+11.8%</span>
              </p>
            </div>
            <div className="p-4 u-border-color-rgb-255-255-255-0-1">
              <p className="text-[10.5px] opacity-60">Worst Performer</p>
              <p className="text-[13px] font-semibold mt-1">
                Solana <span className="text-[#f87171]">-3.1%</span>
              </p>
            </div>
            <div className="p-4 u-border-color-rgb-255-255-255-0-1">
              <p className="text-[10.5px] opacity-60">All-Time High</p>
              <p className="text-[13px] font-semibold mt-1">$312,480.00</p>
            </div>
            <div className="p-4 u-border-color-rgb-255-255-255-0-1">
              <p className="text-[10.5px] opacity-60">Realized P&amp;L (YTD)</p>
              <p className="text-[13px] font-semibold mt-1 u-color-4ade80">
                +$48,210.60
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            {/* Holdings toolbar + table */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2.5 p-4 border-b u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[14px]">
                  Holdings{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">
                    ({HOLDINGS.length} assets)
                  </span>
                </h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <i className="icon-search absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary" />
                    <input
                      type="text"
                      placeholder="Search holdings…"
                      className="ps-7 pe-2.5 py-1.5 rounded-lg text-[12px] outline-none w-[160px] u-background-surface-sunken_border-1px-solid-border-subtle"
                    />
                  </div>
                  <Select
                    options={[
                      { value: "Sort: Value", label: "Sort: Value" },
                      { value: "Sort: 24h Change", label: "Sort: 24h Change" },
                      { value: "Sort: Holdings", label: "Sort: Holdings" },
                      { value: "Sort: A-Z", label: "Sort: A-Z" },
                    ]}
                    defaultValue="Sort: Value"
                  />
                </div>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[760px]">
                  <thead>
                    <tr>
                      <th scope="col">دارایی</th>
                      <th scope="col">Holdings</th>
                      <th scope="col">قیمت</th>
                      <th scope="col">مقدار</th>
                      <th scope="col">24h</th>
                      <th scope="col">Allocation</th>
                      <th scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    {HOLDINGS.map((holding) => (
                      <tr key={holding.id}>
                        <td className="font-semibold">
                          <span className="flex items-center gap-2.5">
                            <span className={holding.iconChipClass}>
                              <i className={holding.iconClass} />
                            </span>
                            <span>
                              {holding.name}
                              <span className="block text-[10.5px] font-normal u-color-text-tertiary">
                                {holding.ticker}
                              </span>
                            </span>
                          </span>
                        </td>
                        <td className="u-color-text-tertiary">{holding.holdingsDisplay}</td>
                        <td className="u-color-text-tertiary">{holding.priceDisplay}</td>
                        <td className="font-semibold">{holding.valueDisplay}</td>
                        <td>
                          <span className={`text-[12px] font-semibold ${holding.changeColorClass}`}>
                            {holding.changeDisplay}
                          </span>
                        </td>
                        <td>
                          <div className="flex items-center gap-1.5">
                            <div className="w-14 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                              <div className={holding.barFillClassName} />
                            </div>
                            <span className="text-[10.5px] u-color-text-tertiary">
                              {holding.allocationPercentDisplay}
                            </span>
                          </div>
                        </td>
                        <td>{holdingRowMenu(holding)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Recent transactions */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[14px]">
                  تراکنش‌های اخیر
                </h2>
                <Link
                  to={all_routes.transactionsList}
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                >
                  مشاهده همه
                </Link>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {RECENT_TRANSACTIONS.map((txn) => (
                  <div key={txn.id} className="flex items-center gap-3 p-3.5">
                    <span className={txn.iconChipClass}>
                      <i className={txn.iconClass} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12.5px] font-semibold">{txn.label}</p>
                      <p className="text-[11px] u-color-text-tertiary">{txn.meta}</p>
                    </div>
                    <span
                      className={`text-[12.5px] font-semibold${txn.amountColorClass ? ` ${txn.amountColorClass}` : ""}`}
                    >
                      {txn.amountDisplay}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            {/* Asset allocation donut */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-4">
                Asset Allocation
              </h2>
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-[112px] h-[112px]">
                  <Chart
                    type="donut"
                    height={112}
                    width={112}
                    options={portfolioAllocationOptions(palette)}
                    series={portfolioAllocationSeries}
                  />
                </div>
                <div className="flex-1 space-y-1.5">
                  {ALLOCATION_BREAKDOWN.map((slice) => (
                    <div key={slice.label} className="flex items-center justify-between text-[11.5px]">
                      <span className="flex items-center gap-1.5">
                        <span className={slice.dotClass} />
                        {slice.label}
                      </span>
                      <span className="font-semibold">{slice.percentDisplay}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Watchlist */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">فهرست پیگیری</h2>
                <Link to={all_routes.watchlist} className="text-[11px] font-semibold u-color-color-primary-600">
                  مدیریت
                </Link>
              </div>
              <div className="space-y-2.5">
                {WATCHLIST_PREVIEW.map((coin) => (
                  <div key={coin.id} className="flex items-center gap-2.5">
                    <span className={coin.iconChipClass}>
                      <i className="icon-coins text-[12px]" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold">{coin.name}</p>
                      <p className="text-[10.5px] u-color-text-tertiary">{coin.ticker}</p>
                    </div>
                    <span className={`text-[12px] font-semibold ${coin.changeColorClass}`}>
                      {coin.changeDisplay}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {/* Market movers */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Market Movers
              </h2>
              <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-color-success-600">
                Top Gainers
              </p>
              <div className="space-y-1.5 mb-3">
                {TOP_GAINERS.map((mover) => (
                  <div key={mover.label} className="flex items-center justify-between text-[12px]">
                    <span>{mover.label}</span>
                    <span className="font-semibold u-color-color-success-600">{mover.changeDisplay}</span>
                  </div>
                ))}
              </div>
              <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-color-danger-600">
                Top Losers
              </p>
              <div className="space-y-1.5">
                {TOP_LOSERS.map((mover) => (
                  <div key={mover.label} className="flex items-center justify-between text-[12px]">
                    <span>{mover.label}</span>
                    <span className="font-semibold u-color-color-danger-600">{mover.changeDisplay}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Risk analysis */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Risk Analysis
              </h2>
              <div className="flex items-center justify-center u-height-130px">
                <Chart
                  type="radialBar"
                  height={130}
                  options={portfolioRiskGaugeOptions(palette)}
                  series={portfolioRiskGaugeSeries}
                />
              </div>
              <p className="text-center text-[12px] font-semibold mt-1 u-color-color-warning-600">
                Moderate Risk
              </p>
              <p className="text-[11px] mt-2 text-center u-color-text-tertiary">
                57% concentration in Bitcoin increases volatility exposure.
              </p>
            </div>
            {/* Diversification insight */}
            <div className="surface-card p-4 bg-[var(--color-warning-50)] border-[var(--color-warning-200)]">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-warning-700">
                <i className="icon-triangle-alert text-[13px]" />
                Diversification Insight
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Your top 2 assets make up 87% of the portfolio. Consider rebalancing
                into mid-cap assets to reduce concentration risk.
              </p>
              <Link
                to={all_routes.rebalancing}
                className="text-[11.5px] font-semibold mt-2 inline-flex items-center gap-1 u-color-color-warning-700"
              >
                Review Rebalancing <i className="icon-arrow-right text-[10px]" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <CoinDetailModal coin={viewCoin} onClose={() => setViewCoin(null)} />
      <AlertFormModal coin={alertCoin} onClose={() => setAlertCoin(null)} />
      <RebalanceModal open={rebalanceOpen} onClose={() => setRebalanceOpen(false)} />
      <Toast message={toast.message} />
    </>
  );
};

export default PortfolioExplorer;
