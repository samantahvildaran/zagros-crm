import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { AddGuardianModal, GuardianActionModal, type GuardianAction } from "./secureWalletModal";

const WalletRecovery = () => {
  const [addGuardianOpen, setAddGuardianOpen] = useState(false);
  const [guardianAction, setGuardianAction] = useState<GuardianAction | null>(null);

  usePrelineDropdowns("wallet-recovery-guardians");

  return (
    <>
      <Breadcrumb title="Wallet Recovery" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.secureWallet} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Recovery Options
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Multisig &amp; social recovery configuration
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={() => setAddGuardianOpen(true)}
          >
            <i className="icon-plus text-[13px]" />
            Add Guardian
          </button>
        </div>
        {/* Status strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card p-4">
            <p className="text-[11.5px] flex items-center gap-1.5 u-color-text-tertiary">
              <i className="icon-shield-check text-[12px]" />
              Recovery Status
            </p>
            <p className="text-[16px] font-display font-bold mt-1 u-color-color-success-600">
              Protected
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11.5px] flex items-center gap-1.5 u-color-text-tertiary">
              <i className="icon-users text-[12px]" />
              Guardians
            </p>
            <p className="text-[19px] font-display font-bold mt-1">
              5{" "}
              <span className="text-[12px] font-normal u-color-text-tertiary">
                of 5 active
              </span>
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11.5px] flex items-center gap-1.5 u-color-text-tertiary">
              <i className="icon-key-round text-[12px]" />
              Threshold
            </p>
            <p className="text-[19px] font-display font-bold mt-1">
              3{" "}
              <span className="text-[12px] font-normal u-color-text-tertiary">
                of 5 required
              </span>
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11.5px] flex items-center gap-1.5 u-color-text-tertiary">
              <i className="icon-history text-[12px]" />
              Last Recovery Drill
            </p>
            <p className="text-[16px] font-display font-bold mt-1">
              Jun 28, 2026
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            {/* Guardians list */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Guardians{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">
                    (3-of-5 required to recover)
                  </span>
                </h2>
              </div>
              <div id="guardianList" className="space-y-2.5">
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-color-success-50">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-9 rounded-full"
                    alt="Jordan Blake profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold">
                      Jordan Blake (You)
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Hardware key · jordan@dreamsadmin.com
                    </p>
                  </div>
                  <span className="badge-soft badge-success">فعال</span>
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[15px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <Link
                        to={all_routes.userSecurity}
                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                      >
                        <i className="icon-shield text-[13px]" />
                        Security Settings
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-9 rounded-full"
                    alt="Sofia Reyes profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold">Sofia Reyes</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Hardware key · sofia.reyes@dreamsadmin.com
                    </p>
                  </div>
                  <span className="badge-soft badge-success">فعال</span>
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[15px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() =>
                          setGuardianAction({
                            type: "edit",
                            name: "Sofia Reyes",
                            email: "sofia.reyes@dreamsadmin.com",
                          })
                        }
                      >
                        <i className="icon-edit text-[13px]" />
                        ویرایش
                      </button>
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() => setGuardianAction({ type: "resend", name: "Sofia Reyes" })}
                      >
                        <i className="icon-send text-[13px]" />
                        Resend Invite
                      </button>
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                        onClick={() => setGuardianAction({ type: "remove", name: "Sofia Reyes" })}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-20.jpg"
                    className="size-9 rounded-full"
                    alt="Lena Novak profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold">Lena Novak</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Recovery guardian · lena.novak@dreamsadmin.com
                    </p>
                  </div>
                  <span className="badge-soft badge-success">فعال</span>
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[15px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() =>
                          setGuardianAction({
                            type: "edit",
                            name: "Lena Novak",
                            email: "lena.novak@dreamsadmin.com",
                          })
                        }
                      >
                        <i className="icon-edit text-[13px]" />
                        ویرایش
                      </button>
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() => setGuardianAction({ type: "resend", name: "Lena Novak" })}
                      >
                        <i className="icon-send text-[13px]" />
                        Resend Invite
                      </button>
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                        onClick={() => setGuardianAction({ type: "remove", name: "Lena Novak" })}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    className="size-9 rounded-full"
                    alt="Marcus Lee profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold">Marcus Lee</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Recovery guardian · marcus.lee@dreamsadmin.com
                    </p>
                  </div>
                  <span className="badge-soft badge-success">فعال</span>
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[15px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() =>
                          setGuardianAction({
                            type: "edit",
                            name: "Marcus Lee",
                            email: "marcus.lee@dreamsadmin.com",
                          })
                        }
                      >
                        <i className="icon-edit text-[13px]" />
                        ویرایش
                      </button>
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() => setGuardianAction({ type: "resend", name: "Marcus Lee" })}
                      >
                        <i className="icon-send text-[13px]" />
                        Resend Invite
                      </button>
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                        onClick={() => setGuardianAction({ type: "remove", name: "Marcus Lee" })}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-color-warning-50">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-9 rounded-full"
                    alt="Priya Nair profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold">Priya Nair</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Invited Jul 19, 2026 · priya.nair@dreamsadmin.com
                    </p>
                  </div>
                  <span className="badge-soft badge-warning">در انتظار</span>
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[15px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() => setGuardianAction({ type: "resend", name: "Priya Nair" })}
                      >
                        <i className="icon-send text-[13px]" />
                        Resend Invite
                      </button>
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                        onClick={() => setGuardianAction({ type: "remove", name: "Priya Nair" })}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        Cancel Invite
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Recovery requests */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Recovery Requests
                </h2>
                <span className="badge-soft badge-neutral">0 active</span>
              </div>
              <div className="flex flex-col items-center text-center py-8">
                <span className="grid place-items-center size-12 rounded-full mb-3 u-background-surface-sunken">
                  <i className="icon-shield-check text-[20px] u-color-color-success-600" />
                </span>
                <p className="text-[12.5px] font-semibold">
                  No active recovery requests
                </p>
                <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                  If you lose access, guardians can initiate a recovery request
                  here.
                </p>
                <button
                  type="button"
                  className="btn btn-outline !text-[12px] mt-4"
                  onClick={() => setGuardianAction({ type: "start-recovery" })}
                >
                  Start a Recovery Request
                </button>
              </div>
            </div>
            {/* Recovery history */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Recovery History
              </h2>
              <div className="timeline-rail">
                <div className="ps-7 pb-4 relative">
                  <span className="timeline-dot u-background-color-success-500" />
                  <p className="text-[12.5px] font-semibold">
                    Recovery drill completed successfully
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    All 3 required guardians approved in 4 minutes · Jun 28, 2026
                  </p>
                </div>
                <div className="ps-7 pb-4 relative">
                  <span className="timeline-dot u-background-color-primary-500" />
                  <p className="text-[12.5px] font-semibold">
                    Guardian added — Marcus Lee
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Verified via email + device confirmation · May 14, 2026
                  </p>
                </div>
                <div className="ps-7 pb-4 relative">
                  <span className="timeline-dot u-background-color-warning-500" />
                  <p className="text-[12.5px] font-semibold">
                    Guardian removed — Alex Kim
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Removed by Jordan Blake · Mar 02, 2026
                  </p>
                </div>
                <div className="ps-7 relative">
                  <span className="timeline-dot u-background-text-tertiary" />
                  <p className="text-[12.5px] font-semibold">
                    Social recovery configured
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Threshold set to 3-of-5 · Jan 18, 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                How Recovery Works
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-primary-100_color-color-primary-700">
                    1
                  </span>
                  <p className="text-[11.5px] u-color-text-secondary">
                    A guardian or you initiate a recovery request from a new
                    device.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-primary-100_color-color-primary-700">
                    2
                  </span>
                  <p className="text-[11.5px] u-color-text-secondary">
                    At least 3 of 5 guardians must approve within 72 hours.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-primary-100_color-color-primary-700">
                    3
                  </span>
                  <p className="text-[11.5px] u-color-text-secondary">
                    Wallet access is restored once threshold is met.
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Recovery Settings
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary" htmlFor="walletRecovery_1">
                    Approval Threshold
                  </label>
                  <Select
                    inputId="walletRecovery_1"
                    options={[
                      { value: "2 of 5 guardians", label: "2 of 5 guardians" },
                      { value: "3 of 5 guardians", label: "3 of 5 guardians" },
                      { value: "4 of 5 guardians", label: "4 of 5 guardians" },
                    ]}
                    defaultValue="2 of 5 guardians"
                  />
                </div>
                <label className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="text-[12px] font-medium">
                    Notify me on new requests
                  </span>
                  <span className="relative inline-block w-9 h-5 shrink-0">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="peer sr-only"
                    />
                    <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />
                    <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                  </span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-info text-[13px]" />
                Tip
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Choose guardians you trust and can reach quickly — family, close
                friends, or a hardware key you keep in a safe location.
              </p>
            </div>
          </div>
        </div>
      </main>

      <AddGuardianModal open={addGuardianOpen} onClose={() => setAddGuardianOpen(false)} />
      <GuardianActionModal action={guardianAction} onClose={() => setGuardianAction(null)} />
    </>
  );
};

export default WalletRecovery;
