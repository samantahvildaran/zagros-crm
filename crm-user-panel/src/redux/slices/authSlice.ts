import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import * as authService from "../../core/auth/authService";
import { getSessionNotice, SESSION_EXPIRED_NOTICE } from "../../core/auth/authSession";
import type {
  AuthFlow,
  AuthUser,
  LoginCredentials,
  RegisterDetails,
} from "../../core/data/interface";
import type { AppThunk } from "../store";

type AuthState = {
  user: AuthUser | null;
  isLocked: boolean;
  flow: AuthFlow | null;
  notice: string | null;
};

const session = authService.getSession();

const initialState: AuthState = {
  user: session?.user ?? null,
  isLocked: session?.isLocked ?? false,
  flow: authService.getAuthFlow(),
  notice: getSessionNotice(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    sessionStarted: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
      state.isLocked = false;
      state.notice = null;
    },
    sessionLocked: (state) => {
      state.isLocked = true;
    },
    sessionUnlocked: (state) => {
      state.isLocked = false;
    },
    sessionEnded: (state) => {
      state.user = null;
      state.isLocked = false;
      state.flow = null;
      state.notice = null;
    },
    sessionExpired: (state) => {
      state.user = null;
      state.isLocked = false;
      state.flow = null;
      state.notice = SESSION_EXPIRED_NOTICE;
    },
    flowChanged: (state, action: PayloadAction<AuthFlow | null>) => {
      state.flow = action.payload;
    },
  },
});

export const { sessionStarted, sessionLocked, sessionUnlocked, sessionEnded, sessionExpired, flowChanged } =
  authSlice.actions;

export default authSlice.reducer;

// Thunks: call the (fake) auth service, then record the result in the store.
// Service failures are thrown as AppError so forms can show them.

export const signIn =
  (credentials: LoginCredentials): AppThunk<Promise<void>> =>
  async (dispatch) => {
    const user = await authService.login(credentials);
    dispatch(sessionStarted(user));
  };

export const signUp =
  (details: RegisterDetails): AppThunk<Promise<void>> =>
  async (dispatch) => {
    dispatch(flowChanged(await authService.register(details)));
  };

export const requestPasswordReset =
  (email: string): AppThunk<Promise<void>> =>
  async (dispatch) => {
    dispatch(flowChanged(await authService.requestPasswordReset(email)));
  };

export const requestOtpLogin =
  (email: string, remember = false): AppThunk<Promise<void>> =>
  async (dispatch) => {
    dispatch(flowChanged(await authService.requestOtpLogin(email, remember)));
  };

export const resendVerificationCode = (): AppThunk<Promise<void>> => async (dispatch) => {
  const flow = await authService.resendOtp();
  if (flow) dispatch(flowChanged(flow));
};

export const verifyCode =
  (code: string): AppThunk<Promise<void>> =>
  async (dispatch) => {
    const { flow, user } = await authService.verifyOtp(code);
    dispatch(flowChanged(flow));
    if (user) dispatch(sessionStarted(user));
  };

export const completePasswordReset =
  (password: string): AppThunk<Promise<void>> =>
  async (dispatch) => {
    await authService.resetPassword(password);
    dispatch(flowChanged(null));
  };

export const lockSession = (): AppThunk => (dispatch) => {
  authService.lock();
  dispatch(sessionLocked());
};

export const unlockSession =
  (password: string): AppThunk<Promise<void>> =>
  async (dispatch) => {
    await authService.unlock(password);
    dispatch(sessionUnlocked());
  };

export const signOut = (): AppThunk => (dispatch) => {
  authService.logout();
  dispatch(sessionEnded());
};
