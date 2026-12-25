import { useEffect, useState } from "react";

const pad = (value: number) => String(value).padStart(2, "0");

// Elapsed call time as "mm:ss", ticking every second until the call ends.
export function useCallTimer(initialSeconds = 0) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);

  return {
    label: `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`,
    running,
    end: () => setRunning(false),
    restart: () => {
      setSeconds(0);
      setRunning(true);
    },
  };
}
