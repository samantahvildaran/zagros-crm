import { configureStore, type ThunkAction, type UnknownAction } from "@reduxjs/toolkit";
import authReducer, { sessionExpired } from "./slices/authSlice";
import { SESSION_EXPIRED_EVENT } from "../core/auth/authSession";
import layoutReducer from "./slices/layoutSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    layout: layoutReducer,
  },
});

// Subscribe before React mounts so startup requests cannot miss session expiry.
if (typeof window !== "undefined") {
  window.addEventListener(SESSION_EXPIRED_EVENT, () => store.dispatch(sessionExpired()));
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, UnknownAction>;
