import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState, type ChangeEvent } from "react";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
} from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import {
  ADD_DEAL_OWNERS,
  ADD_DEAL_STAGES,
  DEAL_FILTERS,
  isoDate,
  OWNERS,
  STAGE_NAMES,
  type Deal,
  type DealStage,
} from "./dealsData";

const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const DATE_OPTIONS = { dateFormat: "M j, Y" };
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

export const DealsFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        Deal Stage
      </p>
      <div className="grid grid-cols-2 gap-2">
        {STAGE_NAMES.map((stage) => (
          <label key={stage} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Stage", stage)}
              onChange={() => filters.toggleCheck("Stage", stage)}
            />
            {stage}
          </label>
        ))}
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-user text-[12px]" />
        مالک
      </p>
      <Select
        aria-label="مالک"
        options={options(DEAL_FILTERS.selects.owner.options)}
        value={filters.values.selects.owner}
        onChange={(value) => filters.setSelect("owner", value ?? "All Owners")}
      />
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-radio text-[12px]" />
        Lead Source
      </p>
      <Select
        aria-label="منبع سرنخ"
        options={options(DEAL_FILTERS.selects.source.options)}
        value={filters.values.selects.source}
        onChange={(value) => filters.setSelect("source", value ?? "All Sources")}
      />
    </div>

    <FilterRangeSlider
      label="Deal Value"
      icon="icon-dollar-sign"
      min={DEAL_FILTERS.ranges.value.min}
      max={DEAL_FILTERS.ranges.value.max}
      prefix="$"
      value={filters.values.ranges.value}
      onChange={(value) => filters.setRange("value", value)}
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        Deal Type
      </p>
      <div className="flex flex-wrap gap-1.5">
        {DEAL_FILTERS.tags.options.map((tag, index) => {
          const active = filters.values.tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              className={`tag-btn${active ? " is-active" : ""} px-2.5 py-1 rounded-full text-[11px] ${index === 0 ? "font-semibold" : "font-medium"}`}
              style={toggleButtonStyle(active, TAG_ACTIVE_BG)}
              onClick={() => filters.toggleTag(tag)}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  </FilterDrawer>
);

const ModalHeader = ({ id, title, onClose }: { id: string; title: string; onClose: () => void }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 id={id} className="font-display font-bold text-[15px]">
      {title}
    </h2>
    <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  </div>
);

const NameField = ({
  id,
  value,
  showError,
  onChange,
}: {
  id: string;
  value: string;
  showError: boolean;
  onChange: (value: string) => void;
}) => (
  <div>
    <label className={LABEL} htmlFor={id}>
      Deal Name <span className="u-color-color-danger-600">*</span>
    </label>
    <input
      id={id}
      type="text"
      placeholder="e.g. Northwind Corp — Enterprise Plan"
      className="w-full field-control"
      aria-invalid={showError || undefined}
      aria-describedby={`${id}-error`}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
    <p id={`${id}-error`} className={`${showError ? "" : "hidden "}text-[11px] mt-1 u-color-color-danger-600`}>
      Deal name is required.
    </p>
  </div>
);

export type NewDeal = { name: string; value: number; stage: DealStage; close: string | null; owner: string };

const ADD_STAGE_LABELS = Object.keys(ADD_DEAL_STAGES);

export const AddDealModal = ({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (deal: NewDeal) => void;
}) => {
  const id = useId();
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [stage, setStage] = useState(ADD_STAGE_LABELS[0]);
  const [close, setClose] = useState<string | null>(null);
  const [owner, setOwner] = useState(ADD_DEAL_OWNERS[0]);
  const [showError, setShowError] = useState(false);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setName("");
      setValue("");
      setStage(ADD_STAGE_LABELS[0]);
      setClose(null);
      setOwner(ADD_DEAL_OWNERS[0]);
      setShowError(false);
    }
  }

  const submit = () => {
    const trimmed = name.trim();
    setShowError(!trimmed);
    if (!trimmed) return;
    onAdd({ name: trimmed, value: Math.max(0, Number(value) || 0), stage: ADD_DEAL_STAGES[stage], close, owner });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <ModalHeader id={`${id}-title`} title="Add Deal" onClose={onClose} />
      <div className="space-y-3.5">
        <NameField id={`${id}-name`} value={name} showError={showError} onChange={setName} />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-value`}>
              Value (ریال)
            </label>
            <AmountInput
              id={`${id}-value`}
              placeholder="0"
              min={0}
              className="w-full field-control"
              value={value}
              onValueChange={(rawValue) => setValue(rawValue)}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-stage`}>
              Stage
            </label>
            <Select
              inputId={`${id}-stage`}
              options={options(ADD_STAGE_LABELS)}
              value={stage}
              onChange={(next) => setStage(next ?? ADD_STAGE_LABELS[0])}
            />
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-close`}>
            Expected Close Date
          </label>
          <FlatpickrInput
            id={`${id}-close`}
            placeholder="انتخاب تاریخ"
            className="w-full field-control"
            options={DATE_OPTIONS}
            value={close}
            valueFormat="Y-m-d"
            onChange={([date]) => setClose(date ? isoDate(date) : null)}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-owner`}>
            مالک
          </label>
          <Select
            inputId={`${id}-owner`}
            options={options(ADD_DEAL_OWNERS)}
            value={owner}
            onChange={(next) => setOwner(next ?? ADD_DEAL_OWNERS[0])}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
          Add Deal
        </button>
      </div>
    </Modal>
  );
};

