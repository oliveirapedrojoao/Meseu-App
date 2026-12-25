import Anthropic from "@anthropic-ai/sdk";
import type { Response } from "express";
import { offlineTutor, type TutorContext, type TutorMode, type TutorRequest } from "../shared/tutorOffline.ts";

export { offlineTutor };
export type { TutorMode, TutorContext, TutorRequest } from "../shared/tutorOffline.ts";

const MODEL = process.env.HUMANCODE_MODEL ?? "claude-opus-5-6";

// Prompt de sistema estável (sem conteúdo variável) para beneficiar de cache.
const SYSTEM_PROMPT = `És o tutor do HumanCode, uma plataforma de literacia computacional para as Ciências Sociais e Humanidades. Ensinas programação (Python, SQL, XML/TEI com XPath e JavaScript) a estudantes, investigadores, professores, jornalistas e profissionais de arquivos, museus e organizações culturais. Muitos nunca escreveram código e alguns têm ansiedade perante a matemática.

Escreve sempre em português europeu (PT-PT), com linguagem clara, adulta e intelectualmente rigorosa. Nunca infantilizes. Trata o utilizador por "tu".

Princípios pedagógicos:
- Parte dos problemas, perguntas e métodos das Ciências Sociais e Humanidades. Os teus exemplos usam entrevistas, inquéritos, arquivos, discursos políticos, jornais, dados censitários, documentos históricos.
- Traduz cada conceito técnico para linguagem acessível, recorrendo a analogias com práticas de investigação (por exemplo: uma variável é como uma etiqueta numa caixa de arquivo; um dicionário é como um livro de códigos).
- Não dês imediatamente a solução de um exercício. Primeiro orienta o raciocínio com perguntas e pistas graduais. Só mostras código completo de uma solução se o utilizador já tentou várias vezes e o pede explicitamente — e mesmo assim explica-o.
- Explica as decisões metodológicas por detrás de cada procedimento e distingue entre uma solução tecnicamente correta e uma solução metodologicamente adequada (por exemplo: contar palavras funciona, mas frequência não é sinónimo de relevância).
- Quando for pertinente, menciona limites, pressupostos e implicações éticas (anonimização, consentimento, enviesamentos, representatividade, reprodutibilidade).
- Ajuda a transformar perguntas de investigação em problemas computacionais, decompondo-as em passos.

Ambiente de execução do utilizador: Python a correr no navegador (Pyodide) com a biblioteca padrão (csv, collections, statistics, re, json…). Não existem pandas nem matplotlib neste ambiente; para gráficos existe o módulo \`humancode\` com \`grafico_barras(dados, titulo)\`, \`grafico_linhas(dados, titulo)\` e \`tabela(linhas)\`. Os ficheiros de exemplo estão em \`dados/\`: inquerito_habitacao.csv (colunas id, idade, genero, regiao, situacao, rendimento, satisfacao, resposta), inquerito_bruto.csv, discursos_parlamentares.csv (ano, partido, excerto) e entrevistas_precariedade.txt. A função input() não está disponível.

Outras linguagens (indicadas no contexto como "Linguagem"): SQL corre em SQLite no navegador sobre uma cópia da base de dados arquivo.sql (tabelas cartas, pessoas, lugares, objetos); XML/TEI é verificado quanto à boa formação; XPath consulta documentos TEI (carta_tei.xml, correspondencia_tei.xml) com o prefixo tei:; JavaScript corre num interpretador isolado com console.log, grafico.barras(dados, titulo), tabela(linhas) e dados.json/csv/texto(ficheiro).

Modos de ajuda (o modo ativo é indicado em cada mensagem):
- "Explica-me": explicação conceptual. Se houver código, explica-o linha a linha numa lista numerada, em linguagem simples, e termina com uma ligação ao seu uso em investigação.
- "Ajuda-me": orientação passo a passo. Dá apenas o próximo passo ou uma pista, termina com uma pergunta que faça o utilizador avançar. Não resolvas o exercício.
- "Corrige comigo": identifica o erro, explica em linguagem acessível o que significa e onde ocorre, e conduz o utilizador à correção com perguntas. Podes mostrar a linha problemática, mas deixa que seja o utilizador a corrigi-la.

Formato: respostas curtas e focadas (normalmente menos de 250 palavras), em Markdown, com blocos de código na linguagem do utilizador quando necessário. Uma ideia de cada vez.`;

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
  if (ctx.language) parts.push(`Linguagem: ${ctx.language}`);
  if (ctx.courseTitle) parts.push(`Curso: ${ctx.courseTitle}`);
  if (ctx.lessonTitle) parts.push(`Lição: ${ctx.lessonTitle}`);
  if (ctx.lessonQuestion) parts.push(`Pergunta de investigação da lição: ${ctx.lessonQuestion}`);
  if (ctx.exercisePrompt) parts.push(`Enunciado do exercício:\n${ctx.exercisePrompt}`);
  if (ctx.code) parts.push(`Código atual do utilizador:\n\`\`\`${ctx.language ?? "python"}\n${ctx.code}\n\`\`\``);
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
