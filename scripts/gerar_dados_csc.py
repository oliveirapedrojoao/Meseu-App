#!/usr/bin/env python3
"""Gera os dados fictícios dos cursos de ciências sociais computacionais (unidades 14 a 17).

Tudo se passa na Ribeira, uma cidade inventada, em 2024: a câmara anuncia uma zona sem
carros no centro e a decisão vai a referendo local. Há uma rede social (Praça), um jornal
(Jornal da Ribeira), um inquérito e uma tabela de municípios. Nenhuma pessoa, conta,
notícia ou município é real. Os mesmos dados são recolhidos, preparados e analisados em
lições diferentes, para se poder seguir um estudo do princípio ao fim.

Uso: python3 scripts/gerar_dados_csc.py
Escreve em public/dados/ e atualiza manifest.json com todos os ficheiros da pasta.
"""
import csv
import html
import io
import json
import math
import os
import random
from datetime import date, datetime, timedelta

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "dados")
rnd = random.Random(2024)


def escreve(nome, texto):
    with open(os.path.join(ROOT, nome), "w", encoding="utf-8", newline="") as f:
        f.write(texto)


def escreve_csv(nome, linhas):
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=list(linhas[0]), lineterminator="\n")
    w.writeheader()
    w.writerows(linhas)
    escreve(nome, buf.getvalue())


# --- Contas da Praça -----------------------------------------------------------------
BAIRROS = ["Centro", "Alta", "Porto Velho", "Estação", "Campo Novo"]
FAVOR = ["marta_rua", "pedala_ribeira", "ines_alta", "tomas_bici", "avo_celeste", "respira_centro", "luis_passeio", "carla_escola",
         "nuno_mapas", "sara_verde", "rui_andante", "clube_a_pe", "joana_arq", "bia_centro", "hugo_urbano", "dina_saude", "paulo_t", "leonor_v"]
CONTRA = ["cafe_central", "ze_taxis", "talho_moderno", "comercio_unido", "alice_loja", "vitor_carga", "oficina_norte", "fatima_pv",
          "antonio_alta", "garagem_sul", "rosa_flores", "mario_estacao", "lojistas_rib", "celso_p", "teresa_bus", "dario_campo"]
NEUTRA = ["jornal_ribeira", "camara_ribeira", "junta_centro", "biblioteca_rib", "radio_ribeira", "escola_estacao"]
FORA = ["poemas_do_rio", "receitas_da_lu", "cineclube_rib", "futebol_campo", "gatos_da_alta", "arquivo_rib"]
TIPO = {"jornal_ribeira": "media", "radio_ribeira": "media", "camara_ribeira": "instituição", "junta_centro": "instituição",
        "biblioteca_rib": "instituição", "escola_estacao": "instituição", "arquivo_rib": "instituição",
        "pedala_ribeira": "associação", "respira_centro": "associação", "clube_a_pe": "associação", "cineclube_rib": "associação",
        "comercio_unido": "associação", "lojistas_rib": "associação", "futebol_campo": "associação",
        "cafe_central": "comércio", "talho_moderno": "comércio", "alice_loja": "comércio", "oficina_norte": "comércio",
        "garagem_sul": "comércio", "rosa_flores": "comércio", "ze_taxis": "comércio", "vitor_carga": "comércio"}
SEGUIDORES = {"jornal_ribeira": 9200, "camara_ribeira": 7400, "radio_ribeira": 5100, "junta_centro": 2100, "biblioteca_rib": 1300,
              "pedala_ribeira": 1850, "comercio_unido": 1620, "respira_centro": 980, "lojistas_rib": 740, "cineclube_rib": 1100}
contas = []
posicao = {}
for grupo, nomes in (("favor", FAVOR), ("contra", CONTRA), ("neutra", NEUTRA), ("outra", FORA)):
    for n in nomes:
        posicao[n] = grupo
nomes = list(posicao)
rnd.shuffle(nomes)
for i, n in enumerate(nomes, 1):
    contas.append({
        "conta_id": i, "conta": n, "tipo": TIPO.get(n, "pessoa"), "bairro": rnd.choices(BAIRROS, [5, 3, 3, 2, 2])[0],
        "posicao": posicao[n], "seguidores": SEGUIDORES.get(n, int(rnd.lognormvariate(4.9, 0.7))),
        "criada_em": (date(2016, 1, 1) + timedelta(days=rnd.randrange(2900))).isoformat(),
    })
por_nome = {c["conta"]: c for c in contas}

