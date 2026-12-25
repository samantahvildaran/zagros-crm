import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const DigitalSignature = () => {
  return (
    <>
      <Breadcrumb title="Digital Signature" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.invoiceDetails} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Digital Signature</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">INV-3421 &middot; Signed copy on file</p>
          </div>
        </div>
        <div className="surface-card p-6 text-center">
          <i className="icon-file-signature text-[32px] u-color-color-primary-500" />
          <p className="text-[14px] font-semibold mt-3">Signed by Marcus Lee</p>
          <p className="text-[12px] mt-1 u-color-text-tertiary">
            On behalf of Northwind Traders &middot; Jun 18, 2026, 3:12 PM
          </p>
          <div className="rounded-lg p-6 mt-5 u-background-surface-sunken">
            <svg width={220} height={70} viewBox="0 0 220 70" className="mx-auto">
              <path
                d="M10,50 Q30,10 50,45 T90,40 T130,20 T170,50 T210,30"
                className="[stroke:var(--color-primary-600)] [stroke-width:2.5] [fill:none]"
              />
            </svg>
          </div>
          <div className="flex items-center justify-center gap-2 mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-download text-[13px]" />
              Download Signed PDF
            </button>
            <span className="badge-soft badge-success">
              <i className="icon-shield-check text-[10px] me-1" />
              تأییدشده
            </span>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">Signature Audit</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-[12.5px]">
            <div>
              <p className="u-color-text-tertiary">IP Address</p>
              <p className="font-semibold mt-0.5 font-mono">203.0.113.42</p>
            </div>
            <div>
              <p className="u-color-text-tertiary">دستگاه</p>
              <p className="font-semibold mt-0.5">macOS &middot; Chrome</p>
            </div>
            <div>
              <p className="u-color-text-tertiary">Document Hash</p>
              <p className="font-semibold mt-0.5 font-mono">a91f&hellip;3d02</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default DigitalSignature;
