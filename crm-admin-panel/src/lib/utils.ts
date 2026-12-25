// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// فرمت قیمت به ریال
export function formatToman(price: number | string): string {
  if (!price || price === "0" || price === 0) return "رایگان";
  const num =
    typeof price === "string" ? parseInt(price, 10) : Math.floor(price);
  if (!num || isNaN(num)) return "رایگان";
  return `${num.toLocaleString("fa-IR")} ریال`;
}

// فرمت عدد ساده
export function formatNumber(num: number | string): string {
  const n = typeof num === "string" ? parseInt(num, 10) : Math.floor(num);
  if (!n || isNaN(n)) return "۰";
  return n.toLocaleString("fa-IR");
}
// lib/utils.ts
export function setAuthCookie(token: string, days: number = 7) {
  const expires = new Date();
  expires.setDate(expires.getDate() + days);
  document.cookie = `auth_token=${token}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

export function removeAuthCookie() {
  document.cookie =
    "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = "pm=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}
