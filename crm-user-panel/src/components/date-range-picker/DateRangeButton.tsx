import { useRef, useState } from "react";
import type { Instance } from "flatpickr/dist/types/instance";
import FlatpickrInput from "../date-picker/FlatpickrInput";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import type { DateRange } from "./rangePresets";

const persianDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

const formatRange = ([start, end]: DateRange) => `${persianDate.format(start)} تا ${persianDate.format(end)}`;

interface DateRangeButtonProps {
  label: string;
  className?: string;
  icon?: string;
  onChange?: (range: DateRange) => void;
}

const DateRangeButton = ({
  label,
  className = "btn btn-outline !text-[12.5px]",
  icon = "icon-calendar text-[13px]",
  onChange,
}: DateRangeButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pickerRef = useRef<Instance | null>(null);
  const [text, setText] = useState(label);
  const twoMonths = useMediaQuery("(min-width: 640px)");

  return (
    <>
      <button ref={buttonRef} type="button" className={className} onClick={() => pickerRef.current?.open()}>
        <i className={icon} />
        {text}
      </button>
      <FlatpickrInput
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
        options={{ mode: "range", dateFormat: "Y-m-d", showMonths: twoMonths ? 2 : 1 }}
        onReady={(fp) => {
          pickerRef.current = fp;
          if (buttonRef.current) fp._positionElement = buttonRef.current;
        }}
        onChange={(dates) => {
          if (dates.length !== 2) return;
          const range: DateRange = [dates[0], dates[1]];
          setText(formatRange(range));
          onChange?.(range);
        }}
      />
    </>
  );
};

export default DateRangeButton;
