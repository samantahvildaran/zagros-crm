import { useState } from "react";
import ReactSelect from "react-select";
import {
  baseSelectProps,
  selectClassName,
  selectComponents,
  type SelectOption,
} from "./selectConfig";

export type { SelectOption };

export interface SelectProps {
  options: SelectOption[];
  emptyMessage?: string;
  // Controlled value (option value); leave undefined for an uncontrolled field.
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null, option: SelectOption | null) => void;
  placeholder?: string;
  // Search is enabled unless explicitly disabled by the caller.
  isSearchable?: boolean;
  isClearable?: boolean;
  isDisabled?: boolean;
  hasError?: boolean;
  className?: string;
  // Id of the text input, for <label htmlFor>.
  inputId?: string;
  // Submits the value with native forms.
  name?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

/** Single select styled (react-select). */
const Select = ({
  options,
  emptyMessage = "موردی برای نمایش نیست",
  value,
  defaultValue,
  onChange,
  placeholder = "انتخاب",
  isSearchable,
  hasError = false,
  className = "",
  ...rest
}: SelectProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const searchable = isSearchable ?? true;

  const findOption = (optionValue: string | null | undefined) =>
    optionValue === undefined ? undefined : (options.find((option) => option.value === optionValue) ?? null);

  return (
    <ReactSelect<SelectOption, false>
      {...baseSelectProps}
      {...rest}
      components={selectComponents}
      styles={{
        ...baseSelectProps.styles,
        option: (base, state) => ({
          ...baseSelectProps.styles.option(base),
          ...(state.data.color
            ? { "--dc-select-option-color": state.data.color }
            : {}),
        }),
      }}
      className={selectClassName(hasError, className)}
      options={options}
      value={findOption(value)}
      defaultValue={findOption(defaultValue)}
      placeholder={menuOpen && searchable ? "جستجو" : placeholder}
      controlShouldRenderValue={!menuOpen}
      onMenuOpen={() => setMenuOpen(true)}
      onMenuClose={() => setMenuOpen(false)}
      noOptionsMessage={({ inputValue }) => inputValue.trim() ? "نتیجه‌ای پیدا نشد" : emptyMessage}
      isSearchable={searchable}
      aria-invalid={hasError || undefined}
      onChange={(option) => onChange?.(option?.value ?? null, option)}
    />
  );
};

export default Select;
