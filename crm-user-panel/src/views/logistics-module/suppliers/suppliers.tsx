import { useEffect, useMemo, useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Modal from "../../../components/modal/Modal";
import { DataTableSearch } from "../../../components/data-table/DataTableControls";
import Select from "../../../components/select/Select";
import { apiAssetUrl, apiGet } from "../../../core/api/apiClient";

type ApiSupplier = {
  id: number;
  name: string;
  logoUrl: string | null;
  country: string | null;
  category: string;
  rating: number | null;
  orders: number;
  spend: number;
  status: "active" | "inactive" | string;
  preferred: boolean;
  onTime: number | null;
  phone: string | null;
  email: string | null;
  terms: string | null;
  share: number;
  productCount: number;
};

type SuppliersResponse = {
  total: number;
  totalSpend: number;
  suppliers: ApiSupplier[];
};

const EMPTY_RESPONSE: SuppliersResponse = { total: 0, totalSpend: 0, suppliers: [] };
const CARD_TONES = [
  { strip: "u-background-color-primary-500", chip: "is-primary" },
  { strip: "u-background-color-info-500", chip: "is-info" },
  { strip: "u-background-color-success-500", chip: "is-success" },
  { strip: "u-background-color-warning-500", chip: "is-warning" },
  { strip: "u-background-color-accent-500", chip: "is-accent" },
];

const money = (value: number) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
const numberFa = (value: number) => Number(value || 0).toLocaleString("fa-IR");
const percentFa = (value: number) => Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits: 1 });
const PercentValue = ({ value }: { value: number }) => (
  <span className="inline-flex items-baseline gap-[1px] whitespace-nowrap" dir="ltr">
    <span aria-hidden="true">٪</span>
    <span>{percentFa(value)}</span>
  </span>
);
const statusMeta = (supplier: ApiSupplier) => {
  if (supplier.preferred) return { label: "ترجیحی", badge: "badge-primary" };
  if (supplier.status === "active") return { label: "فعال", badge: "badge-success" };
  return { label: "غیرفعال", badge: "badge-neutral" };
};

