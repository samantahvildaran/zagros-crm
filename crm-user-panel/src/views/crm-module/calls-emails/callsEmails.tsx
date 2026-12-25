import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { all_routes } from "../../../routes/all_routes";
import { LOGS, STATUS_STYLES, TYPE_STYLES, type CommLog, type LogStatus } from "./callsEmailsData";
import { EditLogModal } from "./callsEmailsModal";

const FOLLOW_UPS = ["Tom Baxter · Tomorrow, 9 AM", "Nora Whitfield · Jul 24"];

const CallsEmails = () => {
  const [logs, setLogs] = useState<CommLog[]>(LOGS);
  const [selectedId, setSelectedId] = useState(LOGS[0].id);
  const [editing, setEditing] = useState<CommLog | null>(null);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  const selected = logs.find((log) => log.id === selectedId) ?? null;

  const saveLog = (id: string, patch: { status: LogStatus; notes: string }) =>
    setLogs((current) => current.map((log) => (log.id === id ? { ...log, ...patch } : log)));

  const askDelete = (log: CommLog) =>
    setDeleteRequest({
      title: "Delete Log?",
      message: "This will permanently delete this call/email log. This action cannot be undone.",
      onConfirm: () => {
        const index = logs.findIndex((item) => item.id === log.id);
        const rest = logs.filter((item) => item.id !== log.id);
        setLogs(rest);
        // Select the log that took its place, or the one before it at the end of the list.
        setSelectedId(rest[Math.min(index, rest.length - 1)]?.id ?? "");
      },
    });

  return (
    <>
      <Breadcrumb title="تماس‌ها و ایمیل‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">Calls &amp; Emails</h1>
            <p className="text-[12.5px] mt-1 text-tertiary">Unified communication log across your team</p>
          </div>
        </div>

        {/* ============ Inbox Split View ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Conversation List ============ */}
          <div className="xl:col-span-4 surface-card !p-0 overflow-hidden">
            <div className="p-3.5 border-b flex items-center justify-between u-border-color-border-subtle">
              <h2 className="text-[13.5px] font-display font-bold">فعالیت‌های اخیر</h2>
              <span className="badge-soft badge-primary !text-[10px]">{logs.length}</span>
            </div>
            <div className="max-h-[600px] overflow-y-auto scroll-thin">
              {logs.map((log, index) => (
                <button
                  key={log.id}
                  type="button"
                  className={`w-full text-start p-3.5 flex items-start gap-3${
                    index > 0 ? " border-t border-[var(--border-subtle)]" : ""
                  }${log.id === selectedId ? " u-background-surface-sunken" : ""}`}
                  aria-pressed={log.id === selectedId}
                  onClick={() => setSelectedId(log.id)}
                >
                  <ImageWithBasePath
                    src={`assets/img/avatar/${log.avatar}.jpg`}
                    className="size-9 rounded-full shrink-0 object-cover"
                    alt={log.name}
                  />
                  <span className="block flex-1 min-w-0">
                    <span className="flex items-center justify-between gap-2">
                      <span className="block text-[12.5px] font-semibold truncate">{log.name}</span>
                      <span className="text-[10px] text-tertiary shrink-0">{log.time}</span>
                    </span>
                    <span className="block text-[11.5px] mt-0.5 text-tertiary truncate">
                      <i className={`${TYPE_STYLES[log.type].icon} text-[10px] me-1`} />
                      {log.subject}
                    </span>
                  </span>
                  <span className={`badge-soft ${STATUS_STYLES[log.status].badge} !text-[9.5px] shrink-0`}>
                    {log.status}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ============ Detail Panel ============ */}
          <div className="xl:col-span-8 space-y-4">
            {selected ? (
              <div className="surface-card !p-0 overflow-hidden">
                <div className="flex items-start justify-between gap-3 p-5">
                  <div className="flex items-center gap-3">
                    <ImageWithBasePath
                      src={`assets/img/avatar/${selected.avatar}.jpg`}
                      className="size-12 rounded-full shrink-0 object-cover"
                      alt={selected.name}
                    />
                    <div>
                      <p className="text-[15px] font-display font-bold">{selected.name}</p>
                      <p className="text-[11.5px] mt-0.5 text-tertiary">
                        {selected.company} · {selected.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={all_routes.voiceCall} className="btn btn-outline !text-[12px] !py-1.5">
                      <i className="icon-phone text-[12px]" />
                      Call
                    </Link>
                    <Link to={all_routes.emailCompose} className="btn btn-primary !text-[12px] !py-1.5">
                      <i className="icon-mail text-[12px]" />
                      ایمیل
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 px-5 pb-5">
                  <div className="flex items-center gap-2.5 p-3 rounded-xl u-background-surface-sunken">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className={`${TYPE_STYLES[selected.type].icon} text-[13px] leading-none`} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] text-tertiary">نوع</p>
                      <p className="text-[12.5px] font-semibold truncate">{selected.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl u-background-surface-sunken">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className={`${TYPE_STYLES[selected.type].lengthIcon} text-[13px] leading-none`} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] text-tertiary">{TYPE_STYLES[selected.type].lengthLabel}</p>
                      <p className="text-[12.5px] font-semibold truncate">{selected.length}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl u-background-surface-sunken">
                    <span
                      className={`grid place-items-center size-8 rounded-lg shrink-0 font-semibold text-[10.5px] ${selected.owner.avatar}`}
                    >
                      {selected.owner.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] text-tertiary">مالک</p>
                      <p className="text-[12.5px] font-semibold truncate">{selected.owner.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl u-background-surface-sunken">
                    <span className={`icon-chip ${STATUS_STYLES[selected.status].chip} size-8 shrink-0`}>
                      <i className={`${STATUS_STYLES[selected.status].icon} text-[13px] leading-none`} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] text-tertiary">وضعیت</p>
                      <p className={`text-[12.5px] font-semibold truncate ${STATUS_STYLES[selected.status].text}`}>
                        {selected.status}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mx-5 mb-5 p-4 rounded-xl u-background-surface-sunken">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
                    <i className="icon-sticky-note text-[11px]" />
                    یادداشت‌ها
                  </p>
                  <p className="text-[12.5px] leading-relaxed">{selected.notes || "No notes yet."}</p>
                </div>

                <div className="px-5 py-4 border-t border-subtle flex items-center gap-2">
                  <button type="button" className="btn btn-outline !text-[12px]" onClick={() => setEditing(selected)}>
                    <i className="icon-edit text-[12px]" />
                    Edit Log
                  </button>
                  <Link to={all_routes.customerProfile} className="btn btn-outline !text-[12px]">
                    <i className="icon-user text-[12px]" />
                    View Customer
                  </Link>
                  <button
                    type="button"
                    className="btn btn-outline !text-[12px] u-color-color-danger-600_border-color-color-danger-200 ms-auto"
                    onClick={() => askDelete(selected)}
                  >
                    <i className="icon-trash-2 text-[12px]" />
                    حذف
                  </button>
                </div>
              </div>
            ) : (
              <div className="surface-card p-10 flex flex-col items-center text-center">
                <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
                  <i className="icon-inbox text-[24px] u-color-text-tertiary" />
                </span>
                <h3 className="font-display font-bold text-[15px]">No calls or emails</h3>
                <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
                  Logged calls and emails will show up here.
                </p>
              </div>
            )}

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Upcoming Follow-ups</h2>
              <div className="space-y-2.5">
                {FOLLOW_UPS.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-[12.5px]">
                    <i className="icon-clock text-[13px] text-tertiary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <EditLogModal log={editing} onClose={() => setEditing(null)} onSave={saveLog} />
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </>
  );
};

export default CallsEmails;
