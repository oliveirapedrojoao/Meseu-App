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

- Stack: React 18 + TypeScript + Vite (cliente), Express + `node:sqlite` (servidor).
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