# --- Quem segue quem: bolhas de opinião, instituições ao centro, algumas pontes ---------
PONTES = {"teresa_bus", "junta_centro", "jornal_ribeira", "joana_arq"}
atracao = {n: math.log(por_nome[n]["seguidores"]) / 6 for n in nomes}
arestas = set()
for a in nomes:
    for b in nomes:
        if a == b:
            continue
        pa, pb = posicao[a], posicao[b]
        if pb == "neutra":
            p = 0.42 if pa != "outra" else 0.18
        elif pa == pb:
            p = 0.30
        elif pa == "neutra":
            p = 0.10
        elif {pa, pb} == {"favor", "contra"}:
            p = 0.14 if (a in PONTES or b in PONTES) else 0.012
        else:
            p = 0.03
        if rnd.random() < p * atracao[b]:
            arestas.add((a, b))
for a in nomes:  # ninguém fica isolado
    if not any(a in e for e in arestas):
        arestas.add((a, "jornal_ribeira"))
escreve_csv("praca_seguidores.csv", [{"seguidor": a, "seguida": b} for a, b in sorted(arestas)])

# --- Publicações --------------------------------------------------------------------------
ANUNCIO, REFERENDO = date(2024, 3, 10), date(2024, 4, 7)
FRASES = {
    "favor": [
        "Hoje atravessei o centro a pé sem medo dos carros. É isto que queremos todos os dias #ZonaSemCarros",
        "Menos fumo, mais crianças na rua. #ZonaSemCarros #RuaParaTodos",
        "O ar do largo está melhor desde o teste de domingo. Os dados estão aqui https://jornal.example/noticias/qualidade-do-ar",
        "As ruas são de quem as vive, não de quem estaciona #RuaParaTodos",
        "Fui de bicicleta ao mercado e sobrou-me tempo para um café #ZonaSemCarros",
        "Uma cidade para pessoas também é boa para as lojas. Quem passa a pé, entra #ZonaSemCarros",
        "Precisamos de mais autocarros e de passeios largos, não de mais estacionamento #RuaParaTodos",
        "Dia 7 de abril, vota sim no referendo #ZonaSemCarros #ReferendoRibeira",
        "A minha avó voltou a passear no centro ao domingo #ZonaSemCarros",
        "Obrigado a quem veio à caminhada pelo centro! #RuaParaTodos",
    ],
    "contra": [
        "Sem carros não há clientes e sem clientes não há lojas #SalvarOComércio",
        "Quem carrega as caixas até à loja? Ninguém nos perguntou nada #SalvarOComércio",
        "Moro longe e não tenho autocarro à noite. Como venho trabalhar? #CentroVivo",
        "Vendi metade do costume no domingo do teste #SalvarOComércio",
        "Primeiro façam transportes, depois fechem ruas #CentroVivo",
        "O estacionamento do centro já é pouco, agora querem acabar com ele #SalvarOComércio",
        "Lê-se cada coisa no jornal https://jornal.example/noticias/comerciantes-pedem-tempo #CentroVivo",
        "Dia 7 de abril, vota não no referendo #CentroVivo #ReferendoRibeira",
        "Os táxis também são transporte público #CentroVivo",
        "Queremos um centro vivo, não um centro vazio #CentroVivo",
    ],
    "neutra": [
        "A câmara apresentou hoje o plano para o centro https://jornal.example/noticias/zona-sem-carros-anunciada",
        "Sessão de esclarecimento sobre o #ReferendoRibeira na sexta, às 21h, na biblioteca",
        "Todas as perguntas sobre o plano respondidas aqui https://jornal.example/noticias/perguntas-e-respostas #ReferendoRibeira",
        "Debate de hoje com moradores e comerciantes. Obrigado a quem participou #ReferendoRibeira",
        "Horários especiais dos autocarros no domingo https://jornal.example/noticias/autocarros-ao-domingo",
        "Sabias que o centro já foi zona de peões nos anos 80? Fotografias na nossa página",
        "Lembramos que as mesas de voto abrem às 8h no domingo #ReferendoRibeira",
    ],
}
ANTES = {  # antes do anúncio ainda ninguém fala de referendo
    "favor": ["Mais um domingo com o largo cheio de carros #RuaParaTodos", "Os passeios da rua direita não servem a ninguém #RuaParaTodos",
              "Quem anda a pé nesta cidade precisa de sete vidas #RuaParaTodos"],
    "contra": ["Vinte minutos à procura de lugar para estacionar #CentroVivo", "Mais uma loja fechada na rua direita #SalvarOComércio",
               "O autocarro voltou a não aparecer #CentroVivo"],
    "neutra": ["Horários novos dos autocarros ao domingo https://jornal.example/noticias/autocarros-ao-domingo", "Aviso de cheia para o fim de semana no Porto Velho"],
}
PROPRIAS = {  # contas que falam de outras coisas
    "poemas_do_rio": ["O rio corre devagar e eu também #poesia", "Um verso por dia, faça chuva ou faça sol #poesia"],
    "receitas_da_lu": ["Hoje há sopa de abóbora com gengibre #receitas", "Arroz de tomate para seis, sem segredos #receitas"],
    "cineclube_rib": ["Sessão dupla de cinema mudo na quinta #cinema", "Cinema ao ar livre este sábado #cinema"],
    "futebol_campo": ["Vitória por 2 a 1! Grande jogo #futebol", "Treino aberto no domingo de manhã #futebol"],
    "gatos_da_alta": ["Este gato manda na rua inteira #gatos", "Procura-se dono para um gato preto e branco #gatos"],
    "arquivo_rib": ["Encontrámos uma planta da cidade de 1912 no arquivo #história", "Carta do arquivo de hoje: um pedido de emprego de 1931 #história"],
}
MENCAO = ["{t} @{m}", "@{m} {t}", "{t} O que achas, @{m}?", "@{m} @{m2} {t}"]
publicacoes = []
dias = [date(2024, 2, 26) + timedelta(days=i) for i in range(50)]
def intensidade(d, grupo):
    if grupo == "outra":
        return 1
    base = 0.4 if d < ANUNCIO else 1.0
    return base + 4 * math.exp(-abs((d - ANUNCIO).days) / 1.6) + 5 * math.exp(-abs((d - REFERENDO).days) / 2.0)
