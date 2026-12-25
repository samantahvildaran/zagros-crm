import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PublishSuccessModal from "../../../components/modal/PublishSuccessModal";
import FieldError from "../../../components/form-feedback/FieldError";
import PurchaseLikelihoodGauge from "../../../components/customer/PurchaseLikelihoodGauge";
import Select from "../../../components/select/Select";
import DatePicker from "../../../components/date-picker/DatePicker";
import { apiAssetUrl, apiGet, apiPatch, apiPost } from "../../../core/api/apiClient";
import {
  containsNumbers,
  hasFormErrors,
  onlyCustomerDigits,
  normalizeCustomerDigits,
  validateCustomerName,
  validateCustomerPhone,
  validateCustomerEmail,
  validateCustomerPostalCode,
  validateCustomerBirthDate,
  validateCustomerPurchaseEstimate,
  type CustomerFormErrors,
  type CustomerFormField,
} from "../../../utils/customerFormValidation";
import { all_routes } from "../../../routes/all_routes";
import {
  cityNameFor,
  cityOptionsForProvince,
  provinceNameFor,
  provinceOptions,
  IRAN_PROVINCES,
  IRAN_CITIES,
} from "../../../utils/json/iranLocations";

type DefinitionOption = {
  id: string;
  name: string | null;
  color?: string | null;
};

type CustomerParameterDefinition = {
  id: string;
  name: string;
  type: "text" | "number" | "list";
  options?: string[] | null;
};

type DefinitionsResponse = {
  success: boolean;
  data?: {
    customerTypes?: DefinitionOption[];
    industries?: DefinitionOption[];
    purchasePowers?: DefinitionOption[];
    referralSources?: DefinitionOption[];
    creditParameters?: CustomerParameterDefinition[];
  };
};

type CreateCustomerResponse = {
  success: boolean;
  created?: boolean;
  message?: string;
  data?: { id?: string };
};

type EditableCustomer = {
  id: string; fullName: string; phone?: string | null; mobile?: string | null;
  email?: string | null; dateOfBirth?: string | null;
  province?: string | null; city?: string | null;
  postalCode?: string | null; address?: string | null;
  customerType?: { id: string } | null; industry?: { id: string } | null;
  purchasePower?: { id: string } | null; referralSource?: { id: string } | null;
  metadata?: Record<string, unknown> | null;
  creditParameterValues?: Array<{ parameterId: string; value?: string | number | null }>;
};
type EditableCustomerResponse = { success: boolean; data?: EditableCustomer };

/** Resolve persisted province/city names back to the existing dropdown IDs. */
const locationId = (label: string | null | undefined, options: Array<{ id: number; name: string }>) =>
  options.find((entry) => entry.name === label)?.id.toString() ?? null;

type CustomerIdentityResponse = {
  success: boolean;
  data?: { id: string; fullName: string; phone?: string | null; mobile?: string | null };
};

const normalizeIdentityName = (value: string) =>
  value.normalize("NFKC").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ").trim();

// Compare canonical mobile numbers, including +98/0098/98 and Persian/Arabic digits.
// A missing mobile number is NOT sufficient evidence that the returned profile is ours.
const normalizeIdentityMobile = (value: string) => {
  const digits = normalizeCustomerDigits(value).replace(/[^\d+]/g, "");
  if (digits.startsWith("+98")) return `0${digits.slice(3)}`;
  if (digits.startsWith("0098")) return `0${digits.slice(4)}`;
  if (digits.startsWith("98") && digits.length === 12) return `0${digits.slice(2)}`;
  if (digits.startsWith("9") && digits.length === 10) return `0${digits}`;
  return digits;
};

type DefinitionState = NonNullable<DefinitionsResponse["data"]>;

const mapOptions = (items?: DefinitionOption[]) =>
  (Array.isArray(items) ? items : [])
    .filter((item) => item?.id && item?.name)
    .map((item) => ({ value: item.id, label: item.name || "" }));

// Match the selectable tiles used for purchase-power levels in quick customer creation.
const selectedCustomerTypeColor = (value?: string | null) =>
  value && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : "#18931b";

