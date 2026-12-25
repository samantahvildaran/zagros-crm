import { useEffect, useState } from 'react';
import { getAiStatus } from '../core/api/aiStatus';

export function useAiStatus() {
  const [status, setStatus] = useState<{ enabled: boolean; loading: boolean; model: string; disabledReason: string | null }>({ enabled: false, loading: true, model: '', disabledReason: null });
  useEffect(() => {
    let cancelled = false;
    void getAiStatus().then((value) => {
      if (!cancelled) setStatus({ enabled: value.enabled, loading: false, model: value.model || '', disabledReason: value.disabledReason || null });
    });
    return () => { cancelled = true; };
  }, []);
  return status;
}
