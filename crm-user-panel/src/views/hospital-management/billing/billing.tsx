import { useState } from "react";
import Select from "../../../components/select/Select";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { INVOICES, type Invoice } from "./billingData";
import { billingDeptRevenueOptions, billingDeptRevenueSeries } from "./billingCharts";

const Billing = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(INVOICES);
  const [exportOpen, setExportOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  usePrelineDropdowns(invoices.map((invoice) => invoice.id).join());

  const askDelete = (invoice: Invoice) =>
    setDeleteRequest({
      title: invoice.deleteTitle,
      message: invoice.deleteMessage,
      onConfirm: () => setInvoices((current) => current.filter((item) => item.id !== invoice.id)),
    });

  return (
    <>
      <Breadcrumb title="صورتحساب" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">صورتحساب</h1>
            <p className="text-[12.5px] mt-1 text-tertiary">
              $284.6K outstanding across 142 invoices
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.hospitalInvoiceAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              فاکتور جدید
            </Link>
          </div>
        </div>
        {/* ============ Summary Cards ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card p-4">
            <p className="text-[11.5px] text-tertiary">Total Outstanding</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              $284.6K
            </p>
            <div className="h-1 rounded-full overflow-hidden mt-2.5 bg-sunken">
              <div className="h-full rounded-full w-[69%] bg-[var(--color-danger-500)]" />
            </div>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11.5px] text-tertiary">Paid This Month</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              $412.3K
            </p>
            <div className="h-1 rounded-full overflow-hidden mt-2.5 bg-sunken">
              <div className="h-full rounded-full u-width-88_background-color-success-500" />
            </div>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11.5px] text-tertiary">Overdue Invoices</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              38
            </p>
            <div className="h-1 rounded-full overflow-hidden mt-2.5 bg-sunken">
              <div className="h-full rounded-full u-width-27_background-color-warning-500" />
            </div>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11.5px] text-tertiary">
              Insurance Claims Pending
            </p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              27
            </p>
            <div className="h-1 rounded-full overflow-hidden mt-2.5 bg-sunken">
              <div className="h-full rounded-full u-width-41_background-color-info-500" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Filters ============ */}
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search by patient or invoice #…"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                  />
                </div>
                <Select
                  options={[
                    { value: "All Payment Statuses", label: "All Payment Statuses" },
                    { value: "Paid", label: "Paid" },
                    { value: "Pending", label: "Pending" },
                    { value: "Overdue", label: "Overdue" },
                    { value: "Insurance Review", label: "Insurance Review" },
                  ]}
                  defaultValue="All Payment Statuses"
                />
                <Select
                  options={[
                    { value: "All Departments", label: "All Departments" },
                    { value: "Cardiology", label: "Cardiology" },
                    { value: "Orthopedics", label: "Orthopedics" },
                    { value: "Pediatrics", label: "Pediatrics" },
                    { value: "Oncology", label: "Oncology" },
                    { value: "Emergency", label: "Emergency" },
                  ]}
                  defaultValue="All Departments"
                />
              </div>
            </div>
            {/* ============ Invoices Table ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[920px]">
                  <thead>
                    <tr>
                      <th scope="col">بیمار</th>
                      <th scope="col">Invoice #</th>
                      <th scope="col">واحد</th>
                      <th scope="col">مبلغ</th>
                      <th scope="col">بیمه</th>
                      <th scope="col">وضعیت</th>
                      <th className="w-10" scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice) => (
                      <tr key={invoice.id}>
                        <td>
                          <span className="flex items-center gap-2">
                            <ImageWithBasePath
                              src={invoice.avatar}
                              className="size-7 rounded-full"
                              alt={`${invoice.patientName} profile photo`}
                            />
                            {invoice.patientName}
                          </span>
                        </td>
                        <td className="text-tertiary">{invoice.invoiceNumber}</td>
                        <td className="text-tertiary">{invoice.department}</td>
                        <td className="font-semibold">{invoice.amount}</td>
                        <td className="text-tertiary">{invoice.insurance}</td>
                        <td>
                          <span className={`badge-soft ${invoice.statusBadgeClass}`}>
                            <i className={`${invoice.statusIcon} text-[9px]`} />
                            {invoice.statusLabel}
                          </span>
                        </td>
                        <td className="hs-dropdown [--placement:bottom-end]">
                          <button
                            type="button"
                            className="hs-dropdown-toggle header-icon-btn !size-8"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            aria-label="گزینه‌های بیشتر"
                          >
                            <i className="icon-more-vertical text-[14px]" />
                          </button>
                          <div
                            className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                            role="menu"
                            aria-orientation="vertical"
                          >
                            <Link
                              to={all_routes.invoiceDetails}
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                            >
                              <i className="icon-eye text-[13px]" />
                              View Invoice
                            </Link>
                            <a
                              href="#"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                              onClick={(event) => event.preventDefault()}
                            >
                              <i className="icon-download text-[13px]" />
                              دانلود رسید
                            </a>
                            <a
                              href="#"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                              onClick={(event) => event.preventDefault()}
                            >
                              <i className="icon-refresh-cw text-[13px]" />
                              Retry Payment
                            </a>
                            <div className="my-1 border-top-subtle" />
                            <a
                              href="#"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-danger-600"
                              onClick={(event) => {
                                event.preventDefault();
                                askDelete(invoice);
                              }}
                            >
                              <i className="icon-trash-2 text-[13px]" />
                              حذف
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between p-3 border-t border-color-subtle">
                <p className="text-[11.5px] text-tertiary">
                  Showing {invoices.length} of 142 invoices
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    disabled
                    aria-label="قبلی"
                  >
                    <i className="icon-chevron-left text-[14px]" />
                  </button>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="بعدی"
                  >
                    <i className="icon-chevron-right text-[14px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Revenue by Department
              </h2>
              <Chart
                type="bar"
                height={240}
                options={billingDeptRevenueOptions}
                series={billingDeptRevenueSeries}
              />
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Recent Payments
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0 mt-0.5">
                    <i className="icon-circle-dollar-sign text-[13px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Renee Foster</span> paid
                      $4,820.00 · INV-20481
                    </p>
                    <p className="text-[11px] mt-0.5 text-tertiary">
                      Today, 10:02 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0 mt-0.5">
                    <i className="icon-circle-dollar-sign text-[13px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Ava Kensington</span> paid
                      $18,975.25 · INV-20447
                    </p>
                    <p className="text-[11px] mt-0.5 text-tertiary">
                      Today, 8:26 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0 mt-0.5">
                    <i className="icon-shield-check text-[13px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Grace Okafor</span>'s claim
                      approved by UnitedHealth
                    </p>
                    <p className="text-[11px] mt-0.5 text-tertiary">
                      Yesterday, 5:10 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0 mt-0.5">
                    <i className="icon-circle-dollar-sign text-[13px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Alex Morgan</span> paid
                      $860.00 · INV-20415
                    </p>
                    <p className="text-[11px] mt-0.5 text-tertiary">
                      Yesterday, 2:44 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="ai-callout p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute -top-8 -end-8 size-28 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
              <div className="flex items-start gap-3 relative">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
                  <i className="icon-sparkles text-[15px]" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-[13px]">
                    AI Billing Insight
                  </h3>
                  <p className="text-[11.5px] mt-1">
                    9 invoices are now over 60 days past due, concentrated in
                    Emergency and Orthopedics — prioritize outreach on these
                    accounts to reduce write-off risk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Invoices" />
    </>
  );
};

export default Billing;
