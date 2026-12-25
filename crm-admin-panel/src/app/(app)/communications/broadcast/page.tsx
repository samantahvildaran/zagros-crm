"use client";

import Button from "@/components/ui/Button";
import {
  BroadcastAudience,
  BroadcastRecipient,
  BroadcastSummary,
  broadcastApi,
} from "@/lib/api-client";
import {
  Check,
  Loader2,
  Megaphone,
  Search,
  Send,
  UserRound,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "@/components/ui/Toast";

const audienceOptions: Array<{
  value: BroadcastAudience;
  label: string;
  description: string;
  icon: typeof Users;
}> = [
  {
    value: "all",
    label: "همه",
    description: "کاربران پنل و تمام کارمندان فعال",
    icon: Users,
  },
  {
    value: "users",
    label: "کاربران پنل",
    description: "تمام حساب‌های ثبت‌شده در پنل کاربری",
    icon: UserRound,
  },
  {
    value: "employees",
    label: "کارمندان",
    description: "تمام حساب‌های فعال پنل مدیریت",
    icon: Users,
  },
  {
    value: "selected",
    label: "افراد منتخب",
    description: "انتخاب دستی از کاربران و کارمندان",
    icon: Check,
  },
];

const toFa = (value: number) => value.toLocaleString("fa-IR");

export default function AdminBroadcastPage() {
  const [summary, setSummary] = useState<BroadcastSummary>({
    users: 0,
    employees: 0,
    total: 0,
  });
  const [loadingSummary, setLoadingSummary] = useState(true);

  const [audience, setAudience] = useState<BroadcastAudience>("all");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [selectedUsers, setSelectedUsers] = useState<BroadcastRecipient[]>([]);
  const [selectedEmployees, setSelectedEmployees] = useState<
    BroadcastRecipient[]
  >([]);

  const [sending, setSending] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const result = await broadcastApi.summary();
        setSummary(result.data);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "دریافت آمار گیرندگان ناموفق بود",
        );
      } finally {
        setLoadingSummary(false);
      }
    })();
  }, []);

  const recipientCount = useMemo(() => {
    if (audience === "all") return summary.total;
    if (audience === "users") return summary.users;
    if (audience === "employees") return summary.employees;
    return selectedUsers.length + selectedEmployees.length;
  }, [audience, selectedEmployees.length, selectedUsers.length, summary]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      toast.warning("موضوع پیام را وارد کنید");
      return;
    }

    if (!body.trim()) {
      toast.warning("متن پیام را وارد کنید");
      return;
    }

    if (audience === "selected" && recipientCount === 0) {
      toast.warning("حداقل یک گیرنده انتخاب کنید");
      return;
    }

    setSending(true);

    try {
      const result = await broadcastApi.send({
        title: title.trim(),
        body: body.trim(),
        audience,
        userIds:
          audience === "selected"
            ? selectedUsers.map((item) => item.id)
            : undefined,
        employeeIds:
          audience === "selected"
            ? selectedEmployees.map((item) => item.id)
            : undefined,
      });

      toast.success(
        `پیام برای ${toFa(result.data.totalRecipients)} گیرنده ثبت شد`,
      );

      setTitle("");
      setBody("");
      setAudience("all");
      setSelectedUsers([]);
      setSelectedEmployees([]);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "ارسال پیام سراسری ناموفق بود",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-full p-4 sm:p-6">
      <div className="mx-auto max-w-[1180px] space-y-5" dir="rtl">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-5 py-5 sm:px-6 dark:border-[#1e1e1e]/50">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#3b82f6]/10 text-[#3b82f6]">
                  <Megaphone size={20} />
                </span>
                <div>
                  <h1 className="text-lg font-black text-gray-900 dark:text-white">
                    ارسال پیام سراسری
                  </h1>
                  <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-gray-400">
                    ارسال اعلان مدیریتی به کاربران پنل، کارمندان یا افراد منتخب
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 p-5 sm:grid-cols-3 sm:p-6">
            <StatCard
              label="کاربران پنل"
              value={summary.users}
              loading={loadingSummary}
            />
            <StatCard
              label="کارمندان فعال"
              value={summary.employees}
              loading={loadingSummary}
            />
            <StatCard
              label="کل گیرندگان"
              value={summary.total}
              loading={loadingSummary}
            />
          </div>
        </section>

        <form
          onSubmit={submit}
          className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]"
        >
          <div className="space-y-5">
            <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <h2 className="text-sm font-black text-gray-900 dark:text-white">
                جامعه دریافت‌کننده
              </h2>
              <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-gray-400">
                مشخص کنید پیام برای چه گروهی ثبت شود.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {audienceOptions.map((option) => {
                  const Icon = option.icon;
                  const active = audience === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setAudience(option.value)}
                      className={`flex items-start gap-3 rounded-xl border p-4 text-right transition ${
                        active
                          ? "border-[#3b82f6]/50 bg-[#3b82f6]/5 ring-1 ring-[#3b82f6]/10"
                          : "border-gray-200 bg-white hover:border-[#3b82f6]/30 hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f] dark:hover:bg-[#1e1e1e]/40"
                      }`}
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                          active
                            ? "bg-[#3b82f6] text-white"
                            : "bg-gray-100 text-gray-500 dark:bg-[#1e1e1e] dark:text-gray-400"
                        }`}
                      >
                        <Icon size={17} />
                      </span>

                      <span>
                        <span className="block text-sm font-bold text-gray-900 dark:text-white">
                          {option.label}
                        </span>
                        <span className="mt-1 block text-[11px] leading-5 text-gray-500 dark:text-gray-400">
                          {option.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {audience === "selected" ? (
              <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <h2 className="text-sm font-black text-gray-900 dark:text-white">
                  انتخاب گیرندگان
                </h2>
                <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-gray-400">
                  جستجو کنید و هر تعداد کاربر یا کارمند موردنیاز را انتخاب کنید.
                </p>

                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <RecipientPicker
                    kind="user"
                    title="کاربران پنل"
                    selected={selectedUsers}
                    onChange={setSelectedUsers}
                  />
                  <RecipientPicker
                    kind="employee"
                    title="کارمندان"
                    selected={selectedEmployees}
                    onChange={setSelectedEmployees}
                  />
                </div>
              </section>
            ) : null}

            <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <h2 className="text-sm font-black text-gray-900 dark:text-white">
                محتوای پیام
              </h2>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700 dark:text-gray-300">
                    موضوع <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    maxLength={200}
                    disabled={sending}
                    placeholder="مثال: اطلاع‌رسانی مهم سیستم"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-900 outline-none transition focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 disabled:opacity-60 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700 dark:text-gray-300">
                    متن پیام <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    rows={9}
                    maxLength={20000}
                    disabled={sending}
                    placeholder="متن پیام را وارد کنید..."
                    className="w-full resize-y rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm leading-7 text-gray-900 outline-none transition focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 disabled:opacity-60 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                  />
                  <div className="mt-1 text-left text-[10px] text-gray-400">
                    {toFa(body.length)} / {toFa(20000)}
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="xl:sticky xl:top-20 xl:self-start">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <div className="border-b border-gray-200 px-4 py-4 dark:border-[#1e1e1e]/50">
                <h3 className="text-sm font-black text-gray-900 dark:text-white">
                  خلاصه ارسال
                </h3>
              </div>

              <div className="space-y-3 p-4">
                <SummaryRow
                  label="جامعه"
                  value={
                    audienceOptions.find((item) => item.value === audience)
                      ?.label || "—"
                  }
                />
                <SummaryRow
                  label="تعداد گیرندگان"
                  value={`${toFa(recipientCount)} نفر`}
                  strong
                />
                {audience === "selected" ? (
                  <>
                    <SummaryRow
                      label="کاربران منتخب"
                      value={toFa(selectedUsers.length)}
                    />
                    <SummaryRow
                      label="کارمندان منتخب"
                      value={toFa(selectedEmployees.length)}
                    />
                  </>
                ) : null}
              </div>

              <div className="border-t border-gray-200 p-4 dark:border-[#1e1e1e]/50">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={sending || recipientCount === 0}
                  hideIcon
                  className="flex w-full items-center justify-center gap-2"
                >
                  {sending ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Send size={17} />
                  )}
                  {sending ? "در حال ارسال..." : "ارسال پیام"}
                </Button>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  loading,
}: {
  label: string;
  value: number;
  loading: boolean;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]">
      <div className="text-[11px] text-gray-500 dark:text-gray-400">
        {label}
      </div>
      <div className="mt-2 text-xl font-black text-gray-900 dark:text-white">
        {loading ? "..." : toFa(value)}
      </div>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 px-3 py-2.5 dark:bg-[#0f0f0f]">
      <span className="text-[11px] text-gray-500 dark:text-gray-400">
        {label}
      </span>
      <span
        className={`text-left text-xs ${
          strong
            ? "font-black text-[#3b82f6]"
            : "font-bold text-gray-900 dark:text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function RecipientPicker({
  kind,
  title,
  selected,
  onChange,
}: {
  kind: "user" | "employee";
  title: string;
  selected: BroadcastRecipient[];
  onChange: (items: BroadcastRecipient[]) => void;
}) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<BroadcastRecipient[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void (async () => {
        setLoading(true);

        try {
          setLoadError("");
          const result = await broadcastApi.recipients(kind, query, 1, 20);
          if (!cancelled) {
            setItems(result.data.items);
            setLoadError("");
          }
        } catch (error) {
          if (!cancelled) {
            setItems([]);
            setLoadError(
              error instanceof Error
                ? error.message
                : "دریافت فهرست گیرندگان ناموفق بود",
            );
          }
        } finally {
          if (!cancelled) setLoading(false);
        }
      })();
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [kind, query]);

  const selectedIds = useMemo(
    () => new Set(selected.map((item) => item.id)),
    [selected],
  );

  const toggle = (item: BroadcastRecipient) => {
    if (selectedIds.has(item.id)) {
      onChange(selected.filter((row) => row.id !== item.id));
    } else {
      onChange([...selected, item]);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-[#1e1e1e]/50">
      <div className="border-b border-gray-200 p-3 dark:border-[#1e1e1e]/50">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-black text-gray-900 dark:text-white">
            {title}
          </span>
          <span className="rounded-full bg-[#3b82f6]/10 px-2 py-1 text-[10px] font-bold text-[#3b82f6]">
            {toFa(selected.length)} انتخاب
          </span>
        </div>

        <div className="relative mt-3">
          <Search
            size={15}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجو با نام، موبایل یا ایمیل..."
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-3 pr-9 text-xs text-gray-900 outline-none focus:border-[#3b82f6] dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
          />
        </div>
      </div>

      <div className="custom-scrollbar max-h-[320px] overflow-y-auto p-2">
        {loading ? (
          <div className="grid h-28 place-items-center">
            <Loader2 size={20} className="animate-spin text-[#3b82f6]" />
          </div>
        ) : loadError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-4 text-center text-xs leading-6 text-red-600 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
            خطا در دریافت گیرندگان
            <span className="mt-1 block text-[10px] opacity-80">
              {loadError}
            </span>
          </div>
        ) : items.length === 0 ? (
          <div className="px-3 py-10 text-center text-xs text-gray-400">
            موردی یافت نشد
          </div>
        ) : (
          <div className="space-y-1">
            {items.map((item) => {
              const active = selectedIds.has(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggle(item)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-right transition ${
                    active
                      ? "bg-[#3b82f6]/10"
                      : "hover:bg-gray-50 dark:hover:bg-[#1e1e1e]/40"
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${
                      active
                        ? "border-[#3b82f6] bg-[#3b82f6] text-white"
                        : "border-gray-200 text-transparent dark:border-[#2a2a2a]"
                    }`}
                  >
                    <Check size={14} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-gray-900 dark:text-white">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-gray-500 dark:text-gray-400">
                      {[item.mobile, item.email].filter(Boolean).join(" • ") ||
                        item.username ||
                        "—"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
