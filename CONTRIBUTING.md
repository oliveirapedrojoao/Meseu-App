# Contribuir para o HumanCode

Obrigado pelo interesse! O HumanCode é uma plataforma de literacia computacional para as Ciências
Sociais e Humanidades. São bem-vindas contribuições de **programadores** e também — sobretudo — de
**investigadores, docentes, arquivistas e profissionais de museus** que queiram propor lições,
exercícios, projetos ou dados.

Ao participar, aceitas o nosso [Código de Conduta](CODE_OF_CONDUCT.md).

## Formas de contribuir

| Quero… | Como |
| --- | --- |
| Reportar um erro | Abre uma *issue* com o modelo **"Reportar um erro"** |
| Propor uma lição, curso ou projeto | Abre uma *issue* com o modelo **"Propor conteúdo"** |
| Corrigir um texto, um exercício ou uma tradução | Edita o YAML em `content/` e abre um *pull request* |
| Melhorar o código | Lê as secções seguintes e abre um *pull request* |
| Reportar um problema de segurança | **Não** abras uma *issue* pública: segue a [Política de Segurança](SECURITY.md) |

## Preparar o ambiente

Requer **Node.js 22.5 ou superior** (há um `.nvmrc`: `nvm use`).

```bash
git clone https://github.com/oliveirapedrojoao/Meseu-App.git
cd Meseu-App
npm install        # instala dependências e copia o Pyodide para public/pyodide
npm run dev        # http://localhost:5173 (cliente) + API na porta 3001
```

Conta de demonstração: `demo@humancode.app` / `humancode`.

Antes de abrires um *pull request*:

```bash
npm run typecheck  # TypeScript sem erros
npm test           # todos os testes (inclui a validação de todos os exercícios)
npm run build      # a build de produção funciona
```

