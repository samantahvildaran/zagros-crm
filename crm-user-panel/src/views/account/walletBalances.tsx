import { useCallback, useEffect, useRef, useState } from "react";
import { apiGet } from "../../core/api/apiClient";
import Select from "../../components/select/Select";

type Transaction = {
  id: string;
  walletKind: "ai" | "sms";
  amount: string;
  balanceAfter: string;
  type: string;
  createdAt: string;
  costAmount?: string;
  metadata?: { costToman?: number | string; chargedAmount?: number | string };
};
type Balance = { ai: number; sms: number };

const transactionNames: Record<string, string> = {
  central_charge: "واریز به کیف پول مرکزی",
  allocate: "واریز اعتبار به کیف پول",
  return: "برداشت اعتبار از کیف پول",
  consume_ai: "مصرف هوش مصنوعی",
  consume_sms: "مصرف پیامک",
  release_ai: "بازگشت هزینه هوش مصنوعی",
};
const formatRial = (value: number | string) => Number(value || 0).toLocaleString("fa-IR");
const usageRial = (row: Transaction) => Number(row.metadata?.costToman ?? Number(row.costAmount || 0) / 10) * 10;
const walletLabel = (kind: Transaction["walletKind"]) => kind === "ai" ? "هوش مصنوعی" : kind === "sms" ? "پیامک" : "—";
const transactionName = (row: Transaction) => transactionNames[row.type] || "عملیات کیف پول";
const tehranDateTime = (value: string) => {
  const parsed = value ? new Date(value) : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).format(date).replace(/[،,]\s*/, " · ");
};
const transactionAmount = (row: Transaction) => row.type === "consume_ai"
  ? `${formatRial(usageRial(row))} ریال`
  : `${formatRial(row.amount)} ریال`;

