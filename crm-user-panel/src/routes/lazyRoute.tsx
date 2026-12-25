import { lazy, type ComponentType } from "react";
import type { SkeletonVariant } from "../components/skeleton/pageSkeleton";
import LazyPage from "./lazyPage";

type Importer = () => Promise<{ default: ComponentType }>;

/**
 * Builds a code-split route element.
 *
 * Write the `import()` literal inline at every call site:
 * `lazyRoute(() => import("../views/x"))`. Vite analyses the literal where it is
 * written; a path passed through a variable silently disables code-splitting.
 */
export const lazyRoute = (importer: Importer, variant: SkeletonVariant = "blank") => {
  const Page = lazy(importer);
  return <LazyPage Page={Page} variant={variant} />;
};
