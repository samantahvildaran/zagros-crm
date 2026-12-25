import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  // Extra classes for .drawer-panel.
  className?: string;
  "aria-label"?: string;
  // Id of the element that names the drawer (its heading).
  labelledBy?: string;
}

const TRANSITION_MS = 250;

/**
 * Rendered into <body> so transformed page cards can't trap its fixed positioning. Closes on Escape or a
 * backdrop click; while closed its contents are inert (not focusable).
 */
const Drawer = ({ open, onClose, children, className = "", labelledBy, ...aria }: DrawerProps) => {
  const panelRef = useRef<HTMLElement>(null);
  // The backdrop stays up until the panel has slid out.
  const [backdropVisible, setBackdropVisible] = useState(open);
  if (open && !backdropVisible) setBackdropVisible(true);

  useEffect(() => {
    if (open || !backdropVisible) return;
    const timer = setTimeout(() => setBackdropVisible(false), TRANSITION_MS);
    return () => clearTimeout(timer);
  }, [open, backdropVisible]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  return createPortal(
    <>
      <div className={`drawer-backdrop${backdropVisible ? "" : " hidden"}`} aria-hidden="true" onClick={onClose} />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-labelledby={labelledBy}
        tabIndex={-1}
        inert={!open}
        className={`drawer-panel outline-none${open ? " is-open" : ""} ${className}`}
        {...aria}
      >
        {children}
      </aside>
    </>,
    document.body,
  );
};

export default Drawer;
