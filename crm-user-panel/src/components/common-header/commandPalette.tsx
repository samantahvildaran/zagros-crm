import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { all_routes } from "../../routes/all_routes";
import { commandItems, type CommandItem } from "./headerData";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

const groups = ["Navigate", "Quick actions"] as const;
const groupLabels: Record<(typeof groups)[number], string> = {
  Navigate: "صفحه‌ها",
  "Quick actions": "عملیات سریع",
};

// ⌘K / Ctrl+K search dialog. Uses the same search/input surfaces as the rest of the panel.
const CommandPalette = ({ open, onClose, onToggleTheme }: CommandPaletteProps) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setQuery("");
      setSelected(0);
    }
  }

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const term = query.trim().toLowerCase();
  const results = commandItems.filter((item) => item.label.toLowerCase().includes(term));

  const run = (item: CommandItem) => {
    onClose();
    if ("action" in item) onToggleTheme();
    else navigate(all_routes[item.routeKey]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setSelected((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setSelected((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && results[selected]) {
      event.preventDefault();
      run(results[selected]);
    }
  };

  return (
    <div
      className="cmdk-backdrop flex items-start justify-center pt-20 sm:pt-24 px-3 sm:px-4"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      dir="rtl"
    >
      <div
        className="surface-card !p-0 w-full max-w-xl overflow-hidden shadow-[var(--shadow-xl)] animate-rise-in"
        role="dialog"
        aria-modal="true"
        aria-label="جستجوی سریع پنل"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
          <div className="min-w-0">
            <p className="font-display font-bold text-[13.5px]">جستجوی سریع</p>
            <p className="mt-0.5 text-[10.5px] u-color-text-tertiary">صفحه یا عملیات موردنظر را پیدا کنید</p>
          </div>
          <button
            type="button"
            className="header-icon-btn !size-8 shrink-0"
            onClick={onClose}
            aria-label="بستن جستجو"
          >
            <i className="icon-x text-[13px]" />
          </button>
        </div>

        <div className="p-3 border-b border-[var(--border-subtle)]">
          <div className="panel-search relative w-full">
            <i
              className="icon-search absolute start-3 top-1/2 -translate-y-1/2 text-[13px] u-color-text-tertiary pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              placeholder="جستجوی صفحه‌ها و عملیات..."
              autoComplete="off"
              aria-label="جستجوی صفحه‌ها و عملیات"
              aria-controls="cmdkResults"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected(0);
              }}
              className="panel-search-input form-control !h-10 !ps-9 !pe-16 !text-[12.5px] w-full"
            />
            {query ? (
              <button
                type="button"
                className="absolute end-9 top-1/2 -translate-y-1/2 size-7 rounded-md grid place-items-center u-color-text-tertiary hover:u-background-surface-sunken"
                onClick={() => {
                  setQuery("");
                  setSelected(0);
                  inputRef.current?.focus();
                }}
                aria-label="پاک کردن جستجو"
              >
                <i className="icon-x text-[12px]" />
              </button>
            ) : null}
            <kbd className="key absolute end-2 top-1/2 -translate-y-1/2">Esc</kbd>
          </div>
        </div>

        <div id="cmdkResults" className="max-h-[360px] overflow-y-auto scroll-thin p-2.5" role="listbox">
          {groups.map((group) => {
            const items = results.filter((item) => item.group === group);
            if (!items.length) return null;
            return (
              <div key={group} className="mb-2 last:mb-0">
                <p className="px-2.5 pt-1.5 pb-1.5 text-[10.5px] font-semibold u-color-text-tertiary">
                  {groupLabels[group]}
                </p>
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const index = results.indexOf(item);
                    const isSelected = index === selected;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setSelected(index)}
                        onClick={() => run(item)}
                        className={`w-full flex items-center gap-3 px-2.5 py-2.5 rounded-md text-start transition-colors ${
                          isSelected
                            ? "bg-[color-mix(in_oklab,var(--color-primary-500)_10%,var(--surface-sunken))] text-[var(--color-primary-700)]"
                            : "hover:bg-[var(--surface-sunken)]"
                        }`}
                      >
                        <span
                          className={`grid place-items-center size-8 rounded-md shrink-0 ${
                            group === "Navigate"
                              ? "bg-[color-mix(in_oklab,var(--color-primary-500)_12%,transparent)] text-[var(--color-primary-600)]"
                              : "bg-[var(--surface-sunken)] u-color-text-secondary"
                          }`}
                        >
                          <i className={`${item.icon} text-[14px]`} />
                        </span>
                        <span className="text-[12.5px] font-medium flex-1 min-w-0 truncate">{item.label}</span>
                        <i className="icon-chevron-left text-[11px] u-color-text-tertiary" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {!results.length ? (
            <div className="px-3 py-8 text-center">
              <span className="mx-auto mb-2 grid place-items-center size-10 rounded-full bg-[var(--surface-sunken)] u-color-text-tertiary">
                <i className="icon-search text-[16px]" />
              </span>
              <p className="text-[12.5px] font-medium">نتیجه‌ای پیدا نشد</p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">عبارت دیگری برای جستجو وارد کنید.</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
