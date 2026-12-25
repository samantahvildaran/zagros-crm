import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { ACCOUNT_MAPPINGS } from "./accountMappingData";

const AccountMapping = () => {
  return (
    <>
      <Breadcrumb title="Account Mapping" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.chartOfAccounts} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Account Mapping</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                Map internal accounts to external GL codes for Stripe &amp; QuickBooks sync
              </p>
            </div>
          </div>
          <Link to={all_routes.accountMappingAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Add Mapping
          </Link>
        </div>

        <div className="surface-card p-5">
          <div className="space-y-2.5">
            {ACCOUNT_MAPPINGS.map((row) => {
              const mapped = row.status === "Synced";
              return (
                <div
                  key={row.glCode}
                  className={`grid grid-cols-[1fr_auto_1fr_auto] items-center gap-3 p-3 rounded-lg ${
                    mapped ? "bg-sunken" : "u-background-color-warning-50_border-1px-solid-color-warning-2"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="grid place-items-center size-7 rounded-md text-[11px] font-bold bg-primary-soft">
                      {row.glCode}
                    </span>
                    <span className="text-[12.5px] font-medium">{row.glName}</span>
                  </div>
                  <i className="icon-arrow-right text-[13px] text-tertiary" />
                  <div className="flex items-center gap-2">
                    <i className={`${row.targetIcon} text-[13px] ${mapped ? "text-tertiary" : "text-warning-600"}`} />
                    <span className={`text-[12.5px] font-medium${mapped ? "" : " u-color-color-warning-700"}`}>
                      {row.targetLabel}
                    </span>
                  </div>
                  {mapped ? (
                    <span className="badge-soft badge-success">Synced</span>
                  ) : (
                    <button type="button" className="btn btn-ghost !text-[11.5px] !py-1">
                      Map Now
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
};

export default AccountMapping;
