import { apiRequest } from "./apiClient";
export type DiscDimension = "D" | "I" | "S" | "C";
export type DiscResult = {
  id: string;
  version: string;
  status: string;
  scores: Record<DiscDimension, number> | null;
  label?: string;
  dominant?: DiscDimension[];
  completedAt: string | null;
};
export type DiscSnapshot = {
  status: "not_started" | "draft" | "completed";
  draft: (DiscResult & { answers: Record<string, number> }) | null;
  latest: DiscResult | null;
  history: DiscResult[];
};
export type DiscQuestionnaire = {
  version: string;
  questions: { id: string; text: string; dimension: DiscDimension }[];
  dimensions: Record<DiscDimension, { title: string; advice: string }>;
  notice: string;
};
export const discStatusLabel = (status?: string) =>
  status === "completed"
    ? "تکمیل‌شده"
    : status === "draft"
      ? "در حال تکمیل"
      : status === "not_started"
        ? "تکمیل نشده"
        : "در حال دریافت…";
export function getDiscSnapshot() {
  return apiRequest<DiscSnapshot>("/disc/me", {
    signal: AbortSignal.timeout(20000),
  });
}
export const discUpdated = () =>
  window.dispatchEvent(new Event("disc-updated"));
