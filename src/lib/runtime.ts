import type { RunSpec } from "../types";

/** Junta as definições de execução: curso → lição → bloco (a mais específica ganha). */
export function mergeSpec(...specs: (RunSpec | undefined | null)[]): RunSpec {
  const out: RunSpec = {};
  for (const s of specs) {
    if (!s) continue;
    if (s.runtime) out.runtime = s.runtime;
    if (s.database) out.database = s.database;
    if (s.document) out.document = s.document;
  }
  return out;
}

export const RUNTIME_LABEL = { python: "Python", javascript: "JavaScript", sql: "SQL", xml: "XML/TEI", xpath: "XPath" } as const;
