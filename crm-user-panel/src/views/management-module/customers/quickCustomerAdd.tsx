import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "../../../components/select/Select";
import FieldError from "../../../components/form-feedback/FieldError";
import PurchaseLikelihoodGauge from "../../../components/customer/PurchaseLikelihoodGauge";
import {
  containsNumbers,
  hasFormErrors,
  onlyCustomerDigits,
  validateCustomerName,
  validateCustomerPhone,
  validateCustomerPurchaseEstimate,
  type CustomerFormErrors,
  type CustomerFormField,
} from "../../../utils/customerFormValidation";
import { apiPost, apiRequest } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";
import {
  cityNameFor,
  cityOptionsForProvince,
  provinceNameFor,
  provinceOptions,
} from "../../../utils/json/iranLocations";

type DefinitionOption = { id: string; name: string | null; color?: string | null };
type CustomerParameterDefinition = { id: string; name: string; type: "text" | "number" | "list"; options?: string[] | null };
type DefinitionsResponse = {
  success: boolean;
  data?: { purchasePowers?: DefinitionOption[]; creditParameters?: CustomerParameterDefinition[] };
};
type CreateCustomerResponse = {
  success: boolean;
  created?: boolean;
  message?: string;
  data?: { id?: string };
};

const normalizePhone = (value: string) => onlyCustomerDigits(value, 11);

// Only safe admin-defined hexadecimal colors are applied to the selected option.
const selectedPowerColor = (value?: string | null) =>
  value && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)
    ? value
    : "#18931b";

