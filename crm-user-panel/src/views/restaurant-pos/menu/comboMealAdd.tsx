import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, {
  type PublishResult,
} from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const CATEGORY_OPTIONS = toOptions([
  "Lunch",
  "Dinner",
  "Family Meals",
  "Limited Time",
]);
const HOURS_OPTIONS = toOptions(["All day", "11am – 3pm", "5pm – 10pm"]);
const STATUS_OPTIONS = ["Active", "Scheduled", "Draft"];

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

type ComboItem = { id: string; name: string; price: number; image: string };

const INITIAL_ITEMS: ComboItem[] = [
  {
    id: "CI-1",
    name: "Margherita Pizza (S)",
    price: 18.0,
    image: "assets/img/card/card-01.jpg",
  },
  { id: "CI-2", name: "Caesar Salad", price: 8.5, image: "assets/img/card/card-02.jpg" },
  {
    id: "CI-3",
    name: "Sparkling Water",
    price: 4.0,
    image: "assets/img/card/card-03.jpg",
  },
];

// "Add Item" appends this row, as the template's addComboItem() does.
const EXTRA_ITEM = {
  name: "Garlic Bread",
  price: 6.0,
  image: "assets/img/card/card-04.jpg",
};

const money = (value: number) => `$${value.toFixed(2)}`;

const ComboMealAdd = () => {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("Active");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const comboPrice = parseFloat(price);
  const savings =
    !isNaN(comboPrice) && comboPrice > 0 && subtotal > 0
      ? `${money(subtotal - comboPrice)} (${(((subtotal - comboPrice) / subtotal) * 100).toFixed(1)}%)`
      : "—";

  const publish = () =>
    setResult(
      name.trim() && price.trim() && items.length > 0
        ? { published: true, name: name.trim() }
        : { published: false, errors: [] },
    );

  const createAnother = () => {
    setResult(null);
    setItems(INITIAL_ITEMS);
    setName("");
    setPrice("");
    setStatus("Active");
  };

  return (
    <>
      <Breadcrumb title="منو" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.comboMeals}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Create Combo</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Bundle menu items into a discounted combo deal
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
                Combo Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="cmName">
                    Combo Name <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="cmName"
                    placeholder="e.g. Lunch Special"
                    className="w-full field-control"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="cmDescription">
                    توضیحات
                  </label>
                  <textarea
                    id="cmDescription"
                    rows={3}
                    placeholder="Short description shown to customers…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="cmCategory">
                    Menu Category
                  </label>
                  <Select
                    inputId="cmCategory"
                    options={CATEGORY_OPTIONS}
                    defaultValue="Lunch"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="cmHours">
                    Available Hours
                  </label>
                  <Select
                    inputId="cmHours"
                    options={HOURS_OPTIONS}
                    defaultValue="All day"
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Combo Items</h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[12px]"
                  onClick={() =>
                    setItems((current) => [
                      ...current,
                      { ...EXTRA_ITEM, id: `CI-${Date.now()}` },
                    ])
                  }
                >
                  <i className="icon-plus text-[12px]" />
                  افزودن مورد
                </button>
              </div>
              <div className="relative mb-3">
                <i className="icon-search absolute top-1/2 -translate-y-1/2 start-2.5 text-[13px] u-color-text-tertiary" />
                <input
                  type="text"
                  placeholder="Search menu items…"
                  className="w-full py-2 ps-8 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
              <div className="space-y-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="combo-item flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken"
                  >
                    <ImageWithBasePath
                      src={item.image}
                      className="size-11 rounded-lg object-cover shrink-0"
                      alt={`${item.name} combo item`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold truncate">
                        {item.name}
                      </span>
                      <span className="block text-[11px] u-color-text-tertiary">
                        {money(item.price)}
                      </span>
                    </span>
                    <button
                      type="button"
                      className="header-icon-btn !size-7 shrink-0"
                      onClick={() =>
                        setItems((current) =>
                          current.filter((entry) => entry.id !== item.id),
                        )
                      }
                      aria-label="حذف"
                    >
                      <i className="icon-trash-2 text-[12px] u-color-color-danger-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Pricing</h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Items Subtotal</span>
                  <span className="font-semibold">{money(subtotal)}</span>
                </div>
                <div>
                  <label className={LABEL} htmlFor="cmPrice">
                    Combo Price (ریال) <span className="u-color-color-danger-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput
                      id="cmPrice"
                      placeholder="26.00"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={price}
                      onValueChange={(rawValue) => setPrice(rawValue)}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[13px] font-bold u-border-color-border-subtle">
                  <span>Savings</span>
                  <span className="text-[13px] u-color-color-success-600">
                    {savings}
                  </span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                {STATUS_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="cmStatus"
                      className="u-accent-color-color-primary-600"
                      checked={status === option}
                      onChange={() => setStatus(option)}
                    />
                    <span className="text-[12.5px] font-medium">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Combos priced 12&ndash;18% below the items subtotal convert best. Try
                $26.00 for a 14.8% discount.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.comboMeals}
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
              Create Combo
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this combo anytime."
        goLabel="Go to Combo Meals"
        goTo={all_routes.comboMeals}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={createAnother}
        successTitle="Combo created"
        successMessage={() =>
          "Your combo has been created successfully and is now live."
        }
        failTitle="Missing required fields"
        failMessage="Please add a combo name, at least one item, and a combo price before continuing."
        viewLabel="View Combo Meals"
        viewTo={all_routes.comboMeals}
        addAnotherLabel="Create Another"
      />
    </>
  );
};

export default ComboMealAdd;
