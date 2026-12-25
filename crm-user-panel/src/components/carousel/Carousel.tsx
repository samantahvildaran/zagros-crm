import { useEffect, useRef, useState, type ReactNode } from "react";

interface CarouselProps {
  // Slides; each direct child is one snap point.
  children: ReactNode;
  // Classes for the viewport, e.g. "top-deals-slider" (its CSS sizes the slides).
  className?: string;
  prevClassName?: string;
  nextClassName?: string;
}

const Carousel = ({
  children,
  className = "",
  prevClassName = "vc-arrow vc-arrow--prev",
  nextClassName = "vc-arrow vc-arrow--next",
}: CarouselProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  const updateEdges = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth - 1;
    const next = { atStart: track.scrollLeft <= 0, atEnd: track.scrollLeft >= max };
    setEdges((current) => (current.atStart === next.atStart && current.atEnd === next.atEnd ? current : next));
  };

  // Re-check the ends whenever the track resizes (also runs once after mount).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => updateEdges());
    observer.observe(track);
    return () => observer.disconnect();
  });

  const step = (direction: 1 | -1) =>
    trackRef.current?.scrollBy({ left: trackRef.current.clientWidth * 0.8 * direction, behavior: "smooth" });

  return (
    <div className={`${className} vc-viewport relative`}>
      <div ref={trackRef} className="vc-track" onScroll={updateEdges}>
        {children}
      </div>
      <button
        type="button"
        className={`${prevClassName}${edges.atStart ? " vc-disabled" : ""}`}
        aria-label="قبلی"
        onClick={() => step(-1)}
      >
        <i className="icon-chevron-left" />
      </button>
      <button
        type="button"
        className={`${nextClassName}${edges.atEnd ? " vc-disabled" : ""}`}
        aria-label="بعدی"
        onClick={() => step(1)}
      >
        <i className="icon-chevron-right" />
      </button>
    </div>
  );
};

export default Carousel;
