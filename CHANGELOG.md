# Histórico de versões

Todas as alterações relevantes do HumanCode são registadas aqui.
O formato segue [Keep a Changelog](https://keepachangelog.com/pt-PT/1.1.0/) e o projeto usa
[versionamento semântico](https://semver.org/lang/pt-BR/).

## [Por publicar]

## [2.2.0] — 2026-12-28

As 107 lições ganham um nível de mestrado e as 76 metodologias uma ficha própria.

### Acrescentado
- **Aprofundar**, a quarta área de cada lição: enquadramento histórico, fundamentos teóricos, o método
  em profundidade, debates e críticas, estudo de caso, investigação atual, terminologia, perguntas para
  seminário e referências. As lições existentes mantêm-se como estavam.
- **Ficha metodológica** em cada uma das 76 metodologias: fundamentos, domínios, pressupostos,
  procedimento, ferramentas, vantagens, limitações, critérios de escolha e de avaliação.
- **Laboratórios avançados** executáveis, com simulações, modelos de referência e testes de robustez.
- **Bibliografia** pública em `/bibliografia`, em APA 7, com pesquisa e filtros por tipo e unidade.
- `npm run bibliografia` compara cada DOI com os registos da Crossref e da DataCite.
- Página [Apagar a conta e os dados](https://oliveirapedrojoao.github.io/Meseu-App/apagar-conta.html), que a
  Google Play pede às apps com contas.
- `scripts/chave-android.sh` cria a chave de carregamento da Google Play e os segredos do GitHub.
- O workflow *Apps móveis* verifica o AAB e a app iOS, ensaia a assinatura e envia as notas da versão.

### Corrigido
- Em ecrãs largos, os gráficos altos cabem na caixa do resultado sem ficarem cortados.

## [2.1.0] — 2026-12-28

Uma nova etapa do percurso: ciências sociais computacionais, da recolha ao modelo.

### Acrescentado
- **Quatro unidades e 28 lições**, com guia, exercícios curtos e exercícios de código: *Recolher Dados
  Digitais*, *Preparar Dados*, *Redes e Estrutura Social* e *Explicar e Prever*. Seguem as etapas do
  curso aberto do GESIS, com textos, exercícios e dados originais. São mais 195 exercícios curtos.
- **NumPy, pandas, NetworkX e Beautiful Soup** no Python da app, carregados quando o código os importa.
  Na app móvel vão incluídos e funcionam sem internet.
- **Web simulada** para aprender a recolher dados: uma API com chave, páginas e limite de pedidos, e um
  jornal com `robots.txt`, RSS e páginas dinâmicas. Nada sai do dispositivo.
- **Objetivos** em todas as lições ("No fim, consegues") e **leituras** nas que têm referências.
- **Etapas** no percurso: Fundamentos, Métodos das humanidades digitais e Ciências sociais
  computacionais.
- Quem já trabalha com Python pode começar na unidade 14.

### Alterado
- O limite de 10 segundos por execução só conta depois de as bibliotecas estarem carregadas.
- As ligações externas dentro das lições abrem noutro separador.

## [2.0.0] — 2026-12-26

A HumanCode passa a ser um percurso de lições curtas, com regras de jogo.

### Acrescentado
- **Percurso** (`/aprender`): 13 unidades e 79 lições em sequência, com testes para saltar em frente e
  uma prova com troféu no fim de cada unidade.
- **Sessões de exercícios**, um por ecrã: escolher, prever o resultado, verdadeiro ou falso, completar,
  montar com blocos, escrever, ordenar, ligar pares e encontrar o erro. São 459 exercícios novos e
  105 explicações curtas em `content/micro/`, a que se juntam 77 perguntas dos guias.
- **Vidas**, **série de dias**, objetivo diário, **missões**, cristais (só se ganham a aprender) e
  **modo calmo**, sem vidas.
- **Praticar**: erros por acertar, revisão espaçada, treino misto e desafio do dia.
- Início **sem criar conta**, com cinco perguntas curtas antes da primeira lição.
- Glifo, a personagem da app; sons e vibração, que se podem desligar; **lembrete diário** opcional
  em Android e iOS (notificação local, desligada por omissão).
- Teste de ponta a ponta (`npm run test:e2e`), que percorre a app e resolve as 79 lições.

### Alterado
- O painel deu lugar ao percurso. Os guias completos, o projeto, a biblioteca e o laboratório estão em
  **Explorar**, sem nada bloqueado.
- O progresso das versões anteriores mantém-se.
- Novo ícone, textos e capturas das lojas.

### Repositório
- Ficheiros do repositório: licenças (MIT para o código, CC BY-SA 4.0 para os conteúdos),
  guia de contribuição, código de conduta, política de segurança, citação (`CITATION.cff`),
  modelos de *issues* e de *pull request*, verificação automática (GitHub Actions) e
  publicação opcional no GitHub Pages por Actions.

## [1.0.0] — 2026-12-26

### Acrescentado
- **Aplicação móvel para Android e iOS** (Capacitor), pronta a submeter à Google Play e à App Store:
  funciona sem internet, com o Python (Pyodide), o SQL e os dados de exemplo incluídos na app.
- Compilação `npm run build:app`; projetos nativos em `android/` e `ios/`; botão "voltar" do
  Android; áreas seguras (entalhe e barra de gestos); ícone adaptável e ecrã inicial.
- **Apagar conta** no Perfil (conta, progresso e reflexões), na app, na versão web e no servidor.
- Política de privacidade e página de suporte (`privacidade.html`, `suporte.html`), com ligações no Perfil.
- Textos das lojas, capturas de ecrã (telemóvel, tablet, iPhone 6,9", iPad 13"), ícone 512 e gráfico
  de destaque no formato fastlane; manifesto de privacidade iOS.
- Workflow **Apps móveis**: compila o AAB e a app iOS em cada alteração; numa tag `v*` assina e envia
  para os testes internos da Google Play e para o TestFlight.
- Guia passo a passo em `SUBMISSAO.md`.

### Corrigido
- As introduções das lições passam a mostrar a formatação (negrito, itálico, código) em vez dos
  símbolos `**` e `` ` ``.

### Alterado
- Novo ícone e favicon com a identidade azul.

## [0.4.0] — 2026-12-25

### Acrescentado
- **48 metodologias de investigação**, cada uma com a sua lição completa (pergunta de investigação,
  explicação, código executável, experimentação, exercício verificado automaticamente, questionário
  e reflexão), organizadas em oito cursos novos:
  - **Texto, Linguagem e Leitura Computacional**: Text Mining, NLP, Topic Modeling, Sentiment Analysis,
    Content Analysis, Distant Reading, Close Reading, Digital Hermeneutics;
  - **Imagem, Reconhecimento e Análise Cultural**: OCR, HTR, Computer Vision, Image Analysis,
    Cultural Analytics, Multimodal Analysis;
  - **História Quantitativa, Estatística e Modelação**: Quantitative History, Statistical Analysis,
    Time Series Analysis, Computational Modeling, Agent-Based Modeling, Machine Learning, Deep Learning;
  - **Redes e Visualização**: Network Analysis, Social Network Analysis, Data Visualization,
    Information Visualization;
  - **Humanidades Espaciais e Cartografia Digital**: Spatial Humanities, Historical GIS,
    Spatial Analysis, Georeferencing, Digital Mapping;
  - **Edição Crítica, TEI e Representação do Conhecimento**: Digital Scholarly Editing,
    TEI-XML Encoding, Knowledge Representation, Ontology Engineering, Knowledge Graphs,
    Semantic Web, Linked Open Data;
  - **Arquivística Digital, Preservação e Curadoria**: Digital Archiving, Digital Preservation,
    Data Curation, Reproducible Research;
  - **Humanidades Públicas, Participativas e Críticas**: Digital Public Humanities,
    Participatory Humanities, Crowdsourcing, Critical Digital Humanities, Digital Ethnography,
    Data Journalism, Interactive Storytelling.
- Campo `method` nas lições: etiqueta "Metodologia" no cabeçalho da lição e na lista do curso.
- **Índice de metodologias** pesquisável na Biblioteca, com ligação direta a cada lição.
- Novos gráficos em Python (`grafico_pontos`, `grafico_mapa`, `grafico_rede`, `mostrar_imagem`) e em
  JavaScript (`grafico.pontos`, `grafico.mapa`, `grafico.rede`, `imagem`).
- 27 ficheiros de dados fictícios novos (corpus de imprensa, registos paroquiais, redes, lugares
  históricos, imagens em matriz, transcrições, triplos RDF, inventário arquivístico…), gerados por
  `scripts/gerar_dados_metodos.py`.
- Novas competências: Imagem e reconhecimento, Modelação e IA, Espaço e mapas.
- Recomendações "Começar pela pergunta" para imagem/OCR, séries históricas e modelação,
  dados ligados e participação; os percursos sugeridos apontam para os novos cursos.

### Alterado
- Biblioteca com 17 percursos (13 com curso completo).

## [0.3.0] — 2026-12-25

### Acrescentado
- Execução de **SQL** (SQLite/sql.js), **XML/TEI**, **XPath** e **JavaScript** (interpretador Sval)
  no navegador, num Web Worker próprio, com testes de exercícios em JavaScript.
- Curso **SQL para Arquivos e Património Digital** (5 lições).
- Curso **Edição Digital de Texto com XML/TEI** (5 lições).
- Curso **JavaScript para Interfaces Web e Visualização** (5 lições).
- Dados fictícios: arquivo epistolar e coleção (`arquivo.sql`), carta e corpus TEI, coleção JSON.
- Laboratório com seletor de cinco linguagens; pré-visualização de HTML num `iframe` isolado.
- Biblioteca com 9 percursos; recomendação "edição digital"; tutor consciente da linguagem.
- Pasta `docs/` com a versão estática, pronta para o GitHub Pages (`npm run build:docs`).

Os novos cursos baseiam-se no plano de estudos do Mestrado em Humanidades Digitais da
Universidade do Minho.

## [0.2.1] — 2026-12-25

### Alterado
- Nova identidade visual "laboratório de espécimes": grelha técnica, painéis HUD, tipografia
  Archivo de largura variável, azul `#1530e8` e ciano `#2ee6e0`.

## [0.2.0] — 2026-12-25

### Acrescentado
- Versão estática da aplicação (sem servidor): API no navegador com `localStorage`, Pyodide do
  CDN, tutor offline (`npm run build:artifact`).

## [0.1.0] — 2026-12-25

### Acrescentado
- Primeira versão funcional: landing page, registo e perfil, diagnóstico inicial, cursos
  **Pensamento Computacional** (8 módulos) e **Python para CSH**, editor com Python no navegador
  (Pyodide), tutor de IA com três modos, projeto de análise de respostas abertas, painel de
  progresso, "O que gostarias de investigar?", gamificação, desafios, certificados e biblioteca
  de percursos.
