import type {
  AuthFlow,
  AuthSession,
  AuthUser,
  LoginCredentials,
  RegisterDetails,
} from "../data/interface";
import { AppError } from "../errors/appError";
import { apiAssetUrl, apiRequest, clearAuthTokens, setAuthTokens } from "../api/apiClient";
import { DEFAULT_PROFILE_AVATAR, resolveProfileAvatar } from "../../utils/profileAvatar";
import { clearSessionNotice, expireAuthSession, FLOW_KEY, isAccessTokenValid, SESSION_KEY } from "./authSession";

// Login and password recovery use the backend. Legacy registration previews
// still use local demo data; sessions and in-progress flows live in browser storage.

export const DEMO_CREDENTIALS = {
  email: "",
  password: "",
};

// Every "emailed" verification code is this value in the demo.
export const DEMO_OTP = "482913";

const USERS_KEY = "dreamscore-users";
const NETWORK_DELAY_MS = 700;
const DEFAULT_AVATAR = DEFAULT_PROFILE_AVATAR;

interface StoredUser extends AuthUser {
  password: string;
}

type StoredFlow =
  | { purpose: "register"; email: string; pendingUser: RegisterDetails }
  | { purpose: "reset"; email: string; verified: boolean; otp?: string; developmentOtp?: string; expiresIn?: number }
  | { purpose: "otp-login"; email: string; remember: boolean; developmentOtp?: string; expiresIn?: number; expiresAt?: number };

const seedUsers: StoredUser[] = [
  {
    id: "user-1",
    firstName: "مدیر",
    lastName: "راداسافت",
    email: DEMO_CREDENTIALS.email,
    password: DEMO_CREDENTIALS.password,
    avatar: DEFAULT_AVATAR,
    role: "مدیر محصول",
  },
];

const delay = () => new Promise((resolve) => setTimeout(resolve, NETWORK_DELAY_MS));

const readJson = <T>(storage: Storage, key: string): T | null => {
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    // Corrupted or blocked storage behaves like "nothing saved".
    return null;
  }
};

