import { useState } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import Drawer from "../../../components/drawer/Drawer";
import Select from "../../../components/select/Select";
import type {
  DateRangeField,
  ReportFilters,
  SelectField,
} from "./reportFilterConfig";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

interface ReportFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  // Rendered in the order given; the date range keeps its own slot.
  fields: (SelectField | DateRangeField)[];
  filters: ReportFilters;
  onApply: (next: ReportFilters) => void;
}

const isSelect = (field: SelectField | DateRangeField): field is SelectField =>
  "options" in field;

/**
 * The bespoke "Filter …" drawer the three General reports share: a few selects, a
 * date-range pair, and Reset / Apply. Edits a draft; Apply commits and closes.
 */
const ReportFilterDrawer = ({
  open,
  onClose,
  title,
  fields,
  filters,
  onApply,
}: ReportFilterDrawerProps) => {
  const [draft, setDraft] = useState(filters);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDraft(filters);
  }

  const reset = () => {
    const selects = fields.filter(isSelect);
    const range = fields.find((f) => !isSelect(f)) as DateRangeField | undefined;
    setDraft({
      selects: Object.fromEntries(selects.map((f) => [f.id, f.options[0]])),
      from: range?.from ?? "",
      to: range?.to ?? "",
    });
  };

  return (
    <Drawer open={open} onClose={onClose} aria-label={title}>
      <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
        <h3 className="font-display font-bold text-[15px]">{title}</h3>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="p-4 space-y-4">
        {fields.map((field) =>
          isSelect(field) ? (
            <div key={field.id}>
              <label className={LABEL} htmlFor={field.id}>
                {field.label}
              </label>
              <Select
                inputId={field.id}
                options={field.options.map((value) => ({ value, label: value }))}
                value={draft.selects[field.id]}
                onChange={(value) =>
                  setDraft((current) => ({
                    ...current,
                    selects: {
                      ...current.selects,
                      [field.id]: value ?? field.options[0],
                    },
                  }))
                }
              />
            </div>
          ) : (
            <div key={field.label}>
              <p className={LABEL}>{field.label}</p>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                <DatePicker
                  aria-label={`${field.label} from`}
                  value={draft.from || null}
                  onChange={(_dates, dateStr) =>
                    setDraft((current) => ({ ...current, from: dateStr }))
                  }
                />
                <DatePicker
                  aria-label={`${field.label} to`}
                  value={draft.to || null}
                  onChange={(_dates, dateStr) =>
                    setDraft((current) => ({ ...current, to: dateStr }))
                  }
                />
              </div>
            </div>
          ),
        )}
      </div>
      <div className="p-4 border-t flex items-center gap-2 u-border-color-border-subtle">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={reset}
        >
          بازنشانی
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => {
            onApply(draft);
            onClose();
          }}
        >
          اعمال
        </button>
      </div>
    </Drawer>
  );
};

export default ReportFilterDrawer;
