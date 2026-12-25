import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import { all_routes } from "../../../routes/all_routes";

const PharmacyPurchaseOrderView = () => {
  const [action, setAction] = useState<ActionRequest | null>(null);

  const askMarkReceived = () =>
    setAction({
      title: "Mark purchase order as received?",
      message: "Inventory will be updated once this order is marked received.",
      icon: "icon-package-check",
      bg: "var(--color-success-100)",
      color: "var(--color-success-700)",
      confirmBg: "var(--color-success-600)",
      confirmLabel: "Mark Received",
      onConfirm: () => {},
    });

  return (
    <>
      <Breadcrumb title="PO-4821" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.pharmacyPurchaseOrders} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">PO-4821</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                MedSource Distributors · Issued Jul 18, 2026
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-soft badge-warning !text-[11px]">
              <i className="icon-clock text-[9px]" />
              Awaiting Delivery
            </span>
            <Link to={all_routes.pharmacyPurchaseOrderAdd} className="btn btn-outline !text-[12.5px]">
              <i className="icon-pencil text-[13px]" />
              ویرایش
            </Link>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => window.print()}>
              <i className="icon-printer text-[13px]" />
              چاپ
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={askMarkReceived}
            >
              <i className="icon-package-check text-[13px]" />
              Mark Received
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Order Items
              </h2>
              <div className="overflow-x-auto scroll-thin">
                <table className="w-full text-[12.5px]">
                  <thead>
                    <tr className="text-[11px] uppercase tracking-wide u-color-text-tertiary border-b u-border-color-border-subtle">
                      <th className="text-left font-semibold py-2" scope="col">
                        Item
                      </th>
                      <th className="text-right font-semibold py-2" scope="col">
                        تعداد
                      </th>
                      <th className="text-right font-semibold py-2" scope="col">
                        قیمت واحد
                      </th>
                      <th className="text-right font-semibold py-2" scope="col">
                        مجموع
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b u-border-color-border-subtle">
                      <td className="py-2.5 font-semibold">Amoxicillin 500mg</td>
                      <td className="py-2.5 text-right u-color-text-tertiary">
                        2,000
                      </td>
                      <td className="py-2.5 text-right u-color-text-tertiary">
                        $0.18
                      </td>
                      <td className="py-2.5 text-right font-semibold">$360.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-end gap-8 mt-4 pt-4 border-t u-border-color-border-subtle">
                <div className="text-end">
                  <p className="text-[10.5px] u-color-text-tertiary">جمع جزء</p>
                  <p className="text-[13px] font-semibold mt-0.5">$360.00</p>
                </div>
                <div className="text-end">
                  <p className="text-[10.5px] u-color-text-tertiary">Tax</p>
                  <p className="text-[13px] font-semibold mt-0.5">$0.00</p>
                </div>
                <div className="text-end">
                  <p className="text-[10.5px] font-semibold u-color-text-tertiary">
                    مجموع
                  </p>
                  <p className="text-[17px] font-display font-bold mt-0.5 u-color-color-primary-600">
                    $360.00
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Order Timeline
              </h2>
              <div className="timeline-rail">
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-primary" />
                  <p className="text-[12.5px] font-semibold">
                    Purchase order created
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Jul 18, 2026, 9:20 AM · Pharmacy Admin
                  </p>
                </div>
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-primary" />
                  <p className="text-[12.5px] font-semibold">Sent to supplier</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Jul 18, 2026, 9:22 AM · MedSource Distributors
                  </p>
                </div>
                <div className="relative ps-4">
                  <span className="timeline-dot badge-solid-neutral" />
                  <p className="text-[12.5px] font-semibold">Awaiting delivery</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Expected Jul 26, 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Order Details
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-building text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">تأمین‌کننده</p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      MedSource Distributors
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-calendar text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">Order Date</p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Jul 18, 2026
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-truck text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Expected Delivery
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Jul 26, 2026
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-banknote text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Total Amount
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">$360.00</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Supplier Contact
              </h2>
              <div className="space-y-1.5 text-[12px]">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (312) 555-0142
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-mail text-[12px]" />
                  orders@medsourcedist.com
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-map-pin text-[12px]" />
                  4400 Distribution Way, Chicago, IL
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ActionModal request={action} onClose={() => setAction(null)} />
    </>
  );
};

export default PharmacyPurchaseOrderView;
