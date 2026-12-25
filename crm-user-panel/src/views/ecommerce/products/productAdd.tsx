import AmountInput from "../../../components/amount-input/AmountInput";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import { ProductPreviewModal, VariantOptionModal, type ProductPreview, type VariantOption } from "./productAddModal";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const PRICE_INPUT =
  "w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const INVALID = " !border-danger-500";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const CATEGORIES = ["Electronics", "Fashion", "Home & Living", "Beauty", "Sports"];

const OPTION_CHIP = {
  active: "u-background-color-primary-50_border-1-5px-solid-color-primary",
  inactive: "u-background-surface-card_border-1px-solid-border-subtle",
};
const DIMENSION_CHIP = {
  active: "bg-[var(--color-primary-600)] border-[var(--color-primary-600)] text-white",
  inactive: "u-background-surface-sunken_border-1px-solid-border-subtle",
};
// Badge colours for variant options, in order.
const OPTION_TONES = ["badge-primary", "badge-accent", "badge-info", "badge-success", "badge-warning"];

type Option = VariantOption & { selected: string };
type Image = { id: string; src: string; objectUrl?: boolean };

const INITIAL_OPTIONS: Option[] = [
  { name: "Color", values: ["Black", "White", "Blue"], selected: "Black" },
  { name: "Size", values: ["S", "M", "L", "XL"], selected: "S" },
];
const INITIAL_IMAGES: Image[] = [1, 2, 3].map((n) => ({ id: `card-0${n}`, src: `assets/img/card/card-0${n}.jpg` }));

