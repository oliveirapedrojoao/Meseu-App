import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useApp } from "../state/AppState";
import { api } from "../api";
import { RunnableCode } from "../components/RunnableCode";

const PRINCIPLES = [
  ["Aprender fazendo", "Cada conceito está ligado a uma atividade prática, executada no navegador."],
  ["Contextualização", "Os exemplos vêm da sociologia, história, antropologia, ciência política, comunicação…"],
  ["Progressão gradual", "Dos conceitos mais simples às ferramentas de análise, sem saltos."],
  ["Aprendizagem por projetos", "Pequenos projetos de investigação com dados, passos e reflexão."],
  ["Experimentação", "Escreve, executa, erra e corrige — num ambiente seguro."],
  ["Pensamento crítico", "Limites, pressupostos e implicações éticas dos métodos computacionais."],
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

export default function Landing() {
  const { user, loading, setUser } = useApp();
  const nav = useNavigate();
  const [demoErr, setDemoErr] = useState("");
  if (!loading && user) return <Navigate to="/painel" replace />;

  const demo = async () => {
    try {
      const { user } = await api.login("demo@humancode.app", "humancode");
      setUser(user);
      nav("/painel");
    } catch (e) {
      setDemoErr((e as Error).message);
    }
  };

  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Literacia computacional para as Ciências Sociais e Humanidades</p>
          <h1>
            Learn to code.
            <br />
            <em>Learn to investigate differently.</em>
          </h1>
          <p className="hero-lead">
            Aprende a programar a partir dos problemas, perguntas e métodos das Ciências Sociais e Humanidades.
            Python para analisar entrevistas, dados para estudar desigualdades, código como ferramenta de pensamento — sem
            perder de vista a interpretação e a crítica.
          </p>
          <div className="hero-actions">
            <Link to="/registar" className="btn btn-primary btn-large">Começar gratuitamente</Link>
            <button className="btn btn-secondary btn-large" onClick={demo}>Explorar a conta de demonstração</button>
          </div>
          {demoErr && <p className="form-error">{demoErr}</p>}
          <p className="hero-note">Sem conhecimentos prévios de programação. Sem matemática assustadora.</p>
        </div>
        <div className="hero-demo" aria-label="Exemplo interativo">
          <p className="demo-label">Experimenta já — este código corre no teu navegador</p>
          <RunnableCode initialCode={DEMO} minHeight="200px" />
        </div>
      </section>

      <section className="section diffs">
        <h2 className="section-title">Três ideias que nos distinguem</h2>
        <div className="grid-3">
          <article className="card diff">
            <span className="diff-num">01</span>
            <h3>Começar pela pergunta, não pela linguagem</h3>
            <p>Escreves “quero analisar 200 entrevistas sobre habitação” e a plataforma sugere o percurso, as ferramentas e os conhecimentos necessários.</p>
            <Link to="/investigar">Experimentar →</Link>
          </article>
          <article className="card diff">
            <span className="diff-num">02</span>
            <h3>Programar com dados das Humanidades</h3>
            <p>Em vez de exercícios abstratos, trabalhas com entrevistas, discursos políticos, arquivos, inquéritos e documentos históricos.</p>
          </article>
          <article className="card diff">
            <span className="diff-num">03</span>
            <h3>Programação com reflexão metodológica</h3>
            <p>Não perguntamos só “o código funciona?”. Perguntamos: o que significa este resultado? Que pressupostos tem o método? Que limitações existem?</p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Como se aprende aqui</h2>
        <div className="triad">
          <div className="triad-item"><span className="triad-k">A</span><h3>Aprender</h3><p>Conceitos explicados com exemplos de investigação, animações passo a passo e notas metodológicas.</p></div>
          <div className="triad-item"><span className="triad-k">B</span><h3>Experimentar</h3><p>Um editor de código integrado para executar exemplos e alterar parâmetros.</p></div>
          <div className="triad-item"><span className="triad-k">C</span><h3>Aplicar</h3><p>Desafios e projetos com dados reais, verificação automática e reflexão crítica.</p></div>
        </div>
      </section>

      <section className="section principles">
        <h2 className="section-title">Seis princípios pedagógicos</h2>
        <div className="grid-3">
          {PRINCIPLES.map(([t, d], i) => (
            <div key={t} className="principle">
              <span className="principle-n">{i + 1}</span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section audience">
        <h2 className="section-title">Para quem</h2>
        <p className="audience-list">
          Estudantes universitários · Sociólogos, antropólogos e cientistas políticos · Historiadores e filósofos ·
          Jornalistas e profissionais da comunicação · Professores e educadores · Museus, bibliotecas e arquivos ·
          Investigadores qualitativos e quantitativos · Organizações culturais e do terceiro setor
        </p>
        <p className="tagline">Formar utilizadores críticos e criativos das tecnologias computacionais — e não simplesmente programadores.</p>
        <Link to="/registar" className="btn btn-primary btn-large">Criar conta</Link>
      </section>
    </div>
  );
}
