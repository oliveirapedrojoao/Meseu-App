import { Icon } from "../game/ui";
import { toast, useGame } from "../game/useGame";
import { computeAchievements } from "../lib/progress";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { dailyQuests, dayRecord, FREEZE_COST, lastDays, longestStreak, MAX_FREEZES, MAX_HEARTS, REFILL_COST, streak } from "../../shared/game";

const LETTERS = ["D", "S", "T", "Q", "Q", "S", "S"];
const weekday = (key: string) => new Date(`${key}T12:00:00`).getDay();

export default function Quests() {
  const { progress, courses, projects, user } = useApp();
  const { state, hearts, buyFreeze, canFreeze, refill, canRefill } = useGame();
  useTutorPageContext({ where: "Missões" }, []);
  const today = dayRecord(progress);
  const s = streak(progress);
  const best = longestStreak(progress);
  const days = lastDays(progress, 35);
  const week = lastDays(progress, 14);
  const [prev, cur] = [week.slice(0, 7), week.slice(7)].map((w) => w.reduce((n, d) => n + d.xp, 0));
  const top = Math.max(...week.slice(7).map((d) => d.xp), state.goal);
  const achievements = computeAchievements(progress, courses, projects, user);

  return (
    <div className="page narrow quests">
      <header className="page-head">
        <p className="eyebrow">Missões</p>
        <h1>{s.days > 0 ? `${s.days} ${s.days === 1 ? "dia seguido" : "dias seguidos"}` : "Começa hoje a tua série"}</h1>
        <p className="muted">
          {s.doneToday ? "Hoje já está feito." : s.days > 0 ? "Faz uma lição ou uma prática hoje para não a perderes." : "Basta uma lição por dia."}
          {best > s.days && ` O teu recorde é de ${best} dias.`}
        </p>
      </header>

      <section aria-labelledby="q-t">
        <h2 id="q-t">Missões de hoje</h2>
        <ul className="quest-list">
          {dailyQuests().map((q) => {
            const v = Math.min(q.target, today[q.metric]);
            return (
              <li key={q.id} className={v >= q.target ? "done" : ""}>
                <div className="quest-row"><strong>{q.label}</strong><span><Icon name="cristal" size={15} solid /> {q.gems}</span></div>
                <div className="goal-bar" role="progressbar" aria-label={q.label} aria-valuemin={0} aria-valuemax={q.target} aria-valuenow={v}><span style={{ width: `${(100 * v) / q.target}%` }} /></div>
                <span className="small muted">{v >= q.target ? "Cumprida" : `${v} de ${q.target}`}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="w-t">
        <h2 id="w-t">Esta semana</h2>
        <p className="muted small">{cur} XP nos últimos 7 dias{prev > 0 ? `, ${cur >= prev ? "mais" : "menos"} ${Math.abs(cur - prev)} do que nos 7 anteriores` : ""}. Só te comparas contigo.</p>
        <ol className="week">
          {week.slice(7).map((d) => (
            <li key={d.key}>
              <span className="week-v">{d.xp || ""}</span>
              <span className={`week-b ${d.xp >= state.goal ? "full" : ""}`} style={{ height: `${Math.max(2, (100 * d.xp) / top)}px` }} />
              <span aria-hidden>{LETTERS[weekday(d.key)]}</span>
              <span className="sr-only">{d.key}: {d.xp} XP</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="c-t">
        <h2 id="c-t">Últimas cinco semanas</h2>
        <div className="cal" role="img" aria-label={`${days.filter((d) => d.xp > 0).length} dias ativos nos últimos 35`}>
          {days.map((d) => <span key={d.key} title={`${d.key}: ${d.frozen ? "série protegida" : `${d.xp} XP`}`} className={d.frozen ? "ice" : d.xp >= state.goal ? "full" : d.xp > 0 ? "some" : ""} />)}
        </div>
        <p className="cal-key small muted"><i className="some" /> atividade <i className="full" /> objetivo cumprido <i className="ice" /> série protegida</p>
      </section>

      <section aria-labelledby="s-t">
        <h2 id="s-t">Usar cristais</h2>
        <p className="muted small">Tens {state.gems} cristais. Ganham-se em missões e provas; não se compram com dinheiro.</p>
        <ul className="shop">
          <li>
            <Icon name="escudo" size={30} />
            <div><strong>Proteção da série</strong><p className="small muted">Guarda a série se falhares um dia. Tens {state.freezes} de {MAX_FREEZES}.</p></div>
            <button className="btn btn-primary btn-small" disabled={!canFreeze} onClick={() => { buyFreeze(); toast("Proteção guardada"); }}>{state.freezes >= MAX_FREEZES ? "Completo" : `${FREEZE_COST} cristais`}</button>
          </li>
          <li>
            <Icon name="vida" size={30} solid />
            <div><strong>Encher as vidas</strong><p className="small muted">{state.calm ? "O modo calmo está ligado: não precisas." : `Tens ${hearts} de ${MAX_HEARTS}.`}</p></div>
            <button className="btn btn-primary btn-small" disabled={!canRefill} onClick={() => { refill(); toast("Vidas completas"); }}>{!state.calm && hearts >= MAX_HEARTS ? "Completo" : `${REFILL_COST} cristais`}</button>
          </li>
        </ul>
      </section>

      <section aria-labelledby="a-t">
        <h2 id="a-t">Conquistas · {achievements.filter((a) => a.earned).length}/{achievements.length}</h2>
        <ul className="achievements">
          {achievements.map((a) => (
            <li key={a.id} className={a.earned ? "earned" : ""}>
              <span className="ach-icon" aria-hidden>{a.earned ? "◆" : "◇"}</span>
              <div><strong>{a.title}</strong><p className="small muted">{a.description}</p></div>
              <span className="sr-only">{a.earned ? "obtida" : "por obter"}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
