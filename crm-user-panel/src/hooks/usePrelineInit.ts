import { useEffect } from "react";
import { autoInitPreline } from "../utils/preline";

// Preline only scans the DOM on window load, so markup rendered later by React
// (dropdowns, overlays, tabs, tooltips) must be initialised once it has mounted.
export function usePrelineInit() {
  useEffect(() => {
    autoInitPreline();
  }, []);
}
