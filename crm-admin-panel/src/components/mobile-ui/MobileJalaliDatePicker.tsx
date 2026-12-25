"use client";

import { CalendarDays } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { createPortal } from "react-dom";
import {
  JalaliCalendarPanel,
  parseJalaliDate,
} from "@/components/ui/JalaliDatePicker";

export default function MobileJalaliDatePicker({
  value,
  onChange,
  label,
  placeholder = "انتخاب تاریخ",
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  const updatePosition = () => {
    if (!buttonRef.current) return;

    const r = buttonRef.current.getBoundingClientRect();
    const viewport = window.visualViewport;
    const viewportWidth = viewport?.width || window.innerWidth;
    const viewportHeight = viewport?.height || window.innerHeight;
    const viewportLeft = viewport?.offsetLeft || 0;
    const viewportTop = viewport?.offsetTop || 0;

    const sideGap = 12;
    const gap = 8;
    const width = Math.min(320, Math.max(240, viewportWidth - sideGap * 2));
    const height = Math.min(420, Math.max(280, viewportHeight - sideGap * 2));

    const desiredLeft = r.left + r.width / 2 - width / 2;
    const left = Math.max(
      viewportLeft + sideGap,
      Math.min(
        desiredLeft,
        viewportLeft + viewportWidth - width - sideGap,
      ),
    );

    const below = viewportTop + viewportHeight - r.bottom - gap;
    const aboveTop = r.top - height - gap;

    const top =
      below >= height
        ? r.bottom + gap
        : aboveTop >= viewportTop + sideGap
          ? aboveTop
          : Math.max(
              viewportTop + sideGap,
              viewportTop + viewportHeight - height - sideGap,
            );

    setPosition({ top, left });
  };

  useEffect(() => {
    document.body.classList.toggle("mobile-calendar-open", open);

    return () => {
      document.body.classList.remove("mobile-calendar-open");
      if (closeTimer.current) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, [open]);

  const closePicker = () => {
    if (!open || closing) return;

    setClosing(true);

    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      closeTimer.current = null;
    }, 180);
  };


  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePicker();
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        buttonRef.current?.contains(target) ||
        portalRef.current?.contains(target)
      ) {
        return;
      }

      closePicker();
    };

    const onAnotherPickerOpen = (event: Event) => {
      const source = (event as CustomEvent<HTMLElement | null>).detail;
      if (source !== buttonRef.current) closePicker();
    };

    const viewport = window.visualViewport;
    const onViewportChange = () => updatePosition();

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("mobile-jalali-picker-open", onAnotherPickerOpen);
    window.addEventListener("resize", onViewportChange);
    viewport?.addEventListener("resize", onViewportChange);
    viewport?.addEventListener("scroll", onViewportChange);

    updatePosition();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("mobile-jalali-picker-open", onAnotherPickerOpen);
      window.removeEventListener("resize", onViewportChange);
      viewport?.removeEventListener("resize", onViewportChange);
      viewport?.removeEventListener("scroll", onViewportChange);
    };
  }, [open, closing]);

  const handleDateChange = (nextValue: string) => {
    onChange(nextValue);
    closePicker();
  };

  const toggle = () => {
    if (open) {
      closePicker();
      return;
    }

    window.dispatchEvent(
      new CustomEvent("mobile-jalali-picker-open", {
        detail: buttonRef.current,
      }),
    );

    updatePosition();
    setClosing(false);
    setOpen(true);
  };

  const parsed = parseJalaliDate(value);

  const display = parsed
    ? `${parsed.year}/${parsed.month}/${parsed.day}`
    : placeholder;

  return (
    <div ref={ref} className="mobile-jalali-picker">
      <span className="mobile-date-label">{label}</span>

      <button
        ref={buttonRef}
        type="button"
        className={`mobile-date-button ios-press ${
          open && !closing ? "is-open" : ""
        }`}
        onClick={toggle}
      >
        <span>{display}</span>
        <CalendarDays
          size={16}
          className={open && !closing ? "mobile-calendar-icon-open" : ""}
        />
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={portalRef}
              className={`mobile-calendar-light mobile-calendar-portal ${
                closing ? "is-closing" : ""
              }`}
              style={
                {
                  top: position.top,
                  left: position.left,
                  "--calendar-left": `${position.left}px`,
                } as React.CSSProperties
              }
            >
              <JalaliCalendarPanel
                value={value}
                onChange={handleDateChange}
                clearable={false}
              />
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
