import { useCallback, useRef, type MouseEvent } from "react";

/** Animate a newly mounted dialog from its opening click, using only transform and opacity. */
export function useClickOriginDialog() {
  const origin = useRef<{ x: number; y: number } | null>(null);
  const active = useRef<{ node: HTMLElement; x: number; y: number; closing: boolean } | null>(null);
  const captureDialogOrigin = useCallback((event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    const rect = target.getBoundingClientRect();
    origin.current = event.detail === 0
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: event.clientX, y: event.clientY };
  }, []);
  const animateDialog = useCallback((node: HTMLElement | null) => {
    if (!node) { active.current = null; return; }
    const rect = node.getBoundingClientRect();
    const point = origin.current;
    const x = point ? point.x - rect.left - rect.width / 2 : 0;
    const y = point ? point.y - rect.top - rect.height / 2 : 12;
    active.current = { node, x, y, closing: false };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.animate([
      { transform: `translate(${x}px, ${y}px) scale(0.2)`, opacity: 0 },
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
    ], { duration: 280, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
  }, []);
  const closeDialog = useCallback((onClosed: () => void) => {
    const dialog = active.current;
    if (!dialog || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClosed();
      return;
    }
    if (dialog.closing) return;
    dialog.closing = true;
    const current = window.getComputedStyle(dialog.node);
    const from = { transform: current.transform, opacity: current.opacity };
    dialog.node.getAnimations().forEach(animation => animation.cancel());
    const animation = dialog.node.animate([
      from,
      { transform: `translate(${dialog.x}px, ${dialog.y}px) scale(0.2)`, opacity: 0 },
    ], { duration: 200, easing: "cubic-bezier(0.4, 0, 0.8, 0.2)", fill: "forwards" });
    void animation.finished.then(onClosed).catch(() => { /* A removed dialog needs no further state update. */ });
  }, []);
  return { captureDialogOrigin, animateDialog, closeDialog };
}
