
const Modal = () => {
  return (
    <>
  {/* ============ Menu Modal ============ */}
  <div
    id="menu-modal"
    className="hs-overlay hs-overlay-open:opacity-100 hs-overlay-open:duration-300 hidden size-full fixed top-0 start-0 z-80 opacity-0 overflow-x-hidden transition-all overflow-y-auto pointer-events-none"
    role="dialog"
    tabIndex={-1}
  >
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-[640px] w-full mx-auto">
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b u-border-color-border-subtle_background-linear-gradient-135deg">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center size-10 rounded-xl u-background-rgba-255-255-255-15">
                <i className="icon-cooking-pot text-[18px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">منو</h2>
                <p className="text-[11.5px] opacity-90">
                  The Wolseley · Synced from restaurant POS
                </p>
              </div>
            </div>
            <button
              type="button"
              className="header-icon-btn !text-white hover:!bg-white/15"
              data-hs-overlay="#menu-modal"
              aria-label="بستن"
            >
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto scroll-thin">
            <div className="flex items-center justify-between">
              <span className="badge-soft badge-success">
                <i className="icon-check text-[10px] me-1" />
                Live on app
              </span>
              <span className="text-[11.5px] u-color-text-tertiary">
                42 items · 8 categories
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="surface-card p-4 u-background-surface-sunken">
                <p className="text-[12.5px] font-semibold">
                  Full English Breakfast
                </p>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  $24.00
                </p>
              </div>
              <div className="surface-card p-4 u-background-surface-sunken">
                <p className="text-[12.5px] font-semibold">Eggs Benedict</p>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  $18.00
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 p-4 border-t u-border-color-border-subtle">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              data-hs-overlay="#menu-modal"
            >
              بستن
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              افزودن مورد
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Orders Modal ============ */}
  <div
    id="orders-modal"
    className="hs-overlay hs-overlay-open:opacity-100 hs-overlay-open:duration-300 hidden size-full fixed top-0 start-0 z-80 opacity-0 overflow-x-hidden transition-all overflow-y-auto pointer-events-none"
    role="dialog"
    tabIndex={-1}
  >
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-[640px] w-full mx-auto">
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b u-border-color-border-subtle_background-linear-gradient-135deg">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center size-10 rounded-xl u-background-rgba-255-255-255-15">
                <i className="icon-utensils-crossed text-[18px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">سفارش‌ها</h2>
                <p className="text-[11.5px] opacity-90">
                  The Wolseley · Delivery platform orders today
                </p>
              </div>
            </div>
            <button
              type="button"
              className="header-icon-btn !text-white hover:!bg-white/15"
              data-hs-overlay="#orders-modal"
              aria-label="بستن"
            >
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <div className="max-h-[70vh] overflow-y-auto scroll-thin">
            <table className="data-table w-full min-w-[500px]">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">مشتری</th>
                  <th scope="col">مجموع</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">#8821</td>
                  <td className="u-color-text-tertiary">Renee Foster</td>
                  <td>$42.00</td>
                  <td>
                    <span className="badge-soft badge-warning">در حال آماده‌سازی</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#8819</td>
                  <td className="u-color-text-tertiary">Marcus Lee</td>
                  <td>$28.00</td>
                  <td>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-end gap-2 p-4 border-t u-border-color-border-subtle">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              data-hs-overlay="#orders-modal"
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Reviews Modal ============ */}
  <div
    id="reviews-modal"
    className="hs-overlay hs-overlay-open:opacity-100 hs-overlay-open:duration-300 hidden size-full fixed top-0 start-0 z-80 opacity-0 overflow-x-hidden transition-all overflow-y-auto pointer-events-none"
    role="dialog"
    tabIndex={-1}
  >
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-[640px] w-full mx-auto">
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b u-border-color-border-subtle_background-linear-gradient-135deg">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center size-10 rounded-xl u-background-rgba-255-255-255-15">
                <i className="icon-star text-[18px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">دیدگاه‌ها</h2>
                <p className="text-[11.5px] opacity-90">
                  The Wolseley · 4.7 average · 1,842 reviews
                </p>
              </div>
            </div>
            <button
              type="button"
              className="header-icon-btn !text-white hover:!bg-white/15"
              data-hs-overlay="#reviews-modal"
              aria-label="بستن"
            >
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <div className="p-5 space-y-3 max-h-[70vh] overflow-y-auto scroll-thin">
            <div className="p-4 u-background-surface-sunken_border-radius-5px">
              <div className="flex items-center gap-1 mb-1.5">
                <i className="icon-star text-[12px] u-color-color-warning-500" />
                <i className="icon-star text-[12px] u-color-color-warning-500" />
                <i className="icon-star text-[12px] u-color-color-warning-500" />
                <i className="icon-star text-[12px] u-color-color-warning-500" />
                <i className="icon-star text-[12px] u-color-color-warning-500" />
              </div>
              <p className="text-[12.5px]">
                "Consistently great food, delivery always on time."
              </p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">
                Renee Foster · Jul 19, 2026
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 p-4 border-t u-border-color-border-subtle">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              data-hs-overlay="#reviews-modal"
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Settlement Modal ============ */}
  <div
    id="settlement-modal"
    className="hs-overlay hs-overlay-open:opacity-100 hs-overlay-open:duration-300 hidden size-full fixed top-0 start-0 z-80 opacity-0 overflow-x-hidden transition-all overflow-y-auto pointer-events-none"
    role="dialog"
    tabIndex={-1}
  >
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-[560px] w-full mx-auto">
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b u-border-color-border-subtle_background-linear-gradient-135deg">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center size-10 rounded-xl u-background-rgba-255-255-255-15">
                <i className="icon-banknote text-[18px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">
                  Settlement
                </h2>
                <p className="text-[11.5px] opacity-90">
                  The Wolseley · Weekly payout
                </p>
              </div>
            </div>
            <button
              type="button"
              className="header-icon-btn !text-white hover:!bg-white/15"
              data-hs-overlay="#settlement-modal"
              aria-label="بستن"
            >
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <div className="p-5 space-y-4">
            <div className="p-4 u-background-surface-sunken_border-radius-5px">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">Gross Sales</span>
                  <span>$8,420.00</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">
                    Platform Commission (18%)
                  </span>
                  <span>-$1,515.60</span>
                </div>
                <div className="flex items-center justify-between text-[14px] font-bold pt-2 border-t u-border-color-border-subtle">
                  <span>Net Payout</span>
                  <span>$6,904.40</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 text-[12.5px] bg-[var(--color-success-50)] text-[var(--color-success-700)] rounded-[5px]">
              <i className="icon-check-circle-2 text-[14px]" />
              Paid out Jul 22, 2026 to account ···· 7719
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 p-4 border-t u-border-color-border-subtle">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              data-hs-overlay="#settlement-modal"
            >
              بستن
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-download text-[13px]" />
              Download Statement
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</>

  )
}

export default Modal