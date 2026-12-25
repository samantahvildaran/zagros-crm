import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

export type MarketCoin = {
  symbol: string;
  name: string;
};

interface CryptoAnalyticsModalProps {
  coin: MarketCoin | null;
  onCoinClose: () => void;
}

// Overlays for the Crypto Analytics dashboard: the coin detail drawer (opened from Live Market
// Overview rows) and scroll-to-top.
const CryptoAnalyticsModal = ({ coin: selectedCoin, onCoinClose }: CryptoAnalyticsModalProps) => {
  // Keep showing the last coin while the drawer slides out after closing.
  const [coin, setCoin] = useState(selectedCoin);
  if (selectedCoin && selectedCoin !== coin) setCoin(selectedCoin);

  return (
    <>
      {/* ============ Coin Detail Drawer ============ */}
      <Drawer
        open={!!selectedCoin}
        onClose={onCoinClose}
        className="p-5 font-sans crypto-coin-drawer"
        labelledBy="coinDetailDrawerTitle"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 id="coinDetailDrawerTitle" className="font-display font-bold text-[15px]">
            {coin?.symbol} / {coin?.name}
          </h3>
          <button
            type="button"
            className="grid place-items-center size-8 rounded-lg u-background-surface-sunken"
            aria-label="بستن"
            onClick={onCoinClose}
          >
            <i className="icon-x text-[14px]" />
          </button>
        </div>
        <p className="text-[12px] u-color-text-tertiary">
          Detailed coin analytics, order placement and historical performance would render here.
        </p>
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default CryptoAnalyticsModal;
