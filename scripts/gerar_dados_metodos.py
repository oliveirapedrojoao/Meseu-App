"""Gera os conjuntos de dados (fictícios) das lições de metodologias das Humanidades Digitais.

Uso: python3 scripts/gerar_dados_metodos.py   (depois de gerar_dados_dh.py, que cria arquivo.sql)

Todos os textos, pessoas, valores e imagens são inventados para fins pedagógicos.
As coordenadas dos lugares são aproximadas (centros das localidades) e servem apenas de exemplo.
"""
import csv
import hashlib
import io
import json
import math
import os
import random
import sqlite3

ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "dados")
rnd = random.Random(2024)


def escrever_csv(nome, cabecalho, linhas):
    with open(os.path.join(ROOT, nome), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(cabecalho)
        w.writerows(linhas)


def escrever(nome, texto):
    with open(os.path.join(ROOT, nome), "w", encoding="utf-8") as f:
        f.write(texto)


# ---------------------------------------------------------------------------
# 1. Corpus de imprensa (texto, tópicos, sentimento, aprendizagem automática)
# ---------------------------------------------------------------------------
FRASES = {
    "habitação": [
        "As rendas voltaram a subir nos bairros centrais da cidade",
        "Muitas famílias não conseguem pagar a renda e procuram casa na periferia",
        "O programa de habitação pública prevê novos fogos para jovens casais",
        "Os inquilinos denunciam despejos e contratos de curta duração",
        "A especulação imobiliária afasta os moradores antigos do bairro",
        "A câmara anunciou a reabilitação de prédios devolutos para arrendamento acessível",
        "O preço das casas cresceu mais depressa do que os salários",
    ],
    "trabalho": [
        "Os trabalhadores da fábrica exigem aumentos salariais e contratos estáveis",
        "A precariedade atinge sobretudo os jovens com recibos verdes",
        "O sindicato convocou uma greve contra os despedimentos",
        "As plataformas digitais mudaram as condições de trabalho dos estafetas",
        "O desemprego desceu mas os salários continuam baixos",
        "A fábrica encerrou e deixou centenas de operários sem emprego",
        "Os enfermeiros reclamam melhores condições e horários justos",
    ],
    "turismo": [
        "O turismo trouxe receitas recorde ao comércio local",
        "Os moradores queixam-se do ruído e da lotação das ruas históricas",
        "O alojamento local multiplicou-se no centro histórico",
        "Os hotéis registaram uma ocupação excelente durante o verão",
        "Os cruzeiros descarregam milhares de visitantes por dia na cidade",
        "O património da cidade atrai visitantes de todo o mundo",
        "As lojas tradicionais fecham e dão lugar a lojas de recordações",
    ],
    "ambiente": [
        "A seca prolongada preocupa os agricultores do interior",
        "Os incêndios destruíram milhares de hectares de floresta",
        "A poluição do rio provocou a morte de peixes",
        "A cidade inaugurou novas ciclovias e um parque verde",
        "Os cientistas alertam para a subida do nível do mar na costa",
        "A reciclagem aumentou graças a uma campanha nas escolas",
        "As cheias inundaram as casas junto ao rio",
    ],
    "educação": [
        "As escolas do interior perdem alunos todos os anos",
        "Os professores contestam a avaliação e a falta de colocação",
        "A universidade abriu um novo curso de humanidades digitais",
        "O abandono escolar desceu para o valor mais baixo de sempre",
        "Faltam professores em várias disciplinas no início do ano letivo",
        "Os alunos ganharam um prémio internacional de ciência",
        "As bibliotecas escolares receberam novos computadores",
    ],
}
JORNAIS = ["Diário do Minho (fict.)", "Gazeta do Porto (fict.)", "Correio de Lisboa (fict.)"]


def gerar_corpus():
    linhas = []
    temas = list(FRASES)
    anos = list(range(1976, 2024))
    i = 0
    for tema in temas:
        for _ in range(12):
            i += 1
            n = rnd.randint(3, 4)
            frases = rnd.sample(FRASES[tema], n)
            # uma frase "intrusa" de outro tema em ~30% dos textos (os temas misturam-se)
            if rnd.random() < 0.3:
                frases.append(rnd.choice(FRASES[rnd.choice([t for t in temas if t != tema])]))
            texto = ". ".join(frases) + "."
            titulo = frases[0].split(" ")[0:6]
            ano = rnd.choice(anos)
            # o turismo e a habitação aparecem mais nos anos recentes
            if tema in ("turismo", "habitação"):
                ano = rnd.randint(2008, 2023)
            linhas.append([i, ano, rnd.choice(JORNAIS), tema, " ".join(titulo) + "…", texto])
    linhas.sort(key=lambda l: (l[1], l[0]))
    escrever_csv("corpus_imprensa.csv", ["id", "ano", "jornal", "tema", "titulo", "texto"], linhas)


LEXICO = {
    1: ["recorde", "excelente", "inaugurou", "prémio", "ganharam", "aumentou", "atrai", "melhores", "justos",
        "novos", "novo", "verde", "acessível", "estáveis", "desceu", "contente", "feliz", "bom", "boa",
        "sucesso", "melhoria", "apoio", "esperança", "crescimento", "seguro"],
    -1: ["denunciam", "despejos", "especulação", "afasta", "precariedade", "greve", "despedimentos",
         "encerrou", "desemprego", "baixos", "queixam-se", "ruído", "lotação", "fecham", "seca", "preocupa",
         "incêndios", "destruíram", "poluição", "morte", "cheias", "inundaram", "perdem", "contestam",
         "falta", "faltam", "abandono", "reclamam", "crise", "medo", "pobreza", "triste", "mau", "má",
         "difícil", "não"],
}


def gerar_lexico():
    linhas = [[p, pol] for pol, ps in LEXICO.items() for p in ps if p != "não"]
    linhas.sort()
    escrever_csv("lexico_sentimento.csv", ["palavra", "polaridade"], linhas)


STOPWORDS = """a à ao aos as às até com como da das de dela dele deles do dos e é ela elas ele eles em
entre era essa esse esta este eu foi for há isso isto já lhe lhes mais mas me mesmo meu minha muito
na nas nem no nos nós num numa o os ou para pela pelas pelo pelos por qual quando que quem se sem ser
seu seus sua suas são só também te tem têm ter um uma umas uns vai vão foram está estão todos todas
cada depois onde sobre durante""".split()


def gerar_stopwords():
    escrever("stopwords_pt.txt", "\n".join(sorted(set(STOPWORDS))) + "\n")


CONTO = """A Cheia

Naquele inverno o rio subiu devagar, como quem não quer acordar ninguém. A Maria da Luz viu a água chegar ao primeiro degrau da escada e não disse nada. O marido estava na fábrica; os filhos dormiam.

Pela manhã a água já tinha entrado em casa. A Maria da Luz levantou a arca, levantou as cadeiras, levantou os santos da cómoda. Só não levantou a voz. Os vizinhos gritavam da janela, mas ela continuava a trabalhar em silêncio, porque o silêncio era a única casa que o rio não lhe podia levar.

Ao meio-dia chegou o barco dos bombeiros. Um rapaz novo estendeu-lhe a mão. "Venha, senhora, a casa fica." Ela olhou para a casa como quem olha para um filho. A casa fica, repetiu baixinho, e entrou no barco.

Quando a água desceu, a casa estava de pé, mas já não era a mesma casa. Tinha uma linha escura na parede, à altura do peito, que nenhuma tinta conseguiu tapar. A Maria da Luz passava a mão por essa linha todas as noites. Dizia que era a marca do rio. Os filhos diziam que era a marca dela.

Anos depois, quando a câmara quis demolir o bairro para construir um hotel, a Maria da Luz foi à reunião. Não levou papéis nem advogados. Levou uma fotografia da parede com a linha escura. Pousou-a na mesa e disse apenas: "Esta casa já sobreviveu a uma cheia." Desta vez não ficou em silêncio.
"""


# ---------------------------------------------------------------------------
# 2. Séries históricas (história quantitativa, estatística, séries temporais)
# ---------------------------------------------------------------------------
def gerar_paroquiais():
    linhas = []
    pop = 1800
    for ano in range(1700, 1851):
        base_bat = pop * 0.036
        base_obi = pop * 0.030
        preco = 300 + 0.6 * (ano - 1700) + rnd.gauss(0, 25)
        crise = 0
        if ano in (1709, 1710):
            crise = 1  # inverno rigoroso e fome
        if ano == 1755:
            crise = 2  # sismo
        if ano in (1809, 1810, 1811):
            crise = 1.5  # invasões francesas
        if ano in (1833, 1834):
            crise = 1.2  # cólera
        preco *= 1 + 0.45 * crise
        obitos = int(base_obi * (1 + 0.9 * crise) + rnd.gauss(0, 5))
        batismos = int(base_bat * (1 - 0.25 * crise) + rnd.gauss(0, 5))
        casamentos = int(pop * 0.008 * (1 - 0.3 * crise) + rnd.gauss(0, 2))
        linhas.append([ano, batismos, casamentos, obitos, round(preco)])
        pop += batismos - obitos + rnd.randint(-4, 6)
    escrever_csv("registos_paroquiais.csv", ["ano", "batismos", "casamentos", "obitos", "preco_trigo"], linhas)


def gerar_mensais():
    linhas = []
    for ano in range(1800, 1810):
        for mes in range(1, 13):
            sazonal = 1 + 0.35 * math.cos((mes - 1) * 2 * math.pi / 12)  # mais óbitos no inverno
            tendencia = 1 + 0.02 * (ano - 1800)
            extra = 1.6 if (ano == 1809 and mes in (3, 4, 5)) else 1
            linhas.append([ano, mes, max(0, int(20 * sazonal * tendencia * extra + rnd.gauss(0, 2)))])
    escrever_csv("obitos_mensais.csv", ["ano", "mes", "obitos"], linhas)


# ---------------------------------------------------------------------------
# 3. Redes (análise de redes, redes sociais)
# ---------------------------------------------------------------------------
def gerar_redes():
    db = sqlite3.connect(":memory:")
    with open(os.path.join(ROOT, "arquivo.sql"), encoding="utf-8") as f:
        db.executescript(f.read())
    rows = db.execute(
        """SELECT r.nome, d.nome, COUNT(*) FROM cartas c
           JOIN pessoas r ON r.id = c.remetente_id JOIN pessoas d ON d.id = c.destinatario_id
           GROUP BY r.nome, d.nome ORDER BY r.nome, d.nome"""
    ).fetchall()
    escrever_csv("rede_correspondencia.csv", ["origem", "destino", "cartas"], rows)

    pessoas = [
        ("Adelaide Costa", "F", "costureira", "Bonfim"), ("Bernardo Pinto", "M", "tipógrafo", "Bonfim"),
        ("Carolina Sá", "F", "professora", "Cedofeita"), ("Domingos Reis", "M", "operário têxtil", "Campanhã"),
        ("Emília Barros", "F", "operária têxtil", "Campanhã"), ("Fernando Leal", "M", "advogado", "Cedofeita"),
        ("Glória Antunes", "F", "enfermeira", "Bonfim"), ("Hélder Matos", "M", "carpinteiro", "Campanhã"),
        ("Isaura Neves", "F", "professora", "Cedofeita"), ("Jaime Rocha", "M", "comerciante", "Ribeira"),
        ("Laura Viana", "F", "operária têxtil", "Campanhã"), ("Mário Faria", "M", "tipógrafo", "Bonfim"),
        ("Natália Gomes", "F", "costureira", "Ribeira"), ("Óscar Pires", "M", "médico", "Cedofeita"),
        ("Palmira Lobo", "F", "operária têxtil", "Campanhã"), ("Rui Serrano", "M", "comerciante", "Ribeira"),
    ]
    assoc = {
        "Associação de Socorros Mútuos": ["Adelaide Costa", "Bernardo Pinto", "Domingos Reis", "Hélder Matos", "Mário Faria", "Glória Antunes"],
        "Liga Operária Têxtil": ["Domingos Reis", "Emília Barros", "Laura Viana", "Palmira Lobo", "Hélder Matos"],
        "Grémio dos Tipógrafos": ["Bernardo Pinto", "Mário Faria", "Fernando Leal"],
        "Escola Popular Noturna": ["Carolina Sá", "Isaura Neves", "Emília Barros", "Adelaide Costa", "Natália Gomes"],
        "Associação Comercial": ["Jaime Rocha", "Rui Serrano", "Fernando Leal", "Óscar Pires"],
        "Comissão de Saúde do Bairro": ["Óscar Pires", "Glória Antunes", "Carolina Sá", "Laura Viana"],
    }
    attrs = {p[0]: p for p in pessoas}
    linhas = []
    for a, membros in assoc.items():
        for m in membros:
            _, g, prof, bairro = attrs[m]
            linhas.append([m, g, prof, bairro, a])
    linhas.sort()
    escrever_csv("rede_associacoes.csv", ["pessoa", "genero", "profissao", "bairro", "associacao"], linhas)


# ---------------------------------------------------------------------------
# 4. Espaço (humanidades espaciais, SIG histórico, georreferenciação, cartografia)
# ---------------------------------------------------------------------------
LUGARES = [
    ("Braga", 41.5503, -8.4200, "sé", 11), ("Guimarães", 41.4425, -8.2918, "castelo", 10),
    ("Viana do Castelo", 41.6932, -8.8329, "porto", 13), ("Barcelos", 41.5388, -8.6151, "feira", 13),
    ("Ponte de Lima", 41.7672, -8.5836, "feira", 12), ("Porto", 41.1496, -8.6110, "porto", 12),
    ("Vila do Conde", 41.3533, -8.7476, "porto", 14), ("Amarante", 41.2717, -8.0752, "mosteiro", 13),
    ("Chaves", 41.7404, -7.4686, "castelo", 13), ("Bragança", 41.8058, -6.7572, "castelo", 12),
    ("Vila Real", 41.3006, -7.7441, "feira", 13), ("Lamego", 41.0970, -7.8100, "sé", 12),
    ("Viseu", 40.6566, -7.9125, "sé", 12), ("Aveiro", 40.6405, -8.6538, "porto", 15),
    ("Coimbra", 40.2033, -8.4103, "mosteiro", 12), ("Tibães", 41.5560, -8.4790, "mosteiro", 11),
    ("Arouca", 40.9284, -8.2441, "mosteiro", 10), ("Caminha", 41.8747, -8.8383, "porto", 14),
    ("Valença", 42.0280, -8.6420, "castelo", 13), ("Melgaço", 42.1131, -8.2600, "castelo", 12),
]


def gerar_espaco():
    escrever_csv("lugares_historicos.csv", ["nome", "latitude", "longitude", "tipo", "seculo_fundacao"],
                 [list(l) for l in LUGARES])
    # Mapa antigo (fictício): coordenadas em píxeis relacionadas com lon/lat por uma transformação afim
    a, b, c = 210.0, 8.0, 1980.0     # px_x = a*lon + b*lat + c
    d, e, f = -6.0, -265.0, 11400.0  # px_y = d*lon + e*lat + f
    def px(lon, lat):
        return a * lon + b * lat + c, d * lon + e * lat + f
    controlo = []
    for nome in ["Braga", "Porto", "Bragança", "Coimbra", "Viana do Castelo", "Viseu"]:
        _, lat, lon, _, _ = next(l for l in LUGARES if l[0] == nome)
        x, y = px(lon, lat)
        controlo.append([nome, round(x + rnd.gauss(0, 1.5), 1), round(y + rnd.gauss(0, 1.5), 1), lon, lat])
    escrever_csv("pontos_controlo.csv", ["lugar", "px_x", "px_y", "longitude", "latitude"], controlo)
    sem_coord = []
    for nome in ["Guimarães", "Chaves", "Lamego", "Aveiro", "Caminha", "Arouca"]:
        _, lat, lon, _, _ = next(l for l in LUGARES if l[0] == nome)
        x, y = px(lon, lat)
        sem_coord.append([nome, round(x + rnd.gauss(0, 1.5), 1), round(y + rnd.gauss(0, 1.5), 1)])
    escrever_csv("mapa_antigo_lugares.csv", ["lugar", "px_x", "px_y"], sem_coord)
    # Epidemia (fictícia) de 1599: casos por localidade, mais intensa perto do Porto
    porto = (41.1496, -8.6110)
    linhas = []
    for nome, lat, lon, tipo, _ in LUGARES:
        pop = rnd.randint(800, 6000) if nome not in ("Porto", "Braga", "Coimbra") else rnd.randint(9000, 16000)
        dist = math.dist((lat, lon), porto)
        taxa = max(0.002, 0.08 * math.exp(-dist / 0.5) + rnd.uniform(0, 0.01))
        linhas.append([nome, lat, lon, pop, int(pop * taxa)])
    escrever_csv("epidemia_1599.csv", ["lugar", "latitude", "longitude", "populacao", "casos"], linhas)


# ---------------------------------------------------------------------------
# 5. Imagens (OCR, visão computacional, análise de imagem, análise cultural, multimodal)
# ---------------------------------------------------------------------------
GLIFOS = {
    "A": ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    "C": ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
    "E": ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    "L": ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    "O": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    "R": ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    "S": ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
    "T": ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
}


def glifo_cinzento(letra, ruido):
    return [[max(0, min(255, (30 if bit == "1" else 225) + int(rnd.gauss(0, ruido)))) for bit in linha]
            for linha in GLIFOS[letra]]


def gerar_imagens():
    # Linha digitalizada com a palavra "CARTAS" (cada letra 7x5, separadas por 1 coluna branca)
    palavra = "CARTAS"
    linha = [[] for _ in range(7)]
    for k, letra in enumerate(palavra):
        g = glifo_cinzento(letra, 28)
        for r in range(7):
            linha[r].extend(g[r] + ([235] if k < len(palavra) - 1 else []))
    # Documento: fundo amarelado com manchas e três linhas de "texto"
    doc = []
    for y in range(24):
        row = []
        for x in range(40):
            v = 205 + int(rnd.gauss(0, 12)) - (25 if (x - 30) ** 2 + (y - 18) ** 2 < 12 else 0)
            if y in (4, 5, 11, 12, 18, 19) and 3 <= x <= 36 and rnd.random() < 0.65:
                v = 45 + int(rnd.gauss(0, 15))
            row.append(max(0, min(255, v)))
        doc.append(row)
    # Fotografias 10x10 rotuladas: paisagens (céu claro em cima, terra escura em baixo) e retratos (rosto claro ao centro)
    fotos = []
    for i in range(16):
        rotulo = "paisagem" if i % 2 == 0 else "retrato"
        px = []
        for y in range(10):
            row = []
            for x in range(10):
                if rotulo == "paisagem":
                    v = (215 if y < 4 else 70) + int(rnd.gauss(0, 18))
                else:
                    centro = (x - 4.5) ** 2 + (y - 4) ** 2 < 9
                    v = (200 if centro else 60) + int(rnd.gauss(0, 18))
                row.append(max(0, min(255, v)))
            px.append(row)
        fotos.append({"id": f"FOT-{i + 1:02d}", "rotulo": rotulo, "pixels": px})
    with open(os.path.join(ROOT, "imagens.json"), "w", encoding="utf-8") as f:
        json.dump({"nota": "Imagens fictícias em tons de cinzento (0 = preto, 255 = branco).",
                   "glifos": GLIFOS, "linha_digitalizada": linha, "palavra_verdadeira": palavra,
                   "documento": doc, "fotografias": fotos}, f, ensure_ascii=False)

    # Pinturas (análise cultural): brilho e saturação sobem depois de 1870
    generos = ["retrato", "paisagem", "natureza-morta", "cena urbana"]
    linhas = []
    for i in range(1, 121):
        ano = rnd.randint(1800, 1939)
        genero = rnd.choice(generos)
        brilho = 0.32 + (0.22 if ano > 1870 else 0) + (0.08 if genero == "paisagem" else 0) + rnd.gauss(0, 0.06)
        satur = 0.30 + (0.18 if ano > 1880 else 0) + rnd.gauss(0, 0.07)
        matiz = rnd.choice([30, 40, 50, 200, 210, 120]) + rnd.randint(-10, 10)
        linhas.append([f"PNT-{i:03d}", f"Artista {rnd.randint(1, 30):02d}", ano, genero,
                       round(min(1, max(0, brilho)), 3), round(min(1, max(0, satur)), 3), matiz])
    linhas.sort(key=lambda l: l[2])
    escrever_csv("pinturas.csv", ["id", "artista", "ano", "genero", "brilho", "saturacao", "matiz"], linhas)

    # Cartazes políticos (multimodal), 1974–1990
    slogans = {
        "trabalho": ["Pão, paz, trabalho", "A terra a quem a trabalha", "Emprego para todos"],
        "liberdade": ["Liberdade já", "O povo é quem mais ordena", "Abril sempre"],
        "Europa": ["Portugal na Europa", "Um futuro europeu", "Modernizar o país"],
    }
    linhas = []
    for i in range(1, 41):
        tema = rnd.choice(list(slogans))
        ano = rnd.randint(1974, 1979) if tema != "Europa" else rnd.randint(1980, 1990)
        if tema == "trabalho" and rnd.random() < 0.3:
            ano = rnd.randint(1980, 1990)
        cor = {"trabalho": "vermelho", "liberdade": rnd.choice(["vermelho", "verde"]), "Europa": "azul"}[tema]
        rosto = 1 if rnd.random() < (0.25 if ano < 1980 else 0.7) else 0
        linhas.append([f"CRT-{i:02d}", ano, rnd.choice(slogans[tema]), tema, cor, rosto,
                       round(rnd.uniform(0.3, 0.9), 2)])
    linhas.sort(key=lambda l: l[1])
    escrever_csv("cartazes.csv", ["id", "ano", "slogan", "tema", "cor_dominante", "tem_rosto", "brilho"], linhas)


# ---------------------------------------------------------------------------
# 6. Texto reconhecido automaticamente (OCR, HTR, crowdsourcing)
# ---------------------------------------------------------------------------
def gerar_reconhecimento():
    verdade = ("A Camara Municipal resolveu mandar reparar a ponte de pedra sobre o rio, "
               "que as cheias do inverno passado deixaram em ruina. Os moradores da freguesia "
               "contribuirão com carros de bois e com o seu trabalho.")
    ocr = (verdade.replace("m", "rn", 2).replace("Municipal", "Municipa1").replace("ponte", "pontc")
           .replace("inverno", "invemo").replace("ruina", "ruiua").replace("trabalho", "trabaiho"))
    escrever("ocr_verdade.txt", verdade + "\n")
    escrever("ocr_jornal.txt", ocr + "\n")
    linhas_htr = [
        ("Saibam quantos este instrumento virem", "Saibam quamtos este instrumento virem"),
        ("que no anno do nascimento de nosso senhor", "que no amno do nacimento de nosso snor"),
        ("de mil e setecentos e cinquenta e cinco", "de mil e setecentos e cinquenta e cinco"),
        ("nesta villa de Barcellos e casas de morada", "nesta vila de Barcelos e casas de morada"),
        ("do tabaliam abaixo nomeado appareceram presentes", "do tabaliam abaixo nomeado apareceram presentes"),
        ("Manoel da Sylva e sua molher Maria Fernandes", "Manoel da Silua e sua molher Maria Femandes"),
    ]
    escrever_csv("transcricoes_htr.csv", ["linha", "verdade", "htr"],
                 [[i + 1, v, h] for i, (v, h) in enumerate(linhas_htr)])
    campos = [
        ("REG-01", "nome", "Joaquina Rosa", ["Joaquina Rosa", "Joaquina Rosa", "Joaquim Rosa", "Joaquina Roza"]),
        ("REG-01", "idade", "34", ["34", "34", "54", "34"]),
        ("REG-01", "profissao", "tecedeira", ["tecedeira", "tecedeira", "tecedeira", "tesedeira"]),
        ("REG-02", "nome", "António Gonçalves", ["António Gonçalves", "Antonio Gonçalves", "António Gonçalves", "António Gonçalves"]),
        ("REG-02", "idade", "61", ["61", "67", "61", "61"]),
        ("REG-02", "profissao", "lavrador", ["lavrador", "lavrador", "lavrador", "lavrador"]),
        ("REG-03", "nome", "Custódia Maria", ["Custódia Maria", "Custodia Maria", "Custódia Maria", "Custódia Mária"]),
        ("REG-03", "idade", "28", ["28", "23", "28", "28"]),
        ("REG-03", "profissao", "criada", ["criada", "criada", "cuidada", "criada"]),
    ]
    linhas = []
    for reg, campo, _, vals in campos:
        for v_i, v in enumerate(vals):
            linhas.append([reg, campo, f"vol{v_i + 1}", v])
    escrever_csv("transcricoes_crowd.csv", ["registo", "campo", "voluntario", "transcricao"], linhas)
    contrib = []
    for i in range(1, 41):
        n = int(800 / (i ** 1.1)) + rnd.randint(0, 3)
        contrib.append([f"P{i:02d}", n, rnd.choice(["Norte", "Centro", "Lisboa", "Alentejo", "Algarve", "Diáspora"]),
                        rnd.choice(["18-34", "35-54", "55-74", "75+"]) if i > 5 else "55-74"])
    escrever_csv("contribuicoes.csv", ["participante", "contribuicoes", "regiao", "faixa_etaria"], contrib)


# ---------------------------------------------------------------------------
# 7. Edição crítica, conhecimento e web semântica
# ---------------------------------------------------------------------------
def gerar_conhecimento():
    testemunhos = {
        "A": "Naquele inverno o rio subiu devagar como quem não quer acordar ninguém e a Maria viu a água chegar ao primeiro degrau",
        "B": "Naquele inverno o rio subiu devagar como quem não queria acordar ninguém e a Maria da Luz viu a água chegar ao primeiro degrau",
        "C": "Naquelle inverno o rio cresceu devagar como quem não quer acordar ninguem e a Maria viu a agua chegar ao primeiro degrau",
    }
    with open(os.path.join(ROOT, "testemunhos.json"), "w", encoding="utf-8") as f:
        json.dump({"nota": "Três testemunhos fictícios do início do conto 'A Cheia': A (manuscrito), B (1.ª edição), C (cópia tardia).",
                   "testemunhos": testemunhos}, f, ensure_ascii=False, indent=1)
    EX = "http://exemplo.org/hc/"
    triplos = [
        ("AmeliaSarmento", "rdf:type", "foaf:Person"), ("AmeliaSarmento", "foaf:name", '"Amélia Sarmento"'),
        ("AmeliaSarmento", "ex:profissao", '"Professora"'), ("AmeliaSarmento", "ex:nasceuEm", "Braga"),
        ("RosaTeixeira", "rdf:type", "foaf:Person"), ("RosaTeixeira", "foaf:name", '"Rosa Teixeira"'),
        ("RosaTeixeira", "ex:profissao", '"Escritora"'), ("RosaTeixeira", "ex:nasceuEm", "Lisboa"),
        ("JoaquimFerraz", "rdf:type", "foaf:Person"), ("JoaquimFerraz", "foaf:name", '"Joaquim Ferraz"'),
        ("JoaquimFerraz", "ex:nasceuEm", "Porto"), ("MarieDuval", "rdf:type", "foaf:Person"),
        ("MarieDuval", "foaf:name", '"Marie Duval"'), ("MarieDuval", "ex:nasceuEm", "Paris"),
        ("Carta42", "rdf:type", "ex:Carta"), ("Carta42", "ex:remetente", "AmeliaSarmento"),
        ("Carta42", "ex:destinatario", "RosaTeixeira"), ("Carta42", "dc:date", '"1891-05-12"'),
        ("Carta42", "ex:menciona", "JoaquimFerraz"), ("Carta42", "ex:menciona", "MarieDuval"),
        ("Carta17", "rdf:type", "ex:Carta"), ("Carta17", "ex:remetente", "JoaquimFerraz"),
        ("Carta17", "ex:destinatario", "AmeliaSarmento"), ("Carta17", "dc:date", '"1884-03-02"'),
        ("Carta58", "rdf:type", "ex:Carta"), ("Carta58", "ex:remetente", "MarieDuval"),
        ("Carta58", "ex:destinatario", "RosaTeixeira"), ("Carta58", "dc:date", '"1893-11-20"'),
        ("Braga", "rdf:type", "ex:Cidade"), ("Lisboa", "rdf:type", "ex:Cidade"), ("Porto", "rdf:type", "ex:Cidade"),
        ("Paris", "rdf:type", "ex:Cidade"), ("Braga", "ex:pais", "Portugal"), ("Lisboa", "ex:pais", "Portugal"),
        ("Porto", "ex:pais", "Portugal"), ("Paris", "ex:pais", "Franca"),
        ("ex:Carta", "rdfs:subClassOf", "ex:DocumentoEpistolar"), ("ex:Bilhete", "rdfs:subClassOf", "ex:DocumentoEpistolar"),
        ("ex:DocumentoEpistolar", "rdfs:subClassOf", "ex:Documento"), ("ex:Cidade", "rdfs:subClassOf", "ex:Lugar"),
        ("Bilhete03", "rdf:type", "ex:Bilhete"), ("Bilhete03", "ex:remetente", "RosaTeixeira"),
        ("Bilhete03", "ex:destinatario", "AmeliaSarmento"), ("Bilhete03", "dc:date", '"1895-01-08"'),
    ]
    PREF = {"rdf:": "http://www.w3.org/1999/02/22-rdf-syntax-ns#", "rdfs:": "http://www.w3.org/2000/01/rdf-schema#",
            "foaf:": "http://xmlns.com/foaf/0.1/", "dc:": "http://purl.org/dc/terms/", "ex:": EX + "voc/"}

    def iri(t):
        if t.startswith('"'):
            return t
        for p, base in PREF.items():
            if t.startswith(p):
                return f"<{base}{t[len(p):]}>"
        return f"<{EX}{t}>"
    linhas = [f"{iri(s)} {iri(p)} {iri(o)} ." for s, p, o in triplos]
    escrever("grafo_correspondencia.nt", "# Grafo de conhecimento fictício (N-Triples)\n" + "\n".join(linhas) + "\n")


# ---------------------------------------------------------------------------
# 8. Arquivo, preservação, curadoria, humanidades públicas e críticas
# ---------------------------------------------------------------------------
def gerar_arquivo():
    inv = [
        ("PT/CMS", "fundo", "Casa-Museu Sarmento", "1840-1950"),
        ("PT/CMS/A", "secção", "Família Sarmento", "1840-1930"),
        ("PT/CMS/A/01", "série", "Correspondência", "1878-1915"),
        ("PT/CMS/A/01/0017", "documento", "Carta de Joaquim Ferraz a Amélia Sarmento", "1884"),
        ("PT/CMS/A/01/0042", "documento", "Carta de Amélia Sarmento a Rosa Teixeira", "1891"),
        ("PT/CMS/A/01/0058", "documento", "Carta de Marie Duval a Rosa Teixeira", "1893"),
        ("PT/CMS/A/02", "série", "Fotografias", "1880-1930"),
        ("PT/CMS/A/02/0003", "documento", "Retrato de estúdio de Amélia Sarmento", "1890"),
        ("PT/CMS/B", "secção", "Escola de Meninas", "1885-1920"),
        ("PT/CMS/B/01", "série", "Livros de matrícula", "1885-1920"),
        ("PT/CMS/B/01/0001", "documento", "Livro de matrícula n.º 1", "1885-1899"),
        ("PT/CMS/B/01/0002", "documento", "Livro de matrícula n.º 2", "1900-1920"),
        ("PT/CMS/B/02", "série", "Correspondência com a inspeção", "1890-1910"),
    ]
    escrever_csv("inventario_fundo.csv", ["codigo", "nivel", "titulo", "datas"], [list(r) for r in inv])
    ficheiros = {
        "carta_0042.txt": "Minha querida Rosa, recebi a tua carta de 28 do mez passado.",
        "carta_0017.txt": "Exma. Senhora, envio as caixas de papel pedidas.",
        "retrato_0003.txt": "[imagem digitalizada: retrato de estúdio, 1890]",
        "matricula_0001.txt": "Livro de matrícula n.º 1 — 1885 a 1899 — 212 alunas.",
    }
    manifesto = []
    for nome, conteudo in ficheiros.items():
        manifesto.append([nome, hashlib.sha256(conteudo.encode("utf-8")).hexdigest(), "2019-06-03"])
    # Um dos ficheiros foi alterado depois de registado (corrupção silenciosa)
    ficheiros["retrato_0003.txt"] = "[imagem digitalizada: retrato de estúdio, 1891]"
    with open(os.path.join(ROOT, "preservacao.json"), "w", encoding="utf-8") as f:
        json.dump({"nota": "Ficheiros fictícios de um repositório digital e o manifesto de somas de verificação registado em 2019.",
                   "ficheiros": ficheiros, "manifesto": [{"ficheiro": n, "sha256": h, "registado": d} for n, h, d in manifesto]},
                  f, ensure_ascii=False, indent=1)
    meta = [
        ["OBJ-001", "Painel de figura avulsa", "1735", "Azulejo", "Coleção Municipal", "CC BY 4.0"],
        ["OBJ-002", "Vista do rio", "c. 1939", "fotografia", "Coleção Municipal", ""],
        ["OBJ-003", "Carta de aforamento", "1712-03-04", "Manuscrito", "Arquivo Diocesano", "CC BY 4.0"],
        ["OBJ-004", "Retrato de estúdio", "1890", "Fotografia", "", "CC0"],
        ["OBJ-005", "Almanaque", "séc. XIX", "Livro impresso", "Casa-Museu Sarmento", "CC BY 4.0"],
        ["OBJ-003", "Carta de aforamento", "1712-03-04", "Manuscrito", "Arquivo Diocesano", "CC BY 4.0"],
        ["OBJ-006", "", "1655", "Mapa", "Arquivo Diocesano", "CC BY-SA 4.0"],
        ["OBJ-007", "Lenço de namorados", "1901", "têxtil", "Coleção Municipal", "CC BY 4.0"],
        ["OBJ-008", "Talha de azeite", "1780", "Cerâmica", "Casa-Museu Sarmento", "todos os direitos reservados"],
    ]
    escrever_csv("metadados_colecao.csv", ["identificador", "titulo", "data", "tipo", "colecao", "licenca"], meta)
    forum = [
        ("2023-02-01 09:12", "inquilina_porto", "Recebi hoje a carta de despejo. Alguém sabe se a lei nos protege? @joao_m tu passaste pelo mesmo"),
        ("2023-02-01 10:40", "joao_m", "@inquilina_porto passei sim. Liga para a associação de inquilinos, ajudaram-me muito"),
        ("2023-02-02 22:05", "maria.r", "No meu prédio já só restam duas famílias. O resto é alojamento local"),
        ("2023-02-03 08:30", "inquilina_porto", "Obrigada @joao_m. Vou à reunião de quinta na junta"),
        ("2023-02-05 19:17", "rui_bairro", "Fizemos um abaixo-assinado com 300 nomes. Partilhem!"),
        ("2023-02-06 13:02", "maria.r", "@rui_bairro assinei. Contem comigo para a manifestação"),
        ("2023-02-09 21:48", "anon_23", "Isto é tudo culpa dos turistas, querem é tirar-nos daqui"),
        ("2023-02-10 07:55", "joao_m", "@anon_23 não são os turistas, são as regras do mercado. Há que falar com a câmara"),
    ]
    escrever_csv("forum_habitacao.csv", ["data", "utilizador", "texto"], [list(r) for r in forum])
    # Representação num arquivo digitalizado (humanidades digitais críticas)
    linhas = []
    for i in range(1, 201):
        genero = "F" if rnd.random() < 0.18 else "M"
        regiao = rnd.choices(["Lisboa", "Porto", "Norte interior", "Centro", "Sul"], [0.45, 0.25, 0.1, 0.12, 0.08])[0]
        digit = rnd.random() < (0.75 if regiao in ("Lisboa", "Porto") else 0.35)
        linhas.append([f"DOC-{i:03d}", genero, regiao, int(digit)])
    escrever_csv("arquivo_digitalizado.csv", ["documento", "genero_autor", "regiao", "digitalizado"], linhas)
    # Jornalismo de dados: rendas e salários por concelho (fictícios)
    conc = ["Lisboa", "Porto", "Braga", "Coimbra", "Faro", "Évora", "Viseu", "Setúbal", "Aveiro", "Leiria"]
    linhas = []
    for c in conc:
        r15 = rnd.randint(380, 700) if c not in ("Lisboa", "Porto", "Faro") else rnd.randint(650, 900)
        cresc = rnd.uniform(0.25, 0.55) if c not in ("Lisboa", "Porto", "Faro") else rnd.uniform(0.6, 0.95)
        sal = rnd.randint(980, 1250) if c != "Lisboa" else 1450
        linhas.append([c, r15, int(r15 * (1 + cresc)), sal])
    escrever_csv("rendas_concelhos.csv", ["concelho", "renda_2015", "renda_2023", "salario_mediano_2023"], linhas)
    cronologia = [
        {"ano": 1878, "titulo": "Primeira carta conservada", "texto": "Começa a correspondência de Amélia Sarmento."},
        {"ano": 1885, "titulo": "Abre a Escola de Meninas", "texto": "Amélia funda uma escola em Braga."},
        {"ano": 1891, "titulo": "Carta a Rosa Teixeira", "texto": "Notícias do livro de Rosa e da escola."},
        {"ano": 1893, "titulo": "A tradução francesa", "texto": "Marie Duval traduz o livro de Rosa para francês."},
        {"ano": 1909, "titulo": "A cheia", "texto": "O rio inunda o bairro; a casa sobrevive."},
        {"ano": 1915, "titulo": "Última carta", "texto": "Termina a série de correspondência conservada."},
    ]
    with open(os.path.join(ROOT, "cronologia.json"), "w", encoding="utf-8") as f:
        json.dump({"nota": "Cronologia fictícia.", "eventos": cronologia}, f, ensure_ascii=False, indent=1)


def main():
    gerar_corpus()
    gerar_lexico()
    gerar_stopwords()
    escrever("conto_a_cheia.txt", CONTO)
    gerar_paroquiais()
    gerar_mensais()
    gerar_redes()
    gerar_espaco()
    gerar_imagens()
    gerar_reconhecimento()
    gerar_conhecimento()
    gerar_arquivo()
    files = sorted(f for f in os.listdir(ROOT) if f != "manifest.json")
    with open(os.path.join(ROOT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"files": files}, f)
    print(len(files), "ficheiros:", ", ".join(files))


if __name__ == "__main__":
    main()
