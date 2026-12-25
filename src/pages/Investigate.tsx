import { ResearchBox } from "../components/ResearchBox";
import { useTutorPageContext } from "../state/Tutor";
import { useApp } from "../state/AppState";

export default function Investigate() {
  useTutorPageContext({ where: "O que gostarias de investigar?" }, []);
  const { user } = useApp();
  return (
    <div className="page investigate">
      <header className="page-head">
        <p className="eyebrow">Começar pela pergunta</p>
        <h1>Da pergunta de investigação ao percurso de aprendizagem</h1>
        <p className="lead">
          Descreve o que queres estudar — o fenómeno, o tipo de material, a escala. Identificamos abordagens
          computacionais adequadas, as linguagens e ferramentas, os passos e os cuidados metodológicos.
        </p>
      </header>
      <ResearchBox initial={user?.profile.goal ?? ""} />
    </div>
  );
}
