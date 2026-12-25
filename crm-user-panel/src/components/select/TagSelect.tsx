import { useState, type KeyboardEvent } from "react";
import ReactSelect from "react-select";
import { baseSelectProps, selectClassName, type SelectOption } from "./selectConfig";

export interface TagSelectProps {
  // Controlled tags; leave undefined for an uncontrolled field (with defaultValue).
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  allowDuplicates?: boolean;
  // Show a remove button on each tag. Defaults to on.
  removable?: boolean;
  isDisabled?: boolean;
  hasError?: boolean;
  className?: string;
  // Id of the text input, for <label htmlFor>.
  inputId?: string;
  name?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

// A text field has no caret and no menu.
const textComponents = { DropdownIndicator: null, IndicatorSeparator: null, Menu: () => null };
const staticTextComponents = { ...textComponents, MultiValueRemove: () => null };

const toOption = (tag: string): SelectOption => ({ value: tag, label: tag });

/**
 * Free-text tags styled: type and press Enter to add a tag, Backspace on an empty field removes the last one.
 */
const TagSelect = ({
  value,
  defaultValue = [],
  onChange,
  placeholder = "",
  maxTags,
  allowDuplicates = false,
  removable = true,
  hasError = false,
  className = "",
  ...rest
}: TagSelectProps) => {
  const [internalTags, setInternalTags] = useState(defaultValue);
  const [draft, setDraft] = useState("");
  const tags = value ?? internalTags;

  const updateTags = (next: string[]) => {
    if (value === undefined) setInternalTags(next);
    onChange?.(next);
  };

  const addTag = (text: string) => {
    const tag = text.trim();
    setDraft("");
    if (!tag || (maxTags !== undefined && tags.length >= maxTags)) return;
    if (!allowDuplicates && tags.includes(tag)) return;
    updateTags([...tags, tag]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter") return;
    // Add the tag, and never submit the surrounding form from this field.
    event.preventDefault();
    addTag(draft);
  };

  return (
    <ReactSelect<SelectOption, true>
      {...baseSelectProps}
      {...rest}
      isMulti
      isClearable={false}
      menuIsOpen={false}
      components={removable ? textComponents : staticTextComponents}
      className={selectClassName(hasError, `dc-select--text${removable ? "" : " dc-select--static-tags"} ${className}`)}
      options={[]}
      value={tags.map(toOption)}
      inputValue={draft}
      placeholder={placeholder}
      aria-invalid={hasError || undefined}
      onInputChange={(text, { action }) => {
        if (action === "input-change") setDraft(text);
      }}
      onKeyDown={handleKeyDown}
      onChange={(selected) => updateTags(selected.map((option) => option.value))}
    />
  );
};

export default TagSelect;
