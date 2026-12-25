import { useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";
import { DeleteRecordModal, SelectFieldModal } from "../shared/recordModals";
import { DEAL_STAGES, formatCardDate, formatListDate, formatMoney, STAGE_NAMES, type DealStage } from "./dealsData";
import { EditDealViewModal, ShareDealModal, type DealDetails } from "./dealViewModal";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const STAGE_BY_NAME = Object.fromEntries(DEAL_STAGES.map((stage) => [stage.stage, stage]));
const REASSIGN_OWNERS = ["Marco Diaz", "Priya Sharma", "Wei Chen", "Sofia Rossi", "James Miller"];
const OWNER_AVATAR: Record<string, string> = {
  "Marco Diaz": "avatar-12",
  "Priya Sharma": "avatar-03",
  "Wei Chen": "avatar-21",
  "Sofia Rossi": "avatar-08",
  "James Miller": "avatar-14",
};

type Note = { id: number; author: string; avatar: string; when: string; text: string };

const DealView = () => {
  const navigate = useNavigate();
  const [deal, setDeal] = useState<DealDetails>({
    name: "Northwind – POS Rollout",
    value: 42000,
    stage: "New",
    probability: 20,
    close: "2026-08-04",
    owner: "Marco Diaz",
  });
  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      author: "Marco Diaz",
      avatar: "avatar-12",
      when: "2 hours ago",
      text: "Procurement wants a 12-month rollout schedule — drafting phased proposal.",
    },
  ]);
  const [noteDraft, setNoteDraft] = useState("");
  const [dialog, setDialog] = useState<"edit" | "share" | "stage" | "reassign" | "delete" | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const closeDialog = () => setDialog(null);
  const stage = STAGE_BY_NAME[deal.stage];

  const addNote = () => {
    const text = noteDraft.trim();
    if (!text) return;
    setNotes((current) => [
      ...current,
      { id: current.length + 1, author: "Amelia Hart", avatar: "avatar-18", when: "Just now", text },
    ]);
    setNoteDraft("");
  };

  return (
    <>
      <Breadcrumb title="Northwind – POS Rollout" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto]">
            <div className="p-5 lg:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Link to={all_routes.deals} className="header-icon-btn" aria-label="بازگشت">
                    <i className="icon-arrow-left text-[16px]" />
                  </Link>
                  <span className="icon-chip is-primary size-12 shrink-0">
                    <i className="icon-handshake text-[20px]" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="font-display font-bold text-[20px]">{deal.name}</h1>
                      <span className={`badge-soft ${stage.badge}`}>
                        <i className={`${stage.badgeIcon} text-[9px]`} />
                        {deal.stage}
                      </span>
                    </div>
                    <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                      Northwind Corp · Referral · Owned by {deal.owner}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-3 text-[12.5px]">
                      <span className="flex items-center gap-1.5">
                        <span className="u-color-text-tertiary">Expected close</span>
                        <span className="font-display font-bold">{formatCardDate(deal.close)}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="u-color-text-tertiary">ایجادشده</span>
                        <span className="font-display font-bold">Jul 10</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="u-color-text-tertiary">Last activity</span>
                        <span className="font-display font-bold u-color-color-primary-600">Jul 22</span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDialog("edit")}>
                    <i className="icon-pencil text-[13px]" />
                    ویرایش
                  </button>
                  <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDialog("share")}>
                    <i className="icon-share-2 text-[13px]" />
                    اشتراک‌گذاری
                  </button>
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle btn btn-outline !text-[12.5px] !px-2.5"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="More actions"
                    >
                      <i className="icon-more-vertical text-[13px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <button type="button" className={MENU_ITEM} onClick={() => setDialog("stage")}>
                        <i className="icon-refresh-cw text-[13px]" />
                        Change Stage
                      </button>
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className={`${MENU_ITEM} u-color-color-danger-600`}
                        onClick={() => setDialog("delete")}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        Delete Deal
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 lg:p-6 flex flex-col justify-center items-center lg:min-w-[220px] u-background-linear-gradient-135deg-color-primary-700-color-pr">
              <p className="text-[11px] uppercase tracking-wide u-color-rgb-255-255-255-0-72">Deal Value</p>
              <p className="font-display font-extrabold text-[34px] leading-tight u-color-fff mt-1">
                {formatMoney(deal.value)}
              </p>
              <div className="flex items-center gap-1.5 mt-2">
                <i className="icon-trending-up text-[12px] u-color-fff" />
                <span className="text-[12px] font-semibold u-color-fff">{deal.probability}% win probability</span>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">Deal Details</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 px-5 pb-5 text-[12.5px]">
                <p className="flex items-center gap-2">
                  <i className="icon-building-2 text-[12px] u-color-text-tertiary" />
                  Northwind Corp
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-user text-[12px] u-color-text-tertiary" />
                  Renee Foster (Primary Contact)
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-radio text-[12px] u-color-text-tertiary" />
                  Source: Referral
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-tag text-[12px] u-color-text-tertiary" />
                  Product: POS Terminal Suite
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-calendar text-[12px] u-color-text-tertiary" />
                  Expected Close: {formatListDate(deal.close)}
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-clock text-[12px] u-color-text-tertiary" />
                  Days in Stage: 6
                </p>
              </div>
            </div>
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">Products & Quote</h2>
                <span className="badge-soft badge-neutral">Quote #Q-3391</span>
              </div>
              <div>
                <div className="flex items-center gap-3 px-5 py-3.5 border-b u-border-color-border-subtle">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-cpu text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold truncate">POS Terminal Suite (Hardware)</p>
                    <p className="text-[11px] u-color-text-tertiary">Qty 12 · $2,750.00 each</p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 w-20 text-end">$33,000.00</p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5 border-b u-border-color-border-subtle">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-shield-check text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold truncate">Premium Support Plan (Annual)</p>
                    <p className="text-[11px] u-color-text-tertiary">Qty 1 · 12-month term</p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 w-20 text-end">$7,200.00</p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-graduation-cap text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold truncate">Staff Onboarding & Training</p>
                    <p className="text-[11px] u-color-text-tertiary">4 sessions · On-site</p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 w-20 text-end">$1,800.00</p>
                </div>
              </div>
              <div className="p-5 pt-3 flex items-center justify-between text-[13px] font-bold u-border-top-1px-solid-border-subtle">
                <span>Quote Total</span>
                <span className="u-color-color-primary-600">$42,000.00</span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Timeline to Close</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Discovery & Qualification</span>
                    <span className="u-color-text-tertiary">Jul 10 – Jul 22</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-success-500 w-[100%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Proposal & Pricing Review</span>
                    <span className="u-color-text-tertiary">Target Jul 29</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-primary-500 w-[45%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Negotiation & Contract</span>
                    <span className="u-color-text-tertiary">Target Aug 04</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-border-subtle w-[0%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">فعالیت</h2>
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    type="button"
                    className="hs-dropdown-toggle btn btn-outline !text-[11.5px] !py-1.5"
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    <i className="icon-plus text-[12px]" />
                    ثبت فعالیت
                  </button>
                  <div
                    className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <Link
                      to={all_routes.activityAdd}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-phone text-[13px]" />
                      Call
                    </Link>
                    <Link
                      to={all_routes.activityAdd}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-mail text-[13px]" />
                      ایمیل
                    </Link>
                    <Link
                      to={all_routes.activityAdd}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-calendar-days text-[13px]" />
                      جلسه
                    </Link>
                    <Link
                      to={all_routes.notes}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-sticky-note text-[13px]" />
                      Note
                    </Link>
                  </div>
                </div>
              </div>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-calendar-days text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Discovery call scheduled with Renee Foster & procurement team
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jul 22, 2:00 PM · Marco Diaz</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-mail text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Sent pricing breakdown for POS Terminal Suite (12 units)
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jul 18, 11:40 AM · Marco Diaz</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-sparkle text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Deal created from converted lead <span className="font-semibold">Renee Foster</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jul 10, 9:15 AM · System</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">یادداشت‌های داخلی</h2>
              <div className="space-y-3 mb-3">
                {notes.map((note) => (
                  <div key={note.id} className="flex items-start gap-2.5">
                    <ImageWithBasePath
                      src={`assets/img/avatar/${note.avatar}.jpg`}
                      className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                      alt={`${note.author} profile photo`}
                    />
                    <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                      <p className="text-[12px]">
                        <span className="font-semibold">{note.author}</span>{" "}
                        <span className="u-color-text-tertiary">· {note.when}</span>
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
                  aria-label="یادداشت داخلی"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={noteDraft}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === "Enter") addNote();
                  }}
                />
                <button type="button" className="btn btn-primary !text-[12px]" onClick={addNote}>
                  افزودن
                </button>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">مالک</h2>
                <button
                  type="button"
                  className="text-[11px] font-semibold u-color-color-primary-600"
                  onClick={() => setDialog("reassign")}
                >
                  Reassign
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src={`assets/img/avatar/${OWNER_AVATAR[deal.owner]}.jpg`}
                  className="size-10 rounded-full object-cover"
                  alt={`${deal.owner} profile photo`}
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">{deal.owner}</span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">Account Executive</span>
                </span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">شرکت</h2>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="icon-chip is-neutral size-10 shrink-0">
                  <i className="icon-building-2 text-[16px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">Northwind Corp</span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    Logistics · 200–500 employees
                  </span>
                </span>
              </div>
              <div className="pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-map-pin text-[12px]" />
                  San Francisco, CA
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-globe text-[12px]" />
                  northwindcorp.com
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">مخاطب اصلی</h2>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-04.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Renee Foster profile photo"
                />
                <span className="min-w-0">
                  <Link
                    to={all_routes.leadView}
                    className="block text-[13px] font-semibold truncate hover:underline u-color-color-primary-600"
                  >
                    Renee Foster
                  </Link>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">VP of Operations</span>
                </span>
              </div>
              <div className="pt-3 mt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-mail text-[12px]" />
                  renee.foster@northwindcorp.com
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0132
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Competitors</h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[12px] u-color-text-tertiary" />
                    Square POS
                  </span>
                  <span className="badge-soft badge-warning">Evaluating</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[12px] u-color-text-tertiary" />
                    Clover
                  </span>
                  <span className="badge-soft badge-neutral">Ruled Out</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Related Documents</h2>
              <div className="space-y-2">
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]"
                >
                  <i className="icon-file-text text-[13px] u-color-color-danger-500" />
                  Proposal_Draft_v2.pdf
                </a>
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]"
                >
                  <i className="icon-file-spreadsheet text-[13px] u-color-color-success-500" />
                  Pricing_Breakdown.xlsx
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <EditDealViewModal
        open={dialog === "edit"}
        deal={deal}
        onClose={closeDialog}
        onSave={(next) => {
          setDeal(next);
          setDialog(null);
          setNotice({ title: "Deal updated", message: "Your changes have been saved." });
        }}
      />
      <ShareDealModal
        open={dialog === "share"}
        onClose={closeDialog}
        link="https://app.meridian.io/deals/northwind-pos-rollout"
      />
      <SelectFieldModal
        open={dialog === "stage"}
        onClose={closeDialog}
        title="تغییر مرحله"
        label="Stage"
        options={STAGE_NAMES}
        initial={deal.stage}
        confirmLabel="Update Stage"
        onConfirm={(next) => {
          setDeal((current) => ({ ...current, stage: next as DealStage }));
          setDialog(null);
          setNotice({ title: "Stage updated", message: `This deal is now in the "${next}" stage.` });
        }}
      />
      <SelectFieldModal
        open={dialog === "reassign"}
        onClose={closeDialog}
        title="تغییر مسئول"
        label="New Owner"
        options={REASSIGN_OWNERS}
        initial={deal.owner}
        confirmLabel="Reassign"
        onConfirm={(next) => {
          setDeal((current) => ({ ...current, owner: next }));
          setDialog(null);
          setNotice({ title: "Owner reassigned", message: "This deal has been reassigned to the selected owner." });
        }}
      />
      <DeleteRecordModal
        open={dialog === "delete"}
        onClose={closeDialog}
        title="این معامله حذف شود؟"
        message={`This will permanently remove ${deal.name} and all associated activity. This action cannot be undone.`}
        keepLabel="Keep Deal"
        deleteLabel="Delete Deal"
        onConfirm={() => navigate(all_routes.deals)}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default DealView;
