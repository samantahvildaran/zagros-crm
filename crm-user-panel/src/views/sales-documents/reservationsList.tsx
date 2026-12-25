import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DataTableLength, DataTablePagination, DataTableSearch } from "../../components/data-table/DataTableControls";
import Select from "../../components/select/Select";
import { apiGet } from "../../core/api/apiClient";
import { all_routes } from "../../routes/all_routes";
import { documentPagePath } from "../../utils/salesDocumentDetails";
import { summarizeProductQuantities } from "../../utils/productQuantitySummary";
import { useSettlementMethods } from "../../hooks/useSettlementMethods";
import { settlementMethodLabel } from "../../utils/settlementMethodLabel";
import ReservationQuoteAction from "../../components/sales-document-details/ReservationQuoteAction";

type Reservation = {
  id: number;
  customerName: string;
  customerPhone?: string | null;
  reservationDate: string;
  total: number;
  settlementMethod: string;
  status: string;
  itemCount: number;
  items?: Array<{ quantity?: number; unit?: string | null; stockUnit?: string | null }>;
  createdAt: string;
  quoteId?: number | null;
};

type Page = { data: Reservation[]; total: number; page: number; limit: number; hasMore: boolean };

const statusMeta: Record<string, { label: string; badge: string }> = {
  draft: { label: "پیش‌نویس", badge: "badge-neutral" },
  pending_accounting: { label: "در انتظار حسابداری", badge: "badge-warning" },
  approved: { label: "تأیید شده", badge: "badge-success" },
  rejected: { label: "رد شده", badge: "badge-danger" },
  converted: { label: "تبدیل به پیش‌فاکتور", badge: "badge-info" },
};

const money = (v: number) => `${Number(v || 0).toLocaleString("fa-IR")} ریال`;
const dateText = (v: string) => {
  const d = new Date(v);
  return Number.isNaN(d.getTime())
    ? v || "—"
    : new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "short", day: "numeric" }).format(d);
};

