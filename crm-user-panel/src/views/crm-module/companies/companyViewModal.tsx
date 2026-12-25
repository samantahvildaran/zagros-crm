import { useEffect, useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import { copyText } from "../../../utils/copyText";
import { COMPANY, CONTACTS, DEALS, DOCUMENTS, INVOICES, type CompanyNote } from "./companyViewData";

type DialogProps = { open: boolean; onClose: () => void };

const CloseButton = ({ onClose }: { onClose: () => void }) => (
  <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
    <i className="icon-x text-[16px]" />
  </button>
);

// The record dialogs: a title with the company line under it, then the list.
const RecordDialog = ({
  open,
  onClose,
  title,
  subtitle,
  width,
  children,
}: DialogProps & { title: string; subtitle: string; width: string; children: ReactNode }) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName={`${width} p-5`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={id} className="font-display font-bold text-[15px]">
            {title}
          </h2>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">{subtitle}</p>
        </div>
        <CloseButton onClose={onClose} />
      </div>
      {children}
    </Modal>
  );
};

export const ContactsModal = (props: DialogProps) => (
  <RecordDialog {...props} title="Contacts" subtitle={`${COMPANY.name} · 4 people`} width="!max-w-[560px]">
    <div className="surface-card !p-0 overflow-hidden">
      <div className="divide-y divide-[var(--border-subtle)]">
        {CONTACTS.map((contact) => (
          <div key={contact.email} className="flex items-center justify-between p-3.5">
            <div>
              <p className="text-[12.5px] font-semibold">{contact.name}</p>
              <p className="text-[11px] u-color-text-tertiary">
                {contact.title} · {contact.email}
              </p>
            </div>
            {contact.primary && <span className="badge-soft badge-success">اصلی</span>}
          </div>
        ))}
      </div>
    </div>
  </RecordDialog>
);

export const DealsModal = (props: DialogProps) => (
  <RecordDialog {...props} title="معاملات" subtitle={`${COMPANY.name} · 5 open deals`} width="!max-w-[640px]">
    <div className="surface-card !p-0 overflow-hidden">
      <div className="overflow-x-auto scroll-thin">
        <table className="data-table w-full min-w-[520px]">
          <thead>
            <tr>
              <th scope="col">معامله</th>
              <th scope="col">مرحله</th>
              <th scope="col">مقدار</th>
              <th scope="col">تاریخ بستن</th>
            </tr>
          </thead>
          <tbody>
            {DEALS.map((deal) => (
              <tr key={deal.name}>
                <td className="font-semibold">{deal.name}</td>
                <td>
                  <span className={`badge-soft ${deal.badge}`}>{deal.stage}</span>
                </td>
                <td>{deal.value}</td>
                <td className="u-color-text-tertiary">{deal.close}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </RecordDialog>
);

export const InvoicesModal = (props: DialogProps) => (
  <RecordDialog {...props} title="فاکتورها" subtitle={`${COMPANY.name} · 2 open`} width="!max-w-[560px]">
    <div className="surface-card !p-0 overflow-hidden">
      <div className="divide-y divide-[var(--border-subtle)]">
        {INVOICES.map((invoice) => (
          <div key={invoice.number} className="flex items-center justify-between p-3.5">
            <div>
              <p className="text-[12.5px] font-semibold">{invoice.number}</p>
              <p className="text-[11px] u-color-text-tertiary">{invoice.detail}</p>
            </div>
            <span className={`badge-soft ${invoice.badge}`}>{invoice.status}</span>
          </div>
        ))}
      </div>
    </div>
  </RecordDialog>
);

export const DocumentsModal = (props: DialogProps) => (
  <RecordDialog {...props} title="اسناد" subtitle={`${COMPANY.name} · 7 files`} width="!max-w-[560px]">
    <div className="surface-card !p-0 overflow-hidden">
      <div className="divide-y divide-[var(--border-subtle)]">
        {DOCUMENTS.map((file) => (
          <div key={file.name} className="flex items-center gap-3 p-3.5">
            <i className="icon-file-text text-[15px] u-color-text-tertiary" />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">{file.name}</p>
              <p className="text-[11px] u-color-text-tertiary">{file.uploaded}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </RecordDialog>
);

// The notes are the page's; Enter adds one (Shift+Enter starts a new line).
export const NotesModal = ({
  notes,
  onAdd,
  ...props
}: DialogProps & { notes: CompanyNote[]; onAdd: (text: string) => void }) => {
  const [draft, setDraft] = useState("");
  const add = () => {
    const text = draft.trim();
    if (!text) return;
    onAdd(text);
    setDraft("");
  };

  return (
    <RecordDialog
      {...props}
      title="یادداشت‌های داخلی"
      subtitle={`${COMPANY.name} · Visible to staff only`}
      width="!max-w-[480px]"
    >
      <div className="space-y-3">
        {notes.map((note) => (
          <div key={note.id} className="flex items-start gap-2.5">
            <span className="grid place-items-center size-8 rounded-full font-semibold text-[10.5px] shrink-0 u-background-color-primary-100_color-color-primary-700">
              {note.initials}
            </span>
            <div className="flex-1 rounded-lg p-3 u-background-surface-sunken">
              <p className="text-[12.5px]">{note.text}</p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                {note.author} · {note.date}
              </p>
            </div>
          </div>
        ))}
        <textarea
          rows={2}
          placeholder="Add a note…"
          aria-label="Add a note"
          className="w-full py-2 px-3 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey) return;
            event.preventDefault();
            add();
          }}
        />
      </div>
    </RecordDialog>
  );
};

export const SupportTicketsModal = (props: DialogProps) => (
  <RecordDialog {...props} title="تیکت‌های پشتیبانی" subtitle={COMPANY.name} width="!max-w-[560px]">
    <div className="surface-card !p-0 overflow-hidden mb-4">
      <div className="divide-y divide-[var(--border-subtle)]">
        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-[12.5px] font-semibold">همگام‌سازی رهگیری محموله با تأخیر</p>
            <p className="text-[11px] u-color-text-tertiary">Opened Jul 9, 2026</p>
          </div>
          <span className="badge-soft badge-warning">باز</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <Link to={all_routes.supportTicketAdd} className="btn btn-primary !text-[12.5px] flex-1 justify-center">
        <i className="icon-plus text-[13px]" />
        New Ticket
      </Link>
      <Link to={all_routes.customerSupportTickets} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
        View All Tickets
      </Link>
    </div>
  </RecordDialog>
);

export const ShareCompanyModal = ({ open, onClose }: DialogProps) => {
  const id = useId();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          اشتراک پروفایل
        </h2>
        <CloseButton onClose={onClose} />
      </div>
      <label
        className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
        htmlFor={`${id}-link`}
      >
        پیوند
      </label>
      <div className="flex items-center gap-2">
        <input
          id={`${id}-link`}
          type="text"
          readOnly
          value={COMPANY.shareLink}
          onFocus={(event) => event.currentTarget.select()}
          className="w-full field-control !text-[12px]"
        />
        <button
          type="button"
          className="btn btn-outline !text-[12px] shrink-0"
          onClick={async () => setCopied(await copyText(COMPANY.shareLink))}
        >
          <i className={`${copied ? "icon-check" : "icon-copy"} text-[12px]`} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </Modal>
  );
};

export const DeleteCompanyModal = ({ open, onClose, onDelete }: DialogProps & { onDelete: () => void }) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Delete this company?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        This will permanently remove {COMPANY.name} and all associated deals, invoices, and contacts. This action cannot
        be undone.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
          Keep Company
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onDelete}
        >
          Delete Company
        </button>
      </div>
    </Modal>
  );
};
