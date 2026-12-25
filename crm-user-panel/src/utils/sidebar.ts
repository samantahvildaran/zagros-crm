import { all_routes } from "../routes/all_routes";
import { sidebarActiveMap } from "./json/sidebarActiveMap";
import { isSidebarGroup, type SidebarItem, type SidebarSection } from "./json/sidebarMenu";
import { sidebarTranslations, type Language } from "./json/sidebarTranslations";

export const translateLabel = (label: string, language: Language) =>
  language === "en" ? label : (sidebarTranslations[language][label] ?? label);

export const itemPath = (item: SidebarItem) =>
  !isSidebarGroup(item) && item.routeKey ? all_routes[item.routeKey] + (item.search || "") : undefined;

// Words stripped from the end of a page name when looking for its parent module (product-details → product ↔
// products-list → product).
const SUFFIX_WORDS = [
  "list", "grid", "add", "edit", "view", "details", "detail", "profile", "directory",
  "catalog", "board", "gallery", "workspace", "explorer", "builder", "planner", "center", "timeline",
];

const stem = (path: string) => {
  const tokens = path.replace(/^\//, "").split("-");
  while (tokens.length > 1 && SUFFIX_WORDS.includes(tokens[tokens.length - 1])) tokens.pop();
  const last = tokens[tokens.length - 1];
  if (last.length > 3 && last.endsWith("s")) tokens[tokens.length - 1] = last.slice(0, -1);
  return tokens.join("-");
};

const collectLinkPaths = (items: SidebarItem[]): string[] =>
  items.flatMap((item) =>
    isSidebarGroup(item) ? collectLinkPaths(item.children) : itemPath(item) ?? []
  );

/**
 * The sidebar link path to highlight for the current page, resolved: an exact link, then the explicit
 * sub-page map, then a shared name stem.
 */
export const findActiveLinkPath = (sections: SidebarSection[], pathname: string, search = "") => {
  const paths = collectLinkPaths(sections.flatMap((section) => section.items));
  const page = pathname === "/" ? all_routes.dashboard : pathname;

  if (search && paths.includes(page + search)) return page + search;
  if (paths.includes(page)) return page;
  const mapped = sidebarActiveMap[page] ?? sidebarActiveMap[page.split("/").slice(0, 2).join("/")];
  if (mapped && paths.includes(mapped)) return mapped;

  const pageStem = stem(page);
  return paths.find((path) => stem(path) === pageStem);
};

// Labels of the groups (outermost first) that contain the link at `path`.
export const findGroupTrail = (items: SidebarItem[], path: string): string[] | undefined => {
  for (const item of items) {
    if (!isSidebarGroup(item)) {
      if (itemPath(item) === path) return [];
      continue;
    }
    const trail = findGroupTrail(item.children, path);
    if (trail) return [item.label, ...trail];
  }
  return undefined;
};
