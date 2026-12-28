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
    paths: ["python-csh", "texto-leitura-computacional", "preparar-dados", "humanidades-digitais"],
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
    keywords: ["inquérito", "inquéritos", "questionário", "questionários", "estatística", "percentagem", "percentagens", "amostra", "desigualdade", "desigualdades", "rendimento", "salário", "censos", "censo", "indicador", "indicadores", "taxa", "variável", "variáveis", "correlação", "regressão", "eleitores", "eleitoral", "eleições", "abstenção", "fatores", "tipologia", "média", "dados sociais", "ine", "pordata", "eurostat", "satisfação", "escala"],
    reframing: "A tua pergunta envolve medir e comparar. Computacionalmente, trabalharás com uma tabela (casos × variáveis), produzindo distribuições, cruzamentos e visualizações — e interrogando sempre como as categorias foram construídas.",
    languages: ["Python", "R"],
    tools: ["pandas (Python) ou tidyverse (R)", "statistics / scipy", "ggplot2 ou matplotlib", "Quarto para relatórios reproduzíveis"],
    paths: ["python-csh", "preparar-dados", "explicar-prever", "r-investigacao-social"],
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
    paths: ["sql-bases-dados", "arquivos-preservacao-curadoria", "patrimonio-digital"],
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
    paths: ["python-csh", "humanidades-espaciais", "humanidades-digitais"],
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
    keywords: ["rede", "redes", "relação", "relações", "ligação", "ligações", "organizações", "atores", "actores", "colaboração", "parcerias", "influência", "elite", "elites", "comunidade", "comunidades", "correspondência", "interlocking", "conexões", "polarização", "homofilia", "seguidores"],
    reframing: "O teu foco está nas relações. Representarás atores como nós e relações como arestas, o que permite medir centralidade, detetar comunidades e visualizar estruturas.",
    languages: ["Python", "R"],
    tools: ["networkx (Python)", "igraph (R/Python)", "Gephi para visualização"],
    paths: ["python-csh", "redes-visualizacao", "redes-estrutura-social", "sql-bases-dados"],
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
    keywords: ["redes sociais", "twitter", "instagram", "facebook", "tiktok", "youtube", "website", "websites", "sites", "online", "scraping", "raspagem", "api", "apis", "rss", "publicações", "plataforma", "plataformas", "fórum", "fóruns", "digital", "internet", "hashtag", "influencers", "reddit"],
    reframing: "Os teus dados estão na web. Aprenderás a recolhê-los de forma automatizada (APIs, web scraping), respeitando a lei, os termos de utilização e a ética de investigação.",
    languages: ["Python"],
    tools: ["requests + BeautifulSoup", "APIs oficiais das plataformas", "pandas para organizar os dados recolhidos"],
    paths: ["python-csh", "recolha-dados-digitais", "preparar-dados", "humanidades-publicas-criticas"],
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
    paths: ["interfaces-web", "humanidades-publicas-criticas", "redes-visualizacao"],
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
    paths: ["edicao-digital", "edicao-conhecimento", "sql-bases-dados"],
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
    paths: ["python-csh", "historia-quantitativa-modelacao", "explicar-prever", "imagem-reconhecimento", "ia-metodos-computacionais"],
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
  {
    id: "imagem",
    label: "Imagens, digitalização e reconhecimento automático",
    keywords: ["imagem", "imagens", "fotografia", "fotografias", "ocr", "htr", "digitalizado", "digitalizados", "digitalização", "pintura", "pinturas", "cartaz", "cartazes", "visual", "visuais", "manuscritos digitalizados", "reconhecimento", "ilustrações", "postais", "cinema", "filme", "filmes", "multimodal"],
    reframing: "O teu material é visual ou está em imagens digitalizadas. Aprenderás a extrair texto (OCR/HTR), a medir propriedades visuais e a classificar imagens — avaliando sempre a qualidade do reconhecimento.",
    languages: ["Python"],
    tools: ["Tesseract / Kraken (OCR)", "Transkribus / eScriptorium (HTR)", "Pillow, scikit-image ou OpenCV", "Anotação manual para validação"],
    paths: ["imagem-reconhecimento", "texto-leitura-computacional"],
    steps: [
      "Digitalizar com qualidade e registar metadados técnicos (resolução, formato).",
      "Preparar as imagens: binarização, recorte, segmentação de linhas.",
      "Reconhecer texto ou extrair medidas visuais.",
      "Avaliar com uma amostra transcrita ou anotada (CER, WER, exatidão).",
      "Só então analisar em escala, declarando a taxa de erro.",
    ],
    cautions: [
      "Erros de OCR/HTR distorcem pesquisas e contagens: mede-os e reporta-os.",
      "Classificar pessoas em imagens levanta problemas éticos sérios.",
    ],
  },
  {
    id: "historia-quantitativa",
    label: "Séries históricas, estatística e modelação",
    keywords: ["série", "séries", "demografia", "demográfico", "mortalidade", "natalidade", "preços", "epidemia", "epidemias", "peste", "crise", "crises", "simulação", "simular", "modelo", "modelos", "modelar", "agentes", "evolução", "tendência", "tendências", "longo prazo", "conjuntura", "quantitativa", "quantitativo"],
    reframing: "A tua pergunta pede medir mudanças no tempo ou explorar cenários. Transformarás fontes seriais em séries numéricas e, se fizer sentido, construirás modelos que tornam explícitas as tuas hipóteses.",
    languages: ["Python", "R"],
    tools: ["Python (statistics, pandas)", "statsmodels para séries temporais", "Mesa ou NetLogo para modelos de agentes"],
    paths: ["historia-quantitativa-modelacao", "python-csh", "r-investigacao-social"],
    steps: [
      "Fazer a crítica da fonte serial (lacunas, mudanças de registo).",
      "Construir a série e descrever tendência, sazonalidade e anomalias.",
      "Medir relações com cuidado (correlação não é causalidade).",
      "Se útil, modelar o processo e comparar o modelo com as fontes.",
    ],
    cautions: [
      "Uma série reflete também a forma como a fonte foi produzida.",
      "Um modelo explora hipóteses; não prova o que aconteceu.",
    ],
  },
  {
    id: "conhecimento",
    label: "Ontologias, grafos de conhecimento e dados ligados",
    keywords: ["ontologia", "ontologias", "grafo", "grafos", "wikidata", "linked data", "dados ligados", "dados abertos", "web semântica", "rdf", "sparql", "vocabulário", "vocabulários", "autoridades", "interoperabilidade", "cidoc", "metadados ligados"],
    reframing: "Queres representar entidades e relações de forma explícita e reutilizável. Triplos, ontologias e URI permitem ligar os teus dados a autoridades como o Wikidata e fazer perguntas com vários saltos.",
    languages: ["Python", "RDF/SPARQL"],
    tools: ["rdflib (Python)", "Wikidata e o seu serviço SPARQL", "CIDOC CRM, FOAF, Dublin Core", "OpenRefine (reconciliação)"],
    paths: ["edicao-conhecimento", "arquivos-preservacao-curadoria"],
    steps: [
      "Escrever perguntas de competência.",
      "Reutilizar vocabulários existentes antes de criar classes novas.",
      "Converter os dados em triplos com URI estáveis.",
      "Ligar entidades a autoridades externas e publicar com licença aberta.",
    ],
    cautions: [
      "Abrir dados sobre pessoas exige cuidado com o RGPD e com as comunidades representadas.",
    ],
  },
  {
    id: "participacao",
    label: "Humanidades públicas, participativas e crowdsourcing",
    keywords: ["participação", "participativa", "participativo", "comunidade local", "voluntários", "crowdsourcing", "memória", "memórias", "co-criação", "cidadãos", "transcrição colaborativa", "etnografia", "etnográfico", "ativismo", "moradores"],
    reframing: "A tua investigação envolve públicos ou comunidades. Computacionalmente, trabalharás com contributos de muitas pessoas — e com a responsabilidade de avaliar quem participa, como validar e como devolver resultados.",
    languages: ["Python", "JavaScript"],
    tools: ["Zooniverse / FromThePage", "Omeka para exposições", "Python para consenso e análise de participação"],
    paths: ["humanidades-publicas-criticas", "interfaces-web"],
    steps: [
      "Definir com a comunidade as perguntas e os modos de participação.",
      "Desenhar tarefas claras e redundantes (várias pessoas por tarefa).",
      "Combinar contributos (consenso) e rever os casos difíceis.",
      "Avaliar quem participou e quem ficou de fora.",
      "Devolver e creditar os resultados.",
    ],
    cautions: [
      "Participação não é trabalho gratuito: reconhece e compensa.",
      "Dados de comunidades exigem consentimento e anonimização.",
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
  "texto-leitura-computacional": "Texto, Linguagem e Leitura Computacional",
  "imagem-reconhecimento": "Imagem, Reconhecimento e Análise Cultural",
  "historia-quantitativa-modelacao": "História Quantitativa, Estatística e Modelação",
  "redes-visualizacao": "Redes e Visualização",
  "humanidades-espaciais": "Humanidades Espaciais e Cartografia Digital",
  "edicao-conhecimento": "Edição Crítica, TEI e Representação do Conhecimento",
  "arquivos-preservacao-curadoria": "Arquivística Digital, Preservação e Curadoria",
  "humanidades-publicas-criticas": "Humanidades Públicas, Participativas e Críticas",
  "recolha-dados-digitais": "Recolher Dados Digitais",
  "preparar-dados": "Preparar Dados: Tabelas, Texto e Redes",
  "redes-estrutura-social": "Redes e Estrutura Social",
  "explicar-prever": "Explicar e Prever: Modelos para as Ciências Sociais",
};
const AVAILABLE = new Set([
  "pensamento-computacional", "python-csh", "sql-bases-dados", "edicao-digital", "interfaces-web",
  "texto-leitura-computacional", "imagem-reconhecimento", "historia-quantitativa-modelacao", "redes-visualizacao",
  "humanidades-espaciais", "edicao-conhecimento", "arquivos-preservacao-curadoria", "humanidades-publicas-criticas",
  "recolha-dados-digitais", "preparar-dados", "redes-estrutura-social", "explicar-prever",
]);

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