quotas = [(n, 1 + int(rnd.paretovariate(1.05))) for n in nomes]
for n, q in quotas:
    g = posicao[n]
    for _ in range(min(q, 18)):
        d = rnd.choices(dias, [intensidade(x, g) for x in dias])[0]
        candidatas = PROPRIAS[n] if g == "outra" else ANTES[g] if d < ANUNCIO else [
            x for x in FRASES[g] if d <= REFERENDO or not any(k in x for k in ("Referendo", "abril", "plano"))]
        texto = rnd.choice(candidatas)
        if rnd.random() < 0.62:
            r = rnd.random()
            alvos = [x for x in nomes if x != n and (posicao[x] == g if r < 0.72 else posicao[x] == "neutra" if r < 0.86 else {posicao[x], g} == {"favor", "contra"})]
            alvos = alvos or [x for x in nomes if x != n]
            m, m2 = rnd.sample(alvos, 2)
            texto = rnd.choices(MENCAO, [4, 3, 2, 1])[0].format(t=texto, m=m, m2=m2)
        seg = por_nome[n]["seguidores"]
        gostos = int(seg ** 0.55 * rnd.lognormvariate(-0.5, 0.7))
        if rnd.random() < 0.05:
            gostos = int(gostos * 6 + 60)
        hora = datetime(d.year, d.month, d.day, rnd.choices(range(24), [1, 1, 0, 0, 0, 0, 1, 3, 5, 4, 3, 3, 5, 5, 3, 3, 4, 6, 7, 7, 7, 8, 6, 3])[0], rnd.randrange(60))
        publicacoes.append({"data": hora.isoformat(timespec="minutes"), "conta": n, "texto": texto, "gostos": gostos, "partilhas": int(gostos * rnd.uniform(0.05, 0.4))})
publicacoes.sort(key=lambda p: (p["data"], p["conta"]))
publicacoes = [{"id": 1001 + i, **p} for i, p in enumerate(publicacoes)]
escreve_csv("praca_contas.csv", contas)
escreve_csv("praca_publicacoes.csv", publicacoes)

def sql(v):
    return str(v) if isinstance(v, (int, float)) else "'" + str(v).replace("'", "''") + "'"
linhas = ["-- Base de dados fictícia da rede social Praça (contas e publicações).",
          "CREATE TABLE contas (conta_id INTEGER PRIMARY KEY, conta TEXT UNIQUE, tipo TEXT, bairro TEXT, posicao TEXT, seguidores INTEGER, criada_em TEXT);",
          "CREATE TABLE publicacoes (id INTEGER PRIMARY KEY, data TEXT, conta TEXT REFERENCES contas(conta), texto TEXT, gostos INTEGER, partilhas INTEGER);"]
