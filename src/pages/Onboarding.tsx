import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { useApp } from "../state/AppState";

const AREAS = ["Sociologia", "Antropologia", "História", "Ciência Política", "Filosofia", "Ciências da Comunicação", "Educação", "Estudos Artísticos", "Geografia", "Economia", "Psicologia", "Estudos Literários", "Outra"];
const ROLES = ["Estudante de licenciatura", "Estudante de mestrado/doutoramento", "Investigador/a", "Professor/a", "Jornalista", "Profissional de museus, bibliotecas ou arquivos", "Profissional do terceiro setor / cultura", "Outro"];
const INTERESTS = [
  { id: "texto", label: "Textos, entrevistas, discursos" },
  { id: "inqueritos", label: "Inquéritos e estatísticas" },
  { id: "arquivos", label: "Arquivos e coleções" },
  { id: "mapas", label: "Mapas e território" },
  { id: "redes", label: "Redes e relações" },
  { id: "web", label: "Dados da web e redes sociais" },
  { id: "ia", label: "Inteligência artificial" },
  { id: "narrativas", label: "Narrativas digitais e visualização" },
];

const QUIZ = [
  {
    q: "Em programação, o que é uma variável?",
    options: ["Uma característica medida num inquérito", "Um nome que guarda um valor", "Um erro do programa"],
    correct: 1,
  },
  {
    q: 'O que mostra este código?\n\nx = 3\nx = x + 2\nprint(x)',
    options: ["3", "x + 2", "5"],
    correct: 2,
  },
  {
    q: "O que é um ficheiro CSV?",
    options: ["Uma tabela em texto simples, com colunas separadas por vírgulas", "Um tipo de imagem", "Um programa de estatística"],
    correct: 0,
  },
];

export default function Onboarding() {
  const { user, setUser } = useApp();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [area, setArea] = useState(user?.profile.area ?? "");
  const [role, setRole] = useState(user?.profile.role ?? "");
  const [experience, setExperience] = useState<"none" | "tools" | "some" | "">(user?.profile.experience ?? "");
  const [mathComfort, setMath] = useState(user?.profile.mathComfort ?? 3);
  const [interests, setInterests] = useState<string[]>(user?.profile.interests ?? []);
  const [goal, setGoal] = useState(user?.profile.goal ?? "");
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [saving, setSaving] = useState(false);

  const steps = ["Área", "Experiência", "Interesses", "Diagnóstico"];
  const canNext = [area && role, experience, interests.length > 0, answers.every((a) => a !== null)][step];

  const finish = async () => {
    setSaving(true);
    const score = answers.filter((a, i) => a === QUIZ[i].correct).length;
    const advanced = score === 3 && experience !== "none";
    const recommendedStart = advanced ? "python-csh" : "pensamento-computacional";
    const { user: u } = await api.updateProfile({
      profile: {
        onboarded: true,
        area,
        role,
        experience: experience || "none",
        mathComfort,
        interests,
        goal,
        diagnosticScore: score,
        recommendedStart,
        level: advanced ? "Exploração" : "Iniciação",
      },
    });
    setUser(u);
    nav("/painel?bemvindo=1");
  };

  return (
    <div className="onboarding">
      <div className="onb-card">
        <p className="eyebrow">Diagnóstico inicial · {step + 1} de {steps.length}</p>
        <ol className="onb-steps" aria-label="Passos">
          {steps.map((s, i) => <li key={s} className={i === step ? "active" : i < step ? "done" : ""}>{s}</li>)}
        </ol>

        {step === 0 && (
          <div className="onb-body">
            <h1>Qual é a tua área?</h1>
            <p className="muted">Usamos esta informação para escolher exemplos próximos do teu trabalho.</p>
            <label>Área disciplinar
              <select value={area} onChange={(e) => setArea(e.target.value)}>
                <option value="">Escolhe…</option>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
            <label>Situação profissional
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="">Escolhe…</option>
                {ROLES.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
          </div>
        )}

        {step === 1 && (
          <div className="onb-body">
            <h1>Que experiência tens?</h1>
            <div className="choice-list" role="radiogroup">
              {[
                ["none", "Nunca escrevi uma linha de código", "Perfeito: começamos do princípio."],
                ["tools", "Uso Excel, SPSS, NVivo ou ferramentas semelhantes", "Já pensas em dados — vamos dar-lhes mais poder."],
                ["some", "Já experimentei programar (um curso, um tutorial)", "Vamos consolidar e aplicar."],
              ].map(([id, t, d]) => (
                <button key={id} role="radio" aria-checked={experience === id} className={`choice ${experience === id ? "selected" : ""}`} onClick={() => setExperience(id as typeof experience)}>
                  <strong>{t}</strong><span>{d}</span>
                </button>
              ))}
            </div>
            <label className="range-label">
              Como te sentes perante a matemática?
              <input type="range" min={1} max={5} value={mathComfort} onChange={(e) => setMath(Number(e.target.value))} />
              <span className="range-scale"><span>Ansioso/a</span><span>Confortável</span></span>
            </label>
            {mathComfort <= 2 && <p className="reassure">Boa notícia: a maior parte da programação nas Ciências Sociais e Humanidades é organizar, limpar e descrever — não fazer contas difíceis. Vamos sempre explicar o que os números significam.</p>}
          </div>
        )}

        {step === 2 && (
          <div className="onb-body">
            <h1>Com que tipo de dados queres trabalhar?</h1>
            <p className="muted">Escolhe todos os que se aplicam.</p>
            <div className="check-grid">
              {INTERESTS.map((i) => (
                <label key={i.id} className={`check ${interests.includes(i.id) ? "selected" : ""}`}>
                  <input type="checkbox" checked={interests.includes(i.id)} onChange={(e) => setInterests(e.target.checked ? [...interests, i.id] : interests.filter((x) => x !== i.id))} />
                  {i.label}
                </label>
              ))}
            </div>
            <label>Há uma pergunta ou projeto concreto que te traz aqui? <span className="muted">(opcional)</span>
              <textarea value={goal} onChange={(e) => setGoal(e.target.value)} rows={3} placeholder="Ex.: analisar entrevistas a trabalhadores de plataformas" />
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="onb-body">
            <h1>Três perguntas rápidas</h1>
            <p className="muted">Não é um exame: serve apenas para sugerirmos o ponto de partida. “Não sei” é uma resposta perfeitamente válida.</p>
            {QUIZ.map((qq, qi) => (
              <fieldset key={qi} className="diag-q">
                <legend><pre className="diag-pre">{qq.q}</pre></legend>
                {[...qq.options, "Não sei"].map((o, oi) => {
                  const val = oi === qq.options.length ? -1 : oi;
                  return (
                    <label key={oi} className={`diag-opt ${answers[qi] === val ? "selected" : ""}`}>
                      <input type="radio" name={`q${qi}`} checked={answers[qi] === val} onChange={() => setAnswers(answers.map((a, i) => (i === qi ? val : a)))} />
                      {o}
                    </label>
                  );
                })}
              </fieldset>
            ))}
          </div>
        )}

        <div className="onb-actions">
          {step > 0 && <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>Voltar</button>}
          <span className="push-right" />
          {step < steps.length - 1 ? (
            <button className="btn btn-primary" disabled={!canNext} onClick={() => setStep(step + 1)}>Continuar</button>
          ) : (
            <button className="btn btn-primary" disabled={!canNext || saving} onClick={finish}>{saving ? "A guardar…" : "Ver o meu percurso"}</button>
          )}
        </div>
      </div>
    </div>
  );
}
