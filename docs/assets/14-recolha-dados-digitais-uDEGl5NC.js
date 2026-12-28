var e=`course: recolha-dados-digitais
lessons:
  pedir-dados-api:
    seccoes:
    - tipo: historia
      titulo: Da porta aberta ao balcão com preço
      md: |
        Uma interface de programação é um contrato: se pedires desta forma, recebes aquilo. A arquitetura que domina a rede foi descrita por @fielding2000 na sua tese, em que chamou REST a um conjunto de restrições (recursos com endereço, pedidos independentes, representações) que explicavam porque a rede cresceu sem se partir.

        A partir de 2005, plataformas comerciais abriram interfaces para atrair programadores, e as ciências sociais descobriram ali milhões de interações. O período durou pouco. Depois do escândalo da Cambridge Analytica, em 2018, o acesso fechou-se, e @bruns2019 deu-lhe um nome dramático, *APIcalypse*. @freelon2018 aconselhou logo a aprender a recolher por outras vias e a conhecer as condições de uso.
    - tipo: teoria
      titulo: Uma lente com dono
      md: |
        @boyd2012 formularam as perguntas que qualquer estudo com dados de plataformas tem de enfrentar. Mais dados não são melhores dados; fora do contexto perdem o sentido; o facto de serem acessíveis não os torna éticos; e o acesso desigual cria novas divisões entre quem investiga.

        Tecnicamente, três camadas separam a interface do fenómeno. A primeira é a **população**: quem usa a plataforma. A segunda é o que ela **regista**: um gosto, e não o que se sentiu. A terceira é o que a interface **devolve**: uma amostra com regras muitas vezes secretas, ordenada por critérios comerciais. Cada camada tem um erro próprio, e só a última desaparece quando se obtém tudo.
    - tipo: metodo
      titulo: Um pedido que se pode defender
      md: |
        1. **Lê a documentação e as condições de uso,** e guarda uma cópia datada.
        2. **Define a população e a unidade** antes da consulta.
        3. **Constrói a lista de termos** por etapas: parte de uma semente, recolhe, procura termos que coocorrem, revê com quem conhece o tema.
        4. **Estima o que a consulta perde** com uma amostra sem filtro.
        5. **Regista** endereço, parâmetros, data, versão e código de estado. A semântica de cada código está normalizada [@rfc9110].
        6. **Guarda as respostas em bruto.**
        7. **Protege a chave** e as pessoas.
        8. **Repete** a recolha noutro dia e compara.
    - tipo: debate
      titulo: Amostra de quê?
      md: |
        @morstatter2013 tiveram a rara oportunidade de comparar a interface gratuita do Twitter com o fluxo completo, durante semanas de mensagens sobre a Síria. A cobertura variava de dia para dia, e as hashtags mais frequentes e os temas detetados divergiam nas amostras pequenas. Uma amostra **aleatória** do mesmo tamanho teria sido melhor.

        A seleção por palavras tem um problema anterior. @king2017 mostraram que pessoas com o mesmo assunto em mente escolhem listas de termos muito diferentes, e que ninguém se apercebe do que deixou de fora. Propõem usar o computador para sugerir termos e reservar à pessoa a decisão.
    - tipo: caso
      titulo: Um dia inteiro para saber o que faltava
      md: |
        Pouco antes da mudança de dono do Twitter, um grupo de oitenta investigadores usou em conjunto os seus acessos académicos para recolher **todas** as mensagens publicadas em 24 horas, a partir de 21 de setembro de 2022: cerca de 375 milhões [@pfeffer2023].

        O valor do conjunto é o de um denominador. Permite calcular que parte das mensagens não tem hashtag nenhuma, que contas publicam a maioria do conteúdo, que línguas dominam a cada hora, e avaliar assim quanto perderam milhares de estudos feitos com termos de pesquisa. Hoje seria impossível repetir a recolha nas mesmas condições. O estudo ficou como retrato e como argumento.
    - tipo: tendencias
      titulo: Doação de dados e acesso por lei
      md: |
        Com as interfaces fechadas ou caras, cresceram alternativas. Na **doação de dados**, as pessoas pedem à plataforma a cópia a que têm direito e entregam ao estudo a parte que quiserem. @ohme2024 comparam esta via com as interfaces e com o registo de ecrã, segundo o que medem, quem aceita participar e que enviesamentos trazem.

        Na União Europeia, o regulamento dos serviços digitais prevê o acesso de investigadores credenciados a dados de grandes plataformas. A aplicação é lenta e contestada. @davidson2023 defendem que uma ciência dependente da boa vontade das empresas não pode ser aberta nem repetível, e pedem regras públicas.
    codigo:
      titulo: O que a tua pesquisa não encontra
      md: |
        Começa com uma hashtag, descobre as que aparecem com ela e alarga a consulta por etapas. Depois compara com o que existe na plataforma inteira.
      code: |
        import re, time, requests
        from collections import Counter

        CHAVE = {"Authorization": "Bearer chave-de-aula"}
        def recolher(pesquisa=None):
            todas, cursor = [], None
            while True:
                r = requests.get("https://praca.example/api/v1/publicacoes", headers=CHAVE,
                                 params={"limite": 100, "cursor": cursor, **({"pesquisa": pesquisa} if pesquisa else {})})
                if r.status_code == 429:                       # pedimos demasiado: esperar o que nos dizem
                    time.sleep(int(r.headers["Retry-After"]))
                    continue
                r.raise_for_status()
                corpo = r.json()
                todas += corpo["dados"]
                cursor = corpo["meta"]["proximo"]
                if cursor is None:
                    return {p["id"]: p for p in todas}

        tags = lambda t: {h.lower() for h in re.findall(r"#\\w+", t)}
        consulta, recolhidas = ["#zonasemcarros"], {}
        for etapa in range(3):
            recolhidas = {}
            for termo in consulta:
                recolhidas |= recolher(termo)
            vizinhas = Counter(h for p in recolhidas.values() for h in tags(p["texto"]) if h not in consulta)
            print(f"Etapa {etapa + 1}: {len(consulta)} termos, {len(recolhidas)} publicações | sugestões: {vizinhas.most_common(3)}")
            if not vizinhas:
                break
            consulta.append(vizinhas.most_common(1)[0][0])

        tudo = recolher()
        tema = re.compile(r"carros|referendo|comérci|autocarro|estacion", re.I)
        relevantes = {i for i, p in tudo.items() if tema.search(p["texto"]) or tags(p["texto"]) & set(consulta)}
        print(f"\\nPublicações na plataforma: {len(tudo)}; provavelmente sobre o tema: {len(relevantes)}")
        print(f"Cobertura da consulta final: {len(relevantes & set(recolhidas)) / len(relevantes):.0%}")
        for i in sorted(relevantes - set(recolhidas))[:3]:
            print("  perdida:", tudo[i]["texto"][:80])
    ficha:
      fundamentos: Arquitetura da rede e metodologia de dados encontrados. Uma interface é um instrumento de observação desenhado por outrem, com interesses e regras próprias.
      objetivos: Obter dados estruturados de forma documentada e repetível a partir de serviços digitais.
      pressupostos:
      - Documentação e condições conhecidas
      - População e unidade definidas
      - Termos de pesquisa avaliados
      - Respostas em bruto guardadas
      procedimento:
      - Ler documentação e condições
      - Definir população
      - Construir a consulta por etapas
      - Pedir e verificar o estado
      - Guardar em bruto com metadados
      - Estimar a cobertura
      - Documentar os limites
      ferramentas: requests ou httpx em Python, httr2 em R, Postman ou Bruno para explorar; clientes oficiais das plataformas.
      vantagens:
      - Dados já estruturados
      - Recolha rápida e autorizada
      - Repetível enquanto o serviço durar
      limites:
      - Regras e preços mudam
      - Amostras opacas
      - População da plataforma não é a população
      escolher: Quando existe uma interface com os dados de que precisas. Se não existe, considera arquivos, doação de dados, raspagem responsável ou outra pergunta.
      avaliar:
      - Cobertura estimada
      - Parâmetros e datas registados
      - Repetição com resultado semelhante
      - Condições cumpridas
    termos:
    - termo: REST
      def: Estilo de arquitetura em que recursos com endereço são consultados por pedidos independentes [@fielding2000].
    - termo: Código de estado
      def: Número que indica o resultado de um pedido à rede.
    - termo: Cobertura
      def: Proporção dos casos relevantes que a recolha apanhou.
    - termo: Doação de dados
      def: Entrega voluntária, por uma pessoa, da cópia dos dados que uma plataforma tem sobre ela.
    - termo: Termo-semente
      def: Palavra inicial a partir da qual se constrói a consulta.
    seminario:
    - Que publicações perdidas mudariam a conclusão do estudo? São um grupo com alguma coisa em comum?
    - Uma plataforma oferece-te acesso em troca de rever o artigo antes de sair. Aceitas? Em que condições?
    - Compara API, doação e inquérito para estudar o que os adolescentes veem à noite.
    leituras:
    - salganik2018
  paginar-respeitar-limites:
    seccoes:
    - tipo: historia
      titulo: Esperar a sua vez é uma invenção
      md: |
        Quando várias máquinas partilham um cabo, falam ao mesmo tempo e estragam as mensagens umas das outras. A solução da Ethernet, nos anos 1970, foi cada uma parar, esperar um tempo aleatório e **duplicar** o intervalo se voltasse a colidir [@metcalfe1976]. A ideia, o recuo exponencial, serve ainda hoje qualquer programa que insista com um servidor ocupado.

        O código 429, *demasiados pedidos*, só foi normalizado em 2012, com a possibilidade de o servidor indicar quanto esperar [@rfc6585]. Antes, cada serviço inventava o seu sinal, e muitos programas interpretavam a recusa como avaria e pediam ainda mais depressa.
    - tipo: teoria
      titulo: Recolher de um alvo que se mexe
      md: |
        Uma recolha por páginas demora, e a fonte muda entretanto. A paginação por **posição** ("dá-me do 51 ao 100") falha quando entram publicações novas: tudo desliza, algumas repetem-se e outras nunca aparecem. A paginação por **cursor** ("dá-me as seguintes a esta") resiste às novas entradas, porque se ancora num registo e não numa contagem.

        Nenhuma das duas resolve o apagamento. @zubiaga2018 voltou a pedir dezenas de conjuntos de mensagens a partir dos identificadores e mostrou que a parte disponível diminui com os anos. O texto que sobra continua razoavelmente representativo; os dados sobre contas e popularidade alteram-se mais. Uma recolha é sempre um retrato **de um dia**, mesmo quando fala do passado.
    - tipo: metodo
      titulo: Um recoletor que aguenta a noite
      md: |
        1. **Calcula antes:** registos previstos, por página, por minuto. Quanto tempo leva?
        2. **Prefere o cursor** e guarda-o em disco a cada página, para retomar.
        3. **Obedece ao \`Retry-After\`.** Sem essa indicação, recua exponencialmente com uma parte aleatória.
        4. **Limita as tentativas** e distingue o que se repete (429, 5xx) do que não se repete (401, 404).
        5. **Grava cada resposta** numa linha, com data e parâmetros.
        6. **Garante que repetir não duplica,** usando o identificador como chave.
        7. **Verifica no fim:** total anunciado, identificadores únicos, dias sem dados.
        8. **Agenda** fora das horas de maior uso e identifica-te com um contacto institucional.
    - tipo: debate
      titulo: Tudo ou uma amostra?
      md: |
        A facilidade de recolher convida a querer tudo. @tufekci2014 lembra que o volume não resolve problemas de seleção: estudar uma plataforma porque é acessível transforma-a numa espécie de mosca-da-fruta, com o risco de se tomar uma particularidade por uma lei. Falta também quase sempre o **denominador**, ou seja, quantos viram e não reagiram.

        Há um argumento prático e ambiental a favor da amostra. Para estimar uma proporção com margem de poucos pontos, bastam alguns milhares de casos bem escolhidos. A recolha completa justifica-se para redes, em que a falta de um nó altera as ligações, e para acontecimentos raros.
    - tipo: caso
      titulo: Refazer estudos com o código dos autores
      md: |
        @schoch2024 examinaram a reprodutibilidade das ciências sociais computacionais e propõem níveis, desde quem repete com o mesmo computador até quem o faz anos depois noutro. Identificam a dependência de serviços externos como um dos principais obstáculos: um programa pode estar perfeito e deixar de funcionar porque a interface mudou.

        A consequência para o desenho é separar o trabalho em duas partes. A **recolha** corre uma vez, fica documentada e não se pode repetir. A **análise** parte do ficheiro em bruto e tem de correr em qualquer altura. Quem mistura as duas no mesmo programa condena a segunda à sorte da primeira.
    - tipo: tendencias
      titulo: Recolha contínua e arquivos comuns
      md: |
        Projetos longos funcionam como observatórios: recolhem todos os dias, guardam em bases de dados e vigiam a própria recolha com alertas de quebras. O manual de @weidmann2023 trata esta passagem de ficheiros soltos para bases, com exemplos das ciências sociais.

        A outra tendência é a partilha entre equipas. Em vez de cada uma recolher o mesmo, constituem-se consórcios que mantêm um só recoletor e discutem regras de acesso. Reduz a carga sobre os serviços e obriga a tratar cedo questões de privacidade e de lei, que um investigador isolado tende a deixar para depois.
    codigo:
      titulo: Enquanto recolhes, o mundo publica
      md: |
        Compara a paginação por posição e por cursor quando chegam publicações novas durante a recolha. Depois vê o recuo exponencial perante um servidor caprichoso.
      code: |
        import random
        random.seed(2026)

        def simular(modo, total=200, pagina=20, novas_por_pagina=3):
            fonte = list(range(total, 0, -1))            # da mais recente para a mais antiga
            proxima, recolhidas, posicao, cursor = total + 1, [], 0, None
            while True:
                if modo == "posição":
                    lote = fonte[posicao:posicao + pagina]
                    posicao += pagina
                else:
                    lote = [i for i in fonte if cursor is None or i < cursor][:pagina]
                    cursor = lote[-1] if lote else cursor
                if not lote:
                    break
                recolhidas += lote
                for _ in range(novas_por_pagina):        # entretanto, alguém publicou
                    fonte.insert(0, proxima)
                    proxima += 1
                fonte.remove(random.choice(fonte[-60:]))  # e alguém apagou uma publicação antiga
            originais = set(range(1, total + 1))
            return len(recolhidas) - len(set(recolhidas)), len(originais - set(recolhidas))

        for modo in ("posição", "cursor"):
            repetidas, em_falta = simular(modo)
            print(f"Paginação por {modo:<8} repetidas: {repetidas:>3}   em falta: {em_falta:>3}")

        print("\\nRecuo exponencial com parte aleatória")
        random.seed(5)
        espera, total = 1.0, 0.0
        for tentativa in range(1, 9):
            if random.random() < 0.2:
                print(f"  tentativa {tentativa}: resposta recebida ao fim de {total:.1f} s")
                break
            pausa = random.uniform(espera / 2, espera)
            total += pausa
            print(f"  tentativa {tentativa}: ocupado, espero {pausa:.1f} s")
            espera = min(60, espera * 2)
    ficha:
      fundamentos: Engenharia de sistemas distribuídos e teoria da amostragem. Recolher sistematicamente é observar uma fonte em mudança com um procedimento constante e educado.
      objetivos: Reunir conjuntos completos ou amostras definidas, sem falhas ocultas e sem prejudicar quem fornece o serviço.
      pressupostos:
      - Limites conhecidos e respeitados
      - Identificador único por registo
      - Estado guardado para retomar
      - Separação entre recolha e análise
      procedimento:
      - Estimar volume e tempo
      - Escolher entre censo e amostra
      - Paginar por cursor
      - Tratar recusas com espera
      - Gravar em bruto
      - Eliminar repetidos
      - Verificar a completude
      - Registar o diário da recolha
      ferramentas: requests com tenacity ou backoff; SQLite ou JSON Lines para guardar; cron ou GitHub Actions para agendar.
      vantagens:
      - Séries longas e comparáveis
      - Recolha retomável
      - Falhas detetadas a tempo
      limites:
      - Conteúdo apagado antes da recolha
      - Mudanças de interface a meio
      - Manutenção permanente
      escolher: Quando a pergunta exige continuidade ou totalidade. Para uma estimativa pontual, uma amostra bem desenhada é mais rápida e mais leve.
      avaliar:
      - Total obtido contra total anunciado
      - Dias sem dados explicados
      - Zero repetidos
      - Capacidade de retomar depois de uma falha
    termos:
    - termo: Cursor
      def: Marcador que indica a partir de que registo continua a página seguinte.
    - termo: Recuo exponencial
      def: Estratégia de esperar intervalos crescentes entre tentativas.
    - termo: Idempotência
      def: Propriedade de uma operação que pode repetir-se sem alterar o resultado.
    - termo: Censo
      def: Recolha de todos os casos de uma população definida.
    - termo: Persistência dos dados
      def: Proporção do conteúdo que continua acessível algum tempo depois [@zubiaga2018].
    seminario:
    - O que muda numa análise de redes se faltarem 5% dos registos? E numa contagem?
    - Uma publicação foi apagada depois de a teres recolhido. Ficas com ela? Com que argumento?
    - Escreve o diário de recolha que gostarias de encontrar num conjunto de dados alheio.
    leituras:
    - rfc6585
  ler-html:
    seccoes:
    - tipo: historia
      titulo: Uma linguagem para parágrafos que virou arquitetura
      md: |
        O HTML nasceu como uma pequena linguagem para ligar documentos científicos [@bernerslee1992]. Descrevia títulos, parágrafos e ligações, e deixava o aspeto ao programa de leitura. Nos anos seguintes, a pressão comercial encheu-o de tabelas usadas para compor a página, e o significado perdeu-se no meio do desenho.

        A separação entre estrutura e apresentação foi recuperada mais tarde, com folhas de estilo e elementos como \`<article>\`, \`<nav>\` e \`<time>\`. A norma é hoje um documento em atualização permanente [@htmlstandard]. Quem lê páginas de 1998 e de 2024 com o mesmo programa trabalha, na prática, com duas línguas aparentadas.
    - tipo: teoria
      titulo: Do que se vê ao que se pode extrair
      md: |
        Uma página gerada por um sistema de gestão de conteúdos é uma **tabela disfarçada**: um modelo aplicado a muitos registos. Extrair é inverter o modelo. @kushmerick2000 formalizou a ideia chamando *invólucro* ao conjunto de regras que recupera os campos, e mostrou que se pode aprender a partir de poucos exemplos marcados.

        @ferrara2014 arrumam os métodos numa linha que vai das regras escritas à mão à aprendizagem automática. As primeiras são exatas e quebram com qualquer mudança. As segundas toleram variação e erram de maneiras menos previsíveis.

        Existe uma terceira via, que ignora etiquetas e olha para o **texto**: os blocos do corpo de um artigo são longos e têm poucas ligações; os menus são curtos e quase só ligações.
    - tipo: metodo
      titulo: Extrair com rede
      md: |
        1. **Guarda a página inteira** antes de extrair, com data e endereço.
        2. **Observa várias páginas** do mesmo tipo, incluindo as atípicas.
        3. **Prefere marcas com significado:** \`<time datetime>\`, dados estruturados, atributos estáveis.
        4. **Evita seletores longos** que dependem da posição.
        5. **Declara o que esperas:** quantos registos, que campos nunca vazios, que intervalos de datas.
        6. **Falha com barulho.** Um seletor que não encontra nada devolve uma lista vazia, em silêncio.
        7. **Compara uma amostra** com a leitura humana.
        8. **Decide o que não recolhes:** comentários, nomes de leitores, imagens com direitos.
    - tipo: debate
      titulo: O que é uma página?
      md: |
        @brugger2018 lembra que uma página é um objeto composto e efémero. Textos, imagens, anúncios e ligações vêm de sítios diferentes, em momentos diferentes. O que se guarda depende do método, e duas recolhas da mesma página podem dar objetos distintos. Extrair só o texto principal é uma interpretação sobre o que nela importa.

        Para um estudo linguístico, os menus são ruído. Para um estudo da publicidade, são o objeto. A palavra *lixo*, usada por quem programa para o que rodeia o texto, esconde essa escolha. A regra é guardar tudo e filtrar depois, com o filtro escrito.
    - tipo: caso
      titulo: Limpar páginas para fazer corpora
      md: |
        Os linguistas que constroem corpora a partir da rede precisam do texto e de uma data fiável, em dezenas de línguas e milhares de formatos. @barbaresi2021 desenvolveu para esse fim a biblioteca *Trafilatura*, na academia de ciências de Berlim, que combina regras, medidas do texto e alternativas de recurso, e comparou-a com outras num conjunto de páginas anotadas à mão.

        O artigo é um bom modelo de avaliação: mede precisão e cobertura, mostra o tempo de execução e publica os dados de teste. A dificuldade mais persistente foi a mais trivial, a **data de publicação**, que aparece em sítios inesperados, em formatos contraditórios, e às vezes é a data de hoje.
    - tipo: tendencias
      titulo: Modelos que leem páginas
      md: |
        Modelos de linguagem conseguem extrair campos de páginas nunca vistas a partir de uma descrição em português. São úteis para poucos exemplares muito diferentes entre si. Em grande escala saem caros, podem inventar um valor quando o campo falta e não dão duas vezes a mesma resposta.

        Uma combinação prudente usa o modelo para **escrever** as regras, que uma pessoa revê e um programa aplica. Do lado das páginas, a adoção de dados estruturados pelos jornais facilita o trabalho, com uma ressalva: são escritos para motores de busca e descrevem a notícia como o jornal quer que ela apareça.
    codigo:
      titulo: Encontrar o texto sem conhecer as etiquetas
      md: |
        Aplica a ideia de Kohlschütter e colegas: mede o tamanho e a densidade de ligações de cada bloco, e decide o que é conteúdo. Compara com o que a página diz de si.
      code: |
        import requests
        from bs4 import BeautifulSoup

        def blocos(html):
            sopa = BeautifulSoup(html, "html.parser")
            for el in sopa.body.find_all(["p", "li", "h1", "h2", "nav", "div", "a"]):
                if el.find(["p", "div", "li", "h1", "h2"]) or el.find_parent(["p", "li", "nav"]):
                    continue                              # só blocos terminais
                texto = " ".join(el.get_text(" ", strip=True).split())
                palavras = len(texto.split())
                if palavras:
                    ligadas = sum(len(a.get_text().split()) for a in ([el] if el.name == "a" else el.find_all("a")))
                    yield el, texto, palavras, ligadas / palavras

        def conteudo(palavras, densidade):
            return palavras >= 10 and densidade < 0.33    # dois números, nenhuma classe CSS

        certos = total = 0
        for slug in ("rendas-sobem", "cheia-de-marco", "sim-vence-referendo"):
            html = requests.get(f"https://jornal.example/noticias/{slug}").text
            print("\\n" + slug)
            for el, texto, n, d in blocos(html):
                previsto = conteudo(n, d)
                real = el.find_parent("div", class_="corpo") is not None
                certos += previsto == real
                total += 1
                if previsto or real:
                    sinal = "certo" if previsto == real else ("a mais" if previsto else "PERDIDO")
                    print(f"  {sinal:<8} {n:>3} palavras, ligações {d:.0%}: {texto[:62]}…")
        print(f"\\nBlocos bem classificados: {certos}/{total}")
    ficha:
      fundamentos: Linguagens de marcação e extração de informação. Uma página é a apresentação de dados estruturados segundo um modelo, que a extração procura inverter.
      objetivos: Obter registos com campos definidos a partir de documentos feitos para serem lidos por pessoas.
      pressupostos:
      - Páginas com estrutura regular
      - Autorização e licença verificadas
      - Original guardado
      - Regras testadas em casos atípicos
      procedimento:
      - Guardar a página
      - Observar a estrutura
      - Escrever seletores estáveis
      - Extrair
      - Validar tipos e quantidades
      - Comparar com leitura humana
      - Documentar o que se excluiu
      ferramentas: BeautifulSoup, lxml, Trafilatura; ferramentas do navegador; htmltest e validadores.
      vantagens:
      - Funciona sem interface oficial
      - Transparente e barata
      - Conserva a ligação à fonte
      limites:
      - Quebra com mudanças de desenho
      - Ignora conteúdo carregado depois
      - Questões de direitos
      escolher: Quando os dados estão na página e não há interface nem ficheiro para descarregar. Pergunta primeiro à instituição, que por vezes envia a tabela.
      avaliar:
      - Precisão e cobertura numa amostra
      - Campos obrigatórios preenchidos
      - Alertas quando a estrutura muda
      - Original arquivado
    termos:
    - termo: Seletor
      def: Expressão que identifica elementos de uma página pela etiqueta, classe ou posição.
    - termo: Invólucro (wrapper)
      def: Conjunto de regras que extrai campos de páginas com o mesmo modelo [@kushmerick2000].
    - termo: Densidade de ligações
      def: Proporção das palavras de um bloco que pertence a ligações [@kohlschutter2010].
    - termo: Dados estruturados
      def: Informação legível por máquina incluída numa página.
    - termo: Árvore do documento
      def: Representação hierárquica dos elementos de uma página.
    seminario:
    - O rodapé passou por conteúdo e uma frase curta da notícia perdeu-se. Como mudarias os dois limiares, e à custa de quê?
    - Para que pergunta os menus do jornal seriam a fonte mais interessante?
    - Um jornal mudou de modelo a meio da tua série. Como o descobririas nos dados?
    leituras:
    - barbaresi2021
  raspar-site:
    seccoes:
    - tipo: historia
      titulo: Robôs educados desde 1994
      md: |
        Os primeiros programas que percorriam a rede sozinhos derrubavam servidores. Em 1994, Martijn Koster propôs na lista de correio dos seus autores um ficheiro simples, \`robots.txt\`, com o que cada sítio pedia que não fosse visitado. Durante quase trinta anos foi um acordo de cavalheiros, e só em 2022 se tornou norma [@rfc9309], que avisa com clareza: **não é um mecanismo de controlo de acesso**.

        Quatro anos depois da proposta, @brin1998 descreviam a arquitetura de um motor de busca e contavam os telefonemas que recebiam de pessoas assustadas com o visitante. A raspagem foi, desde o começo, um problema técnico e de vizinhança.
    - tipo: teoria
      titulo: Percorrer um grafo com regras
      md: |
        Um sítio é um grafo de páginas e ligações, e raspar é percorrê-lo com uma **fronteira**: a lista de endereços vistos e não visitados. A ordem importa. Em largura, chega-se primeiro ao que está perto da entrada; em profundidade, corre-se o risco de cair em calendários infinitos.

        Se a recolha se repete, surge outra questão: com que frequência voltar a cada página? @cho2003 modelaram as mudanças como um processo aleatório e chegaram a um resultado contraintuitivo. Visitar mais vezes o que muda mais não é ótimo. As páginas que mudam depressa demais consomem visitas e nunca estão atualizadas, e pode ser melhor dedicar menos esforço a elas.
    - tipo: metodo
      titulo: Uma recolha com boas maneiras
      md: |
        1. **Procura uma alternativa:** interface, ficheiros, pedido por escrito.
        2. **Lê \`robots.txt\`, licença e condições,** e guarda cópias.
        3. **Pede parecer** ético e jurídico quando há pessoas identificáveis.
        4. **Delimita** endereços, profundidade e número máximo de páginas.
        5. **Identifica o programa** com o nome do projeto e um contacto.
        6. **Faz pausas,** um pedido de cada vez, fora das horas de ponta.
        7. **Normaliza os endereços** para não visitar a mesma página com cinco nomes.
        8. **Arquiva e extrai em separado.**
        9. **Mede a cobertura** com o mapa do sítio.
        10. **Publica o método,** e os dados só na forma permitida.
    - tipo: debate
      titulo: Legal, permitido, correto
      md: |
        @krotov2020 organizam as questões legais em torno de contratos, direitos de autor, danos ao serviço e proteção de dados, e juntam as éticas: privacidade, prejuízo, valor para quem é observado. As respostas dependem do país e do caso, e uma página acessível não resolve nenhuma delas.

        @luscombe2022 acrescentam o ponto de vista das ciências sociais que estudam o poder. Exigir autorização prévia a uma instituição para a examinar daria às mais opacas um direito de veto. Defendem a raspagem de fontes públicas de **interesse público**, com proporcionalidade e transparência. A distinção entre observar instituições e observar pessoas orienta muitas decisões difíceis.
    - tipo: caso
      titulo: A inflação que o governo não mostrava
      md: |
        Entre 2007 e 2015, os números oficiais da inflação argentina deixaram de merecer confiança. Um projeto do MIT recolhia todos os dias os preços publicados por grandes supermercados em linha e calculava um índice próprio. A subida medida era cerca de três vezes a oficial [@cavallo2016].

        O projeto alargou-se a dezenas de países, e em muitos o índice em linha acompanhou bem o oficial, o que valida o método e torna o caso argentino mais eloquente. Os autores discutem as diferenças: nem todos os setores vendem em linha, faltam quantidades, os produtos mudam. É a demonstração de que a raspagem pode servir de **contraprova** a uma estatística pública.
    - tipo: tendencias
      titulo: O consentimento a encolher
      md: |
        A recolha em massa para treinar modelos mudou o comportamento dos sítios. @longpre2024 auditaram cerca de catorze mil domínios presentes em grandes conjuntos de treino e encontraram, em apenas um ano, um aumento rápido das restrições em \`robots.txt\` e nas condições de uso, sobretudo nas fontes mais importantes e atualizadas.

        O efeito secundário atinge a investigação e os arquivos, que ficam barrados pelas mesmas regras genéricas. Um protocolo pensado para dizer "não visites esta pasta" está a ser usado para exprimir preferências sobre usos futuros, tarefa para que não tem vocabulário. Convém identificar-te como projeto de investigação e, quando necessário, pedir uma exceção.
    codigo:
      titulo: Percorrer com fronteira, regras e contas no fim
      md: |
        Um recoletor em largura que respeita o \`robots.txt\` e faz pausas. No fim, calcula a que distância da entrada estão as notícias e o que ficou por visitar, e porquê.
      code: |
        import re, time, requests
        from collections import Counter, deque
        from urllib.parse import urljoin, urldefrag, urlsplit
        from urllib.robotparser import RobotFileParser
        from bs4 import BeautifulSoup

        BASE, NOME, MAXIMO = "https://jornal.example/", "estudo-ribeira", 60
        regras = RobotFileParser()
        regras.parse(requests.get(urljoin(BASE, "robots.txt")).text.splitlines())
        pausa = regras.crawl_delay(NOME) or 1

        fronteira, distancia, visitadas, recusadas = deque([BASE]), {BASE: 0}, {}, Counter()
        while fronteira and len(visitadas) < MAXIMO:
            url = fronteira.popleft()
            if not regras.can_fetch(NOME, url):
                recusadas["robots.txt"] += 1
                continue
            r = requests.get(url, headers={"User-Agent": NOME})
            time.sleep(pausa)
            visitadas[url] = r.status_code
            if r.status_code != 200 or "html" not in r.headers.get("Content-Type", "html"):
                continue
            for a in BeautifulSoup(r.text, "html.parser").select("a[href]"):
                novo = urldefrag(urljoin(url, a["href"]))[0]
                if urlsplit(novo).netloc != urlsplit(BASE).netloc:
                    recusadas["outro sítio"] += 1
                elif novo not in distancia:
                    distancia[novo] = distancia[url] + 1
                    fronteira.append(novo)

        noticias = [u for u in visitadas if re.search(r"/noticias/[^?]+$", u)]
        print(f"Páginas visitadas: {len(visitadas)} (estados: {dict(Counter(visitadas.values()))})")
        print(f"Notícias encontradas: {len(noticias)}")
        print("Cliques desde a entrada:", dict(sorted(Counter(distancia[u] for u in noticias).items())))
        print("Não visitadas:", dict(recusadas) or "nenhuma")
        print(f"Tempo mínimo com pausas de {pausa} s: {len(visitadas) * pausa} s")
    ficha:
      fundamentos: Teoria dos grafos aplicada à rede, ética da investigação e direito da informação. Raspar é observar uma fonte pública com um instrumento que consome recursos alheios.
      objetivos: Constituir conjuntos de dados a partir de sítios sem interface, de forma proporcional, documentada e respeitadora.
      pressupostos:
      - Interesse que justifica a recolha
      - Regras e lei verificadas
      - Carga reduzida sobre o servidor
      - Pessoas protegidas
      procedimento:
      - Procurar alternativas
      - Verificar regras e pareceres
      - Delimitar
      - Percorrer com pausas
      - Arquivar
      - Extrair
      - Medir cobertura
      - Documentar e decidir a partilha
      ferramentas: requests com BeautifulSoup, Scrapy, rvest em R; wget e formatos WARC para arquivar.
      vantagens:
      - Alcança fontes sem outra via
      - Permite séries independentes das oficiais
      - Verificável por terceiros
      limites:
      - Incerteza legal
      - Fragilidade perante mudanças
      - Ausência do que está atrás de início de sessão
      escolher: Quando não há alternativa e o interesse supera o incómodo. Para perguntas sobre pessoas identificáveis, exige-se justificação muito mais forte.
      avaliar:
      - Cobertura contra o mapa do sítio
      - Respeito verificável pelas regras
      - Estabilidade entre recolhas
      - Parecer ético arquivado
    termos:
    - termo: Fronteira
      def: Lista de endereços descobertos e ainda não visitados.
    - termo: robots.txt
      def: Ficheiro em que um sítio indica o que pede aos programas que não visitem [@rfc9309].
    - termo: Normalização de endereços
      def: Redução de endereços equivalentes a uma só forma.
    - termo: WARC
      def: Formato normalizado para arquivar respostas da rede.
    - termo: Proporcionalidade
      def: Adequação entre o interesse de uma recolha e o incómodo ou risco que causa.
    seminario:
    - Um sítio do Estado proíbe todos os robôs. O que fazes, e o que escreves no artigo?
    - Porque é que visitar mais vezes as páginas que mudam mais pode ser um erro?
    - Que diferença moral vês entre raspar preços e raspar perfis?
    leituras:
    - brin1998
  feeds-rss:
    seccoes:
    - tipo: historia
      titulo: Quem escolhe o que é notícia
      md: |
        Em 1949, um editor de telégrafo de um pequeno jornal norte-americano aceitou guardar, durante uma semana, todos os despachos que recusava, com o motivo. @white1950 chamou-lhe *Mr. Gates*, o porteiro. Usou cerca de um décimo do que recebia, e as razões da recusa eram muitas vezes pessoais ou de espaço.

        O RSS, no fim dos anos 1990, prometia dispensar porteiros: cada pessoa subscreveria as suas fontes [@rss2]. Na prática, acrescentou um. Alguém, ou algum programa, decide que notícias entram na lista, por que ordem e com que resumo. As redes sociais e os agregadores ficaram depois com essa função e com mais opacidade.
    - tipo: teoria
      titulo: Seleção, saliência e agenda
      md: |
        @galtung1965 propuseram que os acontecimentos se tornam notícia por fatores como a intensidade, a proximidade cultural, a surpresa, a negatividade ou a referência a elites. @mccombs1972 mostraram, numa cidade em campanha eleitoral, uma forte correspondência entre os temas a que os meios davam destaque e os que os eleitores consideravam importantes. Os meios dizem menos **o que pensar** do que **em que pensar**.

        Um arquivo de feeds dá acesso a esta agenda: temas, ordem, ritmo. É preciso saber o que mede. O feed regista o que foi **oferecido**, e não o que foi lido, e muitas entradas são o mesmo texto de agência com títulos diferentes.
    - tipo: metodo
      titulo: Um arquivo de imprensa que se mantém
      md: |
        1. **Escolhe fontes por critério:** alcance, região, orientação, propriedade.
        2. **Verifica o que cada feed contém:** todas as notícias ou só destaques?
        3. **Calcula a frequência de recolha:** o feed tem de ser lido antes de rodar por completo.
        4. **Identifica por endereço normalizado,** sem parâmetros de campanha.
        5. **Guarda versões,** porque títulos e textos são corrigidos.
        6. **Agrupa quase-duplicados** antes de contar temas.
        7. **Vigia falhas:** uma fonte silenciosa há três dias é um alarme.
        8. **Compara com o sítio inteiro** numa semana de amostra.
    - tipo: debate
      titulo: Cem jornais ou uma agência?
      md: |
        @boumans2018 mediram, nos Países Baixos, quanto do que se publica vem de agências, e encontraram uma dependência elevada, maior nas edições em linha. Um arquivo com cem fontes pode, portanto, conter poucas vozes. Contar notícias por tema sem agrupar repetições mede sobretudo a **política da agência** e a rapidez a copiar.

        Também se pode olhar ao contrário. Que jornais republicam sem alterar, quais mudam o título, quais acrescentam reportagem? A repetição deixa de ser ruído e passa a ser o fenómeno. A decisão depende da pergunta e deve ser tomada antes de escolher o limiar de semelhança.
    - tipo: caso
      titulo: Media Cloud, uma década de notícias
      md: |
        O projeto Media Cloud, aberto a investigadores, recolhe há mais de dez anos notícias de milhares de fontes de muitos países, em boa parte a partir de feeds [@roberts2021]. O artigo que o descreve é útil pelo que confessa: as coleções nacionais foram feitas em épocas e com critérios diferentes, há fontes que deixaram de funcionar sem aviso, e a data de publicação é muitas vezes uma estimativa.

        As análises de atenção mediática que dele saíram mostram como um tema passa de sítios pequenos para os grandes. Quem o usa tem de verificar a cobertura do **seu** país e do seu período, e a documentação explica como.
    - tipo: tendencias
      titulo: Regresso discreto de um formato antigo
      md: |
        Depois de um declínio, o RSS voltou a interessar a quem investiga, porque é uma das poucas vias estáveis e consentidas de acompanhar publicações quando as plataformas fecham. Os podcasts dependem dele por inteiro, o que abre um campo com fontes sonoras.

        A deteção de quase-duplicados, resolvida há muito com pequenas impressões do texto [@broder1997], enfrenta uma novidade: versões reescritas automaticamente, com o mesmo conteúdo e quase nenhuma sequência de palavras em comum. A semelhança por significado apanha-as e junta também notícias diferentes sobre o mesmo assunto, pelo que o limiar voltou a ser uma decisão de investigação.
    codigo:
      titulo: De quanto em quanto tempo ler o feed?
      md: |
        Usa as datas do jornal para simular leituras espaçadas de um feed curto e medir perdas. Depois compara duas versões da mesma notícia com impressões de texto.
      code: |
        import csv, re
        from datetime import date

        with open("dados/jornal_noticias.csv", encoding="utf-8") as f:
            noticias = sorted(csv.DictReader(f), key=lambda n: n["data"])
        dias = [date.fromisoformat(n["data"]).toordinal() for n in noticias]

        def cobertura(tamanho, intervalo):
            vistas = set()
            for hoje in range(dias[0], dias[-1] + intervalo, intervalo):
                publicadas = [i for i, d in enumerate(dias) if d <= hoje]
                vistas |= set(publicadas[-tamanho:])          # o feed só mostra as últimas
            return len(vistas) / len(dias)

        print("leitura a cada   feed de 3   feed de 5   feed de 10")
        for intervalo in (1, 3, 7, 14, 28):
            print(f"{intervalo:>8} dias   " + "   ".join(f"{cobertura(t, intervalo):>8.0%}" for t in (3, 5, 10)))

        def impressao(texto, n=3):
            p = re.findall(r"\\w+", texto.lower())
            return {tuple(p[i:i + n]) for i in range(len(p) - n + 1)}

        def semelhanca(a, b):
            a, b = impressao(a), impressao(b)
            return len(a & b) / len(a | b), len(a & b) / min(len(a), len(b))

        original = "As rendas das casas subiram doze por cento num ano e os salários apenas quatro, segundo a associação de inquilinos."
        versoes = {
            "agência com outro título": "Inquilinos em alerta. " + original,
            "excerto": "As rendas das casas subiram doze por cento num ano e os salários apenas quatro.",
            "reescrita": "Viver arrendado ficou doze por cento mais caro em doze meses, o triplo do aumento dos ordenados.",
        }
        print("\\nversão                       parecença   contenção")
        for nome, texto in versoes.items():
            r, c = semelhanca(original, texto)
            print(f"{nome:<28} {r:>8.0%} {c:>11.0%}")
    ficha:
      fundamentos: Teorias da seleção noticiosa e da agenda, e formatos abertos de sindicação. Um feed é uma decisão editorial em forma de dados.
      objetivos: Acompanhar publicações ao longo do tempo com pouco esforço e com autorização implícita de quem publica.
      pressupostos:
      - Conteúdo do feed conhecido
      - Leitura mais frequente do que a rotação
      - Identificador estável
      - Quase-duplicados tratados
      procedimento:
      - Selecionar fontes
      - Caracterizar cada feed
      - Definir a frequência
      - Recolher e guardar versões
      - Eliminar repetidos
      - Agrupar textos quase iguais
      - Vigiar falhas
      - Validar contra o sítio
      ferramentas: feedparser em Python, tidyRSS em R; Media Cloud; SQLite para o arquivo.
      vantagens:
      - Formato simples e estável
      - Carga mínima para o servidor
      - Boa cobertura temporal
      limites:
      - Resumos em vez de textos
      - Sem recuperação do passado
      - Feeds abandonados ou parciais
      escolher: Para acompanhar a partir de hoje. Para o passado, usa hemerotecas, bases de imprensa ou o arquivo da rede.
      avaliar:
      - Percentagem captada numa semana de controlo
      - Interrupções registadas
      - Proporção de quase-duplicados
      - Estabilidade das fontes
    termos:
    - termo: Gatekeeping
      def: Processo de seleção do que passa a ser notícia [@white1950].
    - termo: Valor-notícia
      def: Característica que torna provável que um acontecimento seja noticiado.
    - termo: Agenda
      def: Conjunto de temas a que os meios, o público ou os políticos dão importância num período.
    - termo: Sindicação
      def: Distribuição de conteúdos em formato legível por programas.
    - termo: Quase-duplicado
      def: Texto que partilha a maior parte do conteúdo com outro, com alterações pequenas.
    seminario:
    - Que leitura do feed desta lição escolherias, e que margem de segurança? Justifica com a tabela.
    - Um tema aparece em 80 jornais com o mesmo texto. Conta 1 ou 80? Dá uma pergunta para cada resposta.
    - Quem é hoje o *Mr. Gates* do teu telemóvel, e o que recusa?
    leituras:
    - mccombs1972
  paginas-dinamicas:
    seccoes:
    - tipo: historia
      titulo: A página que deixou de ser um documento
      md: |
        Durante a primeira década, cada clique trazia uma página inteira. Por volta de 2005, vulgarizou-se uma técnica que pedia dados em segundo plano e alterava só uma parte do ecrã, e a rede passou de biblioteca de documentos a conjunto de **aplicações**. O HTML recebido é muitas vezes uma moldura vazia, e o conteúdo chega depois, por programa.

        Para arquivos e motores de busca foi um terramoto. @mesbah2012 descreveram o problema com precisão: já não há uma página por endereço, há **estados** da interface a que se chega por ações. O programa que propuseram carregava em botões, comparava o resultado e construía um grafo de estados.
    - tipo: teoria
      titulo: O que vês não é o que os outros veem
      md: |
        Uma página dinâmica pode ser diferente para cada pessoa, conforme o histórico, a língua, o lugar, a hora ou uma experiência em curso. @hannak2013 compararam resultados de pesquisa entre utilizadores e contas de controlo e encontraram diferenças em cerca de um em cada dez resultados, sobretudo por estarem com sessão iniciada e pelo local.

        Daqui decorre uma mudança de objeto. Em vez de perguntar o que **está** na página, pergunta-se o que o sistema **mostra**, a quem e em que condições. @rogers2013 defende que se investigue com os métodos do próprio meio (ligações, etiquetas, ordenações) e se tirem conclusões sobre a sociedade sem esquecer que o meio também tem as suas.
    - tipo: metodo
      titulo: Do separador de rede ao navegador comandado
      md: |
        1. **Compara** o HTML recebido com o que vês.
        2. **Procura o pedido de dados** nas ferramentas do navegador, separador *rede*.
        3. **Lê o pedido:** endereço, parâmetros, condição de paragem.
        4. **Repete-o por programa,** devagar, se as regras o permitirem.
        5. **Se não houver pedido legível,** usa um navegador comandado, por uma norma como a WebDriver [@webdriver], e espera por **condições**, nunca por segundos fixos.
        6. **Fixa as condições de observação:** língua, local, sessão, dimensão do ecrã, hora.
        7. **Repete com um controlo idêntico** para medir o ruído.
        8. **Guarda o estado visto:** imagem, dados e data.
    - tipo: debate
      titulo: Um pedido sem documentação é uma porta aberta?
      md: |
        Usar um endereço interno que a própria página chama parece inofensivo. Não está documentado, pode mudar amanhã, e as condições de uso podem proibi-lo. Se devolver mais dados do que a página mostra, como o endereço eletrónico dos autores, o dever é **não os recolher** e avisar.

        Existe o argumento contrário, em nome do interesse público. Muitos sistemas que afetam a vida das pessoas só podem ser examinados de fora, e as empresas não os abrem de livre vontade. @metaxa2021 fazem a história destas auditorias, da discriminação no emprego aos algoritmos, e discutem quando é legítimo usar contas fictícias contra as regras de uma plataforma.
    - tipo: caso
      titulo: Cem mil espectadores que não existem
      md: |
        O YouTube empurra as pessoas para conteúdos extremos? @haroon2023 treinaram cem mil contas simuladas com dietas de vídeos de orientações políticas diferentes e registaram as recomendações da página inicial e do vídeo seguinte.

        As recomendações tendiam a coincidir com a orientação da conta, e mais nas contas muito à direita. A proporção de canais problemáticos aumentava ao seguir as sugestões, mas continuava pequena. O desenho permite isolar o **sistema**, porque as contas não têm vontade própria, e é também o seu limite: pessoas reais ignoram sugestões, procuram, fartam-se. Uma auditoria mede a oferta, e não o efeito.
    - tipo: tendencias
      titulo: Aplicações, percursos e olhos humanos
      md: |
        Grande parte da vida digital passou para aplicações de telemóvel, sem endereço nem código visível. O **método do percurso**, de @light2018, propõe instalar a aplicação e atravessá-la com um guião, do registo ao abandono, a anotar o que cada ecrã pressupõe sobre quem a usa. É qualitativo, barato e revela a visão da empresa melhor do que muitas recolhas.

        Em paralelo, agentes automáticos já navegam a partir de instruções em português. Servem para explorar e são maus instrumentos de medida, porque cada execução pode seguir outro caminho. Para investigar, o percurso tem de ficar fixado num guião repetível.
    codigo:
      titulo: Ler o programa da página e auditar o que devolve
      md: |
        Descobre o pedido no JavaScript, percorre todos os estados e regista a proveniência de cada linha. No fim, verifica se a página mostra tudo o que recebe.
      code: |
        import hashlib, re, time, requests
        from bs4 import BeautifulSoup
        from urllib.parse import urljoin

        pagina = "https://jornal.example/ultimas"
        sopa = BeautifulSoup(requests.get(pagina).text, "html.parser")
        print("O que um leitor de HTML vê:", repr(sopa.select_one("#ultimas").get_text(strip=True)))

        guiao = requests.get(urljoin(pagina, sopa.select_one("script[src]")["src"])).text
        modelo = re.search(r"fetch\\(\`([^\`]+)\`\\)", guiao)[1]
        print("Pedido escondido no programa:", modelo)

        estados, linhas, n = [], [], 1
        while True:
            url = urljoin(pagina, re.sub(r"\\$\\{\\w+\\}", str(n), modelo))
            r = requests.get(url)
            r.raise_for_status()
            corpo = r.json()
            estados.append((n, hashlib.sha256(r.text.encode()).hexdigest()[:8], len(corpo["itens"])))
            linhas += [{**item, "origem": f"estado {n}, linha {i}"} for i, item in enumerate(corpo["itens"], 1)]
            time.sleep(1)
            if not corpo["ha_mais"]:
                break
            n += 1

        print("\\nEstados (número, impressão, linhas):", estados)
        for l in linhas:
            print(f"  {l['hora']}  {l['texto'][:58]:<58} [{l['origem']}]")

        mostrados = set(re.findall(r"\\$\\{n\\.(\\w+)\\}", guiao))
        recebidos = {k for l in linhas for k in l} - {"origem"}
        print("\\nCampos recebidos que a página não mostra:", (recebidos - mostrados) or "nenhum")
        print("A mesma recolha dá o mesmo resultado?", all(
            hashlib.sha256(requests.get(urljoin(pagina, re.sub(r"\\$\\{\\w+\\}", str(k), modelo))).text.encode()).hexdigest()[:8] == h
            for k, h, _ in estados))
    ficha:
      fundamentos: Arquitetura das aplicações da rede, métodos digitais e tradição das auditorias. O objeto deixa de ser o documento e passa a ser o comportamento de um sistema em condições definidas.
      objetivos: Recolher conteúdo gerado por programa e estudar o que as plataformas mostram, a quem e como.
      pressupostos:
      - Condições de observação fixadas
      - Controlo idêntico para medir ruído
      - Regras e lei verificadas
      - Estado visto e guardado
      procedimento:
      - Comparar HTML e ecrã
      - Encontrar o pedido
      - Repetir com moderação
      - Usar navegador comandado se necessário
      - Controlar língua, local e sessão
      - Registar estados
      - Repetir
      - Interpretar como oferta do sistema
      ferramentas: Ferramentas do navegador, Playwright, Selenium; captura de ecrã; guiões de percurso.
      vantagens:
      - Alcança o que as pessoas realmente veem
      - Permite auditorias
      - Regista comportamento do sistema
      limites:
      - Lento e frágil
      - Contas simuladas não são pessoas
      - Risco de violar condições de uso
      escolher: Quando o conteúdo só existe depois de correr o programa, ou quando o objeto é a personalização. Se há interface oficial, começa por ela.
      avaliar:
      - Diferença entre controlos idênticos
      - Condições descritas ao pormenor
      - Repetição noutro dia
      - Estados arquivados com imagem
    termos:
    - termo: Estado da interface
      def: Configuração de uma página depois de uma sequência de ações [@mesbah2012].
    - termo: Navegador comandado
      def: Navegador real controlado por programa.
    - termo: Conta simulada
      def: Perfil fictício usado para observar o que um sistema oferece.
    - termo: Auditoria algorítmica
      def: Exame sistemático, de fora, do comportamento de um sistema automático [@metaxa2021].
    - termo: Personalização
      def: Variação do conteúdo segundo características ou histórico de quem consulta.
    seminario:
    - Porque precisa uma auditoria de duas contas exatamente iguais?
    - A interface interna devolve o correio dos autores. Descreve o que fazes nas dez horas seguintes.
    - Faz o percurso de uma aplicação que usas até à página de cancelamento. O que pressupõe sobre ti?
    leituras:
    - rogers2013
  documentar-dados:
    seccoes:
    - tipo: historia
      titulo: Do livro de códigos à ficha técnica
      md: |
        Os arquivos de ciências sociais exigem há mais de meio século um *livro de códigos*: que pergunta, que respostas, que amostra. A norma DDI deu-lhe forma legível por máquina [@ddi]. A aprendizagem automática cresceu sem esse hábito, com conjuntos descarregados de uma página sem autor, usados durante anos sem ninguém perguntar de onde vinham.

        @gebru2021 propuseram copiar a indústria eletrónica, em que cada componente traz uma ficha com características e limites. As *fichas para conjuntos de dados* perguntam pela motivação, composição, recolha, tratamento, usos, distribuição e manutenção. Na mesma altura, @benderfriedman2018 defenderam que um corpus deve declarar que variedades de língua e que falantes contém.
    - tipo: teoria
      titulo: Todos os erros possíveis, por ordem
      md: |
        A metodologia dos inquéritos organizou os erros num esquema célebre, o **erro total**, que segue a pergunta do conceito à resposta e a amostra da população ao respondente [@groves2010]. @sen2021 adaptaram-no aos vestígios digitais. Do lado da **medição**: o vestígio exprime o conceito? A plataforma transforma-o? O pré-processamento distorce-o? Do lado da **representação**: quem usa a plataforma, quem publica, que contas e mensagens a consulta seleciona e a limpeza elimina?

        O esquema não corrige nada. Obriga a escrever uma frase por cada fonte de erro, e o que não se consegue escrever é o que não se sabe.
    - tipo: metodo
      titulo: Uma ficha que alguém vai ler
      md: |
        1. **Escreve durante a recolha,** e não no fim.
        2. **Responde primeiro ao essencial:** o que é uma linha, quem está, quem falta, para que não serve.
        3. **Descreve cada coluna** com tipo, valores e significado do vazio.
        4. **Percorre o esquema do erro total** e regista o que sabes de cada fonte.
        5. **Avalia o risco de identificação** com um número e com um ataque a sério.
        6. **Define licença, usos excluídos e contacto.**
        7. **Prevê pedidos de retirada** e como chegam às cópias.
        8. **Numera versões** e explica as diferenças.
    - tipo: debate
      titulo: Documentar chega para reparar?
      md: |
        @paullada2021 reviram as práticas de construção de dados e encontraram problemas que uma ficha não resolve: trabalho mal pago de anotação, recolha sem consentimento, tarefas mal definidas, conjuntos que nunca deviam ter existido. Documentar pode servir para **normalizar** um conjunto errado.

        @birhane2021 examinaram grandes coleções de imagens recolhidas na rede e encontraram categorias insultuosas e fotografias íntimas sem consentimento. Na sequência do trabalho, um conjunto com oitenta milhões de imagens foi retirado pelos seus autores. O episódio marca uma fronteira: há casos em que a melhor documentação é a explicação do motivo pelo qual os dados desapareceram.
    - tipo: caso
      titulo: As avaliações de filmes não eram anónimas
      md: |
        Em 2006, uma empresa de aluguer de filmes publicou avaliações de meio milhão de clientes, sem nomes, para um concurso. @narayanan2008 mostraram que bastava saber muito pouco sobre alguém. Com oito avaliações, duas delas erradas, e datas com margem de duas semanas, 99% dos registos eram identificáveis. Cruzando com um sítio público de críticas, reconheceram pessoas concretas.

        A lição é geral. Dados **esparsos**, em que cada pessoa tem uma combinação rara de escolhas, não se anonimizam retirando o nome. É o caso de percursos, compras, leituras e publicações, ou seja, de quase tudo o que as ciências sociais digitais recolhem.
    - tipo: tendencias
      titulo: Da ficha ao governo dos dados
      md: |
        As fichas estão a passar de boa prática a requisito de revistas, repositórios e legislação sobre inteligência artificial. O risco é tornarem-se formulários preenchidos à pressa, e já há estudos que mostram quais as secções que ficam em branco: em geral, limitações e impactos.

        A discussão avança para o **governo**: quem decide usos futuros, como participam as pessoas representadas, quando caduca a autorização. A ficha é o documento em que essas decisões se tornam visíveis. Uma experiência simples mostra o seu valor: pede a um colega que use os teus dados só com a ficha, sem te fazer perguntas.
    codigo:
      titulo: Quantas pessoas estão sozinhas na tabela?
      md: |
        Mede o risco da versão partilhável: quantas linhas têm uma combinação única de características conhecidas por um vizinho? Generaliza até o risco descer e vê o que perdeste.
      code: |
        import pandas as pd

        contas = pd.read_csv("dados/praca_contas.csv")
        pessoas = contas[contas["tipo"] == "pessoa"].copy()
        pessoas["ano"] = pessoas["criada_em"].str[:4]
        pessoas["faixa"] = pd.cut(pessoas["seguidores"], [0, 100, 300, 10**6], labels=["até 100", "101–300", "mais de 300"]).astype(str)
        pessoas["lado"] = pessoas["posicao"].where(pessoas["posicao"].isin(["favor", "contra"]), "outra")

        versoes = {
            "exata": ["bairro", "posicao", "criada_em", "seguidores"],
            "ano e faixa": ["bairro", "posicao", "ano", "faixa"],
            "sem ano": ["bairro", "posicao", "faixa"],
            "bairro e lado": ["bairro", "lado"],
            "só o lado": ["lado"],
        }
        print(f"{len(pessoas)} pessoas\\nversão          grupos   sozinhas   menor grupo (k)")
        for nome, colunas in versoes.items():
            tamanho = pessoas.groupby(colunas)["conta"].transform("size")
            print(f"{nome:<15} {pessoas.groupby(colunas).ngroups:>5} {(tamanho == 1).mean():>10.0%} {tamanho.min():>12}")

        grupos = pessoas.groupby("bairro")["lado"].agg(["size", "nunique"])
        print("\\nMesmo num grupo grande pode haver revelação: bairros em que todos têm a mesma posição")
        print(grupos[grupos["nunique"] == 1].to_string() if (grupos["nunique"] == 1).any() else "  nenhum")
    ficha:
      fundamentos: Metodologia dos inquéritos (erro total), ética da investigação e documentação arquivística. Um conjunto de dados é inseparável das circunstâncias e decisões que o produziram.
      objetivos: Permitir usos informados, detetar limitações, proteger pessoas e tornar possível a crítica.
      pressupostos:
      - Documentação feita em paralelo com a recolha
      - Fontes de erro percorridas sistematicamente
      - Risco de identificação medido
      - Responsável contactável
      procedimento:
      - Descrever motivação e composição
      - Explicar recolha e tratamento
      - Percorrer o erro total
      - Medir e reduzir o risco
      - Definir usos e licença
      - Testar com um colega
      - Publicar com versão
      - Manter
      ferramentas: Modelos de fichas de dados, DDI, README em repositórios; ARX ou pandas para medir o risco.
      vantagens:
      - Reutilização mais segura
      - Erros detetados pelo próprio autor
      - Responsabilidade clara
      limites:
      - Pode ficar por um formulário
      - Não legitima dados recolhidos indevidamente
      - Exige atualização
      escolher: 'Sempre. A extensão varia: uma página para um trabalho de aula, um documento completo para um conjunto público.'
      avaliar:
      - Um colega usa os dados sem perguntar nada
      - Fontes de erro cobertas
      - Risco quantificado
      - Versões e contacto presentes
    termos:
    - termo: Erro total
      def: Esquema que organiza todas as fontes de erro de uma medição, da definição do conceito à análise [@groves2010].
    - termo: Ficha de dados
      def: Documento que descreve motivação, composição, recolha, tratamento, usos e manutenção de um conjunto [@gebru2021].
    - termo: Quase-identificador
      def: Característica que, combinada com outras, permite reconhecer uma pessoa.
    - termo: k-anonimato
      def: Propriedade de uma tabela em que cada combinação de quase-identificadores aparece pelo menos k vezes [@sweeney2002].
    - termo: Dados esparsos
      def: Dados em que cada caso tem valores em poucas das muitas variáveis possíveis.
    seminario:
    - Que versão da tabela publicarias, e que pergunta deixa de se poder fazer?
    - Escreve a secção "para que não serve" do último conjunto de dados que usaste.
    - Quando é que apagar um conjunto de dados é a decisão certa? E o que deve ficar no seu lugar?
    leituras:
    - groves2010
    - sweeney2002
`;export{e as default};