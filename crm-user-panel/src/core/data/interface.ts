import type { ReactElement } from "react";

export interface RouteItem {
  id: string;
  path: string;
  name: string;
  element: ReactElement;
  meta_title?: string;
}

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  role: string;
}

export interface AuthSession {
  user: AuthUser;
  isLocked: boolean;
}

// A multi-step flow waiting on the emailed one-time code.
export type AuthFlow =
  | { purpose: "register"; email: string }
  | { purpose: "reset"; email: string; verified: boolean; developmentOtp?: string; expiresIn?: number }
  | { purpose: "otp-login"; email: string; remember?: boolean; developmentOtp?: string; expiresIn?: number; expiresAt?: number };

export interface LoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}

export interface RegisterDetails {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}
