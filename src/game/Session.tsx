// Ecrã de sessão: um exercício de cada vez, vidas, sequência de respostas certas e resumo final.
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { answerText, type Step } from "../../shared/micro";
import { HEART_MINUTES, REFILL_COST } from "../../shared/game";
import { feel } from "./feel";
import { Glifo } from "./Glifo";
import { solvedCode, StepView, type Answer } from "./StepView";
import { Icon, Rich, RunInline, Sheet } from "./ui";
import { useGame, type SessionReward } from "./useGame";

export interface Outcome { mistakes: number; correct: number; combo: number; results: { id: string; correct: boolean }[] }
interface Props {
  steps: Step[];
  title: string;
  /** Vidas: só as lições novas as gastam. */
  useHearts?: boolean;
  /** Testes: sem repetição dos exercícios errados e com um máximo de erros. */
  maxMistakes?: number;
  onFinish: (o: Outcome) => SessionReward;
  /** Botões extra no ecrã final (ex.: desafio de código). */
  extra?: ReactNode;
  doneTitle?: string;
}

const PRAISE = ["Certo!", "Isso mesmo!", "Muito bem!", "Exato!"];

export function Session({ steps, title, useHearts, maxMistakes, onFinish, extra, doneTitle = "Lição completa!" }: Props) {
  const nav = useNavigate();
  const game = useGame();
  const [queue, setQueue] = useState(() => steps.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [checked, setChecked] = useState<Answer | null>(null);
  const [combo, setCombo] = useState(0);
  /** Exercícios já arrumados (cada um conta uma vez, mesmo que tenha sido repetido). */
  const [cleared, setCleared] = useState(0);
  const [quit, setQuit] = useState(false);
  const [reward, setReward] = useState<SessionReward | null>(null);
  const [failed, setFailed] = useState(false);
  const stats = useRef<Outcome>({ mistakes: 0, correct: 0, combo: 0, results: [] });
  const started = useRef(Date.now());
  const [seconds, setSeconds] = useState(0);
  const body = useRef<HTMLDivElement>(null);

  const step = steps[queue[pos]];
  const repeat = pos >= steps.length;
  const dead = Boolean(useHearts) && !game.state.calm && game.hearts <= 0 && !checked && !reward;

  const leave = useCallback(() => nav("/aprender", { replace: true }), [nav]);

  const check = useCallback(
    (a: Answer) => {
      const s = stats.current;
      setChecked(a);
      if (a.correct || maxMistakes !== undefined) setCleared((n) => n + 1);
      if (!repeat) s.results.push({ id: step.id, correct: a.correct });
      if (a.correct) {
        s.correct++;
        const c = combo + 1;
        setCombo(c);
        s.combo = Math.max(s.combo, c);
      } else {
        s.mistakes++;
        setCombo(0);
        if (useHearts) void game.miss();
        if (maxMistakes === undefined) setQueue((q) => [...q, q[pos]]);
      }
      feel(a.correct ? "certo" : "errado", game.state);
    },
    [combo, game, maxMistakes, pos, repeat, step, useHearts]
  );

  const next = useCallback(() => {
    if (maxMistakes !== undefined && stats.current.mistakes > maxMistakes) {
      setFailed(true);
      return;
    }
    if (step.kind === "learn") setCleared((n) => n + 1);
    setChecked(null);
    setAnswer(null);
    if (pos + 1 < queue.length) {
      setPos(pos + 1);
      return;
    }
    setSeconds(Math.round((Date.now() - started.current) / 1000));
    setReward(onFinish(stats.current));
    feel("fim", game.state);
  }, [game.state, maxMistakes, onFinish, pos, queue.length, step]);

  const learn = step?.kind === "learn";
  const act = useCallback(() => {
    if (checked || learn) next();
    else if (answer) check(answer);
  }, [answer, check, checked, learn, next]);

  // Enter avança, exceto quando o foco está noutro botão.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.repeat || quit || dead || reward || failed) return;
      const t = e.target as HTMLElement;
      if (t.closest(".play-foot, .run-inline, .play-close")) return;
      if (!checked && !answer && !learn) return;
      e.preventDefault();
      act();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [act, answer, checked, dead, failed, learn, quit, reward]);

  // Cada exercício começa no topo, com o enunciado lido pelos leitores de ecrã.
  useEffect(() => {
    body.current?.scrollTo(0, 0);
    if (pos > 0) body.current?.querySelector<HTMLElement>(".step-prompt")?.focus({ preventScroll: true });
  }, [pos]);

  if (reward)
    return <Finished reward={reward} outcome={stats.current} seconds={seconds} title={title} heading={doneTitle} extra={extra} onDone={leave} />;
  if (failed)
    return (
      <div className="play play-end">
        <Glifo mood="triste" size={150} />
        <h1>Ainda não foi desta</h1>
        <p>Passaste o limite de {maxMistakes} erros. Revê as lições e volta a tentar quando quiseres: não perdes nada.</p>
        <button className="btn btn-blue btn-large" onClick={leave}>Voltar ao percurso</button>
      </div>
    );

  const run = checked && solvedCode(step);
  return (
    <div className="play">
      <header className="play-head">
        <button className="play-close" aria-label="Sair da sessão" onClick={() => setQuit(true)}><Icon name="fechar" /></button>
        <div className="play-bar" role="progressbar" aria-label={title} aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={cleared}>
          <span style={{ width: `${(100 * cleared) / steps.length}%` }} />
        </div>
        {maxMistakes !== undefined ? (
          <span className="play-lives" aria-label={`Erros: ${stats.current.mistakes} de ${maxMistakes}`}><Icon name="fechar" size={16} /> {stats.current.mistakes}/{maxMistakes}</span>
        ) : useHearts && !game.state.calm ? (
          <span className="play-lives" aria-label={`${game.hearts} vidas`}><Icon name="vida" solid size={20} /> {game.hearts}</span>
        ) : (
          <span className="play-lives calm" aria-label="Sem limite de vidas"><Icon name="vida" size={20} /> ∞</span>
        )}
      </header>

      <main className="play-body" ref={body}>
        <div className="play-col" key={pos} data-step={step.id}>
          {repeat && !checked && <p className="step-again">Vamos rever um erro anterior</p>}
          <StepView step={step} onAnswer={setAnswer} onAutoCheck={check} locked={checked !== null} />
          {run && <RunInline code={run} step={step} />}
        </div>
      </main>

      <footer className={`play-foot ${checked ? (checked.correct ? "ok" : "ko") : ""}`}>
        <div className="play-foot-in">
          <div className="play-fb" role="status">
            {checked && (
              <>
                <p className="play-fb-t">
                  {checked.correct ? (combo >= 3 ? `${combo} seguidas!` : PRAISE[(pos + combo) % PRAISE.length]) : "Ainda não."}
                </p>
                {!checked.correct && checked.note && <p><Rich text={checked.note} /></p>}
                {!checked.correct && answerText(step) && (
                  <div className="play-sol"><span>{step.kind === "bug" ? `Linha ${step.line} corrigida` : "Resposta certa"}</span><pre>{answerText(step)}</pre></div>
                )}
                {step.explain && <p><Rich text={step.explain} /></p>}
              </>
            )}
          </div>
          <button className="btn play-go" disabled={!checked && !learn && !answer} onClick={act}>
            {checked || learn ? "Continuar" : "Verificar"}
          </button>
        </div>
      </footer>

      <Sheet open={quit} onClose={() => setQuit(false)} label="Sair da sessão">
        <Glifo mood="triste" size={92} />
        <h2>Sair agora?</h2>
        <p>Vais perder o progresso desta sessão.</p>
        <button className="btn btn-blue btn-block" onClick={() => setQuit(false)}>Continuar a aprender</button>
        <button className="btn btn-ghost btn-block" onClick={leave}>Sair</button>
      </Sheet>
      <Sheet open={dead} onClose={leave} label="Ficaste sem vidas">
        <Glifo mood="triste" size={92} />
        <h2>Ficaste sem vidas</h2>
        <p>Recuperas uma a cada {HEART_MINUTES} minutos, ou já, com uma sessão de prática. Se preferires aprender sem limites, liga o modo calmo.</p>
        {game.canRefill && <button className="btn btn-blue btn-block" onClick={() => game.refill()}>Encher por {REFILL_COST} cristais</button>}
        <button className="btn btn-primary btn-block" onClick={() => nav("/praticar", { replace: true })}>Praticar para ganhar vidas</button>
        <button className="btn btn-secondary btn-block" onClick={() => game.patch({ calm: true })}>Ligar o modo calmo</button>
        <button className="btn btn-ghost btn-block" onClick={leave}>Voltar ao percurso</button>
      </Sheet>
    </div>
  );
}