for tab, regs in (("contas", contas), ("publicacoes", publicacoes)):
    linhas += [f"INSERT INTO {tab} VALUES ({', '.join(sql(v) for v in r.values())});" for r in regs]
escreve("praca.sql", "\n".join(linhas) + "\n")

# --- Coletividades (rede bipartida) ----------------------------------------------------------
COLETIVIDADES = {"Banda Filarmónica": 9, "Clube de Leitura": 7, "Ginásio da Estação": 8, "Associação de Pais": 6,
                 "Horta Comunitária": 7, "União de Comerciantes": 8, "Grupo Coral": 6, "Clube Naval": 5}
PREF = {"Horta Comunitária": "favor", "Clube de Leitura": "favor", "União de Comerciantes": "contra", "Clube Naval": "contra"}
pessoas = [n for n in nomes if por_nome[n]["tipo"] in ("pessoa", "comércio")]
pertencas = []
for c, k in COLETIVIDADES.items():
    pesos = {n: rnd.random() * (3 if posicao[n] == PREF.get(c) else 1) for n in pessoas}
    pertencas += [{"conta": n, "coletividade": c} for n in sorted(sorted(pessoas, key=lambda x: -pesos[x])[:k])]
escreve_csv("praca_coletividades.csv", pertencas)

# --- Jornal da Ribeira: notícias ----------------------------------------------------------------
A = [("Helena Prates", "h"), ("Duarte Simas", "d"), ("Rita Valadão", "r")]
NOTICIAS = [
    ("2024-02-27", "cidade", "autocarros-ao-domingo", "Autocarros ao domingo passam a ser de meia em meia hora", 1, "transportes, autocarros",
     "Os autocarros da Ribeira vão circular de meia em meia hora ao domingo. A empresa de transportes promete mais motoristas e novas paragens no centro. Os passageiros pediam há anos um autocarro à noite, que continua por anunciar."),
    ("2024-02-28", "habitação", "rendas-sobem", "Rendas sobem mais depressa do que os salários", 0, "rendas, casas",
     "As rendas das casas subiram doze por cento num ano e os salários apenas quatro. Muitos inquilinos dizem que já não conseguem pagar a renda de uma casa no centro. A associação de inquilinos pede contratos mais longos e um limite às rendas."),
    ("2024-03-01", "cultura", "festival-do-rio", "Festival do Rio traz teatro e música às margens", 2, "festival, música",
     "O festival abre com um concerto da banda filarmónica e três noites de teatro ao ar livre. O programa inclui música, dança e leituras de poesia. A entrada nos espetáculos é livre e o palco fica junto ao rio."),
    ("2024-03-03", "ambiente", "cheia-de-marco", "Cheia do rio inunda caves no Porto Velho", 2, "rio, cheias",
     "A chuva fez subir a água do rio e inundou caves no Porto Velho. Os bombeiros retiraram água de vinte casas durante a noite. Os moradores pedem obras nas margens antes da próxima cheia."),
    ("2024-03-05", "habitação", "casas-vazias", "Mil casas vazias num concelho com falta de casas", 0, "casas, habitação",
     "Um levantamento contou mil casas vazias no concelho. A câmara quer recuperar casas e arrendá-las a preços acessíveis. Os proprietários dizem que as obras são caras e que as rendas acessíveis não as pagam."),
    ("2024-03-06", "cultura", "biblioteca-abre-a-noite", "Biblioteca abre à noite para leitores e estudantes", 1, "biblioteca, leitura",
     "A biblioteca vai abrir à noite durante a época de exames. Há salas de leitura, clube de leitura e concertos no átrio. Os leitores podem requisitar livros até à meia-noite."),
    ("2024-03-08", "ambiente", "qualidade-do-ar", "Qualidade do ar melhora no largo sem carros", 1, "ar, poluição",
     "As medições mostram menos poluição no largo durante o domingo sem carros. A concentração de partículas no ar caiu para metade. Os técnicos avisam que um dia de medições não chega para tirar conclusões."),
    ("2024-03-10", "cidade", "zona-sem-carros-anunciada", "Câmara anuncia zona sem carros no centro", 0, "carros, centro, referendo",
     "A câmara quer fechar o centro aos carros a partir do verão. Moradores e cargas mantêm acesso em horários próprios. A decisão final depende de um referendo local marcado para sete de abril."),
    ("2024-03-11", "cidade", "comerciantes-pedem-tempo", "Comerciantes pedem mais tempo antes de fechar ruas aos carros", 0, "comércio, carros, centro",
     "Os comerciantes do centro receiam perder clientes se os carros deixarem de entrar. A união de comerciantes pede um ano de transição e mais estacionamento à entrada da cidade. A câmara admite rever os horários das cargas."),
    ("2024-03-13", "cidade", "perguntas-e-respostas", "Zona sem carros: perguntas e respostas", 1, "carros, centro, transportes",
     "Quem pode entrar de carro no centro? Moradores, táxis e cargas em horário próprio. Haverá mais autocarros? A empresa de transportes promete reforçar três linhas até ao centro."),
    ("2024-03-14", "ambiente", "limpeza-das-margens", "Voluntários limpam as margens do rio", 2, "rio, lixo",
     "Oitenta voluntários recolheram uma tonelada de lixo nas margens do rio. Havia sobretudo plástico trazido pela cheia. A associação ambiental quer repetir a limpeza todos os meses."),
    ("2024-03-15", "cultura", "museu-digitaliza-fotografias", "Museu digitaliza dez mil fotografias da cidade", 1, "museu, fotografia",
     "O museu começou a digitalizar dez mil fotografias da cidade. As imagens mostram festas, teatro de rua e o centro nos anos sessenta. A exposição abre no outono com música da época."),
    ("2024-03-17", "habitação", "estudantes-procuram-quarto", "Estudantes pagam mais por um quarto do que por uma casa há dez anos", 2, "rendas, estudantes",
     "Um quarto custa hoje mais do que a renda de uma casa inteira há dez anos. Os estudantes procuram quartos longe do centro e queixam-se de contratos sem recibo. A residência nova só abre no próximo ano."),
    ("2024-03-19", "cidade", "bicicletas-partilhadas", "Bicicletas partilhadas chegam a cinco bairros", 0, "bicicletas, transportes",
     "A cidade vai ter duzentas bicicletas partilhadas em cinco bairros. As estações ficam junto às paragens de autocarro. Os ciclistas pedem ruas mais seguras e menos carros no centro."),
    ("2024-03-20", "ambiente", "arvores-novas", "Mil árvores para dar sombra às ruas", 1, "árvores, calor",
     "A câmara vai plantar mil árvores para reduzir o calor nas ruas. As espécies escolhidas precisam de pouca água. Os técnicos dizem que a sombra das árvores baixa a temperatura e limpa o ar."),
    ("2024-03-22", "cultura", "cineclube-faz-cinquenta-anos", "Cineclube faz cinquenta anos com cinema ao ar livre", 2, "cinema, festival",
     "O cineclube celebra cinquenta anos com um festival de cinema ao ar livre. Há filmes mudos com música ao vivo e conversas com realizadores. O primeiro programa, de 1974, foi encontrado no arquivo."),
    ("2024-03-24", "habitação", "cooperativa-de-habitacao", "Cooperativa quer construir sessenta casas a preços acessíveis", 0, "casas, habitação",
     "Uma cooperativa quer construir sessenta casas na Estação. As rendas seriam calculadas pelo rendimento das famílias. O terreno é da câmara e o projeto espera financiamento."),
    ("2024-03-26", "ambiente", "agua-do-rio-analisada", "Água do rio está melhor, mas ainda não dá para nadar", 1, "rio, água",
     "As análises à água do rio mostram menos poluição do que há cinco anos. Os técnicos encontraram ainda bactérias junto ao Porto Velho. Nadar no rio continua proibido até haver obras no esgoto."),
    ("2024-03-28", "cidade", "debate-na-biblioteca", "Debate sobre carros no centro enche a biblioteca", 0, "carros, centro, referendo",
     "Trezentas pessoas discutiram a zona sem carros durante três horas. Moradores pediram mais transportes e comerciantes pediram estacionamento. O referendo é daqui a dez dias."),
    ("2024-03-30", "habitação", "despejos-aumentam", "Pedidos de despejo aumentam no centro", 2, "rendas, despejos",
     "Os pedidos de despejo aumentaram um terço num ano. A maioria dos inquilinos tem mais de sessenta anos e contratos antigos. A associação de inquilinos fala em casas transformadas em alojamento para turistas."),
    ("2024-04-02", "cultura", "coro-procura-vozes", "Grupo coral procura vozes para o concerto de verão", 1, "música, coro",
     "O grupo coral procura vinte vozes novas para o concerto de verão. Não é preciso saber ler música. Os ensaios são no teatro, às terças à noite."),
    ("2024-04-05", "cidade", "ultimas-sondagens", "Sondagem dá empate no referendo sobre os carros", 0, "referendo, carros",
     "A última sondagem dá empate técnico no referendo sobre a zona sem carros. Um em cada cinco eleitores ainda não decidiu. Os transportes e o estacionamento são os temas que mais pesam."),
    ("2024-04-07", "cidade", "sim-vence-referendo", "Sim vence o referendo por trezentos votos", 0, "referendo, centro",
     "O sim à zona sem carros venceu por trezentos votos. Votaram cinquenta e oito por cento dos eleitores. A câmara promete autocarros até à meia-noite antes de fechar o centro aos carros."),
    ("2024-04-09", "ambiente", "plano-contra-cheias", "Plano contra cheias prevê margens mais largas", 1, "rio, cheias",
     "O plano contra cheias prevê margens mais largas e bacias para guardar a água da chuva. As obras começam no Porto Velho. Os moradores querem saber quem paga os estragos da cheia de março."),
]
COMENTARIOS = {
    "zona-sem-carros-anunciada": [("Joaquim Teles", "Finalmente! Vivo no centro há 40 anos."), ("Sandra M.", "E quem trabalha por turnos?")],
    "comerciantes-pedem-tempo": [("Alice Ferrão", "Tenho uma loja de tecidos e concordo com o adiamento.")],
    "rendas-sobem": [("Bruno C.", "Saí do centro no ano passado."), ("Dulce Pinho", "A minha renda subiu 90 euros."), ("Ivo", "Alguém tem um quarto?")],
}
noticias = [{"id": i, "data": d, "seccao": s, "slug": slug, "titulo": t, "autor": A[a][0], "etiquetas": et, "texto": tx}
            for i, (d, s, slug, t, a, et, tx) in enumerate(NOTICIAS, 1)]
