import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { api } from "../api";
import type { Catalog, CourseMeta, ProjectMeta, ProgressMap, User } from "../types";

interface AppState {
  user: User | null;
  loading: boolean;
  aiEnabled: boolean;
  progress: ProgressMap;
  courses: CourseMeta[];
  projects: ProjectMeta[];
  catalog: Catalog | null;
  setUser: (u: User | null) => void;
  refreshProgress: () => Promise<void>;
  saveProgress: (kind: string, key: string, data: Record<string, unknown>) => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [aiEnabled, setAiEnabled] = useState(false);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [courses, setCourses] = useState<CourseMeta[]>([]);
  const [projects, setProjects] = useState<ProjectMeta[]>([]);
  const [catalog, setCatalog] = useState<Catalog | null>(null);

  const refreshProgress = useCallback(async () => {
    try {
      setProgress(await api.progress());
    } catch {
      setProgress({});
    }
  }, []);

  useEffect(() => {
    (async () => {
      const [me, cfg, cs, ps, cat] = await Promise.allSettled([
        api.me(),
        api.config(),
        api.courses(),
        api.projects(),
        api.catalog(),
      ]);
      if (cfg.status === "fulfilled") setAiEnabled(cfg.value.aiEnabled);
      if (cs.status === "fulfilled") setCourses(cs.value);
      if (ps.status === "fulfilled") setProjects(ps.value);
      if (cat.status === "fulfilled") setCatalog(cat.value);
      if (me.status === "fulfilled" && me.value.user) {
        setUserState(me.value.user);
        await refreshProgress();
      }
      setLoading(false);
    })();
  }, [refreshProgress]);

  const setUser = useCallback(
    (u: User | null) => {
      setUserState(u);
      if (u) refreshProgress();
      else setProgress({});
    },
    [refreshProgress]
  );

  const lastSave = useRef(new Map<string, number>());
  const saveProgress = useCallback(async (kind: string, key: string, data: Record<string, unknown>) => {
    // Atualização otimista; o servidor faz merge dos dados.
    setProgress((p) => ({ ...p, [kind]: { ...(p[kind] ?? {}), [key]: { ...(p[kind]?.[key] ?? {}), ...data } } }));
    const id = `${kind}|${key}`;
    const n = (lastSave.current.get(id) ?? 0) + 1;
    lastSave.current.set(id, n);
    try {
      const saved = await api.saveProgress(kind, key, data);
      // Uma resposta atrasada não pode desfazer uma alteração mais recente do mesmo registo.
      if (lastSave.current.get(id) === n) setProgress((p) => ({ ...p, [kind]: { ...(p[kind] ?? {}), [key]: saved.data } }));
    } catch (e) {
      console.warn("Falha ao guardar progresso", e);
    }
  }, []);

  const logout = useCallback(async () => {
    await api.logout().catch(() => undefined);
    setUserState(null);
    setProgress({});
  }, []);

  const deleteAccount = useCallback(async () => {
    await api.deleteAccount();
    setUserState(null);
    setProgress({});
  }, []);

  const value = useMemo(
    () => ({ user, loading, aiEnabled, progress, courses, projects, catalog, setUser, refreshProgress, saveProgress, logout, deleteAccount }),
    [user, loading, aiEnabled, progress, courses, projects, catalog, setUser, refreshProgress, saveProgress, logout, deleteAccount]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp fora do AppStateProvider");
  return v;
}
