import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import { all_routes } from "../../../routes/all_routes";
import { PublishSuccessModal, ValidationErrorModal } from "./portfolioExplorerModal";

const ASSET_TYPE_OPTIONS = ["Cryptocurrency", "Stock / Equity", "ETF", "Cash"];
const WALLET_OPTIONS = ["Coinbase", "Ledger Hardware Wallet", "Fidelity Brokerage", "+ Connect new wallet"];

const emptyForm = () => ({
  symbol: "",
  assetType: ASSET_TYPE_OPTIONS[0],
  quantity: "",
  purchasePrice: "",
  purchaseDate: "",
  wallet: WALLET_OPTIONS[0],
  notes: "",
  visibility: "totals" as "totals" | "watchlist",
});

const PortfolioAssetAdd = () => {
  const [form, setForm] = useState(emptyForm());
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [validationOpen, setValidationOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const publishAsset = () => {
    if (!form.symbol.trim() || !form.quantity.trim()) {
      setValidationOpen(true);
      return;
    }
    setPublishOpen(true);
  };

  const addAnother = () => {
    setPublishOpen(false);
    setForm(emptyForm());
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Asset" />
      <main key={formKey} className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.portfolioExplorer} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add Asset</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Add a holding to your portfolio manually
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Asset Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    دارایی<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bitcoin (BTC)"
                    className="w-full field-control"
                    value={form.symbol}
                    onChange={(event) => setForm({ ...form, symbol: event.target.value })}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="portfolioAssetAdd_1">
                    Asset Type
                  </label>
                  <Select
                    inputId="portfolioAssetAdd_1"
                    options={[
                      ...ASSET_TYPE_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.assetType}
                    onChange={(value) => setForm({ ...form, assetType: value ?? "" })}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تعداد<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.00000001"
                    placeholder="0.5"
                    className="w-full field-control"
                    value={form.quantity}
                    onChange={(event) => setForm({ ...form, quantity: event.target.value })}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Purchase Price (per unit) (ریال)
                  </label>
                  <AmountInput
                    step="0.01"
                    placeholder="42,000.00"
                    className="w-full field-control"
                    value={form.purchasePrice}
                    onValueChange={(rawValue) => setForm({ ...form, purchasePrice: rawValue })}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Purchase Date
                  </label>
                  <DatePicker
                    dateFormat="d-m-Y"
                    value={form.purchaseDate}
                    valueFormat="d-m-Y"
                    onChange={(_dates, dateStr) => setForm({ ...form, purchaseDate: dateStr })}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="portfolioAssetAdd_2">
                    Wallet / Account
                  </label>
                  <Select
                    inputId="portfolioAssetAdd_2"
                    options={[
                      ...WALLET_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.wallet}
                    onChange={(value) => setForm({ ...form, wallet: value ?? "" })}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">یادداشت‌ها</h2>
              <textarea
                rows={2}
                placeholder="Optional notes about this holding…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
              />
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                نمایش
              </h2>
              <div className="space-y-2">
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="paVisibility"
                    className="u-accent-color-color-primary-600"
                    checked={form.visibility === "totals"}
                    onChange={() => setForm({ ...form, visibility: "totals" })}
                  />
                  <span className="text-[12.5px] font-medium">
                    Include in totals
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="paVisibility"
                    className="u-accent-color-color-primary-600"
                    checked={form.visibility === "watchlist"}
                    onChange={() => setForm({ ...form, visibility: "watchlist" })}
                  />
                  <span className="text-[12.5px] font-medium">Watchlist only</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Adding this asset would shift your crypto allocation to 38% — above
                your target of 30%.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.portfolioExplorer} className="btn btn-outline !text-[12.5px] order-last ms-auto">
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
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publishAsset}>
              <i className="icon-check text-[13px]" />
              Add Asset
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="This asset has been saved as a draft."
        goLabel="Go to Portfolio"
        goTo={all_routes.portfolioExplorer}
      />
      <PublishSuccessModal
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        onAddAnother={addAnother}
      />
      <ValidationErrorModal open={validationOpen} onClose={() => setValidationOpen(false)} />
    </>
  );
};

export default PortfolioAssetAdd;
