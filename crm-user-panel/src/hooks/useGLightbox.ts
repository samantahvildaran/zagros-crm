import { useEffect } from "react";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.min.css";

// GLightbox on every link matching `selector`. Destroyed on unmount.
export function useGLightbox(selector: string) {
  useEffect(() => {
    const lightbox = GLightbox({ selector });
    return () => lightbox.destroy();
  }, [selector]);
}
