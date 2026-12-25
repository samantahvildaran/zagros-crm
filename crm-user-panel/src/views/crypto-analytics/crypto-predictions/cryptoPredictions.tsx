import { useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { FORECAST_CARDS, TRACKED_ASSETS } from "./cryptoPredictionsData";
import { HeatmapModal, FearGreedModal } from "./cryptoPredictionsModal";

const CryptoPredictions = () => {
  const [heatmapOpen, setHeatmapOpen] = useState(false);
  const [fearGreedOpen, setFearGreedOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="روندها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">روندها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Model-based short-term forecasts across 12 assets, refreshed every
              4 hours
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setHeatmapOpen(true)}
            >
              <i className="icon-grid-3x3 text-[13px]" />
              Heatmap
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setFearGreedOpen(true)}
            >
              <i className="icon-gauge-circle text-[13px]" />
              Fear &amp; Greed
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FORECAST_CARDS.map((card) => (
            <div key={card.id} className="surface-card p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] u-color-text-tertiary">{card.asset}</p>
                <span className={card.signalBadgeClass}>{card.signalText}</span>
              </div>
              <p className="text-[15px] font-bold mt-1.5">{card.range}</p>
              <div className="w-full h-1.5 rounded-full overflow-hidden mt-2 u-background-surface-sunken">
                <div className={card.barClass} />
              </div>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">
                {card.confidenceLabel}
              </p>
              <p className="text-[11.5px] mt-2 u-color-text-secondary">
                {card.narrative}
              </p>
            </div>
          ))}
        </div>
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[14px]">
              Other Tracked Assets
            </h2>
            <span className="text-[11px] u-color-text-tertiary">
              Sorted by confidence
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[12.5px]">
              <thead>
                <tr className="text-left u-color-text-tertiary">
                  <th className="font-medium pb-2" scope="col">
                    دارایی
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Signal
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    7-Day Range
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    اطمینان
                  </th>
                </tr>
              </thead>
              <tbody>
                {TRACKED_ASSETS.map((asset) => (
                  <tr key={asset.id} className="border-t u-border-color-border-subtle">
                    <td className="py-2 font-semibold">{asset.asset}</td>
                    <td className="py-2">
                      <span className={asset.signalBadgeClass}>{asset.signalText}</span>
                    </td>
                    <td className="py-2">{asset.range}</td>
                    <td className="py-2">{asset.confidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="surface-card p-5">
          <div className="flex items-start gap-3">
            <i className="icon-info text-[15px] shrink-0 mt-0.5 u-color-text-tertiary" />
            <div>
              <h2 className="font-display font-bold text-[13.5px]">
                How this forecast is built
              </h2>
              <p className="text-[12.5px] mt-1.5 u-color-text-secondary">
                Predictions blend an ensemble of gradient-boosted and
                transformer time-series models trained on five years of price,
                volume, and derivatives data. Inputs include exchange order-flow
                imbalance, funding rates, on-chain wallet accumulation, and
                macro liquidity indicators. Confidence scores reflect
                back-tested hit rate over the trailing 90 days for each asset’s
                current volatility regime. Ranges are not financial advice —
                treat them as one input among many.
              </p>
            </div>
          </div>
        </div>
      </main>
      <HeatmapModal open={heatmapOpen} onClose={() => setHeatmapOpen(false)} />
      <FearGreedModal open={fearGreedOpen} onClose={() => setFearGreedOpen(false)} />
    </>
  );
};

export default CryptoPredictions;
