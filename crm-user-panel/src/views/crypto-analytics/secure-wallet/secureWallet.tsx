import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { SecurityCenterModal } from "./secureWalletModal";

const SecureWallet = () => {
  const [securityCenterOpen, setSecurityCenterOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="کیف پول امن" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">کیف پول امن</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Cold storage &amp; recovery vault
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setSecurityCenterOpen(true)}
            >
              <i className="icon-shield-check text-[13px]" />
              Security Center
            </button>
            <Link to={all_routes.walletRecovery} className="btn btn-primary !text-[12.5px]">
              <i className="icon-rotate-cw text-[13px]" />
              Recovery Options
            </Link>
          </div>
        </div>
        {/* ============ Vault Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden relative u-background-radial-gradient-120-140-at-15-10-2f3a3a-0-12181a">
          <div className="pointer-events-none absolute inset-0 secure-wallet-sheen" />
          <div className="pointer-events-none absolute -top-20 -end-20 size-64 rounded-full u-background-radial-gradient-circle-rgba-147-197-114-0-16-tran" />
          <div className="relative p-6 text-center">
            <span className="grid place-items-center size-14 rounded-2xl mx-auto u-background-rgba-255-255-255-0-08_border-1px-solid-rgba-255-2">
              <i className="icon-vault text-[24px] text-[#93C572]" />
            </span>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase mt-3 u-color-rgba-255-255-255-0-55">
              Vault Secured
            </p>
            <p className="font-display font-bold text-[32px] mt-2 tracking-tight">
              $186,400.00
            </p>
            <p className="text-[12px] mt-1.5 u-color-rgba-255-255-255-0-6">
              Cold storage · 2-of-3 multisig · last audited 3 days ago
            </p>
          </div>
          <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-px u-background-rgba-255-255-255-0-08">
            <div className="p-4 text-center u-background-rgba-10-13-14-0-55">
              <p className="text-[16px] font-display font-bold">3</p>
              <p className="text-[10px] mt-0.5 u-color-rgba-255-255-255-0-55">
                Signers
              </p>
            </div>
            <div className="p-4 text-center u-background-rgba-10-13-14-0-55">
              <p className="text-[16px] font-display font-bold">2 of 3</p>
              <p className="text-[10px] mt-0.5 u-color-rgba-255-255-255-0-55">
                Approvals required
              </p>
            </div>
            <div className="p-4 text-center u-background-rgba-10-13-14-0-55">
              <p className="text-[16px] font-display font-bold">4</p>
              <p className="text-[10px] mt-0.5 u-color-rgba-255-255-255-0-55">
                Assets held
              </p>
            </div>
            <div className="p-4 text-center u-background-rgba-10-13-14-0-55">
              <p className="text-[16px] font-display font-bold">
                92<span className="text-[11px] opacity-60">/100</span>
              </p>
              <p className="text-[10px] mt-0.5 u-color-rgba-255-255-255-0-55">
                Security score
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="surface-card p-4">
            <span className="icon-chip is-primary size-9">
              <i className="icon-monitor-smartphone text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">دستگاه‌ها</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              3 trusted devices approved for signing
            </p>
          </div>
          <div className="surface-card p-4">
            <span className="icon-chip is-info size-9">
              <i className="icon-history text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">تاریخچهٔ ورود</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Last access 2 hours ago from a trusted device
            </p>
          </div>
          <div className="surface-card p-4">
            <span className="icon-chip is-success size-9">
              <i className="icon-hard-drive text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">پشتیبان‌گیری</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Seed phrase verified · encrypted backup current
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Assets in Vault ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-7">
            <div className="p-5 pb-3 flex items-center justify-between">
              <h2 className="font-display font-bold text-[14px]">دارایی‌های خزانه</h2>
              <span className="badge-soft badge-neutral">3 assets</span>
            </div>
            <div>
              <div className="flex items-center gap-3 px-5 py-3">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[#f7931a1a] text-[#f7931a]">
                  <i className="icon-bitcoin text-[16px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">Bitcoin</p>
                  <p className="text-[11px] text-tertiary">1.842 BTC</p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13px] font-semibold">$112,940.00</p>
                  <p className="text-[10.5px] text-success-600">+2.4%</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 border-t border-[var(--border-subtle)]">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[#627eea1a] text-[#627eea]">
                  <i className="icon-hexagon text-[16px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">Ethereum</p>
                  <p className="text-[11px] text-tertiary">14.60 ETH</p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13px] font-semibold">$48,120.00</p>
                  <p className="text-[10.5px] text-danger-600">–1.1%</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 border-t border-[var(--border-subtle)]">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-circle-dollar-sign text-[16px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">USD Coin</p>
                  <p className="text-[11px] text-tertiary">24,200 USDC</p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13px] font-semibold">$24,200.00</p>
                  <p className="text-[10.5px] text-tertiary">—</p>
                </div>
              </div>
            </div>
            <div className="p-5 pt-4">
              <div className="h-2 rounded-full overflow-hidden flex u-background-surface-sunken">
                <div className="h-full w-[61%] bg-[#f7931a]" />
                <div className="h-full w-[26%] bg-[#627eea]" />
                <div className="h-full w-[13%] bg-[var(--color-success-500)]" />
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-[10.5px] u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#f7931a]" />
                  BTC 61%
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#627eea]" />
                  ETH 26%
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-success-500" />
                  USDC 13%
                </span>
              </div>
            </div>
          </div>
          {/* ============ Signers & Approvals ============ */}
          <div className="surface-card p-5 xl:col-span-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">
                Signers &amp; Approvals
              </h2>
              <span className="badge-soft badge-success">2 of 3 active</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Sofia Reyes, vault signer"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">Sofia Reyes</p>
                  <p className="text-[11px] text-tertiary">
                    Hardware key · YubiKey 5C
                  </p>
                </div>
                <span className="badge-soft badge-success !text-[10px] shrink-0">
                  تأییدشده
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-20.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Lena Novak, vault signer"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">Lena Novak</p>
                  <p className="text-[11px] text-tertiary">
                    Hardware key · Ledger Nano X
                  </p>
                </div>
                <span className="badge-soft badge-success !text-[10px] shrink-0">
                  تأییدشده
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-surface-sunken_color-text-tertiary">
                  <i className="icon-user text-[16px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">Marco Diaz</p>
                  <p className="text-[11px] text-tertiary">
                    Hardware key · Trezor Model T
                  </p>
                </div>
                <span className="badge-soft badge-neutral !text-[10px] shrink-0">
                  Not required
                </span>
              </div>
            </div>
            <div className="rounded-lg p-3 mt-4 flex items-start gap-2 u-background-color-success-50">
              <i className="icon-check-circle-2 text-[13px] mt-0.5 u-color-color-success-600" />
              <p className="text-[11.5px] u-color-color-success-700">
                Quorum reached. No pending transfers awaiting signature.
              </p>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-1">
            About This Vault
          </h2>
          <p className="text-[12.5px] u-color-text-tertiary">
            Your Secure Wallet keeps the bulk of your holdings offline in cold
            storage, protected by a 2-of-3 multisignature scheme. Every outgoing
            transfer requires approval from at least two of your three registered
            signing devices, so a single lost or compromised device can never move
            funds on its own.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            <div className="flex items-start gap-2.5 text-[12.5px]">
              <i className="icon-shield-check text-[15px] mt-0.5 u-color-color-success-600" />
              <div>
                <p className="font-semibold">محافظت با امضای چندگانه</p>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  2 of 3 approvals required for every transfer
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-[12.5px]">
              <i className="icon-key-round text-[15px] mt-0.5 u-color-color-success-600" />
              <div>
                <p className="font-semibold">امضا با کلید سخت‌افزاری</p>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Private keys never leave your hardware device
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-[12.5px]">
              <i className="icon-history text-[15px] mt-0.5 u-color-color-success-600" />
              <div>
                <p className="font-semibold">گزارش کامل رویدادها</p>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Every login and signing attempt is logged
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-[12.5px]">
              <i className="icon-rotate-cw text-[15px] mt-0.5 u-color-color-warning-600" />
              <div>
                <p className="font-semibold">بازیابی آماده است</p>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Seed phrase &amp; social recovery configured
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SecurityCenterModal open={securityCenterOpen} onClose={() => setSecurityCenterOpen(false)} />
    </>
  );
};

export default SecureWallet;
