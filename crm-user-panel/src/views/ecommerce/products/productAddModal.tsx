import { useId, useState, type KeyboardEvent } from "react";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";

export type ProductPreview = { name: string; description: string; price: string; category: string; images: string[] };

// "Storefront Preview": the form as a shop card.
export const ProductPreviewModal = ({ preview, onClose }: { preview: ProductPreview | null; onClose: () => void }) => {
  const id = useId();
  // Keep the last preview on screen while the dialog fades out.
  const [shown, setShown] = useState(preview);
  if (preview && preview !== shown) setShown(preview);
  const images = shown?.images.length ? shown.images : ["assets/img/card/card-01.jpg"];
  const price = shown?.price && !isNaN(Number(shown.price)) ? `$${Number(shown.price).toFixed(2)}` : "$0.00";

  return (
    <Modal open={!!preview} onClose={onClose} labelledBy={id} panelClassName="w-full max-w-[380px]">
      <div className="flex items-center justify-between mb-3">
        <p id={id} className="text-[12.5px] font-semibold text-white flex items-center gap-1.5">
          <i className="icon-eye text-[13px]" />
          Storefront Preview
        </p>
        <button
          type="button"
          className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
          aria-label="بستن"
          onClick={onClose}
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="rounded-xl overflow-hidden shadow-xl u-border-1px-solid-border-subtle">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[var(--surface-sunken)] [border-bottom:1px_solid_var(--border-subtle)]">
          <span className="size-2 rounded-full u-background-color-danger-400" />
          <span className="size-2 rounded-full u-background-color-warning-400" />
          <span className="size-2 rounded-full u-background-color-success-400" />
          <span className="ms-1 flex-1 flex items-center justify-center gap-1.5 text-[10.5px] font-medium truncate u-color-text-tertiary">
            <i className="icon-lock text-[9px]" />
            dreamsadmin-store.com
          </span>
        </div>
        <div className="p-4 u-background-surface-card">
          <ImageWithBasePath
            src={images[0]}
            className="w-full aspect-square object-cover rounded-lg"
            alt="Storefront preview of product cover image"
          />
          <div className="flex items-center gap-1.5 mt-3">
            {images.slice(0, 5).map((src, index) => (
              <ImageWithBasePath
                key={src}
                src={src}
                className={`size-9 rounded-md object-cover ${
                  index === 0 ? "[outline:2px_solid_var(--color-primary-500)] [outline-offset:1px]" : "opacity-70"
                }`}
                alt={`Product thumbnail ${index + 1}${index === 0 ? ", selected" : ""}`}
              />
            ))}
          </div>
          <p className="text-[10.5px] font-semibold uppercase tracking-wide mt-3 u-color-color-primary-600">
            {shown?.category || "Electronics"}
          </p>
          <p className="font-display font-bold text-[15px] mt-1">
            {shown?.name || "Wireless Noise-Cancelling Headphones"}
          </p>
          <div className="flex items-center gap-1.5 mt-1.5 u-color-color-warning-500">
            <i className="icon-star text-[11px]" />
            <i className="icon-star text-[11px]" />
            <i className="icon-star text-[11px]" />
            <i className="icon-star text-[11px]" />
            <i className="icon-star-half text-[11px]" />
            <span className="text-[11px] u-color-text-tertiary">(128 reviews)</span>
          </div>
          <p className="font-display font-bold text-[19px] mt-2 u-color-color-primary-700">{price}</p>
          <p className="text-[11.5px] mt-2 leading-relaxed u-color-text-tertiary">
            {shown?.description || "Describe the product’s features, materials, and benefits…"}
          </p>
          <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-4">
            <i className="icon-shopping-cart text-[13px]" />
            Add to Cart
          </button>
        </div>
      </div>
      <p className="text-center text-[11px] mt-3 u-color-rgb-255-255-255-0-6">
        This is a live preview based on your current form fields.
      </p>
    </Modal>
  );
};

export type VariantOption = { name: string; values: string[] };

// "Add Variant Option" / "Edit "Color" Option": a name and value chips (Enter adds one, ✕ removes it).
export const VariantOptionModal = ({
  editing,
  onClose,
  onSave,
}: {
  // The option being edited, an empty one to add, or null when closed.
  editing: VariantOption | null;
  onClose: () => void;
  onSave: (option: VariantOption) => void;
}) => {
  const id = useId();
  const [name, setName] = useState("");
  const [values, setValues] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [shown, setShown] = useState<VariantOption | null>(null);
  if (editing && editing !== shown) {
    setShown(editing);
    setName(editing.name);
    setValues(editing.values);
    setDraft("");
    setShowErrors(false);
  }

  const addValue = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || !draft.trim()) return;
    event.preventDefault();
    const value = draft.trim();
    setValues((current) => (current.includes(value) ? current : [...current, value]));
    setDraft("");
  };

  const save = () => {
    const pending = draft.trim();
    const finalValues = pending && !values.includes(pending) ? [...values, pending] : values;
    if (!name.trim() || !finalValues.length) {
      setShowErrors(true);
      return;
    }
    onSave({ name: name.trim(), values: finalValues });
  };

  return (
    <Modal open={!!editing} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          {shown?.name ? `Edit "${shown.name}" Option` : "Add Variant Option"}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>

      <label
        className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
        htmlFor={`${id}-name`}
      >
        Option Name
      </label>
      <input
        id={`${id}-name`}
        type="text"
        placeholder="e.g. Material"
        className={`w-full field-control${showErrors && !name.trim() ? " !border-danger-500" : ""}`}
        aria-invalid={(showErrors && !name.trim()) || undefined}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label
        className="text-[11.5px] font-semibold uppercase tracking-wide mt-4 inline-block u-color-text-tertiary"
        htmlFor={`${id}-value`}
      >
        Values
      </label>
      <div
        className={`flex flex-wrap items-center gap-1.5 mt-1.5 p-2 rounded-lg border border-[var(--border-subtle)] !bg-transparent${
          showErrors && !values.length ? " !border-danger-500" : ""
        }`}
      >
        {values.map((value) => (
          <span
            key={value}
            className="inline-flex items-center gap-1 pl-2 pr-1 py-1 rounded-full text-[11px] font-semibold text-white"
            style={{ background: "var(--color-primary-600)" }}
          >
            {value}
            <button
              type="button"
              className="grid place-items-center size-3.5 rounded-full hover:bg-white/20"
              aria-label={`Remove ${value}`}
              onClick={() => setValues((current) => current.filter((v) => v !== value))}
            >
              <i className="icon-x text-[8px]" />
            </button>
          </span>
        ))}
        <input
          id={`${id}-value`}
          type="text"
          placeholder="Type a value and press Enter…"
          className="flex-1 min-w-[140px] bg-transparent outline-none text-[12px] px-1"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={addValue}
        />
      </div>

      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={save}>
          <i className="icon-check text-[13px]" />
          Save Option
        </button>
      </div>
    </Modal>
  );
};
