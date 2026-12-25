import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { LINK_TYPES } from "./backlinksData";

const TYPE_OPTIONS = LINK_TYPES.map((value) => ({ value, label: value }));
const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";

const BacklinkEdit = () => {
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  return (
    <>
      <Breadcrumb title="Edit Backlink" />
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={all_routes.backlinkDetails}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Edit Backlink</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">techcrunch.com</p>
          </div>
        </div>

        <form className="space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Link Info</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={LABEL} htmlFor="editBacklinkSource">
                  Source URL
                </label>
                <input
                  type="text"
                  id="editBacklinkSource"
                  defaultValue="https://techcrunch.com/best-admin-templates"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="editBacklinkAnchor">
                  Anchor Text
                </label>
                <input
                  type="text"
                  id="editBacklinkAnchor"
                  defaultValue="best admin templates"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="editBacklinkType">
                  Link Type
                </label>
                <Select
                  inputId="editBacklinkType"
                  options={TYPE_OPTIONS}
                  defaultValue="Dofollow"
                />
              </div>
            </div>
          </div>

          <div className="surface-card p-5 u-border-color-color-danger-200">
            <h2 className="font-display font-bold text-[14px] mb-1 text-danger-600">
              Danger Zone
            </h2>
            <p className="text-[12px] mb-3.5 text-tertiary">
              Stops monitoring and removes this backlink record.
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] u-color-color-danger-600_border-color-color-danger-300"
              onClick={() =>
                setDeleteRequest({
                  title: "Remove Backlink?",
                  message:
                    "This will stop monitoring and permanently remove this backlink record. This action cannot be undone.",
                  onConfirm: () => undefined,
                })
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              Remove Backlink
            </button>
          </div>
        </form>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.backlinkDetails}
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

export default BacklinkEdit;
