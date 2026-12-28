var e=`course: redes-estrutura-social
lessons:
  centralidades:
    seccoes:
    - tipo: historia
      titulo: A mesa redonda e a cruz
      md: |
        No fim dos anos 1940, no MIT, @bavelas1950 sentou pessoas em cubículos ligados por ranhuras onde passavam papéis e deu-lhes problemas para resolver. Mudou só o desenho dos canais: círculo, cadeia, estrela. Nas estruturas centralizadas, os grupos chegavam mais depressa à resposta e quem estava no centro era visto como líder; no círculo, as pessoas ficavam mais satisfeitas.

        A importância passou a ser uma propriedade da **posição**. Trinta anos depois havia tantas medidas de centralidade que @freeman1978 as arrumou em três famílias, segundo a intuição de cada uma: atividade, controlo e independência. Ainda hoje se ensinam por essa ordem.
    - tipo: teoria
      titulo: Uma medida é uma teoria do fluxo
      md: |
        @borgatti2006 mostraram que quase todas as medidas se podem descrever por três escolhas: que **percursos** se contam (de qualquer comprimento, os mais curtos, os que não repetem), que **propriedade** deles se mede (quantidade ou comprimento) e se interessa o papel de início ou de passagem.

        A consequência é teórica. A intermediação por caminhos mais curtos supõe que a informação conhece a rota ótima, o que serve para encomendas e mal para boatos [@borgatti2005]. A centralidade de valor próprio supõe influência que se repete: conta quem está ligado a quem conta. @bonacich1987 acrescentou uma reviravolta. Em redes de troca, estar ligado a pessoas **poderosas** pode enfraquecer, porque elas têm alternativas.
    - tipo: metodo
      titulo: Escolher antes de calcular
      md: |
        1. **Diz o que circula** na rede (dinheiro, notícias, doença, prestígio) e como.
        2. **Escolhe a medida** que corresponde a esse fluxo e escreve a justificação.
        3. **Respeita direção e peso;** um seguidor não é um seguido.
        4. **Verifica a ligação:** a proximidade só se compara dentro da mesma componente.
        5. **Avalia a robustez** com remoção aleatória de nós e laços.
        6. **Interpreta posições, e não números:** diferenças na terceira casa decimal não significam nada.
        7. **Compara com um dado externo** que indique importância por outra via.
        8. **Volta às pessoas** ou aos documentos dos casos principais.
    - tipo: debate
      titulo: Precisamos de um índice?
      md: |
        Com dezenas de medidas à disposição, é fácil encontrar uma que ponha em primeiro quem se esperava. @schochd2018 propõe sair do problema. Em muitas redes, há pares de nós em que um domina o outro para **qualquer** medida razoável, porque a vizinhança de um contém a do outro. A ordem parcial assim obtida é segura, e só o resto depende da medida.

        A outra fragilidade vem dos dados. @costenbader2003 simularam a perda de respostas em redes conhecidas e mostraram que algumas medidas, como o grau de entrada, resistem bem, e que outras se degradam depressa. Numa rede histórica, em que o que falta não falta ao acaso, a prudência tem de ser maior.
    - tipo: caso
      titulo: Por quem começar numa aldeia?
      md: |
        Uma instituição de microcrédito entrava em aldeias do sul da Índia e apresentava o programa a algumas pessoas, escolhidas pelo papel social, como professores e comerciantes. @banerjee2013 tinham mapeado antes as relações entre famílias: quem empresta arroz a quem, quem visita quem, quem reza com quem.

        Em 43 aldeias, a adesão final variou muito e relacionou-se com a posição das primeiras pessoas informadas, medida por um índice que segue a passagem da informação durante um número limitado de conversas. Quem não aderiu também contou: transmitiu menos, mas foi responsável por cerca de um terço das adesões. A medida foi construída **a partir** da teoria da difusão, e funcionou melhor do que o simples grau.
    - tipo: tendencias
      titulo: Perguntar às pessoas
      md: |
        Mapear uma rede é caro. Uma linha de investigação recente pergunta diretamente quem seria a melhor pessoa para espalhar uma notícia, e as respostas identificam bem as posições centrais, sem desenhar grafo nenhum. O conhecimento local volta a ser fonte.

        Noutra direção, em redes sociais digitais a centralidade é em parte produzida pelo algoritmo que ordena as mensagens. Medir quem é central deixa de separar mérito, posição e amplificação. O curso de @menczer2020 trata a questão com dados e código, e é um bom passo seguinte.
    codigo:
      titulo: Quanto falta para a ordem se desfazer?
      md: |
        Retira ao acaso 10%, 20% e 40% dos laços e vê se as contas mais centrais continuam a sê-lo. As medidas não são igualmente frágeis.
      code: |
        import random
        import networkx as nx
        import pandas as pd

        lig = pd.read_csv("dados/praca_seguidores.csv")
        D = nx.from_pandas_edgelist(lig, "seguidor", "seguida", create_using=nx.DiGraph)

        medidas = {
            "seguidores (grau de entrada)": lambda G: dict(G.in_degree()),
            "proximidade": lambda G: nx.closeness_centrality(G.to_undirected()),
            "intermediação": lambda G: nx.betweenness_centrality(G.to_undirected()),
            "valor próprio": lambda G: nx.eigenvector_centrality(G.to_undirected(), max_iter=2000),
        }
        def primeiras(G, f, k=8):
            c = f(G)
            return set(sorted(c, key=lambda n: (-c[n], n))[:k])

        base = {m: primeiras(D, f) for m, f in medidas.items()}
        print("Em todas as medidas:", sorted(set.intersection(*base.values())))
        print("Só numa:", {m: sorted(b - set.union(*(o for k, o in base.items() if k != m))) for m, b in base.items()})

        random.seed(2026)
        print(f"\\n{'das 8 primeiras, quantas ficam':<32}" + "".join(f"−{p:.0%}   ".rjust(9) for p in (.1, .2, .4)))
        arestas = list(D.edges())
        for m, f in medidas.items():
            linha = []
            for p in (.1, .2, .4):
                iguais = []
                for _ in range(25):
                    G = nx.DiGraph()
                    G.add_nodes_from(D)
                    G.add_edges_from(random.sample(arestas, round(len(arestas) * (1 - p))))
                    maior = G.subgraph(max(nx.weakly_connected_components(G), key=len))
                    iguais.append(len(primeiras(maior, f) & base[m]))
                linha.append(sum(iguais) / len(iguais))
            print(f"{m:<32}" + "".join(f"{x:>7.1f}  " for x in linha))
    ficha:
      fundamentos: Teoria dos grafos e psicologia social dos pequenos grupos. A importância de um ator depende da sua posição num processo de circulação.
      objetivos: Identificar posições influentes, vulneráveis ou de controlo numa rede.
      pressupostos:
      - Tipo de fluxo conhecido
      - Rede razoavelmente completa
      - Direção e peso com sentido
      - Medida escolhida antes de ver resultados
      procedimento:
      - Definir o fluxo
      - Escolher a medida
      - Calcular por componente
      - Testar robustez
      - Comparar com critério externo
      - Examinar os casos
      - Relatar posições e incerteza
      ferramentas: networkx, igraph, Gephi; pacote netrankr em R para ordens parciais.
      vantagens:
      - Resume a estrutura em perguntas simples
      - Comparável entre casos da mesma rede
      - Bem estudada
      limites:
      - Muitas medidas, fáceis de escolher a gosto
      - Frágil a dados em falta
      - Não prova influência
      escolher: Quando importa a posição individual. Para a forma global da rede, usa centralização, comunidades ou modelos.
      avaliar:
      - Justificação do fluxo
      - Estabilidade com remoções
      - Coerência com fontes externas
      - Diferenças pequenas não interpretadas
    termos:
    - termo: Grau
      def: Número de laços de um nó; em redes dirigidas, distingue-se entrada e saída.
    - termo: Intermediação
      def: Frequência com que um nó está nos caminhos mais curtos entre outros.
    - termo: Valor próprio
      def: Centralidade em que contam mais as ligações a nós centrais.
    - termo: Domínio de vizinhança
      def: Relação em que os contactos de um nó incluem todos os de outro [@schochd2018].
    - termo: Componente
      def: Parte de uma rede em que todos os nós estão ligados por algum caminho.
    seminario:
    - Que medida escolherias para estudar a propagação de um boato, de uma dívida e de uma receita?
    - Um arquivo perdeu as cartas recebidas e guardou as enviadas. Que centralidades ainda podes calcular?
    - Dá um exemplo em que estar ligado a poderosos enfraquece.
    leituras:
    - freeman1978
  fecho-intermediacao:
    seccoes:
    - tipo: historia
      titulo: Dois elogios opostos ao capital social
      md: |
        @granovetter1973 mostrou que se arranja trabalho mais por conhecidos do que por amigos, porque os amigos sabem o que nós já sabemos. @burt1992 generalizou: a vantagem está em ligar grupos que não se falam, os **buracos estruturais**. Quem lá está recebe informação variada, mais cedo, e pode controlá-la. Numa grande empresa de eletrónica, os gestores com contactos em grupos separados tinham mais ideias avaliadas como boas [@burt2004].

        @coleman1988 tinha defendido o contrário a partir da escola e do comércio de diamantes: a força está no **fecho**. Quando os pais se conhecem entre si, as regras cumprem-se e a confiança circula. A controvérsia organizou um campo inteiro. @portes1998 pediu que não se confundisse o recurso com os seus efeitos e lembrou o lado escuro do fecho: exclusão, controlo, conformismo.
    - tipo: teoria
      titulo: Porque se fecham os triângulos
      md: |
        Se A conhece B e C, é provável que B e C se venham a conhecer: há ocasiões, confiança partilhada e desconforto em mantê-los separados. O fecho dos triângulos é um dos padrões mais regulares das redes sociais. A consequência lógica é que uma **ponte** entre grupos dificilmente é um laço forte, e daí a tese de Granovetter.

        A intermediação não é uma só. @gould1989 distinguem papéis conforme os grupos a que pertencem as três pessoas: o **coordenador** liga gente do seu grupo; o **porteiro** deixa entrar; o **representante** leva para fora; o **consultor** liga dois de um grupo a que não pertence; o **elo** liga três grupos diferentes. O mesmo número de intermediações pode esconder posições políticas opostas.
    - tipo: metodo
      titulo: Medir posições intermédias
      md: |
        1. **Decide o que conta como laço** e se tem força e direção.
        2. **Calcula o agrupamento** local e compara-o com o de uma rede aleatória equivalente.
        3. **Mede a restrição:** quanto do teu tempo está investido em pessoas que já se conhecem?
        4. **Se há grupos conhecidos,** conta os papéis de intermediação.
        5. **Procura as pontes** e retira-as: o que se separa?
        6. **Observa ao longo do tempo:** as posições de intermediação duram pouco.
        7. **Pergunta quem ganha.** A mesma posição pode ser vantagem ou desgaste.
        8. **Confirma com relatos** de quem lá está.
    - tipo: debate
      titulo: Diversidade ou largura de banda?
      md: |
        @aral2011 encontraram uma tensão que a teoria dos laços fracos esquecia. Contactos distantes trazem novidade, mas fala-se pouco com eles; contactos próximos repetem mais e falam **muito**. Ao analisar as mensagens de uma empresa, verificaram que a quantidade de informação nova por unidade de tempo podia ser maior nos laços fortes, sobretudo em ambientes que mudam depressa.

        @stovel2012 acrescentam a fragilidade da posição. Quem intermedeia é visto com desconfiança dos dois lados, e tende a ser substituído, a cobrar pelo serviço ou a deixar que os grupos se liguem diretamente. Muitas sociedades criam instituições (agentes, notários, casamenteiras) para estabilizar o papel.
    - tipo: caso
      titulo: A experiência com vinte milhões de pessoas
      md: |
        A tese de 1973 baseava-se em entrevistas. Durante cinco anos, a rede profissional LinkedIn testou versões do algoritmo que sugere contactos, e algumas pessoas receberam ao acaso mais sugestões de laços fracos. @rajkumar2022 usaram essas experiências, com mais de vinte milhões de pessoas, para estimar o efeito **causal** na mudança de emprego.

        Os laços fracos ajudam mais do que os fortes, e a relação tem a forma de um U invertido: os mais úteis são os moderadamente fracos, com alguns contactos em comum. O efeito é maior nos setores mais digitais. O estudo levantou críticas éticas, porque ninguém soube que participava numa experiência com consequências para a sua carreira.
    - tipo: tendencias
      titulo: Ligações entre classes
      md: |
        @chetty2022 usaram dezenas de milhares de milhões de amizades numa rede social para medir três formas de capital social em cada localidade norte-americana: ligação entre classes, coesão e participação cívica. Só a primeira, a proporção de amigos ricos entre as pessoas de menos recursos, se associava fortemente à **mobilidade social** das crianças.

        O resultado reanima a distinção entre fecho e intermediação com uma escala nova, e deve ler-se com cuidado: é uma associação entre lugares, e quem tem conta ativa não é toda a gente. Mostra ainda como as perguntas clássicas da sociologia passaram a depender de dados que só uma empresa possui.
    codigo:
      titulo: Que tipo de ponte é cada conta?
      md: |
        Classifica cada intermediação pelos lados das três contas, segundo Gould e Fernandez. Contas com números parecidos podem ter papéis políticos diferentes.
      code: |
        from collections import Counter
        import pandas as pd
        import networkx as nx

        lig = pd.read_csv("dados/praca_seguidores.csv")
        lado = pd.read_csv("dados/praca_contas.csv").set_index("conta")["posicao"]
        # a informação corre de quem é seguido para quem segue
        D = nx.DiGraph([(b, a) for a, b in zip(lig["seguidor"], lig["seguida"])])

        def papel(a, b, c):
            A, B, C = lado[a], lado[b], lado[c]
            if A == B == C: return "coordenador"
            if A == C: return "consultor"
            if B == C: return "porteiro"
            if A == B: return "representante"
            return "elo"

        papeis = {b: Counter(papel(a, b, c) for a in D.predecessors(b) for c in D.successors(b)
                             if a != c and not D.has_edge(a, c)) for b in D}
        q = pd.DataFrame(papeis).T.fillna(0).astype(int)
        q["total"] = q.sum(axis=1)
        q.insert(0, "posição", lado)
        print(q.nlargest(9, "total").to_string())

        partes = q.drop(columns=["posição"]).groupby(q["posição"]).sum()
        print("\\nPapel mais frequente por posição:")
        for p, linha in partes.drop(columns="total").iterrows():
            print(f"  {p:<8} {linha.idxmax()} ({linha.max() / linha.sum():.0%})")

        H = D.to_undirected()
        aleatoria = nx.gnm_random_graph(len(H), H.number_of_edges(), seed=1)
        print(f"\\nAgrupamento: {nx.average_clustering(H):.2f}; numa rede aleatória do mesmo tamanho: {nx.average_clustering(aleatoria):.2f}")
    ficha:
      fundamentos: Teorias do capital social e da ação estruturada. As vantagens e os constrangimentos dependem de os contactos se conhecerem entre si.
      objetivos: Identificar pontes, buracos estruturais e zonas de coesão, e relacioná-los com informação, confiança e poder.
      pressupostos:
      - Laços comparáveis
      - Grupos definidos de forma independente
      - Posição observada em mais do que um momento
      - Benefícios medidos e não supostos
      procedimento:
      - Definir laços e grupos
      - Medir agrupamento e restrição
      - Classificar papéis
      - Localizar pontes
      - Comparar com rede aleatória
      - Relacionar com resultados
      - Entrevistar quem intermedeia
      ferramentas: networkx (constraint, clustering), igraph; pacote sna em R para papéis de intermediação.
      vantagens:
      - Liga estrutura e resultados individuais
      - Conceitos com longa investigação
      - Mede-se em redes pequenas
      limites:
      - Direção causal difícil
      - Posições instáveis
      - Depende muito dos limites da rede
      escolher: Quando interessa quem liga grupos ou como se mantém a confiança. Para descobrir os grupos, faz primeiro deteção de comunidades.
      avaliar:
      - Papéis confirmados por relatos
      - Resultados estáveis com outra definição de grupo
      - Comparação com o acaso
      - Causalidade discutida
    termos:
    - termo: Fecho triádico
      def: Tendência para que dois contactos de uma pessoa se liguem entre si.
    - termo: Buraco estrutural
      def: Ausência de ligação entre contactos de alguém, que cria oportunidade de intermediação [@burt1992].
    - termo: Restrição
      def: Grau em que os contactos de uma pessoa estão ligados entre si e lhe reduzem alternativas.
    - termo: Ponte
      def: Laço cuja remoção separa ou afasta muito duas partes da rede.
    - termo: Porteiro e representante
      def: Papéis de quem deixa entrar no seu grupo ou leva para fora dele [@gould1989].
    seminario:
    - Que papel tem um jornal local segundo a classificação de Gould e Fernandez? E um agente de futebol?
    - 'Pensa nos teus contactos: estás em fecho ou em intermediação? O que ganhas e o que perdes?'
    - A experiência do LinkedIn deveria ter pedido consentimento? O que se perderia no resultado?
    leituras:
    - easley2010
    - granovetter1973
  comunidades:
    seccoes:
    - tipo: historia
      titulo: Um clube de karaté e o seu destino
      md: |
        Entre 1970 e 1972, @zachary1977 observou um clube universitário de karaté em que o instrutor e o presidente entraram em conflito. Registou quem convivia com quem fora das aulas, e quando o clube se dividiu tentou prever, a partir dos laços, de que lado ficaria cada um. Acertou em todos menos um dos 34 membros.

        A pequena rede tornou-se o exemplo mais usado da área. @girvan2002 propuseram cortar repetidamente os laços com maior intermediação até a rede se separar, e @blondel2008 deram um método tão rápido que qualquer portátil passou a dividir milhões de nós em segundos. A facilidade criou um hábito, e o hábito, problemas.
    - tipo: teoria
      titulo: O que é uma comunidade?
      md: |
        Há duas ideias diferentes com o mesmo nome. A **descritiva** procura a divisão que maximiza uma qualidade, como a modularidade: mais laços dentro dos grupos do que se esperaria com os mesmos graus. A **inferencial** supõe que existe um processo gerador, em que a probabilidade de um laço depende dos grupos, e procura os grupos mais plausíveis. O modelo de blocos de @holland1983 está na origem da segunda.

        @fortunato2007 demonstraram que a modularidade tem um **limite de resolução**: em redes grandes, funde grupos pequenos e nítidos, porque a sua escala depende do número total de laços. E uma rede inteiramente aleatória também tem divisões com modularidade alta, porque há muitas para escolher.
    - tipo: metodo
      titulo: Encontrar grupos sem se enganar
      md: |
        1. **Pergunta se esperas grupos** e de que tipo: coesos ou definidos por papel?
        2. **Escolhe entre descrever e inferir.**
        3. **Corre muitas vezes** com sementes diferentes.
        4. **Constrói uma matriz de consenso:** com que frequência duas pessoas ficam juntas?
        5. **Compara a modularidade** com a de redes baralhadas com os mesmos graus.
        6. **Varia a resolução** e observa o que se mantém.
        7. **Lê os casos na fronteira.** São muitas vezes os mais interessantes.
        8. **Usa os atributos conhecidos** para interpretar, sem os tomar como a solução certa.
    - tipo: debate
      titulo: Verdade de base ou metadados?
      md: |
        É hábito avaliar um algoritmo pela capacidade de recuperar categorias conhecidas, como o departamento ou o partido. @peel2017 desmontaram a prática: os metadados não são a verdade da rede. Quando não coincidem com os grupos encontrados, pode ser que o algoritmo falhe, que a categoria não influencie os laços, ou que a rede tenha **mais do que uma** boa divisão. No próprio clube de karaté, uma divisão em centro e periferia é tão defensável como a das duas fações.

        @peixoto2023 vai mais longe e recomenda abandonar a modularidade em trabalho que queira explicar, porque encontra estrutura onde só há acaso. Outros respondem que serve para explorar, desde que se diga.
    - tipo: caso
      titulo: Louvain desliga os seus próprios grupos
      md: |
        Ao analisar redes de citações, @traag2019 repararam em algo estranho: alguns grupos produzidos pelo algoritmo mais usado do mundo eram **internamente desligados**, com partes sem nenhum caminho entre si. Provaram porquê. Um nó que servia de ponte pode mudar de grupo, e os que ficam continuam juntos sem ligação.

        Nas redes que testaram, uma parte considerável dos grupos estava mal ligada. A correção, o algoritmo de Leiden, acrescenta uma fase de refinamento e é ainda mais rápida. O caso interessa para lá da técnica. Durante uma década, milhares de estudos interpretaram grupos que nem eram grupos, e ninguém tinha ido verificar.
    - tipo: tendencias
      titulo: Incerteza e sobreposição
      md: |
        As abordagens recentes dão uma **distribuição** de divisões plausíveis e a confiança com que cada pessoa pertence a um grupo. A combinação de muitas execuções, proposta por @lancichinetti2012, é uma forma acessível de obter uma estimativa parecida.

        As pessoas pertencem a vários grupos ao mesmo tempo (família, trabalho, bairro), e os métodos que admitem sobreposição aproximam-se dessa realidade à custa de resultados mais difíceis de ler. Redes neuronais sobre grafos incorporam texto e atributos. Aumentam a capacidade de prever e voltam a pôr a pergunta de Peel e colegas: grupos **de quê**?
    codigo:
      titulo: Grupos numa rede sem grupos
      md: |
        Compara a modularidade da Praça com a de redes baralhadas com os mesmos graus. Depois mede, em quarenta execuções, com que firmeza cada conta pertence ao seu grupo.
      code: |
        from collections import Counter
        from itertools import combinations
        import networkx as nx
        import pandas as pd

        lig = pd.read_csv("dados/praca_seguidores.csv")
        lado = pd.read_csv("dados/praca_contas.csv").set_index("conta")["posicao"]
        G = nx.from_pandas_edgelist(lig, "seguidor", "seguida")

        def louvain(g, semente):
            grupos = nx.community.louvain_communities(g, seed=semente)
            return grupos, nx.community.modularity(g, grupos)

        observada = max(louvain(G, s)[1] for s in range(10))
        acaso = []
        for s in range(20):
            B = G.copy()
            nx.double_edge_swap(B, nswap=4 * B.number_of_edges(), max_tries=10**5, seed=s)
            grupos, modularidade = louvain(B, s)
            acaso.append((modularidade, len(grupos)))
        print(f"Modularidade da Praça: {observada:.2f}")
        print(f"Redes baralhadas com os mesmos graus: {min(a for a, _ in acaso):.2f} a {max(a for a, _ in acaso):.2f}")
        print(f"  … e o algoritmo encontra lá {min(n for _, n in acaso)} a {max(n for _, n in acaso)} 'comunidades'")

        juntos, vezes = Counter(), 40
        for s in range(vezes):
            for grupo in louvain(G, s)[0]:
                juntos.update(combinations(sorted(grupo), 2))
        C = nx.Graph([(a, b) for (a, b), n in juntos.items() if n >= 0.8 * vezes])
        C.add_nodes_from(G)
        print("\\nNúcleos estáveis (juntos em pelo menos 80% das execuções):")
        for nucleo in sorted(nx.connected_components(C), key=len, reverse=True):
            if len(nucleo) > 2:
                print(f"  {len(nucleo):>2} contas  {dict(Counter(lado[n] for n in nucleo))}")
        soltas = [n for n in G if C.degree(n) == 0]
        print("Contas sem grupo estável:", {n: lado[n] for n in soltas} or "nenhuma")
    ficha:
      fundamentos: Sociologia dos grupos e física estatística. A organização de uma rede em partes densas pode ser descrita por uma função de qualidade ou inferida como estrutura latente.
      objetivos: Encontrar divisões de uma rede que ajudem a compreender conflitos, temas ou papéis.
      pressupostos:
      - Os grupos fazem sentido para a pergunta
      - A rede não é demasiado pequena nem esparsa
      - O algoritmo encontra sempre alguma divisão
      - Atributos usados para interpretar
      procedimento:
      - Definir o tipo de grupo
      - Escolher o método
      - Executar muitas vezes
      - Medir consenso
      - Comparar com o acaso
      - Variar a resolução
      - Ler fronteiras
      - Relatar a incerteza
      ferramentas: leidenalg e igraph, networkx, graph-tool para inferência, Gephi para explorar.
      vantagens:
      - Não exige categorias prévias
      - Rápida em redes enormes
      - Boa para formular hipóteses
      limites:
      - Resultados instáveis
      - Limite de resolução
      - Encontra grupos no acaso
      escolher: Quando esperas divisões e não as conheces. Se já tens os grupos, mede antes a segregação entre eles.
      avaliar:
      - Consenso entre execuções
      - Distância às redes baralhadas
      - Leitura qualitativa dos grupos
      - Método e resolução declarados
    termos:
    - termo: Modularidade
      def: Diferença entre a proporção de laços dentro dos grupos e a esperada com os mesmos graus.
    - termo: Modelo de blocos
      def: Modelo em que a probabilidade de um laço depende dos grupos dos dois nós [@holland1983].
    - termo: Limite de resolução
      def: Dimensão abaixo da qual um método não distingue grupos [@fortunato2007].
    - termo: Consenso
      def: Frequência com que dois nós ficam juntos em muitas execuções.
    - termo: Metadados dos nós
      def: Atributos conhecidos, como partido ou bairro, que podem ou não explicar os laços.
    seminario:
    - Que outra divisão, além de a favor e contra, faria sentido na Praça? Como a procurarias?
    - O que responderias a quem te diz "o algoritmo provou que há três grupos"?
    - Quem está na fronteira entre grupos na tua turma? A fronteira é uma posição ou um erro de medida?
    leituras:
    - menczer2020
  homofilia-segregacao:
    seccoes:
    - tipo: historia
      titulo: Pássaros da mesma pena
      md: |
        O provérbio é antigo; o conceito, *homofilia*, foi cunhado por Lazarsfeld e Merton em meados do século XX, ao estudarem amizades em dois bairros. A síntese de @mcpherson2001 reuniu décadas de investigação e pôs ordem nas dimensões: nos Estados Unidos, a raça e a etnia dividem mais, seguidas da idade, da religião, da educação, da ocupação e do género.

        O modelo de @schelling1971 tinha mostrado entretanto que preferências moderadas bastam para produzir uma segregação extrema. As plataformas digitais transformaram a questão em assunto público, com metáforas (*bolha*, *câmara de eco*) que correm mais depressa do que as medições.
    - tipo: teoria
      titulo: Escolha, oportunidade e contágio
      md: |
        Se amigos se parecem, há três explicações. A **seleção**: escolhemos parecidos. A **oportunidade**: só encontramos parecidos, porque a escola, o bairro ou o algoritmo já separaram. A **influência**: tornámo-nos parecidos. A primeira distingue-se da segunda comparando com a composição do conjunto; por isso se separa a homofilia de base da que a excede.

        Distinguir a terceira é muito mais difícil. @shalizi2011 demonstraram que, em dados observados, homofilia por características não medidas e contágio são **em geral indistinguíveis**, mesmo com observações ao longo do tempo. Estudos que anunciavam o contágio da obesidade ou da felicidade em redes de amigos dependem de pressupostos que os dados não conseguem verificar.
    - tipo: metodo
      titulo: Medir a separação
      md: |
        1. **Define os grupos** por uma fonte independente da rede.
        2. **Descreve a composição:** quantos laços mistos haveria por acaso?
        3. **Escolhe o índice:** E-I, de @krackhardt1988, para a proporção de laços externos; assortatividade para várias categorias.
        4. **Calcula por grupo,** porque a separação costuma ser assimétrica.
        5. **Baralha os atributos** e situa o observado.
        6. **Separa oportunidade e escolha:** compara com quem estava disponível.
        7. **Distingue relações:** seguir, partilhar e responder dão quadros diferentes.
        8. **Não fales de influência** sem experiência ou desenho que a permita.
    - tipo: debate
      titulo: As câmaras de eco existem?
      md: |
        @bakshy2015, investigadores da própria empresa, mediram na rede Facebook o que cada pessoa podia ver, o que o algoritmo mostrava e o que ela abria. A redução de conteúdos contrários vinha mais da composição dos amigos e das escolhas do que do algoritmo. A crítica apontou a amostra, limitada a quem declarava a ideologia no perfil, e o conflito de interesses.

        A investigação posterior matiza as duas posições. Muita gente quase não vê política; uma minoria muito ativa vive em ambientes homogéneos. E ver opiniões contrárias nem sempre modera, pode irritar. A pergunta útil deixou de ser *há bolhas?* e passou a ser **para quem, em que conteúdos e com que efeito**.
    - tipo: caso
      titulo: Assimetria nas eleições de 2020
      md: |
        Numa colaboração invulgar entre académicos e a empresa, @gonzalezbailon2023 analisaram a exposição a notícias políticas de cerca de 208 milhões de adultos norte-americanos no Facebook. Seguiram o funil: o que podiam ver, o que viram, com que interagiram.

        A segregação ideológica era elevada e **aumentava** em cada etapa. Era também assimétrica: havia um conjunto de fontes consumidas quase só por conservadores, sem equivalente do outro lado, e era aí que se concentrava a maioria das notícias classificadas como falsas por verificadores. As páginas e os grupos contribuíam mais do que os amigos. O desenho mostra porque a média esconde o essencial: uma separação pode ser forte num canto da rede e fraca no resto.
    - tipo: tendencias
      titulo: Minorias, visibilidade e algoritmos
      md: |
        @karimi2018 mostraram por simulação e com dados que a homofilia altera a **visibilidade** de grupos minoritários. Quando a maioria prefere ligar-se entre si, a minoria fica sub-representada entre os nós mais ligados; quando a minoria é muito homófila, pode ganhar destaque. Um sistema que recomenda os mais populares amplifica a desigualdade.

        A investigação passa agora de medir a separação para desenhar intervenções: recomendar contactos diferentes, alterar a ordem das mensagens. Exige perguntar que mistura se deseja. Para um grupo perseguido, um espaço homogéneo pode ser um abrigo.
    codigo:
      titulo: Influência ou escolha? Dois mundos, a mesma tabela
      md: |
        Num mundo, as pessoas ligam-se a quem já pensa como elas. No outro, ligam-se ao acaso e convencem-se. A correlação final é quase igual, e só o percurso as distingue.
      code: |
        import random

        def semelhanca(op, lacos):
            return sum(op[a] == op[b] for a, b in lacos) / len(lacos)

        def mundo_da_escolha(rng, n=300, m=900, preferencia=0.73):
            op = [rng.random() < 0.5 for _ in range(n)]
            lacos = set()
            while len(lacos) < m:
                a, b = rng.sample(range(n), 2)
                if rng.random() < (preferencia if op[a] == op[b] else 1 - preferencia):
                    lacos.add((min(a, b), max(a, b)))
            return op, op, sorted(lacos)                      # ninguém muda de opinião

        def mundo_da_influencia(rng, n=300, m=900, passos=700):
            op = [rng.random() < 0.5 for _ in range(n)]
            lacos = set()
            while len(lacos) < m:
                a, b = rng.sample(range(n), 2)
                lacos.add((min(a, b), max(a, b)))
            inicio, viz = op[:], {i: [] for i in range(n)}
            for a, b in lacos:
                viz[a].append(b)
                viz[b].append(a)
            for _ in range(passos):                           # uma pessoa ouve os contactos e segue a maioria
                i = rng.randrange(n)
                if viz[i]:
                    sim = sum(op[j] for j in viz[i]) / len(viz[i])
                    op[i] = op[i] if sim == 0.5 else sim > 0.5
            return inicio, op, sorted(lacos)

        print("mundo         no início   no fim   mudaram de opinião")
        for nome, mundo in [("da escolha", mundo_da_escolha), ("da influência", mundo_da_influencia)]:
            r = []
            for s in range(20):
                antes, depois, lacos = mundo(random.Random(s))
                r.append((semelhanca(antes, lacos), semelhanca(depois, lacos), sum(a != d for a, d in zip(antes, depois)) / len(antes)))
            print(f"{nome:<14}" + "".join(f"{sum(c) / len(c):>8.0%}  " for c in zip(*r)))
        print("\\nCom uma só fotografia, a coluna 'no fim' não diz qual dos mundos é o teu.")
    ficha:
      fundamentos: Sociologia das relações e teoria da segregação. A semelhança entre pessoas ligadas resulta de escolha, de oportunidade e de influência, que a observação simples não separa.
      objetivos: Medir a separação entre grupos numa rede e compará-la com a esperada por acaso.
      pressupostos:
      - Grupos definidos fora da rede
      - Composição conhecida
      - Tipo de laço explícito
      - Causa não deduzida da medida
      procedimento:
      - Definir grupos e laços
      - Calcular o esperado
      - Escolher índice
      - Medir por grupo
      - Baralhar e comparar
      - Repetir por tipo de relação
      - Discutir mecanismos
      ferramentas: networkx (assortatividade), igraph; modelos ERGM em statnet para controlar várias causas.
      vantagens:
      - Medidas simples e comparáveis
      - Teste por permutação intuitivo
      - Revela assimetrias
      limites:
      - Não distingue seleção de influência
      - Sensível à dimensão dos grupos
      - Categorias podem ser grosseiras
      escolher: Quando tens grupos definidos e queres saber quanto se misturam. Se não os tens, começa pela deteção de comunidades.
      avaliar:
      - Comparação com o acaso
      - Resultados por grupo
      - Coerência entre tipos de laço
      - Linguagem causal evitada
    termos:
    - termo: Homofilia de base
      def: Semelhança entre contactos explicada só pela composição da população.
    - termo: Índice E-I
      def: Diferença entre laços externos e internos dividida pelo total, de −1 a +1 [@krackhardt1988].
    - termo: Assortatividade
      def: Correlação entre os atributos dos nós ligados.
    - termo: Teste por permutação
      def: Comparação do observado com o que se obtém ao baralhar os atributos.
    - termo: Câmara de eco
      def: Ambiente em que as pessoas encontram sobretudo opiniões semelhantes às suas.
    seminario:
    - Que dado adicional te permitiria decidir em qual dos dois mundos estás?
    - A segregação por idades numa aldeia é um problema? E numa rede de professores?
    - Desenha um estudo ético que teste se ver opiniões contrárias modera.
    leituras:
    - easley2010
    - kossinets2009
  nucleo-desigualdade:
    seccoes:
    - tipo: historia
      titulo: A quem tem será dado
      md: |
        @merton1968 reparou que cientistas famosos recebem mais crédito do que os desconhecidos por contribuições iguais e chamou-lhe **efeito de Mateus**, a partir do evangelho. @price1976 deu-lhe forma matemática: se a probabilidade de um artigo ser citado cresce com as citações que já tem, a distribuição final é extremamente desigual, sem que os artigos difiram em qualidade.

        O mesmo mecanismo foi redescoberto várias vezes, em cidades, palavras, fortunas e, nos anos 1990, na rede [@barabasi1999]. @diprete2006 mostram que o nome de *vantagem cumulativa* cobre processos diferentes, e que só alguns fazem crescer a desigualdade sem limite.
    - tipo: teoria
      titulo: Duas formas de estar no centro
      md: |
        A desigualdade mede-se na distribuição: que parte da atenção vai para que parte das contas. O índice de Gini resume-a num número e perde a forma, já que duas distribuições muito diferentes podem ter o mesmo valor.

        O **núcleo** é uma ideia estrutural. @borgatti2000 definem-no por um padrão: os do centro estão ligados entre si e à periferia, e os da periferia quase não se ligam uns aos outros. @seidman1983 propôs uma noção mais simples, as camadas em que cada nó tem pelo menos *k* vizinhos dentro da própria camada.

        Uma rede pode ser desigual sem núcleo, com várias estrelas separadas, e ter núcleo sem grande desigualdade. Convém medir as duas.
    - tipo: metodo
      titulo: Medir a concentração
      md: |
        1. **Define o recurso:** seguidores, gostos, citações, tempo de antena.
        2. **Desenha a curva de Lorenz** antes de calcular um índice.
        3. **Junta uma medida legível:** que parte cabe aos 10% de cima?
        4. **Compara com um ponto de partida:** a desigualdade de uma rede aleatória não é zero.
        5. **Calcula as camadas** e descreve quem está em cada uma.
        6. **Testa se o núcleo** é mais do que efeito dos graus.
        7. **Acompanha no tempo:** são sempre os mesmos?
        8. **Pergunta pelo mecanismo:** mérito, antiguidade, algoritmo, dinheiro.
    - tipo: debate
      titulo: Lei de potência em todo o lado?
      md: |
        Durante vinte anos, afirmar que uma rede era *sem escala* foi quase obrigatório. @broido2019 aplicaram testes estatísticos severos a perto de mil redes de vários domínios e concluíram que as que seguem de forma convincente uma lei de potência são **raras**, sobretudo entre as sociais. Muitas distribuições muito desiguais ajustam-se tão bem ou melhor a outras curvas.

        Os defensores respondem que a questão estatística é secundária perante o mecanismo. A conclusão prática para ciências sociais é modesta: descreve a desigualdade, compara-a, discute as causas, e dispensa a afirmação sobre a forma exata da curva, que raramente interessa à tua pergunta.
    - tipo: caso
      titulo: Um mercado de música com oito histórias
      md: |
        @salganik2006 criaram um sítio com 48 canções de bandas desconhecidas, por onde passaram mais de catorze mil pessoas. Um grupo decidia sem saber o que os outros faziam. Outros oito grupos, isolados uns dos outros, viam o número de descargas dentro do seu mundo.

        A influência social tornou o sucesso mais **desigual** e mais **imprevisível**: a canção mais popular de um mundo podia ficar a meio da tabela noutro. As melhores raramente acabavam em último e as piores raramente ganhavam, mas no meio tudo podia acontecer. A experiência mostra que explicar um êxito depois de ele acontecer é fácil e engana, porque só observamos uma das histórias possíveis.
    - tipo: tendencias
      titulo: A força da periferia
      md: |
        A atenção costuma ir para o centro. @barbera2015 estudaram a difusão de mensagens de protesto e retiraram, por simulação, camadas de participantes. As contas da **periferia**, com pouca atividade individual, eram em conjunto tão importantes para o alcance como o núcleo, porque são muitas e chegam a sítios onde o centro não chega.

        O resultado conversa com um problema de método. Os estudos que começam por selecionar os utilizadores mais ativos eliminam a periferia no primeiro passo. Os sistemas de recomendação fazem algo parecido em permanência, e medir o seu efeito na concentração da atenção é hoje uma questão de política cultural.
    codigo:
      titulo: Oito mundos, a mesma música
      md: |
        Uma versão reduzida da experiência do mercado cultural. Aumenta o peso da popularidade e observa duas coisas ao mesmo tempo: a desigualdade e a imprevisibilidade.
      code: |
        import random

        QUALIDADE = [i / 24 for i in range(1, 25)]               # 24 canções, da pior à melhor

        def gini(v):
            v, n = sorted(v), len(v)
            return sum((2 * i - n - 1) * x for i, x in enumerate(v, 1)) / (n * sum(v))

        def mundo(rng, influencia, ouvintes=5000):
            descargas = [1] * len(QUALIDADE)
            for _ in range(ouvintes):
                total = sum(descargas)
                pesos = [(1 - influencia) / len(QUALIDADE) + influencia * d / total for d in descargas]
                c = rng.choices(range(len(QUALIDADE)), pesos)[0]  # o que se experimenta depende dos outros
                if rng.random() < 0.2 + 0.6 * QUALIDADE[c]:       # descarregar depende da canção
                    descargas[c] += 1
            return descargas

        rng = random.Random(2026)
        def lugares(m):
            ordem = sorted(range(len(m)), key=lambda c: -m[c])
            return [ordem.index(c) + 1 for c in range(len(m))]

        print("influência   Gini   uma canção muda de lugar entre mundos   lugares da melhor canção")
        for influencia in (0, 0.5, 0.9, 1.0):
            mundos = [mundo(rng, influencia) for _ in range(8)]
            g = sum(map(gini, mundos)) / 8
            L = [lugares(m) for m in mundos]
            pares = [(a, b) for i, a in enumerate(L) for b in L[:i]]
            salto = sum(abs(x - y) for a, b in pares for x, y in zip(a, b)) / (len(pares) * len(QUALIDADE))
            print(f"{influencia:>8.0%} {g:>9.2f}   {salto:>8.1f} lugares em média             {sorted(l[-1] for l in L)}")

        m = sorted(mundo(rng, 1.0), reverse=True)
        print(f"\\nCom influência total, as 3 primeiras de 24 levam {sum(m[:3]) / sum(m):.0%} das descargas.")
    ficha:
      fundamentos: Sociologia da estratificação e modelos de vantagem cumulativa. Pequenas diferenças iniciais podem crescer através da visibilidade e da estrutura de ligações.
      objetivos: Medir a concentração de atenção ou recursos e descrever a organização em centro e periferia.
      pressupostos:
      - Recurso bem definido
      - População de referência clara
      - Desigualdade comparada com uma linha de base
      - Mecanismo tratado à parte da medida
      procedimento:
      - Definir o recurso
      - Desenhar a distribuição
      - Calcular índices
      - Comparar com redes de referência
      - Identificar camadas
      - Observar a estabilidade
      - Discutir mecanismos
      ferramentas: networkx (core_number), pandas; pacotes ineq em R e cpnet em Python.
      vantagens:
      - Números comunicáveis
      - Liga estrutura e desigualdade
      - Poucos dados necessários
      limites:
      - Um índice esconde a forma
      - Sensível a quem se inclui
      - Não identifica a causa
      escolher: Quando a pergunta é sobre concentração e acesso. Para saber quem liga quem, usa centralidade ou intermediação.
      avaliar:
      - Curva apresentada com o índice
      - Linha de base explícita
      - Resultado estável sem os extremos
      - Periferia descrita
    termos:
    - termo: Vantagem cumulativa
      def: Processo em que quem já tem mais recebe proporcionalmente mais [@price1976].
    - termo: Curva de Lorenz
      def: Gráfico da parte acumulada de um recurso que cabe a cada parte da população.
    - termo: Índice de Gini
      def: Resumo da desigualdade entre 0 (todos iguais) e 1 (tudo num só).
    - termo: Núcleo-k
      def: Maior conjunto de nós em que cada um tem pelo menos k vizinhos no conjunto [@seidman1983].
    - termo: Lei de potência
      def: Distribuição em que valores muito grandes são raros, mas muito mais frequentes do que numa curva normal.
    seminario:
    - Que parte do êxito de um livro que admiras atribuis ao acaso? Que prova aceitarias?
    - Um sítio decide esconder o número de gostos. O que prevês para a desigualdade e para a qualidade?
    - Quem é a periferia da tua área de estudo, e o que perderias sem ela?
    leituras:
    - menczer2020
    - karimi2018
  redes-tempo-camadas:
    seccoes:
    - tipo: historia
      titulo: Pessoas entre círculos, laços entre datas
      md: |
        Georg Simmel descreveu a pessoa moderna como o ponto de cruzamento de círculos sociais: família, ofício, bairro, partido. @breiger1974 deu forma matemática à ideia, ao mostrar que pessoas ligadas por grupos e grupos ligados por pessoas são duas vistas da mesma matriz. @padgett1993 explicaram a ascensão dos Médicis pela sobreposição de camadas, ao mostrarem que casamentos e negócios seguiam desenhos diferentes.

        O tempo entrou mais devagar. As redes desenhavam-se como fotografias, por falta de dados com data. Os registos digitais, com hora em cada interação, obrigaram a inventar conceitos novos [@holme2012].
    - tipo: teoria
      titulo: O tempo muda quem alcança quem
      md: |
        Numa rede estática, se A se liga a B e B a C, a informação passa de A a C. Com datas, só passa se o encontro de A com B for **anterior** ao de B com C. Os caminhos têm direção mesmo quando os laços não têm, e deixam de ser simétricos. @moody2002 mostrou que ignorar a ordem das relações pode exagerar muito o alcance de uma infeção numa rede de parceiros.

        Nas camadas, a questão é o que as liga. @kivela2014 arrumaram um vocabulário caótico (multiplexas, interdependentes, multirrelacionais) num quadro comum. Somar todas as camadas numa só rede é uma decisão, e pressupõe que um negócio e um casamento são intermutáveis.
    - tipo: metodo
      titulo: Fatiar e sobrepor
      md: |
        1. **Guarda cada interação** com data, tipo e intervenientes. Agrega só depois.
        2. **Escolhe a janela** pelo ritmo do fenómeno e testa outras.
        3. **Usa janelas deslizantes** para distinguir mudança de efeito do corte.
        4. **Normaliza pela atividade:** mais laços num mês podem ser só mais mensagens.
        5. **Calcula caminhos no tempo** se a pergunta for sobre difusão.
        6. **Mede a sobreposição** entre camadas e compara-a com o acaso.
        7. **Marca os acontecimentos** conhecidos antes de olhar para a série.
        8. **Mantém os nós ausentes:** quem ainda não chegou é diferente de quem se calou.
    - tipo: debate
      titulo: A janela decide o resultado?
      md: |
        @krings2012 estudaram milhões de chamadas telefónicas e variaram a duração e o início da janela. As propriedades da rede agregada (número de laços, agrupamento, dimensão dos grupos) mudavam de forma sistemática, sem que existisse uma duração **natural** em que estabilizassem. Janelas curtas mostram os laços frequentes, as longas enchem-se de contactos ocasionais.

        A alternativa é não fatiar e modelar a mudança. Os modelos centrados em atores, apresentados por @snijders2010, tratam a rede como resultado de decisões sucessivas de criar ou desfazer laços, e permitem separar tendências (reciprocidade, fecho, semelhança). Exigem poucas observações, bem espaçadas, e pressupostos fortes sobre como as pessoas decidem.
    - tipo: caso
      titulo: Setecentos estudantes, quatro camadas
      md: |
        O estudo das redes de Copenhaga distribuiu telemóveis a estudantes de uma universidade técnica. @sapiezynski2019 publicaram uma parte dos dados: quatro semanas de mais de setecentas pessoas, com **proximidade física** medida por Bluetooth, chamadas, mensagens e amizades em linha.

        As camadas não contam a mesma história. Está-se muito tempo perto de colegas a quem nunca se telefona, e telefona-se a pessoas com quem raramente se está. O artigo é também um modelo de publicação responsável, com identificadores novos, datas deslocadas e intervalos agregados para dificultar o reconhecimento. Mesmo assim, as sequências de encontros são tão particulares que o risco não desaparece, e os autores dizem-no.
    - tipo: tendencias
      titulo: Redes que se escrevem enquanto acontecem
      md: |
        Os acontecimentos relacionais (quem fez o quê a quem, a que hora) analisam-se cada vez mais sem os agregar, com modelos que estimam a probabilidade do próximo acontecimento a partir da história. Servem para conversas, comércio e conflitos.

        O livro de @artime2022 resume o estado das redes em camadas e mostra aplicações das epidemias às cidades. Para as humanidades, a dificuldade é outra: as fontes têm datas incertas, e um laço documentado em 1540 pode ter começado muito antes. Modelar **intervalos** de existência possível, em vez de datas exatas, é um terreno onde quem conhece fontes históricas tem muito a ensinar.
    codigo:
      titulo: O que a fotografia promete e o filme não cumpre
      md: |
        Quantas contas uma informação pode alcançar a partir de cada uma, se ignorarmos as datas? E se as respeitarmos? A diferença é o exagero da rede agregada.
      code: |
        import pandas as pd
        import networkx as nx

        pubs = pd.read_csv("dados/praca_publicacoes.csv").sort_values("data")
        pubs["alvo"] = pubs["texto"].str.findall(r"@(\\w+)")
        m = pubs.explode("alvo").dropna(subset=["alvo"])
        contactos = list(zip(m["data"], m["conta"], m["alvo"]))        # uma menção leva informação ao mencionado
        print(f"{len(contactos)} menções entre {len(set(m['conta']) | set(m['alvo']))} contas, de {contactos[0][0][:10]} a {contactos[-1][0][:10]}")

        agregada = nx.DiGraph([(a, b) for _, a, b in contactos])
        def alcance_no_tempo(origem):
            informados = {origem}
            for _, a, b in contactos:                                    # por ordem cronológica
                if a in informados:
                    informados.add(b)
            return len(informados) - 1

        linhas = [(n, len(nx.descendants(agregada, n)), alcance_no_tempo(n)) for n in agregada]
        q = pd.DataFrame(linhas, columns=["conta", "sem datas", "com datas"]).set_index("conta")
        print(q.sort_values("sem datas", ascending=False).head(6))
        print(f"\\nAlcance médio: {q['sem datas'].mean():.1f} sem datas, {q['com datas'].mean():.1f} com datas")

        print("\\nA janela muda a rede:")
        dias = pd.to_datetime(m["data"])
        for dias_janela in (3, 7, 14, 42):
            partes = [g for _, g in m.groupby((dias - dias.min()).dt.days // dias_janela)]
            dens = [nx.density(nx.DiGraph(list(zip(g["conta"], g["alvo"])))) for g in partes if len(g) > 2]
            print(f"  {dias_janela:>2} dias: {len(partes):>2} redes, densidade média {sum(dens) / len(dens):.2f}")
    ficha:
      fundamentos: Sociologia relacional e matemática dos grafos com tempo e camadas. As relações são acontecimentos de vários tipos, e a sua ordem e sobreposição têm consequências.
      objetivos: Estudar a evolução de relações, a difusão com respeito pela ordem e a articulação entre tipos de laço.
      pressupostos:
      - Interações datadas e tipificadas
      - Janela justificada
      - Entradas e saídas de nós registadas
      - Camadas comparáveis
      procedimento:
      - Guardar acontecimentos
      - Escolher e testar janelas
      - Normalizar pela atividade
      - Calcular caminhos temporais
      - Medir sobreposição
      - Relacionar com acontecimentos
      - Modelar a mudança se necessário
      ferramentas: teneto e pathpy em Python, RSiena e tsna em R; muxViz para camadas.
      vantagens:
      - Capta mudança e ordem
      - Separa tipos de relação
      - Corrige exageros da agregação
      limites:
      - Exige dados com data fiável
      - Muitas decisões de corte
      - Visualização difícil
      escolher: Quando a pergunta envolve antes e depois, difusão ou vários tipos de laço. Se só interessa a estrutura estável, uma rede agregada chega.
      avaliar:
      - Conclusão estável com outras janelas
      - Comparação com ordem baralhada
      - Atividade controlada
      - Camadas justificadas
    termos:
    - termo: Caminho temporal
      def: Sequência de laços com datas crescentes.
    - termo: Janela deslizante
      def: Intervalo que avança por passos menores do que a sua duração.
    - termo: Rede multiplexa
      def: Rede com os mesmos nós e vários tipos de laço.
    - termo: Rede de dois modos
      def: Rede que liga dois tipos de entidades, como pessoas e grupos.
    - termo: Modelo centrado em atores
      def: Modelo da evolução de redes como resultado de decisões individuais [@snijders2010].
    seminario:
    - Porque é que A pode alcançar C e C não alcançar A numa rede sem direção?
    - Que janela usarias para cartas do século XVII? E para mensagens de telemóvel?
    - Um casamento e uma sociedade comercial devem somar-se? Defende as duas respostas.
    leituras:
    - menczer2020
  modelos-de-rede:
    seccoes:
    - tipo: historia
      titulo: Cartas para um corretor de Boston
      md: |
        Em 1959, @erdos1959 estudaram grafos em que cada laço é sorteado e descobriram transições bruscas: a certa altura, quase todos os nós passam a estar ligados. Dez anos depois, @travers1969 pediram a 296 pessoas que fizessem chegar um documento a um corretor de Boston, usando só conhecidos. Chegaram 64, com pouco mais de cinco intermediários em média. O mundo parecia pequeno.

        O enigma era a combinação. As redes sociais têm muitos triângulos, como uma grelha, e distâncias curtas, como um sorteio. @watts1998 mostraram que bastam alguns **atalhos** ao acaso numa rede regular para ter as duas coisas, e um campo adormecido encheu-se de físicos.
    - tipo: teoria
      titulo: Explicar por geração
      md: |
        Um modelo de rede é uma regra que produz redes. Se a regra simples produz a característica observada, passa a ser uma explicação **possível**. O sorteio explica distâncias curtas e não explica triângulos. A ligação preferencial de @barabasi1999 explica a desigualdade e não explica grupos. Cada modelo é uma negação útil: mostra o que ficaria por explicar se só existisse aquele mecanismo.

        Há outra tradição, estatística. Os modelos exponenciais, introduzidos por @robins2007 para cientistas sociais, tratam a rede observada como uma entre muitas possíveis e estimam que tendências locais (reciprocidade, triângulos, semelhança) a tornam provável. A pergunta passa de *que regra gera redes assim?* a *que regras, em conjunto, geraram **esta**?*.
    - tipo: metodo
      titulo: Comparar com o que poderia ter sido
      md: |
        1. **Lista as propriedades** a explicar: distância, agrupamento, desigualdade, mistura.
        2. **Escolhe modelos de referência** do mais simples ao mais informado, com o mesmo número de nós e laços.
        3. **Gera muitas redes** de cada um.
        4. **Situa a observada** na distribuição de cada propriedade.
        5. **Acrescenta um mecanismo de cada vez** e vê o que melhora.
        6. **Avalia em propriedades que não usaste** para ajustar.
        7. **Procura equivalências:** outro mecanismo daria o mesmo?
        8. **Volta à teoria social** para decidir entre eles.
    - tipo: debate
      titulo: Um mundo pequeno, para quem?
      md: |
        A experiência das cartas foi muito repetida em conversa e pouco lida. A maioria das cadeias nunca chegou, o que pode querer dizer que as distâncias são maiores, ou que as pessoas desistem. Existir um caminho curto é diferente de alguém o **conseguir encontrar**.

        @page2015 recomenda aos sociólogos um uso sóbrio da complexidade: perguntar que mecanismos produzem robustez, dependência do percurso ou grandes acontecimentos, e evitar a caça às curvas. @broido2019 reforçam-no do lado estatístico. Muitos fenómenos sociais são compatíveis com vários modelos, e a compatibilidade não escolhe entre eles.
    - tipo: caso
      titulo: Amigos parecidos ou amigos de amigos?
      md: |
        Nas escolas norte-americanas, as amizades juntam jovens da mesma raça e idade. Será preferência? @goodreau2009 lembraram que o fecho de triângulos amplifica qualquer semelhança inicial: se os teus amigos são parecidos contigo, os amigos deles também serão. Com modelos exponenciais aplicados a 59 escolas, separaram as duas tendências.

        Ambas contam, e em proporções que variam com o grupo e o ano de escolaridade. Uma parte da segregação aparente resulta do fecho, sem escolha adicional. A distinção tem consequências práticas, porque incentivar contactos iniciais diferentes teria efeitos **multiplicados** pelos triângulos seguintes. É um caso em que o modelo responde a uma pergunta que a contagem não consegue formular.
    - tipo: tendencias
      titulo: Quatro graus e muitas ressalvas
      md: |
        @backstrom2012 calcularam a distância média entre 721 milhões de utilizadores do Facebook: 4,74 passos, menos de quatro intermediários. O número correu o mundo, e a amizade que mede custa um clique.

        Os modelos generativos servem agora também para proteger. Gera-se uma rede artificial com as propriedades da original e publica-se essa. As redes neuronais conseguem imitar estruturas complexas sem que se saiba que regra aprenderam, o que as torna úteis para simular e inúteis para explicar. A distinção entre **reproduzir** e **compreender** continua a ser a pergunta certa a fazer a qualquer modelo.
    codigo:
      titulo: Que mecanismo falta à explicação?
      md: |
        Compara a rede da Praça com cinco modelos do mesmo tamanho, do sorteio aos blocos com graus. Vê que propriedades cada um acerta e qual é o primeiro a aproximar-se em todas.
      code: |
        import networkx as nx
        import numpy as np
        import pandas as pd

        lig = pd.read_csv("dados/praca_seguidores.csv")
        lado = pd.read_csv("dados/praca_contas.csv").set_index("conta")["posicao"]
        G = nx.from_pandas_edgelist(lig, "seguidor", "seguida")
        n, m, nos = len(G), G.number_of_edges(), sorted(G)
        graus = [G.degree(v) for v in nos]
        grupos = [lado[v] for v in nos]

        def medir(g):
            maior = g.subgraph(max(nx.connected_components(g), key=len))
            return {"distância": nx.average_shortest_path_length(maior), "agrupamento": nx.average_clustering(g),
                    "maior grau": max(d for _, d in g.degree()), "mistura": nx.attribute_assortativity_coefficient(g, "lado")}

        def por_blocos(s, com_graus):
            """Laços sorteados com as mesmas quantidades entre grupos; opcionalmente, favorecendo contas de grau alto."""
            rng = np.random.default_rng(s)
            g = nx.empty_graph(n)
            quantos = {}
            for a, b in G.edges():
                par = tuple(sorted((lado[a], lado[b])))
                quantos[par] = quantos.get(par, 0) + 1
            for (x, y), q in sorted(quantos.items()):
                A, B = [i for i in range(n) if grupos[i] == x], [i for i in range(n) if grupos[i] == y]
                pa, pb = (np.array([graus[i] if com_graus else 1 for i in L], float) for L in (A, B))
                feitos = 0
                while feitos < q:
                    a, b = rng.choice(A, p=pa / pa.sum()), rng.choice(B, p=pb / pb.sum())
                    if a != b and not g.has_edge(a, b):
                        g.add_edge(int(a), int(b))
                        feitos += 1
            return g

        modelos = {
            "sorteio": lambda s: nx.gnm_random_graph(n, m, seed=s),
            "mundo pequeno": lambda s: nx.watts_strogatz_graph(n, 2 * round(m / n), 0.1, seed=s),
            "ligação preferencial": lambda s: nx.barabasi_albert_graph(n, round(m / n), seed=s),
            "grupos": lambda s: por_blocos(s, False),
            "grupos e graus": lambda s: por_blocos(s, True),
        }
        nx.set_node_attributes(G, lado.to_dict(), "lado")
        linhas = {"PRAÇA": medir(G)}
        for nome, f in modelos.items():
            r = []
            for s in range(10):
                g = f(s)
                nx.set_node_attributes(g, dict(enumerate(grupos)), "lado")
                r.append(medir(g))
            linhas[nome] = pd.DataFrame(r).mean()
        print(pd.DataFrame(linhas).T.round(2))
    ficha:
      fundamentos: Teoria das probabilidades, física estatística e explicação por mecanismos. Um modelo gera redes possíveis, e a diferença entre elas e a observada mostra o que falta explicar.
      objetivos: Testar que mecanismos simples bastam para produzir as características de uma rede social.
      pressupostos:
      - Propriedades de interesse definidas
      - Modelos com dimensão comparável
      - Várias realizações por modelo
      - Compatibilidade não é prova
      procedimento:
      - Descrever a rede
      - Escolher modelos de referência
      - Gerar amostras
      - Comparar propriedades
      - Acrescentar mecanismos
      - Avaliar em propriedades novas
      - Discutir alternativas
      ferramentas: networkx e igraph para gerar; statnet e RSiena para estimar; NetLogo para explorar.
      vantagens:
      - Distingue estrutura de acaso
      - Exprime teorias com precisão
      - Permite experiências impossíveis na realidade
      limites:
      - Vários modelos dão o mesmo resultado
      - Modelos simples ignoram contexto
      - Estimação exigente
      escolher: Quando a pergunta é porque tem a rede esta forma. Para descrever posições ou grupos, basta a análise habitual.
      avaliar:
      - Ajuste em propriedades não usadas
      - Comparação entre mecanismos
      - Sensibilidade aos parâmetros
      - Plausibilidade social
    termos:
    - termo: Modelo gerador
      def: Regra probabilística que produz redes.
    - termo: Mundo pequeno
      def: Rede com muitos triângulos e distâncias curtas [@watts1998].
    - termo: Ligação preferencial
      def: Tendência de novos laços para nós já muito ligados [@barabasi1999].
    - termo: Modelo exponencial (ERGM)
      def: Modelo estatístico que explica uma rede por tendências locais [@robins2007].
    - termo: Modelo de referência
      def: Modelo simples com que se compara o observado.
    seminario:
    - O modelo de grupos aproxima-se da Praça em tudo. Prova que ela nasceu assim? Conta outra história que desse os mesmos números.
    - Que pensar de um modelo que acerta em tudo e não se sabe explicar?
    - Repete em pensamento a experiência de Travers e Milgram na tua cidade. Quem nunca receberia o documento?
    leituras:
    - newman2018
    - menczer2020
`;export{e as default};