import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { DataTableLength, DataTablePagination } from "../../../components/data-table/DataTableControls";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Select from "../../../components/select/Select";
import { apiAssetUrl, apiRequest } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";
import { resolveProfileAvatar } from "../../../utils/profileAvatar";

type DefinitionValue = { id: string; name: string | null; color?: string | null; isActive?: boolean } | null;

type Customer = {
  id: string;
  fullName: string;
  email: string | null;
  mobile: string | null;
  phone?: string | null;
  loyaltyTier: string | null;
  loyaltyLevel?: string | null;
  purchasePower?: DefinitionValue;
  quoteCount?: number | string;
  quoteTotal?: number | string;
  createdAt?: string | null;
  avatar?: string | null;
};

type CustomerListResponse = {
  success: boolean;
  data: Customer[];
  meta: { page: number; limit: number; total: number; totalPages: number };
};

type CustomerTypeStat = { id: string; name: string; count: number; color: string | null; icon: string | null };
type CustomerFilter = { kind: "all" | "active" | "loyal" } | { kind: "type"; id: string };

type CustomerStats = {
  total: number;
  active: number;
  loyal: number;
  customerTypes: CustomerTypeStat[];
};

type CustomerStatsResponse = { success: boolean; data: CustomerStats };

const EMPTY_STATS: CustomerStats = {
  total: 0,
  active: 0,
  loyal: 0,
  customerTypes: [],
};

const fa = (value: number | string) => Number(value || 0).toLocaleString("fa-IR");
const money = (value: number | string) => `${fa(value)} ریال`;

const dateText = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "—";
  return date.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
};

