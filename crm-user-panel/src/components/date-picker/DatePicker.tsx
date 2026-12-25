import type { DateLimit, DateOption, Options } from "flatpickr/dist/types/options";
import FlatpickrInput, { type FlatpickrInputProps } from "./FlatpickrInput";

export interface DatePickerProps extends Omit<FlatpickrInputProps, "options" | "onChange"> {
  // Flatpickr format tokens (d-m-Y, d M, Y, M j, Y…).
  dateFormat?: string;
  // Friendlier format shown in the field; onChange and string values still use dateFormat.
  altFormat?: string;
  enableTime?: boolean;
  time24hr?: boolean;
  minDate?: DateOption;
  maxDate?: DateOption;
  mode?: "single" | "multiple" | "range";
  inline?: boolean;
  weekNumbers?: boolean;
  disable?: DateLimit<DateOption>[];
  // Lucide icon class shown at the end of the field; null hides it.
  icon?: string | null;
  hasError?: boolean;
  wrapperClassName?: string;
  // Any other flatpickr options.
  options?: Options;
  onChange?: (dates: Date[], dateStr: string) => void;
}

const DatePicker = ({
  dateFormat = "d-m-Y",
  altFormat,
  enableTime = false,
  time24hr = true,
  minDate,
  maxDate,
  mode = "single",
  inline = false,
  weekNumbers = false,
  disable,
  icon = "icon-calendar",
  hasError = false,
  className = "w-full field-control",
  wrapperClassName = "relative",
  placeholder,
  options,
  onChange,
  ...rest
}: DatePickerProps) => {
  const showIcon = !!icon && !inline;
  const format = enableTime && !/[HhGi]/.test(dateFormat) ? `${dateFormat} H:i` : dateFormat;
  const inputClass = [inline ? "hidden" : className, showIcon && "pe-9", hasError && "!border-danger-500"]
    .filter(Boolean)
    .join(" ");

  const pickerOptions: Options = {
    dateFormat: altFormat ?? format,
    mode,
    inline,
    weekNumbers,
    enableTime,
    time_24hr: time24hr,
    ...(minDate !== undefined && { minDate }),
    ...(maxDate !== undefined && { maxDate }),
    ...(disable && { disable }),
    ...options,
  };

  return (
    <div className={wrapperClassName}>
      <FlatpickrInput
        {...rest}
        options={pickerOptions}
        valueFormat={altFormat ? format : undefined}
        onChange={(dates, dateStr, fp) =>
          onChange?.(
            dates,
            // With altFormat the field shows the friendly format; report dateFormat instead.
            altFormat
              ? dates.map((date) => fp.formatDate(date, format)).join(mode === "range" ? fp.l10n.rangeSeparator : fp.config.conjunction)
              : dateStr
          )
        }
        className={inputClass}
        placeholder={placeholder ?? "انتخاب تاریخ"}
        aria-invalid={hasError || undefined}
      />
      {showIcon && (
        <i
          className={`${icon} absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none`}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default DatePicker;
