import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../routes/all_routes";
import { useUnifiedHeaderInbox } from "../../components/common-header/useUnifiedHeaderInbox";

const AccountNotifications = () => {
  const inbox = useUnifiedHeaderInbox();
  return (
    <>
      <Breadcrumb title="پیام‌ها و اعلان‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full" dir="rtl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.accountProfile} className="header-icon-btn" aria-label="بازگشت"><i className="icon-arrow-right text-[15px]" /></Link>
            <div><h1 className="font-display font-bold text-[19px]">پیام‌ها و اعلان‌ها</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">{inbox.unread.toLocaleString("fa-IR")} مورد خوانده‌نشده</p></div>
          </div>
          <div className="flex gap-2">
            <Link to={all_routes.email} className="btn btn-outline !text-[12.5px]"><i className="icon-mail text-[13px]" /> صندوق پیام‌ها</Link>
            <button type="button" className="btn btn-outline !text-[12.5px]"
              onClick={() => void inbox.readAllNotifications().catch(() => {})}>
              <i className="icon-check-check text-[13px]" /> خواندن همه اعلان‌ها
            </button>
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          {inbox.loading && !inbox.items.length ? <p className="p-6 text-center text-sm text-tertiary">در حال بارگذاری…</p> : null}
          {inbox.error ? <p className="p-4 text-sm text-red-500">{inbox.error}</p> : null}
          {inbox.items.map((item) => (
            <Link key={`${item.kind}:${item.id}`} to={item.href}
              onClick={() => void inbox.markNotificationRead(item).catch(() => {})}
              className={`flex items-start gap-3 border-b border-[var(--border-subtle)] p-4 transition-colors hover:bg-[var(--surface-sunken)] ${item.unread ? "bg-[color-mix(in_oklab,var(--color-primary-500)_5%,transparent)]" : ""}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-sunken)] text-[var(--color-primary-600)]">
                <i className={item.kind === "letter" ? "icon-mail" : "icon-bell"} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-[13px]">{item.title}</strong><span className="text-[11px] text-tertiary">{new Date(item.time).toLocaleString("fa-IR")}</span></div>
                <p className="mt-1 whitespace-pre-wrap break-words text-[12px] text-tertiary">{item.body}</p>
                <span className="mt-2 inline-block text-[10px] text-[var(--color-primary-600)]">{item.kind === "letter" ? "پیام" : "اعلان"}{item.unread ? " · جدید" : ""}</span>
              </div>
            </Link>
          ))}
          {!inbox.loading && !inbox.error && inbox.items.length === 0 ? <p className="p-8 text-center text-sm text-tertiary">پیام یا اعلانی وجود ندارد.</p> : null}
        </div>
      </main>
    </>
  );
};

export default AccountNotifications;
