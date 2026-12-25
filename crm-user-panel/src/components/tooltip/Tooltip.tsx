import { cloneElement, useEffect, useId, useRef, useState, type ReactElement } from "react";
import { createPortal } from "react-dom";

type TooltipProps = {
  label: string;
  children: ReactElement<{ "aria-describedby"?: string }>;
};

const Tooltip = ({ label, children }: TooltipProps) => {
  const id = useId();
  const triggerRef = useRef<HTMLSpanElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number; below: boolean } | null>(null);

  const show = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const below = rect.top < 48;
    setPosition({
      top: below ? rect.bottom + 8 : rect.top - 8,
      left: Math.max(72, Math.min(window.innerWidth - 72, rect.left + rect.width / 2)),
      below,
    });
  };

  const open = position !== null;
  useEffect(() => {
    if (!open) return;
    const hide = () => setPosition(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("blur", hide);
    window.addEventListener("resize", hide);
    window.addEventListener("scroll", hide, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", hide);
      window.removeEventListener("resize", hide);
      window.removeEventListener("scroll", hide, true);
    };
  }, [open]);

  const description = [children.props["aria-describedby"], open ? id : null].filter(Boolean).join(" ") || undefined;

  return (
    <>
      <span
        ref={triggerRef}
        className="inline-flex"
        onMouseEnter={show}
        onMouseLeave={() => setPosition(null)}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) show();
        }}
        onBlur={() => setPosition(null)}
        onClick={() => setPosition(null)}
      >
        {cloneElement(children, { "aria-describedby": description })}
      </span>
      {position
        ? createPortal(
            <div
              id={id}
              role="tooltip"
              dir="rtl"
              className="pointer-events-none fixed z-[99999] max-w-[128px] rounded-md border px-2.5 py-1.5 text-[11.5px] font-medium whitespace-nowrap"
              style={{
                top: position.top,
                left: position.left,
                transform: position.below ? "translateX(-50%)" : "translate(-50%, -100%)",
                background: "var(--surface-raised)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              {label}
              <span
                aria-hidden="true"
                className="absolute left-1/2 size-1.5 -translate-x-1/2 rotate-45"
                style={{
                  background: "var(--surface-raised)",
                  ...(position.below
                    ? { top: -4, borderTop: "1px solid var(--border-subtle)", borderLeft: "1px solid var(--border-subtle)" }
                    : { bottom: -4, borderBottom: "1px solid var(--border-subtle)", borderRight: "1px solid var(--border-subtle)" }),
                }}
              />
            </div>,
            document.body,
          )
        : null}
    </>
  );
};

export default Tooltip;
