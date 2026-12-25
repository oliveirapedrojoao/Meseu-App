import { useEffect, useState } from "react";
import { python } from "../py/runner";

export function usePythonStatus(warm = false) {
  const [state, setState] = useState<{ status: string; text?: string }>({ status: "idle" });
  useEffect(() => {
    const unsub = python.subscribe((status, text) => setState({ status, text }));
    if (warm) python.warmup().catch(() => undefined);
    return unsub;
  }, [warm]);
  return state;
}