export type DealEdits = Pick<Deal, "name" | "company" | "value" | "stage" | "probability" | "close" | "owner">;

// The name is required.
export const EditDealModal = ({
  deal,
  onClose,
  onSave,
}: {
  deal: Deal | null;
  onClose: () => void;
  onSave: (edits: DealEdits) => void;
}) => {
  const id = useId();
  const [form, setForm] = useState({ name: "", company: "", value: "", stage: "New" as DealStage, probability: "" });
  const [close, setClose] = useState<string | null>(null);
  const [owner, setOwner] = useState(OWNERS[0]);
  const [showError, setShowError] = useState(false);

  // Keep the last deal on screen while the modal fades out; refill when another deal opens.
  const [shown, setShown] = useState(deal);
  if (deal && deal !== shown) {
    setShown(deal);
    setForm({
      name: deal.name,
      company: deal.company,
      value: String(deal.value),
      stage: deal.stage,
      probability: String(deal.probability),
    });
    setClose(deal.close);
    setOwner(deal.owner);
    setShowError(false);
  }

  const set = (field: "name" | "company" | "value" | "probability") => (event: ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const save = () => {
    const name = form.name.trim();
    setShowError(!name);
    if (!name) return;
    onSave({
      name,
      company: form.company.trim(),
      value: Math.max(0, Number(form.value) || 0),
      stage: form.stage,
      probability: Math.min(100, Math.max(0, Number(form.probability) || 0)),
      close,
      owner,
    });
  };

  return (
    <Modal open={!!deal} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <ModalHeader id={`${id}-title`} title="Edit Deal" onClose={onClose} />
      <div className="space-y-3.5">
        <NameField
          id={`${id}-name`}
          value={form.name}
          showError={showError}
          onChange={(name) => setForm((current) => ({ ...current, name }))}
        />
        <div>
          <label className={LABEL} htmlFor={`${id}-company`}>
            شرکت
          </label>
          <input
            id={`${id}-company`}
            type="text"
            placeholder="e.g. Northwind Corp"
            className="w-full field-control"
            value={form.company}
            onChange={set("company")}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-value`}>
              Value (ریال)
            </label>
            <AmountInput
              id={`${id}-value`}
              placeholder="0"
              min={0}
              className="w-full field-control"
              value={form.value}
              onValueChange={(rawValue) => setForm((current) => ({ ...current, value: rawValue }))}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-stage`}>
              Stage
            </label>
            <Select
              inputId={`${id}-stage`}
              options={options(STAGE_NAMES)}
              value={form.stage}
              onChange={(next) => setForm((current) => ({ ...current, stage: (next as DealStage) ?? current.stage }))}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-probability`}>
              Probability (%)
            </label>
            <input
              id={`${id}-probability`}
              type="number"
              placeholder="0"
              min={0}
              max={100}
              className="w-full field-control"
              value={form.probability}
              onChange={set("probability")}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-close`}>
              Expected Close Date
            </label>
            <FlatpickrInput
              id={`${id}-close`}
              placeholder="انتخاب تاریخ"
              className="w-full field-control"
              options={DATE_OPTIONS}
              value={close}
              valueFormat="Y-m-d"
              onChange={([date]) => setClose(date ? isoDate(date) : null)}
            />
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-owner`}>
            مالک
          </label>
          <Select
            inputId={`${id}-owner`}
            options={options(OWNERS)}
            value={owner}
            onChange={(next) => setOwner(next ?? OWNERS[0])}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={save}>
          ذخیره تغییرات
        </button>
      </div>
    </Modal>
  );
};
