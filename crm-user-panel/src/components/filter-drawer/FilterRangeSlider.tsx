import { useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { rangeLabel, type RangeValue } from "./useFilterDrawer";
import AmountInput from "../amount-input/AmountInput";

interface FilterRangeSliderProps {
  label: string;
  // Icon class of the section heading, e.g. "icon-dollar-sign".
  icon: string;
  min: number;
  max: number;
  // Drag and input step (the supplier rating slider uses 0.1).
  step?: number;
  // Label / chip prefix ("$"); also drawn inside both inputs.
  prefix?: string;
  // Fixed digits in the label ("3.0 – 5.0").
  decimals?: number;
  value: RangeValue;
  onChange: (value: RangeValue) => void;
  fillClass?: string;
  minHandleClass?: string;
  maxHandleClass?: string;
  // Products' price slider has ids instead of the range-* marker classes.
  markerClasses?: boolean;
}

const HANDLE =
  "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-3.5 rounded-full ring-2 ring-white shadow cursor-grab";

/**
 * The filter drawer's dual-handle range: drag either handle (neither can pass the other), or type in the
 * inputs, which are clamped to the bounds and swapped when min > max.
 */
const FilterRangeSlider = ({
  label,
  icon,
  min,
  max,
  step = 1,
  prefix = "",
  decimals,
  value,
  onChange,
  fillClass = "u-left-0_right-0_background-color-primary-500",
  minHandleClass = "u-left-0_background-color-primary-600_touch-action-none",
  maxHandleClass = "u-left-100_background-color-primary-600_touch-action-none",
  markerClasses = true,
}: FilterRangeSliderProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState<"min" | "max" | null>(null);
  const [low, high] = value;
  const toPercent = (v: number) => ((v - min) / (max - min)) * 100;
  // Snap to the step without float noise (0.1 steps).
  const snap = (v: number) => Number((Math.round(v / step) * step).toFixed(4));
  const marker = (name: string) => (markerClasses ? `${name} ` : "");

  const startDrag = (handle: "min" | "max") => (event: ReactPointerEvent<HTMLSpanElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setGrabbing(handle);
    let current: RangeValue = value;
    const onMove = (move: PointerEvent) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect) return;
      const percent = Math.max(0, Math.min(100, ((move.clientX - rect.left) / rect.width) * 100));
      const next = snap(min + (percent / 100) * (max - min));
      current = handle === "min" ? [Math.min(next, current[1]), current[1]] : [current[0], Math.max(next, current[0])];
      onChange(current);
    };
    const onUp = () => {
      setGrabbing(null);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };

  const nudge = (handle: "min" | "max") => (event: KeyboardEvent<HTMLSpanElement>) => {
    const direction =
      event.key === "ArrowLeft" || event.key === "ArrowDown"
        ? -1
        : event.key === "ArrowRight" || event.key === "ArrowUp"
          ? 1
          : 0;
    if (!direction) return;
    event.preventDefault();
    const delta = direction * step;
    onChange(
      handle === "min"
        ? [snap(Math.max(min, Math.min(low + delta, high))), high]
        : [low, snap(Math.min(max, Math.max(high + delta, low)))],
    );
  };

  // setPriceFromInputs / setSliderFromInputs: clamp, then swap if the ends crossed.
  const setFromInputs = (nextLow: string, nextHigh: string) => {
    let a = Math.max(min, Math.min(Number(nextLow) || 0, max));
    let b = Math.max(min, Math.min(Number(nextHigh) || max, max));
    if (a > b) [a, b] = [b, a];
    onChange([a, b]);
  };

  const lowPercent = toPercent(low);
  const highPercent = toPercent(high);
  const inputClass = `w-full py-2 ${prefix ? "ps-6 pe-2" : "px-2.5"} rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle`;

  const field = (which: "min" | "max") => (
    <div className="relative flex-1">
      {prefix && (
        <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">
          {prefix}
        </span>
      )}
      <AmountInput
        grouping={Boolean(prefix)}
        aria-label={`${label} ${which === "min" ? "from" : "to"}`}
        className={`${marker(which === "min" ? "range-min-input" : "range-max-input")}${inputClass}`}
        value={which === "min" ? low : high}
        min={min}
        max={max}
        step={step === 1 ? undefined : step}
        onValueChange={(rawValue) =>
          which === "min"
            ? setFromInputs(rawValue, String(high))
            : setFromInputs(String(low), rawValue)
        }
      />
    </div>
  );

  const handle = (which: "min" | "max") => (
    <span
      role="slider"
      tabIndex={0}
      aria-label={`${label} ${which === "min" ? "from" : "to"}`}
      aria-valuemin={which === "min" ? min : low}
      aria-valuemax={which === "min" ? high : max}
      aria-valuenow={which === "min" ? low : high}
      className={`${marker(which === "min" ? "range-handle-min" : "range-handle-max")}${HANDLE} ${
        which === "min" ? minHandleClass : maxHandleClass
      }${grabbing === which ? " cursor-grabbing" : ""}`}
      style={{ left: `${which === "min" ? lowPercent : highPercent}%` }}
      onPointerDown={startDrag(which)}
      onKeyDown={nudge(which)}
    />
  );

  return (
    <div className={`surface-card p-3.5${markerClasses ? " range-slider" : ""}`}>
      <div className="flex items-center justify-between mb-2.5">
        <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
          <i className={`${icon} text-[12px]`} />
          {label}
        </p>
        <span className={`${marker("range-label")}text-[11px] font-semibold`}>
          {rangeLabel(prefix, value, decimals)}
        </span>
      </div>
      <div
        ref={trackRef}
        className={`${marker("range-track")}relative h-1.5 rounded-full mb-3 cursor-pointer u-background-border-subtle`}
      >
        <div
          className={`${marker("range-fill")}absolute inset-y-0 rounded-full ${fillClass}`}
          style={{ left: `${lowPercent}%`, right: `${100 - highPercent}%` }}
        />
        {handle("min")}
        {handle("max")}
      </div>
      <div className="flex items-center gap-2">
        {field("min")}
        <span className="text-[12px] u-color-text-tertiary">to</span>
        {field("max")}
      </div>
    </div>
  );
};

export default FilterRangeSlider;
