# HumanCode — Programming for the Human Sciences

> *Learn to code. Learn to investigate differently.*

[![Verificação](https://github.com/oliveirapedrojoao/Meseu-App/actions/workflows/ci.yml/badge.svg)](https://github.com/oliveirapedrojoao/Meseu-App/actions/workflows/ci.yml)
[![Licença: MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-1530e8.svg)](LICENSE)
[![Conteúdos: CC BY-SA 4.0](https://img.shields.io/badge/conte%C3%BAdos-CC%20BY--SA%204.0-2ee6e0.svg)](LICENSE-CONTEUDOS.md)

**Site:** <https://oliveirapedrojoao.github.io/Meseu-App/>

HumanCode é uma plataforma de **literacia computacional para as Ciências Sociais e Humanidades**.
Não ensina programação "genérica": parte das perguntas de investigação de quem estuda sociologia,
história, antropologia, ciência política, comunicação ou linguística, usa dados das CSH e junta a
cada passo técnico uma reflexão metodológica e ética.

Aprende-se em **lições curtas**, um exercício por ecrã, ao longo de um percurso de 17 unidades,
em três etapas: **Fundamentos**, **Métodos das humanidades digitais** e **Ciências sociais
computacionais**. Cada lição tem também um guia completo, com objetivos, teoria, código executável,
exercícios de programação e uma área de **aprofundamento** ao nível de um mestrado, com bibliografia.

## Como funciona

| Separador | O que tem |
| --- | --- |
| **Percurso** | 107 lições em sequência, por etapas; teste para saltar em frente; prova e troféu no fim de cada unidade |
| **Praticar** | erros por acertar, revisão espaçada (0, 1, 3, 7, 16 e 35 dias), treino misto, desafio do dia |
| **Missões** | três missões por dia, série, objetivo diário, proteção da série |
| **Explorar** | guias completos, projeto, laboratório, biblioteca e 76 metodologias, sem nada bloqueado |
| **Perfil** | competências, conquistas, certificados, modo calmo, sons, lembrete diário |

Uma lição vale 15 XP. Cada erro custa uma de cinco vidas, que voltam com o tempo ou a praticar; o
**modo calmo** desliga-as. Os cristais só se ganham a aprender: não há compras, anúncios nem tabelas
de classificação entre pessoas. As regras estão em `shared/game.ts`.

## O que está incluído (MVP)

| Área | Conteúdo |
| --- | --- |
| Landing page | Apresentação, demo de código executável, princípios, conta de demonstração |
| Conta e perfil | Registo, login, perfil (área, papel, experiência, interesses, objetivo) |
| Início | sem criar conta: cinco perguntas curtas e a primeira lição |
| Exercícios curtos | 731, de nove tipos (`content/micro/` e perguntas dos guias) |
| Curso 1 | **Pensamento Computacional** — 8 módulos, do "O que é programar?" à resolução de problemas |
| Curso 2 | **Python para Ciências Sociais e Humanidades** — texto, limpeza, CSV, inquéritos, estatística, análise de conteúdo, visualização |
| Curso 3 | **SQL para Arquivos e Património Digital** — 5 lições: do fichário à tabela, filtros, agregação, JOIN, rede de correspondência |
| Curso 4 | **Edição Digital de Texto com XML/TEI** — 5 lições: marcação XML, estrutura TEI, abreviaturas e rasuras, XPath, corpus TEI |
| Curso 5 | **JavaScript para Interfaces Web e Visualização** — 5 lições: tipos, JSON, filter/map/reduce, gerar HTML acessível, visualizar uma coleção |
| Cursos 6–13 | **48 metodologias das humanidades digitais**, uma lição por metodologia (ver [Metodologias](#metodologias)) |
| Cursos 14–17 | **28 métodos das ciências sociais computacionais**: recolher dados na web, prepará-los, analisar redes e construir modelos (ver [Ciências sociais computacionais](#ciências-sociais-computacionais)) |
| Editor interativo | Cinco linguagens executadas no navegador (Python, SQL, XML/TEI, XPath, JavaScript), em Web Workers isolados, com verificação automática dos exercícios |
| Tutor de IA | Modos **Explica-me**, **Ajuda-me** e **Corrige comigo**; guia o raciocínio e distingue o correto do metodologicamente adequado |
| Projeto prático | **Analisar respostas abertas a um inquérito** (6 passos + reflexão crítica) |
| "O que gostarias de investigar?" | Transforma uma pergunta de investigação em linguagens, ferramentas, passos e cuidados metodológicos |
| Extras | Laboratório livre em cinco linguagens, desafios diários e semanais, conquistas, certificados imprimíveis, portefólio, diário metodológico, biblioteca de 21 percursos e índice pesquisável de 76 metodologias |

O guia de cada lição tem quatro separadores: **Aprender** (explicação, animações, código executável),
**Experimentar** (editor com sugestões), **Aplicar** (exercícios verificados + reflexão escrita) e
**Aprofundar** (ver [Aprofundamento e bibliografia](#aprofundamento-e-bibliografia)).
Os dados de exemplo estão em `public/dados/` e são **fictícios**.

## Aprofundamento e bibliografia

A área **Aprofundar** leva cada uma das 107 lições a um nível de mestrado e doutoramento:

- enquadramento histórico, fundamentos teóricos, método em profundidade, debates e críticas, estudo de
  caso e investigação atual;
- um **laboratório avançado** com código para executar;
- **ficha metodológica** nas 76 metodologias: fundamentos epistemológicos, domínios, pressupostos,
  procedimento, ferramentas, vantagens, limitações, critérios de escolha e de avaliação;
- terminologia, perguntas para seminário e referências em APA 7.

As referências estão em `content/bibliografia.yaml`, com cinco tipos: literatura consolidada,
investigação contemporânea, recursos pedagógicos universitários, documentação técnica e recursos
digitais. Veem-se todas em `/bibliografia`, com as lições que as usam. `npm run bibliografia` compara
cada DOI com o registo da Crossref ou da DataCite.

## Linguagens e ambientes de execução

| Linguagem | Motor (no navegador) | Dados de exemplo | Saída |
| --- | --- | --- | --- |
| Python | Pyodide (CPython em WebAssembly), com NumPy, pandas, NetworkX e Beautiful Soup quando o código as importa | inquéritos, entrevistas, discursos, rede social (`.csv`, `.txt`) | texto, gráficos e tabelas (`humancode`) |
| SQL | SQLite em WebAssembly ([sql.js](https://github.com/sql-js/sql.js)) | `arquivo.sql`: 48 cartas, 12 pessoas, 8 lugares, 36 objetos | tabela de resultados |
| XML/TEI | [@xmldom/xmldom](https://github.com/xmldom/xmldom) | o próprio documento do aluno | verificação de boa formação + elementos usados |
| XPath | [xpath](https://github.com/goto100/xpath) (XPath 1.0, prefixo `tei:`) | `carta_tei.xml`, `correspondencia_tei.xml` | resultados por expressão |
| JavaScript | interpretador [Sval](https://github.com/Siubaak/sval) (sem `eval`, sem rede) | `colecao.json` (+ CSV/TXT) | `console.log`, `grafico.barras/linhas/pontos/mapa/rede`, `tabela`, `imagem`, `html()` |

Python corre num worker próprio; as outras quatro linguagens partilham um worker leve
(`src/py/langWorker.ts` → `shared/langRunner.ts`). Ambos são terminados e recriados se uma
execução exceder 10 s. A pré-visualização de HTML gerado em JavaScript abre num `iframe` com
`sandbox` vazio (sem scripts).

Os **testes** dos exercícios são escritos em Python (cursos 1–2) ou em JavaScript (cursos 3–5),
com `assert(condição, mensagem)` e variáveis de contexto:

- **SQL:** `linhas`, `colunas`, `registos`, `consulta`, `executar(sql)`, `mesmoResultado(sqlDeReferencia)`;
- **XML/XPath:** `contar(xpath)`, `texto(xpath)`, `existe(xpath)`, `xpath(expr)` e, em XPath, `resultados`;
- **JavaScript:** as variáveis do próprio aluno, `__saida__`, `__graficos__`, `__codigo__`.

## Metodologias

Cada metodologia tem uma lição com pergunta de investigação, explicação, código para executar,
um exercício verificado automaticamente, um questionário e uma reflexão crítica. Na app, a
Biblioteca tem um índice pesquisável com ligação a cada lição.

| Curso | Metodologias |
| --- | --- |
| 6 · Texto, Linguagem e Leitura Computacional | Text Mining · NLP · Topic Modeling · Sentiment Analysis · Content Analysis · Distant Reading · Close Reading · Digital Hermeneutics |
| 7 · Imagem, Reconhecimento e Análise Cultural | OCR · HTR · Computer Vision · Image Analysis · Cultural Analytics · Multimodal Analysis |
| 8 · História Quantitativa, Estatística e Modelação | Quantitative History · Statistical Analysis · Time Series Analysis · Computational Modeling · Agent-Based Modeling · Machine Learning · Deep Learning |
| 9 · Redes e Visualização | Network Analysis · Social Network Analysis · Data Visualization · Information Visualization |
| 10 · Humanidades Espaciais e Cartografia Digital | Spatial Humanities · Historical GIS · Spatial Analysis · Georeferencing · Digital Mapping |
| 11 · Edição Crítica, TEI e Representação do Conhecimento | Digital Scholarly Editing · TEI-XML Encoding · Knowledge Representation · Ontology Engineering · Knowledge Graphs · Semantic Web · Linked Open Data |
| 12 · Arquivística Digital, Preservação e Curadoria | Digital Archiving · Digital Preservation · Data Curation · Reproducible Research |
| 13 · Humanidades Públicas, Participativas e Críticas | Digital Public Humanities · Participatory Humanities · Crowdsourcing · Critical Digital Humanities · Digital Ethnography · Data Journalism · Interactive Storytelling |
| 14 · Recolher Dados Digitais | Web APIs · Data Harvesting · HTML Parsing · Web Scraping · Web Feeds · Dynamic Scraping · Dataset Documentation |
| 15 · Preparar Dados | Data Wrangling · Tidy Data · Relational Data · Regular Expressions · Text Preprocessing · Vector Space Models · Network Construction |
| 16 · Redes e Estrutura Social | Network Centrality · Brokerage and Closure · Community Detection · Homophily and Segregation · Core–Periphery and Inequality · Temporal and Multilayer Networks · Network Models |
| 17 · Explicar e Prever | Multiple Regression · Logistic Regression · Cross-Validation · Principal Component Analysis · Cluster Analysis · Latent Semantic Analysis · Fairness Evaluation |

Até ao curso 13, os exercícios usam só a biblioteca padrão do Python (ou JavaScript/XML no
navegador). Os cursos 14 a 17 usam as bibliotecas que se encontram na investigação. Os dados são
fictícios e estão em `public/dados/`. As lições indicam as ferramentas profissionais equivalentes
(spaCy, Gensim, Transkribus, QGIS, rdflib, Gephi, statsmodels, scikit-learn…).

### Ciências sociais computacionais

Os cursos 14 a 17 seguem as etapas do curso aberto
[*Introduction to Computational Social Science methods with Python*](https://github.com/gesiscss/css_methods_python),
do GESIS – Leibniz Institute for the Social Sciences: recolher, preparar e analisar. Os textos, os
exercícios e os dados são originais, em português. Os créditos estão em
[LICENSE-CONTEUDOS.md](LICENSE-CONTEUDOS.md).

- **Uma história só.** Uma cidade fictícia vota sobre os carros no centro. Os dados são da rede
  social Praça, do Jornal da Ribeira, de um inquérito e de 80 municípios (`scripts/gerar_dados_csc.py`).
- **Web simulada.** `import requests` funciona sem internet: `shared/webSimulada.ts` responde por
  `praca.example` (API com chave, páginas e limite de pedidos) e `jornal.example` (páginas,
  `robots.txt`, RSS). Dá para errar sem incomodar ninguém, e `time.sleep` passa num instante.
- **Contas à vista.** Regressão, validação cruzada, componentes principais e k-means escrevem-se em
  NumPy; cada lição mostra a versão curta com as bibliotecas habituais.

## Aplicação móvel (Android e iOS)

A mesma app, empacotada com [Capacitor](https://capacitorjs.com), funciona sem internet: o Python,
o SQL e os dados de exemplo vão dentro da app. Os projetos nativos estão em `android/` e `ios/`; o
workflow *Apps móveis* compila-os e, numa tag `v*`, envia-os para a Google Play e para o TestFlight.

Passo a passo para submeter às lojas: **[SUBMISSAO.md](SUBMISSAO.md)**.

```bash
npm run cap:android   # Android Studio (requer Node.js 24)
npm run cap:ios       # Xcode (macOS)
```

## Arranque rápido

Requer **Node.js 22.5+** (usa o módulo nativo `node:sqlite`).

```bash
npm install          # instala dependências e copia o Pyodide para public/pyodide
npm run dev          # cliente Vite (http://localhost:5173) + API Express (porta 3001)
```

Produção:

```bash
npm run build
npm start            # serve a app e a API em http://localhost:3001
```

Conta de demonstração (criada automaticamente): `demo@humancode.app` / `humancode`.

Em produção o cookie de sessão é `Secure`; para testar em `http://` local use
`HUMANCODE_INSECURE_COOKIE=1 npm start`.

### Versão estática (demonstração sem servidor) e GitHub Pages

```bash
npm run build:docs       # gera docs/ (versão HTML pronta para o GitHub Pages)
npm run build:artifact   # o mesmo, em dist-artifact/ (não versionado)
```

A pasta **`docs/`** está no repositório: é a aplicação completa em HTML estático. Para a pôr
online, em *Settings → Pages* escolha "Deploy from a branch", o ramo pretendido e a pasta
`/docs`. Também pode abri-la localmente com qualquer servidor estático
(`npx serve docs`); abrir o `index.html` diretamente (`file://`) não funciona, porque os
navegadores bloqueiam Web Workers nesse modo.

Gera uma versão que corre só no navegador, para publicar como página: a API é
substituída por um módulo local (`src/static/backend.ts`) que guarda contas e progresso
no `localStorage`, o Pyodide e as bibliotecas são carregados do CDN oficial (`cdn.jsdelivr.net/pyodide`) e o
tutor funciona em modo offline.

### Testes

```bash
npm test             # conteúdo (todas as soluções passam, todos os pontos de partida falham), executor Python, API
npm run typecheck
npm run build:app && npm run test:e2e   # percorre a app no Chromium e resolve as 107 lições (requer playwright)
```

## Tutor de IA

Sem credenciais, o tutor funciona em **modo offline**: explicações de erros, pistas progressivas e
glossário baseados em regras. Para ativar o tutor com Claude:

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

ou copie `.env.example` e defina `ANTHROPIC_API_KEY`. Notas:

- O modelo por omissão é `claude-opus-5-6` (configurável com `HUMANCODE_MODEL`). O Claude Opus 5.6
  exige retenção de dados de 30 dias; numa organização com retenção zero use
  `HUMANCODE_MODEL=claude-opus-5-5`.
- As respostas são transmitidas em streaming (SSE) e o prompt de sistema usa cache.
- Estão ativados os *fallbacks* de recusa do lado do servidor (`fallbacks: "default"`).
- O tutor recebe o contexto da página (lição, exercício, código, erro) e está instruído a não dar
  soluções completas logo à partida.

## Estrutura do repositório

```
android/, ios/      projetos nativos da aplicação móvel (Capacitor)
fastlane/           textos, capturas e configuração para enviar às lojas
store/fonte/        fontes do ícone e do ecrã inicial
content/
  courses/          17 cursos em YAML (01 Pensamento computacional … 17 Explicar e prever)
  micro/            exercícios curtos de cada curso (um ficheiro por curso)
  aprofundar/       aprofundamento e fichas metodológicas (um ficheiro por curso)
  bibliografia.yaml referências citadas, com DOI, ISBN ou endereço
  projects/         projetos práticos
  challenges.yaml   desafios diários e semanais
  catalog.yaml      biblioteca de 21 percursos
.github/            verificação automática (CI), publicação no Pages, modelos de issues e de PR
SUBMISSAO.md        guia para submeter à Google Play e à App Store
docs/               versão HTML estática (gerada por `npm run build:docs`, pronta para GitHub Pages)
public/dados/       dados de exemplo fictícios (CSV, TXT, SQL, XML/TEI, JSON) + manifest.json
scripts/            geração de dados (gerar_dados.py, gerar_dados_dh.py, gerar_dados_metodos.py,
                    gerar_dados_csc.py), cópia do Pyodide e das bibliotecas (pylibs.mjs) e
                    verificação das referências (verificar_bibliografia.ts)
server/             API Express + SQLite (auth, progresso, tutor, recomendações)
shared/             código partilhado cliente/servidor/testes:
                      pyRunner.ts (Python), pyLibs.json (bibliotecas), webSimulada.ts, langRunner.ts (SQL, XML, XPath, JavaScript),
                      game.ts (XP, vidas, série, missões, revisão), micro.ts (exercícios curtos),
                      academic.ts (citações e bibliografia), pyErrors.ts (erros explicados em PT-PT), tutorOffline.ts, contentCore.ts
src/
  pages/            páginas (Landing, Percurso, Praticar, Missões, Explorar, Lição, Laboratório, Biblioteca, …)
  game/             sessão de exercícios, estado do jogo, sons e a personagem Glifo
  components/       editor (CodeMirror), painel de resultados, gráficos, tutor, …
  py/               Web Workers: worker.ts (Python) e langWorker.ts (restantes linguagens)
  static/           backend no navegador usado na versão estática e na app móvel
  native/           integração com Android/iOS (botão voltar, ecrã inicial, lembrete diário)
tests/              testes node:test (conteúdos em todas as linguagens, executor, API)
```

- **Execução segura de código:** todo o código corre no navegador do utilizador, dentro de Web
  Workers, sem acesso ao servidor. O Python usa Pyodide (WebAssembly); o SQL corre sobre uma
  cópia nova da base de dados a cada execução; o JavaScript corre num interpretador isolado, sem
  `fetch`, `XMLHttpRequest` nem acesso à página.
  Cada execução tem um limite de 10 s; se for excedido, o worker é terminado e recriado.
  `input()` está desativado. Só está disponível a biblioteca padrão do Python, mais o módulo
  `humancode` (`grafico_barras`, `grafico_linhas`, `tabela`).
- **Base de dados:** SQLite em `data/humancode.db` (configurável com `HUMANCODE_DB`).
  Passwords com scrypt; sessão num cookie httpOnly.

## Adicionar conteúdo sem recompilar

Os ficheiros YAML em `content/` são lidos em tempo de execução, por isso basta criar ou editar um
ficheiro e recarregar a página:

- **Novo curso:** `content/courses/NN-nome.yaml` com `id`, `title`, `lessons[]`. Cada lição tem
  `question`, `learn` (blocos `text`, `code`, `callout`, `animation`), `experiment`
  (código para explorar + sugestões) e `apply` (exercícios `quiz`, `order` ou `code` com
  `starter`, `tests`, `hints`, `solution`).
- **Linguagem:** `runtime: python | sql | xml | xpath | javascript`, definido no curso e
  herdado pelas lições, blocos e exercícios (que o podem substituir). Em SQL, `database:`
  indica o ficheiro `.sql` que cria a base de dados; em XPath, `document:` indica o XML a consultar.
- **Aprofundamento:** `content/aprofundar/NN-nome.yaml` e `content/bibliografia.yaml`
  (formato em [CONTRIBUTING.md](CONTRIBUTING.md#aprofundamento-e-bibliografia)).
- **Exercícios curtos:** `content/micro/NN-nome.yaml`, um bloco por lição
  (formato em [CONTRIBUTING.md](CONTRIBUTING.md#exercícios-curtos)).
- **Novo projeto:** `content/projects/NN-nome.yaml` com `problem`, `data`, `skills`,
  `expected_result`, `steps[]`, `reflection[]`.
- **Desafios:** `content/challenges.yaml` (listas `daily` e `weekly`).
- **Biblioteca de percursos:** `content/catalog.yaml`.

Use os ficheiros existentes como modelo e corra `npm test`: o teste de conteúdo garante que cada
solução passa nos seus testes e que cada ponto de partida ainda não passa.

## Fontes dos novos cursos

Os cursos de SQL, XML/TEI e JavaScript e o percurso "Património Cultural e Tecnologias
Digitais" foram desenhados a partir do plano de estudos do
[Mestrado em Humanidades Digitais da Universidade do Minho](https://www.elach.uminho.pt/en/Study/Pages/Master/Digital-Humanities.aspx)
(120 ECTS): *Digital Editing and Digital Archive*, *Editing Textual Heritage*, *Corpora in the
Digital Humanities*, *Web Interfaces*, *Data Analysis and Visualization*, *Introduction to
Programming for Media Arts*, *Heritage and Digital Technologies*, *Creation of Content in Virtual
Environments*, *Project Management in DH*, entre outras. A pesquisa do FindAMasters
("digital humanities") não pôde ser consultada automaticamente (o site exige uma verificação
anti-robô), pelo que não foi usada.

## Limitações conhecidas

- Os percursos de R, Humanidades Digitais (geral), IA e Património Digital, e os projetos
  adicionais, estão marcados como "em preparação".
- O XPath é a versão 1.0 (sem `distinct-values` nem expressões regulares do XPath 2+); não há
  validação de esquemas TEI (só boa formação).
- Não estão disponíveis `pandas` nem `matplotlib` no editor (apenas a biblioteca padrão), para
  manter o arranque rápido; os gráficos usam o módulo `humancode`.
- Todos os dados de exemplo são fictícios e destinam-se a fins pedagógicos.

## Contribuir

Propostas de lições, exercícios, dados e correções são bem-vindas — sobretudo de quem investiga e
ensina nas Ciências Sociais e Humanidades. Lê o [guia de contribuição](CONTRIBUTING.md) e o
[código de conduta](CODE_OF_CONDUCT.md). Problemas de segurança: ver [SECURITY.md](SECURITY.md).
As alterações de cada versão estão no [CHANGELOG](CHANGELOG.md).

## Licença e citação

- Código: [MIT](LICENSE).
- Conteúdos pedagógicos (`content/`) e dados de exemplo (`public/dados/`):
  [CC BY-SA 4.0](LICENSE-CONTEUDOS.md).
- Para citar o HumanCode em ensino ou investigação, usa o botão **"Cite this repository"** do
  GitHub (gerado a partir de [`CITATION.cff`](CITATION.cff)).
