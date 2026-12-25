import { useState } from "react";
import ExportModal from "../../../components/import-export/ExportModal";


const RevenueReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">Revenue Report</h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Revenue breakdown by channel
      </p>
    </div>
    <button
      type="button"
      className="btn btn-outline !text-[12.5px]"
    
      onClick={() => setExportOpen(true)}
    >
      <i className="icon-download text-[13px]" />
      خروجی
    </button>
  </div>
  {/* ============ Channel Breakdown ============ */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="surface-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-2 text-[12.5px] font-semibold">
          <i className="icon-credit-card text-[13px] u-color-text-tertiary" />
          Online Payments
        </span>
        <span className="badge-soft badge-success">+11.4%</span>
      </div>
      <p className="text-[19px] font-display font-bold leading-none">
        $168,940.00
      </p>
      <p className="text-[11px] mt-1 u-color-text-tertiary">
        59.4% of gross revenue
      </p>
      <div className="mt-3 h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
        <div className="h-full rounded-full w-[59.4%] bg-[var(--color-primary-500)]" />
      </div>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-2 text-[12.5px] font-semibold">
          <i className="icon-repeat text-[13px] u-color-text-tertiary" />
          Subscriptions
        </span>
        <span className="badge-soft badge-success">+4.8%</span>
      </div>
      <p className="text-[19px] font-display font-bold leading-none">
        $79,730.00
      </p>
      <p className="text-[11px] mt-1 u-color-text-tertiary">
        28.0% of gross revenue
      </p>
      <div className="mt-3 h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
        <div className="h-full rounded-full w-[28%] bg-[var(--color-info-500)]" />
      </div>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-2 text-[12.5px] font-semibold">
          <i className="icon-receipt text-[13px] u-color-text-tertiary" />
          Manual Invoices
        </span>
        <span className="badge-soft badge-danger">-2.1%</span>
      </div>
      <p className="text-[19px] font-display font-bold leading-none">
        $35,930.00
      </p>
      <p className="text-[11px] mt-1 u-color-text-tertiary">
        12.6% of gross revenue
      </p>
      <div className="mt-3 h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
        <div className="h-full rounded-full w-[12.6%] bg-[var(--color-accent-500)]" />
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    {/* ============ Monthly Breakdown ============ */}
    <div className="surface-card !p-0 overflow-hidden xl:col-span-8">
      <div className="flex items-center justify-between p-4 pb-0">
        <h2 className="font-display font-bold text-[15px]">
          Monthly Revenue Breakdown
        </h2>
      </div>
      <div className="overflow-x-auto scroll-thin p-4">
        <table className="data-table w-full min-w-[640px]">
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Gross Revenue</th>
              <th scope="col">بازپرداخت‌ها</th>
              <th scope="col">درآمد خالص</th>
              <th scope="col">رشد</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">January 2026</td>
              <td>$218,000.00</td>
              <td className="u-color-color-danger-600">-$1,560.00</td>
              <td className="font-semibold">$216,440.00</td>
              <td>
                <span className="badge-soft badge-danger">-13.0%</span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">February 2026</td>
              <td>$232,000.00</td>
              <td className="u-color-color-danger-600">-$1,390.00</td>
              <td className="font-semibold">$230,610.00</td>
              <td>
                <span className="badge-soft badge-success">+6.6%</span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">March 2026</td>
              <td>$246,000.00</td>
              <td className="u-color-color-danger-600">-$1,720.00</td>
              <td className="font-semibold">$244,280.00</td>
              <td>
                <span className="badge-soft badge-success">+6.0%</span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">April 2026</td>
              <td>$258,000.00</td>
              <td className="u-color-color-danger-600">-$1,480.00</td>
              <td className="font-semibold">$256,520.00</td>
              <td>
                <span className="badge-soft badge-success">+5.0%</span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">May 2026</td>
              <td>$264,000.00</td>
              <td className="u-color-color-danger-600">-$1,610.00</td>
              <td className="font-semibold">$262,390.00</td>
              <td>
                <span className="badge-soft badge-success">+2.3%</span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">June 2026</td>
              <td>$282,000.00</td>
              <td className="u-color-color-danger-600">-$1,950.00</td>
              <td className="font-semibold">$280,050.00</td>
              <td>
                <span className="badge-soft badge-success">+6.8%</span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">July 2026</td>
              <td>$284,600.00</td>
              <td className="u-color-color-danger-600">-$1,840.00</td>
              <td className="font-semibold">$282,760.00</td>
              <td>
                <span className="badge-soft badge-success">+0.9%</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    {/* ============ Itemized Statement ============ */}
    <div className="surface-card p-5 xl:col-span-4">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Revenue Statement
      </h2>
      <p className="text-[11.5px] mb-4 u-color-text-tertiary">July 2026</p>
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-circle-dollar-sign text-[13px] u-color-text-tertiary" />
            Gross Revenue
          </span>
          <span className="font-semibold">$284,600.00</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-tag text-[13px] u-color-text-tertiary" />
            Discounts
          </span>
          <span className="font-semibold u-color-color-danger-600">
            -$4,120.00
          </span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-undo-2 text-[13px] u-color-text-tertiary" />
            بازپرداخت‌ها
          </span>
          <span className="font-semibold u-color-color-danger-600">
            -$1,840.00
          </span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-shield-alert text-[13px] u-color-text-tertiary" />
            Chargebacks
          </span>
          <span className="font-semibold u-color-color-danger-600">
            -$620.00
          </span>
        </div>
        <div className="flex items-center justify-between text-[13px] font-bold pt-3 border-t u-border-color-border-subtle">
          <span>درآمد خالص</span>
          <span>$277,860.00</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px] pt-1">
          <span className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-package text-[13px]" />
            Cost of Goods Sold
          </span>
          <span className="font-semibold u-color-color-danger-600">
            -$98,340.00
          </span>
        </div>
        <div className="flex items-center justify-between text-[14px] font-bold pt-3 border-t u-border-color-border-subtle">
          <span>Gross Margin</span>
          <span className="u-color-color-success-600">$179,520.00</span>
        </div>
        <p className="text-[11px] text-end u-color-text-tertiary">
          63.0% margin
        </p>
      </div>
    </div>
  </div>
  {/* ============ Recent Revenue Activity (Timeline) ============ */}
  <div className="surface-card p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Recent Revenue Activity
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Latest payments, refunds &amp; chargebacks across channels
        </p>
      </div>
      <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
        مشاهده همه
      </button>
    </div>
    <div className="space-y-5">
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <span className="icon-chip is-success size-10">
            <i className="icon-credit-card text-[16px] leading-none" />
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-4 rounded-full ring-2 ring-[var(--surface-raised)] bg-[var(--color-success-500)]">
            <i className="icon-check text-[9px] leading-none text-[#fff]" />
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12.5px] font-semibold">
              Payment captured · Online Payments
            </p>
            <span className="badge-soft badge-success shrink-0">تسویه‌شده</span>
          </div>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Invoice #INV-20894 from Nimbus Retail Co. · $4,280.00
          </p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Today, 9:42 AM
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <span className="icon-chip is-info size-10">
            <i className="icon-repeat text-[16px] leading-none" />
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-4 rounded-full ring-2 ring-[var(--surface-raised)] bg-[var(--color-info-500)]">
            <i className="icon-check text-[9px] leading-none text-[#fff]" />
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12.5px] font-semibold">
              Subscription renewed · Pro Plan
            </p>
            <span className="badge-soft badge-info shrink-0">Recurring</span>
          </div>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Account: Harbor Logistics LLC · $1,240.00 / mo
          </p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Today, 7:15 AM
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <span className="grid place-items-center size-10 rounded-full u-background-color-danger-100_color-color-danger-700">
            <i className="icon-undo-2 text-[16px] leading-none" />
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-4 rounded-full ring-2 ring-[var(--surface-raised)] bg-[var(--color-danger-500)]">
            <i className="icon-arrow-down-right text-[9px] leading-none text-[#fff]" />
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12.5px] font-semibold">
              Refund issued · Order #ORD-77213
            </p>
            <span className="badge-soft badge-danger shrink-0">Refunded</span>
          </div>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Customer: Priya Chandran · -$310.00
          </p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Yesterday, 6:03 PM
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <span className="icon-chip is-warning size-10">
            <i className="icon-shield-alert text-[16px] leading-none" />
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-4 rounded-full ring-2 ring-[var(--surface-raised)] bg-[var(--color-warning-500)]">
            <i className="icon-clock text-[9px] leading-none text-[#fff]" />
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12.5px] font-semibold">
              Chargeback disputed · Case #CB-4471
            </p>
            <span className="badge-soft badge-warning shrink-0">
              Under Review
            </span>
          </div>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Customer: Marcus Webb · -$620.00 · evidence submitted
          </p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Yesterday, 2:47 PM
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <span className="icon-chip is-primary size-10">
            <i className="icon-receipt text-[16px] leading-none" />
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-4 rounded-full ring-2 ring-[var(--surface-raised)] bg-[var(--color-primary-500)]">
            <i className="icon-check text-[9px] leading-none text-[#fff]" />
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12.5px] font-semibold">
              Manual invoice paid · INV-20881
            </p>
            <span className="badge-soft badge-primary shrink-0">تسویه‌شده</span>
          </div>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Account: Solace Wellness Group · $6,900.00
          </p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            2 days ago, 11:20 AM
          </p>
        </div>
      </div>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Revenue Data"
      />
</>
  )
}

export default RevenueReport