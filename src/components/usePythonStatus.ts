import { useEffect, useState } from "react";
import { runnerFor } from "../py/runner";
import type { Runtime } from "../types";

/** Estado do ambiente de execução (a carregar, pronto, erro) para uma linguagem. */
export function usePythonStatus(warm = false, runtime: Runtime = "python") {
  const [state, setState] = useState<{ status: string; text?: string }>({ status: "idle" });
  useEffect(() => {
    const runner = runnerFor(runtime);
    const unsub = runner.subscribe((status, text) => setState({ status, text }));
    if (warm) runner.warmup().catch(() => undefined);
    return unsub;
  }, [warm, runtime]);
  return state;
}
