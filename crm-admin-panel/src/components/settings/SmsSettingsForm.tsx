"use client";

import {
  BadgePercent,
  BookOpen,
  CheckCircle2,
  FileText,
  KeyRound,
  Loader2,
  MessageSquareText,
  Save,
  Send,
  Server,
  Settings2,
  TestTube2,
  UserRound,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import Button from "@/components/ui/Button";
import Switch from "@/components/ui/Switch";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import { toast } from "@/components/ui/Toast";
import {
  adminSmsApi,
  type AdminSmsEventKey,
  type AdminSmsProvider,
  type AdminSmsSettings,
  type AdminSmsTemplate,
  type AdminSmsTemplates,
} from "@/lib/sms-api";

type FormState = {
  enabled: boolean;
  provider: AdminSmsProvider;
  baseUrl: string;
  username: string;
  senderLine: string;
  apiKey: string;
  salesManagerMobile: string;
  dailyReportTime: string;
  timezone: string;
  templates: AdminSmsTemplates;
};

type EditableEventKey =
  | "welcome"
  | "invoice_created"
  | "campaign_discount"
  | "catalog_new_models";

const PROVIDER_BASE_URLS: Record<AdminSmsProvider, string> = {
  faraz_sms: "https://api.iranpayamak.com/ws/v1",
  iran_payamak: "https://api.iranpayamak.com/ws/v1",
  kavenegar: "https://api.kavenegar.com/v1",
  sms_ir: "https://api.sms.ir",
};

const providerOptions = [
  { value: "iran_payamak", label: "ایران پیامک / فراز SMS" },
  { value: "kavenegar", label: "کاوه‌نگار" },
  { value: "sms_ir", label: "SMS.ir" },
];

const defaultTemplates: AdminSmsTemplates = {
  otp: {
    enabled: true,
    patternCode: "",
    messageTemplate: "کد تایید شما: {{code}}",
    variableOrder: ["code"],
  },
  welcome: {
    enabled: false,
    patternCode: "",
    messageTemplate: "سلام {{name}}، به مجموعه ما خوش آمدید.",
    variableOrder: ["name"],
  },
  invoice_created: {
    enabled: false,
    patternCode: "",
    messageTemplate:
      "{{name}} عزیز، فاکتور شماره {{invoiceNumber}} ثبت شد. مشاهده فاکتور: {{invoiceLink}}",
    variableOrder: ["name", "invoiceNumber", "invoiceLink", "amount"],
  },
  campaign_discount: {
    enabled: false,
    patternCode: "",
    messageTemplate:
      "{{name}} عزیز، {{campaignTitle}} با تخفیف {{discount}} فعال شد. {{campaignLink}}",
    variableOrder: ["name", "campaignTitle", "discount", "campaignLink"],
  },
  catalog_new_models: {
    enabled: false,
    patternCode: "",
    messageTemplate:
      "{{name}} عزیز، کاتالوگ و مدل‌های جدید آماده است: {{catalogLink}}",
    variableOrder: ["name", "catalogTitle", "catalogLink"],
  },
  broadcast: {
    enabled: true,
    patternCode: "",
    messageTemplate: "{{message}}",
    variableOrder: ["message"],
  },
};

const eventMeta: Array<{
  key: EditableEventKey;
  title: string;
  description: string;
  icon: typeof MessageSquareText;
  variables: string[];
}> = [
  {
    key: "welcome",
    title: "خوش‌آمدگویی",
    description: "پس از ثبت یا شروع همکاری مشتری، پیام خوش‌آمدگویی ارسال شود.",
    icon: UserRound,
    variables: ["name"],
  },
  {
    key: "invoice_created",
    title: "ارسال لینک فاکتور",
    description: "پس از ایجاد فاکتور، لینک مشاهده فاکتور برای مشتری ارسال شود.",
    icon: FileText,
    variables: ["name", "invoiceNumber", "invoiceLink", "amount"],
  },
  {
    key: "campaign_discount",
    title: "کمپین و تخفیف",
    description: "اطلاع‌رسانی کمپین‌ها و تخفیف‌های فعال برای مشتری ارسال شود.",
    icon: BadgePercent,
    variables: ["name", "campaignTitle", "discount", "campaignLink"],
  },
  {
    key: "catalog_new_models",
    title: "کاتالوگ و مدل‌های جدید",
    description: "لینک کاتالوگ یا معرفی مدل‌های جدید برای مشتری ارسال شود.",
    icon: BookOpen,
    variables: ["name", "catalogTitle", "catalogLink"],
  },
];

function cloneTemplates(source: AdminSmsTemplates): AdminSmsTemplates {
  return Object.fromEntries(
    Object.entries(source).map(([key, value]) => [
      key,
      {
        ...value,
        variableOrder: [...value.variableOrder],
      },
    ]),
  ) as AdminSmsTemplates;
}

function emptyForm(): FormState {
  return {
    enabled: false,
    provider: "iran_payamak",
    baseUrl: PROVIDER_BASE_URLS.iran_payamak,
    username: "",
    senderLine: "",
    apiKey: "",
    salesManagerMobile: "",
    dailyReportTime: "20:00",
    timezone: "Asia/Tehran",
    templates: cloneTemplates(defaultTemplates),
  };
}

function toForm(settings: AdminSmsSettings): FormState {
  const provider =
    settings.provider === "faraz_sms" ? "iran_payamak" : settings.provider;
  return {
    enabled: settings.enabled,
    provider,
    baseUrl:
      (settings.provider === "faraz_sms" ? null : settings.baseUrl) ||
      PROVIDER_BASE_URLS[provider],
    username: settings.username || "",
    senderLine: settings.senderLine || "",
    apiKey: "",
    salesManagerMobile: settings.salesManagerMobile || "",
    dailyReportTime: settings.dailyReportTime || "20:00",
    timezone: settings.timezone || "Asia/Tehran",
    templates: cloneTemplates(settings.templates || defaultTemplates),
  };
}

function statusMeta(settings: AdminSmsSettings | null) {
  if (!settings) {
    return {
      label: "تنظیم نشده",
      icon: Server,
      className:
        "border-gray-200 bg-gray-50 text-gray-500 dark:border-[#2b2b2b] dark:bg-[#101010] dark:text-gray-400",
    };
  }

  if (settings.lastConnectionStatus === "connected") {
    return {
      label: "اتصال موفق",
      icon: CheckCircle2,
      className:
        "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    };
  }

  if (settings.lastConnectionStatus === "failed") {
    return {
      label: "خطا در اتصال",
      icon: XCircle,
      className:
        "border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400",
    };
  }

  return {
    label: "تست نشده",
    icon: Server,
    className:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400",
  };
}

function normalizeVariableOrder(value: string): string[] {
  return Array.from(
    new Set(
      value
        .split(/[,،\n]+/)
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );
}

export default function SmsSettingsForm() {
  const [settings, setSettings] = useState<AdminSmsSettings | null>(null);
  const [form, setForm] = useState<FormState>(() => emptyForm());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testingEvent, setTestingEvent] = useState<EditableEventKey | null>(null);
  const [testMobile, setTestMobile] = useState("");
  const [dirty, setDirty] = useState(false);

  const status = useMemo(() => statusMeta(settings), [settings]);
  const StatusIcon = status.icon;

  const load = async () => {
    setLoading(true);

    try {
      const result = await adminSmsApi.get();
      setSettings(result);
      setForm(toForm(result));
      setDirty(false);
    } catch (error) {
      toast.error(
        "دریافت تنظیمات پیامک ناموفق بود",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setDirty(true);
  };

  const updateTemplate = <K extends keyof AdminSmsTemplate>(
    event: AdminSmsEventKey,
    key: K,
    value: AdminSmsTemplate[K],
  ) => {
    setForm((current) => ({
      ...current,
      templates: {
        ...current.templates,
        [event]: {
          ...current.templates[event],
          [key]: value,
        },
      },
    }));
    setDirty(true);
  };

  const changeProvider = (provider: AdminSmsProvider) => {
    setForm((current) => {
      const oldDefault = PROVIDER_BASE_URLS[current.provider];
      const nextDefault = PROVIDER_BASE_URLS[provider];
      const shouldReplaceBaseUrl =
        !current.baseUrl.trim() || current.baseUrl.trim() === oldDefault;

      return {
        ...current,
        provider,
        baseUrl: shouldReplaceBaseUrl ? nextDefault : current.baseUrl,
      };
    });
    setDirty(true);
  };

  const validate = () => {
    if (!form.enabled) {
      toast.warning(
        "سرویس پیامک هنوز فعال نشده است",
        "لطفاً ابتدا گزینه فعال بودن سامانه پیام کوتاه را روشن نمایید.",
      );
      return false;
    }

    if (form.enabled && !form.senderLine.trim()) {
      toast.warning(
        "شماره خط ارسال وارد نشده است",
        "برای فعال‌سازی سامانه، شماره خط ارسال الزامی است.",
      );
      return false;
    }

    if (form.enabled && !settings?.hasApiKey && !form.apiKey.trim()) {
      toast.warning(
        "API Key وارد نشده است",
        "برای ثبت اولیه و فعال‌سازی سامانه API Key الزامی است.",
      );
      return false;
    }

    const missingPattern = eventMeta.find(
      ({ key }) =>
        form.templates[key].enabled && !form.templates[key].patternCode.trim(),
    );
    if (missingPattern) {
      toast.warning(
        `کد پترن «${missingPattern.title}» وارد نشده است`,
        "برای هر پیامک فعال، ثبت کد Pattern الزامی است.",
      );
      return false;
    }

    if (
      form.salesManagerMobile.trim() &&
      !/^09\d{9}$/.test(form.salesManagerMobile.trim())
    ) {
      toast.warning(
        "شماره مدیر فروش معتبر نیست",
        "شماره موبایل را با فرمت 09xxxxxxxxx وارد کنید.",
      );
      return false;
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(form.dailyReportTime)) {
      toast.warning(
        "ساعت گزارش روزانه معتبر نیست",
        "فرمت صحیح مانند 20:00 است.",
      );
      return false;
    }

    return true;
  };

  const save = async () => {
    if (!validate()) return;

    setSaving(true);

    try {
      const saved = await adminSmsApi.save({
        enabled: form.enabled,
        provider: form.provider,
        baseUrl: form.baseUrl.trim(),
        username: form.username.trim(),
        senderLine: form.senderLine.trim(),
        ...(form.apiKey.trim() ? { apiKey: form.apiKey.trim() } : {}),
        templates: form.templates,
        salesManagerMobile: form.salesManagerMobile.trim(),
        dailyReportTime: form.dailyReportTime,
        timezone: form.timezone.trim() || "Asia/Tehran",
      });

      setSettings(saved);
      setForm(toForm(saved));
      setDirty(false);

      toast.success(
        "تنظیمات پیامک ذخیره شد",
        "تنظیمات مرکزی سامانه پیام کوتاه بروزرسانی شد.",
      );
    } catch (error) {
      toast.error(
        "ذخیره تنظیمات پیامک ناموفق بود",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  };

  const test = async () => {
    if (dirty) {
      toast.warning(
        "تغییرات ذخیره نشده است",
        "ابتدا تنظیمات را ذخیره کنید تا تست دقیقاً روی اطلاعات فعال سرور انجام شود.",
      );
      return;
    }

    if (!settings?.hasApiKey) {
      toast.warning(
        "API Key ذخیره نشده است",
        "ابتدا اطلاعات اتصال را ذخیره کنید.",
      );
      return;
    }

    setTesting(true);

    try {
      const result = await adminSmsApi.test();

      if (result.connection) {
        setSettings(result.connection);
        setForm(toForm(result.connection));
      } else {
        await load();
      }

      if (result.success) {
        toast.success("تست اتصال موفق بود", result.message);
      } else {
        toast.error("تست اتصال ناموفق بود", result.message);
      }
    } catch (error) {
      await load();
      toast.error(
        "تست اتصال ناموفق بود",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setTesting(false);
    }
  };

  const testEvent = async (event: EditableEventKey) => {
    if (dirty) {
      toast.warning("تغییرات ذخیره نشده است", "ابتدا تنظیمات را ذخیره کنید.");
      return;
    }
    if (!/^09\d{9}$/.test(testMobile.trim())) {
      toast.warning("شماره تست معتبر نیست", "شماره را با فرمت 09xxxxxxxxx وارد کنید.");
      return;
    }

    setTestingEvent(event);
    try {
      const result = await adminSmsApi.testEvent(event, testMobile.trim());
      if (result.success) {
        toast.success("پیامک تست ارسال شد", result.messageId ? `شناسه: ${result.messageId}` : undefined);
      } else {
        toast.error("ارسال پیامک تست ناموفق بود", result.error || undefined);
      }
    } catch (error) {
      toast.error("ارسال پیامک تست ناموفق بود", error instanceof Error ? error.message : undefined);
    } finally {
      setTestingEvent(null);
    }
  };

  if (loading) {
    return (
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="flex min-h-[360px] items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Loader2 className="h-5 w-5 animate-spin text-[#3b82f6]" />
          در حال دریافت تنظیمات سامانه پیام کوتاه...
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section className="overflow-visible rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-[#3b82f6]">
              <MessageSquareText size={20} />
            </span>

            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                اتصال مرکزی پیامک
              </h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500 dark:text-gray-400">
                تمام بخش‌های CRM از همین اتصال استفاده می‌کنند؛ اطلاعات
                سرویس‌دهنده را فقط در این صفحه مدیریت کنید.
              </p>
            </div>
          </div>

          <span
            className={`inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-bold ${status.className}`}
          >
            <StatusIcon size={14} />
            {status.label}
          </span>
        </header>

        <div className="space-y-6 p-6">
          <section className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-[#2b2b2b] dark:bg-[#0d0d0d]">
            <Switch
              checked={form.enabled}
              onChange={(value) => update("enabled", value)}
              label="فعال بودن سامانه پیام کوتاه"
              description="اگر غیرفعال باشد، ارسال‌های رویدادی و عمومی از هسته مرکزی SMS انجام نمی‌شوند."
              disabled={saving || testing}
            />
          </section>

          <section>
            <div className="mb-4 flex items-center gap-2">
              <Settings2 size={18} className="text-[#3b82f6]" />
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  اطلاعات سرویس‌دهنده
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Provider و اطلاعات احراز هویت اتصال را مشخص کنید.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <CustomDropdown
                label="سامانه پیام کوتاه"
                required
                value={form.provider}
                onChange={(value) => changeProvider(value as AdminSmsProvider)}
                options={providerOptions}
                placeholder="سرویس‌دهنده را انتخاب کنید"
                searchable={false}
                disabled={saving || testing}
              />

              <InputField
                label="شماره خط ارسال"
                required={form.enabled}
                dir="ltr"
                value={form.senderLine}
                onChange={(event) => update("senderLine", event.target.value)}
                disabled={saving || testing}
                placeholder="5000xxxxxxxx"
              />

              <InputField
                label="API Key"
                required={form.enabled && !settings?.hasApiKey}
                type="password"
                dir="ltr"
                value={form.apiKey}
                onChange={(event) => update("apiKey", event.target.value)}
                disabled={saving || testing}
                placeholder={
                  settings?.hasApiKey
                    ? "برای تغییر، API Key جدید را وارد کنید"
                    : "API Key"
                }
                isValidated={Boolean(settings?.hasApiKey)}
                validationText="ذخیره شده و رمزنگاری شده"
              />

              <div className="md:col-span-2">
                <InputField
                  label="Base URL"
                  dir="ltr"
                  value={form.baseUrl}
                  onChange={(event) => update("baseUrl", event.target.value)}
                  disabled={saving || testing}
                  placeholder={PROVIDER_BASE_URLS[form.provider]}
                />
                <p className="mt-2 text-xs leading-6 text-gray-500 dark:text-gray-400">
                  معمولاً نیازی به تغییر این آدرس نیست؛ فقط در صورت تغییر
                  Endpoint سرویس‌دهنده آن را ویرایش کنید.
                </p>
              </div>
            </div>
          </section>

          {settings?.lastError ? (
            <section className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
              <div className="mb-1 font-bold">آخرین خطای اتصال</div>
              {settings.lastError}
            </section>
          ) : null}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {settings?.lastConnectedAt
              ? `آخرین اتصال موفق: ${new Date(settings.lastConnectedAt).toLocaleString("fa-IR")}`
              : settings?.updatedAt
                ? `آخرین ذخیره: ${new Date(settings.updatedAt).toLocaleString("fa-IR")}`
                : "هنوز تنظیمات پیامک در دیتابیس ذخیره نشده است."}
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              icon={TestTube2}
              loading={testing}
              disabled={saving || testing || !settings?.hasApiKey}
              onClick={() => void test()}
            >
              تست اتصال
            </Button>

            <Button
              type="button"
              icon={Save}
              loading={saving}
              disabled={saving || testing}
              onClick={() => void save()}
            >
              ذخیره تنظیمات
            </Button>
          </div>
        </footer>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
              <Send size={20} />
            </span>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                پیامک‌های خودکار
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                هر رویداد را مستقل فعال کنید و متن یا کد Pattern همان پیام را
                تنظیم کنید.
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-5 p-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-[#2b2b2b] dark:bg-[#0d0d0d]">
            <InputField
              label="شماره موبایل دریافت‌کننده تست"
              dir="ltr"
              value={testMobile}
              onChange={(event) => setTestMobile(event.target.value)}
              disabled={saving || testing || testingEvent !== null}
              placeholder="09xxxxxxxxx"
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              دکمه تست هر رویداد یک پیامک واقعی با تنظیمات ذخیره‌شده ارسال می‌کند.
            </p>
          </div>

          {eventMeta.map((meta, index) => {
            const template = form.templates[meta.key];
            const Icon = meta.icon;

            return (
              <section
                key={meta.key}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50/70 dark:border-[#2b2b2b] dark:bg-[#0d0d0d]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 bg-white px-5 py-4 dark:border-[#2b2b2b] dark:bg-[#161616]">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3b82f6]/10 text-[#3b82f6]">
                      <Icon size={18} />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-400">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-bold text-gray-900 dark:text-white">
                          {meta.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-gray-400">
                        {meta.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-[180px] items-center gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      icon={Send}
                      loading={testingEvent === meta.key}
                      disabled={saving || testing || testingEvent !== null}
                      onClick={() => void testEvent(meta.key)}
                    >
                      تست ارسال
                    </Button>
                    <div className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 dark:border-[#2b2b2b] dark:bg-[#0d0d0d]">
                    <Switch
                      checked={template.enabled}
                      onChange={(value) =>
                        updateTemplate(meta.key, "enabled", value)
                      }
                      label={template.enabled ? "فعال" : "غیرفعال"}
                      description="کنترل مستقل این پیامک"
                      disabled={saving || testing}
                    />
                    </div>
                  </div>
                </div>

                <div className={template.enabled ? "space-y-5 p-5" : "hidden"}>
                  <div className="grid gap-5 md:grid-cols-2">
                    <InputField
                      label="کد Pattern / Body ID"
                      dir="ltr"
                      value={template.patternCode}
                      onChange={(event) =>
                        updateTemplate(
                          meta.key,
                          "patternCode",
                          event.target.value,
                        )
                      }
                      disabled={saving || testing}
                      placeholder="کد پترن تعریف‌شده در پنل سرویس‌دهنده"
                    />

                    <InputField
                      label="ترتیب متغیرهای Pattern"
                      dir="ltr"
                      value={template.variableOrder.join(", ")}
                      onChange={(event) =>
                        updateTemplate(
                          meta.key,
                          "variableOrder",
                          normalizeVariableOrder(event.target.value),
                        )
                      }
                      disabled={saving || testing}
                      placeholder={meta.variables.join(", ")}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      متن پیام
                    </label>
                    <textarea
                      value={template.messageTemplate}
                      onChange={(event) =>
                        updateTemplate(
                          meta.key,
                          "messageTemplate",
                          event.target.value,
                        )
                      }
                      disabled={saving || testing}
                      rows={3}
                      className="w-full resize-y rounded-xl border border-gray-200 bg-white p-3 text-sm leading-7 text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#2b2b2b] dark:bg-[#161616] dark:text-white dark:placeholder:text-gray-600"
                    />

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        متغیرهای قابل استفاده:
                      </span>
                      {meta.variables.map((variable) => (
                        <code
                          key={variable}
                          className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] text-[#3b82f6] dark:border-[#2b2b2b] dark:bg-[#161616]"
                          dir="ltr"
                        >
                          {`{{${variable}}}`}
                        </code>
                      ))}
                    </div>
                  </div>

                  {template.patternCode.trim() ? (
                    <div className="flex gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-6 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
                      <KeyRound className="mt-0.5 h-4 w-4 shrink-0" />
                      نام و ترتیب متغیرها باید دقیقاً با Pattern تعریف‌شده در
                      پنل سرویس‌دهنده یکسان باشد.
                    </div>
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
          <div className="text-xs leading-6 text-gray-500 dark:text-gray-400">
            فعال‌کردن این گزینه‌ها فقط تنظیمات رویداد را آماده می‌کند؛ رویدادهای
            فاکتور، خوش‌آمدگویی، کمپین و کاتالوگ از هسته مرکزی پیامک به همین
            تنظیمات متصل می‌شوند.
          </div>

          <Button
            type="button"
            icon={Save}
            loading={saving}
            disabled={saving || testing}
            onClick={() => void save()}
          >
            ذخیره همه تغییرات
          </Button>
        </footer>
      </section>
    </div>
  );
}
