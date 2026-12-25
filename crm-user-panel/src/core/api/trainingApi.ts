import { API_URL, apiGet, getAccessToken } from "./apiClient";
import { expireAuthSession } from "../auth/authSession";

export type TrainingLevel = { id: string; title: string; sortOrder: number };
export type TrainingSyllabus = TrainingLevel & {
  levelId: string;
  levelTitle: string;
};
export type TrainingContent = TrainingLevel & {
  body?: string;
  syllabusIds: string[];
  imageId: string | null;
  videoId: string | null;
  updatedAt: string;
};
export const trainingOptions = () =>
  apiGet<{ levels: TrainingLevel[]; syllabi: TrainingSyllabus[] }>(
    "/training/options",
  );
export const trainingContents = () =>
  apiGet<TrainingContent[]>("/training/contents");
export const trainingContent = (id: string) =>
  apiGet<TrainingContent>(`/training/contents/${encodeURIComponent(id)}`);

export async function trainingMedia(id: string, signal?: AbortSignal) {
  const token = getAccessToken();
  const response = await fetch(
    `${API_URL}/training/media/${encodeURIComponent(id)}`,
    { headers: { Authorization: `Bearer ${token}` }, signal },
  );
  if (response.status === 401) expireAuthSession(token);
  if (!response.ok)
    throw new Error("دریافت فایل آموزشی ناموفق بود؛ دوباره تلاش کنید.");
  return response.blob();
}
