import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DataTableLength, DataTablePagination, DataTableSearch } from "../../components/data-table/DataTableControls";
import Select from "../../components/select/Select";
import { apiGet } from "../../core/api/apiClient";
import { all_routes } from "../../routes/all_routes";
import { documentPagePath } from "../../utils/salesDocumentDetails";
import { useSettlementMethods } from "../../hooks/useSettlementMethods";
import { settlementMethodLabel } from "../../utils/settlementMethodLabel";
import { summarizeProductQuantities } from "../../utils/productQuantitySummary";

type RequestRow = {
  id: number;
  customerName: string;
  factory: string;
  purchaseType: string;
  province: string;
  city: string;
  vehicleType: string;
  items: Array<{ quantity?: number; unit?: string | null; stockUnit?: string | null }>;
  status: string;
  proformaId: number | null;
  createdAt: string;
};

type RequestPage = {
  data: RequestRow[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
};

const meta: Record<string, { label: string; badge: string }> = {
  pending: { label: "در انتظار بررسی", badge: "badge-warning" },
  approved: { label: "تأیید شده", badge: "badge-success" },
  rejected: { label: "رد شده", badge: "badge-danger" },
  proforma: { label: "تبدیل به پیش‌فاکتور", badge: "badge-info" },
};

const dateText = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "short", day: "numeric" }).format(date);
};

export default function ProductRequestsList() {
  const { methods: settlementOptions } = useSettlementMethods();
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError("");
      apiGet<RequestPage>("/product-requests", {
        search: q.trim() || undefined,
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
          setError(reason instanceof Error ? reason.message : "دریافت درخواست‌های کالا ناموفق بود.");
        })
        .finally(() => active && setLoading(false));
    }, q.trim() ? 250 : 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [q, status, page, pageSize]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const stats = useMemo(
    () => ({
      pending: rows.filter((r) => r.status === "pending").length,
      approved: rows.filter((r) => r.status === "approved").length,
      rejected: rows.filter((r) => r.status === "rejected").length,
      proforma: rows.filter((r) => r.status === "proforma").length,
    }),
    [rows],
  );

  return (
    <main dir="rtl" className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[21px]">درخواست کالا</h1>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">
            {loading ? "در حال دریافت درخواست‌ها…" : `${total.toLocaleString("fa-IR")} درخواست`}
          </p>
        </div>
        <Link to={all_routes.productRequestAdd} className="btn btn-primary !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          ایجاد درخواست
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          ["در انتظار", stats.pending, "icon-clock-3"],
          ["تأیید شده", stats.approved, "icon-circle-check"],
          ["رد شده", stats.rejected, "icon-circle-x"],
          ["پیش‌فاکتور شده", stats.proforma, "icon-receipt"],
        ].map(([label, value, icon]) => (
          <div className="surface-card p-4" key={String(label)}>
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
            placeholder="جستجوی درخواست..."
            className="w-full"
          />
          <Select
            inputId="request-status"
            options={[{ value: "all", label: "همه وضعیت‌ها" }, ...Object.entries(meta).map(([value, item]) => ({ value, label: item.label }))]}
            value={status}
            onChange={(value) => { setStatus(value || "all"); setPage(1); }}
            isSearchable={false}
            className="w-full min-w-0"
          />
        </div>
      </div>

      {error ? <div className="surface-card p-4 text-[12.5px] u-color-color-danger-600">{error}</div> : null}

      <section className="surface-card !p-3.5 overflow-hidden">
        <h2 className="font-display font-bold text-[15px] pb-3">لیست درخواست‌ها</h2>
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[1000px]">
            <thead><tr><th>درخواست</th><th>مشتری</th><th>کارخانه</th><th>مقصد</th><th>روش تسویه</th><th>مقدار کالا</th><th>وضعیت</th><th>تاریخ</th><th>پیش‌فاکتور</th><th>جزئیات</th></tr></thead>
            <tbody>
              {rows.map((row) => {
                const statusInfo = meta[row.status] || { label: row.status, badge: "badge-neutral" };
                return (
                  <tr key={row.id}>
                    <td className="font-semibold u-color-color-primary-600">{row.id.toLocaleString("fa-IR")}</td>
                    <td>{row.customerName || "—"}</td>
                    <td>{row.factory || "—"}</td>
                    <td>{[row.province, row.city].filter(Boolean).join("، ") || "—"}</td>
                    <td>{settlementMethodLabel(row.purchaseType, settlementOptions)}</td>
                    <td>{summarizeProductQuantities(row.items).value}</td>
                    <td><span className={`badge-soft ${statusInfo.badge}`}>{statusInfo.label}</span></td>
                    <td>{dateText(row.createdAt)}</td>
                    <td>{row.proformaId ? <Link to={`/quotation-details/${row.proformaId}`} className="u-color-color-primary-600">{row.proformaId.toLocaleString("fa-IR")}</Link> : row.status === "approved" ? <Link to={`/quotation-add?requestId=${row.id}`} className="btn btn-primary btn-sm !text-[11.5px]">ایجاد پیش‌فاکتور</Link> : "—"}</td>
                    <td><Link to={documentPagePath("request", row.id)} className="btn btn-outline !text-[11.5px] whitespace-nowrap" aria-label={`مشاهده جزئیات درخواست کالا ${row.id}`}><i aria-hidden="true" className="icon-eye text-[13px]" />مشاهده جزئیات</Link></td>
                  </tr>
                );
              })}
              {!loading && !rows.length ? <tr><td colSpan={10} className="py-12 text-center u-color-text-tertiary">درخواستی برای نمایش وجود ندارد.</td></tr> : null}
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
