import { useCallback, useEffect, useState } from "react";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { RunnableCode } from "../components/RunnableCode";
import { usePythonStatus } from "../components/usePythonStatus";
import type { Runtime } from "../types";

interface LabLang {
  id: Runtime;
  label: string;
  initial: string;
  snippets: [string, string][];
  help: [string, string][];
  document?: string;
}

const PY_DEFAULT = `# Laboratório livre — experimenta à vontade.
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

const LANGS: LabLang[] = [
  {
    id: "python",
    label: "Python",
    initial: PY_DEFAULT,
    snippets: [
      ["Ler um CSV", `import csv\nwith open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:\n    linhas = list(csv.DictReader(f))\nprint(linhas[0])\n`],
      ["Ler entrevistas", `with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:\n    texto = f.read()\nprint(texto[:500])\n`],
      ["Palavras frequentes", `import re\nfrom collections import Counter\ntexto = open("dados/entrevistas_precariedade.txt", encoding="utf-8").read()\npalavras = [p for p in re.findall(r"\\w+", texto.lower()) if len(p) > 3]\nprint(Counter(palavras).most_common(15))\n`],
      ["Estatística descritiva", `import csv, statistics as st\nlinhas = list(csv.DictReader(open("dados/inquerito_habitacao.csv", encoding="utf-8")))\nr = [int(l["rendimento"]) for l in linhas]\nprint("média", round(st.mean(r)), "mediana", st.median(r), "dp", round(st.stdev(r)))\n`],
      ["Gráfico de linhas", `from humancode import grafico_linhas\ngrafico_linhas({"Série A": {2000: 3, 2010: 5, 2020: 4}, "Série B": {2000: 1, 2010: 2, 2020: 6}}, titulo="Exemplo")\n`],
    ],
    help: [
      ["Dados", "inquerito_habitacao.csv: id, idade, genero, regiao, situacao, rendimento, satisfacao, resposta · discursos_parlamentares.csv: ano, partido, excerto · entrevistas_precariedade.txt: 4 entrevistas separadas por ###."],
      ["Visualização", "grafico_barras(dados, titulo, unidade, ordenar) · grafico_linhas(dados, titulo) · tabela(linhas, colunas, titulo)"],
      ["Bibliotecas", "Biblioteca padrão do Python: csv, re, collections, statistics, json, itertools, math… Os dados de exemplo são fictícios."],
    ],
  },
  {
    id: "sql",
    label: "SQL",
    initial: `-- Laboratório SQL: uma cópia da base de dados arquivo.sql (SQLite).\n-- Tabelas: cartas, pessoas, lugares, objetos. Nada do que fizeres altera o original.\nSELECT p.nome AS remetente, COUNT(*) AS cartas\nFROM cartas AS c\nJOIN pessoas AS p ON p.id = c.remetente_id\nGROUP BY p.nome\nORDER BY cartas DESC\nLIMIT 5;\n`,
    snippets: [
      ["Ver tabelas", `SELECT name, sql FROM sqlite_master WHERE type = 'table';\n`],
      ["Primeiras cartas", `SELECT * FROM cartas ORDER BY data LIMIT 10;\n`],
      ["Cartas por década", `SELECT substr(data, 1, 3) || '0s' AS decada, COUNT(*) AS n\nFROM cartas GROUP BY decada ORDER BY decada;\n`],
      ["Objetos frágeis", `SELECT titulo, tipo, seculo, colecao FROM objetos\nWHERE estado = 'frágil' ORDER BY seculo;\n`],
    ],
    help: [
      ["Tabelas", "cartas (id, remetente_id, destinatario_id, data, lugar_id, lingua, assunto, palavras, digitalizada) · pessoas (id, nome, genero, nascimento, profissao, lugar_id) · lugares (id, nome, pais, latitude, longitude) · objetos (id, titulo, tipo, material, seculo, ano, colecao, lugar_id, estado, digitalizado)."],
      ["Ordem das cláusulas", "SELECT … FROM … JOIN … ON … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT …"],
      ["Motor", "SQLite compilado para WebAssembly (sql.js). Cada execução parte de uma cópia limpa da base de dados."],
    ],
  },
  {
    id: "xpath",
    label: "XPath",
    document: "carta_tei.xml",
    initial: `(: Laboratório XPath sobre carta_tei.xml — uma expressão por linha. :)\n//tei:persName\ncount(//tei:placeName)\n//tei:date/@when\n`,
    snippets: [
      ["Título", `//tei:titleStmt/tei:title\n`],
      ["Pessoas citadas", `//tei:body//tei:persName/@ref\n`],
      ["Abreviaturas", `//tei:choice/tei:expan\n`],
      ["Rasuras e acrescentos", `//tei:del\n//tei:add\n`],
    ],
    help: [
      ["Sintaxe", "// procura em todo o documento · / desce um nível · [ ] filtra · @ lê atributos · text() lê o texto."],
      ["Prefixo", "Os elementos TEI estão no espaço de nomes TEI: escreve tei:persName, tei:date…"],
      ["Funções", "count(), contains(), starts-with(), normalize-space(), string-length() (XPath 1.0)."],
    ],
  },
  {
    id: "xml",
    label: "XML/TEI",
    initial: `<?xml version="1.0" encoding="UTF-8"?>\n<TEI xmlns="http://www.tei-c.org/ns/1.0">\n  <teiHeader>\n    <fileDesc>\n      <titleStmt><title>Bilhete de exemplo</title></titleStmt>\n      <publicationStmt><p>Exercício</p></publicationStmt>\n      <sourceDesc><p>Inventado</p></sourceDesc>\n    </fileDesc>\n  </teiHeader>\n  <text>\n    <body>\n      <p>Em <placeName>Braga</placeName>, a <date when="1890-03-14">14 de Março</date>,\n        <persName>Amélia</persName> escreveu.</p>\n    </body>\n  </text>\n</TEI>\n`,
    snippets: [
      ["Nota editorial", `<p>Texto<note type="editorial">Comentário do editor.</note></p>\n`],
      ["Abreviatura", `<p><choice><abbr>Sr.</abbr><expan>Senhor</expan></choice> Ferraz</p>\n`],
    ],
    help: [
      ["Boa formação", "Um único elemento raiz; todos os elementos fechados e bem encaixados; atributos entre aspas."],
      ["TEI essencial", "teiHeader (metadados) e text/body (o texto) · persName, placeName, date · choice/abbr/expan · del/add · note."],
      ["Verificação", "O laboratório verifica se o documento está bem-formado e conta os elementos usados."],
    ],
  },
  {
    id: "javascript",
    label: "JavaScript",
    initial: `// Laboratório JavaScript — corre num interpretador isolado.\nconst { objetos } = dados.json("colecao.json");\nconsole.log(objetos.length, "objetos na coleção");\n\nconst porTipo = {};\nfor (const o of objetos) porTipo[o.tipo] = (porTipo[o.tipo] ?? 0) + 1;\ngrafico.barras(porTipo, "Objetos por tipo");\ntabela(objetos.slice(0, 5), ["id", "titulo", "ano", "lugar"]);\n`,
    snippets: [
      ["Filtrar", `const { objetos } = dados.json("colecao.json");\nconst frageis = objetos.filter((o) => o.estado === "frágil");\nconsole.log(frageis.map((o) => o.titulo));\n`],
      ["Gerar HTML", `const { objetos } = dados.json("colecao.json");\nconst itens = objetos.slice(0, 6).map((o) => \`<li><b>\${o.titulo}</b> — \${o.ano}</li>\`).join("");\nhtml(\`<h2>Coleção</h2><ul>\${itens}</ul>\`);\n`],
      ["Ler CSV", `const linhas = dados.csv("inquerito_habitacao.csv");\nconsole.log(linhas.length, linhas[0]);\n`],
    ],
    help: [
      ["Dados", "dados.json(\"colecao.json\") · dados.csv(\"inquerito_habitacao.csv\") · dados.texto(\"entrevistas_precariedade.txt\")"],
      ["Saída", "console.log(...) · grafico.barras(objeto, titulo) · grafico.linhas(series, titulo) · tabela(linhas, colunas) · html(markup)"],
      ["Isolamento", "Sem acesso à rede nem à página: o código corre num interpretador à parte, dentro de um Web Worker."],
    ],
  },
];

