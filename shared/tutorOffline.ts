import { explainError, parseTraceback } from "./pyErrors.ts";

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
  language?: string;
}

export interface TutorRequest {
  mode: TutorMode;
  messages: { role: "user" | "assistant"; content: string }[];
  context?: TutorContext;
}

const SERVER_NOTE =
  "\n\n---\n_Tutor em modo offline: respostas baseadas em regras. Configura `ANTHROPIC_API_KEY` no servidor para ativar o tutor de IA completo._";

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

const LANG_NAME: Record<string, string> = { python: "Python", javascript: "JavaScript", sql: "SQL", xml: "XML", xpath: "XPath" };

function explainSqlLine(t: string): string {
  const u = t.toUpperCase();
  if (t.startsWith("--")) return "Comentário: uma nota para humanos, ignorada pela base de dados.";
  if (u.startsWith("SELECT")) return `Escolhe as colunas a mostrar (${t.slice(6).replace(/;$/, "").trim() || "…"}). \`*\` significa todas.`;
  if (u.startsWith("FROM")) return `Indica a tabela de onde vêm os registos: \`${t.slice(4).replace(/;$/, "").trim()}\`.`;
  if (/^(LEFT |INNER )?JOIN/.test(u)) return "Junta outra tabela, emparelhando registos relacionados — como cruzar duas fichas de arquivo pelo mesmo número.";
  if (u.startsWith("ON")) return "Condição do cruzamento: que colunas devem coincidir entre as duas tabelas.";
  if (u.startsWith("WHERE")) return `Filtra: só ficam os registos em que \`${t.slice(5).replace(/;$/, "").trim()}\` é verdadeiro.`;
  if (u.startsWith("GROUP BY")) return "Agrupa os registos com o mesmo valor, para contar ou somar por grupo (por exemplo, cartas por língua).";
  if (u.startsWith("HAVING")) return "Filtra os grupos depois de agregados (o `WHERE` dos grupos).";
  if (u.startsWith("ORDER BY")) return `Ordena o resultado${/DESC/.test(u) ? " por ordem decrescente" : ""}.`;
  if (u.startsWith("LIMIT")) return "Mostra apenas as primeiras linhas do resultado.";
  if (/^(CREATE|INSERT|UPDATE|DELETE)/.test(u)) return "Altera a estrutura ou o conteúdo da base de dados (aqui, numa cópia temporária).";
  return "Continua a instrução anterior.";
}

function explainJsLine(t: string): string {
  if (t.startsWith("//")) return "Comentário: uma nota para humanos, ignorada pelo JavaScript.";
  let m = t.match(/^(const|let|var)\s+(\w+)\s*=\s*(.+?);?$/);
  if (m) return `Cria a variável \`${m[2]}\`${m[1] === "const" ? " (constante: não muda de valor)" : ""} com o valor \`${m[3]}\`.`;
  if (/^function (\w+)/.test(t)) return `Define a função \`${t.match(/^function (\w+)/)![1]}\`; o bloco entre chavetas é o procedimento.`;
  if (/^for\s*\(\s*(const|let)\s+(\w+)\s+of\s+(.+)\)/.test(t)) {
    m = t.match(/^for\s*\(\s*(const|let)\s+(\w+)\s+of\s+(.+)\)/)!;
    return `Ciclo: para cada elemento de \`${m[3]}\`, guarda-o em \`${m[2]}\` e executa o bloco.`;
  }
  if (/^if\s*\(/.test(t)) return "Condição: executa o bloco só se a expressão entre parênteses for verdadeira.";
  if (/^}?\s*else/.test(t)) return "Caso contrário, executa este bloco.";
  if (/^return\b/.test(t)) return "Devolve o resultado da função.";
  if (/console\.log\(/.test(t)) return "Mostra um valor na área de resultado.";
  if (/\.filter\(/.test(t)) return "`filter` fica apenas com os elementos que cumprem a condição.";
  if (/\.map\(/.test(t)) return "`map` transforma cada elemento e devolve uma lista nova.";
  if (/^}/.test(t)) return "Fecha o bloco aberto acima.";
  return "Executa esta instrução.";
}

function explainLine(line: string, language = "python"): string | null {
  const t = line.trim();
  if (!t) return null;
  if (language === "sql") return explainSqlLine(t);
  if (language === "javascript") return explainJsLine(t);
  if (language === "xpath") return t.startsWith("(:") ? null : "Expressão XPath: `//` procura em todo o documento, `/` desce um nível, `[…]` filtra e `@` lê um atributo.";
  if (language === "xml") return null;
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

export function offlineTutor(req: TutorRequest, note = SERVER_NOTE): string {
  const ctx = req.context ?? {};
  const question = req.messages[req.messages.length - 1]?.content ?? "";

  if (req.mode === "fix") {
    if (ctx.error) {
      const tb = parseTraceback(ctx.error);
      const ex = explainError(tb.type, ctx.language);
      const lang = ctx.language ?? "python";
      const codeLines = (ctx.code ?? "").split("\n");
      const lineInfo =
        tb.line && codeLines[tb.line - 1] !== undefined
          ? `\n\nO erro foi detetado na **linha ${tb.line}**:\n\n\`\`\`${lang}\n${codeLines[tb.line - 1]}\n\`\`\``
          : "";
      return `### ${ex.title} (\`${tb.type}\`)\n\n${ex.explanation}${lineInfo}\n\nMensagem do ${LANG_NAME[lang] ?? "Python"}: \`${tb.message}\`\n\n**Vamos corrigir juntos:**\n${ex.questions.map((q) => `- ${q}`).join("\n")}\n\nDepois de alterares o código, executa-o novamente e diz-me o que aconteceu.${note}`;
    }
    if (ctx.code) {
      return `Não vejo nenhum erro na última execução. Se o resultado não é o esperado, experimenta este método de depuração:\n\n1. Escreve, numa frase, o que esperavas obter.\n2. Mostra valores intermédios (\`print()\` em Python, \`console.log()\` em JavaScript, consultas mais simples em SQL) para ver o que o programa está realmente a fazer.\n3. Compara o resultado com o enunciado, passo a passo.\n\nOnde é que o comportamento começa a divergir do esperado?${note}`;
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
      .map((l, i) => ({ n: i + 1, l, e: explainLine(l, ctx.language) }))
      .filter((x) => x.e)
      .slice(0, 25)
      .map((x) => `${x.n}. \`${x.l.trim()}\` — ${x.e}`);
    return `### O teu código, linha a linha\n\n${items.join("\n")}\n\n**Na investigação:** cada linha corresponde a uma decisão explícita e verificável — é isso que torna uma análise computacional reprodutível.${note}`;
  }
  if (concept) return `${concept.text}${note}`;
  return `Boa pergunta. Consigo explicar conceitos como variáveis, listas, dicionários, ciclos, condições, funções, texto, CSV e contagens, ou explicar o teu código linha a linha (escreve "explica o código"). O que queres compreender melhor?${note}`;
}
