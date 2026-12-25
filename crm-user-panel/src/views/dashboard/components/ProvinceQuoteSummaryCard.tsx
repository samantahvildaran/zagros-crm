import { Link } from "react-router-dom";
import { documentPagePath } from "../../../utils/salesDocumentDetails";
import { dateLabel, statuses, type ProvinceQuote } from "../../../core/data/provinceQuotes";

export default function ProvinceQuoteSummaryCard({ provinceName, quotes, loading, error }: {
  provinceName: string; quotes: ProvinceQuote[]; loading: boolean; error: string;
}) {
  const ready = !loading && !error;
  const rows = ready ? quotes : [];
  const latest = rows[0];
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  const number = (value: number) => value.toLocaleString("fa-IR", { maximumFractionDigits: 0 });
  const statusCounts = Object.entries(rows.reduce<Record<string, number>>((counts, row) => {
    counts[row.status] = (counts[row.status] || 0) + 1;
    return counts;
  }, {}));
  const message = loading ? "در حال دریافت پیش‌فاکتورها…" : error || "پیش‌فاکتوری برای این استان ثبت نشده است.";

  return (
    <section className="province-quote-summary glass-panel rounded-2xl p-5 lg:p-6 animate-rise-in" dir="rtl" aria-busy={loading}>
      <div className="flex items-center gap-2.5 mb-3">
        <span className="grid place-items-center size-9 rounded-lg badge-solid-accent"><i className="icon-sparkle text-[16px]" aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display font-bold text-[15px]">آخرین پیش‌فاکتورها</h2>
          <p className="text-[11px] text-tertiary">خلاصه پیش‌فاکتورهای اخیر استان {provinceName}</p>
        </div>
        <span className="badge-soft badge-success shrink-0">{ready ? `${number(rows.length)} پیش‌فاکتور اخیر` : "—"}</span>
      </div>
      <div className="ai-callout rounded-xl p-3.5">
        <p className="text-[12.5px] leading-snug font-medium" role="status">
          {latest ? <>آخرین پیش‌فاکتور <Link className="font-bold hover:underline" to={documentPagePath("quote", latest.id)}>#{number(latest.id)}</Link> برای <strong>{latest.customer}</strong> در تاریخ {dateLabel(latest.date)} به مبلغ <strong>{number(latest.total)} ریال</strong> ثبت شده است. وضعیت: <strong>{statuses[latest.status]?.label || latest.status || "نامشخص"}</strong>.</> : message}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <div className="rounded-xl p-3 bg-sunken">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-semibold text-tertiary">مجموع مبلغ پیش‌فاکتورهای اخیر</p>
            <span className="badge-soft badge-info">ریال</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-display font-extrabold text-[24px] leading-none break-all">{ready ? number(total) : "—"}</span>
          </div>
          <p className="mt-2 text-[10.5px] text-tertiary">سهم مبلغ آخرین پیش‌فاکتور: {ready && total > 0 ? number(latest.total / total * 100) + "٪" : "—"}</p>
          <div className="h-1.5 rounded-full overflow-hidden mt-2 bg-raised">
            <div className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-warning-500),var(--color-danger-500))]" style={{ width: `${total > 0 && latest ? latest.total / total * 100 : 0}%` }} />
          </div>
          <ul className="space-y-1.5 mt-3">
            {statusCounts.map(([status, count]) => <li key={status} className="flex items-center justify-between text-[10.5px]">
              <span className="text-tertiary">{statuses[status]?.label || status || "نامشخص"}</span><span className={`badge-soft ${statuses[status]?.badge || "badge-neutral"}`}>{number(count)}</span>
            </li>)}
          </ul>
          <p className="mt-3 text-[10.5px] text-tertiary">این خلاصه فقط مربوط به {number(rows.length)} پیش‌فاکتور اخیر است؛ مبلغ فروش قطعی نیست.</p>
        </div>
        <div className="rounded-xl p-3 bg-sunken">
          <p className="text-[11px] font-semibold mb-2 text-tertiary">پیش‌فاکتورهای اخیر</p>
          <ul className="space-y-1.5">
            {rows.map(quote => <li key={quote.id}>
              <Link to={documentPagePath("quote", quote.id)} className="flex items-center gap-2 rounded-lg px-2 py-1.5 bg-[color-mix(in_oklab,var(--color-success-500)_10%,transparent)]">
                <span className="size-1.5 rounded-full shrink-0 bg-success-500" />
                <span className="text-[11px] font-medium truncate flex-1">#{number(quote.id)} · {quote.customer}</span>
                <span className="text-[9.5px] font-semibold shrink-0 text-success-600">{number(quote.total)} ریال</span>
              </Link>
            </li>)}
          </ul>
          {!rows.length && <p className="text-[11px] text-tertiary" role="status">{message}</p>}
        </div>
      </div>
    </section>
  );
}
