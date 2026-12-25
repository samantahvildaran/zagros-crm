import Modal from "../../../components/modal/Modal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const EmployeeDocumentsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[640px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-[15px]">
            اسناد
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Jordan Blake · 5 files
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-primary !text-[11.5px] !py-1.5"
          >
            <i className="icon-upload text-[12px]" />
            بارگذاری
          </button>
          <button
            type="button"
            className="header-icon-btn"
            onClick={onClose}
            aria-label="بستن"
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
      </div>
      <div className="surface-card !p-0 !border-t-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[560px]">
            <thead>
              <tr>
                <th scope="col">Document</th>
                <th scope="col">دسته‌بندی</th>
                <th scope="col">Uploaded</th>
                <th scope="col">اندازه</th>
                <th className="w-10" scope="col" />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">
                  <span className="inline-flex items-center gap-2.5">
                    <i className="icon-file-text text-[14px] u-color-color-danger-500" />
                    Employment_Contract.pdf
                  </span>
                </td>
                <td>
                  <span className="badge-soft badge-primary">
                    قرارداد
                  </span>
                </td>
                <td className="u-color-text-tertiary">Feb 3, 2023</td>
                <td className="u-color-text-tertiary">420 KB</td>
                <td>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">
                  <span className="inline-flex items-center gap-2.5">
                    <i className="icon-file-text text-[14px] u-color-color-danger-500" />
                    ID_Verification.pdf
                  </span>
                </td>
                <td>
                  <span className="badge-soft badge-neutral">
                    Identity
                  </span>
                </td>
                <td className="u-color-text-tertiary">Feb 3, 2023</td>
                <td className="u-color-text-tertiary">1.1 MB</td>
                <td>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">
                  <span className="inline-flex items-center gap-2.5">
                    <i className="icon-graduation-cap text-[14px] u-color-color-info-500" />
                    Degree_Certificate.pdf
                  </span>
                </td>
                <td>
                  <span className="badge-soft badge-info">آموزش</span>
                </td>
                <td className="u-color-text-tertiary">Feb 5, 2023</td>
                <td className="u-color-text-tertiary">2.4 MB</td>
                <td>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">
                  <span className="inline-flex items-center gap-2.5">
                    <i className="icon-file-spreadsheet text-[14px] u-color-color-success-500" />
                    Signed_NDA.pdf
                  </span>
                </td>
                <td>
                  <span className="badge-soft badge-primary">
                    قرارداد
                  </span>
                </td>
                <td className="u-color-text-tertiary">Feb 3, 2023</td>
                <td className="u-color-text-tertiary">180 KB</td>
                <td>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">
                  <span className="inline-flex items-center gap-2.5">
                    <i className="icon-badge-check text-[14px] u-color-color-warning-500" />
                    React_Certification.pdf
                  </span>
                </td>
                <td>
                  <span className="badge-soft badge-info">آموزش</span>
                </td>
                <td className="u-color-text-tertiary">Nov 12, 2024</td>
                <td className="u-color-text-tertiary">640 KB</td>
                <td>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
  </Modal>
);

export const EmployeeAssetsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[640px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-[15px]">
            Assigned Assets
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Jordan Blake · 3 items
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-primary !text-[11.5px] !py-1.5"
          >
            <i className="icon-plus text-[12px]" />
            اختصاص
          </button>
          <button
            type="button"
            className="header-icon-btn"
            onClick={onClose}
            aria-label="بستن"
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="surface-card p-4">
          <div className="flex items-start justify-between">
            <span className="icon-chip is-primary size-10">
              <i className="icon-laptop text-[17px]" />
            </span>
            <span className="badge-soft badge-success">Assigned</span>
          </div>
          <p className="text-[12.5px] font-semibold mt-3">
            MacBook Pro 16" M3
          </p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            Serial: FVFXC2Q8HV2Q · Since Feb 3, 2023
          </p>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-start justify-between">
            <span className="icon-chip is-info size-10">
              <i className="icon-smartphone text-[17px]" />
            </span>
            <span className="badge-soft badge-success">Assigned</span>
          </div>
          <p className="text-[12.5px] font-semibold mt-3">
            iPhone 15 Pro
          </p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            Serial: DNQXF9K2PL · Since Mar 10, 2023
          </p>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-start justify-between">
            <span className="icon-chip is-warning size-10">
              <i className="icon-key text-[17px]" />
            </span>
            <span className="badge-soft badge-neutral">Access Card</span>
          </div>
          <p className="text-[12.5px] font-semibold mt-3">
            Office Access Badge
          </p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            ID: BADGE-4471 · Since Feb 3, 2023
          </p>
        </div>
      </div>
  </Modal>
);

