import { useEffect } from "react";

// Original text of each animated counter, so a re-run (StrictMode, remount) never reads a
// half-animated value as its target.
const counterTargets = new WeakMap<Text, string>();

const findNumberText = (el: Element) =>
  [...el.childNodes].find(
    (node): node is Text => node.nodeType === Node.TEXT_NODE && /\d/.test(node.nodeValue ?? "")
  );

/** Counters write to their existing text node so React's DOM stays intact. */
export function usePageAnimations() {
  useEffect(() => {
    const frames = new Set<number>();
    const observers: IntersectionObserver[] = [];
    const animatedTexts: Text[] = [];

    // Stagger rise-in cards within each parent.
    const groups = new Map<Element, number>();
    document.querySelectorAll<HTMLElement>("main .animate-rise-in").forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const index = groups.get(parent) ?? 0;
      el.style.animationDelay = `${Math.min(index * 0.08, 0.42)}s`;
      groups.set(parent, index + 1);
    });

    const animateCount = (text: Text, duration: number) => {
      const original = counterTargets.get(text) ?? text.nodeValue ?? "";
      counterTargets.set(text, original);
      animatedTexts.push(text);

      const match = original.match(/-?[\d,]+\.?\d*/);
      if (!match || match.index === undefined) return;
      const raw = match[0];
      const prefix = original.slice(0, match.index);
      const suffix = original.slice(match.index + raw.length);
      const hasComma = raw.includes(",");
      const decimals = raw.match(/\.(\d+)/)?.[1].length ?? 0;
      const target = parseFloat(raw.replace(/,/g, ""));
      let start: number | null = null;

      const frame = (now: number) => {
        start ??= now;
        const progress = Math.min((now - start) / duration, 1);
        const value = target * (1 - Math.pow(1 - progress, 3));
        let str = decimals ? value.toFixed(decimals) : Math.round(value).toString();
        if (hasComma) {
          const parts = str.split(".");
          parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          str = parts.join(".");
        }
        text.nodeValue = prefix + str + suffix;
        if (progress < 1) frames.add(requestAnimationFrame(frame));
      };
      frames.add(requestAnimationFrame(frame));
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const text = findNumberText(entry.target);
          if (text) animateCount(text, 1200);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll(".counter-up").forEach((el) => counterObserver.observe(el));
    observers.push(counterObserver);

    // Scroll reveal, staggered per parent.
    const revealGroups = new Map<Element, number>();
    const revealTargets = document.querySelectorAll<HTMLElement>(".scroll-reveal:not(.is-revealed)");
    revealTargets.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const index = revealGroups.get(parent) ?? 0;
      el.style.transitionDelay = `${Math.min(index * 0.08, 0.42)}s`;
      revealGroups.set(parent, index + 1);
    });
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
    observers.push(revealObserver);

    return () => {
      observers.forEach((observer) => observer.disconnect());
      frames.forEach((id) => cancelAnimationFrame(id));
      // Put interrupted counters back to their real value.
      animatedTexts.forEach((text) => {
        const original = counterTargets.get(text);
        if (original !== undefined) text.nodeValue = original;
      });
    };
  }, []);
}
