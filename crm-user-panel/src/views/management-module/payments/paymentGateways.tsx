import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const PaymentGateways = () => {
  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <Link
        to={all_routes.paymentCenter}
        className="header-icon-btn"
        aria-label="بازگشت"
      >
        <i className="icon-arrow-left text-[15px]" />
      </Link>
      <h1 className="font-display font-bold text-[19px]">Gateways</h1>
    </div>
    <Link
      to={all_routes.paymentGatewayAdd}
      className="btn btn-primary !text-[12.5px]"
    >
      <i className="icon-plus text-[13px]" />
      Add Gateway
    </Link>
  </div>
  {/* Stats */}
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">
        Connected Gateways
      </p>
      <p className="text-[19px] font-bold mt-0.5">3</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">
        Processed This Month
      </p>
      <p className="text-[19px] font-bold mt-0.5">$284.6K</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Avg Fee Rate</p>
      <p className="text-[19px] font-bold mt-0.5">2.9%</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">
        Failed Transactions
      </p>
      <p className="text-[19px] font-bold mt-0.5">0.4%</p>
    </div>
  </div>
  <div className="space-y-3">
    <div className="surface-card !p-0 overflow-hidden">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
            <i className="icon-credit-card text-[17px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold flex items-center gap-2">
              Stripe{" "}
              <span className="badge-soft badge-neutral !text-[10px]">
                اصلی
              </span>
            </p>
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Cards, wallets, ACH · fee 2.9% + $0.30
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="badge-soft badge-success">فعال</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
      </div>
      <div className="px-4 pb-4 grid grid-cols-3 gap-2">
        <div className="p-2.5 rounded-lg text-center bg-[var(--surface-sunken)]">
          <p className="text-[10px] text-[var(--text-tertiary)]">
            Volume (30d)
          </p>
          <p className="text-[13px] font-bold mt-0.5">$198.2K</p>
        </div>
        <div className="p-2.5 rounded-lg text-center bg-[var(--surface-sunken)]">
          <p className="text-[10px] text-[var(--text-tertiary)]">
            Success Rate
          </p>
          <p className="text-[13px] font-bold mt-0.5">99.4%</p>
        </div>
        <div className="p-2.5 rounded-lg text-center bg-[var(--surface-sunken)]">
          <p className="text-[10px] text-[var(--text-tertiary)]">تسویه</p>
          <p className="text-[13px] font-bold mt-0.5">T+2 days</p>
        </div>
      </div>
    </div>
    <div className="surface-card !p-0 overflow-hidden">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 rounded-lg bg-[var(--color-info-50)] text-[var(--color-info-600)]">
            <i className="icon-credit-card text-[17px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold flex items-center gap-2">
              PayPal{" "}
              <span className="badge-soft badge-neutral !text-[10px]">
                Backup
              </span>
            </p>
            <p className="text-[11px] text-[var(--text-tertiary)]">
              PayPal, Venmo · fee 3.4% + $0.30
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="badge-soft badge-success">فعال</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
      </div>
      <div className="px-4 pb-4 grid grid-cols-3 gap-2">
        <div className="p-2.5 rounded-lg text-center bg-[var(--surface-sunken)]">
          <p className="text-[10px] text-[var(--text-tertiary)]">
            Volume (30d)
          </p>
          <p className="text-[13px] font-bold mt-0.5">$76.8K</p>
        </div>
        <div className="p-2.5 rounded-lg text-center bg-[var(--surface-sunken)]">
          <p className="text-[10px] text-[var(--text-tertiary)]">
            Success Rate
          </p>
          <p className="text-[13px] font-bold mt-0.5">98.7%</p>
        </div>
        <div className="p-2.5 rounded-lg text-center bg-[var(--surface-sunken)]">
          <p className="text-[10px] text-[var(--text-tertiary)]">تسویه</p>
          <p className="text-[13px] font-bold mt-0.5">T+3 days</p>
        </div>
      </div>
    </div>
    <div className="surface-card !p-0 overflow-hidden opacity-[0.7]">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 rounded-lg bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
            <i className="icon-bitcoin text-[17px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold">Coinbase Commerce</p>
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Crypto payments · fee 1.0%
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="badge-soft badge-neutral">Disabled</span>
          <label className="toggle-switch">
            <input type="checkbox" />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
      </div>
    </div>
  </div>
</main>
</>
  )
}

export default PaymentGateways