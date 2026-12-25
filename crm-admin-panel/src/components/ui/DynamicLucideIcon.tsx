"use client";

import {
  lazy,
  Suspense,
  type ComponentType,
  type LazyExoticComponent,
} from "react";
import type { LucideIcon, LucideProps } from "lucide-react";
import dynamicIconImports from "lucide-react/dynamicIconImports";

type IconComponent = ComponentType<LucideProps>;
type IconModule = { default: IconComponent };

const iconLoaders = dynamicIconImports as unknown as Record<
  string,
  () => Promise<IconModule>
>;

const iconNames = Object.keys(iconLoaders).sort((a, b) =>
  a.localeCompare(b, "en"),
);
const iconNameSet = new Set(iconNames);

const LEGACY_ICON_ALIASES: Record<string, string> = {
  user: "user-round",
  building: "building-2",
  meeting: "users-round",
  message: "message-square-text",
};

const lazyIconCache = new Map<string, LazyExoticComponent<IconComponent>>();

const wrappedIconCache = new Map<string, LucideIcon>();

export function getLucideIconNames() {
  return iconNames;
}

export function resolveLucideIconName(
  value?: string | null,
  fallback = "star",
) {
  const raw = String(value || "").trim();
  const aliased = LEGACY_ICON_ALIASES[raw] || raw;

  if (iconNameSet.has(aliased)) return aliased;
  if (iconNameSet.has(fallback)) return fallback;

  return iconNames[0] || "star";
}

function getLazyIcon(name?: string | null, fallback = "star") {
  const resolved = resolveLucideIconName(name, fallback);
  const cached = lazyIconCache.get(resolved);

  if (cached) return cached;

  const loader = iconLoaders[resolved];

  if (!loader) {
    const fallbackName = resolveLucideIconName(fallback, "star");
    const fallbackLoader = iconLoaders[fallbackName];

    const icon = lazy(fallbackLoader);
    lazyIconCache.set(fallbackName, icon);
    return icon;
  }

  const icon = lazy(loader);
  lazyIconCache.set(resolved, icon);

  return icon;
}

export type DynamicLucideIconProps = Omit<LucideProps, "name"> & {
  name?: string | null;
  fallback?: string;
};

export function DynamicLucideIcon({
  name,
  fallback = "star",
  size = 20,
  className,
  ...props
}: DynamicLucideIconProps) {
  const Icon = getLazyIcon(name, fallback);

  return (
    <Suspense
      fallback={
        <span
          aria-hidden="true"
          className={className}
          style={{
            display: "inline-block",
            width: typeof size === "number" ? size : 20,
            height: typeof size === "number" ? size : 20,
          }}
        />
      }
    >
      <Icon size={size} className={className} {...props} />
    </Suspense>
  );
}

export function getDynamicLucideIcon(
  name?: string | null,
  fallback = "star",
): LucideIcon {
  const resolved = resolveLucideIconName(name, fallback);
  const cached = wrappedIconCache.get(resolved);

  if (cached) return cached;

  const WrappedIcon = ((props: LucideProps) => (
    <DynamicLucideIcon name={resolved} fallback={fallback} {...props} />
  )) as unknown as LucideIcon;

  wrappedIconCache.set(resolved, WrappedIcon);

  return WrappedIcon;
}
