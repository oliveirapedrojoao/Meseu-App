"""Gera os conjuntos de dados de demonstração do HumanCode (fictícios, para fins pedagógicos)."""
import csv, random, pathlib

random.seed(7)
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "dados"
OUT.mkdir(parents=True, exist_ok=True)

respostas = [
 ("Lisboa","Arrendamento","A renda leva mais de metade do meu salário. Penso todos os meses em sair da cidade."),
 ("Lisboa","Quarto partilhado","Partilho casa com três pessoas que não conheço. Não é o que imaginava aos 30 anos, mas a renda de um T1 é impossível."),
 ("Porto","Arrendamento","O senhorio não renovou o contrato porque vai pôr o apartamento em alojamento local. Tive dois meses para encontrar outra casa."),
 ("Lisboa","Casa dos pais","Continuo a viver com os meus pais. Tenho trabalho, mas o contrato é a prazo e nenhum senhorio aceita."),
 ("Centro","Casa própria","Comprei casa há quinze anos e sinto-me privilegiado. O problema é a humidade e o frio no inverno."),
 ("Algarve","Arrendamento","No verão os preços triplicam por causa do turismo. Já mudei de casa três vezes em dois anos."),
 ("Alentejo","Casa própria","A casa é boa e barata, mas não há transportes públicos e dependo do carro para tudo."),
 ("Porto","Quarto partilhado","Sou estudante e pago 450 euros por um quarto sem janela. A bolsa não chega."),
 ("Lisboa","Arrendamento","Moro longe do trabalho, perco quase duas horas por dia em transportes. Foi a única forma de pagar a renda."),
 ("Norte","Casa própria","Vivo numa aldeia, a casa é da família. Gostava de mais vizinhos jovens, a comunidade está a envelhecer."),
 ("Lisboa","Arrendamento","O bairro mudou muito com o turismo. Os vizinhos antigos saíram e as lojas de bairro fecharam."),
 ("Centro","Arrendamento","A renda é razoável, mas a casa tem bolor e o senhorio nunca faz obras."),
 ("Porto","Casa dos pais","Saí de casa dos meus pais e tive de voltar quando perdi o emprego. Sinto que a minha vida está em pausa."),
 ("Algarve","Quarto partilhado","Trabalho na restauração e só consigo pagar um quarto. Muitos colegas vivem em autocaravanas."),
 ("Lisboa","Casa própria","Tenho crédito à habitação e a subida dos juros aumentou a prestação em 300 euros. Estou preocupada."),
 ("Alentejo","Arrendamento","Há poucas casas para arrendar e as que existem estão degradadas. Os jovens acabam por ir embora."),
 ("Porto","Arrendamento","Gosto do meu bairro e dos vizinhos, mas a renda subiu 20% e não sei se consigo ficar."),
 ("Lisboa","Arrendamento","Candidatei-me ao programa de renda acessível três vezes e nunca fui selecionado."),
 ("Centro","Casa dos pais","Trabalho a recibos verdes e os bancos não me dão crédito. Viver com os pais é a única opção."),
 ("Norte","Arrendamento","A casa é fria e a fatura da eletricidade no inverno é enorme. Passamos frio dentro de casa."),
 ("Lisboa","Quarto partilhado","Vim de outro país para estudar. Encontrar quarto foi uma experiência de discriminação, muitos senhorios não aceitam estrangeiros."),
 ("Algarve","Casa própria","Herdei a casa dos meus avós. Recebo propostas de compra de estrangeiros quase todos os meses."),
 ("Porto","Arrendamento","Vivo bem, a casa é pequena mas está perto de tudo. Pago uma renda antiga que me protege."),
 ("Lisboa","Arrendamento","Tenho dois filhos e vivemos num T1. Não há dinheiro para uma casa maior."),
 ("Centro","Casa própria","A casa é confortável e o bairro é tranquilo. Estou satisfeito com a minha situação."),
 ("Alentejo","Casa dos pais","Voltei para a terra durante a pandemia e fiquei. Trabalho remotamente, mas a internet é fraca."),
 ("Lisboa","Arrendamento","O contrato é de apenas um ano. Vivo com a ansiedade de não saber se fico ou se tenho de sair."),
 ("Porto","Quarto partilhado","Partilhar casa tem coisas boas, fiz amigos. Mas não tenho privacidade nenhuma."),
 ("Norte","Arrendamento","Pago pouco de renda, mas o salário também é baixo. O problema não é só a casa, é o trabalho precário."),
 ("Lisboa","Casa própria","Comprei casa nos subúrbios. O comboio é bom, mas sinto falta da vida de bairro que tinha na cidade."),
 ("Algarve","Arrendamento","Arrendamento de inverno: de outubro a maio. No verão tenho de sair para a casa voltar ao alojamento local."),
 ("Centro","Arrendamento","Estou numa casa municipal. A renda é justa e isso mudou a minha vida, finalmente tenho estabilidade."),
 ("Lisboa","Casa dos pais","Tenho 34 anos e um mestrado. Ganho o salário mínimo e vivo no meu quarto de adolescente."),
 ("Porto","Arrendamento","O prédio foi vendido a um fundo de investimento. Estamos todos à espera de saber se nos despejam."),
 ("Alentejo","Casa própria","A casa precisa de obras e não há trabalhadores disponíveis na zona. Está tudo a ir para o litoral."),
 ("Lisboa","Quarto partilhado","Trabalho por turnos num hospital. O quarto é caro e longe, chego a casa exausta."),
 ("Norte","Casa dos pais","Vivo com os meus pais e cuido deles. Não é só uma questão de dinheiro, também é de cuidados."),
 ("Centro","Arrendamento","Mudei-me de Lisboa para Coimbra por causa das rendas. A qualidade de vida melhorou muito."),
 ("Lisboa","Arrendamento","A minha senhoria é uma senhora idosa que precisa da renda para complementar a reforma. Também a compreendo."),
 ("Algarve","Quarto partilhado","Os trabalhadores sazonais são os que mais sofrem. Há quem durma no carro durante a época alta."),
 ("Porto","Casa própria","Comprei com o meu companheiro depois de dez anos a poupar. O empréstimo é para quarenta anos."),
 ("Lisboa","Arrendamento","A casa não tem isolamento, no verão é um forno e no inverno é um frigorífico."),
 ("Alentejo","Arrendamento","Arrendo uma casa grande por pouco dinheiro. Para quem trabalha à distância o interior é uma boa opção."),
 ("Centro","Quarto partilhado","Sou investigador com bolsa e não tenho direito a crédito. Partilhar casa é a norma entre colegas."),
 ("Lisboa","Casa própria","Vivo no mesmo bairro há quarenta anos. Hoje quase não conheço ninguém no meu prédio."),
 ("Norte","Arrendamento","O senhorio recusou-se a arrendar quando soube que tenho um filho pequeno."),
 ("Porto","Arrendamento","Encontrei casa através de amigos. Sem essa rede seria impossível, os anúncios desaparecem em horas."),
 ("Lisboa","Quarto partilhado","Já vi quartos anunciados em varandas fechadas. O mercado perdeu qualquer limite."),
 ("Algarve","Casa dos pais","Os meus pais vivem do alojamento local e eu ajudo no negócio. Percebo os dois lados da questão."),
 ("Centro","Casa própria","A minha casa é antiga mas bem conservada. Tenho bons vizinhos e uma horta. Sinto-me em casa."),
 ("Lisboa","Arrendamento","Recebi uma carta de oposição à renovação. Vivi aqui doze anos e agora não encontro nada no bairro."),
 ("Alentejo","Casa dos pais","Quero sair de casa, mas na vila não há casas para arrendar, só para vender."),
 ("Porto","Quarto partilhado","Pago o quarto em dinheiro, sem contrato. Não posso pedir apoio à renda porque o contrato não existe."),
 ("Norte","Casa própria","Construímos a casa com as nossas mãos, aos fins de semana, durante anos. É o projeto de uma vida."),
 ("Lisboa","Arrendamento","O apoio extraordinário à renda ajudou, mas é temporário e não resolve a falta de casas."),
 ("Centro","Arrendamento","A casa é razoável e o preço é justo. O problema é que o contrato não me permite ter animais."),
 ("Algarve","Arrendamento","Trabalho em turismo e vivo do turismo, mas é o turismo que me empurra para fora da minha terra."),
 ("Lisboa","Casa dos pais","Somos três gerações na mesma casa. Há conflitos, mas também entreajuda."),
 ("Porto","Arrendamento","Mudei para a periferia e o transporte é mau à noite. Deixei de sair com amigos."),
 ("Alentejo","Casa própria","Comprei uma casa para recuperar. Os preços aqui ainda permitem sonhar com casa própria."),
]

