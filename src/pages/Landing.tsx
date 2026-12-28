import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useApp } from "../state/AppState";
import { api } from "../api";
import { RunnableCode } from "../components/RunnableCode";
import { NATIVE_APP, STATIC } from "../lib/mode";
import { Glifo } from "../game/Glifo";
import { Icon } from "../game/ui";
import { IconBranch, IconVein, MeshWave, NetworkScan, PetalScan } from "../components/Specimen";

const PRINCIPLES = [
  ["Aprender fazendo", "Cada conceito está ligado a uma atividade prática, executada no navegador."],
  ["Contextualização", "Os exemplos vêm da sociologia, história, antropologia, ciência política, comunicação…"],
  ["Progressão gradual", "Dos conceitos mais simples às ferramentas de análise, sem saltos."],
  ["Aprendizagem por projetos", "Pequenos projetos de investigação com dados, passos e reflexão."],
  ["Experimentação", "Escreve, executa, erra e corrige — num ambiente seguro."],
  ["Pensamento crítico", "Limites, pressupostos e implicações éticas dos métodos computacionais."],
];

const AUDIENCE = [
  "Estudantes universitários",
  "Sociólogos, antropólogos e cientistas políticos",
  "Historiadores e filósofos",
  "Jornalistas e comunicação",
  "Professores e educadores",
  "Museus, bibliotecas e arquivos",
  "Investigadores qualitativos e quantitativos",
  "Organizações culturais e do terceiro setor",
];

const DEMO = `# Que temas aparecem nas respostas a um inquérito?
respostas = [
    "A renda leva metade do meu salário.",
    "O meu bairro mudou muito com o turismo.",
    "Perco duas horas por dia em transportes.",
    "O senhorio não renovou o contrato: alojamento local.",
]
temas = {"Custo": ["renda", "salário"], "Turismo": ["turismo", "alojamento local"],
         "Mobilidade": ["transportes", "comboio"]}

for r in respostas:
    encontrados = [t for t, ps in temas.items() if any(p in r.lower() for p in ps)]
    print(encontrados, "←", r)`;

const pad = (n: number) => String(n).padStart(2, "0");

