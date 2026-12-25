import { useState, type ClipboardEvent, type KeyboardEvent } from "react";

export interface TagInputProps {
  // Controlled tags; leave undefined for an uncontrolled field (with defaultValue).
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  allowDuplicates?: boolean;
  // Add the typed text when the field loses focus.
  addOnBlur?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  id?: string;
  // Submits the tags (comma-separated) with native forms.
  name?: string;
  className?: string;
  tagClassName?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

const SEPARATORS = /[,\n]/;

/**
 * Enter or a comma adds, Backspace on an empty field removes the last tag, pasted lists are split on commas
 * and new lines.
 */
const TagInput = ({
  value,
  defaultValue = [],
  onChange,
  placeholder = "افزودن برچسب…",
  maxTags,
  allowDuplicates = false,
  addOnBlur = true,
  disabled = false,
  hasError = false,
  id,
  name,
  className = "",
  tagClassName = "badge-soft badge-primary",
  ...aria
}: TagInputProps) => {
  const [internalTags, setInternalTags] = useState(defaultValue);
  const [draft, setDraft] = useState("");
  const tags = value ?? internalTags;
  const isFull = maxTags !== undefined && tags.length >= maxTags;

  const updateTags = (next: string[]) => {
    if (value === undefined) setInternalTags(next);
    onChange?.(next);
  };

  const addTags = (text: string) => {
    const next = [...tags];
    for (const raw of text.split(SEPARATORS)) {
      const tag = raw.trim();
      if (!tag || (maxTags !== undefined && next.length >= maxTags)) continue;
      if (!allowDuplicates && next.some((existing) => existing.toLowerCase() === tag.toLowerCase())) continue;
      next.push(tag);
    }
    if (next.length !== tags.length) updateTags(next);
    setDraft("");
  };

  const removeTag = (index: number) => updateTags(tags.filter((_, i) => i !== index));

  // Commas are handled on change rather than keydown: mobile keyboards and IMEs often
  // don't report the key, but the typed text always arrives here.
  const handleChange = (text: string) => {
    if (!SEPARATORS.test(text)) {
      setDraft(text);
      return;
    }
    const parts = text.split(SEPARATORS);
    const remainder = parts.pop() ?? "";
    addTags(parts.join(","));
    setDraft(remainder);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      // Add the tag, and never submit the surrounding form from this field.
      event.preventDefault();
      if (draft.trim()) addTags(draft);
    } else if (event.key === "Backspace" && !draft && tags.length) {
      removeTag(tags.length - 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const text = event.clipboardData.getData("text");
    if (!SEPARATORS.test(text)) return;
    event.preventDefault();
    addTags(draft + text);
  };

  return (
    <div
      className={[
        "flex flex-wrap items-center gap-1.5 p-2 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle cursor-text focus-within:!border-[var(--color-primary-500)]",
        hasError && "!border-danger-500",
        disabled && "opacity-60 cursor-not-allowed",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={(event) => event.currentTarget.querySelector("input")?.focus()}
    >
      {tags.map((tag, index) => (
        <span key={`${tag}-${index}`} className={tagClassName}>
          {tag}
          {!disabled && (
            <button
              type="button"
              className="ms-1 inline-grid place-items-center cursor-pointer"
              aria-label={`Remove ${tag}`}
              onClick={(event) => {
                event.stopPropagation();
                removeTag(index);
              }}
            >
              <i className="icon-x text-[9px]" />
            </button>
          )}
        </span>
      ))}
      <input
        id={id}
        type="text"
        value={draft}
        disabled={disabled || isFull}
        placeholder={isFull ? "" : placeholder}
        onChange={(event) => handleChange(event.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        onBlur={() => addOnBlur && draft.trim() && addTags(draft)}
        aria-invalid={hasError || undefined}
        {...aria}
        className="flex-1 min-w-[100px] text-[12px] outline-none bg-transparent"
      />
      {name && <input type="hidden" name={name} value={tags.join(",")} />}
    </div>
  );
};

export default TagInput;
