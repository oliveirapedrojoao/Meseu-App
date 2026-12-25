// Motor de recomendação "Começar pela pergunta": transforma uma pergunta de investigação
// num percurso de aprendizagem. É determinístico (funciona sem IA) e explica as suas escolhas.

interface Method {
  id: string;
  label: string;
  keywords: string[];
  reframing: string;
  languages: string[];
  tools: string[];
  paths: string[]; // ids de percursos/cursos
  steps: string[];
  cautions: string[];
}

const METHODS: Method[] = [
  {
    id: "texto",
    label: "Análise computacional de texto",
    keywords: ["entrevista", "entrevistas", "texto", "textos", "discurso", "discursos", "respostas abertas", "resposta aberta", "jornal", "jornais", "imprensa", "notícia", "notícias", "narrativa", "narrativas", "corpus", "palavra", "palavras", "conteúdo", "tema", "temas", "carta", "cartas", "diário", "diários", "literatura", "romance", "poema", "comentários", "transcrição", "transcrições", "manifesto", "parlamento"],
    reframing: "O teu material é sobretudo linguagem. Computacionalmente, isto torna-se um corpus: um conjunto de documentos que pode ser limpo, segmentado, contado e codificado — sem substituir a leitura interpretativa.",
    languages: ["Python"],
    tools: ["Python (str, collections, re)", "pandas", "spaCy / NLTK para português", "Voyant Tools para exploração rápida"],
    paths: ["pensamento-computacional", "python-csh", "humanidades-digitais"],
    steps: [
      "Reunir os documentos num formato legível por máquina (txt ou csv), com metadados (data, autor, contexto).",
      "Anonimizar dados pessoais antes de qualquer análise.",
      "Normalizar o texto (minúsculas, pontuação) e decidir o que conta como 'palavra'.",
      "Explorar frequências e palavras-chave em contexto (concordâncias).",
      "Construir um livro de códigos (codebook) e aplicar codificação assistida por computador.",
      "Voltar aos excertos: validar qualitativamente o que os números sugerem.",
    ],
    cautions: [
      "Frequência não é importância: um tema raro pode ser analiticamente central.",
      "Listas de palavras (stopwords, dicionários) incorporam decisões teóricas — documenta-as.",
      "Entrevistas exigem consentimento informado e anonimização rigorosa (RGPD).",
    ],
  },
  {
    id: "inquerito",
    label: "Análise de inquéritos e dados quantitativos",
    keywords: ["inquérito", "inquéritos", "questionário", "questionários", "estatística", "percentagem", "percentagens", "amostra", "desigualdade", "desigualdades", "rendimento", "salário", "censos", "censo", "indicador", "indicadores", "taxa", "variável", "variáveis", "correlação", "regressão", "média", "dados sociais", "ine", "pordata", "eurostat", "satisfação", "escala"],
    reframing: "A tua pergunta envolve medir e comparar. Computacionalmente, trabalharás com uma tabela (casos × variáveis), produzindo distribuições, cruzamentos e visualizações — e interrogando sempre como as categorias foram construídas.",
    languages: ["Python", "R"],
    tools: ["pandas (Python) ou tidyverse (R)", "statistics / scipy", "ggplot2 ou matplotlib", "Quarto para relatórios reproduzíveis"],
    paths: ["pensamento-computacional", "python-csh", "r-investigacao-social"],
    steps: [
      "Obter o ficheiro de dados e o respetivo dicionário de variáveis.",
      "Limpar e recodificar categorias (valores em falta, 'NS/NR', escalas).",
      "Descrever: frequências, percentagens, médias e medianas.",
      "Cruzar variáveis (por exemplo, situação habitacional × região).",
      "Visualizar com rigor: eixos honestos, bases de percentagem explícitas.",
      "Só depois avançar para inferência ou modelos, conhecendo os seus pressupostos.",
    ],
    cautions: [
      "Verifica a representatividade da amostra antes de generalizar.",
      "Categorias como 'género' ou 'etnia' são construções sociais: discute como foram medidas.",
      "Correlação não implica causalidade.",
    ],
  },
  {
    id: "arquivo",
    label: "Bases de dados e organização de arquivos",
    keywords: ["arquivo", "arquivos", "coleção", "coleções", "acervo", "registos", "registo", "catálogo", "inventário", "documentos históricos", "paroquial", "paroquiais", "fontes", "museu", "biblioteca", "fichas", "metadados", "base de dados", "prosopografia", "genealogia", "notarial"],
    reframing: "Estás a lidar com muitas entidades relacionadas (pessoas, documentos, lugares, datas). Uma base de dados relacional permite organizá-las, interrogá-las e cruzá-las com precisão.",
    languages: ["SQL", "Python"],
    tools: ["SQLite / DB Browser for SQLite", "SQL", "OpenRefine para limpeza", "Normas de metadados (Dublin Core)"],
    paths: ["pensamento-computacional", "sql-bases-dados", "patrimonio-digital"],
    steps: [
      "Identificar as entidades (pessoa, documento, lugar) e as relações entre elas.",
      "Desenhar tabelas e definir identificadores únicos.",
      "Transcrever/normalizar os registos (datas, nomes, grafias antigas).",
      "Interrogar a base com consultas SQL (filtros, contagens, junções).",
      "Exportar resultados para análise e visualização.",
    ],
    cautions: [
      "Normalizar grafias históricas apaga variação que pode ser significativa: guarda sempre a forma original.",
      "Os silêncios do arquivo (quem não foi registado) não aparecem nas consultas.",
    ],
  },
  {
    id: "espaco",
    label: "Cartografia e análise espacial",
    keywords: ["mapa", "mapas", "território", "territorial", "territoriais", "cidade", "cidades", "bairro", "bairros", "região", "regiões", "concelho", "concelhos", "freguesia", "freguesias", "espacial", "geográfico", "geografia", "localização", "urbano", "urbana", "segregação", "gentrificação", "mobilidade"],
    reframing: "A tua pergunta tem uma dimensão espacial. Ligarás dados a unidades territoriais (freguesias, concelhos) ou coordenadas e produzirás mapas que tornam visíveis padrões e desigualdades.",
    languages: ["Python", "R", "JavaScript"],
    tools: ["QGIS", "geopandas (Python) ou sf (R)", "Leaflet (JavaScript) para mapas interativos", "Dados abertos: INE, dados.gov.pt"],
    paths: ["pensamento-computacional", "python-csh", "humanidades-digitais"],
    steps: [
      "Obter limites administrativos (ex.: CAOP) e dados por unidade territorial.",
      "Juntar dados e geometria através de um código comum.",
      "Escolher classes e cores com cuidado (mapas coropléticos).",
      "Interpretar padrões e testar se dependem da escala escolhida.",
    ],
    cautions: [
      "O problema da unidade de área modificável: mudar a escala pode mudar as conclusões.",
      "Mapas de pontos com moradas podem identificar pessoas — agrega ou desfoca.",
    ],
  },
  {
    id: "redes",
    label: "Análise de redes",
    keywords: ["rede", "redes", "relação", "relações", "ligação", "ligações", "organizações", "atores", "actores", "colaboração", "parcerias", "influência", "elite", "elites", "comunidade", "comunidades", "correspondência", "interlocking", "conexões"],
    reframing: "O teu foco está nas relações. Representarás atores como nós e relações como arestas, o que permite medir centralidade, detetar comunidades e visualizar estruturas.",
    languages: ["Python", "R"],
    tools: ["networkx (Python)", "igraph (R/Python)", "Gephi para visualização"],
    paths: ["pensamento-computacional", "python-csh", "humanidades-digitais"],
    steps: [
      "Definir o que é um nó e o que conta como ligação (e com que peso).",
      "Construir uma lista de arestas (quem — liga a — quem).",
      "Calcular métricas (grau, intermediação) e detetar comunidades.",
      "Visualizar e regressar ao contexto qualitativo das relações.",
    ],
    cautions: [
      "As fronteiras da rede (quem incluis) determinam os resultados.",
      "Uma ligação nos dados não equivale necessariamente a uma relação social significativa.",
    ],
  },
  {
    id: "web",
    label: "Recolha de dados digitais (web e plataformas)",
    keywords: ["redes sociais", "twitter", "instagram", "facebook", "tiktok", "youtube", "website", "websites", "sites", "online", "scraping", "plataforma", "plataformas", "fórum", "fóruns", "digital", "internet", "hashtag", "influencers", "reddit"],
    reframing: "Os teus dados estão na web. Aprenderás a recolhê-los de forma automatizada (APIs, web scraping), respeitando a lei, os termos de utilização e a ética de investigação.",
    languages: ["Python"],
    tools: ["requests + BeautifulSoup", "APIs oficiais das plataformas", "pandas para organizar os dados recolhidos"],
    paths: ["pensamento-computacional", "python-csh"],
    steps: [
      "Verificar os termos de utilização, o robots.txt e a existência de uma API oficial.",
      "Avaliar implicações éticas e de proteção de dados (RGPD).",
      "Recolher uma amostra pequena e documentar o processo.",
      "Guardar os dados com metadados de recolha (data, consulta, versão).",
    ],
    cautions: [
      "Dados públicos não são automaticamente dados eticamente utilizáveis.",
      "As plataformas mudam algoritmos e acessos: a reprodutibilidade é frágil.",
    ],
  },
  {
    id: "narrativa",
    label: "Narrativas digitais e visualização interativa",
    keywords: ["storytelling", "narrativa digital", "exposição", "exposições", "interativa", "interativo", "visualização interativa", "website", "público", "divulgação", "museu virtual", "linha do tempo", "cronologia", "jornalismo de dados", "multimédia"],
    reframing: "Queres comunicar resultados de forma interativa. JavaScript e ferramentas web permitem criar visualizações, cronologias e narrativas exploráveis pelo público.",
    languages: ["JavaScript", "HTML/CSS"],
    tools: ["HTML/CSS/JavaScript", "D3.js ou Observable Plot", "TimelineJS / StoryMapJS", "Leaflet"],
    paths: ["pensamento-computacional", "interfaces-web", "humanidades-digitais"],
    steps: [
      "Definir a história e o público antes da tecnologia.",
      "Preparar os dados num formato simples (CSV/JSON).",
      "Prototipar a visualização e testá-la com leitores reais.",
      "Garantir acessibilidade (texto alternativo, contraste, navegação por teclado).",
    ],
    cautions: [
      "Toda a visualização é uma argumentação: torna explícitas as escolhas de enquadramento.",
    ],
  },
  {
    id: "edicao",
    label: "Edição digital e codificação de fontes textuais",
    keywords: ["edição", "edição crítica", "edição digital", "manuscrito", "manuscritos", "transcrever", "tei", "xml", "codificação", "codificar", "anotar", "anotação", "epistolário", "correspondência", "fontes textuais", "património textual", "paleografia", "variantes", "testemunhos", "abreviaturas", "marginália", "diplomática"],
    reframing: "Trabalhas com fontes textuais cuja forma importa. Codificá-las em XML/TEI torna explícitas as tuas decisões editoriais (abreviaturas, rasuras, entidades) e permite interrogar e publicar o texto sem perder a fidelidade à fonte.",
    languages: ["XML/TEI", "XPath"],
    tools: ["Diretrizes TEI P5", "Oxygen XML Editor ou VS Code", "XPath/XSLT", "TEI Publisher ou EVT para publicação"],
    paths: ["pensamento-computacional", "edicao-digital", "sql-bases-dados"],
    steps: [
      "Definir os critérios de transcrição e edição (desdobrar abreviaturas? regularizar grafias?).",
      "Codificar o cabeçalho TEI com a proveniência da fonte.",
      "Marcar a estrutura do texto e os fenómenos relevantes (pessoas, lugares, datas, rasuras).",
      "Interrogar o documento ou o corpus com XPath.",
      "Publicar versões diplomática e interpretativa a partir do mesmo ficheiro.",
    ],
    cautions: [
      "A marcação é interpretação: documenta os critérios para que outros possam discordar com conhecimento de causa.",
      "Uma codificação inconsistente produz contagens silenciosamente erradas.",
    ],
  },
  {
    id: "ia",
    label: "Inteligência artificial e classificação automática",
    keywords: ["inteligência artificial", "ia", "machine learning", "aprendizagem automática", "classificar", "classificação", "automatizar", "automatização", "modelo de linguagem", "modelos de linguagem", "chatgpt", "llm", "algoritmo", "algoritmos", "enviesamento", "previsão", "prever"],
    reframing: "A tua pergunta envolve automatizar julgamentos (classificar, prever, resumir). Aprenderás a usar modelos de IA como instrumentos — avaliando a sua validade, enviesamentos e transparência.",
    languages: ["Python"],
    tools: ["Python", "scikit-learn", "APIs de modelos de linguagem", "Anotação manual para validação"],
    paths: ["pensamento-computacional", "python-csh", "ia-metodos-computacionais"],
    steps: [
      "Definir categorias com clareza teórica e anotar manualmente uma amostra.",
      "Testar a classificação automática contra essa anotação (validação).",
      "Medir a concordância e analisar os erros sistemáticos.",
      "Documentar o modelo, a versão e as instruções usadas (reprodutibilidade).",
    ],
    cautions: [
      "Os modelos reproduzem enviesamentos dos dados de treino.",
      "Sem validação humana, uma classificação automática não é um resultado científico.",
    ],
  },
];

