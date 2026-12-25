import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import { apiGet } from "../../../core/api/apiClient";
import { useSettlementMethods } from "../../../hooks/useSettlementMethods";
import { useDataTable } from "../../../hooks/useDataTable";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { provinceNameFor, provinceOptions } from "../../../utils/json/iranLocations";
import { documentPagePath } from "../../../utils/salesDocumentDetails";
import QuoteActions from "../../../components/sales-document-details/QuoteActions";
import { canReviseQuote, quoteArchiveListError } from "../../../utils/quoteWorkflow";
import {
  COLUMNS,
  type ApiSalesQuote,
  type CustomerInvoiceRow,
  invoiceCellText,
  mapQuoteToInvoiceRow,
} from "./customerInvoicesData";

type QuotesPage = {
  data: ApiSalesQuote[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
};

type DefinitionsResponse = {
  success?: boolean;
  data?: {
    loyaltyTiers?: Array<{ id: string; name: string | null }>;
  };
};

const initials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "؟";
  return `${parts[0]?.[0] || ""}${parts[1]?.[0] || ""}`.slice(0, 2);
};

const MANAGED_COLUMNS = COLUMNS.map(key => ({ key, label: key }));

const CustomerInvoices = ({ archived = false }: { archived?: boolean }) => {
  const [quotes, setQuotes] = useState<ApiSalesQuote[]>([]);
  const { methods: settlementOptions } = useSettlementMethods();
  const rows = useMemo(() => quotes.map(quote => mapQuoteToInvoiceRow(quote, settlementOptions)), [quotes, settlementOptions]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [province, setProvince] = useState<string | null>(null);
  const [customerGroup, setCustomerGroup] = useState<string | null>(null);
  const [customerGroups, setCustomerGroups] = useState<Array<{ value: string; label: string }>>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [total, setTotal] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const columns = useManagedColumns(MANAGED_COLUMNS);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    apiGet<DefinitionsResponse>("/customers/definitions")
      .then((response) => {
        if (!active) return;
        const options = (response?.data?.loyaltyTiers || [])
          .map((item) => String(item?.name || "").trim())
          .filter(Boolean)
          .map((name) => ({ value: name, label: name }));
        setCustomerGroups(options);
      })
      .catch(() => active && setCustomerGroups([]));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    apiGet<QuotesPage>("/sales/quotes", {
      archived: archived ? "true" : "false",
      q: debouncedSearch || undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      province: province ? provinceNameFor(province) || undefined : undefined,
      customerGroup: customerGroup || undefined,
      page,
      limit: pageSize,
    })
      .then((response) => {
        if (cancelled) return;
        const quotes = Array.isArray(response?.data) ? response.data : [];
        const archiveError = quoteArchiveListError(quotes, archived);
        if (archiveError) throw new Error(archiveError);
        setQuotes(quotes);
        setTotal(Number(response?.total || 0));
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setQuotes([]);
        setTotal(0);
        setError(reason instanceof Error ? reason.message : "دریافت پیش‌فاکتورها ناموفق بود.");
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [archived, debouncedSearch, dateFrom, dateTo, province, customerGroup, page, pageSize, refresh]);

  const table = useDataTable(rows, {
    cellText: invoiceCellText,
    rowText: (invoice) => [
      invoice.id,
      invoice.customer,
      invoice.customerPhone,
      invoice.quoteDate,
      invoice.amount,
      invoice.payment,
      invoice.status,
      invoice.items,
    ].join("\n"),
    sortValue: (invoice, column) => {
      if (column === 5) return invoice.amountValue;
      if (column === 8) return invoice.itemCount;
      return undefined;
    },
    pageSize: 50,
  });

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  usePrelineDropdowns(table.rows.map((invoice) => invoice.id).join());

  const groupOptions = useMemo(
    () => [{ value: "all", label: "همه گروه‌های مشتریان" }, ...customerGroups],
    [customerGroups],
  );
  const provinceFilterOptions = useMemo(
    () => [{ value: "all", label: "همه استان‌ها" }, ...provinceOptions],
    [],
  );

  const renderCell = (invoice: CustomerInvoiceRow, column: typeof COLUMNS[number]) => {
    if (column === "مشتری") return <td key={column}>
      <span className="flex items-center gap-2">
        <span className="size-7 rounded-full grid place-items-center text-[10px] font-bold u-background-surface-sunken u-color-color-primary-700">{initials(invoice.customer)}</span>
        <span className="min-w-0"><span className="block truncate">{invoice.customer}</span><span className="block text-[10.5px] u-color-text-tertiary" dir="ltr">{invoice.customerPhone}</span></span>
      </span>
    </td>;
    if (column === "وضعیت") return <td key={column}><span className={`badge-soft ${invoice.badge}`}>{invoice.status}</span></td>;
    if (column === "پیش‌فاکتور") return <td key={column} className="font-semibold"><span className="u-color-color-primary-600">{invoice.id}</span></td>;
    return <td key={column} className={column === "مبلغ" ? "font-semibold" : "u-color-text-tertiary"}>{invoiceCellText(invoice, COLUMNS.indexOf(column) + 2)}</td>;
  };

  return (
    <main dir="rtl" className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[21px]">{archived ? "بایگانی پیش‌فاکتورها" : "پیش‌فاکتورهای مشتریان"}</h1>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">
            {loading ? "در حال دریافت پیش‌فاکتورها…" : `${total.toLocaleString("fa-IR")} پیش‌فاکتور ثبت‌شده`}
          </p>
        </div>
        {archived ? <Link to={all_routes.customerInvoices} className="btn btn-outline !text-[12.5px]"><i className="icon-arrow-right text-[13px]" />پیش‌فاکتورهای فعال</Link> : <Link to={all_routes.quotationAdd} className="btn btn-primary !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          ایجاد پیش‌فاکتور
        </Link>}
      </div>

      <div className="surface-card p-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[minmax(280px,1.35fr)_180px_180px_180px_210px] gap-2.5 items-center">
          <DataTableSearch
            value={search}
            onChange={(value) => { setSearch(value); setPage(1); }}
            placeholder="نام مشتری یا شماره همراه..."
            className="w-full"
          />
          <DatePicker
            value={dateFrom || null}
            dateFormat="Y-m-d"
            onChange={(_dates, value) => { setDateFrom(value); setPage(1); }}
            placeholder="از تاریخ"
            className="w-full field-control !h-[38px]"
          />
          <DatePicker
            value={dateTo || null}
            dateFormat="Y-m-d"
            minDate={dateFrom || undefined}
            onChange={(_dates, value) => { setDateTo(value); setPage(1); }}
            placeholder="تا تاریخ"
            className="w-full field-control !h-[38px]"
          />
          <Select
            inputId="quote-province-filter"
            options={provinceFilterOptions}
            value={province || "all"}
            onChange={(value) => { setProvince(value && value !== "all" ? value : null); setPage(1); }}
            isSearchable
            className="w-full min-w-0"
          />
          <Select
            inputId="quote-customer-group-filter"
            options={groupOptions}
            value={customerGroup || "all"}
            onChange={(value) => { setCustomerGroup(value && value !== "all" ? value : null); setPage(1); }}
            isSearchable
            className="w-full min-w-0"
          />
        </div>
      </div>

      {error ? <div className="surface-card p-4 text-[12.5px] u-color-color-danger-600">{error}</div> : null}

      <div className="surface-card !p-3.5 overflow-hidden">
        <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
          <h2 className="text-[15px] font-display font-bold">{archived ? "پیش‌فاکتورهای بایگانی‌شده" : "لیست پیش‌فاکتورها"}</h2>
          <div className="hs-dropdown [--auto-close:outside] relative">
            <button type="button" className="hs-dropdown-toggle btn btn-outline !text-[12.5px]" aria-haspopup="menu" aria-expanded="false">
              <i className="icon-columns-3 text-[13px]" />
              ستون‌ها
            </button>
            <div className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration w-56 surface-card !p-2 z-50" role="menu" aria-orientation="vertical">
              <p className="px-2 py-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">مدیریت ستون‌ها</p>
              <ManageColumnsList manager={columns} />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto scroll-thin">
          <table className="datatable data-table customer-invoices-table w-full min-w-[1080px]">
            <thead>
              <tr>
                {columns.visible.map((column) => (
                  <DataTableTh key={column} column={COLUMNS.indexOf(column) + 2} sort={table.sort} onSort={table.toggleSort}>
                    {column}
                  </DataTableTh>
                ))}
                <th className="no-sort" scope="col">جزئیات</th>
              </tr>
            </thead>
            <tbody>
              {table.rows.map((invoice) => (
                <tr key={invoice.id}>
                  {columns.visible.map(column => renderCell(invoice, column))}
                  <td>
                    <div className="flex items-center gap-2">
                    <Link to={documentPagePath("quote", invoice.rawId)} className="btn btn-outline !text-[11.5px] whitespace-nowrap" aria-label={`مشاهده جزئیات پیش‌فاکتور ${invoice.rawId}`}><i aria-hidden="true" className="icon-eye text-[13px]" />مشاهده جزئیات</Link>
                    {invoice.customerId || invoice.archivedAt || invoice.canArchive || canReviseQuote(invoice.statusKey) ? <div className="hs-dropdown [--placement:bottom-end] relative">
                      <button type="button" className="hs-dropdown-toggle header-icon-btn !size-8" aria-haspopup="menu" aria-expanded="false" aria-label="گزینه‌های بیشتر">
                        <i className="icon-more-vertical text-[15px]" />
                      </button>
                      <div className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50" role="menu" aria-orientation="vertical">
                        <QuoteActions menu id={invoice.rawId} status={invoice.statusKey} archivedAt={invoice.archivedAt} canArchive={invoice.canArchive} onError={setError} onDeleted={() => { setPage(1); setRefresh(value => value + 1); }} />
                        {invoice.customerId ? (
                          <Link to={`${all_routes.customerProfile}/${invoice.customerId}`} className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]">
                            <i className="icon-user text-[13px]" />
                            مشاهده مشتری
                          </Link>
                        ) : null}
                      </div>
                    </div> : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {loading ? <div className="py-10 text-center text-[12.5px] u-color-text-tertiary">در حال دریافت پیش‌فاکتورها…</div> : null}
        {!loading && !error && total === 0 ? (
          <div className="p-10 flex flex-col items-center text-center">
            <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken"><i className="icon-inbox text-[24px] u-color-text-tertiary" /></span>
            <h3 className="font-display font-bold text-[15px]">پیش‌فاکتوری پیدا نشد</h3>
            <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">جستجو یا فیلترها را تغییر دهید.</p>
          </div>
        ) : null}

        <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
          <div className="sm:col-span-6 col-span-12"><div className="flex justify-center sm:block"><DataTableLength value={pageSize} onChange={(value) => { setPageSize(value); setPage(1); }} /></div></div>
          <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center"><DataTablePagination page={page} totalPages={totalPages} onChange={setPage} /></div>
        </div>
      </div>
    </main>
  );
};

export const ArchivedCustomerInvoices = () => <CustomerInvoices archived />;

export default CustomerInvoices;
