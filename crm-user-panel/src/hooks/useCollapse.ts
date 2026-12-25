import { useRef, useState, type CSSProperties } from "react";

/** Axis "width" measures the box's first child. */
export function useCollapse<T extends HTMLElement = HTMLDivElement>(axis: "height" | "width" = "height") {
  const ref = useRef<T>(null);
  // null until first toggled, so the markup's own class sets the initial (collapsed) size.
  const [size, setSize] = useState<string | null>(null);
  const open = size !== null && size !== "0px";

  const toggle = () => {
    const box = ref.current;
    if (!box) return;
    if (open) {
      setSize("0px");
      return;
    }
    const content = box.firstElementChild as HTMLElement | null;
    setSize(axis === "width" ? `${content?.scrollWidth ?? 350}px` : `${box.scrollHeight}px`);
  };

  const style: CSSProperties | undefined =
    size === null ? undefined : axis === "width" ? { width: size } : { maxHeight: size };

  return { ref, style, open, toggle };
}