escreve_csv("jornal_noticias.csv", noticias)

# --- O site do jornal (HTML, RSS, robots.txt e a API escondida das "últimas") ------------------------
MESES = ["janeiro", "fevereiro", "março", "abril"]
def por_extenso(d):
    a, m, dia = d.split("-")
    return f"{int(dia)} de {MESES[int(m) - 1]} de {a}"
e = html.escape
def pagina(titulo, corpo, extra=""):
    return f"""<!doctype html>
<html lang="pt">
<head>
  <meta charset="utf-8">
  <title>{e(titulo)} | Jornal da Ribeira</title>{extra}
</head>
<body>
  <nav class="menu"><a href="/">Início</a> <a href="/noticias">Notícias</a> <a href="/ultimas">Últimas</a> <a href="/feed.xml">RSS</a></nav>
{corpo}
  <footer><p>Jornal da Ribeira, jornal fictício. Textos com licença CC BY 4.0.</p></footer>
</body>
</html>
"""
site = {
    "/robots.txt": ("text/plain", "User-agent: *\nCrawl-delay: 2\nDisallow: /comentarios/\nDisallow: /pesquisa\n\nSitemap: https://jornal.example/sitemap.xml\n"),
    "/": ("text/html", pagina("Início", "  <h1>Jornal da Ribeira</h1>\n  <p>Notícias de uma cidade que não existe.</p>")),
}
recentes = sorted(noticias, key=lambda n: n["data"], reverse=True)
POR_PAGINA = 8
paginas = [recentes[i:i + POR_PAGINA] for i in range(0, len(recentes), POR_PAGINA)]
for k, itens in enumerate(paginas, 1):
    blocos = []
    for j, n in enumerate(itens):
        blocos.append(f"""  <article class="noticia">
    <h2><a href="/noticias/{n['slug']}">{e(n['titulo'])}</a></h2>
    <p class="meta"><time datetime="{n['data']}">{por_extenso(n['data'])}</time> · <span class="seccao">{e(n['seccao'])}</span></p>
  </article>""")
        if j == 3:
            blocos.append('  <article class="publicidade">\n    <h2><a href="https://anuncios.example/colchoes">Colchões com 50% de desconto</a></h2>\n  </article>')
    seguinte = f'\n  <a class="seguinte" href="/noticias?pagina={k + 1}">Mais antigas</a>' if k < len(paginas) else ""
    site[f"/noticias?pagina={k}"] = ("text/html", pagina(f"Notícias, página {k}", "  <h1>Notícias</h1>\n" + "\n".join(blocos) + seguinte))
