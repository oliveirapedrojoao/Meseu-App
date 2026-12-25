// Explicações de erros de Python em linguagem acessível (PT-PT).
// Usadas no editor (mensagens amigáveis) e no tutor offline.

export interface ErrorExplanation {
  type: string;
  title: string;
  explanation: string;
  questions: string[];
}

const TABLE: Record<string, Omit<ErrorExplanation, "type">> = {
  SyntaxError: {
    title: "Erro de sintaxe",
    explanation:
      "O Python não conseguiu ler a instrução: há algo na 'gramática' do código que não está certo — por exemplo, aspas ou parênteses por fechar, dois pontos (:) em falta no fim de um `if`, `for` ou `def`, ou uma vírgula a mais.",
    questions: [
      "Todas as aspas e parênteses que abriste estão fechados?",
      "As linhas com `if`, `for`, `while` ou `def` terminam com dois pontos?",
    ],
  },
  IndentationError: {
    title: "Erro de indentação",
    explanation:
      "Em Python, o recuo (os espaços no início da linha) faz parte da gramática: indica que linhas pertencem a um bloco (dentro de um `for`, `if` ou `def`). Este erro surge quando o recuo está em falta ou é inconsistente.",
    questions: [
      "As linhas que deviam estar 'dentro' do bloco têm o mesmo recuo (normalmente 4 espaços)?",
      "Há alguma linha com recuo a mais sem que exista um bloco a abrir?",
    ],
  },
  NameError: {
    title: "Nome desconhecido",
    explanation:
      "Usaste um nome (variável ou função) que o Python ainda não conhece. Pode ser um erro de escrita, uma diferença entre maiúsculas e minúsculas, ou uma variável usada antes de ser criada. Texto literal tem de estar entre aspas.",
    questions: [
      "O nome está escrito exatamente como quando o criaste (incluindo acentos e maiúsculas)?",
      "A linha que cria esta variável é executada antes desta?",
      "Querias escrever texto? Então precisa de aspas.",
    ],
  },
  TypeError: {
    title: "Tipos incompatíveis",
    explanation:
      "Tentaste fazer uma operação com um tipo de dados que não a suporta — por exemplo, somar texto com um número (`'idade: ' + 30`) ou chamar uma função com o número errado de argumentos.",
    questions: [
      "Que tipo de dados tem cada valor envolvido? Experimenta `print(type(x))`.",
      "Precisas de converter algum valor com `str()`, `int()` ou `float()`?",
    ],
  },
  ValueError: {
    title: "Valor inadequado",
    explanation:
      "O tipo de dados está certo, mas o valor não serve para a operação. Um caso típico: `int('NS/NR')` — o texto não representa um número. Em dados reais isto acontece muito com valores em falta.",
    questions: [
      "Que valor concreto causou o problema? Imprime-o antes da linha do erro.",
      "Os dados têm valores em falta ou códigos como 'NS/NR' que precisas de tratar?",
    ],
  },
  KeyError: {
    title: "Chave inexistente",
    explanation:
      "Procuraste num dicionário (ou numa linha de um CSV) uma chave que não existe. Muitas vezes é uma diferença de escrita no nome da coluna, ou um espaço a mais.",
    questions: [
      "Que chaves existem realmente? Experimenta `print(dicionario.keys())`.",
      "O nome da coluna está escrito exatamente como no cabeçalho do ficheiro?",
    ],
  },
  IndexError: {
    title: "Posição fora dos limites",
    explanation:
      "Pediste um elemento numa posição que não existe. Em Python a contagem começa no 0: numa lista com 3 elementos, as posições válidas são 0, 1 e 2.",
    questions: [
      "Quantos elementos tem a lista? Usa `len(lista)`.",
      "Estás a contar a partir de 0 ou de 1?",
    ],
  },
  AttributeError: {
    title: "Atributo ou método inexistente",
    explanation:
      "Tentaste usar um método que não existe para aquele tipo de dados — por exemplo, `.lower()` num número, ou `.append()` num texto.",
    questions: [
      "Que tipo de dados tem este valor? (`type(x)`)",
      "O método está escrito corretamente?",
    ],
  },
  ZeroDivisionError: {
    title: "Divisão por zero",
    explanation:
      "Dividiste por zero — o que acontece com frequência ao calcular percentagens de um grupo vazio. É também uma questão metodológica: uma percentagem sobre zero casos não tem significado.",
    questions: ["Em que situação o denominador pode ser zero?", "Como queres tratar grupos sem casos?"],
  },
  FileNotFoundError: {
    title: "Ficheiro não encontrado",
    explanation:
      "O Python não encontrou o ficheiro indicado. Os dados de exemplo estão na pasta `dados/` (por exemplo, `dados/inquerito_habitacao.csv`).",
    questions: ["O caminho e o nome do ficheiro estão corretos, incluindo a extensão?"],
  },
  ModuleNotFoundError: {
    title: "Módulo indisponível",
    explanation:
      "Tentaste importar um módulo que não está disponível neste ambiente. Aqui tens a biblioteca padrão do Python (csv, collections, statistics, re…) e o módulo `humancode` para gráficos.",
    questions: ["Consegues resolver o problema com um módulo da biblioteca padrão?"],
  },
  AssertionError: {
    title: "Verificação falhou",
    explanation:
      "O código executou, mas o resultado ainda não corresponde ao que o exercício pede. Lê a mensagem: indica o que falta.",
    questions: ["O que esperavas obter? O que obtiveste? Imprime os valores intermédios."],
  },
  TimeoutError: {
    title: "Execução demasiado longa",
    explanation:
      "O código demorou demasiado e foi interrompido. Muitas vezes é um ciclo `while` cuja condição nunca se torna falsa (ciclo infinito).",
    questions: ["A condição do teu `while` chega a mudar dentro do ciclo?"],
  },
};

