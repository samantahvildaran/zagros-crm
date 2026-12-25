import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../routes/all_routes";
import {
  defiTvlOptions,
  defiTvlSeries,
  globalTrendOptions,
  globalTrendSeries,
  portfolioTrendOptions,
  portfolioTrendSeries,
} from "./charts/cryptoAnalyticsCharts";
import CryptoAnalyticsModal, { type MarketCoin } from "./modal/cryptoAnalyticsModal";

const marketCoins: MarketCoin[] = [
  { symbol: "BTC", name: "Bitcoin" },
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "SOL", name: "Solana" },
  { symbol: "BNB", name: "BNB" },
  { symbol: "XRP", name: "XRP" },
];

const CryptoAnalytics = () => {
  const [selectedCoin, setSelectedCoin] = useState<MarketCoin | null>(null);
  const openCoin = (symbol: string) => setSelectedCoin(marketCoins.find((coin) => coin.symbol === symbol) ?? null);

  return (
    <>
      <Breadcrumb title="تحلیل رمزارز" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto text-[12.5px] w-full">
        {/* ============ Hero: Command Header (ticker + control deck) ============ */}
        <div className="animate-rise-in font-sans space-y-3">
          {/* Live ticker strip */}
          <div className="surface-card overflow-hidden !p-0 relative">
            <div className="flex items-center gap-2 pl-3 pr-2 py-2 shrink-0 absolute inset-y-0 left-0 z-10 crypto-ticker-fade">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-color-danger-500" />
                <span className="relative inline-flex rounded-full size-2 u-background-color-danger-500" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide u-color-text-tertiary">زنده</span>
            </div>
            <div className="ticker-track flex items-center gap-6 py-2.5 pl-16 pr-4 whitespace-nowrap [animation:ticker-scroll_32s_linear_infinite]">
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">BTC</span>
                <span>$67,842.15</span>
                <span className="u-color-color-success-600">+2.34%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">ETH</span>
                <span>$3,512.80</span>
                <span className="u-color-color-success-600">+1.18%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">SOL</span>
                <span>$178.22</span>
                <span className="u-color-color-danger-500">-3.42%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">BNB</span>
                <span>$612.44</span>
                <span className="u-color-color-success-600">+0.86%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">XRP</span>
                <span>$0.6218</span>
                <span className="u-color-color-danger-500">-1.05%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">ADA</span>
                <span>$0.4472</span>
                <span className="u-color-color-success-600">+4.71%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">PEPE</span>
                <span>$0.0000182</span>
                <span className="u-color-color-success-600">+18.42%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">ARB</span>
                <span>$0.812</span>
                <span className="u-color-color-danger-500">-9.84%</span>
              </span>
              {/* duplicate for seamless loop */}
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">BTC</span>
                <span>$67,842.15</span>
                <span className="u-color-color-success-600">+2.34%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">ETH</span>
                <span>$3,512.80</span>
                <span className="u-color-color-success-600">+1.18%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">SOL</span>
                <span>$178.22</span>
                <span className="u-color-color-danger-500">-3.42%</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">BNB</span>
                <span>$612.44</span>
                <span className="u-color-color-success-600">+0.86%</span>
              </span>
            </div>
          </div>
          {/* Control deck (premium hero) */}
          <div className="relative overflow-hidden rounded-2xl p-5 lg:p-7 text-white crypto-hero-panel">
            <span className="absolute -top-16 -end-10 size-56 rounded-full pointer-events-none bg-[rgb(255_255_255_/_0.06)] blur-[4px]" />
            <span className="absolute -bottom-20 -start-10 size-48 rounded-full pointer-events-none bg-[var(--color-accent-500)] opacity-[0.16] blur-[10px]" />
            <svg
              className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none"
              preserveAspectRatio="none"
            >
              <pattern id="cryptoHeroGrid" width={26} height={26} patternUnits="userSpaceOnUse">
                <path d="M26 0H0V26" fill="none" stroke="white" strokeWidth={1} />
              </pattern>
              <rect width="100%" height="100%" fill="url(#cryptoHeroGrid)" />
            </svg>
            <div className="relative flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-2xl min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[rgb(255_255_255_/_0.12)] border border-[rgb(255_255_255_/_0.16)]">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping bg-[var(--color-danger-500)]" />
                      <span className="relative inline-flex rounded-full size-1.5 bg-[var(--color-danger-500)]" />
                    </span>
                    Live · synced 6s ago
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[rgb(255_255_255_/_0.12)] border border-[rgb(255_255_255_/_0.16)]">
                    <i className="icon-link-2 text-[9px]" />
                    620 exchanges
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[rgb(255_255_255_/_0.12)] border border-[rgb(255_255_255_/_0.16)]">
                    <i className="icon-boxes text-[9px]" />9 chains
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white crypto-hero-icon-badge">
                    <i className="icon-radar text-[18px]" />
                  </span>
                  <h1 className="font-display font-extrabold text-[22px] lg:text-[26px] leading-tight text-[#fff]">
                    Digital Asset Intelligence Center
                  </h1>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <Link
                    to={all_routes.marketAlerts}
                    className="btn !text-[12px] !border-0 text-white crypto-live-feed-btn"
                  >
                    <i className="icon-radio-tower text-[12px]" />
                    Live Feed
                  </Link>
                  <Link
                    to={all_routes.generatedReports}
                    className="btn !text-[12px] !border-0 bg-[rgb(255_255_255_/_0.1)] text-[#fff]"
                  >
                    <i className="icon-download text-[12px]" />
                    خروجی گزارش
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 shrink-0 w-full sm:w-auto">
                <div className="text-center px-3.5 py-2.5 rounded-xl bg-[rgb(255_255_255_/_0.08)] border border-[rgb(255_255_255_/_0.1)]">
                  <p className="text-[9.5px] uppercase tracking-wide text-[rgb(255_255_255_/_0.55)]">Mkt Cap</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 text-white counter-up">$2.41T</p>
                  <p className="text-[9.5px] mt-0.5 text-[#86EFAC]">+1.8% 24h</p>
                </div>
                <div className="text-center px-3.5 py-2.5 rounded-xl bg-[rgb(255_255_255_/_0.08)] border border-[rgb(255_255_255_/_0.1)]">
                  <p className="text-[9.5px] uppercase tracking-wide text-[rgb(255_255_255_/_0.55)]">24h Volume</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 text-white counter-up">$98.6B</p>
                  <p className="text-[9.5px] mt-0.5 text-[#FCA5A5]">-4.2% 24h</p>
                </div>
                <div className="text-center px-3.5 py-2.5 rounded-xl bg-[rgb(255_255_255_/_0.08)] border border-[rgb(255_255_255_/_0.1)]">
                  <p className="text-[9.5px] uppercase tracking-wide text-[rgb(255_255_255_/_0.55)]">BTC Dominance</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 text-white counter-up">52.4%</p>
                  <p className="text-[9.5px] mt-0.5 text-[rgb(255_255_255_/_0.5)]">stable</p>
                </div>
                <div className="text-center px-3.5 py-2.5 rounded-xl bg-[rgb(255_255_255_/_0.08)] border border-[rgb(255_255_255_/_0.1)]">
                  <p className="text-[9.5px] uppercase tracking-wide text-[rgb(255_255_255_/_0.55)]">Fear/Greed</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 text-[#86EFAC]">71 · Greed</p>
                </div>
                <div className="text-center px-3.5 py-2.5 rounded-xl bg-[rgb(255_255_255_/_0.08)] border border-[rgb(255_255_255_/_0.1)]">
                  <p className="text-[9.5px] uppercase tracking-wide text-[rgb(255_255_255_/_0.55)]">AI Signal</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 text-[var(--color-primary-300)]">Bullish</p>
                </div>
                <div className="text-center px-3.5 py-2.5 rounded-xl bg-[rgb(255_255_255_/_0.08)] border border-[rgb(255_255_255_/_0.1)]">
                  <p className="text-[9.5px] uppercase tracking-wide text-[rgb(255_255_255_/_0.55)]">Active Wallets</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 text-white counter-up">4.2M</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Bento Grid ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* Global Market Intelligence (large executive widget) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-4 font-sans">
              <div>
                <h2 className="font-display font-bold text-[14.5px]">Global Market Intelligence</h2>
                <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
                  Aggregated across 620 exchanges · refreshed 6s ago
                </p>
              </div>
              <span className="badge-soft badge-success !text-[10px]">Market Health: Strong</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              <div className="surface-card stat-tile--bar p-3 u--stat-accent-color-primary-500">
                <p className="text-[10px] u-color-text-tertiary">Total Market Cap</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$2.41T</p>
                <span className="text-[10.5px] font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +3.12%
                </span>
              </div>
              <div className="surface-card stat-tile--bar p-3 u--stat-accent-color-info-500">
                <p className="text-[10px] u-color-text-tertiary">24H Volume</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$98.6B</p>
                <span className="text-[10.5px] font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +8.44%
                </span>
              </div>
              <div className="surface-card stat-tile--bar p-3 [--stat-accent:var(--color-warning-500)]">
                <p className="text-[10px] u-color-text-tertiary">BTC Dominance</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">51.8%</p>
                <span className="text-[10.5px] font-semibold u-color-color-danger-500">
                  <i className="icon-arrow-down-right text-[9px]" />
                  -0.42%
                </span>
              </div>
              <div className="surface-card stat-tile--bar p-3 [--stat-accent:var(--color-accent-500)]">
                <p className="text-[10px] u-color-text-tertiary">ETH Dominance</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">17.3%</p>
                <span className="text-[10.5px] font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +0.18%
                </span>
              </div>
              <div className="surface-card stat-tile--bar p-3 [--stat-accent:var(--color-success-500)]">
                <p className="text-[10px] u-color-text-tertiary">DeFi TVL</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$96.4B</p>
                <span className="text-[10.5px] font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +2.05%
                </span>
              </div>
              <div className="surface-card stat-tile--bar p-3 u--stat-accent-color-info-500">
                <p className="text-[10px] u-color-text-tertiary">Stablecoin Supply</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$168.2B</p>
                <span className="text-[10.5px] font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +1.29%
                </span>
              </div>
              <div className="surface-card stat-tile--bar p-3 u--stat-accent-color-primary-500">
                <p className="text-[10px] u-color-text-tertiary">Institutional Activity</p>
                <p className="font-display font-bold text-[16px] mt-0.5">زیاد</p>
                <span className="text-[10.5px] font-semibold u-color-color-success-600">Score 82/100</span>
              </div>
              <div className="surface-card stat-tile--bar p-3 [--stat-accent:var(--color-danger-500)]">
                <p className="text-[10px] u-color-text-tertiary">Liquidity Score</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">7.9 / 10</p>
                <span className="text-[10.5px] font-semibold u-color-text-tertiary">پایدار</span>
              </div>
            </div>
            {/* No fixed-height wrapper: with its axis labels the chart is taller than 130px. */}
            <Chart type="area" height={130} options={globalTrendOptions} series={globalTrendSeries} />
          </div>
          {/* Fear & Greed / Momentum Gauge */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in font-sans flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[13px]">Fear &amp; Greed Index</h2>
              <span className="text-[10px] u-color-text-tertiary">Updated 2m ago</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative shrink-0 w-[92px] h-[92px]">
                <svg viewBox="0 0 36 36" className="w-[92px] h-[92px] [transform:rotate(-90deg)]">
                  <circle cx={18} cy={18} r="15.5" fill="none" stroke="var(--surface-sunken)" strokeWidth={3} />
                  <circle
                    cx={18}
                    cy={18}
                    r="15.5"
                    fill="none"
                    stroke="var(--color-success-500)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeDasharray="97.4"
                    strokeDashoffset="28.2"
                  />
                </svg>
                <div className="absolute inset-0 grid place-items-center">
                  <p className="font-display font-extrabold text-[24px] counter-up">71</p>
                </div>
              </div>
              <div>
                <span className="badge-soft badge-success !text-[10px]">Greed</span>
                <p className="text-[10px] mt-1 u-color-text-tertiary">Up 6 pts vs yesterday</p>
              </div>
            </div>
            {/* Extreme Fear → Extreme Greed scale */}
            <div className="mt-4">
              <div className="relative h-1.5 rounded-full overflow-hidden crypto-fg-scale-track">
                <div className="absolute top-1/2 -translate-y-1/2 rounded-full left-[71%] w-[9px] h-[9px] crypto-fg-scale-dot" />
              </div>
              <div className="flex justify-between text-[9px] mt-1 u-color-text-tertiary">
                <span>Extreme Fear</span>
                <span>Neutral</span>
                <span>Extreme Greed</span>
              </div>
            </div>
            <div className="w-full mt-4 pt-3 grid grid-cols-2 gap-2 text-left u-border-top-1px-solid-border-subtle">
              <div>
                <p className="text-[10px] u-color-text-tertiary">Momentum</p>
                <p className="font-semibold text-[11.5px] u-color-color-success-600">Bullish</p>
              </div>
              <div>
                <p className="text-[10px] u-color-text-tertiary">Volatility</p>
                <p className="font-semibold text-[11.5px]">متوسط</p>
              </div>
            </div>
            {/* 7-day index history */}
            <div className="mt-3 pt-3 u-border-top-1px-solid-border-subtle">
              <p className="text-[10px] mb-1.5 u-color-text-tertiary">7-Day History</p>
              <div className="flex items-end gap-1.5 h-[40px]">
                <span className="flex-1 rounded-sm h-[52%] bg-[var(--color-warning-500)]" title="Jul 18 · 52" />
                <span className="flex-1 rounded-sm h-[58%] bg-[var(--color-warning-500)]" title="Jul 19 · 58" />
                <span className="flex-1 rounded-sm h-[61%] bg-[var(--color-success-500)]" title="Jul 20 · 61" />
                <span className="flex-1 rounded-sm h-[63%] bg-[var(--color-success-500)]" title="Jul 21 · 63" />
                <span className="flex-1 rounded-sm h-[68%] bg-[var(--color-success-500)]" title="Jul 22 · 68" />
                <span className="flex-1 rounded-sm u-height-65_background-color-success-500" title="Jul 23 · 65" />
                <span className="flex-1 rounded-sm h-[71%] bg-[var(--color-success-500)]" title="Jul 24 · 71" />
              </div>
              <div className="flex justify-between text-[9px] mt-1 u-color-text-tertiary">
                <span>Jul 18</span>
                <span>امروز</span>
              </div>
            </div>
            <button type="button" className="btn btn-outline w-full !text-[11px] mt-4">
              <i className="icon-history text-[12px]" />
              View Historical Data
            </button>
          </div>
          {/* Live Market Overview: table + treemap */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-3 font-sans">
              <h2 className="font-display font-bold text-[13.5px]">Live Market Overview</h2>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[620px] !text-[11.5px]">
                <thead>
                  <tr>
                    <th scope="col">دارایی</th>
                    <th scope="col">قیمت</th>
                    <th scope="col">24H</th>
                    <th scope="col">7D</th>
                    <th scope="col">حجم</th>
                    <th scope="col">ارزش بازار</th>
                    <th scope="col">Liquidity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label="View BTC details"
                    onClick={() => openCoin("BTC")}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openCoin("BTC");
                      }
                    }}
                  >
                    <td className="font-semibold">BTC</td>
                    <td>$67,842.15</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+2.34%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+5.81%</span>
                    </td>
                    <td>$32.4B</td>
                    <td>$1.34T</td>
                    <td>Deep</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label="View ETH details"
                    onClick={() => openCoin("ETH")}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openCoin("ETH");
                      }
                    }}
                  >
                    <td className="font-semibold">ETH</td>
                    <td>$3,512.80</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+1.18%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+3.42%</span>
                    </td>
                    <td>$18.1B</td>
                    <td>$422.6B</td>
                    <td>Deep</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label="View SOL details"
                    onClick={() => openCoin("SOL")}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openCoin("SOL");
                      }
                    }}
                  >
                    <td className="font-semibold">SOL</td>
                    <td>$178.22</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-3.42%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+2.10%</span>
                    </td>
                    <td>$4.8B</td>
                    <td>$83.9B</td>
                    <td>متوسط</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label="View BNB details"
                    onClick={() => openCoin("BNB")}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openCoin("BNB");
                      }
                    }}
                  >
                    <td className="font-semibold">BNB</td>
                    <td>$612.44</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+0.86%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-1.02%</span>
                    </td>
                    <td>$1.9B</td>
                    <td>$91.2B</td>
                    <td>متوسط</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label="View XRP details"
                    onClick={() => openCoin("XRP")}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openCoin("XRP");
                      }
                    }}
                  >
                    <td className="font-semibold">XRP</td>
                    <td>$0.6218</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-1.05%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+6.60%</span>
                    </td>
                    <td>$1.4B</td>
                    <td>$35.4B</td>
                    <td>متوسط</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Sector Performance · Diverging Bullet Ranking */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-3 font-sans">
              <h2 className="font-display font-bold text-[13.5px]">Sector Rotation · 24H Performance</h2>
              <span className="badge-soft badge-success !text-[10px]">6 / 8 Green</span>
            </div>
            <div className="space-y-2.5">
              {/* scale: -8% .. +10% mapped to 0-100% width from center */}
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">DeFi</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 left-1/2 rounded-r-full u-width-42_background-color-success-500" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-success-600">+9.4%</span>
              </div>
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">AI &amp; Data</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 left-1/2 rounded-r-full w-[32%] bg-[var(--color-success-500)]" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-success-600">+7.2%</span>
              </div>
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">Layer 1</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 left-1/2 rounded-r-full u-width-18_background-color-success-500" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-success-600">+4.1%</span>
              </div>
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">RWA</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 left-1/2 rounded-r-full w-[16%] bg-[var(--color-success-500)]" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-success-600">+3.6%</span>
              </div>
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">Layer 2</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 left-1/2 rounded-r-full w-[3%] bg-[var(--color-success-500)]" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-success-600">+0.6%</span>
              </div>
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">Infra</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 right-1/2 rounded-l-full u-width-4_background-color-danger-500" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-danger-500">-0.9%</span>
              </div>
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">Gaming</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 right-1/2 rounded-l-full u-width-9_background-color-danger-500" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-danger-500">-1.8%</span>
              </div>
              <div className="flex items-center gap-2.5 text-[11px]">
                <span className="w-16 shrink-0 font-medium">NFT</span>
                <div className="relative flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="absolute inset-y-0 right-1/2 rounded-l-full w-[32%] bg-[var(--color-danger-500)]" />
                </div>
                <span className="w-12 shrink-0 text-end font-semibold u-color-color-danger-500">-6.3%</span>
              </div>
            </div>
            <div className="mt-3.5 pt-3 flex items-start gap-2 u-border-top-1px-solid-border-subtle">
              <i className="icon-lightbulb text-[13px] mt-0.5 u-color-color-warning-500" />
              <p className="text-[11px] leading-relaxed u-color-text-secondary">
                Capital is rotating into <span className="font-semibold u-color-color-success-600">DeFi</span> and{" "}
                <span className="font-semibold u-color-color-success-600">AI &amp; Data</span>, while{" "}
                <span className="font-semibold u-color-color-danger-500">NFT</span> and{" "}
                <span className="font-semibold u-color-color-danger-500">Gaming</span> continue to lag over the last 24
                hours.
              </p>
            </div>
          </div>
          {/* Portfolio Intelligence */}
          <div className="col-span-12 lg:col-span-5 rounded-2xl p-[1px] animate-rise-in u-background-linear-gradient-135deg-color-primary-500-color-ac">
            <div className="rounded-2xl h-full p-5 u-background-surface-raised">
              <div className="flex items-start justify-between gap-2 mb-1 font-sans">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Portfolio Intelligence · Total Value</p>
                  <h2 className="font-display font-extrabold text-[28px] leading-none mt-1 counter-up">$284,916.42</h2>
                </div>
                <span className="badge-soft badge-success !text-[11px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  12.84%
                </span>
              </div>
              <p className="text-[11px] mb-3 u-color-text-tertiary">+$32,410.66 today (Daily P&amp;L) · YTD +64.2%</p>
              <div className="mb-4 u-height-60px">
                <Chart type="area" height={60} options={portfolioTrendOptions} series={portfolioTrendSeries} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-4 font-sans">
                <div className="surface-card p-2">
                  <p className="text-[9.5px] u-color-text-tertiary">Risk Score</p>
                  <p className="font-bold text-[13px]">کم</p>
                </div>
                <div className="surface-card p-2">
                  <p className="text-[9.5px] u-color-text-tertiary">Diversification</p>
                  <p className="font-bold text-[13px]">خوب</p>
                </div>
                <div className="surface-card p-2">
                  <p className="text-[9.5px] u-color-text-tertiary">Best / Worst</p>
                  <p className="font-bold text-[13px]">BTC / SOL</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative shrink-0 rounded-full grid place-items-center w-[88px] h-[88px] crypto-portfolio-ring">
                  <div className="rounded-full grid place-items-center text-center u-width-60px_height-60px_background-surface-raised">
                    <span className="text-[9px] u-color-text-tertiary">دارایی‌ها</span>
                    <span className="text-[13px] font-bold -mt-0.5">9</span>
                  </div>
                </div>
                <ul className="space-y-1 flex-1 min-w-0">
                  <li className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                      BTC
                    </span>
                    <span className="font-semibold">42.0%</span>
                  </li>
                  <li className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                      ETH
                    </span>
                    <span className="font-semibold">26.0%</span>
                  </li>
                  <li className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 u-background-color-primary-500" />
                      SOL
                    </span>
                    <span className="font-semibold">16.0%</span>
                  </li>
                  <li className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                      BNB
                    </span>
                    <span className="font-semibold">10.0%</span>
                  </li>
                  <li className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full shrink-0 u-background-color-neutral-400" />
                      سایر
                    </span>
                    <span className="font-semibold">6.0%</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Blockchain Network Analytics */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-3 font-sans">
              <h2 className="font-display font-bold text-[13.5px]">Blockchain Network Analytics</h2>
              <i className="icon-network text-[13px] u-color-text-tertiary" />
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[600px] !text-[11.5px]">
                <thead>
                  <tr>
                    <th scope="col">Network</th>
                    <th scope="col">TPS</th>
                    <th scope="col">Gas</th>
                    <th scope="col">Active Addr.</th>
                    <th scope="col">بهره‌برداری</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">Bitcoin</td>
                    <td>7</td>
                    <td>4 sat/vB</td>
                    <td>982K</td>
                    <td>
                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="w-[61%] h-full bg-[var(--color-warning-500)]" />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Ethereum</td>
                    <td>16</td>
                    <td>18 gwei</td>
                    <td>612K</td>
                    <td>
                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="w-[74%] h-full bg-[var(--color-info-500)]" />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Solana</td>
                    <td>3,412</td>
                    <td>0.00025 SOL</td>
                    <td>1.8M</td>
                    <td>
                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="w-[88%] h-full bg-[var(--color-primary-500)]" />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">BNB Chain</td>
                    <td>142</td>
                    <td>3 gwei</td>
                    <td>440K</td>
                    <td>
                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="w-[52%] h-full bg-[var(--color-accent-500)]" />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Arbitrum</td>
                    <td>2,180</td>
                    <td>0.09 gwei</td>
                    <td>318K</td>
                    <td>
                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="w-[68%] h-full bg-[var(--color-success-500)]" />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">پایه</td>
                    <td>1,960</td>
                    <td>0.04 gwei</td>
                    <td>285K</td>
                    <td>
                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="w-[63%] h-full bg-[var(--color-info-500)]" />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Day-to-Day Market Rate */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-3 font-sans">
              <h2 className="font-display font-bold text-[13.5px]">Day-to-Day Market Rate</h2>
              <span className="badge-soft badge-info !text-[10px]">Last 7 Days</span>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[560px] !text-[11px]">
                <thead>
                  <tr>
                    <th scope="col">تاریخ</th>
                    <th scope="col">BTC</th>
                    <th scope="col">ETH</th>
                    <th scope="col">SOL</th>
                    <th scope="col">BNB</th>
                    <th scope="col">تغییر</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jul 18</td>
                    <td>$64,210</td>
                    <td>$3,398</td>
                    <td>$168.40</td>
                    <td>$598.10</td>
                    <td>
                      <span className="badge-soft badge-success !text-[9.5px]">+1.02%</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Jul 19</td>
                    <td>$65,080</td>
                    <td>$3,431</td>
                    <td>$171.85</td>
                    <td>$602.55</td>
                    <td>
                      <span className="badge-soft badge-success !text-[9.5px]">+1.35%</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Jul 20</td>
                    <td>$64,760</td>
                    <td>$3,415</td>
                    <td>$174.20</td>
                    <td>$605.90</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[9.5px]">-0.49%</span>
                    </td>
                  </tr>
                  <tr className="font-semibold">
                    <td>Jul 24 (Today)</td>
                    <td>$67,842</td>
                    <td>$3,512.80</td>
                    <td>$178.22</td>
                    <td>$612.44</td>
                    <td>
                      <span className="badge-soft badge-success !text-[9.5px]">+1.10%</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 text-center font-sans u-border-top-1px-solid-border-subtle">
              <div>
                <p className="text-[9.5px] u-color-text-tertiary">7D BTC Change</p>
                <p className="font-bold text-[12.5px] u-color-color-success-600">+5.65%</p>
              </div>
              <div>
                <p className="text-[9.5px] u-color-text-tertiary">7D ETH Change</p>
                <p className="font-bold text-[12.5px] u-color-color-success-600">+3.36%</p>
              </div>
              <div>
                <p className="text-[9.5px] u-color-text-tertiary">Avg Daily Volatility</p>
                <p className="font-bold text-[12.5px]">1.14%</p>
              </div>
            </div>
          </div>
          {/* Exchange Flow Analytics */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-4 animate-rise-in">
            <h2 className="font-display font-bold text-[13.5px] mb-3 font-sans">Exchange Flow Analytics</h2>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[520px] !text-[11.5px]">
                <thead>
                  <tr>
                    <th scope="col">Exchange</th>
                    <th scope="col">Net Inflow</th>
                    <th scope="col">Reserve</th>
                    <th scope="col">24H Vol</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">Binance</td>
                    <td className="u-color-color-success-600">+$142M</td>
                    <td>612K BTC</td>
                    <td>$18.4B</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Coinbase</td>
                    <td className="u-color-color-danger-500">-$38M</td>
                    <td>284K BTC</td>
                    <td>$6.1B</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Kraken</td>
                    <td className="u-color-color-success-600">+$21M</td>
                    <td>118K BTC</td>
                    <td>$2.4B</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Bybit</td>
                    <td className="u-color-color-success-600">+$64M</td>
                    <td>156K BTC</td>
                    <td>$4.8B</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">OKX</td>
                    <td className="u-color-color-danger-500">-$12M</td>
                    <td>96K BTC</td>
                    <td>$3.2B</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* DeFi Analytics */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in">
            <h2 className="font-display font-bold text-[13.5px] mb-3 font-sans">DeFi Analytics</h2>
            <div className="u-height-90px">
              <Chart type="area" height={90} options={defiTvlOptions} series={defiTvlSeries} />
            </div>
            <ul className="mt-3 text-[11px] font-sans">
              <li className="flex items-center justify-between pb-1">
                <span className="u-color-text-tertiary">Total Value Locked</span>
                <span className="font-semibold">$96.4B</span>
              </li>
              <li className="flex items-center justify-between pb-1">
                <span className="u-color-text-tertiary">Active Protocols</span>
                <span className="font-semibold">1,842</span>
              </li>
              <li className="flex items-center justify-between pb-1">
                <span className="u-color-text-tertiary">DEX Volume (24H)</span>
                <span className="font-semibold">$4.6B</span>
              </li>
              <li className="flex items-center justify-between pb-1">
                <span className="u-color-text-tertiary">Top Chain</span>
                <span className="font-semibold">Ethereum ($58.1B)</span>
              </li>
              <li className="flex items-center justify-between pb-1">
                <span className="u-color-text-tertiary">7D TVL Change</span>
                <span className="font-semibold u-color-color-success-600">+3.6%</span>
              </li>
            </ul>
          </div>
          {/* NFT Intelligence */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in font-sans">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="grid place-items-center size-7 rounded-lg badge-solid-primary">
                  <i className="icon-image text-[13px]" />
                </span>
                <h2 className="font-display font-bold text-[13.5px]">NFT Intelligence</h2>
              </div>
              <span className="badge-soft badge-success !text-[10px]">+12.6% 24H</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">24H Volume</p>
                <p className="font-display font-bold text-[13.5px] mt-0.5 counter-up">$18.2M</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Marketplace Sales</p>
                <p className="font-display font-bold text-[13.5px] mt-0.5 counter-up">4,120</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Avg Floor (Blue-chip)</p>
                <p className="font-display font-bold text-[13.5px] mt-0.5 counter-up">14.2 ETH</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Creator Royalties</p>
                <p className="font-display font-bold text-[13.5px] mt-0.5 counter-up">$412K</p>
              </div>
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
              Top Collections · Floor Price
            </p>
            <ul className="space-y-2">
              <li className="flex items-center justify-between text-[11.5px]">
                <span className="flex items-center gap-2">
                  <span className="grid place-items-center size-6 rounded-lg text-[9px] font-bold badge-solid-info">
                    PP
                  </span>
                  Pudgy Penguins
                </span>
                <span className="text-end">
                  <span className="block font-semibold">12.8 ETH</span>
                  <span className="block text-[9.5px] u-color-color-success-600">+4.2%</span>
                </span>
              </li>
              <li className="flex items-center justify-between text-[11.5px]">
                <span className="flex items-center gap-2">
                  <span className="grid place-items-center size-6 rounded-lg text-[9px] font-bold badge-solid-danger">
                    SG
                  </span>
                  Sety
                </span>
                <span className="text-end">
                  <span className="block font-semibold">2.1 ETH</span>
                  <span className="block text-[9.5px] u-color-color-success-600">+8.6%</span>
                </span>
              </li>
            </ul>
          </div>
          {/* Stablecoin Monitor */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in font-sans">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[13.5px]">Stablecoin Monitor</h2>
              <span className="badge-soft badge-info !text-[10px]">$168.2B Total</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0 w-[92px] h-[92px]">
                <div className="rounded-full w-[92px] h-[92px] crypto-stablecoin-ring" />
                <div className="absolute rounded-full grid place-items-center inset-[13px] bg-[var(--surface-raised)]">
                  <div className="text-center leading-tight">
                    <p className="font-display font-bold text-[13.5px] counter-up">$168.2B</p>
                    <p className="text-[8px] u-color-text-tertiary">Total Supply</p>
                  </div>
                </div>
              </div>
              <ul className="flex-1 space-y-2">
                <li className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                    USDT
                  </span>
                  <span className="text-end">
                    <span className="font-semibold">$118.4B</span>{" "}
                    <span className="text-[10px] u-color-text-tertiary">70.4%</span>
                  </span>
                </li>
                <li className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                    USDC
                  </span>
                  <span className="text-end">
                    <span className="font-semibold">$34.1B</span>{" "}
                    <span className="text-[10px] u-color-text-tertiary">20.3%</span>
                  </span>
                </li>
                <li className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                    DAI
                  </span>
                  <span className="text-end">
                    <span className="font-semibold">$5.3B</span>{" "}
                    <span className="text-[10px] u-color-text-tertiary">3.2%</span>
                  </span>
                </li>
                <li className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                    FDUSD
                  </span>
                  <span className="text-end">
                    <span className="font-semibold">$3.8B</span>{" "}
                    <span className="text-[10px] u-color-text-tertiary">2.3%</span>
                  </span>
                </li>
                <li className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full shrink-0 u-background-surface-sunken_border-1px-solid-border-subtle" />
                    Others
                  </span>
                  <span className="text-end">
                    <span className="font-semibold">$6.6B</span>{" "}
                    <span className="text-[10px] u-color-text-tertiary">3.8%</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="flex items-center justify-between mt-3.5 pt-3 text-[11px] u-border-top-1px-solid-border-subtle">
              <span className="flex items-center gap-1.5">
                <i className="icon-shield-check text-[13px] u-color-color-success-600" />
                <span className="u-color-text-tertiary">Peg Status</span>{" "}
                <span className="font-semibold u-color-color-success-600">پایدار</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="u-color-text-tertiary">7D Supply</span>{" "}
                <span className="font-semibold u-color-color-success-600">+1.29%</span>
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3">
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[13px] u-color-color-success-600 counter-up">$4.2B</p>
                <p className="text-[9px] mt-0.5 u-color-text-tertiary">Minted 24H</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[13px] u-color-color-danger-600 counter-up">$3.1B</p>
                <p className="text-[9px] mt-0.5 u-color-text-tertiary">Redeemed 24H</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[13px] counter-up">0</p>
                <p className="text-[9px] mt-0.5 u-color-text-tertiary">Depeg Events</p>
              </div>
            </div>
          </div>
          {/* Advanced Market Table */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-3 font-sans">
              <h2 className="font-display font-bold text-[13.5px]">Advanced Market Screener</h2>
              <span className="badge-soft badge-info !text-[10px]">7 of 620 assets</span>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[720px] !text-[11.5px]">
                <thead>
                  <tr>
                    <th scope="col">دارایی</th>
                    <th scope="col">قیمت</th>
                    <th scope="col">24H</th>
                    <th scope="col">7D</th>
                    <th scope="col">حجم</th>
                    <th scope="col">Mkt Cap</th>
                    <th scope="col">Volatility</th>
                    <th scope="col">RSI</th>
                    <th scope="col">روند</th>
                    <th scope="col" />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">BTC</td>
                    <td>$67,842.15</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+2.34%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+5.81%</span>
                    </td>
                    <td>$32.4B</td>
                    <td>$1.34T</td>
                    <td>کم</td>
                    <td>58</td>
                    <td>
                      <div className="flex items-end gap-[2px] h-4">
                        <div className="w-1 rounded-sm h-[40%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm h-[55%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm h-[70%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm u-height-90_background-color-success-500" />
                      </div>
                    </td>
                    <td>
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">ETH</td>
                    <td>$3,512.80</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+1.18%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+3.42%</span>
                    </td>
                    <td>$18.1B</td>
                    <td>$422.6B</td>
                    <td>کم</td>
                    <td>61</td>
                    <td>
                      <div className="flex items-end gap-[2px] h-4">
                        <div className="w-1 rounded-sm h-[60%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm u-height-50_background-color-success-500" />
                        <div className="w-1 rounded-sm u-height-65_background-color-success-500" />
                        <div className="w-1 rounded-sm h-[75%] bg-[var(--color-success-500)]" />
                      </div>
                    </td>
                    <td>
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">SOL</td>
                    <td>$178.22</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-3.42%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+2.10%</span>
                    </td>
                    <td>$4.8B</td>
                    <td>$83.9B</td>
                    <td>زیاد</td>
                    <td>44</td>
                    <td>
                      <div className="flex items-end gap-[2px] h-4">
                        <div className="w-1 rounded-sm h-[80%] bg-[var(--color-danger-500)]" />
                        <div className="w-1 rounded-sm u-height-60_background-color-danger-500" />
                        <div className="w-1 rounded-sm h-[45%] bg-[var(--color-danger-500)]" />
                        <div className="w-1 rounded-sm h-[30%] bg-[var(--color-danger-500)]" />
                      </div>
                    </td>
                    <td>
                      <i className="icon-star text-[12px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">ADA</td>
                    <td>$0.4472</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+4.71%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+9.90%</span>
                    </td>
                    <td>$620M</td>
                    <td>$15.8B</td>
                    <td>متوسط</td>
                    <td>67</td>
                    <td>
                      <div className="flex items-end gap-[2px] h-4">
                        <div className="w-1 rounded-sm h-[30%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm u-height-50_background-color-success-500" />
                        <div className="w-1 rounded-sm h-[78%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm h-[95%] bg-[var(--color-success-500)]" />
                      </div>
                    </td>
                    <td>
                      <i className="icon-star text-[12px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">AVAX</td>
                    <td>$38.06</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-0.52%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-2.18%</span>
                    </td>
                    <td>$310M</td>
                    <td>$14.9B</td>
                    <td>متوسط</td>
                    <td>49</td>
                    <td>
                      <div className="flex items-end gap-[2px] h-4">
                        <div className="w-1 rounded-sm h-[55%] bg-[var(--color-danger-500)]" />
                        <div className="w-1 rounded-sm u-height-60_background-color-danger-500" />
                        <div className="w-1 rounded-sm h-[48%] bg-[var(--color-danger-500)]" />
                        <div className="w-1 rounded-sm h-[52%] bg-[var(--color-danger-500)]" />
                      </div>
                    </td>
                    <td>
                      <i className="icon-star text-[12px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">BNB</td>
                    <td>$612.44</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+0.86%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">+3.15%</span>
                    </td>
                    <td>$1.2B</td>
                    <td>$91.4B</td>
                    <td>کم</td>
                    <td>55</td>
                    <td>
                      <div className="flex items-end gap-[2px] h-4">
                        <div className="w-1 rounded-sm h-[45%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm u-height-55_background-color-success-500" />
                        <div className="w-1 rounded-sm h-[68%] bg-[var(--color-success-500)]" />
                        <div className="w-1 rounded-sm h-[72%] bg-[var(--color-success-500)]" />
                      </div>
                    </td>
                    <td>
                      <i className="icon-star text-[12px] u-color-text-tertiary" />
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">DOGE</td>
                    <td>$0.1524</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-1.87%</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">-4.02%</span>
                    </td>
                    <td>$980M</td>
                    <td>$22.1B</td>
                    <td>زیاد</td>
                    <td>39</td>
                    <td>
                      <div className="flex items-end gap-[2px] h-4">
                        <div className="w-1 rounded-sm h-[70%] bg-[var(--color-danger-500)]" />
                        <div className="w-1 rounded-sm u-height-50_background-color-danger-500" />
                        <div className="w-1 rounded-sm h-[38%] bg-[var(--color-danger-500)]" />
                        <div className="w-1 rounded-sm h-[25%] bg-[var(--color-danger-500)]" />
                      </div>
                    </td>
                    <td>
                      <i className="icon-star text-[12px] u-color-text-tertiary" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-3 text-center font-sans u-border-top-1px-solid-border-subtle">
              <div>
                <p className="text-[9.5px] u-color-text-tertiary">Avg RSI</p>
                <p className="font-bold text-[12.5px] counter-up">55.8</p>
              </div>
              <div>
                <p className="text-[9.5px] u-color-text-tertiary">Bullish Trend</p>
                <p className="font-bold text-[12.5px] u-color-color-success-600">3 / 5</p>
              </div>
              <div>
                <p className="text-[9.5px] u-color-text-tertiary">Combined Mkt Cap</p>
                <p className="font-bold text-[12.5px] counter-up">$1.87T</p>
              </div>
              <div>
                <p className="text-[9.5px] u-color-text-tertiary">Combined Volume</p>
                <p className="font-bold text-[12.5px] counter-up">$56.1B</p>
              </div>
            </div>
          </div>
          {/* Right column: Fear/Trending/Alerts stacked */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3 font-sans">Trending Tokens</h2>
              <div className="flex flex-wrap gap-1.5">
                <span className="badge-soft badge-primary !text-[10.5px]">#PEPE</span>
                <span className="badge-soft badge-info !text-[10.5px]">#INJ</span>
                <span className="badge-soft badge-accent !text-[10.5px]">#TIA</span>
                <span className="badge-soft badge-primary !text-[10.5px]">#RNDR</span>
                <span className="badge-soft badge-info !text-[10.5px]">#SUI</span>
                <span className="badge-soft badge-accent !text-[10.5px]">#WIF</span>
                <span className="badge-soft badge-primary !text-[10.5px]">#JUP</span>
                <span className="badge-soft badge-info !text-[10.5px]">#ONDO</span>
              </div>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-3 font-sans">
                <h2 className="font-display font-bold text-[13.5px]">Price Alerts</h2>
                <i className="icon-bell text-[13px] u-color-text-tertiary" />
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center justify-between">
                  <span>
                    <span className="font-semibold">BTC</span> &gt; $70,000
                  </span>
                  <span className="badge-soft badge-warning !text-[10px]">Near</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>
                    <span className="font-semibold">ETH</span> &lt; $3,200
                  </span>
                  <span className="badge-soft badge-neutral !text-[10px]">Armed</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>
                    <span className="font-semibold">SOL</span> &gt; $200
                  </span>
                  <span className="badge-soft badge-neutral !text-[10px]">Armed</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>
                    <span className="font-semibold">DOGE</span> &gt; $0.18
                  </span>
                  <span className="badge-soft badge-success !text-[10px]">Triggered</span>
                </li>
              </ul>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3 font-sans">Upcoming Airdrops</h2>
              <ul className="space-y-2 text-[11px] font-sans">
                <li className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Monad</span>
                  <span className="font-semibold">TBA</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Berachain</span>
                  <span className="font-semibold">Q3</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">LayerZero S2</span>
                  <span className="font-semibold">Snapshot 8d</span>
                </li>
              </ul>
            </div>
          </div>
          {/* Glass panel: Derivatives / Funding */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 rounded-2xl p-4 animate-rise-in glass-panel u-backdrop-filter-blur-14px_background-color-mix-in-srgb-surfa">
            <h2 className="font-display font-bold text-[13.5px] mb-3 font-sans">Derivatives &amp; Funding</h2>
            <ul className="space-y-3">
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Open Interest</span>
                <span className="font-semibold">$28.6B</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Funding Rate (BTC)</span>
                <span className="font-semibold u-color-color-success-600">+0.0084%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Long / Short Ratio</span>
                <span className="font-semibold">1.70</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Volatility Index</span>
                <span className="font-semibold">42.1</span>
              </li>
            </ul>
          </div>
          {/* Glass panel: Staking Rewards */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 rounded-2xl p-4 animate-rise-in glass-panel u-backdrop-filter-blur-14px_background-color-mix-in-srgb-surfa">
            <h2 className="font-display font-bold text-[13.5px] mb-3 font-sans">Staking Rewards</h2>
            <ul className="space-y-3">
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">ETH (Lido)</span>
                <span className="font-semibold u-color-color-success-600">3.8% APR</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">SOL</span>
                <span className="font-semibold u-color-color-success-600">6.4% APR</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">DOT</span>
                <span className="font-semibold u-color-color-success-600">11.2% APR</span>
              </li>
            </ul>
            <p className="text-[10.5px] mt-2 u-color-text-tertiary">
              Total claimable: <span className="font-semibold u-color-text-secondary">$1,284.60</span>
            </p>
          </div>
          {/* Order Book snapshot */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in">
            <h2 className="font-display font-bold text-[13.5px] mb-3 font-sans">Order Book · BTC/USDT</h2>
            <div className="space-y-0.5">
              <div className="relative flex items-center justify-between text-[11px] py-0.5">
                <div className="absolute inset-y-0 end-0 rounded w-[82%] bg-[color-mix(in_srgb,var(--color-danger-500)_18%,transparent)]" />
                <span className="relative u-color-color-danger-500">67,861.4</span>
                <span className="relative">1.842</span>
              </div>
              <div className="relative flex items-center justify-between text-[11px] py-0.5">
                <div className="absolute inset-y-0 end-0 rounded w-[58%] bg-[color-mix(in_srgb,var(--color-danger-500)_18%,transparent)]" />
                <span className="relative u-color-color-danger-500">67,850.0</span>
                <span className="relative">0.960</span>
              </div>
              <div className="relative flex items-center justify-between text-[11.5px] py-1 font-bold">
                <span>67,842.15</span>
                <span className="u-color-text-tertiary">Last</span>
              </div>
              <div className="relative flex items-center justify-between text-[11px] py-0.5">
                <div className="absolute inset-y-0 start-0 rounded w-[74%] bg-[color-mix(in_srgb,var(--color-success-500)_18%,transparent)]" />
                <span className="relative u-color-color-success-600">67,830.2</span>
                <span className="relative">1.204</span>
              </div>
              <div className="relative flex items-center justify-between text-[11px] py-0.5">
                <div className="absolute inset-y-0 start-0 rounded w-[44%] bg-[color-mix(in_srgb,var(--color-success-500)_18%,transparent)]" />
                <span className="relative u-color-color-success-600">67,818.9</span>
                <span className="relative">0.612</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <CryptoAnalyticsModal coin={selectedCoin} onCoinClose={() => setSelectedCoin(null)} />
    </>
  );
};

export default CryptoAnalytics;
