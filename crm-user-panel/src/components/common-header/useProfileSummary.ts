import { useEffect, useState } from "react";
import { apiGet } from "../../core/api/apiClient";

type ProfileSummary = {
  tasksToday: number;
  unreadMessages: number;
  uptimeSeconds: number;
};

export const useProfileSummary = (
  userId: string | undefined,
  refreshKey: number,
) => {
  const [result, setResult] = useState<{
    userId: string;
    data: ProfileSummary | null;
  } | null>(null);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    let request = 0;
    const refresh = async () => {
      const currentRequest = ++request;
      try {
        const data = await apiGet<ProfileSummary>("/panel/profile/summary");
        if (active && currentRequest === request) setResult({ userId, data });
      } catch {
        if (active && currentRequest === request)
          setResult({ userId, data: null });
      }
    };
    void refresh();
    const refreshVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    const timer = window.setInterval(refreshVisible, 60_000);
    window.addEventListener("focus", refreshVisible);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshVisible);
    };
  }, [userId, refreshKey]);

  return result?.userId === userId ? result : null;
};

export const uptimeText = (seconds: number) => {
  const minutes = Math.floor(Math.max(0, seconds) / 60);
  if (minutes < 1) return "کمتر از ۱ دقیقه";
  if (minutes < 60) return `${minutes.toLocaleString("fa-IR")} دقیقه`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours.toLocaleString("fa-IR")} ساعت`;
  return `${Math.floor(hours / 24).toLocaleString("fa-IR")} روز`;
};
