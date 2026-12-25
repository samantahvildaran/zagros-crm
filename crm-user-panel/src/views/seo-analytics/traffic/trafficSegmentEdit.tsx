import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";

type Condition = { field: string; operator: string; value: string };

const INITIAL_CONDITIONS: Condition[] = [
  { field: "Device Type", operator: "equals", value: "Mobile" },
];

const TrafficSegmentEdit = () => {
  const [conditions, setConditions] = useState(INITIAL_CONDITIONS);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  return (
    <>
      <Breadcrumb title="Edit Audience Segment" />
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={all_routes.audienceDetails}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Edit Audience Segment
            </h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Returning Mobile Visitors
            </p>
          </div>
        </div>

        <form className="space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Segment Info
            </h2>
            <div>
              <label className={LABEL} htmlFor="segmentName">
                Segment Name
              </label>
              <input
                type="text"
                id="segmentName"
                defaultValue="Returning Mobile Visitors"
                className="w-full field-control"
              />
            </div>
          </div>

          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Conditions</h2>
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5"
                onClick={() =>
                  setConditions((current) => [...current, INITIAL_CONDITIONS[0]])
                }
              >
                <i className="icon-copy-plus text-[12px]" />
                Add Condition
              </button>
            </div>
            <div className="space-y-2.5">
              {conditions.map((condition, index) => (
                <div
                  key={`${condition.field}-${index}`}
                  className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-sunken"
                >
                  <Select
                    aria-label="Condition field"
                    options={[
                      { value: condition.field, label: condition.field },
                    ]}
                    defaultValue={condition.field}
                  />
                  <Select
                    aria-label="Condition operator"
                    options={[
                      { value: condition.operator, label: condition.operator },
                    ]}
                    defaultValue={condition.operator}
                  />
                  <span className="text-[12px] font-medium">
                    {condition.value}
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7 ms-auto"
                    aria-label="Remove condition"
                    onClick={() =>
                      setConditions((current) =>
                        current.filter((_, i) => i !== index),
                      )
                    }
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-5 u-border-color-color-danger-200">
            <h2 className="font-display font-bold text-[14px] mb-1 u-color-color-danger-600">
              Danger Zone
            </h2>
            <p className="text-[12px] mb-3.5 text-tertiary">
              Deletes this segment; historical reports using it will no longer
              filter.
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] u-color-color-danger-600_border-color-color-danger-300"
              onClick={() =>
                setDeleteRequest({
                  title: "Delete segment?",
                  message:
                    "This action cannot be undone. Historical reports using this segment will no longer filter.",
                  onConfirm: () => undefined,
                })
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              Delete Segment
            </button>
          </div>
        </form>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.audienceDetails}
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

export default TrafficSegmentEdit;
