import { useState } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import { Link } from "react-router-dom";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const ItineraryEdit = () => {
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(
    null,
  );

  return (
    <>
      <Breadcrumb title="Edit Itinerary" />
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to="itinerary-details.html"
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Edit Itinerary
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              London Business Itinerary
            </p>
          </div>
        </div>
        <form className="space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Itinerary Basics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Itinerary Name
                </label>
                <input
                  type="text"
                  defaultValue="London Business Itinerary"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  تاریخ شروع
                </label>
                <DatePicker defaultValue="15-07-2026" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  تاریخ پایان
                </label>
                <DatePicker defaultValue="18-07-2026" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="itinEdit1">
                  وضعیت
                </label>
                <Select
                  inputId="itinEdit1"
                  options={[
                    { value: "Draft", label: "Draft" },
                    { value: "Finalized", label: "Finalized" },
                    { value: "Archived", label: "Archived" },
                  ]}
                  defaultValue="Finalized"
                />
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">
                Day 2 · Activities
              </h2>
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5"
              >
                <i className="icon-copy-plus text-[12px]" />
                Add Activity
              </button>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                <input
                  type="text"
                  defaultValue="Client Meeting — Whitfield Partners"
                  className="flex-1 bg-transparent text-[12.5px] outline-none"
                />
                <div className="relative">
                  <input
                    type="text"
                    className="py-1.5 px-2 rounded-md text-[12px] outline-none u-background-surface-base_border-1px-solid-border-subtle pe-9"
                    data-provider="timepickr"
                    data-time-hrs="true"
                    placeholder="--:--"
                    data-default-time="10:00"
                  />
                  <i className="icon-clock absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="بستن"
                >
                  <i className="icon-x text-[12px]" />
                </button>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                <input
                  type="text"
                  defaultValue="Lunch with Marketing Team"
                  className="flex-1 bg-transparent text-[12.5px] outline-none"
                />
                <div className="relative">
                  <input
                    type="text"
                    className="py-1.5 px-2 rounded-md text-[12px] outline-none u-background-surface-base_border-1px-solid-border-subtle pe-9"
                    data-provider="timepickr"
                    data-time-hrs="true"
                    placeholder="--:--"
                    data-default-time="13:00"
                  />
                  <i className="icon-clock absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="بستن"
                >
                  <i className="icon-x text-[12px]" />
                </button>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                <input
                  type="text"
                  defaultValue="Free Time — Tower of London"
                  className="flex-1 bg-transparent text-[12.5px] outline-none"
                />
                <div className="relative">
                  <input
                    type="text"
                    className="py-1.5 px-2 rounded-md text-[12px] outline-none u-background-surface-base_border-1px-solid-border-subtle pe-9"
                    data-provider="timepickr"
                    data-time-hrs="true"
                    placeholder="--:--"
                    data-default-time="15:00"
                  />
                  <i className="icon-clock absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="بستن"
                >
                  <i className="icon-x text-[12px]" />
                </button>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 u-border-color-color-danger-200">
            <h2 className="font-display font-bold text-[14px] mb-1 u-color-color-danger-600">
              Danger Zone
            </h2>
            <p className="text-[12px] mb-3.5 u-color-text-tertiary">
              Deleting this itinerary removes it from all shared collaborators.
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] u-color-color-danger-600_border-color-color-danger-300"
              onClick={() =>
                setDeleteRequest({
                  title: "Delete Itinerary?",
                  message:
                    "This will permanently remove London Business Itinerary and it cannot be undone.",
                  onConfirm: () => undefined,
                })
              }
              data-delete-title="Delete Itinerary?"
              data-delete-message="This will permanently remove London Business Itinerary and it cannot be undone."
            >
              <i className="icon-trash-2 text-[13px]" />
              Delete Itinerary
            </button>
          </div>
        </form>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to="itinerary-details.html"
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            ذخیره تغییرات
          </button>
        </div>
      </div>
      <ConfirmDeleteModal
        request={deleteRequest}
        onClose={() => setDeleteRequest(null)}
      />
    </>
  );
};

export default ItineraryEdit;
