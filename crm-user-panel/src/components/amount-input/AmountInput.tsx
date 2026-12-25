import { useLayoutEffect, useRef, useState, type InputHTMLAttributes } from "react";
import { amountCaretPosition, amountInputValue, groupAmountInput, isAmountInput, normalizeAmountInput } from "../../utils/amountInput";

type AmountInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange"> & {
  value?: number | string;
  defaultValue?: number | string;
  onValueChange?: (value: string) => void;
  grouping?: boolean;
};

// Formatting stays in this field; consumers and FormData receive the ungrouped value.
const AmountInput = ({ value, defaultValue, onValueChange, grouping = true, name, min, max, onBlur, onKeyDown, style, ...props }: AmountInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);
  const [raw, setRaw] = useState(() => amountInputValue(value ?? defaultValue));
  const [previousValue, setPreviousValue] = useState(value);
  if (!Object.is(value, previousValue)) {
    setPreviousValue(value);
    const next = amountInputValue(value);
    // Preserve an empty field or a trailing decimal while a numeric parent echoes edits.
    if (!(typeof value === "number" && (Number(raw) || 0) === value)) setRaw(next);
  }
  const formatted = groupAmountInput(raw, grouping);

  const validityMessage = (text: string) => {
    if (text === "") return "";
    const number = Number(text);
    if (!Number.isFinite(number)) return "مبلغ را به‌صورت عدد وارد کنید.";
    if (min !== undefined && number < Number(min)) return `مبلغ باید حداقل ${groupAmountInput(String(min))} باشد.`;
    if (max !== undefined && number > Number(max)) return `مبلغ باید حداکثر ${groupAmountInput(String(max))} باشد.`;
    return "";
  };

  useLayoutEffect(() => {
    inputRef.current?.setCustomValidity(validityMessage(raw));
    if (pendingCaret.current !== null) {
      inputRef.current?.setSelectionRange(pendingCaret.current, pendingCaret.current);
      pendingCaret.current = null;
    }
  });

  return (
    <>
      <input
        {...props}
        ref={inputRef}
        type="text"
        inputMode="decimal"
        dir="ltr"
        style={{ textAlign: "left", ...style }}
        data-amount-input="true"
        value={formatted}
        onChange={(event) => {
          const next = normalizeAmountInput(event.target.value);
          if (!isAmountInput(next)) {
            event.target.value = formatted;
            return;
          }
          const characters = normalizeAmountInput(event.target.value.slice(0, event.target.selectionStart ?? event.target.value.length)).length;
          const display = groupAmountInput(next, grouping);
          pendingCaret.current = amountCaretPosition(display, characters);
          if (next === raw) {
            event.target.value = display;
            event.target.setSelectionRange(pendingCaret.current, pendingCaret.current);
            pendingCaret.current = null;
          }
          event.target.setCustomValidity(validityMessage(next));
          setRaw(next);
          onValueChange?.(["-", ".", "-."].includes(next) ? "" : next);
        }}
        onBlur={(event) => {
          event.target.setCustomValidity(validityMessage(raw));
          onBlur?.(event);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowUp" || event.key === "ArrowDown") event.preventDefault();
          const field = event.currentTarget;
          const position = field.selectionStart;
          if (position !== null && position === field.selectionEnd) {
            if (event.key === "Backspace" && field.value[position - 1] === ",") field.setSelectionRange(position - 1, position - 1);
            if (event.key === "Delete" && field.value[position] === ",") field.setSelectionRange(position + 1, position + 1);
          }
          onKeyDown?.(event);
        }}
      />
      {name && <input type="hidden" name={name} value={raw} disabled={props.disabled} />}
    </>
  );
};

export default AmountInput;
