import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";
import { COMPANY, CONTACTS, DEALS, NOTES, newNote, type CompanyNote } from "./companyViewData";
import {
  ContactsModal,
  DealsModal,
  DeleteCompanyModal,
  DocumentsModal,
  InvoicesModal,
  NotesModal,
  ShareCompanyModal,
  SupportTicketsModal,
} from "./companyViewModal";

type Dialog = "contacts" | "deals" | "invoices" | "documents" | "notes" | "tickets" | "share" | "delete" | "export";

const MENU_ITEM =
  "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start";

const QUICK_ACCESS: { dialog: Dialog; label: string; detail: string; chip: string; icon: string }[] = [
  { dialog: "contacts", label: "Contacts", detail: "4 people", chip: "is-info", icon: "icon-users" },
  { dialog: "deals", label: "Deals", detail: "5 open", chip: "is-success", icon: "icon-briefcase" },
  { dialog: "invoices", label: "Invoices", detail: "2 open", chip: "is-warning", icon: "icon-receipt" },
  { dialog: "documents", label: "Documents", detail: "7 files", chip: "is-primary", icon: "icon-file-text" },
  { dialog: "notes", label: "Notes", detail: "3 notes", chip: "is-danger", icon: "icon-sticky-note" },
];

const INSIGHTS = [
  { label: "Deal Win Rate", icon: "icon-trophy", value: "62%" },
  { label: "Avg Deal Size", icon: "icon-wallet", value: "$36,800" },
  { label: "Support Tickets", icon: "icon-life-buoy", value: "1 open" },
  { label: "Payment Terms", icon: "icon-calendar", value: "Net 30" },
];

const CONTRACT = [
  { label: "Contract Value", value: "$184,000/yr" },
  { label: "Renewal Date", value: "Mar 15, 2027" },
  { label: "Payment Terms", value: "Net 30" },
  { label: "Company Size", value: "201–1,000 employees" },
];

const SEGMENTS = [
  { label: "Key Accounts", badge: "badge-success", icon: "icon-crown" },
  { label: "Renewal Q1", badge: "badge-info", icon: "icon-repeat" },
  { label: "Logistics", badge: "badge-neutral", icon: "icon-truck" },
];

const SUPPORT = [
  { label: "Open Tickets", value: "1" },
  { label: "Resolved Tickets", value: "11" },
  { label: "Avg. Resolution", value: "4h 40m" },
];

const MERGE_NOTICE: SuccessNotice = {
  title: "Merge started",
  message: `Duplicate records of ${COMPANY.name} are being merged into this profile.`,
};

