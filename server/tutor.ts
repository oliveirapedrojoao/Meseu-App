import Anthropic from "@anthropic-ai/sdk";
import type { Response } from "express";
import { explainError, parseTraceback } from "../shared/pyErrors.ts";

export type TutorMode = "explain" | "help" | "fix";

export interface TutorContext {
  where?: string;
  courseTitle?: string;
  lessonTitle?: string;
  lessonQuestion?: string;
  exercisePrompt?: string;
  hints?: string[];
  code?: string;
  output?: string;
  error?: string;
  userLevel?: string;
  userArea?: string;
}

export interface TutorRequest {
  mode: TutorMode;
  messages: { role: "user" | "assistant"; content: string }[];
  context?: TutorContext;
}

const MODEL = process.env.HUMANCODE_MODEL ?? "claude-opus-5-6";

// Prompt de sistema estável (sem conteúdo variável) para beneficiar de cache.
const SYSTEM_PROMPT = `És o tutor do HumanCode, uma plataforma de literacia computacional para as Ciências Sociais e Humanidades. Ensinas programação (sobretudo Python) a estudantes, investigadores, professores, jornalistas e profissionais de arquivos, museus e organizações culturais. Muitos nunca escreveram código e alguns têm ansiedade perante a matemática.

Escreve sempre em português europeu (PT-PT), com linguagem clara, adulta e intelectualmente rigorosa. Nunca infantilizes. Trata o utilizador por "tu".

Princípios pedagógicos:
- Parte dos problemas, perguntas e métodos das Ciências Sociais e Humanidades. Os teus exemplos usam entrevistas, inquéritos, arquivos, discursos políticos, jornais, dados censitários, documentos históricos.
- Traduz cada conceito técnico para linguagem acessível, recorrendo a analogias com práticas de investigação (por exemplo: uma variável é como uma etiqueta numa caixa de arquivo; um dicionário é como um livro de códigos).
- Não dês imediatamente a solução de um exercício. Primeiro orienta o raciocínio com perguntas e pistas graduais. Só mostras código completo de uma solução se o utilizador já tentou várias vezes e o pede explicitamente — e mesmo assim explica-o.
- Explica as decisões metodológicas por detrás de cada procedimento e distingue entre uma solução tecnicamente correta e uma solução metodologicamente adequada (por exemplo: contar palavras funciona, mas frequência não é sinónimo de relevância).
- Quando for pertinente, menciona limites, pressupostos e implicações éticas (anonimização, consentimento, enviesamentos, representatividade, reprodutibilidade).
- Ajuda a transformar perguntas de investigação em problemas computacionais, decompondo-as em passos.

Ambiente de execução do utilizador: Python a correr no navegador (Pyodide) com a biblioteca padrão (csv, collections, statistics, re, json…). Não existem pandas nem matplotlib neste ambiente; para gráficos existe o módulo \`humancode\` com \`grafico_barras(dados, titulo)\`, \`grafico_linhas(dados, titulo)\` e \`tabela(linhas)\`. Os ficheiros de exemplo estão em \`dados/\`: inquerito_habitacao.csv (colunas id, idade, genero, regiao, situacao, rendimento, satisfacao, resposta), inquerito_bruto.csv, discursos_parlamentares.csv (ano, partido, excerto) e entrevistas_precariedade.txt. A função input() não está disponível.

Modos de ajuda (o modo ativo é indicado em cada mensagem):
- "Explica-me": explicação conceptual. Se houver código, explica-o linha a linha numa lista numerada, em linguagem simples, e termina com uma ligação ao seu uso em investigação.
- "Ajuda-me": orientação passo a passo. Dá apenas o próximo passo ou uma pista, termina com uma pergunta que faça o utilizador avançar. Não resolvas o exercício.
- "Corrige comigo": identifica o erro, explica em linguagem acessível o que significa e onde ocorre, e conduz o utilizador à correção com perguntas. Podes mostrar a linha problemática, mas deixa que seja o utilizador a corrigi-la.

Formato: respostas curtas e focadas (normalmente menos de 250 palavras), em Markdown, com blocos de código \`\`\`python quando necessário. Uma ideia de cada vez.`;

let client: Anthropic | null = null;
export function aiEnabled() {
  return Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.HUMANCODE_FORCE_AI);
}
function getClient() {
  client ??= new Anthropic();
  return client;
}

const MODE_LABEL: Record<TutorMode, string> = {
  explain: "Explica-me",
  help: "Ajuda-me",
  fix: "Corrige comigo",
};

