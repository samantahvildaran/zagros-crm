import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
} from "../../../components/data-table/DataTableControls";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import AmountInput from "../../../components/amount-input/AmountInput";
import { apiGet, apiPost } from "../../../core/api/apiClient";
import { IRAN_CITIES, IRAN_PROVINCES } from "../../../utils/json/iranLocations";

type Shipment = {
  id: number;
  destination: string | null;
  vehicleType: string | null;
  freightAmount: number;
  shippingCompanyId: string | null;
  shippingCompanyName: string | null;
  adminComment: string | null;
  announcements: Array<{
    companyId: string;
    companyName: string;
    comment: string;
  }>;
  status: "draft" | "announced" | "finalized";
  smsSent: boolean;
};
type QuoteRow = {
  id: number;
  customerName: string;
  customerPhone?: string | null;
  quoteDate: string;
  meterage: number;
  total: number;
  shipment: Shipment | null;
};
type Company = {
  id: string;
  name: string;
  phone?: string | null;
  responsiblePerson?: string | null;
};
type ListResponse = {
  data: QuoteRow[];
  shippingCompanies: Company[];
  total: number;
  limit: number;
};
type SaveMode = "draft" | "announce" | "finalize";
type SaveResult = {
  sms?: {
    success?: boolean;
    error?: string;
    message?: string;
    skipReason?: string;
  } | null;
};
type FormState = {
  destination: string;
  vehicleType: string;
  freightAmount: string;
  shippingCompanyId: string;
  adminComment: string;
  announcements: Record<string, string>;
};

const fa = (value: number) =>
  Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits: 3 });
const dateText = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("fa-IR");
};

const splitDestination = (value: string) => {
  const raw = value.trim();
  const province = IRAN_PROVINCES.find(
    (item) => raw === item.name || raw.startsWith(`${item.name} -`) || raw.startsWith(`${item.name}،`),
  );
  if (!province) return { province: "", city: raw };
  const city = raw
    .slice(province.name.length)
    .replace(/^\s*(?:-|،)\s*/, "")
    .trim();
  return { province: province.name, city };
};
const statusMeta = (shipment: Shipment | null) => {
  if (!shipment) return { label: "آماده بارگیری", tone: "badge-primary" };
  if (shipment.status === "draft")
    return { label: "ثبت موقت / آماده ارسال", tone: "badge-warning" };
  if (shipment.status === "announced")
    return { label: "اعلام بار شده", tone: "badge-info" };
  return { label: "ارسال شد / پایان فروش", tone: "badge-success" };
};

