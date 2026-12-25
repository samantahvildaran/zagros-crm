import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { ASSET_ALLOCATION_ROWS } from "./assetAllocationData";

const AssetAllocation = () => {
  return (
    <>
      <Breadcrumb title="Asset Allocation" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.portfolioExplorer} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Asset Allocation</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">Current mix across your portfolio</p>
            </div>
          </div>
          <Link to={all_routes.rebalancing} className="btn btn-primary !text-[12.5px]">
            <i className="icon-shuffle text-[13px]" />
            Rebalance
          </Link>
        </div>

        <div className="surface-card p-6">
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="relative size-40 shrink-0 rounded-full grid place-items-center asset-allocation-donut">
              <span className="grid place-items-center size-28 rounded-full bg-base" />
            </div>
            <div className="space-y-3 flex-1">
              {ASSET_ALLOCATION_ROWS.map((row) => (
                <div key={row.label} className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <span className={row.dotClass} />
                    {row.label}
                  </span>
                  <span className="font-semibold">{row.percentDisplay}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg text-[12.5px] u-background-color-info-50_color-color-info-700">
          <i className="icon-info text-[14px]" />
          Your target allocation is 50/35/15. Current drift is 7% toward Bitcoin.
        </div>
      </main>
    </>
  );
};

export default AssetAllocation;
