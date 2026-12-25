import type { DateOption, Options } from "flatpickr/dist/types/options";
import FlatpickrInput, { type FlatpickrInputProps } from "../date-picker/FlatpickrInput";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { defaultRangePresets, type DateRange, type RangePreset } from "./rangePresets";

export interface DateRangePickerProps extends Omit<
  FlatpickrInputProps,
  "options" | "value" | "defaultValue" | "onChange" | "jalaliPresets"
> {
  value?: DateRange | null;
  defaultValue?: DateRange;
  onChange?: (range: DateRange | null) => void;
  dateFormat?: string;
  minDate?: DateOption;
  maxDate?: DateOption;
  presets?: boolean | RangePreset[];
  icon?: string | null;
  hasError?: boolean;
  wrapperClassName?: string;
  options?: Options;
}

const DateRangePicker = ({
  value,
  defaultValue,
  onChange,
  dateFormat = "M j",
  minDate,
  maxDate,
  presets = false,
  icon = "icon-calendar",
  hasError = false,
  className = "btn btn-outline !text-[12.5px] cursor-pointer focus:!outline-none focus:!shadow-none focus-visible:!outline-none focus-visible:!shadow-none u-width-auto_min-width-160px_box-shadow-none",
  wrapperClassName = "relative",
  placeholder = "انتخاب بازهٔ زمانی",
  options,
  ...rest
}: DateRangePickerProps) => {
  const twoMonths = useMediaQuery("(min-width: 640px)");
  const presetList = presets === true ? defaultRangePresets : presets || [];

  const pickerOptions: Options = {
    mode: "range",
    dateFormat,
    showMonths: twoMonths ? 2 : 1,
    ...(minDate !== undefined && { minDate }),
    ...(maxDate !== undefined && { maxDate }),
    ...options,
  };

  const inputClass = [className, icon && "!ps-8", hasError && "!border-danger-500"].filter(Boolean).join(" ");

  return (
    <div className={wrapperClassName}>
      {icon && (
        <i
          className={`${icon} absolute top-1/2 -translate-y-1/2 start-3 text-[13px] pointer-events-none u-color-text-tertiary z-[1]`}
          aria-hidden="true"
        />
      )}
      <FlatpickrInput
        {...rest}
        readOnly
        options={pickerOptions}
        value={value}
        defaultValue={defaultValue}
        className={inputClass}
        placeholder={placeholder}
        aria-invalid={hasError || undefined}
        jalaliPresets={presetList}
        onChange={(dates) => {
          if (dates.length === 2) onChange?.([dates[0], dates[1]]);
          else if (dates.length === 0) onChange?.(null);
        }}
      />
    </div>
  );
};

export default DateRangePicker;
