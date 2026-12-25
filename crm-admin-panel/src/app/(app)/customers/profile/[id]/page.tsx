// app/(app)/customers/profile/[id]/page.tsx
import { notFound } from "next/navigation";
import ActionBar from "./ActionBar";
import { customerProfiles } from "@/data/customers-list";
const toFa = (n: number) => n.toLocaleString("fa-IR");
const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("fa-IR") : "—";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const row = customerProfiles.find((c) => c.id === id);
  if (!row) return notFound();

  return (
    <main className="p-4 sm:p-6 text-[13px] sm:text-[14px]">
      <ActionBar data={row} />

      <section className="mt-4 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-white">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5">
          <div>
            <div className="text-[12px] text-gray-500 sm:text-[13px] dark:text-gray-500">
              پروفایل مشتری
            </div>
            <div className="text-[17px] font-semibold leading-tight text-gray-900 sm:text-[18px] dark:text-white">
              {row.fullName}
            </div>
          </div>
          <div className="text-right text-[12px] leading-snug text-gray-600 sm:text-[13px] dark:text-gray-400">
            <div>
              کد عضویت:{" "}
              <span className="font-medium text-gray-900 dark:text-white">
                {row.customerCode}
              </span>
            </div>
            <div>
              آخرین خرید:{" "}
              <span className="font-medium text-gray-900 dark:text-white">
                {fmtDate(row.lastPurchaseAt)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-gray-200 px-5 py-5 text-[12px] text-gray-600 sm:grid-cols-3 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:text-gray-400">
          <div className="flex items-center justify-between sm:block">
            <div>تاریخ ثبت‌نام</div>
            <div className="font-medium text-gray-900 dark:text-white">
              {fmtDate(row.createdAt)}
            </div>
          </div>
          <div className="flex items-center justify-between sm:block">
            <div>سطح عضویت</div>
            <div className="font-medium text-gray-900 dark:text-white">
              {row.level}
            </div>
          </div>
          <div className="flex items-center justify-between sm:block">
            <div>وضعیت امتیاز</div>
            <div className="font-medium text-gray-900 dark:text-white">
              {toFa(row.usablePoints)} از {toFa(row.totalPoints)}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          اطلاعات پایه
        </header>
        <div className="grid grid-cols-1 gap-4 px-5 py-5 text-[13px] sm:grid-cols-2 sm:text-[14px] lg:grid-cols-3">
          <div>
            <span className="text-gray-500 dark:text-gray-500">نام:</span>{" "}
            <span className="font-medium text-gray-900 dark:text-white">
              {row.fullName}
            </span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-500">کد ملی:</span>{" "}
            <span className="font-medium text-gray-900 dark:text-white">
              {row.nationalId ?? "—"}
            </span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-500">
              تاریخ تولد:
            </span>{" "}
            <span className="font-medium text-gray-900 dark:text-white">
              {fmtDate(row.birthDate)}
            </span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-500">جنسیت:</span>{" "}
            <span className="font-medium text-gray-900 dark:text-white">
              {row.gender ?? "—"}
            </span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-500">موبایل:</span>{" "}
            <a
              className="font-medium text-[#3b82f6] hover:underline dark:text-[#3b82f6]"
              href={`tel:${row.mobile}`}
            >
              {row.mobile ?? "—"}
            </a>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-500">ایمیل:</span>{" "}
            <a
              className="font-medium text-[#3b82f6] hover:underline dark:text-[#3b82f6]"
              href={`mailto:${row.email}`}
            >
              {row.email ?? "—"}
            </a>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <span className="text-gray-500 dark:text-gray-500">آدرس:</span>{" "}
            <span className="font-medium text-gray-900 dark:text-white">
              {row.address ?? "—"}
            </span>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          امتیاز و ولت
        </header>
        <div className="grid grid-cols-1 gap-5 px-5 py-5 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 p-5 dark:border-[#1e1e1e]/50">
            <div className="mb-1 text-[12px] text-gray-500 sm:text-[13px] dark:text-gray-500">
              امتیاز کل
            </div>
            <div className="text-[18px] font-bold text-gray-900 sm:text-[20px] dark:text-white">
              {toFa(row.totalPoints)}
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 p-5 dark:border-[#1e1e1e]/50">
            <div className="mb-1 text-[12px] text-gray-500 sm:text-[13px] dark:text-gray-500">
              قابل استفاده
            </div>
            <div className="text-[18px] font-bold text-[#10b981] sm:text-[20px]">
              {toFa(row.usablePoints)}
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 p-5 dark:border-[#1e1e1e]/50">
            <div className="mb-1 text-[12px] text-gray-500 sm:text-[13px] dark:text-gray-500">
              سطح عضویت
            </div>
            <div className="text-[18px] font-bold text-[#3b82f6] sm:text-[20px]">
              {row.level}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          تاریخچه خرید
        </header>
        <div className="overflow-x-auto">
          <table className="min-w-full text-[13px] sm:text-[14px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-400">
                <th className="px-5 py-4 text-right">تاریخ</th>
                <th className="px-5 py-4 text-right">کانال</th>
                <th className="px-5 py-4 text-right">مبلغ</th>
                <th className="px-5 py-4 text-right">امتیاز</th>
                <th className="px-5 py-4 text-right">فاکتور</th>
              </tr>
            </thead>
            <tbody>
              {row.purchases.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                >
                  <td className="px-5 py-4 text-gray-900 dark:text-white">
                    {fmtDate(p.date)}
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                    {p.channel}
                  </td>
                  <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
                    {toFa(p.amount)} ریال
                  </td>
                  <td className="px-5 py-4 text-[#10b981]">
                    +{toFa(p.earnedPoints)}
                  </td>
                  <td className="px-5 py-4 font-mono text-gray-600 dark:text-gray-400">
                    {p.invoiceNo}
                  </td>
                </tr>
              ))}
              {row.purchases.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-6 text-center text-[13px] text-gray-500 sm:text-[14px] dark:text-gray-500"
                  >
                    خریدی ثبت نشده است
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          کوپن‌ها / پاداش‌ها
        </header>
        <div className="grid grid-cols-1 gap-4 px-5 py-5 md:grid-cols-2">
          {row.vouchers.map((v) => (
            <div
              key={v.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-[13px] transition-colors hover:bg-gray-50 sm:text-[14px] dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
            >
              <div className="font-medium text-gray-900 dark:text-white">
                {v.title}
              </div>
              <div
                className={[
                  "rounded-full px-3 py-1 text-[12px] font-medium sm:text-[13px]",
                  v.status === "فعال"
                    ? "bg-[#10b981]/10 text-[#10b981]"
                    : v.status === "استفاده‌شده"
                      ? "bg-[#3b82f6]/10 text-[#3b82f6]"
                      : "bg-red-500/10 text-red-600 dark:text-red-400",
                ].join(" ")}
              >
                {v.status}
              </div>
            </div>
          ))}
          {row.vouchers.length === 0 && (
            <div className="px-4 py-2 text-[13px] text-gray-500 sm:text-[14px] dark:text-gray-500">
              موردی نیست
            </div>
          )}
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          ارتباطات
        </header>
        <div className="overflow-x-auto">
          <table className="min-w-full text-[13px] sm:text-[14px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-400">
                <th className="px-5 py-4 text-right">رسانه</th>
                <th className="px-5 py-4 text-right">تاریخ</th>
                <th className="px-5 py-4 text-right">موضوع</th>
                <th className="px-5 py-4 text-right">وضعیت پاسخ</th>
              </tr>
            </thead>
            <tbody>
              {row.messages.map((m) => (
                <tr
                  key={m.id}
                  className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                >
                  <td className="px-5 py-4 text-gray-900 dark:text-white">
                    {m.via}
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                    {fmtDate(m.date)}
                  </td>
                  <td className="px-5 py-4 text-gray-900 dark:text-white">
                    {m.subject}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={[
                        "rounded-full px-3 py-1 text-[12px] font-medium sm:text-[13px]",
                        m.answered
                          ? "bg-[#10b981]/10 text-[#10b981]"
                          : "bg-[#f59e0b]/10 text-[#f59e0b]",
                      ].join(" ")}
                    >
                      {m.answered ? "پاسخ داده شد" : "در انتظار"}
                    </span>
                  </td>
                </tr>
              ))}
              {row.messages.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-6 text-center text-[13px] text-gray-500 sm:text-[14px] dark:text-gray-500"
                  >
                    موردی نیست
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          معرفی دوستان
        </header>
        <div className="grid grid-cols-1 gap-4 px-5 py-5 md:grid-cols-2">
          {row.friends.map((f) => (
            <div
              key={f.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-[13px] transition-colors hover:bg-gray-50 sm:text-[14px] dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
            >
              <div className="font-medium text-gray-900 dark:text-white">
                {f.name}
              </div>
              <div className="font-mono text-[12px] text-gray-500 sm:text-[13px] dark:text-gray-400">
                {f.code}
              </div>
            </div>
          ))}
          {row.friends.length === 0 && (
            <div className="px-4 py-2 text-[13px] text-gray-500 sm:text-[14px] dark:text-gray-500">
              موردی نیست
            </div>
          )}
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          یادداشت‌های داخلی
        </header>
        <ul className="divide-y divide-gray-100 px-5 text-[13px] sm:text-[14px] dark:divide-[#1e1e1e]/50">
          {row.notes.map((n) => (
            <li key={n.id} className="py-4">
              <div className="text-gray-900 dark:text-white">{n.text}</div>
              <div className="mt-1 text-[12px] text-gray-500 sm:text-[13px] dark:text-gray-500">
                {n.author} — {fmtDate(n.createdAt)}
              </div>
            </li>
          ))}
          {row.notes.length === 0 && (
            <li className="py-4 text-[13px] text-gray-500 sm:text-[14px] dark:text-gray-500">
              یادداشتی ثبت نشده است
            </li>
          )}
        </ul>
      </section>

      <section className="mt-5 mb-10 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <header className="border-b border-gray-200 bg-gray-50 px-5 py-3 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
          لاگ فعالیت
        </header>
        <div className="overflow-x-auto">
          <table className="min-w-full text-[13px] sm:text-[14px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-400">
                <th className="px-5 py-4 text-right">زمان</th>
                <th className="px-5 py-4 text-right">نوع</th>
                <th className="px-5 py-4 text-right">جزئیات</th>
              </tr>
            </thead>
            <tbody>
              {row.activities.map((a) => (
                <tr
                  key={a.id}
                  className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                >
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                    {a.when}
                  </td>
                  <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
                    {a.type}
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                    {a.detail}
                  </td>
                </tr>
              ))}
              {row.activities.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-6 text-center text-[13px] text-gray-500 sm:text-[14px] dark:text-gray-500"
                  >
                    موردی نیست
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