const writeJson = (storage: Storage, key: string, value: unknown) => {
  storage.setItem(key, JSON.stringify(value));
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

const normalizeLoginIdentifier = (value: string) => normalizeDigits(value).trim();

const normalizeMobile = (value: string) => {
  let mobile = normalizeDigits(value).trim().replace(/[\s()-]/g, "");
  if (mobile.startsWith("+98")) mobile = `0${mobile.slice(3)}`;
  else if (mobile.startsWith("0098")) mobile = `0${mobile.slice(4)}`;
  else if (mobile.startsWith("98")) mobile = `0${mobile.slice(2)}`;
  else if (mobile.startsWith("9") && mobile.length === 10) mobile = `0${mobile}`;
  return mobile;
};

const resolveAuthAvatar = (value?: string | null) => {
  const avatar = resolveProfileAvatar(value);
  if (avatar === DEFAULT_AVATAR) return avatar;
  if (/^https?:\/\//i.test(avatar)) return avatar;
  if (avatar.startsWith("/uploads/") || avatar.startsWith("uploads/")) {
    return apiAssetUrl(avatar);
  }
  return avatar;
};

const toBackendAuthUser = (backendUser: Record<string, any>, fallbackIdentifier: string): AuthUser => ({
  id: String(backendUser.id || ""),
  firstName: String(backendUser.firstName || ""),
  lastName: String(backendUser.familyName || backendUser.lastName || ""),
  email: String(backendUser.email || backendUser.mobile || fallbackIdentifier),
  avatar: resolveAuthAvatar(backendUser.avatar),
  role: String(backendUser.jobTitle || backendUser.role || "کاربر"),
});

// Explicit copy so the stored password never leaks into app state.
const toAuthUser = ({ id, firstName, lastName, email, avatar, role }: StoredUser): AuthUser => ({
  id,
  firstName,
  lastName,
  email,
  avatar: resolveAuthAvatar(avatar),
  role,
});

const getUsers = () => readJson<StoredUser[]>(localStorage, USERS_KEY) ?? seedUsers;

const saveUsers = (users: StoredUser[]) => writeJson(localStorage, USERS_KEY, users);

const findUser = (email: string) => {
  const normalized = normalizeEmail(email);
  return getUsers().find(
    (user) =>
      user.email === normalized ||
      (normalized === DEMO_CREDENTIALS.email && user.email === "amelia.hart@dreamsadmin.com"),
  );
};

// "Keep me signed in" keeps the session in localStorage; otherwise it ends with the tab.
const saveSession = (session: AuthSession, remember: boolean) => {
  clearSession();
  writeJson(remember ? localStorage : sessionStorage, SESSION_KEY, session);
};

const updateSession = (changes: Partial<AuthSession>) => {
  const storage = localStorage.getItem(SESSION_KEY) ? localStorage : sessionStorage;
  const session = readJson<AuthSession>(storage, SESSION_KEY);
  if (session) writeJson(storage, SESSION_KEY, { ...session, ...changes });
};

const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
};

const getStoredFlow = () => readJson<StoredFlow>(sessionStorage, FLOW_KEY);

const toPublicFlow = (flow: StoredFlow): AuthFlow =>
  flow.purpose === "register" ? { purpose: "register", email: flow.email } :
    flow.purpose === "reset" ? {
      purpose: "reset", email: flow.email, verified: flow.verified,
      developmentOtp: flow.developmentOtp, expiresIn: flow.expiresIn,
    } :
    {
      purpose: "otp-login",
      email: flow.email,
      remember: flow.remember,
      developmentOtp: flow.developmentOtp,
      expiresIn: flow.expiresIn,
      expiresAt: flow.expiresAt,
    };

export const getSession = () => {
  const session =
    readJson<AuthSession>(localStorage, SESSION_KEY) ??
    readJson<AuthSession>(sessionStorage, SESSION_KEY);

  if (!session) return null;
  if (!session.user?.id || !isAccessTokenValid()) {
    expireAuthSession();
    return null;
  }

  return {
    ...session,
    user: {
      ...session.user,
      avatar: resolveAuthAvatar(session.user.avatar),
    },
  };
};

export const getAuthFlow = () => {
  const flow = getStoredFlow();
  return flow ? toPublicFlow(flow) : null;
};

export const login = async ({ email, password, remember }: LoginCredentials) => {
  const identifier = normalizeLoginIdentifier(email);

  if (!identifier || !password) {
    throw new AppError("نام کاربری/موبایل و رمز عبور الزامی است.");
  }

  const payload = /^09\d{9}$/.test(identifier)
    ? { mobile: identifier, password, rememberMe: remember }
    : { username: identifier, password, rememberMe: remember };

  const response = await apiRequest<{
    user: Record<string, any>;
    accessToken: string;
    refreshToken: string;
  }>("/auth/login", {
    method: "POST",
    auth: false,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const authUser = toBackendAuthUser(response.user || {}, identifier);

  setAuthTokens(response.accessToken, response.refreshToken, remember);
  saveSession({ user: authUser, isLocked: false }, remember);
  return authUser;
};

export const register = async (details: RegisterDetails) => {
  await delay();
  if (findUser(details.email)) {
    throw new AppError("حسابی با این شماره تلفن یا نام کاربری از قبل وجود دارد.", "email");
  }
  const email = normalizeEmail(details.email);
  const flow: StoredFlow = { purpose: "register", email, pendingUser: { ...details, email } };
  writeJson(sessionStorage, FLOW_KEY, flow);
  return toPublicFlow(flow);
};

export const requestPasswordReset = async (email: string) => {
  const identifier = normalizeLoginIdentifier(email);
  if (!identifier) {
    throw new AppError("شماره تلفن یا نام کاربری را وارد کنید.", "email");
  }
  const payload = /^09\d{9}$/.test(identifier) ? { mobile: identifier } : { username: identifier };
  const response = await apiRequest<{ mobile?: string; expiresIn: number; otp?: string }>("/auth/forgot-password", {
    method: "POST",
    auth: false,
    body: JSON.stringify(payload),
  });
  const mobile = response.mobile ?? payload.mobile ?? "";
  if (!/^09\d{9}$/.test(mobile)) {
    throw new AppError("شماره موبایل حساب برای بازیابی رمز معتبر نیست.");
  }
  const flow: StoredFlow = {
    purpose: "reset", email: mobile, verified: false,
    developmentOtp: response.otp, expiresIn: response.expiresIn,
  };
  writeJson(sessionStorage, FLOW_KEY, flow);
  return toPublicFlow(flow);
};

export const requestOtpLogin = async (email: string, remember = false) => {
  const mobile = normalizeMobile(email);
  if (!/^09\d{9}$/.test(mobile)) {
    throw new AppError("برای ورود با کد یکبار مصرف، شماره موبایل معتبر وارد کنید.", "email");
  }

  const response = await apiRequest<{
    message: string;
    mobile: string;
    purpose: "login";
    expiresIn: number;
    otp?: string;
  }>("/auth/otp-login/request", {
    method: "POST",
    auth: false,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mobile }),
  });

  const flow: StoredFlow = {
    purpose: "otp-login",
    email: mobile,
    remember,
    developmentOtp: response.otp,
    expiresIn: response.expiresIn,
    expiresAt: Date.now() + response.expiresIn * 1000,
  };
  writeJson(sessionStorage, FLOW_KEY, flow);
  return toPublicFlow(flow);
};

// Legacy registration keeps its demo flow; recovery and OTP login use server codes.
export const resendOtp = async () => {
  const flow = getStoredFlow();

  if (flow?.purpose === "reset") {
    return requestPasswordReset(flow.email);
  }

  if (flow?.purpose === "otp-login") {
    const response = await apiRequest<{ expiresIn: number; otp?: string }>("/auth/otp-login/request", {
      method: "POST",
      auth: false,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile: flow.email }),
    });

    const nextFlow: StoredFlow = {
      ...flow,
      developmentOtp: response.otp,
      expiresIn: response.expiresIn,
      expiresAt: Date.now() + response.expiresIn * 1000,
    };
    writeJson(sessionStorage, FLOW_KEY, nextFlow);
    return toPublicFlow(nextFlow);
  }

  await delay();
  return flow ? toPublicFlow(flow) : null;
};