Se mexeste nas sessões, no percurso ou nos exercícios curtos, corre também o teste de ponta a ponta
(precisa do [Playwright](https://playwright.dev) com o Chromium):

```bash
npm run build:app && npm run test:e2e
```

Se alteraste algo que aparece no site estático, regenera também a pasta `docs/`:

```bash
npm run build:docs
```

## Contribuir com conteúdos (sem programar)

Os cursos são ficheiros YAML em [`content/courses/`](content/courses/), lidos em tempo de execução:
não é preciso recompilar. Usa um curso existente como modelo (por exemplo
`03-sql-arquivos.yaml`). A estrutura completa está descrita no [README](README.md#adicionar-conteúdo-sem-recompilar).

Cada exercício de código precisa de `starter` (ponto de partida), `tests`, `hints` e `solution`. O
teste automático verifica que **a solução passa** e que **o ponto de partida ainda não passa** —
corre `npm test` para confirmar.

Cada curso indica a `stage` (etapa do percurso) e cada lição tem:

- `objectives`: duas ou três frases curtas com o que se consegue fazer no fim, a começar por um verbo;
- `readings` (opcional): referências verificadas, em Markdown, com ano e DOI sempre que exista. Não
  acrescentes leituras que não tenhas confirmado.

### Bibliotecas de Python e web simulada

O código pode importar `numpy`, `pandas`, `networkx` e `bs4`; são carregados quando aparecem num
`import`. Para acrescentar outra, junta-a a `shared/pyLibs.json` (tem de existir na
[distribuição do Pyodide](https://pyodide.org/en/stable/usage/packages-in-pyodide.html)) e corre
`npm install`. Conta com o peso: vai toda dentro da app móvel.

`import requests` usa a web simulada de `shared/webSimulada.ts`, com sites em `.example`. As lições não
fazem pedidos à internet. `time.sleep` avança um relógio simulado e não demora.

### Aprofundamento e bibliografia

Cada lição tem uma área **Aprofundar**, ao nível de um mestrado, em
[`content/aprofundar/`](content/aprofundar/) (um ficheiro por curso, com o mesmo nome):

| Campo | O que leva |
| --- | --- |
| `seccoes` | `tipo` (`historia`, `teoria`, `metodo`, `debate`, `caso`, `tendencias` e, se fizer sentido, `relacoes`), `titulo` e `md` |
| `codigo` | laboratório avançado: `titulo`, `md`, `code` e, se a linguagem for outra, `runtime` |
| `ficha` | ficha metodológica, nas lições com `method`: `fundamentos`, `objetivos`, `pressupostos`, `procedimento`, `ferramentas`, `vantagens`, `limites`, `escolher`, `avaliar` |
| `termos` | pelo menos quatro: `termo` e `def` |
| `seminario` | três perguntas abertas |
| `leituras` | referências a juntar às que o texto já cita |

Cita-se pela chave de [`content/bibliografia.yaml`](content/bibliografia.yaml): `@burt1992` dá
"Burt (1992)" e `[@burt1992, cap. 2; @coleman1988]` dá "(Burt, 1992, cap. 2; Coleman, 1988)". Cada
referência tem um `tipo`: `classica`, `atual`, `ensino`, `tecnica` ou `digital`.

```yaml
burt1992:
  tipo: classica
  autores: Burt, R. S.
  ano: 1992
  titulo: 'Structural holes: The social structure of competition'
  livro: true
  em: Harvard University Press
  isbn: '9780674843714'
```

**Nunca cites o que não confirmaste.** Usa DOI sempre que exista e corre `npm run bibliografia`, que
compara cada DOI com o registo da Crossref ou da DataCite (título, autores, ano, volume e páginas).
Confirma também que a obra diz o que lhe atribuis. `npm test` verifica a extensão, as secções, os
ISBN, as chaves e as referências repetidas ou por usar.

### Exercícios curtos

As sessões do percurso usam os ficheiros de [`content/micro/`](content/micro/), com o mesmo nome do
curso. Cada lição é uma lista de passos, um por ecrã, e a primeira chave diz o tipo:

| Chave | Exercício | Outros campos |
| --- | --- | --- |
| `learn` | explicação curta (título) | `md` texto, `code` exemplo |
| `q` | pergunta de escolha | `a` resposta certa, `x` erradas, `code` |
| `tf` | verdadeiro ou falso | `a: true` ou `false` |
| `out` | prever o resultado do código | `a`, `x`, `p` enunciado |
| `fill` | completar o código em `___` | `p`, `a`, `x`, `r` resultado esperado |
| `type` | escrever o que falta em `___` | `p`, `a` lista de respostas aceites, `r` |
| `build` | montar com blocos (enunciado) | `a: 'bloco\|bloco'`, `alt` outras respostas, `x` blocos a mais, `code` |
| `order` | ordenar linhas | `p`, `r`, `text: true` se não for código, `alt` outras ordens (índices) |
| `match` | ligar pares `{ esquerda: direita }` | `p` |
| `bug` | encontrar a linha errada | `line` (a contar de 1), `fix` linha corrigida, `p` |

Todos menos `learn` levam `e`, a explicação mostrada depois da resposta. `rt` muda a linguagem de um
passo e `check: false` diz ao teste que o fragmento não se pode executar sozinho.

```yaml
- out: 'print(len("arquivo"))'
  a: '7'
  x: ['6', 'arquivo', '8']
  e: 'len conta os caracteres.'
```

Enunciados com menos de 90 caracteres, uma ideia por passo e erros plausíveis nas opções. `npm test`
executa cada exercício e confirma que só a resposta certa dá o resultado certo.

### Linguagens disponíveis

Define `runtime` no curso (herdado pelas lições e exercícios): `python`, `sql`, `xml`, `xpath` ou
`javascript`. Os testes são escritos em Python para `python` e em JavaScript para as restantes
(ver o README para as variáveis disponíveis em cada linguagem).

### Guia de estilo dos conteúdos

- **Português europeu (PT-PT)**, tratamento por "tu", tom adulto e rigoroso — nunca infantilizar.
- **Começa por uma pergunta de investigação** real das CSH (sociologia, história, antropologia,
  ciência política, comunicação, linguística, património…).
- **Explica cada conceito técnico com uma analogia** da prática de investigação.
- Junta a cada procedimento **uma reflexão metodológica ou ética** (callout `method` ou `ethics`):
  pressupostos, limites, enviesamentos, representatividade, anonimização, silêncios do arquivo.
- Distingue **solução tecnicamente correta** de **solução metodologicamente adequada**.
- Mensagens dos testes **úteis**: diz o que se esperava, o que se obteve e por onde procurar.
- **Dados fictícios ou abertos** com licença compatível. Nunca dados pessoais reais. Se
  acrescentares dados, gera-os com um script em `scripts/` e atualiza `public/dados/manifest.json`.

## Contribuir com código

- Stack: React 19 + TypeScript + Vite (cliente), Express + `node:sqlite` (servidor).
- Código partilhado entre cliente, servidor e testes vive em `shared/`.
- Todo o código do aluno corre **no navegador, dentro de Web Workers** — não introduzas execução de
  código no servidor nem `eval`/`new Function` no motor de JavaScript.
- Interface em PT-PT, acessível (navegação por teclado, contraste, `aria-*`, texto alternativo).
- Mantém as alterações focadas: um *pull request* por assunto.

### Mensagens de commit

Em português, no imperativo e com uma primeira linha curta, por exemplo:

```
Acrescenta lição sobre HAVING ao curso de SQL
```

## Revisão

Um *pull request* é revisto quanto a: correção técnica, adequação pedagógica e metodológica, PT-PT,
acessibilidade e testes a passar. Podemos pedir ajustes — faz parte do processo.

Ao contribuíres, aceitas que o código fique sob a licença [MIT](LICENSE) e os conteúdos sob
[CC BY-SA 4.0](LICENSE-CONTEUDOS.md).