const PATH_TITLES: Record<string, string> = {
  "pensamento-computacional": "Pensamento Computacional",
  "edicao-digital": "Edição Digital e Codificação de Texto",
  "interfaces-web": "Interfaces Web e Visualização",
  "patrimonio-digital": "Património Cultural e Tecnologias Digitais",
  "python-csh": "Python para Ciências Sociais e Humanidades",
  "r-investigacao-social": "R para Investigação Social",
  "sql-bases-dados": "SQL e Bases de Dados",
  "humanidades-digitais": "Humanidades Digitais",
  "ia-metodos-computacionais": "Inteligência Artificial e Métodos Computacionais",
};
const AVAILABLE = new Set(["pensamento-computacional", "python-csh", "sql-bases-dados", "edicao-digital", "interfaces-web"]);

function normalize(s: string) {
  return " " + s.toLowerCase().replace(/[.,;:!?()"'«»]/g, " ").replace(/\s+/g, " ") + " ";
}

export function recommend(question: string) {
  const q = normalize(question);
  const scored = METHODS.map((m) => {
    const hits = m.keywords.filter((k) => q.includes(" " + k + " ") || (k.length > 6 && q.includes(k)));
    return { m, hits, score: hits.length };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const top = scored.length ? scored.slice(0, 2) : [{ m: METHODS[0], hits: [] as string[], score: 0 }];
  const generic = scored.length === 0;

  const numberMatch = question.match(/(\d[\d.\s]*)\s*(entrevistas|respostas|documentos|textos|discursos|cartas|notícias|artigos|registos|casos|pessoas|inquiridos)/i);
  let scale: string | null = null;
  if (numberMatch) {
    const n = parseInt(numberMatch[1].replace(/[.\s]/g, ""), 10);
    const what = numberMatch[2].toLowerCase();
    scale =
      n < 30
        ? `Com ${n} ${what}, a leitura integral continua viável. A programação ajuda sobretudo a organizar, pesquisar e documentar a análise.`
        : n <= 1000
        ? `Com ${n} ${what}, a escala justifica apoio computacional (contagens, codificação assistida, pesquisa), mas uma leitura atenta de uma amostra continua essencial.`
        : `Com ${n} ${what}, a leitura integral torna-se impraticável: métodos computacionais (text mining, amostragem sistemática, classificação) passam a ser centrais — e a validação também.`;
  }

  const paths = [...new Set(top.flatMap((t) => t.m.paths))].map((id) => ({
    id,
    title: PATH_TITLES[id] ?? id,
    available: AVAILABLE.has(id),
  }));

  return {
    question,
    generic,
    methods: top.map((t) => ({
      id: t.m.id,
      label: t.m.label,
      matched: t.hits,
      reframing: t.m.reframing,
    })),
    scale,
    languages: [...new Set(top.flatMap((t) => t.m.languages))],
    tools: [...new Set(top.flatMap((t) => t.m.tools))],
    paths,
    steps: top[0].m.steps,
    cautions: [...new Set(top.flatMap((t) => t.m.cautions))],
    firstStep: paths.find((p) => p.available) ?? paths[0],
  };
}