// Erros das outras linguagens (SQL, XML/TEI, XPath) e variantes de JavaScript.
const OTHER: Record<string, Omit<ErrorExplanation, "type">> = {
  SQLError: {
    title: "Erro na consulta SQL",
    explanation:
      "A base de dados não conseguiu interpretar ou executar a consulta. As causas mais comuns são uma palavra-chave mal escrita (`SELEC`), o nome de uma tabela ou coluna que não existe, aspas por fechar ou cláusulas fora de ordem (a ordem é `SELECT … FROM … WHERE … GROUP BY … ORDER BY … LIMIT`).",
    questions: [
      "As tabelas e colunas que usas existem mesmo? (Experimenta `SELECT * FROM tabela LIMIT 5;`.)",
      "Os textos estão entre aspas simples, como em `WHERE lingua = 'fr'`?",
      "As cláusulas estão pela ordem certa?",
    ],
  },
  XMLError: {
    title: "O documento XML não está bem-formado",
    explanation:
      "Um documento XML só é legível por máquinas se cumprir regras estritas: cada elemento aberto tem de ser fechado, os elementos não se podem cruzar (`<a><b></a></b>` não é permitido), há um único elemento raiz e os valores dos atributos vão entre aspas.",
    questions: [
      "Todos os elementos que abriste estão fechados pela ordem inversa?",
      "Os valores dos atributos estão entre aspas, como em `when=\"1891-05-12\"`?",
      "Existe um único elemento que contém todos os outros?",
    ],
  },
  XPathError: {
    title: "Expressão XPath inválida",
    explanation:
      "A expressão não segue a gramática do XPath. Verifica os parênteses retos dos predicados (`[...]`), as aspas nos valores e o prefixo `tei:` antes dos nomes dos elementos TEI.",
    questions: [
      "Fechaste todos os parênteses retos `[ ]` e curvos `( )`?",
      "Usaste `@` antes dos nomes de atributos, como em `@when`?",
    ],
  },
  ReferenceError: {
    title: "Nome desconhecido",
    explanation:
      "Usaste uma variável ou função que ainda não existe neste ponto do programa. Pode ser um erro de escrita (maiúsculas contam: `total` ≠ `Total`) ou uma variável usada antes de ser criada com `let` ou `const`.",
    questions: ["O nome está escrito exatamente como quando o criaste?", "A variável foi criada antes desta linha?"],
  },
  RangeError: {
    title: "Valor fora do intervalo",
    explanation: "Um valor está fora do intervalo permitido — por exemplo, uma função que se chama a si própria sem parar, ou um tamanho de lista negativo.",
    questions: ["Há alguma função que se chama a si mesma sem condição de paragem?"],
  },
};

const JS_OVERRIDES: Record<string, Omit<ErrorExplanation, "type">> = {
  SyntaxError: {
    title: "Erro de sintaxe",
    explanation:
      "O JavaScript não conseguiu ler o código: há algo na 'gramática' que não está certo — por exemplo, chavetas `{ }`, parênteses ou aspas por fechar, ou um operador sem valor dos dois lados.",
    questions: ["Todas as chavetas, parênteses e aspas que abriste estão fechados?", "Há alguma vírgula ou operador a mais?"],
  },
  TypeError: {
    title: "Operação impossível para este tipo de valor",
    explanation:
      "Tentaste usar um valor de uma forma que ele não permite — muitas vezes, ler uma propriedade de algo que é `undefined` (por exemplo, `objeto.campo` quando `objeto` não existe) ou chamar como função algo que não é uma função.",
    questions: ["Que valor tem a variável nesta linha? Experimenta `console.log` antes dela.", "O nome da propriedade está escrito exatamente como nos dados?"],
  },
};

export function explainError(type: string, runtime = "python"): ErrorExplanation {
  const e = (runtime === "javascript" ? JS_OVERRIDES[type] : undefined) ?? OTHER[type] ?? TABLE[type] ?? {
    title: type,
    explanation:
      "Ocorreu um erro durante a execução. Lê a última linha da mensagem: indica o tipo de erro e, muitas vezes, a causa.",
    questions: ["Em que linha ocorreu o erro? O que esperavas que essa linha fizesse?"],
  };
  return { type, ...e };
}

/** Extrai tipo, mensagem e linha de um traceback do Python. */
export function parseTraceback(tb: string): { type: string; message: string; line: number | null } {
  const lines = tb.trim().split("\n");
  const last = lines[lines.length - 1] ?? "";
  const m = last.match(/^(\w+(?:Error|Exception|Interrupt)?):?\s*(.*)$/);
  let line: number | null = null;
  const lineMatches = [...tb.matchAll(/File "<exec>", line (\d+)/g)];
  if (lineMatches.length) line = parseInt(lineMatches[lineMatches.length - 1][1], 10);
  else {
    const m2 = /^Linha (\d+)$/m.exec(tb);
    if (m2) line = parseInt(m2[1], 10);
  }
  return { type: m?.[1] ?? "Error", message: m?.[2] ?? last, line };
}