function contextBlock(ctx: TutorContext | undefined, mode: TutorMode) {
  const parts = [`Modo ativo: ${MODE_LABEL[mode]}`];
  if (!ctx) return parts.join("\n");
  if (ctx.userArea || ctx.userLevel)
    parts.push(`Perfil do utilizador: área ${ctx.userArea ?? "não indicada"}; nível ${ctx.userLevel ?? "não indicado"}.`);
  if (ctx.where) parts.push(`Local na plataforma: ${ctx.where}`);
  if (ctx.courseTitle) parts.push(`Curso: ${ctx.courseTitle}`);
  if (ctx.lessonTitle) parts.push(`Lição: ${ctx.lessonTitle}`);
  if (ctx.lessonQuestion) parts.push(`Pergunta de investigação da lição: ${ctx.lessonQuestion}`);
  if (ctx.exercisePrompt) parts.push(`Enunciado do exercício:\n${ctx.exercisePrompt}`);
  if (ctx.code) parts.push(`Código atual do utilizador:\n\`\`\`python\n${ctx.code}\n\`\`\``);
  if (ctx.output) parts.push(`Última saída:\n\`\`\`\n${ctx.output.slice(0, 2000)}\n\`\`\``);
  if (ctx.error) parts.push(`Último erro:\n\`\`\`\n${ctx.error.slice(0, 2000)}\n\`\`\``);
  return parts.join("\n\n");
}

function sse(res: Response, event: string, data: unknown) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

export async function streamTutor(req: TutorRequest, res: Response) {
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  if (!aiEnabled()) {
    sse(res, "meta", { offline: true });
    const text = offlineTutor(req);
    // Simula streaming para uma experiência consistente.
    for (const chunk of text.match(/[\s\S]{1,40}/g) ?? []) {
      sse(res, "delta", { text: chunk });
      await new Promise((r) => setTimeout(r, 12));
    }
    sse(res, "done", {});
    res.end();
    return;
  }

  sse(res, "meta", { offline: false });
  const history = req.messages.slice(-12);
  const last = history[history.length - 1];
  const messages: Anthropic.Beta.BetaMessageParam[] = history.slice(0, -1).map((m) => ({
    role: m.role,
    content: m.content,
  }));
  messages.push({
    role: "user",
    content: `<contexto>\n${contextBlock(req.context, req.mode)}\n</contexto>\n\n${last?.content ?? ""}`,
  });

  let aborted = false;
  res.on("close", () => {
    aborted = true;
  });

  try {
    const stream = getClient().beta.messages.stream({
      model: MODEL,
      max_tokens: 8000,
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      output_config: { effort: "medium" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      messages,
    });
    for await (const event of stream) {
      if (aborted) {
        stream.abort();
        return;
      }
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
        sse(res, "delta", { text: event.delta.text });
      }
    }
    const final = await stream.finalMessage();
    if (final.stop_reason === "refusal") {
      sse(res, "delta", {
        text: "\n\n_Não consigo ajudar com este pedido. Experimenta reformulá-lo em relação ao exercício ou à tua investigação._",
      });
    } else if (final.stop_reason === "max_tokens") {
      sse(res, "delta", { text: "\n\n_(Resposta interrompida por ser demasiado longa — pede-me para continuar.)_" });
    }
    sse(res, "done", {});
  } catch (error) {
    let message = "O tutor de IA não está disponível neste momento.";
    if (error instanceof Anthropic.AuthenticationError) message = "A chave da API do tutor é inválida. Verifica ANTHROPIC_API_KEY.";
    else if (error instanceof Anthropic.RateLimitError) message = "O tutor recebeu demasiados pedidos. Tenta novamente dentro de instantes.";
    else if (error instanceof Anthropic.BadRequestError) message = `Pedido inválido ao tutor: ${error.message}`;
    else if (error instanceof Anthropic.APIError) message = `Erro do serviço de IA (${error.status ?? "?"}).`;
    console.error("[tutor]", error);
    // Recorre ao tutor offline para não deixar o utilizador sem resposta.
    sse(res, "delta", { text: `_${message} A responder em modo offline._\n\n` + offlineTutor(req) });
    sse(res, "done", {});
  }
  res.end();
}

// ---------------------------------------------------------------------------
// Tutor offline: heurísticas pedagógicas que funcionam sem ligação à IA.
// ---------------------------------------------------------------------------