const CustomerAdd = () => {
  const { id: editId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(editId);
  const profileUrl = editId ? `${all_routes.customerProfile}/${encodeURIComponent(editId)}` : all_routes.customerExplorer;
  const [loadingCustomer, setLoadingCustomer] = useState(Boolean(editId));
  const [loadedCustomerId, setLoadedCustomerId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState("");
  const [originalProvinceName, setOriginalProvinceName] = useState("");
  const [originalCityName, setOriginalCityName] = useState("");
  const [provinceTouched, setProvinceTouched] = useState(false);
  const [cityTouched, setCityTouched] = useState(false);
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [storeImage, setStoreImage] = useState<string | null>(null);
  const [storeImageFile, setStoreImageFile] = useState<File | null>(null);
  const [storeUploadProgress, setStoreUploadProgress] = useState(0);
  const [storeUploadPaused, setStoreUploadPaused] = useState(false);
  const [managerFullName, setManagerFullName] = useState("");
  const [liaisonFullName, setLiaisonFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const [customerTypeId, setCustomerTypeId] = useState<string | null>(null);
  const [industryId, setIndustryId] = useState<string | null>(null);
  const [purchasePowerId, setPurchasePowerId] = useState<string | null>(null);
  const [purchasePowerAmount, setPurchasePowerAmount] = useState("");
  const [referralSourceId, setReferralSourceId] = useState<string | null>(null);

  const [province, setProvince] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [postalCode, setPostalCode] = useState("");
  const [address, setAddress] = useState("");
  const [creditValues, setCreditValues] = useState<Record<string, string>>({});

  const [definitions, setDefinitions] = useState<DefinitionState>({});
  const [definitionsLoading, setDefinitionsLoading] = useState(true);
  const [definitionsError, setDefinitionsError] = useState("");

  const [addedOpen, setAddedOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<CustomerFormErrors>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [createdCustomerId, setCreatedCustomerId] = useState<string | null>(null);

  useEffect(() => {
    if (!storeImageFile || storeUploadPaused || storeUploadProgress >= 100) return;
    const timer = window.setInterval(() => setStoreUploadProgress((value) => Math.min(100, value + 8)), 120);
    return () => window.clearInterval(timer);
  }, [storeImageFile, storeUploadPaused, storeUploadProgress]);

  const setFieldError = (field: CustomerFormField, message: string) => {
    setFieldErrors((previous) => ({ ...previous, [field]: message }));
  };

  const updateName = (
    field: "fullName" | "businessName" | "managerFullName" | "liaisonFullName",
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

  const updateNumber = (field: "phone" | "postalCode", value: string, maxLength: number) => {
    const cleaned = onlyCustomerDigits(value, maxLength);
    if (field === "phone") setPhone(cleaned);
    else setPostalCode(cleaned);
    if (/[^\d۰-۹٠-٩]/u.test(value)) {
      setFieldError(field, `${field === "phone" ? "شماره موبایل" : "کد پستی"} فقط باید شامل عدد باشد.`);
    } else if (fieldErrors[field]) {
      setFieldError(field, field === "phone" ? validateCustomerPhone(cleaned) : validateCustomerPostalCode(cleaned));
    }
  };

  useEffect(() => {
    let cancelled = false;

    setDefinitionsLoading(true);
    setDefinitionsError("");

    apiGet<DefinitionsResponse>("/customers/definitions")
      .then((response) => {
        if (cancelled) return;
        setDefinitions(response?.data || {});
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setDefinitions({});
        setDefinitionsError(
          reason instanceof Error
            ? reason.message
            : "دریافت گزینه‌های مشتری از سرور انجام نشد.",
        );
      })
      .finally(() => {
        if (!cancelled) setDefinitionsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!editId) return;
    let cancelled = false;
    setLoadingCustomer(true);
    setLoadedCustomerId(null);
    setLoadError("");
    apiGet<EditableCustomerResponse>(`/customers/${encodeURIComponent(editId)}`)
      .then((response) => {
        if (cancelled) return;
        const item = response?.data;
        if (response?.success !== true || !item || item.id !== editId) {
          throw new Error("اطلاعات مشتری با شناسه درخواستی مطابقت ندارد.");
        }
        setFullName(item.fullName || "");
        setPhone(item.mobile || item.phone || "");
        setEmail(item.email || "");
        setDateOfBirth(item.dateOfBirth ? item.dateOfBirth.slice(0, 10) : "");
        setBusinessName(String(item.metadata?.businessName || ""));
        setStoreImage(typeof item.metadata?.storeImage === "string" ? item.metadata.storeImage : null);
        setManagerFullName(String(item.metadata?.managerFullName || ""));
        setLiaisonFullName(String(item.metadata?.liaisonFullName || ""));
        const estimate = item.metadata?.purchasePowerAmount ?? item.metadata?.purchasePercent;
        setPurchasePowerAmount(estimate == null ? "" : String(estimate));
        setCustomerTypeId(item.customerType?.id || null);
        setIndustryId(item.industry?.id || null);
        setPurchasePowerId(item.purchasePower?.id || null);
        setReferralSourceId(item.referralSource?.id || null);
        setOriginalProvinceName(item.province || "");
        setOriginalCityName(item.city || "");
        setProvinceTouched(false);
        setCityTouched(false);
        const provinceId = locationId(item.province, IRAN_PROVINCES);
        setProvince(provinceId);
        setCity(provinceId ? locationId(item.city, IRAN_CITIES.filter((entry) => String(entry.ostan) === provinceId)) : null);
        setPostalCode(item.postalCode || "");
        setAddress(item.address || "");
        setCreditValues(Object.fromEntries((item.creditParameterValues || []).map((entry) => [entry.parameterId, entry.value == null ? "" : String(entry.value)])));
        setLoadedCustomerId(editId);
      })
      .catch((reason: unknown) => { if (!cancelled) setLoadError(reason instanceof Error ? reason.message : "دریافت مشتری انجام نشد."); })
      .finally(() => { if (!cancelled) setLoadingCustomer(false); });
    return () => { cancelled = true; };
  }, [editId]);

  const cityOptions = useMemo(
    () => cityOptionsForProvince(province),
    [province],
  );

  const customerTypeOptions = useMemo(
    () => mapOptions(definitions.customerTypes).map((option) => ({
      ...option,
      color: definitions.customerTypes?.find((item) => item.id === option.value)?.color,
    })),
    [definitions.customerTypes],
  );

  const industryOptions = useMemo(
    () => mapOptions(definitions.industries),
    [definitions.industries],
  );

  const purchasePowerOptions = useMemo(
    () => mapOptions(definitions.purchasePowers).map((option) => ({
      ...option,
      color: definitions.purchasePowers?.find((item) => item.id === option.value)?.color,
    })),
    [definitions.purchasePowers],
  );

  const referralSourceOptions = useMemo(
    () => mapOptions(definitions.referralSources),
    [definitions.referralSources],
  );

  const validate = (): CustomerFormErrors => ({
    fullName: validateCustomerName(fullName, "نام و نام خانوادگی مشتری", true, 50),
    businessName: validateCustomerName(businessName, "نام کسب‌وکار", false, 50),
    managerFullName: validateCustomerName(managerFullName, "نام و نام خانوادگی مدیر", false, 50),
    liaisonFullName: validateCustomerName(liaisonFullName, "نام مسئول رابط", false, 50),
    phone: validateCustomerPhone(phone),
    email: validateCustomerEmail(email),
    dateOfBirth: validateCustomerBirthDate(dateOfBirth),
    province: province && !provinceNameFor(province) ? "استان معتبری انتخاب کنید." : "",
    city: city && (!province || !cityNameFor(city, province))
      ? "شهر را از فهرست شهرهای استان انتخاب کنید." : "",
    postalCode: validateCustomerPostalCode(postalCode),
    address: address.trim().length > 500 ? "آدرس نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد." : "",
    purchasePowerAmount: validateCustomerPurchaseEstimate(purchasePowerAmount),
    purchasePowerId: !definitionsLoading && !definitionsError && purchasePowerId && !purchasePowerOptions.some((option) => option.value === purchasePowerId)
      ? "قدرت خرید انتخاب‌شده معتبر نیست." : "",
    customerTypeId: !definitionsLoading && !definitionsError && customerTypeId && !customerTypeOptions.some((option) => option.value === customerTypeId)
      ? "نوع مشتری انتخاب‌شده معتبر نیست." : "",
    industryId: !definitionsLoading && !definitionsError && industryId && !industryOptions.some((option) => option.value === industryId)
      ? "صنعت انتخاب‌شده معتبر نیست." : "",
    referralSourceId: !definitionsLoading && !definitionsError && referralSourceId && !referralSourceOptions.some((option) => option.value === referralSourceId)
      ? "راه آشنایی انتخاب‌شده معتبر نیست." : "",
  });

  const validateCustomerParameters = () => {
    for (const parameter of definitions.creditParameters || []) {
      const value = (creditValues[parameter.id] || "").trim();
      if (!value) continue;
      if (parameter.type === "number" && !Number.isFinite(Number(value))) {
        return `مقدار «${parameter.name}» باید عددی باشد.`;
      }
      if (parameter.type === "list" && !(parameter.options || []).includes(value)) {
        return `مقدار «${parameter.name}» را از فهرست انتخاب کنید.`;
      }
    }
    return "";
  };

  const submit = async () => {
    if (saving || (isEditing && (loadingCustomer || loadedCustomerId !== editId))) return;
    setSubmitError("");
    setCreatedCustomerId(null);
    const validation = validate();
    setFieldErrors(validation);
    if (hasFormErrors(validation)) return;
    const parameterError = validateCustomerParameters();
    if (parameterError) { setSubmitError(parameterError); return; }

    setSaving(true);
    setSubmitError("");

    try {
      const payload = {
        fullName: fullName.replace(/\s+/g, " ").trim(),
        businessName: businessName.trim() || null,
        managerFullName: managerFullName.trim() || null,
        liaisonFullName: liaisonFullName.trim() || null,
        phone,
        email: email.trim() || null,
        dateOfBirth: dateOfBirth || null,

        customerTypeId: customerTypeId || null,
        industryId: industryId || null,
        purchasePowerId: purchasePowerId || null,
        purchasePowerAmount: purchasePowerAmount === "" ? 0 : Number(purchasePowerAmount),
        referralSourceId: referralSourceId || null,

        province: provinceNameFor(province) || (isEditing && !provinceTouched ? originalProvinceName || null : null),
        city: cityNameFor(city, province) || (isEditing && !provinceTouched && !cityTouched ? originalCityName || null : null),
        postalCode: postalCode || null,
        address: address.trim() || null,
        creditParameterValues: (definitions.creditParameters || []).map((parameter) => ({
          parameterId: parameter.id,
          value: creditValues[parameter.id]?.trim() || null,
        })),

        ...(isEditing ? {} : { isActive: true, metadata: { customerStatus: "new" } }),
      };
      const response = isEditing
        ? await apiPatch<CreateCustomerResponse>(`/customers/${encodeURIComponent(editId!)}`, payload)
        : await apiPost<CreateCustomerResponse>("/customers", payload);
      const savedId = isEditing ? editId : response?.data?.id;
      if (storeImageFile && savedId) {
        const imagePayload = new FormData();
        imagePayload.append("image", storeImageFile);
        await apiPost(`/customers/${encodeURIComponent(savedId)}/store-image`, imagePayload);
      }
      if (isEditing) {
        if (response?.success !== true || response?.data?.id !== editId) {
          setSubmitError("ویرایش در سرور تأیید نشد یا شناسه مشتری برگشتی متفاوت است.");
          return;
        }
        navigate(profileUrl, { replace: true });
        return;
      }

      if (!response || response.success !== true) {
        setSubmitError(response?.message || "ثبت مشتری از سوی سرور تأیید نشد.");
        return;
      }
      if (response.created === false) {
        setSubmitError(response.message || "مشتری جدیدی ایجاد نشد؛ احتمالاً این شماره موبایل قبلاً ثبت شده است. لطفاً فهرست مشتریان را بررسی کنید.");
        return;
      }
      const newId = response.data?.id?.trim();
      if (!newId) {
        setSubmitError("سرور ثبت را گزارش کرده ولی شناسه مشتری را ارسال نکرده است. پیش از ثبت دوباره، فهرست مشتریان را بررسی کنید.");
        return;
      }

      // Only navigate to the customer actually registered; never use an
      // unverified ID (e.g. the ID of a pre-existing customer).
      let identity: CustomerIdentityResponse;
      try {
        identity = await apiGet<CustomerIdentityResponse>(`/customers/${encodeURIComponent(newId)}`);
      } catch {
        setSubmitError("ثبت به سرور ارسال شد اما تأیید پروفایل ممکن نبود. پیش از ثبت دوباره، مشتری را در فهرست جست‌وجو کنید.");
        return;
      }
      const record = identity?.data;
      const responsePhone = record?.mobile || record?.phone;
      const samePhone = !!responsePhone && normalizeIdentityMobile(responsePhone) === normalizeIdentityMobile(phone);
      if (identity?.success !== true || record?.id !== newId ||
          normalizeIdentityName(record?.fullName || "") !== normalizeIdentityName(fullName) || !samePhone) {
        setSubmitError("مشخصات پروفایل برگشتی با مشتری ثبت‌شده مطابقت ندارد؛ برای جلوگیری از نمایش مشتری اشتباه، لینک مشاهده غیرفعال شد. فهرست مشتریان را بررسی کنید.");
        return;
      }
      setCreatedCustomerId(newId);
      setAddedOpen(true);
    } catch (reason: unknown) {
      setSubmitError(
        reason instanceof Error
          ? reason.message
          : "ثبت مشتری انجام نشد. دوباره تلاش کنید.",
      );
    } finally {
      setSaving(false);
    }
  };

  const addAnotherCustomer = () => {
    setAddedOpen(false);
    setCreatedCustomerId(null);
    setFullName("");
    setBusinessName("");
    setStoreImage(null);
    setStoreImageFile(null);
    setStoreUploadProgress(0);
    setStoreUploadPaused(false);
    setManagerFullName("");
    setLiaisonFullName("");
    setPhone("");
    setEmail("");
    setDateOfBirth("");
    setCustomerTypeId(null);
    setIndustryId(null);
    setPurchasePowerId(null);
    setPurchasePowerAmount("");
    setReferralSourceId(null);
    setProvince(null);
    setCity(null);
    setPostalCode("");
    setAddress("");
    setCreditValues({});
    setFieldErrors({});
    setSubmitError("");
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => document.getElementById("customer-add-full-name")?.focus({ preventScroll: true }));
  };

  return (
    <>
      <main dir="rtl" className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={isEditing ? profileUrl : all_routes.customerExplorer}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i
                className="icon-arrow-right text-[15px]"
                style={{ transform: "none" }}
              />
            </Link>

            <div>
              <h1 className="font-display font-bold text-[19px]">
                {isEditing ? "ویرایش مشتری" : "افزودن مشتری"}
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                {isEditing ? "تکمیل و ویرایش اطلاعات مشتری" : "ایجاد پروفایل مشتری جدید"}
              </p>
            </div>
          </div>
        </div>

        {loadingCustomer ? <div className="surface-card p-5 mb-4 text-[12px]">در حال دریافت اطلاعات مشتری…</div> : null}
        {loadError ? <div className="mb-4 rounded-lg px-3 py-2.5 text-[12px] badge-soft badge-danger" role="alert">{loadError}</div> : null}
        {definitionsError ? (
          <div className="mb-4 rounded-lg px-3 py-2.5 text-[12px] badge-soft badge-danger">
            <i className="icon-alert-triangle text-[12px]" />
            {definitionsError}
          </div>
        ) : null}

        {(!isEditing || (!loadingCustomer && loadedCustomerId === editId)) ? <div className="space-y-4">
          <section className="surface-card p-5">
            <div className="mb-4">
              <h2 className="font-display font-bold text-[14px]">
                اطلاعات اصلی
              </h2>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                مشخصات پایه و اطلاعات تماس مشتری را وارد کنید.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  نام و نام خانوادگی مشتری
                  <span className="me-1 u-color-color-danger-600">*</span>
                </label>
                <input
                  id="customer-add-full-name"
                  type="text"
                  maxLength={50}
                  value={fullName}
                  onChange={(event) => updateName("fullName", event.target.value, setFullName, "نام و نام خانوادگی مشتری", true, 50)}
                  onBlur={() => setFieldError("fullName", validateCustomerName(fullName, "نام و نام خانوادگی مشتری", true, 50))}
                  className={`w-full field-control${fieldErrors.fullName ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.fullName || undefined}
                  aria-describedby={fieldErrors.fullName ? "customer-add-full-name-error" : undefined}
                  autoComplete="name"
                  disabled={saving}
                />
                <FieldError id="customer-add-full-name-error" message={fieldErrors.fullName} />
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  نام کسب‌وکار
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={businessName}
                  onChange={(event) => updateName("businessName", event.target.value, setBusinessName, "نام کسب‌وکار", false, 50)}
                  onBlur={() => setFieldError("businessName", validateCustomerName(businessName, "نام کسب‌وکار", false, 50))}
                  className={`w-full field-control${fieldErrors.businessName ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.businessName || undefined}
                  aria-describedby={fieldErrors.businessName ? "customer-add-businessName-error" : undefined}
                  disabled={saving}
                />
                <FieldError id="customer-add-businessName-error" message={fieldErrors.businessName} />
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  نام و نام خانوادگی مدیر
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={managerFullName}
                  onChange={(event) => updateName("managerFullName", event.target.value, setManagerFullName, "نام و نام خانوادگی مدیر", false, 50)}
                  onBlur={() => setFieldError("managerFullName", validateCustomerName(managerFullName, "نام و نام خانوادگی مدیر", false, 50))}
                  className={`w-full field-control${fieldErrors.managerFullName ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.managerFullName || undefined}
                  aria-describedby={fieldErrors.managerFullName ? "customer-add-managerFullName-error" : undefined}
                  disabled={saving}
                />
                <FieldError id="customer-add-managerFullName-error" message={fieldErrors.managerFullName} />
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  نام مسئول رابط
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={liaisonFullName}
                  onChange={(event) => updateName("liaisonFullName", event.target.value, setLiaisonFullName, "نام مسئول رابط", false, 50)}
                  onBlur={() => setFieldError("liaisonFullName", validateCustomerName(liaisonFullName, "نام مسئول رابط", false, 50))}
                  className={`w-full field-control${fieldErrors.liaisonFullName ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.liaisonFullName || undefined}
                  aria-describedby={fieldErrors.liaisonFullName ? "customer-add-liaisonFullName-error" : undefined}
                  disabled={saving}
                />
                <FieldError id="customer-add-liaisonFullName-error" message={fieldErrors.liaisonFullName} />
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  شماره موبایل
                  <span className="me-1 u-color-color-danger-600">*</span>
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  inputMode="numeric"
                  maxLength={11}
                  value={phone}
                  onChange={(event) => updateNumber("phone", event.target.value, 11)}
                  onBlur={() => setFieldError("phone", validateCustomerPhone(phone))}
                  className={`w-full field-control text-left${fieldErrors.phone ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.phone || undefined}
                  aria-describedby={fieldErrors.phone ? "customer-add-phone-error" : undefined}
                  autoComplete="tel"
                  disabled={saving}
                />
                <FieldError id="customer-add-phone-error" message={fieldErrors.phone} />
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  ایمیل
                </label>
                <input
                  type="email"
                  dir="ltr"
                  maxLength={150}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (fieldErrors.email) setFieldError("email", validateCustomerEmail(event.target.value));
                  }}
                  onBlur={() => setFieldError("email", validateCustomerEmail(email))}
                  className={`w-full field-control text-left${fieldErrors.email ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.email || undefined}
                  aria-describedby={fieldErrors.email ? "customer-add-email-error" : undefined}
                  autoComplete="email"
                  disabled={saving}
                />
                <FieldError id="customer-add-email-error" message={fieldErrors.email} />
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  تاریخ تولد
                </label>
                <DatePicker
                  value={dateOfBirth || null}
                  dateFormat="Y-m-d"
                  onChange={(_dates, dateStr) => {
                    setDateOfBirth(dateStr);
                    setFieldError("dateOfBirth", validateCustomerBirthDate(dateStr));
                  }}
                  className={`w-full field-control${fieldErrors.dateOfBirth ? " !border-danger-500" : ""}`}
                  disabled={saving}
                  maxDate="today"
                  placeholder="انتخاب تاریخ تولد"
                />
                <FieldError id="customer-add-birth-error" message={fieldErrors.dateOfBirth} />
              </div>

              <div>
                <label
                  htmlFor="referral_source"
                  className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                >
                  راه آشنایی
                </label>
                <Select
                  inputId="referral_source"
                  options={referralSourceOptions}
                  value={referralSourceId}
                  onChange={(value) => {
                    setReferralSourceId(value);
                    setFieldError("referralSourceId", value && !referralSourceOptions.some((option) => option.value === value)
                      ? "راه آشنایی انتخاب‌شده معتبر نیست." : "");
                  }}
                  placeholder="بدون انتخاب"
                  isSearchable
                  isClearable
                  isDisabled={saving || definitionsLoading}
                  hasError={!!fieldErrors.referralSourceId}
                  aria-describedby={fieldErrors.referralSourceId ? "customer-add-referralSourceId-error" : undefined}
                />
                <FieldError id="customer-add-referralSourceId-error" message={fieldErrors.referralSourceId} />
              </div>

              <div>
                <label
                  htmlFor="industry"
                  className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                >
                  صنعت
                </label>
                <Select
                  inputId="industry"
                  options={industryOptions}
                  value={industryId}
                  onChange={(value) => {
                    setIndustryId(value);
                    setFieldError("industryId", value && !industryOptions.some((option) => option.value === value)
                      ? "صنعت انتخاب‌شده معتبر نیست." : "");
                  }}
                  placeholder="بدون انتخاب"
                  isSearchable
                  isClearable
                  isDisabled={saving || definitionsLoading}
                  hasError={!!fieldErrors.industryId}
                  aria-describedby={fieldErrors.industryId ? "customer-add-industryId-error" : undefined}
                />
                <FieldError id="customer-add-industryId-error" message={fieldErrors.industryId} />
              </div>
            </div>
          </section>

          {(definitions.creditParameters || []).length ? (
            <section className="surface-card p-5">
              <div className="mb-4">
                <h2 className="font-display font-bold text-[14px]">پارامترهای مشتری</h2>
                <p className="text-[11.5px] mt-1 u-color-text-tertiary">اطلاعات تکمیلی مشتری را بر اساس پارامترهای تعریف‌شده وارد کنید.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {(definitions.creditParameters || []).map((parameter) => {
                  const value = creditValues[parameter.id] || "";
                  const setValue = (next: string) => setCreditValues((current) => ({ ...current, [parameter.id]: next }));
                  return <div key={parameter.id}>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">{parameter.name}</label>
                    {parameter.type === "list" ? <Select
                      inputId={`customer-parameter-${parameter.id}`}
                      options={(parameter.options || []).map((option) => ({ value: option, label: option }))}
                      value={value || null}
                      onChange={(next) => setValue(next || "")}
                      placeholder="بدون انتخاب"
                      isSearchable={(parameter.options || []).length > 6}
                      isClearable
                      isDisabled={saving || definitionsLoading}
                    /> : <input
                      type={parameter.type === "number" ? "number" : "text"}
                      inputMode={parameter.type === "number" ? "decimal" : undefined}
                      value={value}
                      onChange={(event) => setValue(event.target.value)}
                      className="w-full field-control"
                      disabled={saving || definitionsLoading}
                    />}
                  </div>;
                })}
              </div>
            </section>
          ) : null}

          <section className="surface-card p-5">
            <div className="mb-4">
              <h2 className="font-display font-bold text-[14px]">
                پرسونای مشتری
              </h2>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                جایگاه و ویژگی‌های مشتری را برای تحلیل و فروش مشخص کنید.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              <fieldset className="sm:col-span-2 xl:col-span-3" disabled={saving || definitionsLoading}>
                <legend className="mb-2 text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  نوع مشتری
                </legend>
                {definitionsLoading ? (
                  <div className="rounded-lg border px-3 py-4 text-center text-[11px] u-border-color-border-subtle u-color-text-tertiary">
                    در حال دریافت انواع مشتری…
                  </div>
                ) : customerTypeOptions.length ? (
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {customerTypeOptions.map((option) => {
                      const selected = customerTypeId === option.value;
                      const color = selectedCustomerTypeColor(option.color);
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            const value = selected ? null : option.value;
                            setCustomerTypeId(value);
                            setFieldError("customerTypeId", "");
                          }}
                          className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-[12px] font-semibold transition-colors ${selected ? "text-white shadow-sm" : "border-[#d1d5db] bg-[#f3f4f6] text-[#6b7280] hover:bg-[#e5e7eb]"}`}
                          style={selected ? { backgroundColor: color, borderColor: color } : undefined}
                          aria-pressed={selected}
                        >
                          <i className="icon-user text-[14px]" aria-hidden="true" />
                          <span>{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-lg border px-3 py-4 text-center text-[11px] u-border-color-border-subtle u-color-text-tertiary">
                    {definitionsError ? "دریافت انواع مشتری از سرور انجام نشد." : "نوع مشتری فعالی یافت نشد؛ گزینه‌ها را در ادمین بررسی کنید."}
                  </div>
                )}
                <FieldError id="customer-add-customerTypeId-error" message={fieldErrors.customerTypeId} />
              </fieldset>

              <fieldset className="sm:col-span-2 xl:col-span-3" disabled={saving || definitionsLoading}>
                <legend className="mb-2 text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  قدرت خرید
                </legend>
                {definitionsLoading ? (
                  <div className="rounded-lg border px-3 py-4 text-center text-[11px] u-border-color-border-subtle u-color-text-tertiary">
                    در حال دریافت قدرت خرید…
                  </div>
                ) : purchasePowerOptions.length ? (
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {purchasePowerOptions.map((option) => {
                      const selected = purchasePowerId === option.value;
                      const color = selectedCustomerTypeColor(option.color);
                      return <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          const value = selected ? null : option.value;
                          setPurchasePowerId(value);
                          setFieldError("purchasePowerId", "");
                        }}
                        className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-[12px] font-semibold transition-colors ${selected ? "text-white shadow-sm" : "border-[#d1d5db] bg-[#f3f4f6] text-[#6b7280] hover:bg-[#e5e7eb]"}`}
                        style={selected ? { backgroundColor: color, borderColor: color } : undefined}
                        aria-pressed={selected}
                      >
                        <i className="icon-wallet text-[14px]" aria-hidden="true" />
                        <span>{option.label}</span>
                      </button>;
                    })}
                  </div>
                ) : (
                  <div className="rounded-lg border px-3 py-4 text-center text-[11px] u-border-color-border-subtle u-color-text-tertiary">
                    {definitionsError ? "دریافت قدرت خرید از سرور انجام نشد." : "قدرت خرید فعالی یافت نشد؛ گزینه‌ها را در ادمین بررسی کنید."}
                  </div>
                )}
                <FieldError id="customer-add-power-error" message={fieldErrors.purchasePowerId} />
              </fieldset>

              <div className="sm:col-span-2 xl:col-span-3">
                <PurchaseLikelihoodGauge
                  id="customer_purchase_estimate"
                  value={purchasePowerAmount}
                  onChange={(nextValue) => {
                    setPurchasePowerAmount(nextValue);
                    if (fieldErrors.purchasePowerAmount) setFieldError("purchasePowerAmount", validateCustomerPurchaseEstimate(nextValue));
                  }}
                  disabled={saving}
                  invalid={!!fieldErrors.purchasePowerAmount}
                  describedBy={fieldErrors.purchasePowerAmount ? "customer-estimate-error" : undefined}
                />
                <FieldError id="customer-estimate-error" message={fieldErrors.purchasePowerAmount} />
              </div>
            </div>
          </section>

          <section className="surface-card p-5">
            <div className="mb-4">
              <h2 className="font-display font-bold text-[14px]">
                موقعیت و نشانی
              </h2>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                اطلاعات مکانی برای ارسال، پیگیری و گزارش‌های منطقه‌ای استفاده می‌شود.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="customer_province"
                  className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                >
                  استان
                </label>
                <Select
                  inputId="customer_province"
                  options={provinceOptions}
                  value={province}
                  onChange={(value) => {
                    setProvince(value);
                    setProvinceTouched(true);
                    setCityTouched(true);
                    setCity(null);
                    setFieldError("province", value && !provinceNameFor(value) ? "استان معتبری انتخاب کنید." : "");
                    setFieldError("city", "");
                  }}
                  placeholder="انتخاب استان"
                  isSearchable
                  isClearable
                  isDisabled={saving}
                  hasError={!!fieldErrors.province}
                  aria-describedby={fieldErrors.province ? "customer-add-province-error" : undefined}
                />
                <FieldError id="customer-add-province-error" message={fieldErrors.province} />
              </div>

              <div>
                <label
                  htmlFor="customer_city"
                  className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                >
                  شهر
                </label>
                <Select
                  inputId="customer_city"
                  options={cityOptions}
                  value={city}
                  onChange={(value) => {
                    setCity(value);
                    setCityTouched(true);
                    setFieldError("city", value && (!province || !cityNameFor(value, province))
                      ? "شهر را از فهرست شهرهای استان انتخاب کنید." : "");
                  }}
                  placeholder={
                    province ? "انتخاب شهر" : "ابتدا استان را انتخاب کنید"
                  }
                  isSearchable
                  isClearable
                  isDisabled={saving || !province}
                  hasError={!!fieldErrors.city}
                  aria-describedby={fieldErrors.city ? "customer-add-city-error" : undefined}
                />
                <FieldError id="customer-add-city-error" message={fieldErrors.city} />
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  کد پستی
                </label>
                <input
                  type="text"
                  dir="ltr"
                  inputMode="numeric"
                  maxLength={10}
                  value={postalCode}
                  onChange={(event) => updateNumber("postalCode", event.target.value, 10)}
                  onBlur={() => setFieldError("postalCode", validateCustomerPostalCode(postalCode))}
                  className={`w-full field-control text-left${fieldErrors.postalCode ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.postalCode || undefined}
                  aria-describedby={fieldErrors.postalCode ? "customer-add-postal-error" : undefined}
                  autoComplete="postal-code"
                  disabled={saving}
                />
                <FieldError id="customer-add-postal-error" message={fieldErrors.postalCode} />
              </div>

              <div className="sm:col-span-3">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  آدرس
                </label>
                <textarea
                  rows={3}
                  value={address}
                  maxLength={500}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    if (fieldErrors.address) setFieldError("address", event.target.value.trim().length > 500 ? "آدرس نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد." : "");
                  }}
                  className={`w-full field-control min-h-[92px] resize-y py-2.5${fieldErrors.address ? " !border-danger-500" : ""}`}
                  aria-invalid={!!fieldErrors.address || undefined}
                  aria-describedby={fieldErrors.address ? "customer-add-address-error" : undefined}
                  autoComplete="street-address"
                  disabled={saving}
                />
                <FieldError id="customer-add-address-error" message={fieldErrors.address} />
              </div>
            </div>
          </section>

          <section className="surface-card p-5">
            <div className="mb-4"><h2 className="font-display font-bold text-[14px]">عکس مغازه و فروشگاه</h2><p className="text-[11.5px] mt-1 u-color-text-tertiary">تصویر محل کسب‌وکار مشتری را برای شناسایی و پیگیری ذخیره کنید.</p></div>
            <div className="rounded-xl border border-dashed border-[var(--border-subtle)] p-4">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-xl u-background-surface-sunken"><span className="text-[11px] u-color-text-tertiary">{storeImageFile ? <img src={URL.createObjectURL(storeImageFile)} alt="پیش‌نمایش فروشگاه" className="h-full w-full object-cover" /> : storeImage ? <img src={apiAssetUrl(storeImage)} alt="عکس فروشگاه" className="h-full w-full object-cover" /> : <i className="icon-image text-[28px]" />}</span></div>
                <div className="w-full min-w-0"><label htmlFor="customer-store-image" className="btn btn-outline !text-[12px] cursor-pointer"><i className="icon-upload-cloud text-[13px]" />انتخاب تصویر</label><input id="customer-store-image" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={saving} onChange={(event) => { const file = event.target.files?.[0] || null; if (file && file.size > 5 * 1024 * 1024) { setSubmitError("حجم تصویر فروشگاه نباید بیشتر از ۵ مگابایت باشد."); return; } setSubmitError(""); setStoreImageFile(file); setStoreUploadProgress(file ? 8 : 0); setStoreUploadPaused(false); }} /><p className="mt-2 text-[11px] u-color-text-tertiary">فرمت‌های JPG، PNG یا WebP · حداکثر ۵ مگابایت</p>{storeImageFile ? <div className="mt-4 space-y-2"><div className="flex items-center justify-between text-[11px] u-color-text-tertiary"><span>{storeUploadPaused ? "آپلود متوقف شده" : storeUploadProgress >= 100 ? "آماده ذخیره" : "در حال آماده‌سازی تصویر"}</span><span>{storeUploadProgress.toLocaleString("fa-IR")}٪</span></div><div className="h-2 overflow-hidden rounded-full u-background-surface-sunken"><div className="h-full rounded-full u-background-color-primary-600 transition-all" style={{ width: `${storeUploadProgress}%` }} /></div><div className="flex gap-2"><button type="button" className="btn btn-outline btn-sm !text-[11px]" disabled={saving || storeUploadProgress >= 100} onClick={() => setStoreUploadPaused((value) => !value)}><i className={storeUploadPaused ? "icon-play" : "icon-pause"} />{storeUploadPaused ? "ادامه" : "توقف"}</button><button type="button" className="btn btn-outline btn-sm !text-[11px] u-color-color-danger-600" disabled={saving} onClick={() => { setStoreImageFile(null); setStoreUploadProgress(0); setStoreUploadPaused(false); }}><i className="icon-trash-2" />حذف</button></div></div> : null}</div>
              </div>
            </div>
          </section>

          {submitError ? (
            <div className="rounded-lg px-3 py-2.5 text-[12px] badge-soft badge-danger">
              <i className="icon-alert-triangle text-[12px]" />
              {submitError}
            </div>
          ) : null}
        </div> : null}
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div dir="rtl" className="px-4 lg:px-6 py-4 flex items-center justify-start gap-2">
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={() => void submit()}
            disabled={saving || (isEditing && (loadingCustomer || loadedCustomerId !== editId))}
          >
            <i
              className={
                saving
                  ? "icon-loader-circle animate-spin text-[13px]"
                  : "icon-check text-[13px]"
              }
            />
            {saving ? (isEditing ? "در حال ذخیره…" : "در حال ثبت…") : isEditing ? "ذخیره تغییرات" : "ثبت مشتری"}
          </button>
          <Link to={isEditing ? profileUrl : all_routes.customerExplorer} className="btn btn-outline !text-[12.5px]">انصراف</Link>
        </div>
      </div>

      <PublishSuccessModal
        open={!isEditing && addedOpen}
        onClose={() => setAddedOpen(false)}
        title="مشتری ثبت شد"
        message="پروفایل مشتری با موفقیت ایجاد شد."
        viewLabel={createdCustomerId ? "مشاهده مشتری" : "مشاهده مشتریان"}
        viewTo={
          createdCustomerId
            ? `${all_routes.customerProfile}/${encodeURIComponent(createdCustomerId)}`
            : all_routes.customerExplorer
        }
        addAnotherLabel="افزودن مشتری دیگر"
        addAnotherTo={all_routes.customerAdd}
        onAddAnother={addAnotherCustomer}
        addAnotherFirst
      />

    </>
  );
};

export default CustomerAdd;
