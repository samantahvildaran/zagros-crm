import { useId } from "react";
import Modal from "../../../components/modal/Modal";

interface HeatmapModalProps {
  open: boolean;
  onClose: () => void;
}

export const HeatmapModal = ({ open, onClose }: HeatmapModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[560px] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Market Heatmap
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            24h performance by market cap
          </p>
        </div>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        <div className="rounded-lg p-3 text-center u-background-color-success-500_color-fff">
          <p className="text-[11px] font-bold">BTC</p>
          <p className="text-[10px]">+2.4%</p>
        </div>
        <div className="rounded-lg p-3 text-center u-background-color-success-600_color-fff">
          <p className="text-[11px] font-bold">ETH</p>
          <p className="text-[10px]">+4.8%</p>
        </div>
        <div className="rounded-lg p-3 text-center bg-[var(--color-danger-400)] text-[#fff]">
          <p className="text-[11px] font-bold">SOL</p>
          <p className="text-[10px]">-1.8%</p>
        </div>
        <div className="rounded-lg p-3 text-center bg-[var(--color-success-700)] text-[#fff]">
          <p className="text-[11px] font-bold">ARB</p>
          <p className="text-[10px]">+14.2%</p>
        </div>
        <div className="rounded-lg p-3 text-center u-background-color-danger-500_color-fff">
          <p className="text-[11px] font-bold">DOGE</p>
          <p className="text-[10px]">-4.2%</p>
        </div>
        <div className="rounded-lg p-3 text-center u-background-color-success-500_color-fff">
          <p className="text-[11px] font-bold">LINK</p>
          <p className="text-[10px]">+9.8%</p>
        </div>
        <div className="rounded-lg p-3 text-center bg-[var(--color-danger-300)] text-[#fff]">
          <p className="text-[11px] font-bold">XRP</p>
          <p className="text-[10px]">-0.6%</p>
        </div>
        <div className="rounded-lg p-3 text-center bg-[var(--color-success-400)] text-[#fff]">
          <p className="text-[11px] font-bold">ADA</p>
          <p className="text-[10px]">+1.9%</p>
        </div>
      </div>
      <p className="text-[11.5px] mt-4 u-color-text-tertiary">
        Tile size reflects market cap; color reflects 24h price change. Data
        refreshes every 4 hours alongside the AI forecast models.
      </p>
    </Modal>
  );
};

interface FearGreedModalProps {
  open: boolean;
  onClose: () => void;
}

export const FearGreedModal = ({ open, onClose }: FearGreedModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Fear &amp; Greed Index
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Market sentiment indicator
          </p>
        </div>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="text-center">
        <div className="relative size-32 mx-auto grid place-items-center rounded-full crypto-pred-donut-ring">
          <span className="grid place-items-center size-24 rounded-full u-background-surface-base">
            <span className="text-center">
              <span className="block text-[24px] font-bold">74</span>
              <span className="block text-[11px] font-semibold u-color-color-success-600">
                Greed
              </span>
            </span>
          </span>
        </div>
        <p className="text-[12.5px] mt-4 u-color-text-secondary">
          The market is showing signs of greed, often preceding short-term
          pullbacks. Yesterday’s reading was 68 (Greed).
        </p>
      </div>
      <div className="mt-5">
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
          7-Day History
        </p>
        <div className="flex items-end gap-2 h-20">
          <div className="flex-1 rounded-t-md h-[55%] bg-[var(--color-warning-400)]" />
          <div className="flex-1 rounded-t-md h-[62%] bg-[var(--color-warning-400)]" />
          <div className="flex-1 rounded-t-md u-height-58_background-color-warning-400" />
          <div className="flex-1 rounded-t-md u-height-68_background-color-success-400" />
          <div className="flex-1 rounded-t-md h-[71%] bg-[var(--color-success-400)]" />
          <div className="flex-1 rounded-t-md u-height-68_background-color-success-400" />
          <div className="flex-1 rounded-t-md h-[74%] bg-[var(--color-success-500)]" />
        </div>
      </div>
    </Modal>
  );
};