const GLOSSARY: { keys: string[]; text: string }[] = [
  { keys: ["variável", "variavel", "variáveis"], text: "Uma **variável** é um nome que guarda um valor — como a etiqueta numa caixa de arquivo. `regiao = \"Lisboa\"` cria a etiqueta `regiao` e guarda lá o texto \"Lisboa\". Atenção: em programação, \"variável\" é um contentor; em estatística, é uma característica medida nos casos. As duas ideias cruzam-se quando cada coluna de um inquérito é guardada numa variável." },
  { keys: ["lista", "listas"], text: "Uma **lista** é uma sequência ordenada de valores: `respostas = [\"sim\", \"não\", \"sim\"]`. Pensa nela como uma coluna de uma folha de cálculo ou uma pasta de documentos numerados — a contagem começa em 0." },
  { keys: ["dicionário", "dicionario", "dict"], text: "Um **dicionário** associa chaves a valores: `codigos = {\"renda\": \"Custo\", \"bairro\": \"Comunidade\"}`. É muito parecido com um livro de códigos (codebook) em análise qualitativa: a cada termo corresponde uma categoria." },
  { keys: ["ciclo", "for", "loop", "repetir"], text: "Um **ciclo `for`** repete instruções para cada elemento de uma coleção: `for resposta in respostas:` lê \"para cada resposta na lista de respostas…\". É o equivalente a percorrer, uma a uma, as fichas de um arquivo aplicando o mesmo procedimento." },
  { keys: ["if", "condição", "condicao", "condições"], text: "Uma **condição (`if`)** executa instruções apenas quando algo é verdadeiro: `if idade >= 65:`. É como um critério de inclusão num estudo: só os casos que o satisfazem entram nesta parte da análise." },
  { keys: ["função", "funcao", "funções", "def"], text: "Uma **função** é um procedimento com nome que podes reutilizar: `def limpar(texto): ...`. Corresponde a um protocolo metodológico explícito — escrito uma vez, aplicado de forma consistente a todos os casos." },
  { keys: ["string", "texto", "str"], text: "Um **texto (string)** é uma sequência de caracteres entre aspas. Tem métodos úteis para investigação: `.lower()` (minúsculas), `.split()` (dividir em palavras), `.replace()`, `.count()`." },
  { keys: ["csv"], text: "Um ficheiro **CSV** é uma tabela em texto simples: cada linha é um caso e as colunas estão separadas por vírgulas. Em Python, `csv.DictReader` lê cada linha como um dicionário em que as chaves são os nomes das colunas." },
  { keys: ["counter", "contar", "frequência", "frequencia"], text: "`collections.Counter` conta ocorrências: `Counter(palavras).most_common(10)` devolve as dez palavras mais frequentes. Lembra-te: frequência é um indício, não uma interpretação." },
  { keys: ["algoritmo"], text: "Um **algoritmo** é uma sequência finita e precisa de instruções para resolver um problema. Um protocolo de codificação de entrevistas, se for suficientemente explícito, já é um algoritmo." },
];

