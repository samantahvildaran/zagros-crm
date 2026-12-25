import { useSyncExternalStore } from "react";

const SHOW_AFTER_PX = 400;

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

interface ScrollToTopProps {
  // Bouncing arrow, as on the HRM dashboard.
  bounce?: boolean;
}

/** Floating "back to top" button, shown once the page is scrolled 400px. */
const ScrollToTop = ({ bounce = false }: ScrollToTopProps) => {
  const visible = useSyncExternalStore(subscribe, () => window.scrollY >= SHOW_AFTER_PX);

  return (
    <button
      type="button"
      id="scrollToTopBtn"
      className={`${visible ? "" : "hidden "}fixed bottom-6 end-6 z-50 grid place-items-center size-11 rounded-full bg-primary-solid shadow-lg transition-all hover:scale-105`}
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <i
        className={`icon-arrow-up text-[16px]${bounce ? " [animation:scroll-top-bounce_1.6s_ease-in-out_infinite]" : ""}`}
      />
    </button>
  );
};

export default ScrollToTop;
