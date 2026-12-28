var e=`course: humanidades-espaciais
lessons:
  humanidades-espaciais:
    seccoes:
    - tipo: historia
      titulo: A viragem espacial
      md: |
        Durante muito tempo, a teoria social tratou o espaço como palco. @lefebvre1974 argumentou que cada sociedade **produz** o seu espaço, e distinguiu o espaço percebido das práticas, o concebido de quem planeia e desenha mapas, e o vivido, feito de imagens e memória. @tuan1977 fez a distinção que ficou mais citada: o *espaço* torna-se *lugar* à medida que o conhecemos e lhe damos valor.

        Nos anos 2000, historiadores e geógrafos começaram a usar sistemas de informação geográfica com fontes históricas. A coletânea de @bodenhamer2010 deu nome ao encontro, *humanidades espaciais*, e definiu a tensão que o anima: uma tecnologia feita para a precisão ao serviço de saberes que trabalham com ambiguidade.
    - tipo: teoria
      titulo: Um ponto não é um lugar
      md: |
        Atribuir uma coordenada a *Braga* é uma decisão forte. Fixa uma localização para uma entidade que teve limites variáveis, nomes diferentes e importâncias desiguais. @southall2011 defendem, por isso, que um *gazetteer* histórico deve ser uma base de **lugares com história** (nomes atestados, tipos, relações, fontes) e não uma lista de nomes com coordenadas.

        O mapa também não é transparente. @harley1989 leu a cartografia como discurso, com silêncios que dizem quem mandava. O que uma vila tem de ter para aparecer num mapa é um critério político, tal como o que uma cidade tem de ter para aparecer no teu CSV.

        Na sua tese, @grossner2010 propõe representar o conhecimento histórico por **acontecimentos** e processos situados, em vez de camadas estáticas: o que aconteceu, onde, durante quanto tempo, segundo quem.
    - tipo: metodo
      titulo: Do texto ao mapa e de volta
      md: |
        1. **Faz a lista dos topónimos** com a citação de cada ocorrência.
        2. **Desambigua com um registo aberto** como o World Historical Gazetteer ou o Pleiades [@whg; @pleiades], e guarda o identificador.
        3. **Classifica a relação com o lugar:** visitado, recordado, imaginado, apenas nomeado.
        4. **Regista a precisão:** edifício, povoação, região.
        5. **Cartografa cada tipo em separado.**
        6. **Lê o mapa como hipótese** e procura no texto a explicação das concentrações e dos vazios.
        7. **Mantém os lugares sem coordenada** numa lista visível.
    - tipo: debate
      titulo: O SIG serve às humanidades?
      md: |
        A objeção principal é de fundo. Os sistemas exigem pontos, linhas e polígonos, e muita experiência não tem essa geometria: *perto*, *lá em baixo*, *do outro lado do medo*. @knowles2015 tentaram cartografar testemunhos de sobreviventes do Holocausto e concluíram que o SIG falhava. Desenharam então à mão, a partir das entrevistas, topologias de lugares ligados por emoção, tempo e movimento. Chamam ao procedimento **visualização indutiva**, porque a forma nasce da fonte.

        A resposta não é abandonar uma técnica pela outra. As mesmas autoras usam SIG para a rede de campos. Cada pergunta tem a sua forma espacial.
    - tipo: caso
      titulo: A Lisboa dos romances e os lagos dos poetas
      md: |
        @cooper2011 georreferenciaram as viagens ao Lake District do poeta Thomas Gray, em 1769, e de Coleridge, em 1802. Os mapas mostram dois modos de estar: Gray segue os vales e as estradas dos turistas; Coleridge sobe às montanhas. Mostram também que Coleridge menciona muito mais lugares do que visita, o que obrigou a separar os dois tipos.

        Em Portugal, @queiroz2013 recolheram em dezenas de romances excertos situados em Lisboa e cruzaram-nos com o crescimento da cidade entre meados do século XIX e 2009. A literatura mantém-se fiel ao centro histórico muito depois de a população ter mudado para a periferia. A distância entre a cidade construída e a cidade escrita é o resultado.
    - tipo: tendencias
      titulo: Lugares ligados e mapas que se leem
      md: |
        A infraestrutura avançou pela ligação entre registos. Cada projeto publica os seus lugares com identificadores comuns, e as coleções passam a poder encontrar-se através deles. O modelo obriga a separar o lugar das **afirmações** sobre ele, com data e autoria.

        Uma segunda frente trata os próprios mapas antigos como corpus. Com visão por computador, percorrem-se milhares de folhas à procura de caminhos de ferro ou edifícios [@hosseini2022]. O perigo é esquecer a lição de Harley no momento em que se ganha escala: um conjunto de folhas é uma imagem do que um Estado quis medir.
    codigo:
      titulo: Lugares visitados, lugares nomeados
      md: |
        Um diário fictício. O programa reconhece os topónimos do gazetteer e separa os lugares onde a pessoa esteve dos que só menciona. O critério é fraco de propósito: lê os resultados e melhora-o.
      code: |
        import csv, re
        from math import radians, sin, cos, asin, sqrt
        from humancode import grafico_mapa

        with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
            lugares = {l["nome"]: (float(l["latitude"]), float(l["longitude"])) for l in csv.DictReader(f)}

        diario = """Saí de Braga antes do sol. Cheguei a Guimarães com chuva e dormi mal.
        Falaram-me de Bragança como quem fala da Lua. Parti para Amarante pela ponte velha.
        Lembrei-me de Coimbra, onde estudou meu irmão. Cheguei ao Porto ao terceiro dia.
        Diziam que em Aveiro o sal não se vendia."""

        MOVIMENTO = r"\\b(saí|cheguei|parti|entrei|dormi|passei)\\b"
        visitados, nomeados = [], []
        for frase in re.split(r"(?<=[.!?])\\s+", diario):
            achados = [n for n in lugares if re.search(rf"\\b{n}\\b", frase)]
            (visitados if re.search(MOVIMENTO, frase.lower()) else nomeados).extend(achados)

        def km(a, b):
            (la1, lo1), (la2, lo2) = [tuple(map(radians, lugares[x])) for x in (a, b)]
            h = sin((la2 - la1) / 2) ** 2 + cos(la1) * cos(la2) * sin((lo2 - lo1) / 2) ** 2
            return 2 * 6371 * asin(sqrt(h))

        print("Percurso:", " → ".join(visitados), f"({sum(km(a, b) for a, b in zip(visitados, visitados[1:])):.0f} km em linha reta)")
        print("Só nomeados:", ", ".join(nomeados))
        grafico_mapa([(lugares[n][1], lugares[n][0], n, "visitado" if n in visitados else "só nomeado") for n in visitados + nomeados],
                     titulo="Lugares do diário")
    ficha:
      fundamentos: Teorias do espaço e do lugar, cartografia crítica e história. O espaço é entendido como produzido e vivido; a coordenada é uma simplificação útil, com perdas a declarar.
      objetivos: Investigar como sociedades, textos e memórias se relacionam com lugares, e usar o mapa como instrumento de descoberta e de argumento.
      pressupostos:
      - Os lugares podem ser identificados com um grau de certeza conhecido
      - A localização é relevante para a pergunta
      - A imprecisão pode ser representada
      - O mapa é uma interpretação
      procedimento:
      - Recolher topónimos com citação
      - Desambiguar com um gazetteer
      - Classificar a relação com o lugar
      - Registar precisão e fonte
      - Cartografar
      - Confrontar com o texto
      - Publicar os lugares com identificadores
      ferramentas: World Historical Gazetteer, Pleiades, Recogito, QGIS; desenho manual para geografias não métricas.
      vantagens:
      - Revela padrões invisíveis na leitura linear
      - Junta fontes de natureza diferente
      - Comunica bem com públicos
      limites:
      - Privilegia o que tem coordenada
      - Falsa precisão
      - Pouco adequado a espaços interiores ou emocionais
      escolher: Quando o lugar participa na explicação. Se só serve de cenário, um mapa de localização basta.
      avaliar:
      - Proporção de topónimos identificados e discussão dos restantes
      - Fonte de cada localização
      - Leitura do mapa apoiada em passagens
      - Alternativas não cartográficas consideradas
    termos:
    - termo: Espaço e lugar
      def: Extensão abstrata; espaço dotado de experiência e valor [@tuan1977].
    - termo: Gazetteer
      def: Dicionário de lugares com nomes, tipos, localizações e fontes.
    - termo: Topónimo
      def: Nome próprio de lugar.
    - termo: Geoparsing
      def: Identificação automática de topónimos num texto e sua localização.
    - termo: Cartografia profunda
      def: Representação de um lugar que junta camadas de testemunhos, imagens e histórias, além da geometria.
    seminario:
    - Classifica cinco topónimos de um texto teu como visitados, recordados, imaginados ou apenas nomeados. Que casos resistem?
    - O que ganharia e o que perderia a visualização indutiva se fosse automatizada?
    - Que lugares do teu tema nunca aparecem em mapas oficiais? Como os documentarias?
    leituras:
    - pleiades
  sig-historico:
    seccoes:
    - tipo: historia
      titulo: Atlas que se podem interrogar
      md: |
        Os primeiros sistemas de informação geográfica, nos anos 1960, serviam inventários florestais e recenseamentos. A versão histórica apareceu trinta anos depois, quando equipas nacionais reconstituíram as fronteiras administrativas que mudavam entre censos, com o objetivo de comparar o comparável. @gregory2007 sistematizaram o método, e a coletânea de @knowles2008 mostrou o que se podia perguntar de novo: o que via um general no campo de batalha, que terras foram abandonadas por causa da seca.

        O passo conceptual fora dado antes. @hagerstrand1970 propôs pensar as pessoas como **trajetórias** no espaço e no tempo, com limites físicos: só se pode estar num sítio de cada vez, e o transporte define o que é alcançável num dia.
    - tipo: teoria
      titulo: Espaço, tempo e atributo
      md: |
        Um dado geográfico tem três componentes: onde, quando e o quê. Os sistemas correntes foram feitos para fixar o tempo e variar o espaço, e a história precisa das três a mover-se.

        @plewe2002 mostra que a incerteza histórica surge em etapas distintas: na **conceptualização** (o que é uma vila?), na **medição** original, na transmissão da fonte e na digitalização. Tratar tudo como erro posicional esconde as mais importantes. Um limite medieval pode ser impreciso porque a fonte se perdeu ou porque o limite **era** impreciso para quem lá vivia.

        A sobreposição de camadas é o gesto característico, e a sua força retórica exige cuidado. Duas camadas que coincidem no ecrã podem vir de séculos diferentes e de escalas incompatíveis.
    - tipo: metodo
      titulo: Construir uma camada histórica
      md: |
        1. **Escolhe a unidade** (freguesia, concelho, lugar) e documenta como mudou.
        2. **Fixa um identificador** estável para cada unidade e período.
        3. **Regista intervalos de validade,** com início e fim, e o grau de certeza.
        4. **Escreve metadados** de escala, fonte, projeção e método de digitalização.
        5. **Faz as junções por identificador** e nunca só pelo nome.
        6. **Verifica o que não casou** e porquê.
        7. **Trata datas vagas** como intervalos. A análise aorística reparte o peso de um facto pelos períodos em que pode ter ocorrido [@ratcliffe2000].
        8. **Publica a camada** com licença e versão.
    - tipo: debate
      titulo: O mapa resolve ou decide?
      md: |
        Uma crítica corrente é que o SIG histórico responde bem a perguntas sobre população, transportes e território, para as quais há dados regulares, e deixa na sombra o que não deixou medidas. É a crítica do quantitativismo com coordenadas.

        Outra discussão diz respeito à autoridade do resultado. Reconstituir fronteiras obriga a escolher entre fontes contraditórias, e a linha contínua no mapa apaga a disputa. Há quem proponha linhas difusas, versões paralelas ou notas em cada segmento. A solução mais aceite é prática: cada geometria tem **fonte e grau de confiança** consultáveis, e o mapa publicado liga a eles.
    - tipo: caso
      titulo: Comboios e população em Portugal
      md: |
        @silveira2011 construíram um SIG com os concelhos portugueses, a rede ferroviária e os recenseamentos para estudar a relação entre caminho de ferro e distribuição da população, entre 1801 e 1930. Compararam o crescimento dos territórios servidos e não servidos por linhas e estações.

        O resultado contraria duas narrativas simples. O comboio não criou de raiz a concentração no litoral, que já vinha de trás, e a sua chegada não garantiu o crescimento do interior. Acompanhou e reforçou tendências existentes, com efeitos mais visíveis em torno de Lisboa e do Porto. Só a reconstituição das áreas dos concelhos ao longo do século tornou legítima a comparação.
    - tipo: tendencias
      titulo: Holocausto, escalas e colaboração
      md: |
        @knowles2014 mostram o que se ganha ao mudar de escala. Um mesmo livro trata a rede de campos no continente, as detenções numa cidade italiana, a construção de Auschwitz e as marchas da morte. Cada escala exigiu métodos diferentes e revelou decisões que as outras não mostram.

        Do lado técnico, há três tendências: software livre maduro com boa documentação [@qgis]; camadas históricas partilhadas entre projetos; e extração automática de elementos de mapas digitalizados. O estrangulamento deslocou-se. O difícil já não é desenhar a camada, é **documentar** como foi feita para que outra pessoa a possa usar.
    codigo:
      titulo: Quantos lugares existiam em 1150?
      md: |
        O CSV indica séculos, não anos. Em vez de escolher um meio-termo, trata cada fundação como um intervalo, reparte a probabilidade e sorteia histórias possíveis.
      code: |
        import csv, random
        from statistics import quantiles

        with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
            lugares = [(l["nome"], int(l["seculo_fundacao"])) for l in csv.DictReader(f)]

        def intervalo(seculo):
            return (seculo - 1) * 100 + 1, seculo * 100

        def prob_existia(seculo, ano):
            """Probabilidade de já existir, se qualquer ano do século for igualmente provável."""
            a, b = intervalo(seculo)
            return min(1, max(0, (ano - a + 1) / (b - a + 1)))

        random.seed(2026)
        print("ano   esperado  90% das histórias possíveis   só com o século")
        for ano in (1000, 1100, 1150, 1200, 1250, 1300, 1450):
            esperado = sum(prob_existia(s, ano) for _, s in lugares)
            historias = []
            for _ in range(2000):
                historias.append(sum(random.randint(*intervalo(s)) <= ano for _, s in lugares))
            q = quantiles(historias, n=20)
            grosseiro = sum(s <= (ano - 1) // 100 + 1 for _, s in lugares)
            print(f"{ano}   {esperado:>6.1f}   entre {q[0]:.0f} e {q[18]:.0f}{'':<20}{grosseiro}")

        duvidosos = [(n, prob_existia(s, 1150)) for n, s in lugares if 0 < prob_existia(s, 1150) < 1]
        print("\\nEm 1150, por decidir:", ", ".join(f"{n} ({p:.0%})" for n, p in duvidosos))
    ficha:
      fundamentos: Geografia histórica, ciência da informação geográfica e geografia do tempo. Trata espaço, tempo e atributo como dimensões de um mesmo facto, cada uma com a sua incerteza.
      objetivos: Reconstituir geografias passadas, comparar territórios ao longo do tempo e integrar fontes através da localização.
      pressupostos:
      - Unidades espaciais identificáveis e datáveis
      - Fontes com escala conhecida
      - Junções por identificador
      - Incerteza registada por elemento
      procedimento:
      - Inventariar fontes cartográficas e textuais
      - Definir unidades e períodos
      - Digitalizar geometrias
      - Atribuir identificadores e validade
      - Juntar atributos
      - Analisar
      - Documentar e publicar
      ferramentas: QGIS, PostGIS, GeoPandas; atlas e infraestruturas nacionais de cartografia histórica.
      vantagens:
      - Integra fontes que nada mais tinha em comum
      - Permite comparar apesar das mudanças administrativas
      - Reutilizável por outros projetos
      limites:
      - Muito trabalho antes do primeiro resultado
      - Favorece Estados que mediram
      - Fronteiras nítidas para realidades difusas
      escolher: Quando a comparação no tempo depende do território e há fontes sistemáticas. Para poucos lugares, um gazetteer e um mapa simples chegam.
      avaliar:
      - Metadados completos
      - Percentagem de junções falhadas e explicação
      - Sensibilidade a limites alternativos
      - Reutilização por terceiros
    termos:
    - termo: Camada
      def: Conjunto de elementos geográficos do mesmo tipo, com os seus atributos.
    - termo: Junção espacial
      def: Ligação de dados com base na localização, como pontos dentro de um polígono.
    - termo: Análise aorística
      def: Distribuição de um facto de data incerta pelos intervalos em que pode ter ocorrido [@ratcliffe2000].
    - termo: Intervalo de validade
      def: Período em que uma geometria ou um atributo foi verdadeiro.
    - termo: Geografia do tempo
      def: Perspetiva que estuda percursos de pessoas com limites de espaço e tempo [@hagerstrand1970].
    seminario:
    - Para a tua região, que mudanças administrativas invalidam uma comparação entre 1801 e 1930?
    - Um limite impreciso na época e uma fonte perdida exigem símbolos diferentes. Desenha-os.
    - Que hipótese rival à do caminho de ferro testarias com os mesmos dados?
    leituras:
    - gregory2007
  analise-espacial:
    seccoes:
    - tipo: historia
      titulo: Um mapa, uma bomba de água e um mito
      md: |
        Em 1854, John Snow investigou um surto de cólera em Londres e defendeu que a doença se transmitia pela água [@snow1855]. A versão popular diz que descobriu a causa ao olhar para um mapa. @mcleod2000 desmonta o mito: Snow tinha a teoria antes, o mapa foi feito depois para apresentar o argumento, e a prova veio sobretudo do inquérito porta a porta.

        A disciplina formalizou-se mais tarde. @moran1950 propôs um índice para medir se valores próximos no espaço se parecem, e @tobler1970 formulou, quase de passagem, a frase que ficou como primeira lei da geografia: tudo se relaciona com tudo, mas o que está perto relaciona-se mais.
    - tipo: teoria
      titulo: Dependência espacial
      md: |
        Dados no espaço violam o pressuposto da independência. Se a freguesia vizinha teve muitos casos, a tua provavelmente também teve, e contar as duas como observações separadas exagera a certeza.

        Há dois problemas clássicos de agregação. O primeiro é o da **unidade de área modificável** [@openshaw1984]: mudando os limites ou o tamanho das zonas, mudam as correlações, às vezes de sinal. O segundo é a **falácia ecológica**. @robinson1950 mostrou que, nos Estados Unidos de 1930, os Estados com mais imigrantes tinham menos analfabetismo, embora os imigrantes fossem, individualmente, mais analfabetos: tinham ido viver para onde havia escolas.

        A própria **distância** é uma escolha teórica. Quilómetros em linha reta, dias de viagem, custo de transporte ou número de fronteiras produzem geografias diferentes.
    - tipo: metodo
      titulo: Da medida à explicação
      md: |
        1. **Transforma contagens em taxas,** e lembra-te de que as taxas de povoações pequenas são instáveis.
        2. **Escolhe a distância** que corresponde ao mecanismo.
        3. **Define vizinhança** (distância, contiguidade, *k* mais próximos) e testa alternativas.
        4. **Mede a autocorrelação global** com o índice de Moran e um teste por permutação.
        5. **Localiza agrupamentos** com indicadores locais [@anselin1995], com cuidado nas comparações múltiplas.
        6. **Repete com outras unidades** de área.
        7. **Procura a explicação** em variáveis com distribuição espacial própria: rios, estradas, mercados.
    - tipo: debate
      titulo: O passado que persiste ou o ruído que coincide?
      md: |
        Uma vasta literatura em economia relaciona acontecimentos remotos com diferenças atuais entre regiões. @conley2025 reexaminaram dezenas desses estudos e mostraram que muitos dos seus resultados se obteriam também com **ruído espacial** gerado ao acaso. Duas superfícies suaves e independentes parecem correlacionadas, tal como as séries de Yule no tempo.

        A discussão não invalida a persistência histórica. Muda o padrão de prova: é preciso simular dados com a mesma estrutura espacial, tratar a tendência geográfica de grande escala e apresentar o mecanismo com fontes. Para um estudo com vinte povoações, como o desta lição, o aviso é ainda mais severo.
    - tipo: caso
      titulo: O mundo romano medido em dias
      md: |
        @scheidel2014 e a sua equipa em Stanford modelaram a rede de transportes do Império Romano, com estradas, rios e rotas marítimas, custos por tipo de carga, ventos e estação do ano. O modelo permite calcular quanto tempo e quanto dinheiro custava ir de um ponto a outro.

        O mapa deforma-se quando a distância passa a ser custo. Para mercadorias pesadas, o litoral do Mediterrâneo fica próximo de Roma, e regiões interiores a poucos dias de cavalo ficam muito longe. A consequência historiográfica é clara: a coesão do império seguia o mar, e o centro político não coincidia com o centro da rede. Os custos provêm de fontes escassas, e o modelo pede para ser usado de forma comparativa.
    - tipo: tendencias
      titulo: Ciência de dados geográficos
      md: |
        O manual aberto de @rey2023 mostra a integração em curso: a análise espacial deixou de ser um programa à parte e passou a escrever-se nos mesmos cadernos que o resto da estatística. Ganha-se reprodutibilidade, porque cada escolha de vizinhança fica no código.

        Outra linha usa dados de mobilidade de telemóveis para observar deslocações quase em tempo real. É a realização do programa de Hägerstrand com um problema que ele não tinha: quatro pontos no espaço e no tempo chegam, em muitos casos, para identificar uma pessoa. A pergunta sobre que distância interessa junta-se agora à pergunta sobre quem é seguido.
    codigo:
      titulo: A epidemia está agrupada no espaço?
      md: |
        Índice de Moran para a taxa de casos de 1599, com teste por permutação e três definições de vizinhança. Se a conclusão mudasse com a definição, teria de ser relatada assim.
      code: |
        import csv, random
        from math import radians, sin, cos, asin, sqrt

        with open("dados/epidemia_1599.csv", encoding="utf-8") as f:
            d = [(l["lugar"], float(l["latitude"]), float(l["longitude"]), 1000 * int(l["casos"]) / int(l["populacao"])) for l in csv.DictReader(f)]
        n = len(d)

        def km(a, b):
            la1, lo1, la2, lo2 = map(radians, (a[1], a[2], b[1], b[2]))
            h = sin((la2 - la1) / 2) ** 2 + cos(la1) * cos(la2) * sin((lo2 - lo1) / 2) ** 2
            return 2 * 6371 * asin(sqrt(h))

        DIST = [[km(a, b) for b in d] for a in d]
        def pesos(tipo):
            if tipo == "4 mais próximos":
                return [[1 if 0 < sorted(l).index(l[j]) <= 4 else 0 for j in range(n)] for l in DIST]
            if tipo == "até 50 km":
                return [[1 if 0 < x <= 50 else 0 for x in l] for l in DIST]
            return [[1 / x if x else 0 for x in l] for l in DIST]        # inverso da distância

        def moran(valores, w):
            m = sum(valores) / n
            z = [v - m for v in valores]
            num = sum(w[i][j] * z[i] * z[j] for i in range(n) for j in range(n))
            return n / sum(map(sum, w)) * num / sum(v * v for v in z)

        random.seed(2026)
        taxas = [x[3] for x in d]
        print(f"Valor esperado sem agrupamento: {-1 / (n - 1):.2f}")
        for tipo in ("4 mais próximos", "até 50 km", "inverso da distância"):
            w = pesos(tipo)
            obs = moran(taxas, w)
            p = sum(moran(random.sample(taxas, n), w) >= obs for _ in range(499))
            print(f"{tipo:<22} I = {obs:+.2f}   p = {(p + 1) / 500:.3f}")
    ficha:
      fundamentos: Geografia quantitativa e estatística espacial. Assume que a proximidade estrutura os fenómenos e que a dependência entre observações é informação e problema ao mesmo tempo.
      objetivos: Medir padrões, agrupamentos, distâncias e relações no espaço; relacionar fenómenos com a sua localização.
      pressupostos:
      - Localização e unidade de área adequadas ao fenómeno
      - Definição de vizinhança justificada
      - Taxas calculadas sobre populações conhecidas
      - Estacionariedade espacial, ou modelação da sua falta
      procedimento:
      - Preparar taxas
      - Escolher distância e vizinhança
      - Explorar em mapa
      - Medir autocorrelação
      - Localizar agrupamentos
      - Modelar com dependência
      - Testar outras unidades
      - Interpretar mecanismos
      ferramentas: PySAL, GeoPandas, GeoDa, spdep e sf em R, QGIS.
      vantagens:
      - Quantifica o que o mapa sugere
      - Integra a geografia na explicação
      - Deteta violações da independência
      limites:
      - Problema da unidade de área
      - Falácia ecológica
      - Poucos lugares dão pouca potência
      escolher: Quando a pergunta envolve proximidade, difusão ou agrupamento. Para situar lugares num texto, chega a cartografia.
      avaliar:
      - Resultados estáveis com outra vizinhança
      - Teste contra ruído espacial
      - Discussão da unidade de área
      - Mecanismo apoiado em fontes
    termos:
    - termo: Autocorrelação espacial
      def: Semelhança (ou diferença) sistemática entre valores de lugares próximos.
    - termo: Índice de Moran
      def: Medida global de autocorrelação espacial [@moran1950].
    - termo: Unidade de área modificável
      def: Problema em que os resultados dependem da forma e do tamanho das zonas usadas.
    - termo: Falácia ecológica
      def: Inferência indevida de comportamentos individuais a partir de dados agregados [@robinson1950].
    - termo: Distância de custo
      def: Distância medida em tempo, dinheiro ou esforço, e não em quilómetros.
    seminario:
    - Que distância usarias para estudar a difusão de uma epidemia em 1599, e com que fontes a estimarias?
    - Reescreve o argumento de Snow sem o mapa. O que se perde?
    - Dá um exemplo de falácia ecológica num artigo de jornal sobre resultados eleitorais.
    leituras:
    - rey2023
  georreferenciacao:
    seccoes:
    - tipo: historia
      titulo: A exatidão como ideologia
      md: |
        Comparar mapas antigos com a superfície terrestre é uma prática do século XIX, quando se media o "progresso" da cartografia pela diminuição dos erros. @harley1989 criticou esse critério: um mapa medieval que põe Jerusalém no centro não falha uma medição, afirma uma ordem do mundo.

        O interesse regressou com outra intenção. As deformações são hoje lidas como **vestígios** do modo de fazer: que instrumentos, que cópias, que projeção implícita. @tobler1994 deu a base estatística com a regressão bidimensional, que ajusta um conjunto de pontos a outro e analisa o que sobra.
    - tipo: teoria
      titulo: O que faz uma transformação
      md: |
        Georreferenciar é encontrar uma função que leva cada píxel a uma coordenada. A **transformação afim**, com seis parâmetros, permite mover, rodar, mudar a escala e inclinar; mantém retas e paralelas. Os polinómios de grau superior dobram a folha. Os *splines* passam exatamente por todos os pontos de controlo.

        Aqui há uma armadilha estatística. Quanto mais flexível é a função, menor é o erro **nos pontos usados**, e isso nada diz sobre o resto do mapa. Com três pontos, uma transformação afim dá erro zero por construção.

        A outra camada é a **projeção**. A Terra não se desenrola sem deformação, e cada projeção conserva umas propriedades e sacrifica outras [@snyder1987]. Ajustar um mapa antigo a latitude e longitude tratadas como quadrícula é já escolher uma projeção.
    - tipo: metodo
      titulo: Pontos, resíduos, decisão
      md: |
        1. **Investiga o mapa:** autoria, data, escala, finalidade, projeção declarada.
        2. **Escolhe pontos estáveis:** igrejas, pontes, cruzamentos. Evita fozes de rios e linhas de costa que mudaram.
        3. **Distribui-os** por toda a folha, incluindo os cantos.
        4. **Usa mais pontos do que o mínimo,** para teres resíduos.
        5. **Começa pela transformação mais simples** e só complica com razão histórica.
        6. **Valida com pontos que não usaste.**
        7. **Cartografa os resíduos.** Se apontam todos na mesma direção, há informação histórica.
        8. **Publica pontos, método e erro** com a imagem.

        A documentação do QGIS descreve cada opção [@qgis].
    - tipo: debate
      titulo: Corrigir ou compreender?
      md: |
        Deformar a imagem de um mapa de 1600 para o sobrepor à cartografia atual é cómodo e apaga o objeto. A leitura cartométrica faz o contrário: deixa o mapa como é e desenha **sobre ele** a grelha deformada. @jenny2011 desenvolveram ferramentas e formas de representação para isso, com grelhas de distorção, isolinhas de escala e vetores de deslocamento.

        Há uma questão prévia que a técnica não resolve. Nem todos os mapas têm geometria métrica. Um itinerário, uma carta de propaganda ou um mapa de termas numa brochura representam sequência, importância ou desejo. Georreferenciá-los produz números sem significado.
    - tipo: caso
      titulo: As cartas náuticas portuguesas
      md: |
        Na sua tese na Universidade Nova de Lisboa, @gaspar2010 usou análise cartométrica e modelação para explicar a geometria das cartas náuticas, das mediterrânicas às atlânticas. Simulou a construção de uma carta a partir de rumos de agulha e distâncias estimadas, com a declinação magnética da época, e comparou o resultado com as cartas que se conservam.

        As deformações das cartas, que durante muito tempo pareceram erros ou uma projeção desconhecida, resultam em boa medida do próprio **método de navegação**. As cartas registavam direções magnéticas porque era assim que se navegava, e funcionavam. A geometria deixou de ser um defeito e passou a ser uma fonte para a história da ciência náutica.
    - tipo: tendencias
      titulo: Multidões, IIIF e visão por computador
      md: |
        A British Library e outras bibliotecas abriram a georreferenciação ao público e verificaram que voluntários completavam milhares de folhas com boa qualidade [@fleet2012]. A geração seguinte de ferramentas trabalha diretamente sobre imagens servidas pelas bibliotecas segundo normas abertas, sem as copiar, e guarda os pontos como anotações partilháveis [@allmaps].

        A automatização avança por outro lado: deteção de símbolos, linhas e texto em mapas digitalizados, com três décadas de investigação resumidas por @chiang2014. O reconhecimento de topónimos permite sugerir pontos de controlo sem intervenção. A decisão sobre **que tipo de objeto é este mapa** continua por automatizar.
    codigo:
      titulo: O erro que interessa é o dos pontos que não usaste
      md: |
        Ajusta a transformação afim e mede dois erros: nos pontos usados e em cada ponto deixado de fora. A direção dos resíduos mostra se há padrão.
      code: |
        import csv
        import numpy as np

        with open("dados/pontos_controlo.csv", encoding="utf-8") as f:
            pontos = list(csv.DictReader(f))
        px = np.array([[float(p["px_x"]), float(p["px_y"]), 1] for p in pontos])
        geo = np.array([[float(p["longitude"]), float(p["latitude"])] for p in pontos])

        def ajustar(indices):
            coef, *_ = np.linalg.lstsq(px[indices], geo[indices], rcond=None)
            return coef

        def em_km(dif, lat):
            return dif * np.array([111.32 * np.cos(np.radians(lat)), 110.95])

        todos = list(range(len(pontos)))
        coef = ajustar(todos)
        usados, fora = [], []
        print("ponto               dentro      deixado de fora (km e direção)")
        for i in todos:
            r1 = em_km(px[i] @ coef - geo[i], geo[i, 1])
            c = ajustar([j for j in todos if j != i])
            r2 = em_km(px[i] @ c - geo[i], geo[i, 1])
            usados.append(np.hypot(*r1))
            fora.append(np.hypot(*r2))
            direcao = ("N" if r2[1] > 0 else "S") + ("E" if r2[0] > 0 else "O")
            print(f"{pontos[i]['lugar']:<18} {usados[-1]:>6.2f}      {fora[-1]:>6.2f}  {direcao}")
        rms = lambda e: float(np.sqrt(np.mean(np.square(e))))
        print(f"\\nErro médio quadrático: {rms(usados):.2f} km nos pontos usados, {rms(fora):.2f} km fora")
        print("Com só três pontos, o erro nos pontos usados seria", round(abs(float(np.abs(px[:3] @ ajustar([0, 1, 2]) - geo[:3]).max())), 6))
    ficha:
      fundamentos: Geometria das transformações, geodesia e história da cartografia. O mapa antigo é simultaneamente uma representação do território e um documento sobre quem o fez.
      objetivos: Situar mapas, plantas e fotografias aéreas em coordenadas; medir e interpretar deformações; extrair dados de cartografia antiga.
      pressupostos:
      - O mapa tem intenção métrica
      - Existem pontos identificáveis e estáveis
      - A transformação corresponde ao tipo de deformação
      - A folha não encolheu de forma irregular, ou isso é tratado
      procedimento:
      - Estudar o documento
      - Marcar pontos distribuídos
      - Ajustar a transformação mais simples
      - Validar com pontos reservados
      - Analisar resíduos
      - Decidir entre deformar a imagem ou a grelha
      - Publicar pontos e erro
      ferramentas: QGIS Georeferencer, Allmaps, MapAnalyst, Map Warper.
      vantagens:
      - Permite comparar épocas
      - Torna mensuráveis hipóteses sobre a construção do mapa
      - Integra acervos cartográficos com outros dados
      limites:
      - Transformações flexíveis escondem erros
      - Inadequada a mapas não métricos
      - Depende da qualidade da digitalização
      escolher: Quando se quer extrair posições ou estudar a geometria. Para analisar decoração, toponímia ou discurso, usa o mapa sem o deformar.
      avaliar:
      - Erro em pontos de validação
      - Distribuição dos pontos
      - Padrão espacial dos resíduos
      - Pontos de controlo publicados
    termos:
    - termo: Ponto de controlo
      def: Local identificável na imagem e no terreno, com coordenadas nos dois sistemas.
    - termo: Transformação afim
      def: Transformação linear de seis parâmetros que conserva o paralelismo.
    - termo: Resíduo
      def: Diferença entre a posição calculada e a conhecida.
    - termo: Cartometria
      def: Medição e análise das propriedades geométricas dos mapas.
    - termo: Projeção cartográfica
      def: Regra que passa a superfície curva da Terra para o plano, com deformações inevitáveis.
    seminario:
    - Os resíduos de um mapa apontam todos para leste. Formula três explicações históricas.
    - Escolhe um mapa que não deva ser georreferenciado e explica porquê a um colega que insiste em fazê-lo.
    - O que mudou quando as deformações das cartas náuticas passaram de erro a vestígio?
    leituras:
    - allmaps
  cartografia-digital:
    seccoes:
    - tipo: historia
      titulo: Do atlas ao ecrã que responde
      md: |
        A cartografia temática desenvolveu-se no século XIX com epidemias, populações e comércio, e @bertin1967 deu-lhe uma teoria das variáveis visuais. O ecrã acrescentou movimento e interação, e em meados dos anos 2000 os mapas da rede tornaram-se de uso geral, com mosaicos de imagens que se carregam à medida que se navega.

        Em paralelo, a teoria mudou de objeto. @kitchin2007 propuseram deixar de perguntar o que os mapas **são** e estudar o que se **faz** com eles: um mapa está sempre a ser refeito por quem o consulta para resolver um problema. A ideia ajusta-se bem a uma interface em que cada pessoa vê uma escala, um centro e uma camada diferentes.
    - tipo: teoria
      titulo: Escolhas que o leitor não vê
      md: |
        @monmonier2018 resume a tese no título do seu livro: é preciso mentir com mapas, porque representar exige omitir. Três decisões pesam mais do que as outras.

        A **generalização** define o que desaparece quando se afasta a vista. A **classificação** transforma valores contínuos em poucas cores, e o mesmo dado pode parecer homogéneo ou dividido conforme os limites das classes. A **projeção** define áreas e formas. A dos mapas da rede, uma variante da de Mercator, aumenta muito as latitudes altas; é cómoda para navegar e imprópria para comparar áreas [@battersby2014].

        A cor tem regras próprias. @brewer2003 distinguem esquemas sequenciais, divergentes e qualitativos, e propõem combinações testadas para impressão, ecrã e daltonismo.
    - tipo: metodo
      titulo: Um mapa para um público
      md: |
        1. **Define quem o usa,** em que aparelho e para que decisão ou curiosidade.
        2. **Escolhe o fundo** mais discreto que ainda dê referência.
        3. **Decide a representação:** símbolos proporcionais para contagens, manchas de cor só para taxas.
        4. **Compara classificações** e explica a escolhida.
        5. **Limita a interação** ao necessário. A investigação sobre mapas interativos mostra que mais controlos nem sempre ajudam [@roth2013].
        6. **Escreve fichas** com texto, fonte e grau de certeza.
        7. **Oferece uma alternativa:** lista pesquisável, navegação por teclado, descrição.
        8. **Testa com pessoas** e regista onde se perdem.
    - tipo: debate
      titulo: Quem está no mapa e quem o fez
      md: |
        O mapa interativo parece neutro, porque deixa escolher. Só deixa escolher entre camadas que alguém preparou. A pergunta crítica passa a incluir a infraestrutura: de quem são os mosaicos de fundo, que nomes usam em territórios disputados, que dados recolhem sobre quem consulta.

        Há também uma discussão sobre narrativa. @caquard2014 descrevem a relação entre mapas e histórias nos dois sentidos, mapas que contam e histórias sobre como se fizeram, e notam a dificuldade de representar tempo, pontos de vista e emoções. Os formatos que alternam texto e vista cartográfica resolvem parte do problema e impõem um percurso.
    - tipo: caso
      titulo: Os mapas que recusaram empréstimos
      md: |
        Nos anos 1930, uma agência federal norte-americana produziu mapas de mais de duzentas cidades com os bairros classificados de A a D, em cores do verde ao vermelho, segundo o risco para o crédito. A presença de moradores negros ou imigrantes baixava a nota. O projeto @mappinginequality digitalizou-os, georreferenciou-os e juntou-lhes as fichas de avaliação, legíveis a partir de cada polígono.

        O impacto público foi enorme, e a investigação obriga a matizar. @hillier2003 mostrou que muitos bancos já discriminavam antes dos mapas e que a agência concedeu empréstimos em zonas vermelhas. O mapa é prova de um sistema de classificação racial; que tenha sido a causa das desigualdades atuais é uma pergunta diferente, ainda em estudo. Uma boa interface tem de dar acesso às duas coisas.
    - tipo: tendencias
      titulo: Menos dependência, mais acesso
      md: |
        As bibliotecas abertas [@leaflet] e os dados colaborativos permitem fazer mapas sem depender de um fornecedor comercial, com ficheiros únicos que se podem alojar em qualquer servidor. Para a investigação, isso traduz-se em sustentabilidade: um mapa que ainda funcione dentro de dez anos.

        A acessibilidade deixou de ser opcional nas instituições públicas europeias. Um mapa é difícil de tornar acessível, e a exigência tem um efeito útil. Quem escreve a **alternativa textual** descobre depressa se o mapa tinha um argumento.
    codigo:
      titulo: Os mesmos dados, três mapas
      md: |
        Divide as taxas da epidemia em três classes com métodos diferentes. Vê quantas povoações mudam de cor sem que nenhum número tenha mudado.
      code: |
        import csv
        from itertools import combinations
        from humancode import grafico_mapa

        with open("dados/epidemia_1599.csv", encoding="utf-8") as f:
            d = [(l["lugar"], float(l["latitude"]), float(l["longitude"]), 1000 * int(l["casos"]) / int(l["populacao"])) for l in csv.DictReader(f)]
        v = sorted(x[3] for x in d)

        def intervalos_iguais():
            passo = (v[-1] - v[0]) / 3
            return v[0] + passo, v[0] + 2 * passo

        def quantis():
            return v[len(v) // 3], v[2 * len(v) // 3]

        def quebras_naturais():
            """Minimiza a variação dentro das classes, testando todas as divisões."""
            def dispersao(g):
                m = sum(g) / len(g)
                return sum((x - m) ** 2 for x in g)
            i, j = min(combinations(range(1, len(v)), 2), key=lambda c: dispersao(v[:c[0]]) + dispersao(v[c[0]:c[1]]) + dispersao(v[c[1]:]))
            return v[i], v[j]

        classes = {}
        for nome, metodo in [("intervalos iguais", intervalos_iguais), ("quantis", quantis), ("quebras naturais", quebras_naturais)]:
            a, b = metodo()
            classes[nome] = {x[0]: 1 + (x[3] >= a) + (x[3] >= b) for x in d}
            contagem = [list(classes[nome].values()).count(k) for k in (1, 2, 3)]
            print(f"{nome:<18} limites {a:.0f} e {b:.0f} por mil | povoações por classe {contagem}")
            grafico_mapa([(x[2], x[1], x[0], f"classe {classes[nome][x[0]]}") for x in d], titulo=f"Epidemia de 1599, {nome}")

        mudam = [x[0] for x in d if len({c[x[0]] for c in classes.values()}) > 1]
        print(f"\\n{len(mudam)} de {len(d)} povoações mudam de classe:", ", ".join(mudam))
      runtime: python
    ficha:
      fundamentos: Semiologia gráfica, cartografia crítica e desenho de interação. O mapa digital é uma prática situada, refeita por quem o usa, dentro de escolhas feitas por quem o construiu.
      objetivos: Comunicar conhecimento geográfico a públicos, permitir a exploração de coleções localizadas e apoiar a participação.
      pressupostos:
      - Público e dispositivos conhecidos
      - Taxas e contagens distinguidas
      - Fundo e projeção adequados à mensagem
      - Dados com fonte e licença
      procedimento:
      - Definir público e mensagem
      - Preparar dados geográficos
      - Escolher projeção, fundo e símbolos
      - Classificar e escolher cores
      - Programar a interação mínima
      - Escrever legenda e fichas
      - Garantir alternativas
      - Testar e publicar
      ferramentas: Leaflet, MapLibre, QGIS com exportação para a rede, uMap; ColorBrewer para cores.
      vantagens:
      - Acesso imediato e exploração livre
      - Junta texto, imagem e lugar
      - Atualizável
      limites:
      - Projeção da rede enganadora para áreas
      - Dependência de serviços externos
      - Acessibilidade difícil
      escolher: Quando há um público para além da equipa e a localização importa para a compreensão. Para análise, faz mapas simples no caderno.
      avaliar:
      - Tarefas cumpridas por pessoas do público
      - Legenda compreendida
      - Conformidade com critérios de acessibilidade
      - Funcionamento sem serviços pagos
    termos:
    - termo: Coropleto
      def: Mapa em que cada área é colorida segundo o valor de uma taxa.
    - termo: Quebras naturais
      def: Classificação que minimiza a variação dentro das classes.
    - termo: Web Mercator
      def: Projeção usada na maioria dos mapas da rede, que exagera as áreas afastadas do equador.
    - termo: Mosaico (tile)
      def: Pequena parte de um mapa carregada consoante a zona e a ampliação.
    - termo: Generalização
      def: Simplificação dos elementos de um mapa em função da escala.
    seminario:
    - Escreve a alternativa textual do teu mapa em cem palavras. Que argumento ficou?
    - Que nota de contexto acrescentarias a um mapa de classificação racial antes de o publicar?
    - Compara três classificações do mesmo dado e diz qual escolherias para um jornal. Porquê?
    leituras:
    - wcag22
`;export{e as default};