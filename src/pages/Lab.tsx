import { useCallback, useEffect, useState } from "react";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { RunnableCode } from "../components/RunnableCode";
import { usePythonStatus } from "../components/usePythonStatus";

const DEFAULT = `# Laboratório livre — experimenta à vontade.
# Ficheiros disponíveis em dados/:
#   inquerito_habitacao.csv, inquerito_bruto.csv,
#   discursos_parlamentares.csv, entrevistas_precariedade.txt
import csv
from collections import Counter
from humancode import grafico_barras, tabela

with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
    linhas = list(csv.DictReader(f))

print(len(linhas), "inquiridos")
tabela(linhas[:5], colunas=["id", "idade", "regiao", "situacao", "satisfacao"])
grafico_barras(Counter(l["regiao"] for l in linhas), titulo="Inquiridos por região (n = 60)")
`;

const SNIPPETS: [string, string][] = [
  ["Ler um CSV", `import csv\nwith open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:\n    linhas = list(csv.DictReader(f))\nprint(linhas[0])\n`],
  ["Ler entrevistas", `with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:\n    texto = f.read()\nprint(texto[:500])\n`],
  ["Palavras frequentes", `import re\nfrom collections import Counter\ntexto = open("dados/entrevistas_precariedade.txt", encoding="utf-8").read()\npalavras = [p for p in re.findall(r"\\w+", texto.lower()) if len(p) > 3]\nprint(Counter(palavras).most_common(15))\n`],
  ["Estatística descritiva", `import csv, statistics as st\nlinhas = list(csv.DictReader(open("dados/inquerito_habitacao.csv", encoding="utf-8")))\nr = [int(l["rendimento"]) for l in linhas]\nprint("média", round(st.mean(r)), "mediana", st.median(r), "dp", round(st.stdev(r)))\n`],
  ["Gráfico de linhas", `from humancode import grafico_linhas\ngrafico_linhas({"Série A": {2000: 3, 2010: 5, 2020: 4}, "Série B": {2000: 1, 2010: 2, 2020: 6}}, titulo="Exemplo")\n`],
];

export default function Lab() {
  const { progress, saveProgress, user } = useApp();
  usePythonStatus(true);
  useTutorPageContext({ where: "Laboratório (editor livre)" }, []);
  const saved = progress.playground?.lab?.code as string | undefined;
  const [initial, setInitialState] = useState({ code: saved ?? DEFAULT, n: 0 });
  const setInitial = (code: string) => setInitialState((s) => ({ code, n: s.n + 1 }));
  const [loaded, setLoaded] = useState(Boolean(saved));
  useEffect(() => {
    if (!loaded && saved) {
      setInitial(saved);
      setLoaded(true);
    }
  }, [saved, loaded]);

  const onRun = useCallback((code: string) => {
    // A partir da primeira execução, o editor é a fonte de verdade: não recarregar o código guardado.
    setLoaded(true);
    if (user) saveProgress("playground", "lab", { code });
  }, [saveProgress, user]);

  return (
    <div className="page lab">
      <header className="page-head">
        <p className="eyebrow">Laboratório</p>
        <h1>Editor livre</h1>
        <p className="lead">Um espaço para experimentar com os dados de exemplo. O teu código é guardado sempre que o executas.</p>
      </header>
      <div className="snippets" aria-label="Exemplos rápidos">
        <span className="small muted">Inserir exemplo:</span>
        {SNIPPETS.map(([label, code]) => (
          <button key={label} className="chip" onClick={() => setInitial(code)}>{label}</button>
        ))}
        <button className="chip" onClick={() => setInitial(DEFAULT)}>Repor exemplo inicial</button>
      </div>
      <RunnableCode key={initial.n} initialCode={initial.code} layout="split" minHeight="420px" onRun={onRun} showReset={false} />
      <section className="section-block lab-help">
        <h2>Referência rápida</h2>
        <div className="grid-3">
          <div><h3>Dados</h3><p className="small"><code>inquerito_habitacao.csv</code>: id, idade, genero, regiao, situacao, rendimento, satisfacao, resposta.<br /><code>discursos_parlamentares.csv</code>: ano, partido, excerto.<br /><code>entrevistas_precariedade.txt</code>: 4 entrevistas separadas por <code>###</code>.</p></div>
          <div><h3>Visualização</h3><p className="small"><code>grafico_barras(dados, titulo, unidade, ordenar)</code><br /><code>grafico_linhas(dados, titulo)</code><br /><code>tabela(linhas, colunas, titulo)</code></p></div>
          <div><h3>Bibliotecas</h3><p className="small">Biblioteca padrão do Python: <code>csv</code>, <code>re</code>, <code>collections</code>, <code>statistics</code>, <code>json</code>, <code>itertools</code>, <code>math</code>… Os dados de exemplo são fictícios.</p></div>
        </div>
      </section>
    </div>
  );
}
