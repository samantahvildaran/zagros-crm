// The package root registers all 27 Preline plugins (~400 KB); the markup only uses these six, so load them
// one by one. The per-plugin builds have no exports: each one registers its class as a window.HS* global.
//
// The modules are imported as namespaces and referenced in PLUGINS on purpose: Preline's package.json marks
// these files as side-effect free, so a bare `import "preline/plugins/x"` is dropped from production builds
// and the window.HS* globals never appear.
import * as accordion from "preline/plugins/accordion";
import * as dropdown from "preline/plugins/dropdown";
import * as overlay from "preline/plugins/overlay";
import * as tabs from "preline/plugins/tabs";
import * as togglePassword from "preline/plugins/toggle-password";
import * as tooltip from "preline/plugins/tooltip";

import type HSAccordionClass from "preline/plugins/accordion";
import type HSDropdownClass from "preline/plugins/dropdown";
import type HSOverlayClass from "preline/plugins/overlay";

// Add a plugin here (import and entry) when new Preline markup (hs-* classes, data-hs-*) is introduced.
const PLUGINS = {
  HSAccordion: accordion,
  HSDropdown: dropdown,
  HSOverlay: overlay,
  HSTabs: tabs,
  HSTogglePassword: togglePassword,
  HSTooltip: tooltip,
};

type PrelinePlugin = { autoInit?: () => void };
type PrelineGlobals = Record<string, PrelinePlugin | undefined>;

// The plugins only register themselves in a browser, so on the server these stay undefined and unused.
const fromWindow = <T>(name: keyof typeof PLUGINS) =>
  (typeof window === "undefined" ? undefined : (window as unknown as PrelineGlobals)[name]) as T;

export const HSAccordion = fromWindow<typeof HSAccordionClass>("HSAccordion");
export const HSDropdown = fromWindow<typeof HSDropdownClass>("HSDropdown");
export const HSOverlay = fromWindow<typeof HSOverlayClass>("HSOverlay");

// Preline only scans the DOM on window load, so markup rendered later must be initialised by hand.
export const autoInitPreline = () => {
  (Object.keys(PLUGINS) as (keyof typeof PLUGINS)[]).forEach((name) => {
    (window as unknown as PrelineGlobals)[name]?.autoInit?.();
  });
};
