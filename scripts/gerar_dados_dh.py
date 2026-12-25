"""Gera os conjuntos de dados (fictícios) dos cursos de SQL, XML/TEI e JavaScript.

Cria em public/dados/:
  - arquivo.sql              base de dados SQLite: arquivo epistolar + coleção de museu
  - colecao.json             coleção de objetos patrimoniais (para JavaScript)
  - carta_tei.xml            uma carta codificada em TEI
  - correspondencia_tei.xml  corpus TEI com quatro cartas
e atualiza manifest.json com todos os ficheiros da pasta.

Todos os nomes, cartas e objetos são inventados, para fins pedagógicos.
Uso: python3 scripts/gerar_dados_dh.py
"""
import json
import os
import random

ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "dados")
rnd = random.Random(1891)

LUGARES = [
    (1, "Braga", "Portugal", 41.5503, -8.4200),
    (2, "Porto", "Portugal", 41.1496, -8.6110),
    (3, "Lisboa", "Portugal", 38.7223, -9.1393),
    (4, "Coimbra", "Portugal", 40.2033, -8.4103),
    (5, "Paris", "França", 48.8566, 2.3522),
    (6, "Viana do Castelo", "Portugal", 41.6918, -8.8344),
    (7, "Hamburgo", "Alemanha", 53.5511, 9.9937),
    (8, "Funchal", "Portugal", 32.6669, -16.9241),
]

PESSOAS = [
    (1, "Amélia Sarmento", "F", 1858, "Professora", 1),
    (2, "Joaquim Ferraz", "M", 1851, "Comerciante", 2),
    (3, "Rosa Teixeira", "F", 1862, "Escritora", 3),
    (4, "Henrique Lacerda", "M", 1845, "Médico", 4),
    (5, "Marie Duval", "F", 1860, "Tradutora", 5),
    (6, "António Brandão", "M", 1870, "Tipógrafo", 2),
    (7, "Luísa Meireles", "F", 1875, "Fotógrafa", 3),
    (8, "Manuel Quintela", "M", 1849, "Padre", 6),
    (9, "Clara Vasconcelos", "F", 1880, "Enfermeira", 4),
    (10, "Ernesto Valadares", "M", 1866, "Jornalista", 3),
    (11, "Teresa Alvim", "F", 1872, "Bordadeira", 1),
    (12, "Paul Werner", "M", 1855, "Livreiro", 7),
]

ASSUNTOS = ["família", "edição de livro", "saúde", "negócios", "viagem", "política", "educação", "religião"]

# Ligações mais prováveis (para formar uma rede com centros e periferias)
PARES = [(1, 3), (3, 1), (1, 2), (2, 1), (3, 5), (5, 3), (3, 10), (10, 3), (4, 9), (9, 4), (2, 6), (6, 2),
         (12, 2), (2, 12), (8, 1), (1, 11), (11, 1), (7, 10), (10, 7), (4, 1), (5, 12)]


def gerar_cartas():
    cartas = []
    for i in range(1, 49):
        rem, dest = rnd.choice(PARES)
        ano = rnd.randint(1878, 1915)
        mes, dia = rnd.randint(1, 12), rnd.randint(1, 28)
        lugar = dict((p[0], p[5]) for p in PESSOAS)[rem]
        if rem == 5:
            lingua = "fr"
        elif rem == 12:
            lingua = "de" if rnd.random() < 0.7 else "pt"
        elif dest in (5, 12) and rnd.random() < 0.5:
            lingua = "fr"
        else:
            lingua = "pt"
        assunto = rnd.choice(ASSUNTOS)
        if rem in (2, 12, 6) and rnd.random() < 0.5:
            assunto = "negócios" if rem != 6 else "edição de livro"
        palavras = rnd.randint(120, 1400)
        digital = 1 if rnd.random() < 0.7 else 0
        cartas.append((i, rem, dest, f"{ano:04d}-{mes:02d}-{dia:02d}", lugar, lingua, assunto, palavras, digital))
    return cartas