const ProductAdd = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState<Image[]>(INITIAL_IMAGES);
  const [variantOptions, setVariantOptions] = useState<Option[]>(INITIAL_OPTIONS);
  const [dimension, setDimension] = useState("L");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editing, setEditing] = useState<VariantOption | null>(null);
  const [preview, setPreview] = useState<ProductPreview | null>(null);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  // Remounts the uncontrolled fields for "Add Another".
  const [formKey, setFormKey] = useState(0);

  // Revoke the object URLs of uploaded images when the page goes away.
  const imagesRef = useRef(images);
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);
  useEffect(() => () => imagesRef.current.forEach((image) => image.objectUrl && URL.revokeObjectURL(image.src)), []);

  const nameMissing = !name.trim();
  const priceInvalid = !price.trim() || isNaN(Number(price)) || Number(price) <= 0;

  const addImages = (files: FileList | null) => {
    if (!files?.length) return;
    const added = [...files].map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      src: URL.createObjectURL(file),
      objectUrl: true,
    }));
    setImages((current) => [...current, ...added]);
  };
  const removeImage = (image: Image) => {
    if (image.objectUrl) URL.revokeObjectURL(image.src);
    setImages((current) => current.filter((item) => item.id !== image.id));
  };

  const openOption = (index: number | null) => {
    setEditingIndex(index);
    setEditing(index === null ? { name: "", values: [] } : { ...variantOptions[index] });
  };
  const saveOption = (option: VariantOption) => {
    setVariantOptions((current) => {
      if (editingIndex === null) return [...current, { ...option, selected: option.values[0] }];
      return current.map((item, index) =>
        index === editingIndex
          ? { ...option, selected: option.values.includes(item.selected) ? item.selected : option.values[0] }
          : item,
      );
    });
    setEditing(null);
  };

  const publish = () => {
    const errors: string[] = [];
    if (nameMissing) errors.push("Product Name is required.");
    if (priceInvalid) errors.push("A valid Price is required.");
    setShowErrors(errors.length > 0);
    setResult(errors.length ? { published: false, errors } : { published: true, name: name.trim() });
  };

  const addAnother = () => {
    setResult(null);
    setName("");
    setDescription("");
    setCategory("Electronics");
    setPrice("");
    images.forEach((image) => image.objectUrl && URL.revokeObjectURL(image.src));
    setImages(INITIAL_IMAGES);
    setVariantOptions(INITIAL_OPTIONS);
    setDimension("L");
    setShowErrors(false);
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Product" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.productsList} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add New Product</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Fill in the details below to list a new product
              </p>
            </div>
          </div>
        </div>

        <div key={formKey} className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">اطلاعات پایه</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="pName">
                    Product Name <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="pName"
                    placeholder="e.g. Wireless Noise-Cancelling Headphones"
                    className={`w-full field-control${showErrors && nameMissing ? INVALID : ""}`}
                    aria-invalid={(showErrors && nameMissing) || undefined}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="pDesc">
                    توضیحات
                  </label>
                  <textarea
                    id="pDesc"
                    rows={4}
                    placeholder="Describe the product's features, materials, and benefits…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="pCategory">
                    دسته‌بندی<span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select
                    inputId="pCategory"
                    options={options(CATEGORIES)}
                    value={category}
                    onChange={(value) => setCategory(value ?? "Electronics")}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="pBrand">
                    برند
                  </label>
                  <Select
                    inputId="pBrand"
                    options={options(["Novatech", "Soundcore", "Northline", "Lumio", "Flexcore"])}
                    defaultValue="Novatech"
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Media</h2>
              <label
                className="grid place-items-center rounded-lg p-8 text-center cursor-pointer u-border-1-5px-dashed-border-default_background-surface-sunken"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  addImages(event.dataTransfer.files);
                }}
              >
                <span className="block">
                  <i className="icon-upload-cloud text-[22px] u-color-text-tertiary" />
                  <span className="block text-[12px] font-semibold mt-2">Drop product images here</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    or click to browse · PNG, JPG up to 5MB each
                  </span>
                </span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/png,image/jpeg"
                  multiple
                  onChange={(event) => {
                    addImages(event.target.files);
                    event.target.value = "";
                  }}
                />
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 mt-4">
                {images.map((image, index) => (
                  <div key={image.id} className="relative rounded-lg overflow-hidden u-background-surface-sunken">
                    <ImageWithBasePath
                      src={image.src}
                      className="w-full aspect-square object-cover"
                      alt={index === 0 ? "Product cover image 1" : `Product image ${index + 1}`}
                    />
                    {index === 0 && (
                      <span className="absolute top-1 start-1 badge-soft badge-primary !text-[9px] !px-1.5 !py-0">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      className="absolute top-1 end-1 grid place-items-center size-5 rounded-full bg-black/50 text-white"
                      aria-label={`Remove image ${index + 1}`}
                      onClick={() => removeImage(image)}
                    >
                      <i className="icon-x text-[10px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Pricing &amp; Inventory</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={LABEL} htmlFor="pPrice">
                    قیمت (ریال)<span className="u-color-color-danger-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput
                      id="pPrice"
                      inputMode="decimal"
                      placeholder="0.00"
                      className={`${PRICE_INPUT}${showErrors && priceInvalid ? INVALID : ""}`}
                      aria-invalid={(showErrors && priceInvalid) || undefined}
                      value={price}
                      onValueChange={(rawValue) => setPrice(rawValue)}
                    />
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor="pCompare">
                    Compare-at Price (ریال)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput id="pCompare" inputMode="decimal" placeholder="0.00" className={PRICE_INPUT} />
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor="pSku">
                    SKU
                  </label>
                  <input
                    id="pSku"
                    type="text"
                    placeholder="e.g. WH-2024-BLK"
                    className="w-full field-control !text-[14px]"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="pStock">
                    Stock Quantity
                  </label>
                  <input id="pStock" type="number" placeholder="0" className="w-full field-control" />
                </div>
                <div>
                  <label className={LABEL} htmlFor="pThreshold">
                    Low Stock Threshold
                  </label>
                  <input id="pThreshold" type="number" placeholder="10" className="w-full field-control" />
                </div>
                <div>
                  <label className={LABEL} htmlFor="pWeight">
                    Weight (kg)
                  </label>
                  <input id="pWeight" type="text" placeholder="0.0" className="w-full field-control" />
                </div>
              </div>
              <label className="flex items-center justify-between p-3 rounded-lg mt-4 u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">Track inventory for this product</span>
                <span className="relative inline-block w-9 h-5 shrink-0">
                  <input type="checkbox" defaultChecked className="peer sr-only" />
                  <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />
                  <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                </span>
              </label>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Variants</h2>
              <div className="space-y-2.5">
                {variantOptions.map((option, optionIndex) => (
                  <div
                    key={`${option.name}-${optionIndex}`}
                    className="flex flex-wrap items-center gap-2 p-3 rounded-lg u-background-surface-sunken"
                  >
                    <span className={`badge-soft ${OPTION_TONES[optionIndex % OPTION_TONES.length]}`}>
                      {option.name}
                    </span>
                    <span className="flex flex-wrap items-center gap-1.5 flex-1 text-[12px] select-card-group">
                      {option.values.map((value) => {
                        const active = option.selected === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            aria-pressed={active}
                            className={`select-card${active ? " is-active" : ""} px-2 py-1 rounded-md ${
                              active ? OPTION_CHIP.active : OPTION_CHIP.inactive
                            }`}
                            onClick={() =>
                              setVariantOptions((current) =>
                                current.map((item, index) =>
                                  index === optionIndex ? { ...item, selected: value } : item,
                                ),
                              )
                            }
                          >
                            {value}
                          </button>
                        );
                      })}
                    </span>
                    <button
                      type="button"
                      className="header-icon-btn !size-7"
                      aria-label={`Edit ${option.name} option`}
                      onClick={() => openOption(optionIndex)}
                    >
                      <i className="icon-pencil text-[12px]" />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" className="btn btn-outline !text-[12px] mt-3" onClick={() => openOption(null)}>
                <i className="icon-plus text-[12px]" />
                Add Variant Option
              </button>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Shipping</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL} htmlFor="pShipping">
                    Shipping Class
                  </label>
                  <Select
                    inputId="pShipping"
                    options={options(["Standard", "Express", "Freight (Oversized)"])}
                    defaultValue="Standard"
                  />
                </div>
                <div>
                  <label className={LABEL}>Dimensions (cm)</label>
                  <div className="flex items-center gap-1.5 mt-1.5 select-card-group">
                    {["L", "W", "H"].map((axis) => {
                      const active = dimension === axis;
                      return (
                        <button
                          key={axis}
                          type="button"
                          aria-pressed={active}
                          className={`select-card${active ? " is-active" : ""} flex-1 py-2 px-2 rounded-full text-[12.5px] font-semibold text-center transition-colors ${
                            active ? DIMENSION_CHIP.active : DIMENSION_CHIP.inactive
                          }`}
                          onClick={() => setDimension(axis)}
                        >
                          {axis}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">SEO</h2>
              <div className="space-y-4">
                <div>
                  <label className={LABEL} htmlFor="pMetaTitle">
                    Meta Title
                  </label>
                  <input
                    id="pMetaTitle"
                    type="text"
                    placeholder="Appears in search engine results"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="pMetaDesc">
                    Meta Description
                  </label>
                  <textarea
                    id="pMetaDesc"
                    rows={2}
                    placeholder="A short summary shown under the title in search results…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="pHandle">
                    URL Handle
                  </label>
                  <div className="flex items-center mt-1.5 rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                    <span className="px-2.5 py-2 text-[12px] shrink-0 u-background-surface-sunken_color-text-tertiary">
                      /products/
                    </span>
                    <input
                      id="pHandle"
                      type="text"
                      placeholder="wireless-headphones"
                      className="flex-1 py-2 px-2 text-[12.5px] outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">نمایش</h2>
              <div className="space-y-2">
                {["Published", "Draft", "Scheduled"].map((option, index) => (
                  <label
                    key={option}
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="visibility"
                      defaultChecked={index === 0}
                      className="u-accent-color-color-primary-600"
                    />
                    <span className="text-[12.5px] font-medium">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Organization</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                    Collections
                  </label>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    <span className="badge-soft badge-primary">Summer Sale</span>
                    <span className="badge-soft badge-neutral">Trending</span>
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor="pVendor">
                    فروشنده
                  </label>
                  <input
                    id="pVendor"
                    type="text"
                    placeholder="Supplier or vendor name"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Channels</h2>
              <div className="space-y-2.5">
                {[
                  { label: "Online Store", icon: "icon-store", checked: true },
                  { label: "Point of Sale", icon: "icon-shopping-bag", checked: false },
                  { label: "Marketplaces", icon: "icon-truck", checked: false },
                ].map((channel) => (
                  <label key={channel.label} className="flex items-center justify-between text-[12.5px] font-medium">
                    <span className="flex items-center gap-2">
                      <i className={`${channel.icon} text-[13px] u-color-text-tertiary`} />
                      {channel.label}
                    </span>
                    <input
                      type="checkbox"
                      defaultChecked={channel.checked}
                      className="size-4 rounded u-accent-color-color-primary-600"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                پیشنهادهای هوش مصنوعی
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Add at least 3 product images and a description over 40 words to improve search ranking.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-4 flex items-center justify-between gap-2 u-background-surface-base_border-color-border-subtle">
        <Link to={all_routes.productsList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
          انصراف
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() =>
              setPreview({
                name: name.trim(),
                description: description.trim(),
                price: price.trim(),
                category,
                images: images.map((image) => image.src),
              })
            }
          >
            <i className="icon-eye text-[13px]" />
            پیش‌نمایش
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
            <i className="icon-save text-[13px]" />
            ذخیره به‌عنوان پیش‌نویس
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publish}>
            <i className="icon-check text-[13px]" />
            Publish Product
          </button>
        </div>
      </div>

      <ProductPreviewModal preview={preview} onClose={() => setPreview(null)} />
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this listing anytime from Products."
        goLabel="Go to Products"
        goTo={all_routes.productsList}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={addAnother}
        successTitle="Product published"
        successMessage={(name) => `"${name}" is now live on your storefront.`}
        failTitle="Can't publish yet"
        failMessage="Please fix the following before publishing:"
        viewLabel="View Products"
        viewTo={all_routes.productsList}
      />
      <VariantOptionModal editing={editing} onClose={() => setEditing(null)} onSave={saveOption} />
    </>
  );
};

export default ProductAdd;
