import type { Bibliography, BibliographyEntry, Deepening } from "../shared/academic";
import type { Catalog, Challenge, Course, CourseMeta, Project, ProjectMeta, ProgressMap, Recommendation, User } from "./types";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

import { STATIC } from "./lib/mode";

// Na versão estática (--mode artifact) e na app móvel (--mode app) a API corre no próprio dispositivo.
const loadStatic = () => import("./static/backend");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (STATIC) {
    const { staticApi } = await loadStatic();
    const r = await staticApi(init?.method ?? "GET", path, init?.body ? JSON.parse(String(init.body)) : {});
    if (r.status >= 400) throw new ApiError(r.status, (r.body as { error?: string })?.error ?? `Erro ${r.status}`);
    return r.body as T;
  }
  const res = await fetch(`/api${path}`, {
    credentials: "same-origin",
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  const isJson = res.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await res.json() : null;
  if (!res.ok) throw new ApiError(res.status, body?.error ?? `Erro ${res.status}`);
  return body as T;
}

const post = <T>(path: string, data: unknown) => request<T>(path, { method: "POST", body: JSON.stringify(data) });

export const api = {
  config: () => request<{ aiEnabled: boolean }>("/config"),
  me: () => request<{ user: User | null }>("/auth/me"),
  login: (email: string, password: string) => post<{ user: User }>("/auth/login", { email, password }),
  register: (name: string, email: string, password: string) =>
    post<{ user: User }>("/auth/register", { name, email, password }),
  guest: () => post<{ user: User }>("/auth/guest", {}),
  logout: () => post<{ ok: true }>("/auth/logout", {}),
  deleteAccount: () => request<{ ok: true }>("/auth/account", { method: "DELETE" }),
  updateProfile: (data: { name?: string; profile?: Partial<User["profile"]> }) =>
    request<{ user: User }>("/profile", { method: "PUT", body: JSON.stringify(data) }),
  catalog: () => request<Catalog>("/catalog"),
  courses: () => request<CourseMeta[]>("/courses"),
  course: (id: string) => request<Course>(`/courses/${encodeURIComponent(id)}`),
  deepening: (id: string) =>
    request<{ lessons: Record<string, Deepening>; refs: Bibliography }>(`/courses/${encodeURIComponent(id)}/aprofundar`),
  bibliography: () => request<BibliographyEntry[]>("/bibliography"),
  projects: () => request<ProjectMeta[]>("/projects"),
  project: (id: string) => request<Project>(`/projects/${encodeURIComponent(id)}`),
  challenges: () =>
    request<{ date: string; week: string; daily: Challenge | null; weekly: Challenge | null }>("/challenges/today"),
  progress: () => request<ProgressMap>("/progress"),
  saveProgress: (kind: string, key: string, data: Record<string, unknown>) =>
    post<{ kind: string; key: string; data: Record<string, unknown> }>("/progress", { kind, key, data }),
  recommend: (question: string) => post<Recommendation>("/recommend", { question }),
};

/** Lê um stream SSE do tutor, chamando onDelta para cada fragmento de texto. */
export async function streamTutor(
  body: unknown,
  onDelta: (text: string) => void,
  onMeta: (meta: { offline: boolean }) => void,
  signal?: AbortSignal
) {
  if (STATIC) {
    const { staticTutor } = await loadStatic();
    try {
      return await staticTutor(body as Parameters<typeof staticTutor>[0], onDelta, onMeta, signal);
    } catch (e) {
      throw new ApiError((e as { status?: number }).status ?? 500, (e as Error).message);
    }
  }
  const res = await fetch("/api/tutor", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok || !res.body) {
    let msg = `Erro ${res.status}`;
    try {
      msg = (await res.json()).error ?? msg;
    } catch {
      /* ignore */
    }
    throw new ApiError(res.status, msg);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let idx;
    while ((idx = buffer.indexOf("\n\n")) >= 0) {
      const chunk = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 2);
      const event = chunk.match(/^event: (.*)$/m)?.[1];
      const data = chunk.match(/^data: (.*)$/m)?.[1];
      if (!event || !data) continue;
      const parsed = JSON.parse(data);
      if (event === "delta") onDelta(parsed.text);
      else if (event === "meta") onMeta(parsed);
    }
  }
}
