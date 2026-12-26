import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { Icon } from "../game/ui";
import { useGame, useNow } from "../game/useGame";
import { isLessonDone } from "../lib/progress";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import type { Challenge } from "../types";
import { BASE_XP, currentHearts, dueSteps, MAX_HEARTS, mistakeSteps } from "../../shared/game";

export default function Practice() {
  const { progress, courses } = useApp();
  const { state } = useGame();
  const now = useNow();
  useTutorPageContext({ where: "Praticar" }, []);
  const [ch, setCh] = useState<{ date: string; daily: Challenge | null } | null>(null);
  useEffect(() => {
    api.challenges().then(setCh).catch(() => undefined);
  }, []);
  const mistakes = mistakeSteps(progress).length;
  const due = dueSteps(progress).length;
  const learned = courses.some((c) => c.lessons.some((l) => isLessonDone(progress, c.id, l.id)));
  const h = currentHearts(state, now);
  const daily = ch?.daily;
  const dailyDone = Boolean(daily && progress.challenge?.[`${ch!.date}:${daily.id}`]?.passed);

  return (
    <div className="page narrow">
      <header className="page-head">
        <p className="eyebrow">Praticar</p>
        <h1>Voltar atrás é avançar</h1>
      </header>
      <section className="hearts-box" aria-label="Vidas">
        <div className="hearts-row" role="img" aria-label={state.calm ? "Modo calmo: sem limite de vidas" : `${h.hearts} de ${MAX_HEARTS} vidas`}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => <Icon key={i} name="vida" size={28} solid={i < h.hearts} />)}
        </div>
        <p>
          {state.calm
            ? "Modo calmo ligado: aprendes sem limite de vidas."
            : h.hearts >= MAX_HEARTS
              ? "Tens as vidas todas."
              : `Próxima vida em ${Math.max(1, Math.ceil(h.nextInMs / 60_000))} min. Cada sessão de prática dá-te uma.`}
        </p>
      </section>

      <ul className="prac">
        <Item to="/praticar/sessao?modo=erros" title="Os teus erros" text={mistakes ? `${mistakes} ${mistakes === 1 ? "exercício por acertar" : "exercícios por acertar"}` : "Nenhum erro por rever. Bom trabalho!"} off={!mistakes} hot />
        <Item to="/praticar/sessao?modo=revisao" title="Revisão do dia" text={due ? `${due} ${due === 1 ? "exercício" : "exercícios"} no momento certo para rever` : "Nada para rever hoje: volta amanhã."} off={!due} />
        <Item to="/praticar/sessao?modo=misto" title="Treino misto" text={learned ? "12 exercícios das lições que já fizeste" : "Disponível depois da tua primeira lição."} off={!learned} />
        <Item to="/desafio" title="Desafio do dia" text={daily ? (dailyDone ? "Resolvido hoje" : `${daily.title} · escreve código a sério (+${BASE_XP.code} XP)`) : "A carregar…"} off={false} />
        <Item to="/laboratorio" title="Laboratório" text="Um editor livre de Python, SQL, XML e JavaScript, com dados para experimentar" off={false} />
      </ul>
      <p className="muted small">
        A revisão é espaçada: um exercício certo volta ao fim de 1, 3, 7, 16 e 35 dias; um errado volta logo.
      </p>
    </div>
  );
}

function Item({ to, title, text, off, hot }: { to: string; title: string; text: string; off: boolean; hot?: boolean }) {
  const inner = (
    <>
      <span className="prac-t">{title}</span>
      <span className="prac-d">{text}</span>
      {!off && <span className="prac-a" aria-hidden>→</span>}
    </>
  );
  return <li className={`${off ? "off" : ""} ${hot && !off ? "hot" : ""}`}>{off ? <div>{inner}</div> : <Link to={to}>{inner}</Link>}</li>;
}
