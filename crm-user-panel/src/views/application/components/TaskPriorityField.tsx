import { TASK_PRIORITIES } from "../taskColors";

type TaskPriorityFieldProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

/** One field controls both priority and card border color. */
export default function TaskPriorityField({ value, onChange, disabled = false }: TaskPriorityFieldProps) {
  return (
    <fieldset className="min-w-0 text-right" dir="rtl">
      <legend className="mb-2 text-[12px] font-semibold text-[var(--text-primary)]">اولویت</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="انتخاب اولویت">
        {TASK_PRIORITIES.map((item) => {
          const selected = value === item.value;
          return (
            <button
              key={item.value}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(item.value)}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border bg-white px-2.5 py-2 text-[12px] font-semibold text-[var(--text-primary)] transition-[border-color,box-shadow,background-color] hover:bg-[var(--surface-sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${selected ? "shadow-sm" : "border-[var(--border-default)]"}`}
              style={selected ? {
                borderColor: item.color,
                boxShadow: `inset 0 0 0 1px ${item.color}`,
              } : undefined}
            >
              <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} aria-hidden="true" />
              <span>{item.label}</span>
              {selected ? <i className="icon-check text-[12px] text-[var(--color-primary-700)]" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
