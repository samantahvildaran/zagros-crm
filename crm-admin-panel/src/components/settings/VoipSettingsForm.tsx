"use client";

import {
  CheckCircle2,
  Loader2,
  PhoneCall,
  Save,
  Server,
  TestTube2,
  Trash2,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import ConfirmModal from "@/components/ui/ConfirmModal";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import { toast } from "@/components/ui/Toast";
import {
  adminVoipApi,
  type AdminVoipChannelTechnology,
  type AdminVoipConnection,
  type AdminVoipConnectionType,
} from "@/lib/voip-api";

type FormState = {
  name: string;
  type: AdminVoipConnectionType;
  enabled: boolean;
  host: string;
  port: string;
  username: string;
  secret: string;
  timeoutMs: string;
  channelTechnology: AdminVoipChannelTechnology;
  dialContext: string;
  extensions: string;
  outgoingEnabled: boolean;
};

const connectionTypeOptions = [
  {
    value: "local_asterisk",
    label: "Asterisk / AMI",
  },
  {
    value: "pishgaman_virtual",
    label: "پیشگامان / SIP",
  },
];

const channelOptions = [
  {
    value: "PJSIP",
    label: "PJSIP",
  },
  {
    value: "SIP",
    label: "SIP",
  },
];

const emptyForm = (): FormState => ({
  name: "اتصال VOIP سازمان",
  type: "local_asterisk",
  enabled: true,
  host: "",
  port: "5038",
  username: "",
  secret: "",
  timeoutMs: "5000",
  channelTechnology: "PJSIP",
  dialContext: "from-internal",
  extensions: "",
  outgoingEnabled: true,
});

function toForm(connection: AdminVoipConnection): FormState {
  return {
    name: connection.name || "اتصال VOIP سازمان",
    type: connection.type,
    enabled: connection.enabled,
    host: connection.host,
    port: String(
      connection.port ?? (connection.type === "local_asterisk" ? 5038 : 5060),
    ),
    username: connection.username,
    secret: "",
    timeoutMs: String(connection.timeoutMs || 5000),
    channelTechnology: connection.channelTechnology || "PJSIP",
    dialContext: connection.dialContext || "from-internal",
    extensions: (connection.extensions || []).join(", "),
    outgoingEnabled: connection.outgoingEnabled,
  };
}

function statusMeta(connection: AdminVoipConnection | null) {
  if (!connection) {
    return {
      label: "تنظیم نشده",
      icon: Server,
      className:
        "border-gray-200 bg-gray-50 text-gray-500 dark:border-[#2b2b2b] dark:bg-[#101010] dark:text-gray-400",
    };
  }

  if (connection.lastConnectionStatus === "connected") {
    return {
      label: "متصل",
      icon: CheckCircle2,
      className:
        "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    };
  }

  if (connection.lastConnectionStatus === "failed") {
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

export default function AdminVoipSettingsForm() {
  const [connection, setConnection] = useState<AdminVoipConnection | null>(
    null,
  );
  const [form, setForm] = useState<FormState>(() => emptyForm());

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const status = useMemo(() => statusMeta(connection), [connection]);
  const StatusIcon = status.icon;

  const load = async () => {
    setLoading(true);

    try {
      const result = await adminVoipApi.get();
      setConnection(result);
      setForm(result ? toForm(result) : emptyForm());
    } catch (error) {
      toast.error(
        "دریافت تنظیمات VOIP ناموفق بود",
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
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const save = async () => {
    if (!form.host.trim() || !form.username.trim()) {
      toast.warning("اطلاعات اتصال کامل نیست", "Host و Username الزامی است.");
      return;
    }

    if (!connection && !form.secret.trim()) {
      toast.warning(
        "رمز اتصال وارد نشده است",
        "برای ثبت اولیه Secret / Password الزامی است.",
      );
      return;
    }

    setSaving(true);

    try {
      const saved = await adminVoipApi.save({
        name: form.name.trim() || "اتصال VOIP سازمان",
        type: form.type,
        enabled: form.enabled,
        host: form.host.trim(),
        port:
          Number.parseInt(form.port, 10) ||
          (form.type === "local_asterisk" ? 5038 : 5060),
        username: form.username.trim(),
        ...(form.secret.trim() ? { secret: form.secret.trim() } : {}),
        timeoutMs: Number.parseInt(form.timeoutMs, 10) || 5000,
        channelTechnology: form.channelTechnology,
        dialContext: form.dialContext.trim() || "from-internal",
        incomingEnabled: true,
        outgoingEnabled: form.outgoingEnabled,
        popupEnabled: true,
        callHistoryEnabled: true,
        autoLookupCustomer: true,
        allowCreateUnknownCustomer: true,
        extensions: Array.from(
          new Set(
            form.extensions
              .split(/[,\n،]+/)
              .map((item) => item.trim())
              .filter(Boolean),
          ),
        ),
      });

      setConnection(saved);
      setForm(toForm(saved));

      toast.success(
        "تنظیمات VOIP ذخیره شد",
        "تنظیمات ارتباط تلفنی سازمان بروزرسانی شد.",
      );
    } catch (error) {
      toast.error(
        "ذخیره تنظیمات VOIP ناموفق بود",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  };

  const test = async () => {
    if (!connection) {
      toast.warning(
        "اتصال ذخیره نشده است",
        "ابتدا تنظیمات VOIP را ذخیره کنید.",
      );
      return;
    }

    setTesting(true);

    try {
      const result = await adminVoipApi.test();

      if (result.connection) {
        setConnection(result.connection);
        setForm(toForm(result.connection));
      } else {
        await load();
      }

      toast.success(
        "تست اتصال موفق بود",
        `${result.message} — ${result.latencyMs}ms`,
      );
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

  const remove = async () => {
    if (!connection) return;

    setRemoving(true);

    try {
      await adminVoipApi.remove();

      setConnection(null);
      setForm(emptyForm());
      setDeleteOpen(false);

      toast.success("اتصال VOIP حذف شد");
    } catch (error) {
      toast.error(
        "حذف اتصال ناموفق بود",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setRemoving(false);
    }
  };

  if (loading) {
    return (
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="flex min-h-[320px] items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Loader2 className="h-5 w-5 animate-spin text-[#3b82f6]" />
          در حال دریافت تنظیمات VOIP...
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="overflow-visible rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-[#3b82f6]">
              <PhoneCall size={20} />
            </span>

            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                اتصال تلفنی سازمان
              </h2>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500 dark:text-gray-400">
                تنظیمات VOIP فقط از پنل مدیریت انجام می‌شود و کاربران عادی صرفاً
                داخلی و شماره مقصد را برای تماس انتخاب می‌کنند.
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
          <section>
            <div className="mb-4">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                اطلاعات اتصال
              </h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                اطلاعات سرور و احراز هویت VOIP را وارد کنید.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <InputField
                label="نام اتصال"
                required
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                disabled={saving || testing || removing}
                placeholder="مثلاً اتصال VOIP سازمان"
              />

              <CustomDropdown
                label="نوع اتصال"
                required
                value={form.type}
                onChange={(value) => {
                  const type = value as AdminVoipConnectionType;

                  setForm((current) => ({
                    ...current,
                    type,
                    port: type === "local_asterisk" ? "5038" : "5060",
                  }));
                }}
                options={connectionTypeOptions}
                placeholder="نوع اتصال را انتخاب کنید"
                searchable={false}
                disabled={saving || testing || removing}
              />

              <InputField
                label={
                  form.type === "local_asterisk"
                    ? "Host / IP آستریسک"
                    : "SIP Server"
                }
                required
                dir="ltr"
                value={form.host}
                onChange={(event) => update("host", event.target.value)}
                disabled={saving || testing || removing}
                placeholder={
                  form.type === "local_asterisk"
                    ? "192.168.1.10"
                    : "ngn.pishgaman.net"
                }
              />

              <InputField
                label="Port"
                required
                type="number"
                dir="ltr"
                value={form.port}
                onChange={(event) =>
                  update(
                    "port",
                    event.target.value.replace(/\D/g, "").slice(0, 5),
                  )
                }
                disabled={saving || testing || removing}
                placeholder={form.type === "local_asterisk" ? "5038" : "5060"}
              />

              <InputField
                label="Username"
                required
                dir="ltr"
                value={form.username}
                onChange={(event) => update("username", event.target.value)}
                disabled={saving || testing || removing}
                placeholder="Username"
              />

              <InputField
                label={
                  form.type === "local_asterisk" ? "AMI Secret" : "SIP Password"
                }
                required={!connection}
                type="password"
                dir="ltr"
                value={form.secret}
                onChange={(event) => update("secret", event.target.value)}
                disabled={saving || testing || removing}
                placeholder={
                  connection
                    ? "برای تغییر، رمز جدید را وارد کنید"
                    : "Secret / Password"
                }
                isValidated={Boolean(connection?.hasSecret)}
                validationText="ذخیره شده"
              />

              <InputField
                label="Timeout اتصال (ms)"
                type="number"
                dir="ltr"
                value={form.timeoutMs}
                onChange={(event) =>
                  update(
                    "timeoutMs",
                    event.target.value.replace(/\D/g, "").slice(0, 5),
                  )
                }
                disabled={saving || testing || removing}
                placeholder="5000"
              />

              <InputField
                label="داخلی‌های مجاز"
                dir="ltr"
                value={form.extensions}
                onChange={(event) => update("extensions", event.target.value)}
                disabled={saving || testing || removing}
                placeholder="201, 202, 203"
              />
            </div>

            <p className="mt-2 text-xs leading-6 text-gray-500 dark:text-gray-400">
              اگر داخلی‌های مجاز وارد شوند، کاربران فقط از همان داخلی‌ها امکان
              تماس خواهند داشت.
            </p>
          </section>

          {form.type === "local_asterisk" ? (
            <section className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-[#2b2b2b] dark:bg-[#0d0d0d]">
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  تنظیمات Asterisk
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  نحوه Originate تماس خروجی را مشخص کنید.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <CustomDropdown
                  label="Channel Technology"
                  value={form.channelTechnology}
                  onChange={(value) =>
                    update(
                      "channelTechnology",
                      value as AdminVoipChannelTechnology,
                    )
                  }
                  options={channelOptions}
                  placeholder="انتخاب تکنولوژی"
                  searchable={false}
                  disabled={saving || testing || removing}
                />

                <InputField
                  label="Dial Context"
                  dir="ltr"
                  value={form.dialContext}
                  onChange={(event) =>
                    update("dialContext", event.target.value)
                  }
                  disabled={saving || testing || removing}
                  placeholder="from-internal"
                />
              </div>
            </section>
          ) : (
            <section className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
              اتصال پیشگامان فعلاً برای تست SIP Registration استفاده می‌شود.
              تماس Click-to-Call عملیاتی پنل کاربر از مسیر Asterisk / AMI انجام
              می‌شود.
            </section>
          )}

          <section className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-[#2b2b2b] dark:bg-[#0d0d0d]">
            <div className="mb-4">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                دسترسی و رفتار اتصال
              </h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                وضعیت دسترسی کاربران به VOIP را کنترل کنید.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-[#2b2b2b] dark:bg-[#161616]">
                <Checkbox
                  checked={form.enabled}
                  onChange={(value) => update("enabled", value)}
                  label="فعال بودن VOIP"
                  description="اتصال VOIP برای کاربران CRM قابل استفاده باشد."
                  disabled={saving || testing || removing}
                />
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-[#2b2b2b] dark:bg-[#161616]">
                <Checkbox
                  checked={form.outgoingEnabled}
                  onChange={(value) => update("outgoingEnabled", value)}
                  label="اجازه تماس خروجی"
                  description="کاربران بتوانند از صفحه VOIP تماس Originate ثبت کنند."
                  disabled={saving || testing || removing}
                />
              </div>
            </div>
          </section>

          {connection?.lastError ? (
            <section className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
              <div className="mb-1 font-bold">آخرین خطای اتصال</div>
              {connection.lastError}
            </section>
          ) : null}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {connection?.lastConnectedAt
              ? `آخرین اتصال موفق: ${new Date(
                  connection.lastConnectedAt,
                ).toLocaleString("fa-IR")}`
              : "هنوز اتصال موفقی ثبت نشده است."}
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            {connection ? (
              <Button
                type="button"
                variant="danger"
                icon={Trash2}
                loading={removing}
                disabled={saving || testing || removing}
                onClick={() => setDeleteOpen(true)}
              >
                حذف اتصال
              </Button>
            ) : null}

            <Button
              type="button"
              variant="secondary"
              icon={TestTube2}
              loading={testing}
              disabled={!connection || saving || testing || removing}
              onClick={() => void test()}
            >
              تست اتصال
            </Button>

            <Button
              type="button"
              icon={Save}
              loading={saving}
              disabled={saving || testing || removing}
              onClick={() => void save()}
            >
              ذخیره تنظیمات
            </Button>
          </div>
        </footer>
      </section>

      <ConfirmModal
        open={deleteOpen}
        title="حذف اتصال VOIP"
        description="اتصال VOIP مدیریتی حذف شود؟"
        confirmText="حذف اتصال"
        loading={removing}
        onClose={() => {
          if (!removing) setDeleteOpen(false);
        }}
        onConfirm={() => void remove()}
      />
    </>
  );
}
