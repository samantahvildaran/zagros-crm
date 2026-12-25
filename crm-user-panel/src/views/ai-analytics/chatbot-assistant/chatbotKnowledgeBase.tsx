import { useState } from "react";
import DeleteEntryModal from "./chatbotKnowledgeBaseModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";


const ChatbotKnowledgeBase = () => {
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <Link
        to={all_routes.chatbotConversations}
        className="header-icon-btn"
        aria-label="بازگشت"
      >
        <i className="icon-arrow-left text-[15px]" />
      </Link>
      <div>
        <h1 className="font-display font-bold text-[19px]">Knowledge Base</h1>
        <p className="text-[12px] mt-0.5 text-tertiary">
          92 entries the chatbot learns from
        </p>
      </div>
    </div>
    <Link
      to={all_routes.chatbotKnowledgeAdd}
      className="btn btn-primary !text-[12.5px]"
    >
      <i className="icon-plus text-[13px]" />
      Add Entry
    </Link>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-primary size-9 shrink-0">
          <i className="icon-key text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            94% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">Password Reset Process</p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          To reset your password, click "Forgot Password" on the login screen
          and enter your account email.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-primary !text-[10.5px]">حساب کاربری</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          412 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-banknote text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            88% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">
          Refund &amp; Cancellation Policy
        </p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          Refunds are processed within 5-7 business days once the cancellation
          request is approved by billing.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-warning !text-[10.5px]">صورتحساب</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          286 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-layers text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            91% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">Pro Plan Features</p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          The Pro Plan includes unlimited projects, priority support, advanced
          analytics and API access.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-info !text-[10.5px]">Pricing</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          198 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-truck text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            96% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">
          Shipping &amp; Delivery Times
        </p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          Standard shipping takes 3-5 business days; express orders arrive
          within 24-48 hours.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-success !text-[10.5px]">
          لجستیک
        </span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          154 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-accent size-9 shrink-0">
          <i className="icon-shield-check text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-warning !text-[10.5px]">
            72% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">Data Privacy &amp; Security</p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          We encrypt all customer data at rest and in transit and never share it
          with third parties.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-accent !text-[10.5px]">Legal</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          92 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-primary size-9 shrink-0">
          <i className="icon-plug text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            85% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">API Integration Setup</p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          Generate an API key from Settings &gt; Developers, then authenticate
          requests with a Bearer token.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-primary !text-[10.5px]">
          Technical
        </span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          67 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-danger size-9 shrink-0">
          <i className="icon-rotate-ccw text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            89% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">Order Cancellation Steps</p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          Orders can be cancelled from My Orders within 1 hour of placement,
          before they enter processing.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-danger !text-[10.5px]">سفارش‌ها</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          231 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-primary size-9 shrink-0">
          <i className="icon-smartphone text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-warning !text-[10.5px]">
            76% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">Mobile App Login Issues</p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          If login fails, ask the user to update the app, clear cache, and
          confirm their device date/time.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-primary !text-[10.5px]">
          Technical
        </span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          176 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-gift text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            90% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">
          Referral &amp; Rewards Program
        </p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          Users earn 500 points per successful referral, redeemable for
          discounts on future orders.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-warning !text-[10.5px]">Loyalty</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          140 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-file-text text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            93% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">
          Invoice &amp; Tax Document Requests
        </p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          Invoices and tax documents can be downloaded as PDF from Billing &gt;
          Invoice History.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-success !text-[10.5px]">صورتحساب</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          118 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-globe text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-warning !text-[10.5px]">
            68% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">
          Supported Languages &amp; Regions
        </p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          The platform currently supports 14 languages and ships to 32 countries
          worldwide.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-info !text-[10.5px]">عمومی</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          74 uses
        </span>
      </div>
    </div>
    <div className="surface-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <span className="icon-chip is-accent size-9 shrink-0">
          <i className="icon-user-plus text-[16px]" />
        </span>
        <div className="flex items-center gap-1.5">
          <span className="badge-soft badge-success !text-[10.5px]">
            81% resolve
          </span>
          <div className="hs-dropdown [--placement:bottom-end] relative">
            <button
              type="button"
              className="hs-dropdown-toggle header-icon-btn !size-7"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="گزینه‌های بیشتر"
            >
              <i className="icon-more-vertical text-[14px]" />
            </button>
            <div
              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <Link
                to={all_routes.chatbotKnowledgeEdit}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              >
                <i className="icon-pencil text-[13px]" />
                ویرایش
              </Link>
              <button
                type="button"
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                onClick={() => setDeleteOpen(true)}
              >
                <i className="icon-trash-2 text-[13px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link to={all_routes.chatbotKnowledgeEdit} className="block mt-3">
        <p className="text-[13px] font-semibold">
          Onboarding a New Team Member
        </p>
        <p className="text-[11.5px] mt-1 text-tertiary line-clamp-2">
          Invite teammates from Settings &gt; Team, assign a role, and they'll
          receive an email invite.
        </p>
      </Link>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="badge-soft badge-accent !text-[10.5px]">حساب کاربری</span>
        <span className="text-[11px] text-tertiary flex items-center gap-1">
          <i className="icon-message-circle text-[12px]" />
          58 uses
        </span>
      </div>
    </div>
  </div>
</main>
      <DeleteEntryModal open={deleteOpen} onClose={() => setDeleteOpen(false)} />
</>
  )
}

export default ChatbotKnowledgeBase