import { useEffect } from "react";
import { useAppSelector } from "../redux/hooks";
import { resolveTheme, SYSTEM_DARK_QUERY } from "../utils/theme";
import { applyProfileImageFallback } from "../utils/profileAvatar";

const LayoutSync = () => {
  const { themeMode, language } = useAppSelector((state) => state.layout);

  useEffect(() => {
    document.documentElement.lang = language === "fa" ? "fa" : language;
    document.documentElement.dir = language === "fa" || language === "ar" ? "rtl" : "ltr";
    document.body.dir = document.documentElement.dir;
  }, [language]);

  useEffect(() => {
    const handleImageError = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLImageElement) {
        applyProfileImageFallback(target);
      }
    };

    const applyFallbackToMissingAvatar = (image: HTMLImageElement) => {
      if (!(image.getAttribute("src") || "").trim()) {
        applyProfileImageFallback(image);
      }
    };

    // Image `error` does not bubble, so listen in capture mode. This keeps the
    // avatar fallback consistent for every current and future profile image.
    document.addEventListener("error", handleImageError, true);
    document.querySelectorAll<HTMLImageElement>("img").forEach(applyFallbackToMissingAvatar);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLImageElement) {
            applyFallbackToMissingAvatar(node);
            return;
          }
          if (node instanceof Element) {
            node.querySelectorAll<HTMLImageElement>("img").forEach(applyFallbackToMissingAvatar);
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("error", handleImageError, true);
    };
  }, []);

  useEffect(() => {
    const applyTheme = () =>
      document.documentElement.setAttribute("data-theme", resolveTheme(themeMode));

    applyTheme();
    if (themeMode !== "system") return;

    // Only "system" follows OS changes; light/dark are fixed choices.
    const media = window.matchMedia(SYSTEM_DARK_QUERY);
    media.addEventListener("change", applyTheme);
    return () => media.removeEventListener("change", applyTheme);
  }, [themeMode]);

  return null;
};

export default LayoutSync;