for n in noticias:
    paragrafos = n["texto"].split(". ")
    corpo = "\n".join(f"    <p>{e(p.rstrip('.'))}.</p>" if not p.endswith("?") else f"    <p>{e(p)}</p>" for p in paragrafos)
    etiquetas = "\n".join(f"    <li>{e(x)}</li>" for x in n["etiquetas"].split(", "))
    comentarios = "".join(f'\n    <div class="comentario"><b class="nome">{e(q)}</b>: {e(t)}</div>' for q, t in COMENTARIOS.get(n["slug"], []))
    site[f"/noticias/{n['slug']}"] = ("text/html", pagina(n["titulo"], f"""  <main>
  <h1>{e(n['titulo'])}</h1>
  <p class="autoria">Por <span class="autor">{e(n['autor'])}</span>, <time datetime="{n['data']}">{por_extenso(n['data'])}</time></p>
  <div class="corpo">
{corpo}
  </div>
  <ul class="etiquetas">
{etiquetas}
  </ul>
  </main>
  <section id="comentarios">
    <h2>Comentários</h2>{comentarios}
  </section>"""))
itens = "\n".join(f"""    <item>
      <title>{e(n['titulo'])}</title>
      <link>https://jornal.example/noticias/{n['slug']}</link>
      <category>{e(n['seccao'])}</category>
      <pubDate>{datetime.fromisoformat(n['data']).strftime('%a, %d %b %Y 08:00:00 +0000')}</pubDate>
      <description>{e(n['texto'].split('. ')[0])}.</description>
    </item>""" for n in recentes[:10])