export default function ReservationsList() {
  const { methods: settlementOptions } = useSettlementMethods();
  const [rows, setRows] = useState<Reservation[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError("");
      apiGet<Page>("/sales/reservations", {
        q: q.trim() || undefined,
        status: status === "all" ? undefined : status,
        page,
        limit: pageSize,
      })
        .then((result) => {
          if (!active) return;
          setRows(Array.isArray(result?.data) ? result.data : []);
          setTotal(Number(result?.total || 0));
        })
        .catch((reason: unknown) => {
          if (!active) return;
          setRows([]);
          setTotal(0);
          setError(reason instanceof Error ? reason.message : "دریافت رزروها ناموفق بود.");
        })
        .finally(() => active && setLoading(false));
    }, q.trim() ? 250 : 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [q, status, page, pageSize]);

  // Admin approvals can happen while the user is viewing this list.
  // Refresh quietly; preserve search, filters, pagination and table position.
  const hasPendingReservations = rows.some(row => ["pending", "pending_accounting"].includes(row.status));
  useEffect(() => {
    let active = true;
    let fetching = false;
    const refresh = async () => {
      if (!active || fetching || document.hidden) return;
      fetching = true;
      try {
        const result = await apiGet<Page>("/sales/reservations", {
          q: q.trim() || undefined,
          status: status === "all" ? undefined : status,
          page,
          limit: pageSize,
        });
        if (active) {
          setRows(Array.isArray(result?.data) ? result.data : []);
          setTotal(Number(result?.total || 0));
        }
      } catch {
        // Keep the current list visible if this background check fails.
      } finally {
        fetching = false;
      }
    };
    const onFocus = () => { void refresh(); };
    window.addEventListener("focus", onFocus);
    const timer = hasPendingReservations ? window.setInterval(() => { void refresh(); }, 20000) : null;
    return () => {
      active = false;
      window.removeEventListener("focus", onFocus);
      if (timer !== null) window.clearInterval(timer);
    };
  }, [q, status, page, pageSize, hasPendingReservations]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const stats = useMemo(
    () => ({
      draft: rows.filter((r) => r.status === "draft").length,
      pending: rows.filter((r) => r.status === "pending_accounting").length,
      approved: rows.filter((r) => r.status === "approved").length,
      converted: rows.filter((r) => r.status === "converted").length,
    }),
    [rows],
  );

  return (
    <main dir="rtl" className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[21px]">رزرو کالا</h1>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">
            {loading ? "در حال دریافت رزروها…" : `${total.toLocaleString("fa-IR")} رزرو ثبت‌شده`}
          </p>
        </div>
        <Link to={all_routes.reservationAdd} className="btn btn-primary !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          ایجاد رزرو
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          ["پیش‌نویس", stats.draft, "icon-file-text"],
          ["در انتظار حسابداری", stats.pending, "icon-clock-3"],
          ["تأیید شده", stats.approved, "icon-circle-check"],
          ["تبدیل‌شده", stats.converted, "icon-receipt"],
        ].map(([label, value, icon]) => (
          <div key={String(label)} className="surface-card p-4">
            <i className={`${icon} text-[15px] u-color-color-primary-600`} />
            <p className="font-display font-bold text-[20px] mt-2">{Number(value).toLocaleString("fa-IR")}</p>
            <p className="text-[11.5px] u-color-text-tertiary">{label} در این صفحه</p>
          </div>
        ))}
      </div>

      <div className="surface-card p-3">
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(280px,1fr)_220px] gap-2.5 items-center">
          <DataTableSearch
            value={q}
            onChange={(value) => { setQ(value); setPage(1); }}
            placeholder="نام مشتری، موبایل یا شماره رزرو..."
            className="w-full"
          />
          <Select
            inputId="reservation-status"
            options={[{ value: "all", label: "همه وضعیت‌ها" }, ...Object.entries(statusMeta).map(([value, m]) => ({ value, label: m.label }))]}
            value={status}
            onChange={(value) => { setStatus(value || "all"); setPage(1); }}
            isSearchable={false}
            className="w-full min-w-0"
          />
        </div>
      </div>

      {error ? <div className="surface-card p-4 text-[12.5px] u-color-color-danger-600">{error}</div> : null}

      <section className="surface-card !p-3.5 overflow-hidden">
        <h2 className="font-display font-bold text-[15px] pb-3">لیست رزروها</h2>
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[980px]">
            <thead>
              <tr><th>رزرو</th><th>مشتری</th><th>تاریخ</th><th>مقدار کالا</th><th>مبلغ</th><th>تسویه</th><th>وضعیت</th><th>پیش‌فاکتور</th><th>جزئیات</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const meta = statusMeta[row.status] || { label: row.status, badge: "badge-neutral" };
                return (
                  <tr key={row.id}>
                    <td className="font-semibold u-color-color-primary-600">{row.id.toLocaleString("fa-IR")}</td>
                    <td><span className="block font-medium">{row.customerName || "—"}</span><span className="text-[10.5px] u-color-text-tertiary" dir="ltr">{row.customerPhone || ""}</span></td>
                    <td>{dateText(row.reservationDate)}</td>
                    <td>{summarizeProductQuantities(row.items).value}</td>
                    <td className="font-semibold">{money(row.total)}</td>
                    <td>{settlementMethodLabel(row.settlementMethod, settlementOptions)}</td>
                    <td><span className={`badge-soft ${meta.badge}`}>{meta.label}</span></td>
                    <td>{row.quoteId ? <Link to={`/quotation-details/${row.quoteId}`} className="u-color-color-primary-600">{row.quoteId.toLocaleString("fa-IR")}</Link> : row.status === "approved" ? <ReservationQuoteAction id={row.id} status={row.status} /> : "—"}</td>
                    <td><Link to={documentPagePath("reservation", row.id)} className="btn btn-outline !text-[11.5px] whitespace-nowrap" aria-label={`مشاهده جزئیات رزرو ${row.id}`}><i aria-hidden="true" className="icon-eye text-[13px]" />مشاهده جزئیات</Link></td>
                  </tr>
                );
              })}
              {!loading && !rows.length ? <tr><td colSpan={9} className="py-12 text-center u-color-text-tertiary">رزروی برای نمایش وجود ندارد.</td></tr> : null}
            </tbody>
          </table>
        </div>
        <div className="pt-3 mt-3 border-t u-border-color-border-subtle flex flex-wrap items-center justify-between gap-3">
          <DataTableLength value={pageSize} onChange={(value) => { setPageSize(value); setPage(1); }} />
          <DataTablePagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </section>
    </main>
  );
}