export default function WalletBalances({ embedded = false }: { embedded?: boolean }) {
  const [balance, setBalance] = useState<Balance | null>(null);
  const [records, setRecords] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [kind, setKind] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const requestKey = useRef(0);
  const refresh = useCallback(() => setRefreshKey(key => key + 1), []);

  useEffect(() => {
    const currentRequest = ++requestKey.current;
    let active = true;
    setLoading(true);
    setError("");
    Promise.all([
      apiGet<Balance>("/managed-wallets/mine"),
      apiGet<{ data: Transaction[] }>(`/managed-wallets/mine/transactions?page=${page}${kind ? `&kind=${kind}` : ""}`),
    ])
      .then(([wallet, transactions]) => {
        if (!active || requestKey.current !== currentRequest) return;
        setBalance(wallet);
        setRecords(Array.isArray(transactions.data) ? transactions.data : []);
      })
      .catch((reason: unknown) => {
        if (active && requestKey.current === currentRequest) {
          setError(reason instanceof Error ? reason.message : "دریافت اطلاعات کیف پول ناموفق بود.");
        }
      })
      .finally(() => {
        if (active && requestKey.current === currentRequest) setLoading(false);
      });
    return () => { active = false; };
  }, [page, kind, refreshKey]);

  return (
    <div dir="rtl" className={embedded ? "space-y-4" : "mx-auto w-full max-w-6xl space-y-4 p-4 lg:p-6"}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          {!embedded && <h1 className="font-display text-[19px] font-bold leading-7">کیف پول من</h1>}
          <p className="text-[11.5px] leading-5 text-[var(--text-tertiary)]">
            موجودی و گردش حساب شما؛ تخصیص اعتبار فقط توسط مدیریت انجام می‌شود.
          </p>
        </div>
        <button type="button" onClick={refresh} disabled={loading} className="btn btn-outline inline-flex !min-h-[34px] shrink-0 items-center gap-2 !px-3 !py-1.5 !text-[11.5px] disabled:opacity-50">
          <i className={`icon-refresh-cw text-[13px] ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          به‌روزرسانی
        </button>
      </div>

      {error && <div role="alert" className="rounded-[5px] border border-[var(--border-default)] bg-[var(--surface-sunken)] px-3 py-2.5 text-[12px] leading-6 u-color-color-danger-600">{error}</div>}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {([
          { id: "ai", title: "کیف پول هوش مصنوعی", icon: "icon-sparkles", value: balance?.ai },
          { id: "sms", title: "کیف پول پیامک", icon: "icon-message-square", value: balance?.sms },
        ] as const).map(wallet => (
          <section key={wallet.id} className="surface-card flex min-w-0 flex-col gap-2 !p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-[5px] bg-[var(--surface-sunken)] text-[var(--color-primary-600)]">
                <i className={`${wallet.icon} text-[15px]`} aria-hidden="true" />
              </span>
              <span className="text-[12.5px] font-semibold leading-5 text-[var(--text-primary)]">{wallet.title}</span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-1 text-[var(--text-primary)]" dir="rtl">
              <span className="font-display text-[22px] font-bold leading-8 tabular-nums">
                {balance ? formatRial(wallet.value ?? 0) : loading ? "…" : "—"}
              </span>
              <span className="text-[11px] text-[var(--text-tertiary)]">ریال</span>
            </div>
          </section>
        ))}
      </div>

      <section className="surface-card min-w-0 !overflow-hidden !p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <div className="flex items-center gap-2">
            <i className="icon-history text-[15px] text-[var(--text-secondary)]" aria-hidden="true" />
            <h2 className="text-[13px] font-semibold leading-5">تاریخچه تراکنش‌ها</h2>
          </div>
          <div className="w-full min-w-[155px] max-w-[205px]">
            <Select
              inputId="wallet-kind-filter"
              aria-label="فیلتر کیف پول"
              options={[{ value: "", label: "همه کیف پول‌ها" }, { value: "ai", label: "هوش مصنوعی" }, { value: "sms", label: "پیامک" }]}
              value={kind}
              onChange={(value) => { setKind(value ?? ""); setPage(1); }}
              isSearchable={false}
            />
          </div>
        </div>
        <div className="hidden w-full overflow-x-auto sm:block">
          <table className="w-full min-w-[670px] border-collapse text-right text-[11.5px]">
            <thead className="bg-[var(--surface-sunken)] text-[var(--text-secondary)]">
              <tr>
                {(["تاریخ", "شرح تراکنش", "کیف پول", "مبلغ / هزینه", "مانده (ریال)"] as const).map(label => (
                  <th key={label} scope="col" className="whitespace-nowrap px-3 py-2.5 text-[11px] font-semibold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map(row => (
                <tr key={row.id} className="border-t border-[var(--border-subtle)] text-[var(--text-primary)]">
                  <td className="whitespace-nowrap px-3 py-3 text-[11px]">{tehranDateTime(row.createdAt)}</td>
                  <td className="px-3 py-3">{transactionName(row)}</td>
                  <td className="whitespace-nowrap px-3 py-3">{walletLabel(row.walletKind)}</td>
                  <td className="whitespace-nowrap px-3 py-3 tabular-nums" dir="ltr">{transactionAmount(row)}</td>
                  <td className="whitespace-nowrap px-3 py-3 tabular-nums" dir="ltr">{formatRial(row.balanceAfter)}</td>
                </tr>
              ))}
              {!records.length && (
                <tr><td colSpan={5} className="px-3 py-9 text-center text-[12px] text-[var(--text-tertiary)]">
                  {loading ? "در حال دریافت تراکنش‌ها…" : error ? "دریافت تراکنش‌ها ناموفق بود." : "تراکنشی ثبت نشده است."}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="space-y-2 px-3 py-3 sm:hidden">
          {records.map(row => (
            <article key={row.id} className="rounded-[5px] border border-[var(--border-subtle)] bg-[var(--surface-sunken)] p-3 text-[11.5px]">
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold text-[var(--text-primary)]">{transactionName(row)}</span>
                <span className="whitespace-nowrap font-semibold tabular-nums" dir="ltr">{transactionAmount(row)}</span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] text-[var(--text-tertiary)]">
                <span>کیف پول: <b className="font-medium text-[var(--text-secondary)]">{walletLabel(row.walletKind)}</b></span>
                <span>مانده: <b dir="ltr" className="font-medium text-[var(--text-secondary)]">{formatRial(row.balanceAfter)} ریال</b></span>
                <span className="col-span-2">تاریخ: <b className="font-medium text-[var(--text-secondary)]">{tehranDateTime(row.createdAt)}</b></span>
              </div>
            </article>
          ))}
          {!records.length && (
            <p className="px-3 py-6 text-center text-[12px] text-[var(--text-tertiary)]">
              {loading ? "در حال دریافت تراکنش‌ها…" : error ? "دریافت تراکنش‌ها ناموفق بود." : "تراکنشی ثبت نشده است."}
            </p>
          )}
        </div>
        <div className="flex items-center justify-center gap-2 border-t border-[var(--border-subtle)] px-4 py-2.5 sm:justify-end">
          <button type="button" className="btn btn-outline !min-h-[32px] !px-3 !py-1 !text-[11.5px]" disabled={loading || page <= 1} onClick={() => setPage(p => p - 1)}>قبلی</button>
          <span className="min-w-7 text-center text-[11.5px] tabular-nums text-[var(--text-secondary)]">{page.toLocaleString("fa-IR")}</span>
          <button type="button" className="btn btn-outline !min-h-[32px] !px-3 !py-1 !text-[11.5px]" disabled={loading || records.length < 30} onClick={() => setPage(p => p + 1)}>بعدی</button>
        </div>
      </section>
    </div>
  );
}
