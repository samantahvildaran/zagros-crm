import { useEffect } from "react";

// Adds classes to <body> while the calling page is mounted. Toggles individual classes so classes owned by
// other code are left alone.
export function useBodyClass(className: string) {
  useEffect(() => {
    const classes = className.split(" ").filter(Boolean);
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, [className]);
}