const Suppliers = () => {
  const [response, setResponse] = useState<SuppliersResponse>(EMPTY_RESPONSE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ApiSupplier | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    apiGet<SuppliersResponse>("/panel/suppliers")
      .then((data) => {
        if (!active) return;
        setResponse({
          total: Number(data?.total || 0),
          totalSpend: Number(data?.totalSpend || 0),
          suppliers: Array.isArray(data?.suppliers) ? data.suppliers : [],
        });
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setResponse(EMPTY_RESPONSE);
        setError(reason instanceof Error ? reason.message : "دریافت تأمین‌کنندگان از سرور ناموفق بود.");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const categories = useMemo(
    () => Array.from(new Set(response.suppliers.map((supplier) => supplier.category).filter(Boolean))).sort((a, b) => a.localeCompare(b, "fa")),
    [response.suppliers],
  );

  const categoryOptions = useMemo(
    () => [{ value: "all", label: "همه دسته‌بندی‌ها" }, ...categories.map((value) => ({ value, label: value }))],
    [categories],
  );

  const statusOptions = [
    { value: "all", label: "همه وضعیت‌ها" },
    { value: "preferred", label: "ترجیحی" },
    { value: "active", label: "فعال" },
    { value: "inactive", label: "غیرفعال" },
  ];

  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fa-IR");
    return response.suppliers.filter((supplier) => {
      if (category !== "all" && supplier.category !== category) return false;
      if (status === "preferred" && !supplier.preferred) return false;
      if (status === "active" && (supplier.preferred || supplier.status !== "active")) return false;
      if (status === "inactive" && supplier.status !== "inactive") return false;
      if (
        normalized &&
        ![supplier.name, supplier.category, supplier.country, supplier.email, supplier.phone]
          .filter(Boolean)
          .some((value) => String(value).toLocaleLowerCase("fa-IR").includes(normalized))
      ) {
        return false;
      }
      return true;
    });
  }, [category, query, response.suppliers, status]);

  return (
    <>
      <Breadcrumb title="تأمین‌کنندگان" />
      <main dir="rtl" className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">تأمین‌کنندگان</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              {loading
                ? "در حال دریافت اطلاعات واقعی از بک‌اند..."
                : `${numberFa(response.total)} تأمین‌کننده · ${money(response.totalSpend)} گردش مالی محصولات مرتبط`}
            </p>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setReloadKey((value) => value + 1)}>
            <i className="icon-refresh-cw text-[13px]" />
            بروزرسانی
          </button>
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <DataTableSearch
              value={query}
              onChange={setQuery}
              placeholder="جستجو در تأمین‌کنندگان..."
              className="w-full sm:min-w-[260px] sm:flex-1 sm:max-w-[380px]"
            />
            <Select aria-label="دسته‌بندی" options={categoryOptions} value={category} onChange={(value) => setCategory(value ?? "all")} />
            <Select aria-label="وضعیت تأمین‌کننده" options={statusOptions} value={status} onChange={(value) => setStatus(value ?? "all")} />
          </div>
        </div>

        {error ? (
          <div className="surface-card p-4 flex items-center justify-between gap-3 u-color-color-danger-600">
            <span className="text-[12.5px]">{error}</span>
            <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5" onClick={() => setReloadKey((value) => value + 1)}>
              تلاش مجدد
            </button>
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="text-[15px] font-display font-bold">فهرست تأمین‌کنندگان</h2>
          {!loading && !error ? <span className="text-[11.5px] u-color-text-tertiary">{numberFa(visible.length)} نتیجه</span> : null}
        </div>

        {!loading && !error && visible.length === 0 ? (
          <div className="surface-card p-8 text-center">
            <span className="icon-chip is-neutral size-11 mx-auto">
              <i className="icon-truck text-[18px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">تأمین‌کننده‌ای برای نمایش وجود ندارد</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              این فهرست مستقیماً از کارخانه‌های ثبت‌شده در کاتالوگ بک‌اند ساخته می‌شود.
            </p>
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map((supplier, index) => {
            const tone = CARD_TONES[index % CARD_TONES.length];
            const statusInfo = statusMeta(supplier);
            const shareWidth = Math.max(0, Math.min(100, Number(supplier.share || 0)));
            return (
              <div key={supplier.id} className="surface-card !p-0 overflow-hidden">
                <div className={`h-1 ${tone.strip}`} />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {supplier.logoUrl ? (
                        <img src={apiAssetUrl(supplier.logoUrl)} alt={supplier.name} className="size-11 rounded-lg object-contain u-background-surface-sunken p-1 shrink-0" />
                      ) : (
                        <span className={`icon-chip ${tone.chip} size-11 shrink-0`}>
                          <i className="icon-factory text-[19px]" />
                        </span>
                      )}
                      <div className="min-w-0">
                        <button type="button" className="font-display font-bold text-[14px] block truncate text-start max-w-full" onClick={() => setSelected(supplier)}>
                          {supplier.name}
                        </button>
                        <span className="flex items-center gap-1 text-[11px] u-color-text-tertiary">
                          <i className="icon-tag text-[10px]" />
                          {supplier.category || "بدون دسته‌بندی"}
                          {supplier.country ? ` · ${supplier.country}` : ""}
                        </span>
                      </div>
                    </div>
                    <button type="button" className="header-icon-btn !size-8 shrink-0" aria-label="مشاهده جزئیات" onClick={() => setSelected(supplier)}>
                      <i className="icon-eye text-[14px]" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`badge-soft ${statusInfo.badge}`}>{statusInfo.label}</span>
                    <span className="badge-soft badge-neutral !text-[10px]">
                      <i className="icon-package text-[9px]" />
                      {numberFa(supplier.productCount)} محصول
                    </span>
                    {supplier.onTime !== null ? (
                      <span className="badge-soft badge-success !text-[10px]">
                        <PercentValue value={supplier.onTime} />
                        <span>تحویل به‌موقع</span>
                      </span>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3.5 text-center border-t u-border-color-border-subtle">
                    <div>
                      <p className="text-[14px] font-display font-bold leading-none">{numberFa(supplier.productCount)}</p>
                      <p className="text-[10px] mt-1 u-color-text-tertiary">محصول</p>
                    </div>
                    <div>
                      <p className="text-[14px] font-display font-bold leading-none">{numberFa(supplier.orders)}</p>
                      <p className="text-[10px] mt-1 u-color-text-tertiary">سفارش فروش</p>
                    </div>
                    <div>
                      <p className="text-[12px] font-display font-bold leading-none">{money(supplier.spend)}</p>
                      <p className="text-[10px] mt-1 u-color-text-tertiary">ارزش فروش</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10.5px] u-color-text-tertiary">سهم از فروش محصولات</span>
                      <span className="text-[10.5px] font-semibold"><PercentValue value={supplier.share} /></span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className={`h-full rounded-full ${tone.strip}`} style={{ width: `${shareWidth}%` }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                    <span className="text-[10.5px] u-color-text-tertiary">
                      {supplier.phone || supplier.email ? "اطلاعات تماس ثبت شده" : "اطلاعات تماس در کاتالوگ ثبت نشده"}
                    </span>
                    <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5" onClick={() => setSelected(supplier)}>
                      <i className="icon-eye text-[12px]" />
                      جزئیات
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="supplier-api-detail-title" dialogClassName="!max-w-[460px] p-5">
        {selected ? (
          <>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                {selected.logoUrl ? (
                  <img src={apiAssetUrl(selected.logoUrl)} alt={selected.name} className="size-12 rounded-lg object-contain u-background-surface-sunken p-1 shrink-0" />
                ) : (
                  <span className="icon-chip is-primary size-12 shrink-0">
                    <i className="icon-factory text-[20px]" />
                  </span>
                )}
                <div className="min-w-0">
                  <h2 id="supplier-api-detail-title" className="font-display font-bold text-[15px] truncate">{selected.name}</h2>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">{selected.category || "بدون دسته‌بندی"}</p>
                </div>
              </div>
              <button type="button" className="header-icon-btn shrink-0" aria-label="بستن" onClick={() => setSelected(null)}>
                <i className="icon-x text-[16px]" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-4">
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[15px] font-display font-bold">{numberFa(selected.productCount)}</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">محصول</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[15px] font-display font-bold">{numberFa(selected.orders)}</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">سفارش فروش</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[13px] font-display font-bold"><PercentValue value={selected.share} /></p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">سهم فروش</p>
              </div>
            </div>

            <div className="space-y-2.5 text-[12.5px]">
              <div className="flex items-center justify-between gap-4">
                <span className="u-color-text-tertiary">وضعیت</span>
                <span className={`badge-soft ${statusMeta(selected).badge}`}>{statusMeta(selected).label}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="u-color-text-tertiary">ارزش فروش محصولات</span>
                <span className="font-semibold text-end">{money(selected.spend)}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="u-color-text-tertiary">کشور</span>
                <span className="font-medium text-end">{selected.country || "در کاتالوگ ثبت نشده"}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="u-color-text-tertiary">ایمیل</span>
                <span className="font-medium text-end" dir="ltr">{selected.email || "—"}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="u-color-text-tertiary">تلفن</span>
                <span className="font-medium text-end" dir="ltr">{selected.phone || "—"}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="u-color-text-tertiary">شرایط پرداخت</span>
                <span className="font-medium text-end">{selected.terms || "—"}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="u-color-text-tertiary">تحویل به‌موقع</span>
                <span className="font-medium text-end">{selected.onTime === null ? "داده‌ای ثبت نشده" : <PercentValue value={selected.onTime} />}</span>
              </div>
            </div>

            <p className="text-[10.5px] mt-4 u-color-text-tertiary">
              آمار این صفحه فقط از داده‌های موجود در کاتالوگ و سفارش‌های واقعی بک‌اند محاسبه می‌شود؛ فیلد ثبت‌نشده با «—» نمایش داده می‌شود.
            </p>

            <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] mt-4" onClick={() => setSelected(null)}>
              بستن
            </button>
          </>
        ) : null}
      </Modal>
    </>
  );
};

export default Suppliers;