export const verifyOtp = async (code: string) => {
  const flow = getStoredFlow();
  code = normalizeDigits(code).trim();

  if (flow?.purpose === "reset") {
    if (!/^\d{4}$/.test(code)) {
      throw new AppError("کد تایید باید ۴ رقمی باشد.", "code");
    }
    const response = await apiRequest<{ verified: boolean }>("/auth/verify-otp", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ mobile: flow.email, otp: code, purpose: "forgot-password" }),
    });
    if (!response.verified) {
      throw new AppError("کد تایید اشتباه یا منقضی شده است.", "code");
    }
    const verifiedFlow: StoredFlow = { ...flow, verified: true, otp: code };
    writeJson(sessionStorage, FLOW_KEY, verifiedFlow);
    return { flow: toPublicFlow(verifiedFlow), user: null };
  }

  if (flow?.purpose === "otp-login") {
    if (!/^\d{4}$/.test(code)) {
      throw new AppError("کد تایید باید ۴ رقمی باشد.", "code");
    }

    const response = await apiRequest<{
      user: Record<string, any>;
      accessToken: string;
      refreshToken: string;
    }>("/auth/otp-login/verify", {
      method: "POST",
      auth: false,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mobile: flow.email,
        otp: code,
        rememberMe: flow.remember,
      }),
    });

    const authUser = toBackendAuthUser(response.user || {}, flow.email);
    setAuthTokens(response.accessToken, response.refreshToken, flow.remember);
    saveSession({ user: authUser, isLocked: false }, flow.remember);
    sessionStorage.removeItem(FLOW_KEY);
    return { flow: null, user: authUser };
  }

  await delay();
  if (code !== DEMO_OTP) {
    throw new AppError("کد واردشده نادرست است. پیامک خود را بررسی و دوباره تلاش کنید.", "code");
  }

  if (!flow) return { flow: null, user: null };

  const newUser: StoredUser = {
    ...flow.pendingUser,
    id: `user-${Date.now()}`,
    avatar: DEFAULT_AVATAR,
    role: "مالک فضای کاری",
  };
  saveUsers([...getUsers(), newUser]);
  sessionStorage.removeItem(FLOW_KEY);

  const authUser = toAuthUser(newUser);
  saveSession({ user: authUser, isLocked: false }, false);
  return { flow: null, user: authUser };
};

export const resetPassword = async (password: string) => {
  const flow = getStoredFlow();
  if (flow?.purpose !== "reset" || !flow.verified || !flow.otp) {
    throw new AppError("ابتدا کد بازیابی رمز عبور را درخواست و تأیید کنید.");
  }
  await apiRequest("/auth/reset-password", {
    method: "POST",
    auth: false,
    body: JSON.stringify({ mobile: flow.email, otp: flow.otp, newPassword: password }),
  });
  sessionStorage.removeItem(FLOW_KEY);
};

export const lock = () => updateSession({ isLocked: true });

export const unlock = async (password: string) => {
  await delay();
  const session = getSession();
  if (!session) {
    throw new AppError("نشست شما پایان یافته است. دوباره وارد شوید.");
  }
  if (findUser(session.user.email)?.password !== password) {
    throw new AppError("رمز عبور نادرست است. دوباره تلاش کنید.", "password");
  }
  updateSession({ isLocked: false });
};

export const logout = () => {
  const hasToken = Boolean(
    localStorage.getItem("saya-access-token") ||
      sessionStorage.getItem("saya-access-token"),
  );

  // apiRequest reads the token synchronously before fetch starts, so start the
  // server logout first and then clear local auth state immediately.
  if (hasToken) {
    void apiRequest("/auth/logout", { method: "POST" }).catch(() => undefined);
  }

  clearSession();
  clearAuthTokens();
  clearSessionNotice();
  sessionStorage.removeItem(FLOW_KEY);
};

