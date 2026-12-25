import { useState } from "react";
import ReactSelect from "react-select";
import { baseSelectProps, selectClassName, selectComponents, type SelectOption } from "./selectConfig";
import type { SelectProps } from "./Select";

export interface MultiSelectProps extends Omit<SelectProps, "value" | "defaultValue" | "onChange"> {
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[], options: readonly SelectOption[]) => void;
  // Keep the menu open after picking, to choose several in a row.
  closeMenuOnSelect?: boolean;
  // Show a remove button on each tag. Defaults to on.
  removable?: boolean;
}

const multiComponents = { ...selectComponents, DropdownIndicator: null };
const staticTagComponents = { ...multiComponents, MultiValueRemove: () => null };

/** Multi select with primary tags, styled. */
const MultiSelect = ({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "انتخاب",
  isSearchable = true,
  hasError = false,
  className = "",
  closeMenuOnSelect = false,
  removable = true,
  ...rest
}: MultiSelectProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const findOptions = (values: string[] | undefined) =>
    values === undefined ? undefined : options.filter((option) => values.includes(option.value));

  return (
    <ReactSelect<SelectOption, true>
      {...baseSelectProps}
      {...rest}
      isMulti
      components={removable ? multiComponents : staticTagComponents}
      className={selectClassName(hasError, removable ? className : `dc-select--static-tags ${className}`)}
      options={options}
      value={findOptions(value)}
      defaultValue={findOptions(defaultValue)}
      placeholder={menuOpen && isSearchable ? "جستجو" : placeholder}
      onMenuOpen={() => setMenuOpen(true)}
      onMenuClose={() => setMenuOpen(false)}
      isSearchable={isSearchable}
      closeMenuOnSelect={closeMenuOnSelect}
      aria-invalid={hasError || undefined}
      onChange={(selected) =>
        onChange?.(
          selected.map((option) => option.value),
          selected,
        )
      }
    />
  );
};

export default MultiSelect;
