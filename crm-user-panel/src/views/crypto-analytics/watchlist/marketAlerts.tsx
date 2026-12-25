import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const MarketAlerts = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.watchlist}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Price Alerts
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Get notified when assets hit target prices
              </p>
            </div>
          </div>
          <Link
            to={all_routes.marketAlertAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            New Alert
          </Link>
        </div>
        <div className="space-y-2.5">
          <div className="surface-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <i className="icon-bitcoin text-[16px] u-color-color-warning-500" />
              <div>
                <p className="text-[12.5px] font-semibold">
                  Bitcoin above $70,000
                </p>
                <p className="text-[11px] u-color-text-tertiary">
                  Currently $65,480.00 · 6.9% away
                </p>
              </div>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
          </div>
          <div className="surface-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <i className="icon-coins text-[16px] u-color-color-info-500" />
              <div>
                <p className="text-[12.5px] font-semibold">
                  Ethereum below $2,500
                </p>
                <p className="text-[11px] u-color-text-tertiary">
                  Currently $2,964.80
                </p>
              </div>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
          </div>
        </div>
      </main>
    </>
  );
};

export default MarketAlerts;