TIPOS = [
    ("Azulejo", "faiança", (17, 19)),
    ("Fotografia", "papel albuminado", (19, 20)),
    ("Manuscrito", "papel", (16, 19)),
    ("Têxtil", "linho", (18, 20)),
    ("Cerâmica", "barro vidrado", (16, 19)),
    ("Livro impresso", "papel", (16, 19)),
    ("Mapa", "papel", (17, 19)),
]
TITULOS = {
    "Azulejo": ["Painel de figura avulsa", "Azulejo de padrão", "Silhar com cena de caça", "Registo de santo"],
    "Fotografia": ["Retrato de estúdio", "Vista do rio", "Feira de gado", "Grupo escolar"],
    "Manuscrito": ["Livro de receitas", "Carta de aforamento", "Diário de viagem", "Caderno de contas"],
    "Têxtil": ["Lenço de namorados", "Colcha bordada", "Toalha de altar"],
    "Cerâmica": ["Bilha de água", "Prato decorativo", "Talha de azeite"],
    "Livro impresso": ["Cartilha escolar", "Almanaque", "Livro de horas"],
    "Mapa": ["Carta corográfica", "Planta da cidade", "Mapa de estradas"],
}
COLECOES = ["Coleção Municipal", "Arquivo Diocesano", "Casa-Museu Sarmento"]
ESTADOS = ["bom", "razoável", "frágil"]


def gerar_objetos():
    objetos = []
    for i in range(1, 37):
        tipo, material, (s0, s1) = TIPOS[(i - 1) % len(TIPOS)]
        titulo = rnd.choice(TITULOS[tipo])
        seculo = rnd.randint(s0, s1)
        ano = (seculo - 1) * 100 + rnd.randint(1, 99)
        objetos.append({
            "id": i,
            "titulo": titulo,
            "tipo": tipo,
            "material": material,
            "seculo": seculo,
            "ano": ano,
            "colecao": rnd.choice(COLECOES),
            "lugar_id": rnd.choice([1, 1, 2, 3, 4, 6, 8]),
            "estado": rnd.choice(ESTADOS),
            "digitalizado": rnd.random() < 0.6,
        })
    return objetos


def q(v):
    if v is None:
        return "NULL"
    if isinstance(v, bool):
        return "1" if v else "0"
    if isinstance(v, (int, float)):
        return str(v)
    return "'" + str(v).replace("'", "''") + "'"


def escrever_sql(cartas, objetos):
    linhas = [
        "-- Base de dados fictícia de um arquivo epistolar e de uma coleção patrimonial (fins pedagógicos).",
        "CREATE TABLE lugares (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, pais TEXT, latitude REAL, longitude REAL);",
        "CREATE TABLE pessoas (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, genero TEXT, nascimento INTEGER, profissao TEXT, lugar_id INTEGER REFERENCES lugares(id));",
        "CREATE TABLE cartas (id INTEGER PRIMARY KEY, remetente_id INTEGER REFERENCES pessoas(id), destinatario_id INTEGER REFERENCES pessoas(id), data TEXT, lugar_id INTEGER REFERENCES lugares(id), lingua TEXT, assunto TEXT, palavras INTEGER, digitalizada INTEGER);",
        "CREATE TABLE objetos (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL, tipo TEXT, material TEXT, seculo INTEGER, ano INTEGER, colecao TEXT, lugar_id INTEGER REFERENCES lugares(id), estado TEXT, digitalizado INTEGER);",
    ]
    for l in LUGARES:
        linhas.append(f"INSERT INTO lugares VALUES ({', '.join(q(x) for x in l)});")
    for p in PESSOAS:
        linhas.append(f"INSERT INTO pessoas VALUES ({', '.join(q(x) for x in p)});")
    for c in cartas:
        linhas.append(f"INSERT INTO cartas VALUES ({', '.join(q(x) for x in c)});")
    for o in objetos:
        vals = [o["id"], o["titulo"], o["tipo"], o["material"], o["seculo"], o["ano"], o["colecao"], o["lugar_id"], o["estado"], o["digitalizado"]]
        linhas.append(f"INSERT INTO objetos VALUES ({', '.join(q(x) for x in vals)});")
    with open(os.path.join(ROOT, "arquivo.sql"), "w", encoding="utf-8") as f:
        f.write("\n".join(linhas) + "\n")


