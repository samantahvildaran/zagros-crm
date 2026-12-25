import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import { documentPagePath } from "../../../utils/salesDocumentDetails";

import { dateLabel, statuses, type ProvinceQuote } from "../../../core/data/provinceQuotes";
export type { ProvinceQuote } from "../../../core/data/provinceQuotes";

export default function RecentProvinceQuotesCard({ provinceName, quotes, loading, error, className = "glass-panel rounded-2xl lg:col-span-7" }: {
  provinceName?: string; quotes: ProvinceQuote[]; loading: boolean; error: string; className?: string;
}) {
  return (
    <section className={`province-recent-quotes col-span-12 p-5 lg:p-6 animate-rise-in min-w-0 ${className}`} dir="rtl">
      <div className="flex flex-wrap items-center gap-2.5 mb-4">
        <span className="grid place-items-center size-9 rounded-lg badge-solid-accent"><i className="icon-file-text text-[16px]" aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display font-bold text-[15px]">آخرین پیش‌فاکتورها</h2>
          <p className="mt-1 text-[11px] text-tertiary">{provinceName ? `پیش‌فاکتورهای اخیر استان ${provinceName} · بر اساس زمان ثبت` : "برای مشاهده پیش‌فاکتورها، یک استان انتخاب کنید"}</p>
        </div>
        <Link to={all_routes.customerInvoices} className="text-[11px] font-semibold text-primary-600">مشاهده همه</Link>
      </div>
      <div className="overflow-x-auto scroll-thin">
        <table className="data-table w-full min-w-[520px]" aria-busy={loading}>
          <thead><tr><th scope="col">شماره / مشتری</th><th scope="col">تاریخ</th><th scope="col">مبلغ (ریال)</th><th scope="col">وضعیت</th><th scope="col">جزئیات</th></tr></thead>
          <tbody>
            {!loading && !error && quotes.map(quote => {
              const status = statuses[quote.status] || { label: quote.status || "نامشخص", badge: "badge-neutral" };
              return <tr key={quote.id}>
                <td><span className="font-semibold">#{quote.id.toLocaleString("fa-IR", { useGrouping: false })}</span><p className="mt-1 text-[11px] text-tertiary">{quote.customer}</p></td>
                <td className="whitespace-nowrap">{dateLabel(quote.date)}</td>
                <td className="font-semibold whitespace-nowrap">{quote.total.toLocaleString("fa-IR", { maximumFractionDigits: 0 })}</td>
                <td><span className={`badge-soft ${status.badge}`}>{status.label}</span></td>
                <td><Link to={documentPagePath("quote", quote.id)} className="text-primary-600" aria-label={`مشاهده پیش‌فاکتور ${quote.id}`}><i className="icon-eye" aria-hidden="true" /></Link></td>
              </tr>;
            })}
            {(loading || error || !quotes.length) && <tr><td colSpan={5} className="!py-6 text-center text-tertiary" role="status">{loading ? "در حال دریافت پیش‌فاکتورها…" : error || (provinceName ? "پیش‌فاکتوری برای این استان ثبت نشده است." : "استان انتخاب نشده است.")}</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