const QuickCustomerAdd = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [purchasePowerId, setPurchasePowerId] = useState<string | null>(null);
  const [purchasePowerAmount, setPurchasePowerAmount] = useState("");
  const [purchasePowers, setPurchasePowers] = useState<DefinitionOption[]>([]);
  const [customerParameters, setCustomerParameters] = useState<CustomerParameterDefinition[]>([]);
  const [creditValues, setCreditValues] = useState<Record<string, string>>({});
  const [definitionsLoading, setDefinitionsLoading] = useState(true);
  const [definitionsError, setDefinitionsError] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<CustomerFormErrors>({});

  const setFieldError = (field: CustomerFormField, message: string) => {
    setFieldErrors((previous) => ({ ...previous, [field]: message }));
  };

  const updateName = (
    field: "fullName" | "businessName",
    value: string,
    setter: (value: string) => void,
    label: string,
    required: boolean,
    maxLength: number,
  ) => {
    if (containsNumbers(value)) {
      setFieldError(field, `${label} نباید شامل عدد باشد.`);
      return;
    }
    setter(value.slice(0, maxLength));
    if (fieldErrors[field]) {
      setFieldError(field, validateCustomerName(value, label, required, maxLength));
    }
  };

  const updatePhone = (value: string) => {
    const cleaned = normalizePhone(value);
    setPhone(cleaned);
    if (/[^\d۰-۹٠-٩]/u.test(value)) {
      setFieldError("phone", "شماره موبایل فقط باید شامل عدد باشد.");
    } else if (fieldErrors.phone) {
      setFieldError("phone", validateCustomerPhone(cleaned));
    }
  };

  useEffect(() => {
    let cancelled = false;

    const loadPurchasePowers = async () => {
      setDefinitionsLoading(true);
      setDefinitionsError("");

      try {
        const response = await apiRequest<DefinitionsResponse>("/customers/definitions", {
          method: "GET",
          cache: "no-store",
        });
        if (cancelled) return;
        if (response?.success !== true || !Array.isArray(response.data?.purchasePowers)) {
          throw new Error("پاسخ فهرست قدرت خرید از سرور معتبر نیست.");
        }
        const activeOptions = response.data.purchasePowers.filter(
          (item) => item?.id && item?.name,
        );
        setPurchasePowers(activeOptions);
        setCustomerParameters(response.data?.creditParameters || []);
        setPurchasePowerId((selected) =>
          selected && !activeOptions.some((item) => item.id === selected) ? null : selected,
        );
      } catch (reason: unknown) {
        if (cancelled) return;
        // Keep last successful options when a transient refresh fails.
        setDefinitionsError(
          reason instanceof Error
            ? reason.message
            : "دریافت سطح‌های قدرت خرید انجام نشد.",
        );
      } finally {
        if (!cancelled) setDefinitionsLoading(false);
      }
    };

    void loadPurchasePowers();
    return () => { cancelled = true; };
  }, []);

  const cityOptions = useMemo(
    () => cityOptionsForProvince(province),
    [province],
  );

  const close = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate(all_routes.customerExplorer);
  };

  const submit = async () => {
    if (saving) return;
    const normalizedName = fullName.replace(/\s+/g, " ").trim();
    const normalizedPhone = normalizePhone(phone);
    setError("");

    const nextErrors: CustomerFormErrors = {
      fullName: validateCustomerName(fullName, "نام و نام خانوادگی مشتری", true, 50),
      businessName: validateCustomerName(businessName, "نام کسب‌وکار", false, 50),
      phone: validateCustomerPhone(normalizedPhone),
      province: province && !provinceNameFor(province) ? "استان معتبری انتخاب کنید." : "",
      city: city && (!province || !cityNameFor(city, province))
        ? "شهر را از فهرست شهرهای استان انتخاب کنید." : "",
      purchasePowerAmount: validateCustomerPurchaseEstimate(purchasePowerAmount),
      purchasePowerId: purchasePowerId && !purchasePowers.some((item) => item.id === purchasePowerId)
        ? "سطح قدرت خرید معتبر نیست؛ گزینه‌های ادمین را بررسی کنید." : "",
    };
    setFieldErrors(nextErrors);
    if (hasFormErrors(nextErrors)) return;
    for (const parameter of customerParameters) {
      const value = (creditValues[parameter.id] || "").trim();
      if (value && parameter.type === "number" && !Number.isFinite(Number(value))) {
        setError(`مقدار «${parameter.name}» باید عددی باشد.`);
        return;
      }
      if (value && parameter.type === "list" && !(parameter.options || []).includes(value)) {
        setError(`مقدار «${parameter.name}» را از فهرست انتخاب کنید.`);
        return;
      }
    }

    try {
      setSaving(true);
      const response = await apiPost<CreateCustomerResponse>("/customers", {
        fullName: normalizedName,
        businessName: businessName.trim() || null,
        phone: normalizedPhone,
        province: provinceNameFor(province) || null,
        city: cityNameFor(city, province) || null,
        purchasePowerId: purchasePowerId || null,
        purchasePowerAmount: purchasePowerAmount === "" ? 0 : Number(purchasePowerAmount),
        creditParameterValues: customerParameters.map((parameter) => ({ parameterId: parameter.id, value: creditValues[parameter.id]?.trim() || null })),
        isActive: true,
        metadata: { customerStatus: "new" },
      });

      if (!response?.success || response.created === false) {
        setError(response?.message || "ثبت مشتری جدید انجام نشد. ممکن است این شماره قبلاً ثبت شده باشد.");
        return;
      }
      const id = response?.data?.id;
      navigate(
        id
          ? `${all_routes.customerProfile}/${id}`
          : all_routes.customerExplorer,
      );
    } catch (reason: unknown) {
      setError(
        reason instanceof Error
          ? reason.message
          : "ثبت مشتری انجام نشد. دوباره تلاش کنید.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <main dir="rtl" className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={close}
              className="header-icon-btn"
              aria-label="بازگشت"
              disabled={saving}
            >
              <i className="icon-arrow-left text-[15px]" />
            </button>
            <div>
              <h1 className="font-display font-bold text-[19px]">ثبت سریع مشتری</h1>
            </div>
          </div>

          <span className="badge-soft badge-success">
            <i className="icon-user-plus text-[10px]" />
            وضعیت اولیه: جدید
          </span>
        </div>

        {definitionsError ? (
          <div className="mb-4 rounded-lg px-3 py-2.5 text-[12px] badge-soft badge-danger">
            <i className="icon-alert-triangle text-[12px]" />
            {definitionsError}
          </div>
        ) : null}

        {error ? (
          <div className="mb-4 rounded-lg px-3 py-2.5 text-[12px] badge-soft badge-danger">
            <i className="icon-alert-triangle text-[12px]" />
            {error}
          </div>
        ) : null}

        <div className="surface-card p-5">
          <div className="mb-4">
            <h2 className="font-display font-bold text-[14px]">اطلاعات اصلی مشتری</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div>
              <label
                htmlFor="quick_customer_full_name"
                className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary"
              >
                نام و نام خانوادگی مشتری <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                id="quick_customer_full_name"
                type="text"
                value={fullName}
                maxLength={50}
                onChange={(event) => updateName("fullName", event.target.value, setFullName, "نام و نام خانوادگی مشتری", true, 50)}
                onBlur={() => setFieldError("fullName", validateCustomerName(fullName, "نام و نام خانوادگی مشتری", true, 50))}
                placeholder="مثال: علی رضایی"
                className={`w-full field-control${fieldErrors.fullName ? " !border-danger-500" : ""}`}
                aria-invalid={!!fieldErrors.fullName || undefined}
                aria-describedby={fieldErrors.fullName ? "quick-name-error" : undefined}
                autoComplete="name"
                disabled={saving}
              />
              <FieldError id="quick-name-error" message={fieldErrors.fullName} />
            </div>

            <div>
              <label
                htmlFor="quick_customer_business"
                className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary"
              >
                نام کسب‌وکار
              </label>
              <input
                id="quick_customer_business"
                type="text"
                value={businessName}
                maxLength={50}
                onChange={(event) => updateName("businessName", event.target.value, setBusinessName, "نام کسب‌وکار", false, 50)}
                onBlur={() => setFieldError("businessName", validateCustomerName(businessName, "نام کسب‌وکار", false, 50))}
                placeholder="مثال: فروشگاه آریا"
                className={`w-full field-control${fieldErrors.businessName ? " !border-danger-500" : ""}`}
                aria-invalid={!!fieldErrors.businessName || undefined}
                aria-describedby={fieldErrors.businessName ? "quick-business-error" : undefined}
                disabled={saving}
              />
              <FieldError id="quick-business-error" message={fieldErrors.businessName} />
            </div>

            <div>
              <label
                htmlFor="quick_customer_phone"
                className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary"
              >
                شماره همراه <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                id="quick_customer_phone"
                type="tel"
                inputMode="numeric"
                dir="ltr"
                maxLength={11}
                value={phone}
                onChange={(event) => updatePhone(event.target.value)}
                onBlur={() => setFieldError("phone", validateCustomerPhone(phone))}
                placeholder="09123456789"
                className={`w-full field-control text-left${fieldErrors.phone ? " !border-danger-500" : ""}`}
                aria-invalid={!!fieldErrors.phone || undefined}
                aria-describedby={fieldErrors.phone ? "quick-phone-error" : undefined}
                autoComplete="tel"
                disabled={saving}
              />
              <FieldError id="quick-phone-error" message={fieldErrors.phone} />
            </div>

            <div>
              <label
                htmlFor="quick_customer_province"
                className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary"
              >
                استان
              </label>
              <Select
                inputId="quick_customer_province"
                options={provinceOptions}
                value={province}
                onChange={(value) => {
                  setProvince(value);
                  setCity(null);
                  setFieldError("province", value && !provinceNameFor(value) ? "استان معتبری انتخاب کنید." : "");
                  setFieldError("city", "");
                }}
                placeholder="انتخاب استان"
                isSearchable
                isClearable
                isDisabled={saving}
                hasError={!!fieldErrors.province}
                aria-describedby={fieldErrors.province ? "quick-province-error" : undefined}
              />
              <FieldError id="quick-province-error" message={fieldErrors.province} />
            </div>

            <div>
              <label
                htmlFor="quick_customer_city"
                className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary"
              >
                شهر
              </label>
              <Select
                inputId="quick_customer_city"
                options={cityOptions}
                value={city}
                onChange={(value) => {
                  setCity(value);
                  setFieldError("city", value && (!province || !cityNameFor(value, province))
                    ? "شهر را از فهرست شهرهای استان انتخاب کنید." : "");
                }}
                placeholder={province ? "انتخاب شهر" : "ابتدا استان را انتخاب کنید"}
                isSearchable
                isClearable
                isDisabled={saving || !province}
                hasError={!!fieldErrors.city}
                aria-describedby={fieldErrors.city ? "quick-city-error" : undefined}
              />
              <FieldError id="quick-city-error" message={fieldErrors.city} />
            </div>
          </div>
        </div>

        <div className="surface-card mt-4 p-5">
          <div className="mb-3">
            <h2 className="font-display font-bold text-[14px]">سطح قدرت خرید</h2>
          </div>

          {definitionsLoading ? (
            <div className="rounded-lg border px-3 py-4 text-center text-[11px] u-border-color-border-subtle u-color-text-tertiary">
              در حال دریافت سطح‌های قدرت خرید…
            </div>
          ) : purchasePowers.length ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {purchasePowers.map((item) => {
                const selected = purchasePowerId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPurchasePowerId(selected ? null : item.id)}
                    className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-[12px] font-semibold transition-colors ${selected ? "text-white shadow-sm" : "border-[#d1d5db] bg-[#f3f4f6] text-[#6b7280] hover:bg-[#e5e7eb]"}`}
                    style={selected ? {
                      backgroundColor: selectedPowerColor(item.color),
                      borderColor: selectedPowerColor(item.color),
                    } : undefined}
                    aria-pressed={selected}
                    disabled={saving}
                  >
                    <i className="icon-user text-[14px]" />
                    {item.name}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-lg border px-3 py-4 text-center text-[11px] u-border-color-border-subtle u-color-text-tertiary">
              {definitionsError
                ? "دریافت سطح‌های قدرت خرید از سرور انجام نشد."
                : "سطح قدرت خرید فعالی یافت نشد؛ گزینه‌ها را در ادمین بررسی کنید."}
            </div>
          )}
          <FieldError id="quick-power-error" message={fieldErrors.purchasePowerId} />
          <div className="mt-4">
            <PurchaseLikelihoodGauge
              id="quick_customer_estimate"
              value={purchasePowerAmount}
              onChange={(nextValue) => {
                setPurchasePowerAmount(nextValue);
                if (fieldErrors.purchasePowerAmount) setFieldError("purchasePowerAmount", validateCustomerPurchaseEstimate(nextValue));
              }}
              disabled={saving}
              invalid={!!fieldErrors.purchasePowerAmount}
              describedBy={fieldErrors.purchasePowerAmount ? "quick-estimate-error" : undefined}
            />
            <FieldError id="quick-estimate-error" message={fieldErrors.purchasePowerAmount} />
          </div>
        </div>

        {customerParameters.length ? <div className="surface-card mt-4 p-5">
          <div className="mb-3"><h2 className="font-display font-bold text-[14px]">پارامترهای مشتری</h2><p className="text-[11.5px] mt-1 u-color-text-tertiary">اطلاعات تکمیلی مشتری را وارد کنید.</p></div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {customerParameters.map((parameter) => <div key={parameter.id}>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">{parameter.name}</label>
              {parameter.type === "list" ? <Select inputId={`quick-customer-parameter-${parameter.id}`} options={(parameter.options || []).map((option) => ({ value: option, label: option }))} value={creditValues[parameter.id] || null} onChange={(value) => setCreditValues((current) => ({ ...current, [parameter.id]: value || "" }))} placeholder="بدون انتخاب" isSearchable={(parameter.options || []).length > 6} isClearable isDisabled={saving || definitionsLoading} /> : <input type={parameter.type === "number" ? "number" : "text"} inputMode={parameter.type === "number" ? "decimal" : undefined} value={creditValues[parameter.id] || ""} onChange={(event) => setCreditValues((current) => ({ ...current, [parameter.id]: event.target.value }))} className="w-full field-control" disabled={saving || definitionsLoading} />}
            </div>)}
          </div>
        </div> : null}
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div dir="rtl" className="flex items-center justify-start gap-2 px-4 py-4 lg:px-6">
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={() => void submit()}
            disabled={saving}
          >
            <i
              className={
                saving
                  ? "icon-loader-circle animate-spin text-[13px]"
                  : "icon-user-plus text-[13px]"
              }
            />
            {saving ? "در حال ثبت…" : "ثبت مشتری"}
          </button>
          <button type="button" onClick={close} className="btn btn-outline !text-[12.5px]" disabled={saving}>انصراف</button>
        </div>
      </div>
    </>
  );
};

export default QuickCustomerAdd;
