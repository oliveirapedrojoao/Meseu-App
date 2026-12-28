// Arranque: uma pergunta por ecrã e, no fim, a primeira lição.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { Glifo } from "../game/Glifo";
import { Icon } from "../game/ui";
import { useGame } from "../game/useGame";
import { useApp } from "../state/AppState";
import type { Profile } from "../types";
import { GOALS } from "../../shared/game";

const AREAS = ["Sociologia", "Antropologia", "História", "Ciência Política", "Filosofia", "Comunicação", "Educação", "Artes", "Geografia", "Economia", "Psicologia", "Literatura", "Outra"];
const INTERESTS = [
  { id: "texto", label: "Textos, entrevistas, discursos" },
  { id: "inqueritos", label: "Inquéritos e estatísticas" },
  { id: "arquivos", label: "Arquivos e coleções" },
  { id: "mapas", label: "Mapas e território" },
  { id: "redes", label: "Redes e relações" },
  { id: "web", label: "Páginas web e redes sociais" },
  { id: "ia", label: "Inteligência artificial" },
  { id: "narrativas", label: "Narrativas digitais" },
];
const EXPERIENCE: [NonNullable<Profile["experience"]>, string, string][] = [
  ["none", "Nunca programei", "Começamos do princípio."],
  ["tools", "Uso Excel, SPSS ou NVivo", "Já pensas em dados."],
  ["some", "Já experimentei programar", "Podes saltar o que souberes."],
];

export default function Onboarding() {
  const { user, setUser, courses } = useApp();
  const { state, patch } = useGame();
  const nav = useNavigate();
  const again = Boolean(user?.profile.onboarded);
  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState<string[]>(user?.profile.interests ?? []);
  const [area, setArea] = useState(user?.profile.area ?? "");
  const [experience, setExperience] = useState<Profile["experience"]>(user?.profile.experience);
  const [goal, setGoal] = useState(state.goal);
  const [start, setStart] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const basics = "pensamento-computacional";
  const starts: [string, string, string][] = [
    [basics, "Do princípio", "Unidade 1: pensar por passos, sem pressa."],
    ["python-csh", "Já conheço as bases", "Unidade 2: Python com dados de investigação."],
    ["recolha-dados-digitais", "Já trabalho com Python", `Unidade ${courses.findIndex((c) => c.id === "recolha-dados-digitais") + 1}: recolher dados de APIs e páginas web.`],
  ];
  const chosen = start || (experience === "some" ? "python-csh" : basics);
  const screens = [
    { say: "O que gostavas de estudar com código?", ok: interests.length > 0 },
    { say: "Qual é a tua área?", ok: Boolean(area) },
    { say: "Já escreveste código?", ok: Boolean(experience) },
    { say: "Quanto queres aprender por dia?", ok: true },
    { say: "Por onde começamos?", ok: true },
  ];
  const last = step === screens.length - 1;

  const finish = async () => {
    setBusy(true);
    setError("");
    try {
      const { user: u } = await api.updateProfile({
        profile: { onboarded: true, area, experience, interests, recommendedStart: chosen, level: experience === "some" ? "Exploração" : "Iniciação" },
      });
      await patch({ goal, course: chosen });
      setUser(u);
      const first = courses.find((c) => c.id === chosen)?.lessons[0];
      nav(again || !first ? "/aprender" : `/jogar/${chosen}/${first.id}`, { replace: true });
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  return (
    <div className="play onb">
      <header className="play-head">
        {step > 0 || again ? (
          <button className="play-close" aria-label="Voltar" onClick={() => (step > 0 ? setStep(step - 1) : nav("/perfil"))}><Icon name="fechar" /></button>
        ) : <span />}
        <div className="play-bar" role="progressbar" aria-label="Perguntas iniciais" aria-valuemin={0} aria-valuemax={screens.length} aria-valuenow={step + 1}>
          <span style={{ width: `${(100 * (step + 1)) / screens.length}%` }} />
        </div>
        <span />
      </header>
      <main className="play-body">
        <div className="play-col" key={step}>
          <div className="say"><Glifo size={92} mood={step === 4 ? "festa" : "feliz"} /><h1>{screens[step].say}</h1></div>
          {step === 0 && (
            <>
              <p className="muted">Escolhe um ou mais.</p>
              <div className="opts">
                {INTERESTS.map((i) => {
                  const on = interests.includes(i.id);
                  return <button key={i.id} type="button" aria-pressed={on} className={`opt ${on ? "sel" : ""}`} onClick={() => setInterests(on ? interests.filter((x) => x !== i.id) : [...interests, i.id])}>{i.label}</button>;
                })}
              </div>
            </>
          )}
          {step === 1 && (
            <div className="chips" role="radiogroup" aria-label="Área">
              {AREAS.map((a) => <button key={a} type="button" role="radio" aria-checked={area === a} className={`opt ${area === a ? "sel" : ""}`} onClick={() => setArea(a)}>{a}</button>)}
            </div>
          )}
          {step === 2 && <Pick label="Experiência" items={EXPERIENCE} value={experience ?? ""} set={(v) => setExperience(v as Profile["experience"])} />}
          {step === 3 && <Pick label="Objetivo diário" items={GOALS.map((g) => [String(g.xp), g.label, `${g.text} · ${g.xp} XP`])} value={String(goal)} set={(v) => setGoal(Number(v))} />}
          {step === 4 && <Pick label="Ponto de partida" items={starts} value={chosen} set={setStart} />}
          {error && <p className="form-error" role="alert">{error}</p>}
        </div>
      </main>
      <footer className="play-foot">
        <div className="play-foot-in">
          <div className="play-fb" />
          <button className="btn play-go" disabled={!screens[step].ok || busy} onClick={() => (last ? finish() : setStep(step + 1))}>
            {last ? (again ? "Guardar" : "Começar a primeira lição") : "Continuar"}
          </button>
        </div>
      </footer>
    </div>
  );
}

function Pick({ label, items, value, set }: { label: string; items: [string, string, string][]; value: string; set: (v: string) => void }) {
  return (
    <div className="opts" role="radiogroup" aria-label={label}>
      {items.map(([id, t, d]) => (
        <button key={id} type="button" role="radio" aria-checked={value === id} className={`opt opt-2l ${value === id ? "sel" : ""}`} onClick={() => set(id)}>
          <strong>{t}</strong><span>{d}</span>
        </button>
      ))}
    </div>
  );
}
