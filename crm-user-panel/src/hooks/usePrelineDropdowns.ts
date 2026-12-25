import { useEffect } from "react";
import { HSDropdown } from "../utils/preline";

/**
 * Initialises Preline dropdowns in markup React renders after the page mounted (rows brought
 * back by a filter, a new page of results, added cards). usePrelineInit only runs on mount.
 * HSDropdown.autoInit() skips dropdowns it already knows and drops those no longer in the page.
 * `key` should change whenever the rendered rows do, e.g. their ids joined.
 */
export function usePrelineDropdowns(key: string) {
  useEffect(() => {
    HSDropdown.autoInit();
  }, [key]);
}
