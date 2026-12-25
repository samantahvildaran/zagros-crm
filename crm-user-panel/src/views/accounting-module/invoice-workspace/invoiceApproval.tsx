import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";

const InvoiceApproval = () => {
  return (
    <>
      <Breadcrumb title="Approval Flow" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.invoiceDetails} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Approval Flow</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">INV-3421 &middot; Northwind Traders</p>
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">Approval Chain</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg u-background-color-success-50_border-1px-solid-color-success-2">
              <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-success-500_color-fff">
                <i className="icon-check text-[13px]" />
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-03.jpg"
                className="size-8 rounded-full shrink-0"
                alt="Jordan Blake profile photo"
              />
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">Jordan Blake &middot; Drafted</p>
                <p className="text-[11px] u-color-text-tertiary">Jun 14, 2026, 10:20 AM</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg u-background-color-success-50_border-1px-solid-color-success-2">
              <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-success-500_color-fff">
                <i className="icon-check text-[13px]" />
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-05.jpg"
                className="size-8 rounded-full shrink-0"
                alt="Sofia Reyes profile photo"
              />
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">Sofia Reyes &middot; Approved</p>
                <p className="text-[11px] u-color-text-tertiary">
                  Jun 14, 2026, 2:40 PM &middot; &quot;Confirmed against PO-4471&quot;
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
              <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-primary-100_color-color-primary-700">
                <i className="icon-send text-[13px]" />
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-20.jpg"
                className="size-8 rounded-full shrink-0"
                alt="Lena Novak profile photo"
              />
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">Lena Novak &middot; Sent to customer</p>
                <p className="text-[11px] u-color-text-tertiary">Jun 15, 2026, 9:05 AM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-2">Approval Rule</h2>
          <p className="text-[12.5px] u-color-text-secondary">
            Invoices over $5,000 require Finance Manager sign-off before being sent to the customer.
          </p>
        </div>
      </main>
    </>
  );
};

export default InvoiceApproval;