export default function Lab() {
  const { progress, saveProgress, user } = useApp();
  const savedLang = progress.playground?.lab?.runtime as Runtime | undefined;
  const [langId, setLangId] = useState<Runtime>(savedLang ?? "python");
  const lang = LANGS.find((l) => l.id === langId) ?? LANGS[0];
  usePythonStatus(true, lang.id);
  useTutorPageContext({ where: `Laboratório (editor livre, ${lang.label})`, language: lang.id }, [lang.id]);
  const savedCodes = (progress.playground?.lab?.codes as Record<string, string> | undefined) ?? {};
  const legacy = progress.playground?.lab?.code as string | undefined;
  const savedFor = (id: Runtime) => savedCodes[id] ?? (id === "python" ? legacy : undefined);
  const saved = savedFor(lang.id);
  const [initial, setInitialState] = useState({ code: saved ?? lang.initial, n: 0 });
  const setInitial = (code: string) => setInitialState((s) => ({ code, n: s.n + 1 }));
  const [loaded, setLoaded] = useState(Boolean(saved));
  useEffect(() => {
    if (!loaded && saved) {
      setInitial(saved);
      setLoaded(true);
    }
  }, [saved, loaded]);

  const switchLang = (id: Runtime) => {
    const next = LANGS.find((l) => l.id === id)!;
    setLangId(id);
    setLoaded(true);
    setInitial(savedFor(id) ?? next.initial);
  };

  const onRun = useCallback((code: string) => {
    // A partir da primeira execução, o editor é a fonte de verdade: não recarregar o código guardado.
    setLoaded(true);
    if (user) saveProgress("playground", "lab", { runtime: lang.id, codes: { ...savedCodes, [lang.id]: code } });
  }, [saveProgress, user, lang.id, savedCodes]);

  return (
    <div className="page lab">
      <header className="page-head">
        <p className="eyebrow">Laboratório</p>
        <h1>Editor livre</h1>
        <p className="lead">Um espaço para experimentar com os dados de exemplo, em cinco linguagens. O teu código é guardado sempre que o executas.</p>
      </header>
      <div className="tabs small-tabs lab-langs" role="tablist" aria-label="Linguagem">
        {LANGS.map((l) => (
          <button key={l.id} role="tab" aria-selected={l.id === lang.id} className={`tab ${l.id === lang.id ? "active" : ""}`} onClick={() => switchLang(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <div className="snippets" aria-label="Exemplos rápidos">
        <span className="small muted">Inserir exemplo:</span>
        {lang.snippets.map(([label, code]) => (
          <button key={label} className="chip" onClick={() => setInitial(code)}>{label}</button>
        ))}
        <button className="chip" onClick={() => setInitial(lang.initial)}>Repor exemplo inicial</button>
      </div>
      <RunnableCode
        key={`${lang.id}-${initial.n}`}
        initialCode={initial.code}
        layout="split"
        minHeight="420px"
        onRun={onRun}
        showReset={false}
        spec={{ runtime: lang.id, document: lang.document }}
      />
      <section className="section-block lab-help">
        <h2>Referência rápida · {lang.label}</h2>
        <div className="grid-3">
          {lang.help.map(([t, d]) => (
            <div key={t}><h3>{t}</h3><p className="small">{d}</p></div>
          ))}
        </div>
      </section>
    </div>
  );
}
