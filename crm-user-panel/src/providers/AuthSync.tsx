import { useEffect } from "react";
import { apiRequest } from "../core/api/apiClient";
import {
  ACCESS_TOKEN_KEY,
  expireAuthSession,
  getAccessToken,
  getTokenExpiresAt,
  isAccessTokenValid,
  SESSION_KEY,
} from "../core/auth/authSession";
import { useAppSelector } from "../redux/hooks";

const AuthSync = () => {
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (!user) return;
    let timer: number | undefined;
    let checking = false;
    const controller = new AbortController();

    const checkExpiry = () => {
      window.clearTimeout(timer);
      const token = getAccessToken();
      if (!isAccessTokenValid(token)) {
        expireAuthSession(token);
        return false;
      }
      const remaining = getTokenExpiresAt(token)! - Date.now();
      timer = window.setTimeout(checkExpiry, Math.min(remaining, 60_000));
      return true;
    };

    const verifySession = () => {
      if (!checkExpiry() || checking) return;
      checking = true;
      void apiRequest("/auth/profile", { signal: controller.signal })
        // Only an authentication failure ends the session; offline/server errors
        // leave it intact. apiRequest handles 401 centrally.
        .catch(() => undefined)
        .finally(() => { checking = false; });
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") verifySession();
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === ACCESS_TOKEN_KEY || event.key === SESSION_KEY) {
        verifySession();
      }
    };

    verifySession();
    window.addEventListener("focus", verifySession);
    window.addEventListener("storage", handleStorage);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
      window.removeEventListener("focus", verifySession);
      window.removeEventListener("storage", handleStorage);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [user]);

  return null;
};

export default AuthSync;
