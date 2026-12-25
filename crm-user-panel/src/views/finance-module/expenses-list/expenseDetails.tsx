import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const LINE_ITEMS = [
  {
    icon: "icon-plane",
    title: "Round-trip flight, PDX → JFK",
    detail: "Delta Airlines · Economy Plus · Jul 21–24",
    amount: "$398.00",
  },
  {
    icon: "icon-briefcase",
    title: "Checked baggage fee",
    detail: "1 bag · Round trip",
    amount: "$60.00",
  },
  {
    icon: "icon-seat",
    title: "Seat selection upgrade",
    detail: "Aisle, extra legroom",
    amount: "$24.00",
  },
];

const ExpenseDetails = () => {
  return (
    <>
      <Breadcrumb title="Expense Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in border-s-4 [border-inline-start-color:var(--color-warning-500,#f59e0b)]">
          <div className="p-4 lg:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                to={all_routes.expensesList}
                className="header-icon-btn"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <span className="icon-chip is-warning size-10 shrink-0">
                <i className="icon-receipt text-[16px]" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-[16px] truncate">
                    Flight to client site – NYC
                  </h1>
                  <span className="badge-soft badge-warning">
                    <i className="icon-clock text-[9px]" />
                    در انتظار
                  </span>
                  <span className="badge-soft badge-success">
                    <i className="icon-check-circle text-[9px]" />
                    Compliant
                  </span>
                </div>
                <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                  Aisha Rahman · Travel · Submitted Jul 19, 2026 · EXP-88214
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to={all_routes.expenseActivityLog}
                className="btn btn-outline !text-[12.5px]"
              >
                <i className="icon-history text-[13px]" />
                گزارش فعالیت
              </Link>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px] u-color-color-danger-600"
              >
                <i className="icon-x text-[13px]" />
                رد
              </button>
              <button type="button" className="btn !text-[12.5px]">
                <i className="icon-check text-[13px]" />
                تأیید
              </button>
            </div>
          </div>
          <div className="px-4 lg:px-5 pb-4 flex flex-wrap items-center gap-x-6 gap-y-2 u-border-top-1px-solid-border-subtle pt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">مجموع</span>
              <span className="text-[14px] font-display font-bold">
                $482.00
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">
                دسته‌بندی
              </span>
              <span className="text-[13px] font-semibold">سفر</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">
                Reimbursable
              </span>
              <span className="text-[13px] font-semibold">بله</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">
                Budget Used (Travel)
              </span>
              <span className="text-[13px] font-semibold u-color-color-primary-600">
                64%
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Expense Information
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مبلغ</p>
                  <p className="text-[14px] font-semibold mt-0.5">$482.00</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">دسته‌بندی</p>
                  <p className="text-[14px] font-semibold mt-0.5">سفر</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Project</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Northwind POS
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    روش پرداخت
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Corporate Card ****9021
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Policy Check
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5 u-color-color-success-600">
                    Within Policy
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Reimbursable
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5">بله</p>
                </div>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Line Item Breakdown
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {LINE_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 px-5 py-3.5"
                  >
                    <span className="icon-chip is-neutral size-10 shrink-0">
                      <i className={`${item.icon} text-[15px]`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] u-color-text-tertiary">
                        {item.detail}
                      </p>
                    </div>
                    <p className="text-[13px] font-semibold shrink-0 w-20 text-end">
                      {item.amount}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-5 pt-3 flex items-center justify-between text-[13px] font-bold u-border-top-1px-solid-border-subtle">
                <span>مجموع</span>
                <span className="u-color-color-primary-600">$482.00</span>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Receipts &amp; Attachments
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-receipt text-[16px]" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[12.5px] font-medium">
                      Delta_Airlines_Receipt.pdf
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      248 KB · Uploaded Jul 19, 2026
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-image text-[16px]" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[12.5px] font-medium">
                      Boarding_Pass_Scan.jpg
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      1.2 MB · Uploaded Jul 19, 2026
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Approval Workflow
              </h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Submitted by Aisha Rahman
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 19, 2026, 3:40 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Policy compliance check passed
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 19, 2026, 3:41 PM · Automated
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-info size-6 shrink-0">
                    <i className="icon-clock text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Awaiting manager approval
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Assigned to Marcus Lee
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="grid place-items-center size-6 rounded-full shrink-0 u-background-surface-sunken_color-text-tertiary">
                    <i className="icon-banknote text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold u-color-text-tertiary">
                      Reimbursement pending
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                یادداشت‌ها
              </h2>
              <p className="text-[12.5px] u-color-text-secondary">
                Round trip flight for the Northwind kickoff meeting. Booked 2
                weeks in advance per travel policy.
              </p>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Budget Category
              </h2>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">Travel Budget (Q3)</span>
                  <span className="u-color-text-tertiary">
                    $12,800 / $20,000
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-background-color-primary-500 w-[64%]" />
                </div>
              </div>
              <p className="text-[11px] mt-2 u-color-text-tertiary">
                This expense contributes $482.00 to the Northwind POS travel
                budget.
              </p>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Policy Compliance
              </h2>
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-[12.5px] u-color-color-success-600">
                  <i className="icon-check-circle text-[13px]" />
                  Booked within advance notice window
                </p>
                <p className="flex items-center gap-2 text-[12.5px] u-color-color-success-600">
                  <i className="icon-check-circle text-[13px]" />
                  Fare class within policy limit
                </p>
                <p className="flex items-center gap-2 text-[12.5px] u-color-color-success-600">
                  <i className="icon-check-circle text-[13px]" />
                  Receipt attached
                </p>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Reimbursement Status
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-9">
                  <i className="icon-banknote text-[15px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold">
                    Not yet processed
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Est. payout Jul 31, 2026
                  </span>
                </span>
                <span className="badge-soft badge-neutral ms-auto">
                  در انتظار
                </span>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Related Expenses
              </h2>
              <div className="space-y-2">
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]"
                >
                  <span>Hotel – NYC (3 nights)</span>
                  <span className="font-semibold">$612.00</span>
                </a>
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]"
                >
                  <span>Ground transport</span>
                  <span className="font-semibold">$84.00</span>
                </a>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                گزارش فعالیت
              </h2>
              <div className="space-y-2 text-[12px]">
                <p>
                  <span className="font-semibold">Aisha Rahman</span> submitted
                  this expense
                </p>
                <p className="u-color-text-tertiary">Jul 19, 2026, 3:40 PM</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ExpenseDetails;
