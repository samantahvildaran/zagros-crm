import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { authRoutes, errorRoutes, protectedRoutes, sessionRoutes } from "./router.link";

const baseTitle = "راداسافت | پنل مدیریت";
const notFoundTitle = "صفحه پیدا نشد";

// Only path/meta_title are needed, so keep plain data instead of the route elements.
const titleByPath = new Map<string, string>(
  [...authRoutes, ...sessionRoutes, ...errorRoutes, ...protectedRoutes]
    .filter((route) => route.meta_title)
    .map((route) => [route.path, route.meta_title as string])
);

const DynamicTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // "/" only redirects; any other unlisted path renders the catch-all 404 page.
    const metaTitle = titleByPath.get(pathname)
      ?? [...titleByPath].find(([path]) => path.includes(":") && matchPath(path, pathname))?.[1]
      ?? (pathname === "/" ? undefined : notFoundTitle);
    document.title = metaTitle ? `${metaTitle} | ${baseTitle}` : baseTitle;
  }, [pathname]);

  return null;
};

export default DynamicTitle;