def escrever_json(objetos):
    nomes = dict((l[0], l[1]) for l in LUGARES)
    registos = []
    for o in objetos:
        tags = [o["tipo"].lower(), o["material"], f"século {o['seculo']}"]
        if o["estado"] == "frágil":
            tags.append("conservação")
        registos.append({
            "id": f"OBJ-{o['id']:03d}",
            "titulo": o["titulo"],
            "tipo": o["tipo"],
            "ano": o["ano"],
            "seculo": o["seculo"],
            "colecao": o["colecao"],
            "lugar": nomes[o["lugar_id"]],
            "estado": o["estado"],
            "digitalizado": o["digitalizado"],
            "tags": tags,
        })
    with open(os.path.join(ROOT, "colecao.json"), "w", encoding="utf-8") as f:
        json.dump({"fonte": "Coleção fictícia para fins pedagógicos", "objetos": registos}, f, ensure_ascii=False, indent=1)


CARTA_TEI = """<?xml version="1.0" encoding="UTF-8"?>
<TEI xmlns="http://www.tei-c.org/ns/1.0">
  <teiHeader>
    <fileDesc>
      <titleStmt>
        <title>Carta de Amélia Sarmento a Rosa Teixeira, Braga, 12 de maio de 1891</title>
        <author>Amélia Sarmento</author>
        <respStmt>
          <resp>Transcrição e codificação</resp>
          <name>Equipa HumanCode</name>
        </respStmt>
      </titleStmt>
      <publicationStmt>
        <p>Documento fictício criado para fins pedagógicos.</p>
      </publicationStmt>
      <sourceDesc>
        <msDesc>
          <msIdentifier>
            <settlement>Braga</settlement>
            <repository>Casa-Museu Sarmento</repository>
            <idno>CMS-CART-0042</idno>
          </msIdentifier>
          <physDesc>
            <objectDesc><supportDesc><support>Papel de carta, duas folhas</support></supportDesc></objectDesc>
          </physDesc>
        </msDesc>
      </sourceDesc>
    </fileDesc>
    <profileDesc>
      <correspDesc>
        <correspAction type="sent">
          <persName ref="#AS">Amélia Sarmento</persName>
          <placeName ref="#BRG">Braga</placeName>
          <date when="1891-05-12">12 de maio de 1891</date>
        </correspAction>
        <correspAction type="received">
          <persName ref="#RT">Rosa Teixeira</persName>
          <placeName ref="#LIS">Lisboa</placeName>
        </correspAction>
      </correspDesc>
      <langUsage><language ident="pt">Português</language></langUsage>
    </profileDesc>
  </teiHeader>
  <text>
    <body>
      <div type="letter">
        <opener>
          <dateline><placeName ref="#BRG">Braga</placeName>, <date when="1891-05-12">12 de Maio de 1891</date></dateline>
          <salute>Minha querida <persName ref="#RT">Rosa</persName>,</salute>
        </opener>
        <p>Recebi a tua carta de <date when="1891-04-28">28 do mez passado</date> e fiquei muito contente com as noticias do teu livro.
          O Sr. <persName ref="#JF">Joaquim Ferraz</persName> esteve cá em casa e prometeu levar os exemplares para o
          <placeName ref="#OPO">Porto</placeName> na <choice><abbr>prox.</abbr><expan>próxima</expan></choice> semana.</p>
        <p>A escola reabriu e tenho agora <num value="34">trinta e quatro</num> meninas.
          <del rend="strikethrough">Não sei</del><add place="above">Ainda não sei</add> se o inspector nos dará os livros que pedimos.
          Escreve-me sobre <persName ref="#MD">Madame Duval</persName> e a tradução para <placeName ref="#PAR">Paris</placeName>.</p>
        <closer>
          <salute>Um abraço muito apertado da tua</salute>
          <signed><persName ref="#AS">Amélia</persName></signed>
        </closer>
        <postscript>
          <p>P.S. — <choice><sic>Mandote</sic><corr>Mando-te</corr></choice> junto o retrato tirado pela
            <persName ref="#LM">Luísa Meireles</persName>.<note type="editorial">A fotografia não se conserva junto da carta.</note></p>
        </postscript>
      </div>
    </body>
  </text>
</TEI>
"""