function Finished({ reward, outcome, seconds, title, heading, extra, onDone }: { reward: SessionReward; outcome: Outcome; seconds: number; title: string; heading: string; extra?: ReactNode; onDone: () => void }) {
  const pct = Math.round((100 * outcome.correct) / Math.max(1, outcome.correct + outcome.mistakes));
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => h.current?.focus(), []);
  return (
    <div className="play play-end">
      <div className="confete" aria-hidden>{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
      <Glifo mood="festa" size={150} />
      <h1 ref={h} tabIndex={-1}>{outcome.mistakes === 0 ? "Sem um único erro!" : heading}</h1>
      <p className="muted">{title}</p>
      <dl className="end-stats">
        <div><dt>XP</dt><dd>+{reward.xp.total}</dd></div>
        <div><dt>Precisão</dt><dd>{pct}%</dd></div>
        <div><dt>Tempo</dt><dd>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</dd></div>
      </dl>
      <ul className="end-news">
        {(reward.xp.perfect > 0 || reward.xp.combo > 0) && (
          <li><Icon name="certo" /> Bónus: {[reward.xp.perfect && `${reward.xp.perfect} XP sem erros`, reward.xp.combo && `${reward.xp.combo} XP por ${outcome.combo} respostas seguidas`].filter(Boolean).join(" e ")}</li>
        )}
        {reward.streakGrew && <li className="hot"><Icon name="serie" solid /> {reward.streakDays === 1 ? "Começaste uma série: volta amanhã!" : `Série de ${reward.streakDays} dias`}</li>}
        {reward.goalReached && <li><Icon name="missoes" /> Objetivo diário cumprido</li>}
        {reward.levelUp && <li><Icon name="trofeu" /> Chegaste ao nível {reward.levelUp}</li>}
        {reward.quests.map((q) => <li key={q.id}><Icon name="cristal" solid /> Missão: {q.label.toLowerCase()} (+{q.gems})</li>)}
      </ul>
      <div className="end-actions">
        <button className="btn btn-blue btn-large" onClick={onDone}>Continuar</button>
        {extra}
      </div>
    </div>
  );
}