const CustomerExplorer = () => {
  const resultsRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState<Customer[]>([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = useMemo<CustomerFilter>(() => {
    const kind = searchParams.get("filter");
    const id = searchParams.get("customerTypeId");
    return kind === "type" && id ? { kind: "type", id } : { kind: kind === "active" || kind === "loyal" ? kind : "all" };
  }, [searchParams]);
  const setFilter = (next: CustomerFilter) => {
    setSearchParams(previous => {
      const params = new URLSearchParams(previous);
      params.delete("filter"); params.delete("customerTypeId");
      if (next.kind !== "all") params.set("filter", next.kind);
      if (next.kind === "type") params.set("customerTypeId", next.id);
      return params;
    });
  };
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const filterKey = filter.kind === "type" ? filter.id : filter.kind;
  const [pageFilterKey, setPageFilterKey] = useState(filterKey);
  if (pageFilterKey !== filterKey) {
    setPageFilterKey(filterKey);
    setPage(1);
  }
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState<CustomerStats>(EMPTY_STATS);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatsLoading(true);
    setStatsError("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    apiRequest<CustomerStatsResponse>("/customers/stats", { signal: controller.signal })
      .then((response) => {
        if (cancelled) return;
        setStats({
          ...EMPTY_STATS,
          ...(response?.data || {}),
          customerTypes: Array.isArray(response?.data?.customerTypes) ? response.data.customerTypes : [],
        });
      })
      .catch((reason: unknown) => {
        if (!cancelled) setStatsError(controller.signal.aborted ? "دریافت آمار بیش از حد طول کشید؛ دوباره تلاش کنید." : reason instanceof Error ? reason.message : "دریافت آمار مشتریان ناموفق بود.");
      })
      .finally(() => {
        window.clearTimeout(timeout);
        if (!cancelled) setStatsLoading(false);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [retry]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    let timeout: number | undefined;
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError("");
      timeout = window.setTimeout(() => controller.abort(), 20000);
      apiRequest<CustomerListResponse>("/customers", {
        signal: controller.signal,
        query: {
        page,
        limit: pageSize,
        q: query.trim() || undefined,
        customerTypeId: filter.kind === "type" ? filter.id : undefined,
        status: filter.kind === "active" ? "active" : undefined,
        clubOnly: filter.kind === "loyal" ? "true" : undefined,
        },
      })
        .then((response) => {
          if (cancelled) return;
          setRows(Array.isArray(response?.data) ? response.data : []);
          setTotal(Number(response?.meta?.total || 0));
          setTotalPages(Math.max(1, Number(response?.meta?.totalPages || 1)));
        })
        .catch((reason: unknown) => {
          if (cancelled) return;
          setRows([]);
          setTotal(0);
          setError(controller.signal.aborted ? "دریافت مشتریان بیش از حد طول کشید؛ دوباره تلاش کنید." : reason instanceof Error ? reason.message : "دریافت مشتریان ناموفق بود.");
        })
        .finally(() => {
          window.clearTimeout(timeout);
          if (!cancelled) setLoading(false);
        });
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [query, filter, page, pageSize, retry]);

  const customers = useMemo(() => rows, [rows]);
  const typeOptions = useMemo(
    () => [
      { value: "all", label: "همه انواع مشتری" },
      ...stats.customerTypes
        .filter((tier) => String(tier.name || "").trim())
        .map((type) => ({ value: type.id, label: type.name })),
    ],
    [stats.customerTypes],
  );

  const statValue = (value: number) => (statsLoading ? "…" : statsError ? "—" : fa(value));
  const cards: { key: string; title: string; description: string; count: number; icon: string; color: string; filter: CustomerFilter }[] = [
    { key: "all", title: "کل مشتریان", description: "تمام مشتریان ثبت‌شده", count: stats.total, icon: "icon-users", color: "var(--color-neutral-500)", filter: { kind: "all" } },
    { key: "active", title: "مشتریان فعال", description: "مشتریان فعال CRM", count: stats.active, icon: "icon-user", color: "var(--color-success-500)", filter: { kind: "active" } },
    { key: "loyal", title: "مشتریان ثابت", description: "مشتریان عضو و وفادار", count: stats.loyal, icon: "icon-shield-check", color: "var(--color-info-500)", filter: { kind: "loyal" } },
    ...stats.customerTypes.map((type) => ({ key: "type:" + type.id, title: type.name, description: "مشتریان نوع " + type.name, count: type.count, icon: type.icon ? "icon-" + type.icon : "icon-users", color: type.color || "var(--color-neutral-500)", filter: { kind: "type", id: type.id } as CustomerFilter })),
  ];

  const selectCard = (nextFilter: CustomerFilter, showResults = false) => {
    setFilter(nextFilter);
    setPage(1);
    if (showResults) {
      window.requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <>
      <main dir="rtl" className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">مشتریان</h1>
          </div>
          <div className="flex flex-wrap gap-2">
          <button type="button" disabled={loading || statsLoading} onClick={() => setRetry(value => value + 1)} className="btn btn-outline !text-[12.5px]"><i aria-hidden="true" className="icon-refresh-cw text-[13px]" />به‌روزرسانی</button>
          <Link to={all_routes.customerAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            افزودن مشتری
          </Link>
          </div>
        </div>

        <section aria-label="فیلتر مشتریان بر اساس آمار" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-3">
          {cards.map((card) => {
            const selected = filter.kind === card.filter.kind && (filter.kind !== "type" || (card.filter.kind === "type" && filter.id === card.filter.id));
            return (
              <article key={card.key}
                className="surface-card is-interactive p-4 flex flex-col min-h-[175px] text-start"
                style={{ borderColor: selected ? card.color : undefined, boxShadow: selected ? "inset 0 0 0 1px " + card.color : undefined }}>
                <button type="button" aria-pressed={selected} aria-label={`فیلتر ${card.title}`}
                  aria-controls="customer-results"
                  className="w-full flex flex-1 flex-col items-start text-start focus-visible:outline-2 focus-visible:outline-offset-2 rounded-lg"
                  onClick={() => selectCard(card.filter)}>
                  <span className="grid place-items-center size-9 rounded-lg" style={{ background: "linear-gradient(155deg, " + card.color + ", color-mix(in srgb, " + card.color + " 80%, black))", color: "#fff" }}><i className={card.icon + " text-[16px]"} aria-hidden="true" /></span>
                  <span className="text-[11px] u-color-text-tertiary mt-3">{card.title}</span>
                  <span className="font-display font-extrabold text-[22px] leading-none mt-0.5">{statValue(card.count)}</span>
                </button>
                <div className="mt-auto pt-3 flex flex-nowrap items-center justify-between gap-2 min-w-0">
                  <span className="text-[11px] u-color-text-tertiary min-w-0 flex-1">{card.description}</span>
                  <button type="button" aria-label={`مشاهده ${card.title}`} aria-controls="customer-results"
                    className="btn btn-outline !py-1 !px-2 !text-[10.5px] shrink-0"
                    onClick={() => selectCard(card.filter, true)}>
                    <i className="icon-eye text-[11px]" aria-hidden="true" />
                    مشاهده
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        <div className="surface-card p-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative min-w-0 flex-1">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
                placeholder="جستجوی مشتریان…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>

            <div className="w-full sm:w-[220px] shrink-0">
              <Select
                aria-label="فیلتر نوع مشتری"
                options={typeOptions}
                value={filter.kind === "type" ? filter.id : "all"}
                onChange={(value) => {
                  setFilter(value && value !== "all" ? { kind: "type", id: value } : { kind: "all" });
                  setPage(1);
                }}
                isSearchable={false}
              />
            </div>
          </div>
        </div>

        {error || statsError ? <div role="alert" className="surface-card p-4 space-y-3 text-[12px] u-color-color-danger-600">{statsError ? <p>{statsError}</p> : null}{error ? <p>{error}</p> : null}<button type="button" className="btn btn-outline" onClick={() => setRetry(value => value + 1)}>تلاش دوباره</button></div> : null}

        {loading ? <div role="status" className="surface-card p-5 flex items-center gap-3"><i aria-hidden="true" className="icon-loader-circle animate-spin text-[20px]" /><span>در حال دریافت مشتریان از سرور…</span></div> : null}

        <div id="customer-results" aria-busy={loading} ref={resultsRef} aria-label="فهرست مشتریان فیلترشده" className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4 items-stretch scroll-mt-5">
          {customers.map((customer) => {
            const level = (customer.loyaltyTier || customer.loyaltyLevel || "").trim();

            const purchasePower = customer.purchasePower?.name || "ثبت نشده";
            const mobile = customer.mobile || customer.phone || "ثبت نشده";
            const email = customer.email?.trim() || "";
            const quoteCount = Number(customer.quoteCount || 0);
            const quoteTotal = Number(customer.quoteTotal || 0);
            const profileUrl = `${all_routes.customerProfile}/${customer.id}`;

            return (
              <article
                key={customer.id}
                className="surface-card min-w-0 overflow-hidden flex flex-col h-full transition-shadow hover:shadow-md"
              >
                <div className="p-4 flex items-center gap-3 u-border-bottom-1px-solid-border-subtle">
                  <ImageWithBasePath
                    src={resolveProfileAvatar(customer.avatar ? apiAssetUrl(customer.avatar) : null)}
                    alt={`${customer.fullName || "مشتری"} profile avatar`}
                    className="size-11 rounded-xl object-cover shrink-0 border border-[var(--border-subtle)] bg-[var(--surface-sunken)]"
                    loading="eager"
                  />

                  <div className="min-w-0 flex-1">
                    <span className="block text-[10.5px] u-color-text-tertiary mb-0.5">نام مشتری</span>
                    <Link
                      to={profileUrl}
                      className="block text-[14px] font-bold truncate hover:u-color-color-primary-600"
                      title={customer.fullName || "بدون نام"}
                    >
                      {customer.fullName || "بدون نام"}
                    </Link>
                  </div>

                  {level ? (
                    <div className="shrink-0 text-end">
                      <span className="block text-[10px] u-color-text-tertiary mb-1">سطح مشتری</span>
                      <span className="badge-soft badge-primary max-w-[130px] truncate" title={level}
>
                        {level}
                      </span>
                    </div>
                  ) : null}
                </div>

                <div className="grid grid-cols-3 gap-2 p-3 u-background-surface-sunken u-border-bottom-1px-solid-border-subtle">
                  <div className="min-w-0 rounded-lg px-2.5 py-2.5 text-center">
                    <span className="icon-chip is-neutral size-7 mx-auto mb-1.5">
                      <i className="icon-wallet text-[12px]" />
                    </span>
                    <p className="text-[10px] u-color-text-tertiary">قدرت خرید</p>
                    <p className="text-[11.5px] font-semibold mt-0.5 truncate" title={purchasePower}>
                      {purchasePower}
                    </p>
                  </div>

                  <div className="min-w-0 rounded-lg px-2.5 py-2.5 text-center border-x u-border-color-border-subtle">
                    <span className="icon-chip is-info size-7 mx-auto mb-1.5">
                      <i className="icon-file-text text-[12px]" />
                    </span>
                    <p className="text-[10px] u-color-text-tertiary">پیش‌فاکتور</p>
                    <p className="text-[11.5px] font-semibold mt-0.5">{fa(quoteCount)} مورد</p>
                  </div>

                  <div className="min-w-0 rounded-lg px-2.5 py-2.5 text-center">
                    <span className="icon-chip is-success size-7 mx-auto mb-1.5">
                      <i className="icon-banknote text-[12px]" />
                    </span>
                    <p className="text-[10px] u-color-text-tertiary">جمع پیش‌فاکتورها</p>
                    <p className="text-[11.5px] font-bold mt-0.5 truncate" title={money(quoteTotal)}>
                      {money(quoteTotal)}
                    </p>
                  </div>
                </div>

                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 flex-1">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="icon-chip is-neutral size-8 shrink-0">
                      <i className="icon-phone text-[13px]" />
                    </span>
                    <div className="min-w-0 flex-1 flex items-center justify-between gap-3">
                      <p className="text-[10.5px] u-color-text-tertiary shrink-0">موبایل</p>
                      <p
                        className="text-[12px] font-semibold truncate text-left min-w-0"
                        dir="ltr"
                        title={mobile}
                      >
                        {mobile}
                      </p>
                    </div>
                  </div>

                  {email ? (
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="icon-chip is-neutral size-8 shrink-0">
                        <i className="icon-mail text-[13px]" />
                      </span>
                      <div className="min-w-0 flex-1 flex items-center justify-between gap-3">
                        <p className="text-[10.5px] u-color-text-tertiary shrink-0">ایمیل</p>
                        <p
                          className="text-[12px] font-semibold truncate text-left min-w-0"
                          dir="ltr"
                          title={email}
                        >
                          {email}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="icon-chip is-neutral size-8 shrink-0">
                      <i className="icon-calendar text-[13px]" />
                    </span>
                    <div className="min-w-0 flex-1 flex items-center justify-between gap-3">
                      <p className="text-[10.5px] u-color-text-tertiary shrink-0">تاریخ ثبت</p>
                      <p
                        className="text-[12px] font-semibold truncate text-left min-w-0"
                        dir="ltr"
                        title={dateText(customer.createdAt)}
                      >
                        {dateText(customer.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 flex items-center gap-2 u-border-top-1px-solid-border-subtle">
                  <Link
                    to={profileUrl}
                    className="btn btn-outline !py-1.5 !px-3 !text-[11.5px] shrink-0"
                    aria-label={`مشاهده جزئیات ${customer.fullName || "مشتری"}`}
                  >
                    <i className="icon-eye text-[12px]" aria-hidden="true" />
                    مشاهده جزئیات
                  </Link>
                  <Link
                    to={`${all_routes.customerEdit}/${encodeURIComponent(customer.id)}`}
                    className="btn btn-outline !py-1.5 !px-3 !text-[11.5px] shrink-0"
                    aria-label={`ویرایش ${customer.fullName || "مشتری"}`}
                  >
                    <i className="icon-pencil text-[12px]" aria-hidden="true" />
                    ویرایش
                  </Link>
                </div>
              </article>
            );
          })}

          {!loading && customers.length === 0 && !error ? (
            <div className="surface-card p-6 text-center text-[12px] u-color-text-tertiary md:col-span-2 2xl:col-span-3">
              مشتری‌ای برای نمایش وجود ندارد.
            </div>
          ) : null}
        </div>

        <div className="surface-card p-3 flex flex-wrap items-center justify-between gap-3">
          <DataTableLength
            value={pageSize}
            onChange={(value) => {
              setPageSize(value);
              setPage(1);
            }}
          />
          <div className="flex items-center gap-3">
            <span className="text-[11px] u-color-text-tertiary">{total.toLocaleString("fa-IR")} رکورد</span>
            <DataTablePagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </div>
      </main>
    </>
  );
};

export default CustomerExplorer;
