import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const Rebalancing = () => {
  return (
    <>
      <Breadcrumb title="Rebalancing" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.assetAllocation} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Rebalancing</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Bring your portfolio back to target allocation
            </p>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Suggested Trades
          </h2>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-3 rounded-lg u-background-color-danger-50">
              <span className="flex items-center gap-2 text-[12.5px] font-medium">
                <i className="icon-arrow-down-right text-[12px] u-color-color-danger-600" />
                Sell Bitcoin
              </span>
              <span className="font-semibold text-[12.5px]">$19,900.00</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-color-success-50">
              <span className="flex items-center gap-2 text-[12.5px] font-medium">
                <i className="icon-arrow-up-right text-[12px] u-color-color-success-600" />
                Buy Ethereum
              </span>
              <span className="font-semibold text-[12.5px]">$14,200.00</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-color-success-50">
              <span className="flex items-center gap-2 text-[12.5px] font-medium">
                <i className="icon-arrow-up-right text-[12px] u-color-color-success-600" />
                Buy Solana
              </span>
              <span className="font-semibold text-[12.5px]">$5,700.00</span>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px] mt-4">
            <i className="icon-shuffle text-[13px]" />
            Execute Rebalance
          </button>
        </div>
      </main>
    </>
  );
};

export default Rebalancing;