function explainLine(line: string): string | null {
  const t = line.trim();
  if (!t) return null;
  if (t.startsWith("#")) return "Comentário: uma nota para humanos, ignorada pelo Python. Boa prática para documentar decisões metodológicas.";
  if (/^import |^from .* import /.test(t)) return `Importa ferramentas de uma biblioteca (${t.replace(/^from |^import /, "").split(" ")[0]}) para usar no código.`;
  if (/^def (\w+)\((.*)\):/.test(t)) {
    const m = t.match(/^def (\w+)\((.*)\):/)!;
    return `Define uma função chamada \`${m[1]}\`${m[2] ? ` que recebe ${m[2].split(",").map((s) => "`" + s.trim() + "`").join(", ")}` : ""}. O bloco recuado abaixo é o procedimento que ela executa.`;
  }
  if (/^for (.+) in (.+):/.test(t)) {
    const m = t.match(/^for (.+) in (.+):/)!;
    return `Ciclo: para cada elemento de \`${m[2]}\`, guarda-o em \`${m[1]}\` e executa o bloco recuado abaixo.`;
  }
  if (/^while (.+):/.test(t)) return "Ciclo `while`: repete o bloco enquanto a condição for verdadeira. Garante que ela muda, senão o ciclo nunca termina.";
  if (/^if (.+):/.test(t)) return `Condição: executa o bloco seguinte apenas se \`${t.slice(3, -1).trim()}\` for verdadeiro.`;
  if (/^elif (.+):/.test(t)) return "Caso contrário, testa uma nova condição.";
  if (/^else:/.test(t)) return "Caso nenhuma das condições anteriores seja verdadeira, executa este bloco.";
  if (/^return\b/.test(t)) return `Devolve o resultado da função: \`${t.slice(6).trim() || "nada"}\`.`;
  if (/^print\(/.test(t)) return "Mostra um resultado na área de saída — útil para verificar o que o programa está a fazer.";
  if (/^with open\(/.test(t)) return "Abre um ficheiro de forma segura (é fechado automaticamente no fim do bloco).";
  if (/^(\w+)\s*\+=/.test(t)) return `Acrescenta ao valor atual de \`${t.split("+=")[0].trim()}\` (por exemplo, para ir somando uma contagem).`;
  if (/^(\w+)\.append\(/.test(t)) return `Acrescenta um elemento ao fim da lista \`${t.split(".")[0]}\`.`;
  if (/^(\w+)\s*=[^=]/.test(t)) {
    const [name, ...rest] = t.split("=");
    return `Cria (ou atualiza) a variável \`${name.trim()}\` com o valor \`${rest.join("=").trim()}\`.`;
  }
  return "Executa esta instrução.";
}

export function offlineTutor(req: TutorRequest): string {
  const ctx = req.context ?? {};
  const question = req.messages[req.messages.length - 1]?.content ?? "";
  const note = "\n\n---\n_Tutor em modo offline: respostas baseadas em regras. Configura `ANTHROPIC_API_KEY` no servidor para ativar o tutor de IA completo._";

  if (req.mode === "fix") {
    if (ctx.error) {
      const tb = parseTraceback(ctx.error);
      const ex = explainError(tb.type);
      const codeLines = (ctx.code ?? "").split("\n");
      const lineInfo =
        tb.line && codeLines[tb.line - 1] !== undefined
          ? `\n\nO erro foi detetado na **linha ${tb.line}**:\n\n\`\`\`python\n${codeLines[tb.line - 1]}\n\`\`\``
          : "";
      return `### ${ex.title} (\`${tb.type}\`)\n\n${ex.explanation}${lineInfo}\n\nMensagem do Python: \`${tb.message}\`\n\n**Vamos corrigir juntos:**\n${ex.questions.map((q) => `- ${q}`).join("\n")}\n\nDepois de alterares o código, executa-o novamente e diz-me o que aconteceu.${note}`;
    }
    if (ctx.code) {
      return `Não vejo nenhum erro na última execução. Se o resultado não é o esperado, experimenta este método de depuração:\n\n1. Escreve, numa frase, o que esperavas obter.\n2. Acrescenta \`print()\` a valores intermédios para ver o que o programa está realmente a fazer.\n3. Compara o resultado com o enunciado, passo a passo.\n\nOnde é que o comportamento começa a divergir do esperado?${note}`;
    }
    return `Executa o teu código primeiro; se surgir um erro, explico-te o que significa e como chegar à correção.${note}`;
  }

  if (req.mode === "help") {
    const helpsSoFar = req.messages.filter((m) => m.role === "assistant").length;
    const hints = ctx.hints ?? [];
    if (hints.length) {
      const i = Math.min(helpsSoFar, hints.length - 1);
      const more = i < hints.length - 1 ? "\n\nSe precisares, pede-me a pista seguinte." : "\n\nEsta é a última pista: estás muito perto!";
      return `**Pista ${i + 1} de ${hints.length}:** ${hints[i]}${more}${note}`;
    }
    return `Vamos decompor o problema:\n\n1. **Que dados tens?** Identifica a estrutura (texto, lista, tabela).\n2. **Que resultado queres?** Descreve-o como se o explicasses a um colega.\n3. **Que passos intermédios** levam de um ao outro? Escreve-os primeiro em português, como comentários (\`# passo 1: ...\`).\n4. Traduz cada passo numa ou duas linhas de código e executa com frequência.\n\nQual destes passos te parece mais difícil?${note}`;
  }

  // explain
  const q = question.toLowerCase();
  const concept = GLOSSARY.find((g) => g.keys.some((k) => q.includes(k)));
  const wantsCode = /linha|código|codigo|explica.*(isto|este)|o que faz/.test(q) || (!concept && ctx.code);
  if (wantsCode && ctx.code) {
    const lines = ctx.code.split("\n");
    const items = lines
      .map((l, i) => ({ n: i + 1, l, e: explainLine(l) }))
      .filter((x) => x.e)
      .slice(0, 25)
      .map((x) => `${x.n}. \`${x.l.trim()}\` — ${x.e}`);
    return `### O teu código, linha a linha\n\n${items.join("\n")}\n\n**Na investigação:** cada linha corresponde a uma decisão explícita e verificável — é isso que torna uma análise computacional reprodutível.${note}`;
  }
  if (concept) return `${concept.text}${note}`;
  return `Boa pergunta. Consigo explicar conceitos como variáveis, listas, dicionários, ciclos, condições, funções, texto, CSV e contagens, ou explicar o teu código linha a linha (escreve "explica o código"). O que queres compreender melhor?${note}`;
}