export default function Landing() {
  const { user, loading, setUser, courses, projects } = useApp();
  const nav = useNavigate();
  const [demoErr, setDemoErr] = useState("");
  if (!loading && user) return <Navigate to="/aprender" replace />;

  const demo = async () => {
    try {
      const { user } = await api.login("demo@humancode.app", "humancode");
      setUser(user);
      nav("/aprender");
    } catch (e) {
      setDemoErr((e as Error).message);
    }
  };

  // Sem servidor, começa-se logo, com um perfil só deste dispositivo.
  const start = async () => {
    if (!STATIC) return nav("/registar");
    try {
      const { user } = await api.guest();
      setUser(user);
      nav(user.profile.onboarded ? "/aprender" : "/diagnostico");
    } catch (e) {
      setDemoErr((e as Error).message);
    }
  };

  if (NATIVE_APP)
    return (
      <div className="play play-end welcome">
        <Glifo size={170} mood="festa" />
        <h1>Programar, uma lição curta de cada vez</h1>
        <p>Python, SQL, XML e JavaScript com entrevistas, arquivos, mapas e textos.</p>
        {demoErr && <p className="form-error" role="alert">{demoErr}</p>}
        <div className="end-actions">
          <button className="btn btn-blue btn-large" onClick={start}>Começar agora</button>
          <Link to="/entrar" className="btn btn-secondary btn-large">Já tenho conta</Link>
          <button className="btn btn-ghost" onClick={demo}>Explorar a demonstração</button>
        </div>
      </div>
    );

  const first = courses[0];
  const lessons = courses.reduce((n, c) => n + c.lessons.length, 0);
  const exercises = courses.reduce((n, c) => n + c.lessons.reduce((m, l) => m + l.exerciseIds.length, 0), 0);
  const available = projects.filter((p) => (p as { status?: string }).status !== "catalog").length;

  return (
    <div className="landing">
      {/* ---------------- 01 · Espécime ---------------- */}
      <section className="sx sx-hero">
        <span className="cross c1" aria-hidden />
        <span className="cross c2" aria-hidden />
        <div className="sx-in hero-grid">
          <div className="hero-copy">
            <p className="corner-label">Literacia computacional · Ciências Sociais e Humanidades</p>
            <h1 className="mega">
              Humano,
              <br />
              recodificado.
            </h1>
            <p className="hero-sub">
              Aprende a programar em lições de cinco minutos, com os dados e as perguntas das Ciências Sociais e
              Humanidades.
            </p>
            <p className="mono-line">Learn to code. Learn to investigate differently.</p>
            <div className="hero-actions">
              <button className="btn btn-blue btn-large" onClick={start}>
                Começar agora <span aria-hidden>→</span>
              </button>
              <button className="btn btn-secondary btn-large" onClick={demo}>Explorar a demonstração</button>
            </div>
            {demoErr && <p className="form-error">{demoErr}</p>}

            <div className="specimen-data">
              <div className="spec-thumb">
                <MeshWave width={180} height={110} rows={18} seed={5} />
              </div>
              <div>
                <p className="mono-head"><i className="sq" aria-hidden /> Dados do espécime</p>
                <dl className="spec-table">
                  <dt>Tipo</dt><dd>Inquérito</dd>
                  <dt>Origem</dt><dd>Trabalho de campo</dd>
                  <dt>Escala</dt><dd>60 respostas</dd>
                  <dt>Estado</dt><dd>Ativo</dd>
                </dl>
              </div>
            </div>
          </div>

          <div className="hero-specimen">
            <div className="anno anno-top">
              <span>Espécime / Q-001</span>
              <span>Respostas abertas</span>
              <span>Sistema de codificação</span>
            </div>
            <div className="id-box">
              <p className="id-title">Human / Code <i className="sq" aria-hidden /></p>
              <p>/ Programação</p>
              <p>/ Métodos de investigação</p>
              <p>/ Reflexão crítica</p>
            </div>
            <div className="specimen-frame" aria-label="Exemplo interativo">
              <span className="node n1" aria-hidden />
              <span className="node n2" aria-hidden />
              <p className="demo-label">Experimenta já — este código corre no teu navegador</p>
              <RunnableCode initialCode={DEMO} minHeight="200px" />
            </div>
            <div className="anno anno-bottom">
              <span>Execução isolada</span>
              <span>Python · SQL · TEI · JS</span>
              <span>Sem instalar nada</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Como se aprende ---------------- */}
      <section className="sx how">
        <div className="sx-in">
          <div className="how-head">
            <Glifo size={132} />
            <h2 className="mega">Uma lição.<br />Todos os dias.</h2>
          </div>
          <ul className="how-grid">
            <li><Icon name="percurso" size={34} /><h3>Segue o percurso</h3><p>{courses.length} unidades e {lessons} lições, cada uma com exercícios de um minuto: prever, completar, ordenar, encontrar o erro.</p></li>
            <li><Icon name="codigo" size={34} /><h3>Executa código a sério</h3><p>O código dos exercícios corre no teu dispositivo. No fim da lição, escreves o teu.</p></li>
            <li><Icon name="praticar" size={34} /><h3>Revê no momento certo</h3><p>O que erras volta logo; o que acertas volta dias depois, antes de o esqueceres.</p></li>
            <li><Icon name="serie" size={34} /><h3>Mantém a série</h3><p>Missões, vidas e troféus ajudam-te a voltar. Se preferires calma, desliga as vidas.</p></li>
          </ul>
          <button className="btn btn-blue btn-large" onClick={start}>Fazer a primeira lição <span aria-hidden>→</span></button>
        </div>
      </section>

      {/* ---------------- 02 · Curso (HUD escuro) ---------------- */}
      <section className="sx sx-dark">
        <div className="sx-in">
          <div className="rule-head">
            <span className="cy">Curso / 01</span>
            <span className="rule" aria-hidden />
            <span className="slashes" aria-hidden>///</span>
          </div>
          <div className="dark-grid">
            <div className="dark-copy">
              <h2 className="wide-light">
                Pensamento
                <br />
                computacional
              </h2>
              <ul className="hud-tags">
                <li>{first ? `${first.lessons.length} módulos` : "8 módulos"}</li>
                <li>Aprender · Experimentar · Aplicar</li>
                <li className="on">Iniciação</li>
              </ul>
              <p>
                Pensar como programador sem deixar de pensar como cientista social: algoritmos, variáveis, condições,
                funções e estruturas de dados — cada módulo parte de uma pergunta de investigação.
              </p>
              <Link to="/cursos" className="cy-link">Ver os cursos <span aria-hidden>→</span></Link>
              <div className="detail">
                <div className="detail-img"><MeshWave width={120} height={90} rows={14} seed={9} gradient={["#2ee6e0", "#8a7dff"]} /></div>
                <p>
                  Detalhe
                  <br />
                  Algoritmo / instruções
                  <br />
                  Ambiguidade × 0
                </p>
              </div>
            </div>

            <div className="dark-visual">
              <span className="focus-box" aria-hidden />
              <PetalScan className="petals" />
            </div>

            <div className="hud-panel">
              <div className="hud-panel-in">
                <p className="hud-title">Projeto / Inquérito habitação <i className="sq" aria-hidden /></p>
                <div className="hud-wave"><MeshWave width={260} height={120} rows={20} seed={4} gradient={["#2ee6e0", "#8a7dff"]} /></div>
                <dl className="hud-table">
                  <dt>Entrada</dt><dd>Respostas abertas</dd>
                  <dt>Saída</dt><dd>Temas / gráficos</dd>
                  <dt>Ambiente</dt><dd>Interativo</dd>
                </dl>
                <div className="hud-bars" aria-hidden>{"|".repeat(22)}</div>
              </div>
            </div>
          </div>
          <div className="hud-stats">
            <div><span>Lições</span><b>{pad(lessons || 16)}</b></div>
            <div><span>Camadas</span><b>03</b></div>
            <div><span>Exercícios</span><b>{pad(exercises || 0)}</b></div>
            <div><span>Projetos</span><b>{pad(available || 1)}</b></div>
            <span className="hatch" aria-hidden />
          </div>
        </div>
      </section>

      {/* ---------------- 03 · Pergunta (azul) ---------------- */}
      <section className="sx sx-blue">
        <div className="sx-in">
          <div className="blue-head">
            <h2 className="mega blue">
              Começa pela
              <br />
              pergunta.
            </h2>
            <div className="blue-intro">
              <p className="mono-head"><i className="sq" aria-hidden /> Uma plataforma na interseção das ciências sociais, da tecnologia e da experiência humana.</p>
              <p>
                Escreves “quero analisar 200 entrevistas sobre habitação” e a HumanCode sugere o percurso, as
                ferramentas e os conhecimentos necessários. A linguagem vem depois — como meio, não como fim.
              </p>
              <Link to="/investigar" className="blue-link">O que gostarias de investigar? <span aria-hidden>→</span></Link>
            </div>
          </div>

          <div className="blue-grid">
            <div className="scan">
              <p className="scan-label">
                Scan / R-016
                <br />
                Rede de co-ocorrências
                <br />
                Estudo estrutural
              </p>
              <NetworkScan className="scan-svg" />
              <div className="scan-metrics">
                <div className="scan-mini"><MeshWave width={120} height={70} rows={12} seed={2} /></div>
                <p className="mono-head"><i className="sq" aria-hidden /> Métricas do conjunto</p>
                <dl className="spec-table">
                  <dt>Respostas</dt><dd>60</dd>
                  <dt>Variáveis</dt><dd>8</dd>
                  <dt>Regiões</dt><dd>6</dd>
                  <dt>Modo</dt><dd>Estrutura</dd>
                </dl>
              </div>
            </div>

            <div className="blue-side">
              <div className="blue-cards">
                <article className="bcard">
                  <MeshWave className="bcard-icon" width={120} height={80} rows={12} seed={8} />
                  <h3>Começar pela pergunta</h3>
                  <p>O problema de investigação define o percurso, as ferramentas e a linguagem.</p>
                  <Link to="/investigar" aria-label="Começar pela pergunta">→</Link>
                </article>
                <article className="bcard">
                  <IconVein className="bcard-icon" />
                  <h3>Dados das humanidades</h3>
                  <p>Entrevistas, discursos, arquivos e inquéritos em vez de exercícios abstratos.</p>
                  <Link to="/cursos" aria-label="Ver os cursos">→</Link>
                </article>
                <article className="bcard">
                  <IconBranch className="bcard-icon" />
                  <h3>Reflexão metodológica</h3>
                  <p>O que significa o resultado? Que pressupostos tem o método? Que limites existem?</p>
                  <Link to="/registar" aria-label="Criar conta">→</Link>
                </article>
              </div>
              <div className="cta-box">
                <div className="cta-in">
                  <p className="cta-title">
                    Vamos investigar
                    <br />
                    de outra forma.
                  </p>
                  <Link to="/registar" className="btn btn-blue">Criar conta <span aria-hidden>→</span></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 04 · Método ---------------- */}
      <section className="sx sx-index">
        <div className="sx-in">
          <div className="rule-head dark">
            <span>Método / 02</span>
            <span className="rule" aria-hidden />
            <span className="slashes" aria-hidden>///</span>
          </div>
          <div className="triad-x">
            {[
              ["A", "Aprender", "Conceitos explicados com exemplos de investigação, animações passo a passo e notas metodológicas."],
              ["B", "Experimentar", "Um editor de código integrado para executar exemplos e alterar parâmetros."],
              ["C", "Aplicar", "Desafios e projetos com dados, verificação automática e reflexão crítica."],
            ].map(([k, t, d]) => (
              <div key={k} className="triad-col">
                <span className="outline-letter" aria-hidden>{k}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <ol className="principle-rows">
            {PRINCIPLES.map(([t, d], i) => (
              <li key={t}>
                <span className="pr-n">P.{pad(i + 1)}</span>
                <span className="pr-t">{t}</span>
                <span className="pr-d">{d}</span>
              </li>
            ))}
          </ol>

          <div className="rule-head dark lang-head">
            <span>Cursos / {pad(courses.length)}</span>
            <span className="rule" aria-hidden />
            <span className="slashes" aria-hidden>///</span>
          </div>
          <div className="lang-grid">
            {courses.map((c, i) => (
              <Link key={c.id} to={user ? `/cursos/${c.id}` : "/cursos"} className="lang-card">
                <span className="lang-n">C.{pad(i + 1)}</span>
                <span className="lang-code">{c.language}</span>
                <h3>{c.title}</h3>
                <p>{c.lessons.length} lições · cerca de {c.hours} h · {c.level}</p>
                <span className="lang-arrow" aria-hidden>→</span>
              </Link>
            ))}
          </div>
          <p className="lang-source">
            Cursos de SQL, XML/TEI e JavaScript desenhados a partir do plano de estudos do Mestrado em Humanidades
            Digitais da Universidade do Minho (edição digital, arquivo digital, interfaces web, visualização de dados).
            Os cursos C.06 a C.{pad(courses.length)} cobrem {courses.reduce((n, c) => n + c.lessons.filter((l) => l.method).length, 0)} metodologias de
            investigação — do text mining e do OCR aos SIG históricos, às APIs, às redes e à regressão —, uma lição por
            metodologia. Os quatro últimos seguem as etapas do curso aberto{" "}
            <a href="https://github.com/gesiscss/css_methods_python" target="_blank" rel="noreferrer">Introduction to Computational Social Science methods with Python</a>,
            do GESIS.
          </p>
        </div>
        <div className="ticker" aria-label="Para quem">
          <div className="ticker-track">
            {[...AUDIENCE, ...AUDIENCE].map((a, i) => (
              <span key={i} aria-hidden={i >= AUDIENCE.length}>{a}</span>
            ))}
          </div>
        </div>
        <div className="sx-in closing">
          <p className="closing-text">Formar utilizadores críticos e criativos das tecnologias computacionais — e não simplesmente programadores.</p>
          <Link to="/registar" className="btn btn-primary btn-large">Criar conta <span aria-hidden>→</span></Link>
        </div>
      </section>
    </div>
  );
}
