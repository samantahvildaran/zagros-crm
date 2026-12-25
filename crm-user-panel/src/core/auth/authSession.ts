export const ACCESS_TOKEN_KEY = "saya-access-token";
const REFRESH_TOKEN_KEY = "saya-refresh-token";
export const SESSION_KEY = "dreamscore-session";
export const FLOW_KEY = "dreamscore-auth-flow";
const NOTICE_KEY = "saya-auth-notice";
export const SESSION_EXPIRED_EVENT = "saya:session-expired";
export const SESSION_EXPIRED_NOTICE = "نشست شما منقضی شده یا معتبر نیست. لطفاً دوباره وارد شوید.";

const storages = () =>
  typeof window === "undefined" ? [] : [window.localStorage, window.sessionStorage];

const readToken = (key: string) => {
  for (const storage of storages()) {
    const value = storage.getItem(key);
    if (value) return value;
  }
  return "";
};

export const getAccessToken = () => readToken(ACCESS_TOKEN_KEY);
export const getRefreshToken = () => readToken(REFRESH_TOKEN_KEY);

export const clearSessionNotice = () => {
  if (typeof window !== "undefined") window.sessionStorage.removeItem(NOTICE_KEY);
};

export const getSessionNotice = () =>
  typeof window === "undefined" ? null : window.sessionStorage.getItem(NOTICE_KEY);

export const setAuthTokens = (
  accessToken?: string | null,
  refreshToken?: string | null,
  remember = true,
) => {
  const targets = storages();
  targets.forEach((storage) => {
    storage.removeItem(ACCESS_TOKEN_KEY);
    storage.removeItem(REFRESH_TOKEN_KEY);
  });

  if (!accessToken && !refreshToken) return;
  const target = remember ? targets[0] : targets[1];
  if (!target) return;

  if (accessToken) target.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) target.setItem(REFRESH_TOKEN_KEY, refreshToken);
  clearSessionNotice();
};

export const clearAuthTokens = () => setAuthTokens(null, null);

// This is only a local expiry check. The API still verifies the JWT signature.
export const getTokenExpiresAt = (token: string): number | null => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3 || parts.some((part) => !part)) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
    if (typeof payload.exp !== "number" || !Number.isFinite(payload.exp)) return null;
    const expiresAt = payload.exp * 1000;
    return Number.isFinite(expiresAt) ? expiresAt : null;
  } catch {
    return null;
  }
};

export const isAccessTokenValid = (token = getAccessToken()) => {
  const expiresAt = getTokenExpiresAt(token);
  return expiresAt !== null && expiresAt > Date.now();
};

export const expireAuthSession = (expectedToken = getAccessToken()) => {
  // A late response from a previous session must not sign out a new login.
  if (expectedToken !== getAccessToken()) return;
  clearAuthTokens();
  storages().forEach((storage) => storage.removeItem(SESSION_KEY));
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(FLOW_KEY);
  window.sessionStorage.setItem(NOTICE_KEY, SESSION_EXPIRED_NOTICE);
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
};
