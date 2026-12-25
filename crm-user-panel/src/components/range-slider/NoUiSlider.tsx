import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";
import noUiSlider, { type API, type Options } from "nouislider";
import "nouislider/dist/nouislider.css";

type NoUiSliderProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  options: Options;
  // Runs once the slider exists (bind events here); may return a cleanup.
  onCreate?: (slider: API) => void | (() => void);
};

// A noUiSlider on a plain div. `options` and `onCreate` are read once on mount; the slider is destroyed on
// unmount.
const NoUiSlider = ({ options, onCreate, ...divProps }: NoUiSliderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [setup] = useState(() => ({ options, onCreate }));

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const slider = noUiSlider.create(element, setup.options);
    const cleanup = setup.onCreate?.(slider);
    return () => {
      cleanup?.();
      slider.destroy();
    };
  }, [setup]);

  return <div ref={ref} {...divProps} />;
};

export default NoUiSlider;
