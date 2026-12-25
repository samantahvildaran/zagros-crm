import { useEffect } from "react";

declare global {
  interface Window {
    HSOverlay?: { open: (el: HTMLElement) => void; close: (el: HTMLElement) => void };
    openModal?: (id: string | HTMLElement) => void;
    closeModal?: (modal: string | HTMLElement | null) => void;
  }
}

// Ports Tailwind script.js openModal/closeModal + data-modal-open delegation so hs-overlay
// modals work on React-rendered pages without rewriting modal markup.
export function useModalOverlay() {
  useEffect(() => {
    const ensureOverlayInstance = (modal: HTMLElement | null) => {
      if (!modal || !window.HSOverlay) return false;

      const instance = (window.HSOverlay as typeof window.HSOverlay & {
        getInstance?: (target: HTMLElement | string, isInstance?: boolean) => unknown;
      }).getInstance?.(modal, true);

      if (!instance) {
        try {
          new (window.HSOverlay as unknown as new (el: HTMLElement) => unknown)(modal);
        } catch {
          return false;
        }
      }

      return true;
    };

    const setOverlayState = (modal: HTMLElement | null, isOpen: boolean) => {
      if (!modal) return;

      modal.classList.toggle("hidden", !isOpen);
      modal.classList.toggle("open", isOpen);
      modal.classList.toggle("is-open", isOpen);
      modal.setAttribute("aria-hidden", String(!isOpen));

      if (isOpen) {
        document.body.classList.add("overflow-hidden");
      } else {
        const remainingOpen = document.querySelector(".ui-modal.open, .ui-modal.is-open:not(.hidden)");
        if (!remainingOpen) document.body.classList.remove("overflow-hidden");
      }
    };

    const openModal = (id: string | HTMLElement) => {
      const modal = typeof id === "string" ? document.getElementById(id) : id;
      if (!modal) return;

      if (window.HSOverlay) {
        const hasInstance = ensureOverlayInstance(modal);
        if (hasInstance) {
          try {
            window.HSOverlay.open(modal);
            return;
          } catch {
            // Fall back to CSS-driven modal state if Preline is not configured for this element.
          }
        }
      }

      setOverlayState(modal, true);
    };

    const closeModal = (modal: string | HTMLElement | null) => {
      const el = typeof modal === "string" ? document.getElementById(modal) : modal;
      if (!el) return;

      if (window.HSOverlay) {
        const hasInstance = ensureOverlayInstance(el);
        if (hasInstance) {
          try {
            window.HSOverlay.close(el);
            return;
          } catch {
            // Fall back to CSS-driven modal state if Preline is not configured for this element.
          }
        }
      }

      setOverlayState(el, false);
    };

    window.openModal = openModal;
    window.closeModal = closeModal;

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;

      const openTrigger = target.closest("[data-modal-open]");
      if (openTrigger instanceof HTMLElement && openTrigger.dataset.modalOpen) {
        openModal(openTrigger.dataset.modalOpen);
        return;
      }

      const closeTrigger = target.closest("[data-modal-close]");
      if (closeTrigger) {
        closeModal(closeTrigger.closest(".ui-modal, .drawer-panel") as HTMLElement | null);
        return;
      }

      if (target.classList.contains("ui-modal")) {
        closeModal(target as HTMLElement);
      }
    };

    const onOpenOverlay = (e: Event) => {
      const overlay = e.target as HTMLElement;
      document.getElementById(`${overlay.id}Backdrop`)?.classList.remove("hidden");
    };

    const onCloseOverlay = (e: Event) => {
      const overlay = e.target as HTMLElement;
      document.getElementById(`${overlay.id}Backdrop`)?.classList.add("hidden");
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("open.hs.overlay", onOpenOverlay);
    document.addEventListener("close.hs.overlay", onCloseOverlay);

    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("open.hs.overlay", onOpenOverlay);
      document.removeEventListener("close.hs.overlay", onCloseOverlay);
      delete window.openModal;
      delete window.closeModal;
    };
  }, []);
}
