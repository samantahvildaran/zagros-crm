import { useEffect, useState } from "react";

// Tracks and toggles fullscreen: the whole page (the topbar's button) or one element.
export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(() => !!document.fullscreenElement);

  useEffect(() => {
    const handleChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);

  const toggleFullscreen = (element: HTMLElement = document.documentElement) => {
    // Both calls reject when the browser refuses (e.g. not triggered by a user gesture).
    const request = document.fullscreenElement ? document.exitFullscreen() : element.requestFullscreen();
    request.catch((error) => console.warn("Fullscreen request failed:", error));
  };

  return { isFullscreen, toggleFullscreen };
}
