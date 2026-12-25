import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { KEYWORD_DOMAINS } from "./keywordsData";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const DOMAIN_OPTIONS = toOptions(KEYWORD_DOMAINS);
const ENGINE_OPTIONS = toOptions(["Google", "Bing"]);

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

const KeywordEdit = () => {
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  return (
    <>
      <Breadcrumb title="ویرایش کلمهٔ کلیدی" />
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={all_routes.keywordDetails}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">ویرایش کلمهٔ کلیدی</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              admin dashboard template
            </p>
          </div>
        </div>

        <form className="space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Keyword Info</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={LABEL} htmlFor="editKeywordPhrase">
                  Keyword Phrase
                </label>
                <input
                  type="text"
                  id="editKeywordPhrase"
                  defaultValue="admin dashboard template"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="editKeywordDomain">
                  دامنه
                </label>
                <Select
                  inputId="editKeywordDomain"
                  options={DOMAIN_OPTIONS}
                  defaultValue="dreamsadmin.com"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="editKeywordEngine">
                  Search Engine
                </label>
                <Select
                  inputId="editKeywordEngine"
                  options={ENGINE_OPTIONS}
                  defaultValue="Google"
                />
              </div>
            </div>
          </div>

          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Tracking Status
            </h2>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Actively tracking this keyword
              </span>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>

          <div className="surface-card p-5 u-border-color-color-danger-200">
            <h2 className="font-display font-bold text-[14px] mb-1 u-color-color-danger-600">
              Danger Zone
            </h2>
            <p className="text-[12px] mb-3.5 u-color-text-tertiary">
              Removes this keyword and its full ranking history.
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] u-color-color-danger-600_border-color-color-danger-300"
              onClick={() =>
                setDeleteRequest({
                  title: "Delete Keyword?",
                  message:
                    "This will permanently remove this keyword and its full ranking history. This cannot be undone.",
                  onConfirm: () => undefined,
                })
              }
            >
              <i className="icon-trash-2 text-[13px]" />
              Delete Keyword
            </button>
          </div>
        </form>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.keywordDetails}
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

export default KeywordEdit;
