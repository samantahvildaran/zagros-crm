import { AppError } from "../errors/appError";
import {
  expireAuthSession,
  getAccessToken,
  isAccessTokenValid,
  SESSION_EXPIRED_NOTICE,
} from "../auth/authSession";
export { getAccessToken, getRefreshToken, setAuthTokens, clearAuthTokens } from "../auth/authSession";

const rawApiUrl = String(import.meta.env.VITE_API_URL || "").trim();

export const API_URL = rawApiUrl.replace(/\/+$/, "");

export const API_ORIGIN = (() => {
  if (!API_URL) return "";
  try {
    return new URL(API_URL).origin;
  } catch {
    return "";
  }
})();

const requireAccessToken = () => {
  const token = getAccessToken();
  if (!isAccessTokenValid(token)) {
    expireAuthSession(token);
    throw new AppError(SESSION_EXPIRED_NOTICE);
  }
  return token;
};

export const apiAssetUrl = (path?: string | null) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  if (!API_ORIGIN) return path.startsWith("/") ? path : `/${path}`;
  return `${API_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
};

type ApiOptions = RequestInit & {
  auth?: boolean;
  query?: Record<string, string | number | boolean | null | undefined>;
};

const errorMessage = (payload: unknown, status: number) => {
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    const message = record.message;
    if (Array.isArray(message)) return message.map(String).join("، ");
    if (typeof message === "string" && message.trim()) return message;
    if (typeof record.error === "string" && record.error.trim()) return record.error;
  }

  if (status === 401) return "نشست شما معتبر نیست؛ دوباره وارد شوید.";
  if (status === 403) return "اجازه دسترسی به این بخش را ندارید.";
  if (status === 404) return "اطلاعات درخواستی پیدا نشد.";
  return "ارتباط با سرور ناموفق بود.";
};

const errorCode = (payload: unknown) => payload && typeof payload === "object" && typeof (payload as Record<string, unknown>).code === "string"
  ? String((payload as Record<string, unknown>).code)
  : undefined;

export async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<T> {
  if (!API_URL) {
    throw new AppError("آدرس بک‌اند تنظیم نشده است. مقدار VITE_API_URL را در فایل .env قرار دهید.");
  }

  const { auth = true, query, headers, body, ...init } = options;
  const url = new URL(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`);

  Object.entries(query || {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    url.searchParams.set(key, String(value));
  });

  const requestHeaders = new Headers(headers);
  const token = auth ? requireAccessToken() : "";
  if (auth) {
    requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  if (body && !(body instanceof FormData) && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const response = await fetch(url.toString(), {
    ...init,
    body,
    headers: requestHeaders,
  });

  if (response.status === 401 && auth) {
    expireAuthSession(token);
    throw new AppError(SESSION_EXPIRED_NOTICE);
  }

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!response.ok) {
    const code = errorCode(payload);
    const message = code === "AI_WALLET_INSUFFICIENT"
      ? "موجودی کیف پول هوش مصنوعی برای این درخواست کافی نیست؛ ابتدا کیف پول AI را شارژ کنید."
      : errorMessage(payload, response.status);
    throw new AppError(message, undefined, code);
  }

  return payload as T;
}

export const apiGet = <T>(path: string, query?: ApiOptions["query"]) =>
  apiRequest<T>(path, { method: "GET", query });

export const apiPost = <T>(path: string, payload?: unknown, options: Omit<ApiOptions, "method" | "body"> = {}) =>
  apiRequest<T>(path, {
    ...options,
    method: "POST",
    body: payload instanceof FormData ? payload : JSON.stringify(payload ?? {}),
  });

export const apiPatch = <T>(path: string, payload?: unknown, options: Omit<ApiOptions, "method" | "body"> = {}) =>
  apiRequest<T>(path, {
    ...options,
    method: "PATCH",
    body: payload instanceof FormData ? payload : JSON.stringify(payload ?? {}),
  });

export const apiDelete = <T>(path: string, options: Omit<ApiOptions, "method"> = {}) =>
  apiRequest<T>(path, { ...options, method: "DELETE" });
export async function apiDownload(path: string, fallbackName = "download") {
  if (!API_URL) {
    throw new AppError("آدرس بک‌اند تنظیم نشده است. مقدار VITE_API_URL را در فایل .env قرار دهید.");
  }

  const token = requireAccessToken();
  const response = await fetch(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`, {
    method: "GET",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });

  if (response.status === 401) {
    expireAuthSession(token);
    throw new AppError(SESSION_EXPIRED_NOTICE);
  }

  if (!response.ok) {
    const text = await response.text();
    let payload: unknown = text;
    try { payload = text ? JSON.parse(text) : null; } catch { /* keep text */ }
    throw new AppError(errorMessage(payload, response.status));
  }

  const disposition = response.headers.get("Content-Disposition") || "";
  const utf8Name = disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  const simpleName = disposition.match(/filename="?([^";]+)"?/i)?.[1];
  const fileName = utf8Name ? decodeURIComponent(utf8Name) : simpleName || fallbackName;
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}


/** Multipart upload with browser-reported byte progress (fetch does not expose upload progress). */
export function apiPostWithProgress<T>(
  path: string,
  form: FormData,
  options: { onProgress?: (loaded: number, total: number) => void; signal?: AbortSignal; timeoutMs?: number } = {},
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    if (!API_URL) { reject(new AppError("آدرس بک‌اند تنظیم نشده است.")); return; }
    let token: string;
    try { token = requireAccessToken(); }
    catch (error) { reject(error); return; }
    const xhr = new XMLHttpRequest();
    const abort = () => xhr.abort();
    const clean = () => options.signal?.removeEventListener("abort", abort);
    const fail = (message: string) => { clean(); reject(new AppError(message)); };
    xhr.open("POST", `${API_URL}${path.startsWith("/") ? path : `/${path}`}`);
    xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    xhr.timeout = options.timeoutMs ?? 120_000;
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) options.onProgress?.(event.loaded, event.total);
    };
    xhr.onerror = () => fail("ارتباط با سرور قطع شد. اتصال اینترنت و دسترسی به سرور را بررسی و دوباره تلاش کنید.");
    xhr.ontimeout = () => fail("زمان بارگذاری به پایان رسید. می‌توانید از بخش دریافت‌شده ادامه دهید.");
    xhr.onabort = () => fail("بارگذاری متوقف شد. برای ادامه دوباره روی دکمه بزنید.");
    xhr.onload = () => {
      clean();
      let payload: unknown = null;
      try { payload = xhr.responseText ? JSON.parse(xhr.responseText) : null; }
      catch { payload = null; }
      if (xhr.status === 401) {
        expireAuthSession(token);
        reject(new AppError(SESSION_EXPIRED_NOTICE));
        return;
      }
      if (xhr.status < 200 || xhr.status >= 300) {
        let message = errorMessage(payload, xhr.status);
        if (xhr.status === 413) message = "حجم فایل بیشتر از ظرفیت مجاز سرور است (حداکثر ۲۰ مگابایت).";
        else if (xhr.status === 429) message = "تعداد درخواست‌ها زیاد است؛ کمی بعد دوباره تلاش کنید.";
        else if (xhr.status >= 500 && !(payload && typeof payload === "object" && "message" in payload)) {
          message = "سرور در ذخیره فایل دچار مشکل شد. دوباره تلاش کنید.";
        }
        reject(new AppError(message));
        return;
      }
      resolve(payload as T);
    };
    if (options.signal?.aborted) { fail("بارگذاری متوقف شد."); return; }
    options.signal?.addEventListener("abort", abort, { once: true });
    xhr.send(form);
  });
}
