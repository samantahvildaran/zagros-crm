import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link } from "react-router-dom";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const TripEdit = () => {
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(
    null,
  );

  return (
    <>
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.tripDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Edit Trip · London Business Trip
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] u-color-color-success-500" />
                  Autosaved 5s ago · Version 2
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">
                Trip Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Trip Name
                  </label>
                  <input
                    type="text"
                    defaultValue="London Business Trip"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="tripEdit1">
                    وضعیت
                  </label>
                  <Select
                    inputId="tripEdit1"
                    options={[
                      { value: "Upcoming", label: "Upcoming" },
                      { value: "In Progress", label: "In Progress" },
                      { value: "Completed", label: "Completed" },
                    ]}
                    defaultValue="Upcoming"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    بودجه (ریال)
                  </label>
                  <AmountInput
                    defaultValue="$4,200"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                گزارش ممیزی
              </h2>
              <p className="text-[12px]">
                <span className="font-semibold">بودجه</span> changed from
                $3,800 to $4,200
              </p>
              <p className="text-[11px] mt-1 u-color-text-tertiary">
                By Renee Foster · Jul 20, 2026
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button
            type="button"
            className="btn btn-ghost !text-[12.5px] u-color-color-danger-600"
            onClick={() =>
              setDeleteRequest({
                title: "Delete trip?",
                message:
                  "This action cannot be undone. The trip will be permanently removed.",
                onConfirm: () => undefined,
              })
            }
            data-delete-title="Delete trip?"
            data-delete-message="This action cannot be undone. The trip will be permanently removed."
          >
            <i className="icon-trash-2 text-[13px]" />
            Delete Trip
          </button>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-check text-[13px]" />
              ذخیره تغییرات
            </button>
          </div>
        </div>
      </div>
      <ConfirmDeleteModal
        request={deleteRequest}
        onClose={() => setDeleteRequest(null)}
      />
    </>
  );
};

export default TripEdit;