const CompanyView = () => {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const [notes, setNotes] = useState<CompanyNote[]>(NOTES);
  const [noteDraft, setNoteDraft] = useState("");
  const closeDialog = () => setDialog(null);

  const addNote = (text: string) =>
    setNotes((current) => [...current, newNote(Math.max(0, ...current.map((note) => note.id)) + 1, text)]);

  const addPageNote = () => {
    const text = noteDraft.trim();
    if (!text) return;
    addNote(text);
    setNoteDraft("");
  };

  return (
    <>
      <Breadcrumb title="Company Profile" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-5">
                <Link to={all_routes.companies} className="header-icon-btn" aria-label="بازگشت">
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <span className="icon-chip is-primary size-16 shrink-0">
                  <i className="icon-building-2 text-[26px]" />
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[20px]">{COMPANY.name}</h1>
                    <span className="badge-soft badge-warning">
                      <i className="icon-star text-[9px]" />
                      4.6
                    </span>
                    <span className="badge-soft badge-success">مشتری</span>
                    <span className="badge-soft badge-warning">لجستیک</span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                    Account owner Marco Diaz · Customer since Mar 2023
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[12px] u-color-text-secondary">
                    <span className="flex items-center gap-1.5">
                      <i className="icon-mail text-[12px]" />
                      contact@northwindcorp.com
                    </span>
                    <span className="flex items-center gap-1.5">
                      <i className="icon-phone text-[12px]" />
                      +1 12445-47878
                    </span>
                    <span className="flex items-center gap-1.5">
                      <i className="icon-map-pin text-[12px]" />
                      USA
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link to={all_routes.companyAdd} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-pencil text-[13px]" />
                  ویرایش
                </Link>
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    type="button"
                    className="hs-dropdown-toggle btn btn-primary !text-[12.5px]"
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    عملیات
                    <i className="icon-chevron-down text-[9px] opacity-70" />
                  </button>
                  <div
                    className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <button type="button" className={MENU_ITEM} onClick={() => setDialog("share")}>
                      <i className="icon-share-2 text-[14px] u-color-color-primary-600" />
                      اشتراک پروفایل
                    </button>
                    <button type="button" className={MENU_ITEM} onClick={() => setDialog("export")}>
                      <i className="icon-file-down text-[14px] u-color-color-primary-600" />
                      Export Data
                    </button>
                    <button type="button" className={MENU_ITEM} onClick={() => setNotice(MERGE_NOTICE)}>
                      <i className="icon-merge text-[14px] u-color-color-primary-600" />
                      Merge Duplicate
                    </button>
                    <div className="my-1 h-px u-background-border-subtle" />
                    <button
                      type="button"
                      className={`${MENU_ITEM} u-color-color-danger-600`}
                      onClick={() => setDialog("delete")}
                    >
                      <i className="icon-trash-2 text-[14px]" />
                      Delete Company
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-6 divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">ارزش سالانهٔ قرارداد</p>
              <p className="text-[17px] font-display font-bold mt-1 u-color-color-success-600">
                $<span className="counter-up">184,000</span>
              </p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">معاملات باز</p>
              <p className="text-[17px] font-display font-bold mt-1">
                <span className="counter-up">5</span>
              </p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">فاکتورهای باز</p>
              <p className="text-[17px] font-display font-bold mt-1">
                <span className="counter-up">2</span>
              </p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">امتیاز سلامت</p>
              <p className="text-[17px] font-display font-bold mt-1 u-color-color-primary-600">
                <span className="counter-up">88</span>
                <span className="text-[11px] font-normal u-color-text-tertiary">/100</span>
              </p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">کارکنان</p>
              <p className="text-[17px] font-display font-bold mt-1">
                <span className="counter-up">420</span>
              </p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">مشتری از تاریخ</p>
              <p className="text-[17px] font-display font-bold mt-1">Mar 2023</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Quick Access */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {QUICK_ACCESS.map((item) => (
                <button
                  key={item.dialog}
                  type="button"
                  className="surface-card is-interactive p-3.5 text-start"
                  onClick={() => setDialog(item.dialog)}
                >
                  <span className={`icon-chip ${item.chip} size-9`}>
                    <i className={`${item.icon} text-[16px]`} />
                  </span>
                  <span className="block text-[12.5px] font-semibold mt-2.5">{item.label}</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">{item.detail}</span>
                </button>
              ))}
            </div>

            {/* Company Insights */}
            <div className="surface-card p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">بینش‌های شرکت</h2>
                <span className="badge-soft badge-success">
                  <i className="icon-trending-up text-[9px]" />
                  Healthy Account
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {INSIGHTS.map((insight) => (
                  <div key={insight.label} className="p-3 rounded-lg u-background-surface-sunken">
                    <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
                      <i className={`${insight.icon} text-[11px]`} />
                      {insight.label}
                    </p>
                    <p className="text-[15px] font-display font-bold mt-1">{insight.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Contacts */}
            <div className="surface-card !p-0 overflow-hidden animate-rise-in">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">افراد کلیدی</h2>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                  onClick={() => setDialog("contacts")}
                >
                  View all 4
                </button>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <th scope="col">نام</th>
                      <th scope="col">عنوان</th>
                      <th scope="col">ایمیل</th>
                      <th scope="col">تلفن</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CONTACTS.map((contact) => (
                      <tr key={contact.email}>
                        <td className="font-semibold">{contact.name}</td>
                        <td className="u-color-text-tertiary">{contact.title}</td>
                        <td className="u-color-text-tertiary">{contact.email}</td>
                        <td className="u-color-text-tertiary">{contact.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Open Deals */}
            <div className="surface-card !p-0 overflow-hidden animate-rise-in">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">معاملات باز</h2>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                  onClick={() => setDialog("deals")}
                >
                  View all 5
                </button>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[560px]">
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

            {/* Activity */}
            <div className="surface-card p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[14px] mb-4">فعالیت</h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-briefcase text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Deal <span className="font-semibold">Q3 Fleet Contract Renewal</span> moved to Negotiation stage
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jul 29, 2:10 PM · Marco Diaz</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-file-signature text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">Annual service contract renewed through Mar 2027</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jul 15, 10:30 AM · System</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-warning size-8 shrink-0">
                      <i className="icon-life-buoy text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">Support ticket opened — delayed shipment tracking sync</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jul 9, 4:45 PM · Ryan Cole</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-sticky-note text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Internal note added by <span className="font-semibold">Marco Diaz</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jun 28, 1:05 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Internal Notes */}
            <div className="surface-card p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[14px] mb-3">یادداشت‌های داخلی</h2>
              <div className="space-y-3 mb-3">
                {notes.map((note) => (
                  <div key={note.id} className="flex items-start gap-2.5">
                    <span className="grid place-items-center size-7 rounded-full font-semibold text-[10px] shrink-0 mt-0.5 u-background-color-primary-100_color-color-primary-700">
                      {note.initials}
                    </span>
                    <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                      <p className="text-[12px]">
                        <span className="font-semibold">{note.author}</span>{" "}
                        <span className="u-color-text-tertiary">· {note.date}</span>
                      </p>
                      <p className="text-[12.5px] mt-0.5">{note.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  aria-label="Add an internal note"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={noteDraft}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  onKeyDown={(event) => event.key === "Enter" && addPageNote()}
                />
                <button type="button" className="btn btn-primary !text-[12px]" onClick={addPageNote}>
                  افزودن
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت سلامت حساب</h2>
              <div className="p-4 rounded-xl u-background-linear-gradient-135deg-92400e-b45309_color-fff">
                <p className="text-[11px] opacity-80">امتیاز سلامت</p>
                <p className="font-display font-bold text-[22px] mt-1">88/100</p>
                <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-rgba-255-255-255-0-25">
                  <div className="h-full rounded-full u-width-62_background-fff" />
                </div>
                <p className="text-[11px] mt-2 u-opacity-0-85">Trending up 6 pts vs. last quarter</p>
              </div>
            </div>

            <div className="surface-card p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">نشانی صورتحساب</h2>
                <Link to={all_routes.companyAdd} className="text-[11px] font-semibold u-color-color-primary-600">
                  مدیریت
                </Link>
              </div>
              <p className="flex items-start gap-2 text-[12.5px]">
                <i className="icon-map-pin text-[12px] mt-0.5 u-color-text-tertiary" />
                <span>
                  1180 Freightline Avenue
                  <br />
                  Chicago, IL 60607
                  <br />
                  United States
                </span>
              </p>
              <p className="text-[11.5px] mt-3 pt-3 u-color-text-tertiary u-border-top-1px-solid-border-subtle">
                Tax ID: US-84-2201193
              </p>
            </div>

            <div className="surface-card p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[13px] mb-3">جزئیات قرارداد</h2>
              <div className="space-y-2.5 text-[12.5px]">
                {CONTRACT.map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="u-color-text-tertiary">{row.label}</span>
                    <span className="font-semibold">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[13px] mb-3">بخش‌ها</h2>
              <div className="flex flex-wrap gap-1.5">
                {SEGMENTS.map((segment) => (
                  <Link key={segment.label} to={all_routes.viewSegments} className={`badge-soft ${segment.badge}`}>
                    <i className={`${segment.icon} text-[9px]`} />
                    {segment.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="surface-card p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[13px] mb-3">پشتیبانی</h2>
              <div className="space-y-2">
                {SUPPORT.map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">{row.label}</span>
                    <span className="font-semibold">{row.value}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-outline !text-[12px] w-full justify-center mt-3"
                onClick={() => setDialog("tickets")}
              >
                View All Tickets
              </button>
            </div>
          </div>
        </div>
      </main>

      <ContactsModal open={dialog === "contacts"} onClose={closeDialog} />
      <DealsModal open={dialog === "deals"} onClose={closeDialog} />
      <InvoicesModal open={dialog === "invoices"} onClose={closeDialog} />
      <DocumentsModal open={dialog === "documents"} onClose={closeDialog} />
      <NotesModal open={dialog === "notes"} onClose={closeDialog} notes={notes} onAdd={addNote} />
      <SupportTicketsModal open={dialog === "tickets"} onClose={closeDialog} />
      <ShareCompanyModal open={dialog === "share"} onClose={closeDialog} />
      <DeleteCompanyModal
        open={dialog === "delete"}
        onClose={closeDialog}
        onDelete={() => navigate(all_routes.companies)}
      />
      <ExportModal open={dialog === "export"} onClose={closeDialog} entity={COMPANY.name} />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default CompanyView;