const LoadingForm = ({
  row,
  companies,
  onClose,
  onSaved,
}: {
  row: QuoteRow;
  companies: Company[];
  onClose: () => void;
  onSaved: (message: string, warning: boolean) => void;
}) => {
  const titleId = useId();
  const prefix = useId();
  const shipment = row.shipment;
  const readOnly = shipment?.status === "finalized";
  const storedDestination = splitDestination(shipment?.destination || "");
  const [destinationProvince, setDestinationProvince] = useState(storedDestination.province);
  const [destinationCity, setDestinationCity] = useState(storedDestination.city);
  const [form, setForm] = useState<FormState>(() => ({
    destination: shipment?.destination || "",
    vehicleType: shipment?.vehicleType || "",
    freightAmount: shipment?.freightAmount
      ? String(shipment.freightAmount)
      : "",
    shippingCompanyId: shipment?.shippingCompanyId || "",
    adminComment: shipment?.adminComment || "",
    announcements: Object.fromEntries(
      (shipment?.announcements || []).map((item) => [
        item.companyId,
        item.comment,
      ]),
    ),
  }));
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState<SaveMode | null>(null);
  const [confirmFinal, setConfirmFinal] = useState(false);
  const disabled = readOnly || saving !== null;
  const change = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setConfirmFinal(false);
  };
  const validate = (mode: SaveMode) => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (
      form.freightAmount &&
      (!Number.isFinite(Number(form.freightAmount)) ||
        Number(form.freightAmount) < 0)
    )
      next.freightAmount = "کرایه معتبر وارد کنید.";
    if (mode !== "draft") {
      if (!destinationProvince || !destinationCity) next.destination = "استان و شهر مقصد را انتخاب کنید.";
      if (!form.vehicleType.trim()) next.vehicleType = "نوع ماشین الزامی است.";
      if (!form.shippingCompanyId)
        next.shippingCompanyId = "شرکت باربری را انتخاب کنید.";
    }
    if (
      mode === "finalize" &&
      (!form.freightAmount || Number(form.freightAmount) <= 0)
    )
      next.freightAmount = "کرایه نهایی باید بیشتر از صفر باشد.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const save = async (mode: SaveMode) => {
    if (disabled || !validate(mode)) return;
    if (mode === "finalize" && !confirmFinal) {
      setConfirmFinal(true);
      return;
    }
    setSaving(mode);
    setError("");
    try {
      const result = await apiPost<SaveResult>("/shipments", {
        quoteId: row.id,
        mode,
        destination: form.destination,
        vehicleType: form.vehicleType,
        freightAmount: form.freightAmount ? Number(form.freightAmount) : 0,
        shippingCompanyId: form.shippingCompanyId || null,
        adminComment: form.adminComment,
        announcements: form.shippingCompanyId
          ? [
              {
                companyId: form.shippingCompanyId,
                comment: form.announcements[form.shippingCompanyId] || "",
              },
            ]
          : [],
      });
      const warning = mode === "finalize" && !result.sms?.success;
      onSaved(
        mode === "draft"
          ? "بارگیری به‌صورت موقت ثبت شد."
          : mode === "announce"
            ? "بارگیری ثبت و اعلام بار شد."
            : warning
              ? `بار نهایی شد؛ پیامک مشتری ارسال نشد. ${result.sms?.error || result.sms?.message || result.sms?.skipReason || ""}`
              : "بار نهایی شد و پیامک مشتری ارسال شد.",
        warning,
      );
    } catch (reason: unknown) {
      setError(
        reason instanceof Error ? reason.message : "ثبت بارگیری ناموفق بود.",
      );
    } finally {
      setSaving(null);
    }
  };
  const fieldLabel = (key: keyof FormState, label: string) => (
    <label
      htmlFor={`${prefix}-${key}`}
      className="block text-[12px] font-medium mb-1.5"
    >
      {label}
    </label>
  );
  const fieldError = (key: keyof FormState) =>
    errors[key] ? (
      <p
        id={`${prefix}-${key}-error`}
        className="text-[11px] mt-1 u-color-color-danger-600"
      >
        {errors[key]}
      </p>
    ) : null;
  const fieldProps = (key: keyof FormState) => ({
    id: `${prefix}-${key}`,
    disabled,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${prefix}-${key}-error` : undefined,
  });
  const knownCompany = companies.some(
    (company) => company.id === form.shippingCompanyId,
  );
  const options = companies.map((company) => ({
    value: company.id,
    label: [company.name, company.responsiblePerson, company.phone]
      .filter(Boolean)
      .join(" · "),
  }));
  if (!knownCompany && form.shippingCompanyId)
    options.push({
      value: form.shippingCompanyId,
      label: shipment?.shippingCompanyName || "باربری ثبت‌شده",
    });

  const provinceOptions = IRAN_PROVINCES.map((province) => ({
    value: province.name,
    label: province.name,
  }));
  const cityOptions = IRAN_CITIES
    .filter((city) => !destinationProvince || city.ostan === IRAN_PROVINCES.find((province) => province.name === destinationProvince)?.id)
    .map((city) => ({ value: city.name, label: city.name }));
  if (destinationCity && !cityOptions.some((option) => option.value === destinationCity)) {
    cityOptions.unshift({ value: destinationCity, label: `${destinationCity} (مقدار ثبت‌شده)` });
  }
  const updateDestination = (province: string, city: string) => {
    setDestinationProvince(province);
    setDestinationCity(city);
    change("destination", [province, city].filter(Boolean).join(" - "));
  };

  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onClose();
      }}
      labelledBy={titleId}
      dialogClassName="!max-w-[760px] !p-0 overflow-hidden"
    >
      <div dir="rtl">
        <div className="p-5 border-b u-border-color-border-subtle flex items-center justify-between gap-3">
          <div>
            <h2 id={titleId} className="font-display font-bold text-[16px]">
              {readOnly
                ? "جزئیات بارگیری"
                : shipment
                  ? "ویرایش بارگیری"
                  : "ثبت بارگیری"}{" "}
              · پیش‌فاکتور #{fa(row.id)}
            </h2>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              {row.customerName} · {fa(row.meterage)} متر · {fa(row.total)} ریال
            </p>
          </div>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن فرم بارگیری"
            disabled={Boolean(saving)}
            onClick={onClose}
          >
            <i className="icon-x" />
          </button>
        </div>
        <div className="p-5 space-y-5 max-h-[65vh] overflow-y-auto scroll-thin">
          <span className={`badge-soft ${statusMeta(shipment).tone}`}>
            {statusMeta(shipment).label}
          </span>
          {error ? (
            <div role="alert" className="text-[12px] u-color-color-danger-600">
              {error}
            </div>
          ) : null}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              {fieldLabel("destination", "مقصد")}
              <div className="grid grid-cols-2 gap-2">
                <Select
                  inputId={`${prefix}-destination-province`}
                  value={destinationProvince || null}
                  onChange={(value) => updateDestination(value || "", "")}
                  options={provinceOptions}
                  placeholder="انتخاب استان"
                  isSearchable
                  isClearable
                  isDisabled={disabled}
                  hasError={Boolean(errors.destination)}
                />
                <Select
                  inputId={`${prefix}-destination-city`}
                  value={destinationCity || null}
                  onChange={(value) => updateDestination(destinationProvince, value || "")}
                  options={cityOptions}
                  placeholder="انتخاب شهر"
                  isSearchable
                  isClearable
                  isDisabled={disabled || !destinationProvince}
                  hasError={Boolean(errors.destination)}
                  aria-describedby={
                    errors.destination ? `${prefix}-destination-error` : undefined
                  }
                />
              </div>
              {fieldError("destination")}
            </div>
            <div>
              {fieldLabel("vehicleType", "نوع ماشین")}
              <input
                {...fieldProps("vehicleType")}
                className="field-control w-full"
                value={form.vehicleType}
                maxLength={100}
                placeholder="مثلاً تریلی کفی"
                onChange={(event) => change("vehicleType", event.target.value)}
              />
              {fieldError("vehicleType")}
            </div>
            <div>
              {fieldLabel("freightAmount", "کرایه نهایی (ریال)")}
              <AmountInput
                {...fieldProps("freightAmount")}
                className="field-control w-full"
                value={form.freightAmount}
                onValueChange={(value) => change("freightAmount", value)}
              />
              {fieldError("freightAmount")}
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                در ثبت نهایی الزامی است.
              </p>
            </div>
          </div>
          <div>
            {fieldLabel("adminComment", "توضیحات کارشناس فروش")}
            <textarea
              {...fieldProps("adminComment")}
              className="field-control w-full"
              rows={3}
              maxLength={2000}
              value={form.adminComment}
              onChange={(event) => change("adminComment", event.target.value)}
            />
          </div>
          <div className="border-t pt-4 u-border-color-border-subtle">
            {fieldLabel("shippingCompanyId", "شرکت باربری")}
            <Select
              inputId={`${prefix}-shippingCompanyId`}
              value={form.shippingCompanyId || null}
              onChange={(value) => change("shippingCompanyId", value || "")}
              options={options}
              placeholder={
                companies.length
                  ? "انتخاب شرکت باربری"
                  : "شرکت باربری فعالی تعریف نشده است"
              }
              isSearchable
              isClearable
              isDisabled={disabled || companies.length === 0}
              hasError={Boolean(errors.shippingCompanyId)}
              aria-describedby={
                errors.shippingCompanyId
                  ? `${prefix}-shippingCompanyId-error`
                  : undefined
              }
            />
            {fieldError("shippingCompanyId")}
          </div>
          {form.shippingCompanyId ? (
            <div>
              {fieldLabel("announcements", "توضیحات باربری")}
              <textarea
                {...fieldProps("announcements")}
                className="field-control w-full"
                rows={3}
                maxLength={1000}
                value={form.announcements[form.shippingCompanyId] || ""}
                onChange={(event) =>
                  change("announcements", {
                    ...form.announcements,
                    [form.shippingCompanyId]: event.target.value,
                  })
                }
              />
            </div>
          ) : null}
          {readOnly ? (
            <p className="badge-soft badge-success block !p-3 text-[12px]">
              فروش پایان یافته و بار ارسال شده است.{" "}
              {shipment.smsSent
                ? "پیامک مشتری ارسال شده است."
                : "پیامک مشتری در زمان نهایی‌سازی ارسال نشده است."}
            </p>
          ) : null}
          {confirmFinal ? (
            <div
              role="alert"
              className="badge-soft badge-warning block !p-3 text-[12px]"
            >
              با تأیید، بار ارسال می‌شود، موجودی کالا کم می‌شود و پیامک ارسال
              بار برای مشتری فرستاده می‌شود. بارگیری نهایی قابل ویرایش نیست.
            </div>
          ) : null}
        </div>
        <div dir="ltr" className="p-4 border-t u-border-color-border-subtle flex flex-wrap justify-start gap-2">
          {!readOnly ? (
            <>
              <button
                type="button"
                dir="rtl"
                className="btn btn-outline !text-[12px]"
                disabled={Boolean(saving)}
                onClick={() => void save("draft")}
              >
                <i
                  className={
                    saving === "draft"
                      ? "icon-loader animate-spin"
                      : "icon-save"
                  }
                />
                ثبت موقت
              </button>
              <button
                type="button"
                dir="rtl"
                className="btn btn-outline !text-[12px]"
                disabled={Boolean(saving)}
                onClick={() => void save("announce")}
              >
                <i
                  className={
                    saving === "announce"
                      ? "icon-loader animate-spin"
                      : "icon-send"
                  }
                />
                ثبت و اعلام بار
              </button>
              <button
                type="button"
                dir="rtl"
                className="btn btn-primary !text-[12px]"
                disabled={Boolean(saving)}
                onClick={() => void save("finalize")}
              >
                <i
                  className={
                    saving === "finalize"
                      ? "icon-loader animate-spin"
                      : "icon-check-circle"
                  }
                />
                {confirmFinal ? "تأیید ارسال بار" : "ثبت نهایی و ارسال بار"}
              </button>
            </>
          ) : null}
        </div>
      </div>
    </Modal>
  );
};

const LoadingQuotePicker = ({
  onClose,
  onSelect,
}: {
  onClose: () => void;
  onSelect: (row: QuoteRow, companies: Company[]) => void;
}) => {
  const titleId = useId();
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{
    key: string;
    data: ListResponse;
    error: string;
  } | null>(null);
  const requestKey = JSON.stringify([query, page, pageSize, retry]);
  const loading = result?.key !== requestKey;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    apiGet<ListResponse>("/shipments", {
      status: "ready",
      q: query || undefined,
      page,
      limit: pageSize,
    })
      .then((data) => {
        if (active) setResult({ key: requestKey, data, error: "" });
      })
      .catch((reason: unknown) => {
        if (active)
          setResult({
            key: requestKey,
            data: {
              data: [],
              shippingCompanies: [],
              total: 0,
              limit: pageSize,
            },
            error:
              reason instanceof Error
                ? reason.message
                : "دریافت پیش‌فاکتورهای آماده بارگیری ناموفق بود.",
          });
      });
    return () => {
      active = false;
    };
  }, [query, page, pageSize, retry, requestKey]);

  return (
    <Modal
      open
      onClose={onClose}
      labelledBy={titleId}
      dialogClassName="!max-w-[900px] !p-0 overflow-hidden"
    >
      <div dir="rtl">
        <div className="p-5 border-b u-border-color-border-subtle flex items-start justify-between gap-3">
          <div>
            <h2 id={titleId} className="font-display font-bold text-[16px]">
              ثبت بارگیری جدید
            </h2>
            <p className="text-[12px] mt-1 u-color-text-tertiary">
              یکی از پیش‌فاکتورهای آماده بارگیری را انتخاب کنید.
            </p>
          </div>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن انتخاب پیش‌فاکتور"
            onClick={onClose}
          >
            <i className="icon-x" />
          </button>
        </div>
        <div className="p-4 border-b u-border-color-border-subtle">
          <DataTableSearch
            value={search}
            onChange={setSearch}
            placeholder="جستجو: پیش‌فاکتور یا مشتری..."
            className="w-full"
          />
        </div>
        <div className="max-h-[50vh] overflow-auto scroll-thin">
          <table className="data-table w-full min-w-[650px]">
            <thead>
              <tr>
                <th>پیش‌فاکتور</th>
                <th>مشتری</th>
                <th>متراژ</th>
                <th>مبلغ</th>
                <th>تاریخ</th>
                <th>انتخاب</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="!py-8 text-center u-color-text-tertiary"
                  >
                    در حال دریافت پیش‌فاکتورهای آماده بارگیری…
                  </td>
                </tr>
              ) : result?.error ? (
                <tr>
                  <td colSpan={6} className="!py-6 text-center">
                    <p
                      role="alert"
                      className="text-[12px] u-color-color-danger-600"
                    >
                      {result.error}
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline mt-3 !text-[12px]"
                      onClick={() => setRetry((value) => value + 1)}
                    >
                      تلاش دوباره
                    </button>
                  </td>
                </tr>
              ) : !result?.data.data.length ? (
                <tr>
                  <td
                    colSpan={6}
                    className="!py-8 text-center u-color-text-tertiary"
                  >
                    پیش‌فاکتور آماده بارگیری مطابق این جستجو وجود ندارد.
                  </td>
                </tr>
              ) : (
                result.data.data.map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold">#{fa(row.id)}</td>
                    <td>
                      <span className="block">{row.customerName}</span>
                      <span
                        dir="ltr"
                        className="block text-[10.5px] u-color-text-tertiary"
                      >
                        {row.customerPhone || "—"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap">
                      {fa(row.meterage)} متر
                    </td>
                    <td className="whitespace-nowrap">{fa(row.total)} ریال</td>
                    <td className="whitespace-nowrap">
                      {dateText(row.quoteDate)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary !text-[12px] whitespace-nowrap"
                        aria-label={`انتخاب پیش‌فاکتور ${row.id} برای بارگیری`}
                        onClick={() =>
                          onSelect(row, result.data.shippingCompanies)
                        }
                      >
                        <i className="icon-plus" />
                        انتخاب
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t u-border-color-border-subtle flex flex-wrap items-center justify-between gap-3">
          <DataTableLength
            value={pageSize}
            onChange={(value) => {
              setPageSize(value);
              setPage(1);
            }}
          />
          <DataTablePagination
            page={page}
            totalPages={Math.max(
              1,
              Math.ceil((result?.data.total || 0) / pageSize),
            )}
            onChange={setPage}
          />
          <button
            type="button"
            className="btn btn-outline !text-[12px]"
            onClick={onClose}
          >
            بستن
          </button>
        </div>
      </div>
    </Modal>
  );
};

const LoadingWorkspace = ({
  search,
  status,
  dateFrom,
  dateTo,
  reloadKey,
  onSaved,
  toolbar,
}: {
  search: string;
  status: string;
  dateFrom: string;
  dateTo: string;
  reloadKey: number;
  onSaved: () => void;
  toolbar: ReactNode;
}) => {
  const [searchParams] = useSearchParams();
  const requestedQuoteId = Number(searchParams.get("quoteId"));
  const autoOpenedQuoteId = useRef<number | null>(null);
  const [result, setResult] = useState<{
    key: string;
    data: ListResponse;
    error: string;
  }>({
    key: "",
    data: { data: [], shippingCompanies: [], total: 0, limit: 15 },
    error: "",
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const filters = JSON.stringify([search, status, dateFrom, dateTo, pageSize]);
  const [previousFilters, setPreviousFilters] = useState(filters);
  if (filters !== previousFilters) {
    setPreviousFilters(filters);
    setPage(1);
  }
  const requestKey = JSON.stringify([
    search,
    status,
    dateFrom,
    dateTo,
    page,
    pageSize,
    reloadKey,
  ]);
  const response = result.data;
  const loading = result.key !== requestKey;
  const error = loading ? "" : result.error;
  const [selected, setSelected] = useState<{
    row: QuoteRow;
    companies: Company[];
  } | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [notice, setNotice] = useState<{
    message: string;
    warning: boolean;
  } | null>(null);

  useEffect(() => {
    let active = true;
    const hasRequestedQuote = Number.isSafeInteger(requestedQuoteId) && requestedQuoteId > 0;
    apiGet<ListResponse>("/shipments", {
      q: hasRequestedQuote ? undefined : search || undefined,
      status: hasRequestedQuote ? undefined : status || undefined,
      dateFrom: hasRequestedQuote ? undefined : dateFrom || undefined,
      dateTo: hasRequestedQuote ? undefined : dateTo || undefined,
      quoteId: hasRequestedQuote ? requestedQuoteId : undefined,
      page: hasRequestedQuote ? 1 : page,
      limit: hasRequestedQuote ? 1 : pageSize,
    })
      .then((payload) => {
        if (!active) return;
        const rows = payload.data || [];
        const requested = Number.isSafeInteger(requestedQuoteId) && requestedQuoteId > 0
          ? rows.find((row) => row.id === requestedQuoteId)
          : undefined;
        if (requested && autoOpenedQuoteId.current !== requested.id) {
          autoOpenedQuoteId.current = requested.id;
          setSelected({ row: requested, companies: payload.shippingCompanies || [] });
        }
        setResult({
          key: requestKey,
          error: "",
            data: {
            data: rows,
            shippingCompanies: payload.shippingCompanies || [],
            total: Number(payload.total || 0),
            limit: Number(payload.limit || pageSize),
          },
        });
      })
      .catch((reason: unknown) => {
        if (active)
          setResult({
            key: requestKey,
            error:
              reason instanceof Error
                ? reason.message
                : "دریافت بارگیری‌ها ناموفق بود.",
            data: {
              data: [],
              shippingCompanies: [],
              total: 0,
              limit: pageSize,
            },
          });
      });
    return () => {
      active = false;
    };
  }, [search, status, dateFrom, dateTo, page, pageSize, reloadKey, requestKey, requestedQuoteId]);

  return (
    <>
      {notice ? (
        <div
          role="status"
          className={`surface-card p-3 text-[12px] ${notice.warning ? "u-color-color-warning-600" : "u-color-color-success-600"}`}
        >
          {notice.message}
        </div>
      ) : null}
      <section
        className="surface-card !p-0 overflow-hidden"
        aria-label="فهرست بارگیری‌ها"
      >
        <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-b u-border-color-border-subtle">
          <div>
            <h2 className="font-display font-bold text-[14px]">
              فهرست بارگیری‌ها
            </h2>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              پیش‌فاکتورهای آماده بارگیری و بارهای ثبت‌شده؛ برای تکمیل اطلاعات،
              ثبت یا ویرایش بارگیری را انتخاب کنید.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary !text-[12px]"
            onClick={() => setPickerOpen(true)}
          >
            <i className="icon-plus" />
            ثبت بارگیری جدید
          </button>
        </div>
        <div className="p-4 border-b u-border-color-border-subtle">
          {toolbar}
        </div>
        {error ? (
          <div
            role="alert"
            className="p-4 text-[12px] u-color-color-danger-600"
          >
            {error}
          </div>
        ) : null}
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[1000px]">
            <thead>
              <tr>
                <th>پیش‌فاکتور</th>
                <th>مشتری</th>
                <th>متراژ</th>
                <th>مبلغ</th>
                <th>مقصد / باربری</th>
                <th>وضعیت بارگیری</th>
                <th>تاریخ</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="!py-8 text-center u-color-text-tertiary"
                  >
                    در حال دریافت بارگیری‌ها…
                  </td>
                </tr>
              ) : error ? null : response.data.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="!py-8 text-center u-color-text-tertiary"
                  >
                    پیش‌فاکتور آماده یا بارگیری مطابق این فیلترها وجود ندارد.
                  </td>
                </tr>
              ) : (
                response.data.map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold">#{fa(row.id)}</td>
                    <td>
                      <span className="block">{row.customerName}</span>
                      <span
                        dir="ltr"
                        className="block text-[10.5px] u-color-text-tertiary"
                      >
                        {row.customerPhone || "—"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap">
                      {fa(row.meterage)} متر
                    </td>
                    <td className="whitespace-nowrap">{fa(row.total)} ریال</td>
                    <td>
                      <span className="block">
                        {row.shipment?.destination || "—"}
                      </span>
                      <span className="block text-[10.5px] u-color-text-tertiary">
                        {row.shipment?.shippingCompanyName || "—"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap">
                      <span
                        className={`badge-soft ${statusMeta(row.shipment).tone}`}
                      >
                        {statusMeta(row.shipment).label}
                      </span>
                    </td>
                    <td className="whitespace-nowrap">
                      {dateText(row.quoteDate)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline !text-[11px] whitespace-nowrap"
                        aria-label={`${row.shipment?.status === "finalized" ? "مشاهده" : "ثبت یا ویرایش"} بارگیری پیش‌فاکتور ${row.id}`}
                        onClick={() =>
                          setSelected({
                            row,
                            companies: response.shippingCompanies,
                          })
                        }
                      >
                        <i
                          className={
                            row.shipment?.status === "finalized"
                              ? "icon-eye"
                              : "icon-truck"
                          }
                        />
                        {row.shipment?.status === "finalized"
                          ? "مشاهده بارگیری"
                          : row.shipment
                            ? "ویرایش بارگیری"
                            : "ثبت بارگیری"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t u-border-color-border-subtle flex flex-wrap items-center justify-between gap-3">
          <DataTableLength value={pageSize} onChange={setPageSize} />
          <DataTablePagination
            page={page}
            totalPages={Math.max(1, Math.ceil(response.total / response.limit))}
            onChange={setPage}
          />
        </div>
      </section>
      {pickerOpen ? (
        <LoadingQuotePicker
          onClose={() => setPickerOpen(false)}
          onSelect={(row, companies) => {
            setPickerOpen(false);
            setSelected({ row, companies });
          }}
        />
      ) : null}
      {selected ? (
        <LoadingForm
          key={selected.row.id}
          row={selected.row}
          companies={selected.companies}
          onClose={() => setSelected(null)}
          onSaved={(message, warning) => {
            setSelected(null);
            setNotice({ message, warning });
            onSaved();
          }}
        />
      ) : null}
    </>
  );
};

export default LoadingWorkspace;
