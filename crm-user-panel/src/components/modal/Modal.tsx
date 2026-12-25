import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  // Extra classes for .ui-modal-dialog, e.g. "!max-w-[440px] p-5".
  dialogClassName?: string;
  // Replaces the .ui-modal-dialog panel class, for content that sits straight on the backdrop
  // (Product Add's storefront preview).
  panelClassName?: string;
  // Id of the element that names the dialog (its heading).
  labelledBy?: string;
}

const TRANSITION_MS = 200;

/**
 * Closes on Escape or a click on the dimmed backdrop, and fades in/out with the style.css transition
 * (`.is-open`).
 */
const Modal = ({
  open,
  onClose,
  children,
  dialogClassName = "",
  panelClassName = "ui-modal-dialog",
  labelledBy,
}: ModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  // The closure changes on parent rerenders (e.g. controlled input typing).
  // Preserve its latest value without rerunning the focus/keyboard effect.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  if (open && !mounted) setMounted(true);

  // Mount hidden, show on the next frame so the transition runs; unmount after fading out.
  useEffect(() => {
    if (!mounted) return;
    if (open) {
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(frame);
    }
    const timer = setTimeout(() => {
      setVisible(false);
      setMounted(false);
    }, TRANSITION_MS);
    return () => clearTimeout(timer);
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={`ui-modal z-[99999]${open && visible ? " is-open" : ""}`}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`${panelClassName} outline-none ${dialogClassName}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
