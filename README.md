# HumanCode — Programming for the Human Sciences

> *Learn to code. Learn to investigate differently.*

HumanCode é uma plataforma de **literacia computacional para as Ciências Sociais e Humanidades**.
Não ensina programação "genérica": parte das perguntas de investigação de quem estuda sociologia,
história, antropologia, ciência política, comunicação ou linguística, usa dados das CSH e junta a
cada passo técnico uma reflexão metodológica e ética.

## O que está incluído (MVP)

| Área | Conteúdo |
| --- | --- |
| Landing page | Apresentação, demo de código executável, princípios, conta de demonstração |
| Conta e perfil | Registo, login, perfil (área, papel, experiência, interesses, objetivo) |
| Diagnóstico inicial | 4 passos com mini-diagnóstico que recomenda por onde começar |
| Curso 1 | **Pensamento Computacional** — 8 módulos, do "O que é programar?" à resolução de problemas |
| Curso 2 | **Python para Ciências Sociais e Humanidades** — texto, limpeza, CSV, inquéritos, estatística, análise de conteúdo, visualização |
| Editor interativo | Python real no navegador (Pyodide, num Web Worker isolado), exercícios com verificação automática |
| Tutor de IA | Modos **Explica-me**, **Ajuda-me** e **Corrige comigo**; guia o raciocínio e distingue o correto do metodologicamente adequado |
| Projeto prático | **Analisar respostas abertas a um inquérito** (6 passos + reflexão crítica) |
| Painel | Progresso, nível, competências, próxima lição, desafio do dia/semana, recomendações |
| "O que gostarias de investigar?" | Transforma uma pergunta de investigação em linguagens, ferramentas, passos e cuidados metodológicos |
| Extras | Laboratório livre, desafios diários e semanais, conquistas, certificados imprimíveis, portefólio, diário metodológico, biblioteca de 6 percursos |

Cada lição tem três separadores: **Aprender** (explicação, animações, código executável),
**Experimentar** (exercícios) e **Aplicar** (problema de investigação + reflexão escrita).
Os dados de exemplo estão em `public/dados/` e são **fictícios**.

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

### Versão estática (demonstração sem servidor)

```bash
npm run build:artifact   # gera dist-artifact/
```

Gera uma versão que corre só no navegador, para publicar como página: a API é
substituída por um módulo local (`src/static/backend.ts`) que guarda contas e progresso
no `localStorage`, o Pyodide é carregado do CDN oficial (`cdn.jsdelivr.net/pyodide`) e o
tutor funciona em modo offline.

### Testes

```bash
npm test             # conteúdo (todas as soluções passam, todos os pontos de partida falham), executor Python, API
npm run typecheck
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

## Arquitetura

```
content/            Cursos, projetos, desafios e catálogo em YAML (lidos a cada pedido)
public/dados/       Conjuntos de dados de exemplo (gerados por scripts/gerar_dados.py)
server/             API Express + SQLite (auth, progresso, tutor, recomendações)
shared/             Executor Python (harness Pyodide) e explicação de erros em PT-PT
src/                Cliente React + TypeScript (páginas, componentes, Web Worker do Python)
tests/              Testes node:test
```

- **Execução segura de código:** o Python corre no navegador do utilizador via WebAssembly
  (Pyodide), dentro de um Web Worker, sem acesso à rede do servidor nem ao sistema de ficheiros.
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
  (exercícios `quiz`, `order` ou `code` com `starter`, `tests`, `hints`, `solution`) e `apply`.
- **Novo projeto:** `content/projects/NN-nome.yaml` com `problem`, `data`, `skills`,
  `expected_result`, `steps[]`, `reflection[]`.
- **Desafios:** `content/challenges.yaml` (listas `daily` e `weekly`).
- **Biblioteca de percursos:** `content/catalog.yaml`.

Use os ficheiros existentes como modelo e corra `npm test`: o teste de conteúdo garante que cada
solução passa nos seus testes e que cada ponto de partida ainda não passa.

## Limitações conhecidas

- Os percursos 3–6 da biblioteca e os projetos adicionais estão marcados como "em preparação".
- Não estão disponíveis `pandas` nem `matplotlib` no editor (apenas a biblioteca padrão), para
  manter o arranque rápido; os gráficos usam o módulo `humancode`.
- Todos os dados de exemplo são fictícios e destinam-se a fins pedagógicos.
