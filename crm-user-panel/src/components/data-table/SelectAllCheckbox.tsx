import { useEffect, useRef, type InputHTMLAttributes } from "react";

interface SelectAllCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  // Some but not all rows are selected: the mixed (indeterminate) state.
  indeterminate: boolean;
}

// A table's "select all" checkbox, with the mixed state the DOM only exposes as a property.
const SelectAllCheckbox = ({ indeterminate, ...inputProps }: SelectAllCheckboxProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return <input ref={inputRef} type="checkbox" {...inputProps} />;
};

export default SelectAllCheckbox;