generos = ["Feminino","Masculino","Feminino","Masculino","Não binário"]
renda_base = {"Arrendamento":1100,"Quarto partilhado":850,"Casa dos pais":900,"Casa própria":1500}
satisf_base = {"Arrendamento":2.4,"Quarto partilhado":2.0,"Casa dos pais":2.6,"Casa própria":3.8}

linhas = []
for i,(regiao,sit,txt) in enumerate(respostas, start=1):
    idade = random.randint(19,72) if sit=="Casa própria" else random.randint(19,48)
    gen = random.choice(generos[:4]) if i % 17 else "Não binário"
    rend = int(round(renda_base[sit] * random.uniform(0.7,1.5), -1))
    pos = sum(w in txt.lower() for w in ["satisf","bom","boa","tranquil","estabilidade","melhorou","bem","confortável","sonhar","privilegiad"])
    neg = sum(w in txt.lower() for w in ["impossível","ansiedade","frio","bolor","despej","preocup","exaust","discrimina","pausa","não chega"])
    s = satisf_base[sit] + 0.6*pos - 0.5*neg + random.uniform(-0.6,0.6)
    s = max(1, min(5, round(s)))
    linhas.append({"id":i,"idade":idade,"genero":gen,"regiao":regiao,"situacao":sit,
                   "rendimento":rend,"satisfacao":s,"resposta":txt})

