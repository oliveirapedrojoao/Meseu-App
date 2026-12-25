# Histórico de versões

Todas as alterações relevantes do HumanCode são registadas aqui.
O formato segue [Keep a Changelog](https://keepachangelog.com/pt-PT/1.1.0/) e o projeto usa
[versionamento semântico](https://semver.org/lang/pt-BR/).

## [Por publicar]

### Acrescentado
- Ficheiros do repositório: licenças (MIT para o código, CC BY-SA 4.0 para os conteúdos),
  guia de contribuição, código de conduta, política de segurança, citação (`CITATION.cff`),
  modelos de *issues* e de *pull request*, verificação automática (GitHub Actions) e
  publicação opcional no GitHub Pages por Actions.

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