site["/feed.xml"] = ("application/rss+xml", f"""<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
  <channel>
    <title>Jornal da Ribeira</title>
    <link>https://jornal.example/</link>
    <description>Notícias de uma cidade que não existe</description>
{itens}
  </channel>
</rss>
""")
site["/ultimas"] = ("text/html", pagina("Últimas", '  <h1>Últimas</h1>\n  <div id="ultimas"><p>A carregar…</p></div>\n  <button id="mais">Ver mais</button>', '\n  <script src="/js/ultimas.js" defer></script>'))
site["/js/ultimas.js"] = ("text/javascript", """// Pede as últimas notícias e acrescenta-as à página.
let pagina = 1;
async function carregar() {
  const resposta = await fetch(`/api/ultimas?pagina=${pagina}`);
  const { itens, ha_mais } = await resposta.json();
  const caixa = document.querySelector("#ultimas");
  if (pagina === 1) caixa.innerHTML = "";
  for (const n of itens) caixa.innerHTML += `<p><time>${n.hora}</time> ${n.texto}</p>`;
  document.querySelector("#mais").hidden = !ha_mais;
  pagina += 1;
}
document.querySelector("#mais").addEventListener("click", carregar);
carregar();
""")
ULTIMAS = [("23:10", "Resultados finais: 58% dos eleitores votaram"), ("22:45", "Sim vence por trezentos votos"), ("21:30", "Contagem quase terminada na Estação"),
           ("20:15", "Primeira freguesia: não à frente na Alta"), ("20:00", "Fecham as mesas de voto"), ("17:40", "Filas na escola da Estação"),
           ("12:00", "Participação ao meio-dia: 24%"), ("09:15", "Chuva não afasta eleitores no Centro"), ("08:00", "Abrem as mesas de voto")]
for k in range(3):
    site[f"/api/ultimas?pagina={k + 1}"] = ("application/json", json.dumps(
        {"pagina": k + 1, "itens": [{"hora": h, "texto": t} for h, t in ULTIMAS[k * 3:k * 3 + 3]], "ha_mais": k < 2}, ensure_ascii=False))
escreve("jornal_site.json", json.dumps({k: {"tipo": t, "corpo": c} for k, (t, c) in site.items()}, ensure_ascii=False, indent=0))