with open(OUT/"inquerito_habitacao.csv","w",newline="",encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(linhas[0].keys()))
    w.writeheader(); w.writerows(linhas)

# Versão "suja" para a lição de limpeza de dados
sujo = []
variantes_regiao = {"Lisboa":["Lisboa","lisboa"," Lisboa","LISBOA","Lx"],"Porto":["Porto","porto ","PORTO"],
                    "Centro":["Centro","centro"],"Alentejo":["Alentejo","alentejo"],"Algarve":["Algarve","algarve "],"Norte":["Norte","norte"]}
for l in linhas[:20]:
    r = dict(l)
    r["regiao"] = random.choice(variantes_regiao[l["regiao"]])
    r["genero"] = random.choice({"Feminino":["Feminino","F","feminino","Mulher"],"Masculino":["Masculino","M","masculino","Homem"],"Não binário":["Não binário"]}[l["genero"]])
    if random.random() < 0.15: r["rendimento"] = ""
    if random.random() < 0.1: r["idade"] = "NS/NR"
    sujo.append({k:r[k] for k in ["id","idade","genero","regiao","rendimento"]})
with open(OUT/"inquerito_bruto.csv","w",newline="",encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(sujo[0].keys()))
    w.writeheader(); w.writerows(sujo)

# Discursos parlamentares fictícios (corpus pedagógico)
discursos = [
 (1976,"Partido A","A democracia exige trabalho, educação e liberdade para todos os cidadãos. O povo construirá o futuro."),
 (1976,"Partido B","O desenvolvimento económico e a ordem são condições para a liberdade. Precisamos de trabalho e de investimento."),
 (1986,"Partido A","A integração europeia é uma oportunidade de desenvolvimento, mas não pode esquecer os trabalhadores."),
 (1986,"Partido B","A Europa trará modernização, investimento e crescimento económico ao país."),
 (1996,"Partido A","A educação e a saúde são pilares do Estado social. Não há desenvolvimento sem coesão."),
 (1996,"Partido B","A competitividade e a inovação são essenciais para o crescimento e o emprego."),
 (2006,"Partido A","A precariedade do emprego jovem é uma ameaça à coesão social e ao futuro do país."),
 (2006,"Partido B","A inovação tecnológica e a sociedade do conhecimento criarão emprego qualificado."),
 (2016,"Partido A","A crise da habitação expulsa famílias dos centros urbanos. A habitação é um direito."),
 (2016,"Partido B","O turismo trouxe crescimento e emprego, mas é preciso equilíbrio nas cidades."),
 (2024,"Partido A","A crise da habitação e a precariedade marcam a vida dos jovens. Precisamos de habitação pública."),
 (2024,"Partido B","A inteligência artificial e a transição digital são desafios para o emprego e para a democracia."),
]
with open(OUT/"discursos_parlamentares.csv","w",newline="",encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["ano","partido","excerto"]); w.writerows(discursos)

entrevistas = """### Entrevista 1 — Marta, 29 anos, investigadora bolseira
Trabalho há seis anos com bolsas sucessivas. Cada bolsa dura um ou dois anos e nunca sei o que vem a seguir. Gosto muito do que faço, a investigação dá-me sentido, mas a incerteza é constante. Não tenho contrato, não tenho subsídio de desemprego quando a bolsa acaba. Adiei a decisão de ter filhos.

### Entrevista 2 — Rui, 41 anos, estafeta de plataforma
Trabalho para duas aplicações ao mesmo tempo. A aplicação decide tudo: quanto ganho, que pedidos recebo, quando sou desligado. Não tenho chefe, tenho um algoritmo. Ao fim do mês ganho pouco mais do que o salário mínimo, trabalhando doze horas por dia. A liberdade de horário é uma ilusão.

### Entrevista 3 — Ana, 35 anos, professora contratada
Todos os anos concorro e todos os anos posso ser colocada noutra cidade. Já dei aulas em cinco distritos. A minha casa é onde me colocarem. Os alunos são a melhor parte do trabalho, mas a precariedade cansa e afasta as pessoas da profissão.

### Entrevista 4 — Joaquim, 58 anos, operário fabril
Trabalho na mesma fábrica há trinta anos. Tenho contrato efetivo, mas vejo os jovens a entrar através de empresas de trabalho temporário. Fazem o mesmo trabalho que eu e ganham menos. Na fábrica há duas classes de trabalhadores.
"""
(OUT/"entrevistas_precariedade.txt").write_text(entrevistas, encoding="utf-8")
print("Dados gerados em", OUT)
