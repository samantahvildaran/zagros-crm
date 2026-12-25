import { useEffect, useState } from "react";
import { apiGet } from "../core/api/apiClient";
import type { SelectOption } from "../components/select/Select";

export function useSettlementMethods() {
  const [methods, setMethods] = useState<SelectOption[]>([]);
  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    apiGet<{ settlementMethods: SelectOption[] }>("/dashboard-settings")
      .then(response => {
        if (!active) return;
        const options = response.settlementMethods;
        if (!Array.isArray(options) || !options.length || options.some(option => !option.value || !option.label)) {
          throw new Error("روش‌های تسویه از سرور دریافت نشدند.");
        }
        setMethods(options);
        setMethod(current => options.some(option => option.value === current)
          ? current : options.find(option => option.value === "cash")?.value || options[0].value);
      })
      .catch(reason => {
        if (!active) return;
        setMethods([]); setMethod("");
        setError(reason instanceof Error ? reason.message : "دریافت روش‌های تسویه ناموفق بود.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [retry]);

  return {
    methods, method, setMethod, loading, error,
    remainderMethods: methods.filter(option => option.value === "cash" || option.value === "check"),
    reload: () => setRetry(value => value + 1),
  };
}
