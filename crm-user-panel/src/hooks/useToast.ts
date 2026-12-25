import { useEffect, useState } from "react";

// A page toast's message: shown for 2.2s, restarted by each new message.
export function useToast(durationMs = 2200) {
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), durationMs);
    return () => clearTimeout(timer);
  }, [toast, durationMs]);

  return {
    message: toast?.message ?? null,
    show: (message: string) => setToast({ message, id: Date.now() }),
  };
}
