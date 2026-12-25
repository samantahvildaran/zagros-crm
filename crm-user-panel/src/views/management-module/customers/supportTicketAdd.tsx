import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishSuccessModal from "../../../components/modal/PublishSuccessModal";
import ValidationErrorModal from "../../../components/modal/ValidationErrorModal";

const SupportTicketAdd = () => {
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [createdOpen, setCreatedOpen] = useState(false);
  const [invalidOpen, setInvalidOpen] = useState(false);

  const publish = () => {
    if (!subject.trim() || !description.trim()) {
      setInvalidOpen(true);
      return;
    }
    setCreatedOpen(true);
  };

  return (
    <>
  <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.customerSupportTickets}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">New Ticket</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Open a support ticket on behalf of Diane Whitfield
          </p>
        </div>
      </div>
      <span className="badge-soft badge-neutral">
        <i className="icon-file-edit text-[10px]" />
        ذخیره‌نشده
      </span>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Ticket Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                موضوع<span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="e.g. Wrong item received in order #48108"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="customers_supportTicketAdd_1">
                دسته‌بندی
              </label>
              <Select
                inputId="customers_supportTicketAdd_1"
                options={[
                  { value: "Order Issue", label: "Order Issue" },
                  { value: "Billing", label: "Billing" },
                  { value: "Shipping", label: "Shipping" },
                  { value: "Product Question", label: "Product Question" },
                  { value: "Account", label: "Account" },
                ]}
                defaultValue="Order Issue"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Related Order
              </label>
              <input
                type="text"
                placeholder="e.g. #48108 (optional)"
                className="w-full field-control"
              />
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            توضیحات
          </h2>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={6}
            placeholder="Describe the issue in detail…"
            className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            defaultValue=""
          />
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            پیوست‌ها
          </h2>
          <label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer u-border-1-5px-dashed-border-default_background-surface-sunken">
            <span className="block">
              <i className="icon-upload-cloud text-[20px] u-color-text-tertiary" />
              <span className="block text-[12px] font-semibold mt-2">
                Drop screenshots or files here
              </span>
              <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                or click to browse · up to 10MB each
              </span>
            </span>
            <input
              type="file"
              id="ticketAttachInput"
              className="hidden"
              multiple
            />
          </label>
        </div>
      </div>
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">اولویت</h2>
          <div className="space-y-2">
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="tkPriority"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">کم</span>
            </label>
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="tkPriority"
                defaultChecked
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">عادی</span>
            </label>
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="tkPriority"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">فوری</span>
            </label>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">اختصاص به</h2>
          <Select
            inputId="customers_supportTicketAdd_2"
            options={[
              { value: "Unassigned", label: "Unassigned" },
              { value: "Support Team A", label: "Support Team A" },
              { value: "Support Team B", label: "Support Team B" },
              { value: "Billing Team", label: "Billing Team" },
            ]}
            defaultValue="Unassigned"
          />
        </div>
        <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
          <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
            <i className="icon-sparkle text-[13px]" />
            AI Suggestion
          </p>
          <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
            Similar tickets about wrong items were resolved fastest by routing
            to Support Team A within the first hour.
          </p>
        </div>
      </div>
    </div>
  </main>
  <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
    <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
      <Link
        to={all_routes.customerSupportTickets}
        className="btn btn-outline !text-[12.5px] order-last ms-auto"
      >
        انصراف
      </Link>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
          onClick={() => setDraftOpen(true)}
        >
          <i className="icon-save text-[13px]" />
          ذخیره به‌عنوان پیش‌نویس
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px]"
          onClick={publish}
        >
          <i className="icon-check text-[13px]" />
          Create Ticket
        </button>
      </div>
    </div>
  </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="This ticket has been saved as a draft. You can finish it anytime from Support Tickets."
        goLabel="Go to Support Tickets"
        goTo={all_routes.customerSupportTickets}
      />
      <PublishSuccessModal
        open={createdOpen}
        onClose={() => setCreatedOpen(false)}
        title="Ticket created"
        message="The support ticket has been opened and the assigned team has been notified."
        viewLabel="View Tickets"
        viewTo={all_routes.customerSupportTickets}
        addAnotherLabel="Create Another"
        addAnotherTo={all_routes.supportTicketAdd}
      />
      <ValidationErrorModal
        open={invalidOpen}
        onClose={() => setInvalidOpen(false)}
        message="Please add a subject and description before continuing."
      />
</>

  )
}

export default SupportTicketAdd