CARTAS_CORPUS = [
    ("CMS-CART-0017", "Joaquim Ferraz", "#JF", "Porto", "Amélia Sarmento", "#AS", "Braga", "1884-03-02", "negócios",
     "Envio as caixas de papel pedidas e a conta do mez de Fevereiro."),
    ("CMS-CART-0042", "Amélia Sarmento", "#AS", "Braga", "Rosa Teixeira", "#RT", "Lisboa", "1891-05-12", "educação",
     "A escola reabriu e tenho agora trinta e quatro meninas."),
    ("CMS-CART-0058", "Marie Duval", "#MD", "Paris", "Rosa Teixeira", "#RT", "Lisboa", "1893-11-20", "edição de livro",
     "La traduction avance lentement, mais l'éditeur est patient."),
    ("CMS-CART-0071", "Rosa Teixeira", "#RT", "Lisboa", "Ernesto Valadares", "#EV", "Lisboa", "1902-06-08", "política",
     "Li o seu artigo sobre as escolas operárias e concordo com quase tudo."),
]


def escrever_tei():
    with open(os.path.join(ROOT, "carta_tei.xml"), "w", encoding="utf-8") as f:
        f.write(CARTA_TEI)
    partes = ['<?xml version="1.0" encoding="UTF-8"?>',
              '<teiCorpus xmlns="http://www.tei-c.org/ns/1.0">',
              "  <teiHeader><fileDesc><titleStmt><title>Correspondência da Casa-Museu Sarmento (amostra)</title></titleStmt>",
              "  <publicationStmt><p>Corpus fictício criado para fins pedagógicos.</p></publicationStmt>",
              "  <sourceDesc><p>Quatro cartas inventadas.</p></sourceDesc></fileDesc></teiHeader>"]
    for idno, rem, rref, rlug, dest, dref, dlug, data, assunto, texto in CARTAS_CORPUS:
        lang = "fr" if rem == "Marie Duval" else "pt"
        partes.append(f"""  <TEI xml:id="{idno}">
    <teiHeader>
      <fileDesc>
        <titleStmt><title>Carta de {rem} a {dest}</title></titleStmt>
        <publicationStmt><p>Fictícia.</p></publicationStmt>
        <sourceDesc><msDesc><msIdentifier><repository>Casa-Museu Sarmento</repository><idno>{idno}</idno></msIdentifier></msDesc></sourceDesc>
      </fileDesc>
      <profileDesc>
        <correspDesc>
          <correspAction type="sent"><persName ref="{rref}">{rem}</persName><placeName>{rlug}</placeName><date when="{data}"/></correspAction>
          <correspAction type="received"><persName ref="{dref}">{dest}</persName><placeName>{dlug}</placeName></correspAction>
        </correspDesc>
        <textClass><keywords><term>{assunto}</term></keywords></textClass>
        <langUsage><language ident="{lang}"/></langUsage>
      </profileDesc>
    </teiHeader>
    <text><body><div type="letter"><p>{texto}</p></div></body></text>
  </TEI>""")
    partes.append("</teiCorpus>")
    with open(os.path.join(ROOT, "correspondencia_tei.xml"), "w", encoding="utf-8") as f:
        f.write("\n".join(partes) + "\n")


def main():
    cartas = gerar_cartas()
    objetos = gerar_objetos()
    escrever_sql(cartas, objetos)
    escrever_json(objetos)
    escrever_tei()
    files = sorted(f for f in os.listdir(ROOT) if f != "manifest.json")
    with open(os.path.join(ROOT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"files": files}, f)
    print("Gerado:", ", ".join(files))


if __name__ == "__main__":
    main()
