import { useEffect, useMemo, useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Modal from "../../../components/modal/Modal";
import { apiGet } from "../../../core/api/apiClient";

type ShippingCompany = {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  responsiblePerson: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  loadingCount: number;
  completedLoadingCount: number;
  openLoadingCount: number;
  totalMeterage: number;
  totalFreightAmount: number;
  destinationCount: number;
  lastLoadingAt: string | null;
  lastDestination: string | null;
};

type ShippingCompaniesResponse = {
  summary: {
    total: number;
    active: number;
    used: number;
    completedLoadings: number;
    totalMeterage: number;
    totalFreightAmount: number;
  };
  companies: ShippingCompany[];
};

const EMPTY_RESPONSE: ShippingCompaniesResponse = {
  summary: {
    total: 0,
    active: 0,
    used: 0,
    completedLoadings: 0,
    totalMeterage: 0,
    totalFreightAmount: 0,
  },
  companies: [],
};

const numberFa = (value: number) => Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits: 2 });
const money = (value: number) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
const dateText = (value: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });
};
const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

const ShippingCompanies = () => {
  const [response, setResponse] = useState<ShippingCompaniesResponse>(EMPTY_RESPONSE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ShippingCompany | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    apiGet<ShippingCompaniesResponse>("/panel/shipping-companies")
      .then((data) => {
        if (!active) return;
        setResponse({
          summary: {
            total: Number(data?.summary?.total || 0),
            active: Number(data?.summary?.active || 0),
            used: Number(data?.summary?.used || 0),
            completedLoadings: Number(data?.summary?.completedLoadings || 0),
            totalMeterage: Number(data?.summary?.totalMeterage || 0),
            totalFreightAmount: Number(data?.summary?.totalFreightAmount || 0),
          },
          companies: Array.isArray(data?.companies) ? data.companies : [],
        });
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setResponse(EMPTY_RESPONSE);
        setError(reason instanceof Error ? reason.message : "دریافت شرکت‌های باربری از سرور ناموفق بود.");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fa-IR");
    if (!normalized) return response.companies;

    return response.companies.filter((company) =>
      [company.name, company.address, company.phone, company.responsiblePerson, company.lastDestination]
        .filter(Boolean)
        .some((value) => String(value).toLocaleLowerCase("fa-IR").includes(normalized)),
    );
  }, [query, response.companies]);

  const stats = [
    { label: "شرکت‌های ثبت‌شده", value: numberFa(response.summary.total), icon: "icon-building-2" },
    { label: "شرکت‌های فعال", value: numberFa(response.summary.active), icon: "icon-check-circle-2" },
    { label: "شرکت‌های استفاده‌شده", value: numberFa(response.summary.used), icon: "icon-truck" },
    { label: "بارگیری نهایی", value: numberFa(response.summary.completedLoadings), icon: "icon-package-check" },
    { label: "متراژ ارسال‌شده", value: `${numberFa(response.summary.totalMeterage)} متر`, icon: "icon-ruler" },
    { label: "مجموع کرایه", value: money(response.summary.totalFreightAmount), icon: "icon-banknote" },
  ];

  return (
    <>
      <Breadcrumb title="شرکت‌های باربری" />
      <main dir="rtl" className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">شرکت‌های باربری</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              شرکت‌های واقعی تعریف‌شده برای بارگیری و آمار استفاده از آن‌ها
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setReloadKey((value) => value + 1)}
          >
            <i className="icon-refresh-cw text-[13px]" />
            بروزرسانی
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {stats.map((item) => (
            <div key={item.label} className="surface-card p-3.5 min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-primary size-9 shrink-0">
                  <i className={`${item.icon} text-[14px]`} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] u-color-text-tertiary truncate">{item.label}</p>
                  <p className="text-[13px] font-bold mt-0.5 truncate">{loading ? "..." : item.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="surface-card p-3">
          <label className="relative block max-w-sm">
            <i className="icon-search absolute start-3 top-1/2 -translate-y-1/2 text-[13px] u-color-text-tertiary" />
            <input
              type="search"
              className="form-control !ps-9"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جستجو در شرکت‌های باربری..."
              aria-label="جستجو در شرکت‌های باربری"
            />
          </label>
        </div>

        {error ? (
          <div className="surface-card p-4 flex items-center justify-between gap-3 u-color-color-danger-600">
            <span className="text-[12.5px]">{error}</span>
            <button
              type="button"
              className="btn btn-outline !text-[11.5px] !py-1.5"
              onClick={() => setReloadKey((value) => value + 1)}
            >
              تلاش مجدد
            </button>
          </div>
        ) : null}

        {!loading && !error && visible.length === 0 ? (
          <div className="surface-card p-8 text-center">
            <span className="icon-chip is-neutral size-11 mx-auto">
              <i className="icon-truck text-[18px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">شرکت باربری برای نمایش وجود ندارد</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              این صفحه مستقیماً از جدول شرکت‌های باربری مورد استفاده در بارگیری‌ها خوانده می‌شود.
            </p>
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
          {visible.map((company) => (
            <article key={company.id} className="surface-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="icon-chip is-primary size-10 shrink-0">
                    <i className="icon-truck text-[16px]" />
                  </span>
                  <div className="min-w-0">
                    <button
                      type="button"
                      className="block max-w-full truncate text-start text-[13.5px] font-display font-bold u-color-color-primary-600"
                      onClick={() => setSelected(company)}
                    >
                      {company.name}
                    </button>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`badge-soft ${company.isActive ? "badge-success" : "badge-neutral"}`}>
                        {company.isActive ? "فعال" : "غیرفعال"}
                      </span>
                      {company.loadingCount > 0 ? (
                        <span className="badge-soft badge-info">{numberFa(company.loadingCount)} بارگیری</span>
                      ) : null}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-8 shrink-0"
                  aria-label="مشاهده جزئیات شرکت باربری"
                  onClick={() => setSelected(company)}
                >
                  <i className="icon-eye text-[14px]" />
                </button>
              </div>

              <div className="space-y-2 mt-4 pt-4 border-t text-[12px] u-border-color-border-subtle u-color-text-tertiary">
                <p className="flex items-center gap-2 min-w-0">
                  <i className="icon-user text-[12px] shrink-0" />
                  <span className="truncate">{company.responsiblePerson || "شخص مسئول ثبت نشده"}</span>
                </p>
                <p className="flex items-center gap-2 min-w-0">
                  <i className="icon-phone text-[12px] shrink-0" />
                  {company.phone ? (
                    <a href={telHref(company.phone)} className="truncate" dir="ltr">{company.phone}</a>
                  ) : (
                    <span className="truncate">تلفن ثبت نشده</span>
                  )}
                </p>
                <p className="flex items-center gap-2 min-w-0">
                  <i className="icon-map-pin text-[12px] shrink-0" />
                  <span className="truncate">{company.address || "آدرس ثبت نشده"}</span>
                </p>
              </div>

              <div className="mt-4 pt-4 border-t u-border-color-border-subtle">
                <span className="text-[10.5px] u-color-text-tertiary">
                  آخرین بارگیری: {dateText(company.lastLoadingAt)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        labelledBy="shipping-company-detail-title"
        dialogClassName="!max-w-[500px] p-5"
      >
        {selected ? (
          <>
            <div className="flex items-start justify-between gap-3 mb-5" dir="rtl">
              <div className="flex items-center gap-3 min-w-0">
                <span className="icon-chip is-primary size-11 shrink-0">
                  <i className="icon-truck text-[18px]" />
                </span>
                <div className="min-w-0">
                  <h2 id="shipping-company-detail-title" className="font-display font-bold text-[16px] truncate">
                    {selected.name}
                  </h2>
                  <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                    شرکت باربری متصل به فرآیند بارگیری
                  </p>
                </div>
              </div>
              <button type="button" className="header-icon-btn !size-8" onClick={() => setSelected(null)} aria-label="بستن">
                <i className="icon-x text-[14px]" />
              </button>
            </div>

            <div dir="rtl" className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg border p-3 u-border-color-border-subtle">
                <p className="text-[10.5px] u-color-text-tertiary">کل بارگیری‌ها</p>
                <p className="text-[14px] font-bold mt-1">{numberFa(selected.loadingCount)}</p>
              </div>
              <div className="rounded-lg border p-3 u-border-color-border-subtle">
                <p className="text-[10.5px] u-color-text-tertiary">بارگیری نهایی</p>
                <p className="text-[14px] font-bold mt-1">{numberFa(selected.completedLoadingCount)}</p>
              </div>
              <div className="rounded-lg border p-3 u-border-color-border-subtle">
                <p className="text-[10.5px] u-color-text-tertiary">متراژ ارسال‌شده</p>
                <p className="text-[14px] font-bold mt-1">{numberFa(selected.totalMeterage)} متر</p>
              </div>
              <div className="rounded-lg border p-3 u-border-color-border-subtle">
                <p className="text-[10.5px] u-color-text-tertiary">تعداد مقصد</p>
                <p className="text-[14px] font-bold mt-1">{numberFa(selected.destinationCount)}</p>
              </div>
            </div>

            <dl dir="rtl" className="space-y-3 text-[12px]">
              <div className="flex items-start justify-between gap-4 border-b pb-3 u-border-color-border-subtle">
                <dt className="u-color-text-tertiary">وضعیت</dt>
                <dd className="font-semibold">{selected.isActive ? "فعال" : "غیرفعال"}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b pb-3 u-border-color-border-subtle">
                <dt className="u-color-text-tertiary">شخص مسئول</dt>
                <dd className="font-semibold text-left">{selected.responsiblePerson || "—"}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b pb-3 u-border-color-border-subtle">
                <dt className="u-color-text-tertiary">تلفن</dt>
                <dd className="font-semibold" dir="ltr">{selected.phone || "—"}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b pb-3 u-border-color-border-subtle">
                <dt className="u-color-text-tertiary">آدرس</dt>
                <dd className="font-semibold text-left max-w-[300px]">{selected.address || "—"}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b pb-3 u-border-color-border-subtle">
                <dt className="u-color-text-tertiary">بارگیری باز</dt>
                <dd className="font-semibold">{numberFa(selected.openLoadingCount)}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b pb-3 u-border-color-border-subtle">
                <dt className="u-color-text-tertiary">مجموع کرایه نهایی</dt>
                <dd className="font-semibold">{money(selected.totalFreightAmount)}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b pb-3 u-border-color-border-subtle">
                <dt className="u-color-text-tertiary">آخرین مقصد</dt>
                <dd className="font-semibold text-left">{selected.lastDestination || "—"}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="u-color-text-tertiary">آخرین بارگیری</dt>
                <dd className="font-semibold">{dateText(selected.lastLoadingAt)}</dd>
              </div>
            </dl>
          </>
        ) : null}
      </Modal>
    </>
  );
};

export default ShippingCompanies;