# --- Municípios fictícios -------------------------------------------------------------------------
INI = ["Ar", "Ba", "Cor", "Del", "Es", "Fre", "Gal", "Lo", "Mar", "Nes", "Or", "Pe", "Quin", "Ral", "Sor", "Ta", "Ur", "Val", "Xis", "Zam"]
FIM = ["belo", "dosa", "fões", "gais", "lhosa", "mira", "neda", "rais", "telo", "vães"]
nomes_m = [a + b for a in INI for b in FIM]
rnd.shuffle(nomes_m)
PERFIS = {  # médias: população (mil), idade, ensino superior, desemprego, rendimento, serviços, associações por mil hab.
    "litoral": (28, (78, 41.5, 27, 6.4, 1310, 76, 1.6)),
    "interior": (30, (9, 51.5, 12, 7.0, 930, 58, 3.4)),
    "industrial": (22, (46, 43.5, 13, 10.6, 1050, 41, 1.7)),
}
municipios = []
for tipo, (n, (pop, ida, sup, des, ren, ser, ass)) in PERFIS.items():
    for _ in range(n):
        jornais = max(0, min(4, round(rnd.gauss({"litoral": 2.0, "interior": 0.9, "industrial": 1.1}[tipo], 0.9))))
        a, d = max(0.3, rnd.gauss(ass, 0.7)), max(2.5, rnd.gauss(des, 1.5))
        i, s = rnd.gauss(ida, 1.9), max(5, rnd.gauss(sup, 3.4))
        part = 53 + 2.4 * a - 1.1 * d + 1.9 * jornais + 0.12 * s + rnd.gauss(0, 2.4)
        municipios.append({"municipio": nomes_m.pop(), "tipo": tipo, "populacao": round(max(1.5, pop * rnd.lognormvariate(0, 0.45)), 1),
                           "idade_media": round(i, 1), "ensino_superior": round(s, 1), "desemprego": round(d, 1),
                           "rendimento": round(rnd.gauss(ren, 75)), "servicos": round(rnd.gauss(ser, 5.5), 1),
                           "associacoes": round(a, 1), "jornais": jornais, "participacao": round(part, 1)})
municipios.sort(key=lambda m: m["municipio"])
escreve_csv("municipios.csv", municipios)

# Despesa em cultura por habitante, em formato largo (uma coluna por ano), com falhas.
largo = []
for m in rnd.sample(municipios, 14):
    base = rnd.uniform(18, 60)
    linha = {"municipio": m["municipio"]}
    for ano, f in zip(range(2019, 2024), (1, 0.72, 0.8, 1.02, 1.12)):
        linha[str(ano)] = "" if rnd.random() < 0.06 else round(base * f * rnd.uniform(0.93, 1.07), 1)
    largo.append(linha)
escreve_csv("cultura_largo.csv", sorted(largo, key=lambda l: l["municipio"]))

# --- Inquérito pós-referendo ---------------------------------------------------------------------------
inq = []
for i in range(1, 401):
    idade = min(88, max(18, int(rnd.gauss(48, 17))))
    esc = rnd.choices([4, 6, 9, 12, 15, 17], [2 if idade > 60 else 0.3, 1.5, 3, 5, 3, 1.5])[0]
    assoc = int(rnd.random() < 0.18 + 0.012 * (esc - 4))
    conf = min(10, max(0, round(rnd.gauss(4.6 + 0.8 * assoc, 2.1))))
    z = -4.3 + 0.034 * idade + 0.13 * esc + 0.95 * assoc + 0.17 * conf
    inq.append({"id": i, "idade": idade, "escolaridade": esc, "associado": assoc, "confianca": conf,
                "bairro": rnd.choices(BAIRROS, [5, 3, 3, 2, 2])[0], "votou": int(rnd.random() < 1 / (1 + math.exp(-z)))})
escreve_csv("inquerito_referendo.csv", inq)

# --- Moderação automática: rótulo humano e decisão do modelo, por variedade de língua ------------------------
mod, i = [], 0
for registo, n, base, fp, fn in (("padrão", 110, 0.24, 0.05, 0.12), ("juvenil", 70, 0.24, 0.27, 0.12), ("brasileiro", 60, 0.24, 0.19, 0.24)):
    for _ in range(n):
        h = int(rnd.random() < base)
        m = int(rnd.random() > fn) if h else int(rnd.random() < fp)
        mod.append({"registo": registo, "humano": h, "modelo": m})
rnd.shuffle(mod)
escreve_csv("moderacao.csv", [{"id": k, **x} for k, x in enumerate(mod, 1)])

ficheiros = sorted(f for f in os.listdir(ROOT) if f != "manifest.json")
with open(os.path.join(ROOT, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump({"files": ficheiros}, f, ensure_ascii=False)
print(f"{len(contas)} contas, {len(arestas)} ligações, {len(publicacoes)} publicações, {len(noticias)} notícias, {len(municipios)} municípios")