export const EmployeeSalaryModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[680px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-[15px]">
            Salary Information
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Jordan Blake · Confidential
          </p>
        </div>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Compensation
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded-lg u-background-surface-sunken">
          <p className="text-[10.5px] u-color-text-tertiary">
            حقوق پایه
          </p>
          <p className="text-[15px] font-bold mt-0.5">$142,000</p>
        </div>
        <div className="p-3 rounded-lg u-background-surface-sunken">
          <p className="text-[10.5px] u-color-text-tertiary">
            Pay Frequency
          </p>
          <p className="text-[15px] font-bold mt-0.5">ماهانه</p>
        </div>
        <div className="p-3 rounded-lg u-background-surface-sunken">
          <p className="text-[10.5px] u-color-text-tertiary">
            Bonus (Annual)
          </p>
          <p className="text-[15px] font-bold mt-0.5">$12,000</p>
        </div>
        <div className="p-3 rounded-lg u-background-surface-sunken">
          <p className="text-[10.5px] u-color-text-tertiary">حقوق صاحبان سهام</p>
          <p className="text-[15px] font-bold mt-0.5">4,200 RSUs</p>
        </div>
        <div className="p-3 rounded-lg u-background-surface-sunken">
          <p className="text-[10.5px] u-color-text-tertiary">ارز</p>
          <p className="text-[15px] font-bold mt-0.5">ریال</p>
        </div>
        <div className="p-3 rounded-lg u-background-surface-sunken">
          <p className="text-[10.5px] u-color-text-tertiary">
            Next Review
          </p>
          <p className="text-[15px] font-bold mt-0.5">Feb 3, 2027</p>
        </div>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Salary History
      </p>
      <div className="surface-card !p-0 !border-t-0 overflow-hidden mb-4">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[420px]">
            <thead>
              <tr>
                <th scope="col">Effective Date</th>
                <th scope="col">حقوق پایه</th>
                <th scope="col">تغییر</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">Feb 3, 2025</td>
                <td>$142,000</td>
                <td>
                  <span className="badge-soft badge-success !text-[11px]">
                    <i className="icon-trending-up text-[11px]" />
                    +8.4%
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Feb 3, 2024</td>
                <td>$131,000</td>
                <td>
                  <span className="badge-soft badge-success !text-[11px]">
                    <i className="icon-trending-up text-[11px]" />
                    +5.6%
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Feb 3, 2023</td>
                <td>$124,000</td>
                <td className="u-color-text-tertiary">Starting salary</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Bank Details
      </p>
      <div className="surface-card !p-3.5 space-y-1">
        <div className="flex items-center justify-between text-[12.5px] py-1.5">
          <span className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-building-bank text-[13px]" />
            Bank
          </span>
          <span className="font-semibold">Chase Bank</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px] py-1.5 u-border-top-1px-solid-border-subtle">
          <span className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-credit-card text-[13px]" />
            حساب کاربری
          </span>
          <span className="font-semibold">···· 4821</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px] py-1.5 u-border-top-1px-solid-border-subtle">
          <span className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-hash text-[13px]" />
            Routing
          </span>
          <span className="font-semibold">···· 0021</span>
        </div>
      </div>
  </Modal>
);
