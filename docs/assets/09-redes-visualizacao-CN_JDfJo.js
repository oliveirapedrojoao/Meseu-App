var e=`course: redes-visualizacao
lessons:
  analise-redes:
    seccoes:
    - tipo: historia
      titulo: Pontes, internatos e computadores
      md: |
        A teoria dos grafos começa com um passeio impossível: em 1736, Euler demonstrou que não se podiam atravessar as sete pontes de Königsberg uma só vez, porque só interessava quantas ligações tinha cada margem. Duzentos anos depois, @moreno1934 desenhou *sociogramas* de um internato de raparigas para explicar uma vaga de fugas: a posição de cada uma na rede previa melhor do que o temperamento quem fugia a seguir.

        @freeman2004 reconstituiu a história da disciplina e mostrou que ela nasceu várias vezes, em antropologia, psicologia, sociologia e matemática, até se institucionalizar nos anos 1970. A chegada dos físicos, no fim do século, trouxe dados enormes e algum esquecimento do que já se sabia.
    - tipo: teoria
      titulo: Central para quê?
      md: |
        Uma rede é uma abstração que decide o que são **nós**, o que conta como **ligação** e onde acaba o conjunto. A teoria das medidas parte daí.

        @freeman1978 distinguiu três intuições de centralidade: ter muitos contactos (**grau**), estar perto de todos (**proximidade**), estar no caminho entre outros (**intermediação**). @borgatti2005 acrescentou a pergunta que faltava. Cada medida supõe um tipo de **circulação**. A intermediação clássica supõe que as coisas seguem o caminho mais curto e são indivisíveis, como uma encomenda; uma notícia copia-se e espalha-se por todos os lados.

        Numa rede de cartas, o que circula? O papel vai de uma pessoa a outra. As notícias que contém podem ser lidas em voz alta, copiadas, reenviadas. A medida certa depende de qual das duas coisas te interessa, e não da que o programa calcula por omissão.
    - tipo: metodo
      titulo: Da caixa de cartas ao grafo
      md: |
        1. **Define o limite:** só as cartas do fundo, ou também as mencionadas?
        2. **Escolhe o que é a ligação:** carta enviada (com direção e peso) ou correspondentes (sem direção).
        3. **Regista a proveniência** de cada ligação.
        4. **Descreve antes de medir:** tamanho, densidade, componentes, distribuição dos graus.
        5. **Escolhe a medida pela pergunta** e escreve o que supõe.
        6. **Testa a robustez:** retira cartas ao acaso e pessoas-chave, e vê se a ordem se mantém.
        7. **Compara com um modelo nulo:** redes com os mesmos graus e ligações aleatórias.
        8. **Interpreta com as cartas** na mão.
    - tipo: debate
      titulo: Metáfora, desenho ou método?
      md: |
        @lemercier2015 distingue o uso metafórico de *rede* na história do uso **formal**, e defende o segundo com uma condição: a análise responde a perguntas precisas e simplifica de propósito. Uma rede não é a realidade social, é um modelo de um tipo de relação, num período, segundo uma fonte.

        Quanto às lacunas, há investigação sólida. @kossinets2006 simulou a ausência de pessoas e de ligações em redes reais e mostrou que as medidas se distorcem de forma previsível e que o maior perigo está nos **limites** mal definidos. Num arquivo familiar, a pessoa que guardou as cartas é central por construção. Dizer que ela "ocupa o centro" descreve o arquivo antes de descrever a sociedade.
    - tipo: caso
      titulo: A ascensão dos Médicis
      md: |
        @padgett1993 codificaram, a partir da historiografia, os laços de casamento, negócio, amizade e patronato entre as famílias da elite de Florença na primeira metade do século XV. Os Médicis não eram os mais ricos nem os mais nobres. Ocupavam uma posição singular: ligavam famílias que **não se ligavam entre si**, casando com umas e negociando com outras.

        A interpretação vai além da medida. Como os seus aliados dependiam deles e não uns dos outros, Cosimo podia agir sem declarar intenções, numa *ação robusta* que cada lado lia à sua maneira. A rede explica a possibilidade e o contexto político explica o uso. É por juntar as duas coisas que o artigo é tão citado.
    - tipo: tendencias
      titulo: Redes históricas em escala
      md: |
        @ahnert2020 defendem a rede como linguagem comum entre humanidades e ciências, desde que se discuta o que cada área perde na tradução. Nos arquivos de Estado ingleses, @ahnert2015 reconstituíram a correspondência protestante clandestina e seguiram o efeito das execuções sobre a estrutura, com destaque para pessoas de grau baixo que mantinham o conjunto unido.

        O tratado de @newman2018 e o curso de Stanford sobre aprendizagem em grafos [@cs224w] mostram para onde vai a vertente técnica: modelos que aprendem representações de nós para prever ligações em falta. Em história, a ligação prevista é uma hipótese a procurar no arquivo.
    codigo:
      titulo: E se tivéssemos perdido um quinto das cartas?
      md: |
        Retira ao acaso 20% das cartas, mil vezes, e regista quem fica em primeiro lugar segundo duas medidas. Depois faz a experiência mais dura: retira a pessoa cujo arquivo se conservou.
      code: |
        import csv, random
        from collections import Counter, defaultdict

        with open("dados/rede_correspondencia.csv", encoding="utf-8") as f:
            cartas = [(l["origem"], l["destino"]) for l in csv.DictReader(f) for _ in range(int(l["cartas"]))]

        def vizinhos(lista):
            v = defaultdict(set)
            for a, b in lista:
                v[a].add(b)
                v[b].add(a)
            return v

        def intermediacao(v):
            """Algoritmo de Brandes para grafos sem pesos."""
            total = dict.fromkeys(v, 0.0)
            for s in v:
                dist, cam, pais, ordem = {s: 0}, defaultdict(int, {s: 1}), defaultdict(list), [s]
                for x in ordem:
                    for w in v[x]:
                        if w not in dist:
                            dist[w] = dist[x] + 1
                            ordem.append(w)
                        if dist[w] == dist[x] + 1:
                            cam[w] += cam[x]
                            pais[w].append(x)
                dep = defaultdict(float)
                for w in reversed(ordem):
                    for x in pais[w]:
                        dep[x] += cam[x] / cam[w] * (1 + dep[w])
                    if w != s:
                        total[w] += dep[w] / 2
            return total

        random.seed(2026)
        medidas = {"correspondentes": lambda v: {k: len(x) for k, x in v.items()}, "intermediação": intermediacao}
        for nome, medida in medidas.items():
            primeiro = Counter()
            for _ in range(1000):
                r = medida(vizinhos(random.sample(cartas, int(len(cartas) * 0.8))))
                topo = max(r.values())
                empatados = [k for k in r if r[k] == topo]
                for k in empatados:
                    primeiro[k] += 1 / len(empatados)
            print(f"Primeiro lugar em {nome}:", ", ".join(f"{k} {n / 1000:.0%}" for k, n in primeiro.most_common(3)))

        sem = vizinhos([c for c in cartas if "Amélia Sarmento" not in c])
        r = intermediacao(sem)
        print("\\nSem Amélia Sarmento, mais intermediação:", ", ".join(sorted(r, key=lambda k: -r[k])[:3]))
        print("Pessoas que desaparecem da rede:", sorted(set(vizinhos(cartas)) - set(sem) - {"Amélia Sarmento"}))
    ficha:
      fundamentos: 'Teoria dos grafos e perspetiva relacional: a posição numa estrutura de relações explica possibilidades de ação. O grafo é um modelo com limites e tipos de ligação decididos por quem investiga.'
      objetivos: Descrever estruturas de relação entre pessoas, obras, lugares ou conceitos; identificar posições, grupos e pontes; comparar redes.
      pressupostos:
      - Limites da rede definidos
      - Ligações do mesmo tipo e comparáveis
      - Lacunas conhecidas
      - Medida coerente com o que circula
      procedimento:
      - Definir nós, ligações e limites
      - Extrair com proveniência
      - Descrever a estrutura global
      - Escolher medidas
      - Testar robustez e modelo nulo
      - Visualizar com sobriedade
      - Regressar às fontes
      ferramentas: Gephi, NetworkX, igraph, Palladio; nodegoat para dados históricos.
      vantagens:
      - Mostra estruturas invisíveis em biografias isoladas
      - Vocabulário partilhado entre disciplinas
      - Aplica-se a muitos tipos de relação
      limites:
      - Muito sensível a lacunas e ao limite escolhido
      - Achata qualidade e duração das relações
      - Grafos grandes são ilegíveis
      escolher: Quando a pergunta é sobre relações e posições. Se interessa o conteúdo de cada relação, começa pelas cartas; se são atributos, usa estatística.
      avaliar:
      - Estabilidade perante a remoção de dados
      - Comparação com redes aleatórias
      - Definição pública das ligações
      - Correspondência com leituras das fontes
    termos:
    - termo: Grafo
      def: Conjunto de nós e de ligações entre eles, com ou sem direção e peso.
    - termo: Intermediação
      def: Medida de quantos caminhos mais curtos entre outras pessoas passam por um nó.
    - termo: Modelo nulo
      def: Rede de comparação gerada ao acaso com algumas propriedades da rede observada.
    - termo: Limite da rede
      def: Regra que decide que nós e ligações pertencem ao estudo.
    - termo: Rede egocentrada
      def: Rede vista a partir de uma pessoa, como a que resulta do seu arquivo.
    seminario:
    - 'O que circula na tua rede: objetos, notícias, estatuto? Que medida corresponde a essa circulação?'
    - Se só se conservasse o arquivo de Joaquim Ferraz, como mudaria o retrato desta sociabilidade?
    - A ação robusta dos Médicis poderia deduzir-se só do grafo? Que fontes foram necessárias?
    leituras:
    - hagberg2008
    - easley2010
  analise-redes-sociais:
    seccoes:
    - tipo: historia
      titulo: Da aldeia norueguesa às bancas de Harvard
      md: |
        A noção de rede como instrumento sociológico formou-se em estudos concretos: comunidades piscatórias, bairros urbanos africanos, fábricas. O grupo de Harrison White, em Harvard, deu-lhe forma matemática nos anos 1970, e daí saíram trabalhos que ainda organizam a área. @breiger1974 formulou a **dualidade**: as pessoas ligam-se por pertencerem aos mesmos grupos, e os grupos ligam-se por partilharem pessoas. @granovetter1973 mostrou que as informações novas, por exemplo sobre empregos, chegam sobretudo por laços fracos.

        @emirbayer1997 tirou a consequência filosófica: a unidade da análise social é a relação, e não a pessoa ou a sociedade.
    - tipo: teoria
      titulo: Buracos, pontes e fechamento
      md: |
        Duas teorias explicam vantagens opostas. Para @burt1992, quem liga grupos que não se conhecem ocupa um **buraco estrutural** e ganha informação e controlo. Para a tradição do capital social, a vantagem está no **fechamento**: num grupo em que todos se conhecem, há confiança e sanção. As duas podem ser verdadeiras para coisas diferentes, inovar e cooperar.

        @erikson2013 mostra que a disciplina assenta em duas bases incompatíveis. O **formalismo**, herdeiro de Simmel e Kant, procura formas que valem independentemente do conteúdo. O **relacionismo** entende que o significado se produz nas relações e não se separa do contexto. Muitos artigos usam medidas do primeiro e argumentos do segundo.
    - tipo: metodo
      titulo: Trabalhar com afiliações
      md: |
        1. **Constrói a matriz** pessoa × associação e guarda-a como dado principal.
        2. **Analisa os dois modos** antes de projetar: quantas associações por pessoa, quantas pessoas por associação.
        3. **Projeta com pesos.** Partilhar um grémio de cinco membros aproxima mais do que partilhar uma mútua de quinhentos.
        4. **Usa a dupla projeção,** pessoas e associações, para reduzir a perda de informação, como propõem @everett2013.
        5. **Compara com o acaso,** mantendo os totais de cada lado, para saber que laços excedem o esperado [@neal2014].
        6. **Cruza com atributos:** profissão, bairro, género.
        7. **Valida com fontes:** atas, listas de presença, obituários.

        O manual de @wasserman1994 continua a ser a referência para definições.
    - tipo: debate
      titulo: Coincidir não é conhecer
      md: |
        A projeção transforma uma pertença comum numa ligação entre pessoas. Uma associação com cem sócios gera 4950 laços, e a maioria deles nunca se terá falado. @neal2014 propõe conservar só os laços que ultrapassam o que se esperaria ao acaso, e a escolha do modelo de acaso passa a ser parte do argumento.

        O segundo problema é ético e político. As mesmas técnicas servem para vigiar. Uma lista de sócios de um sindicato foi, em muitos regimes, um instrumento de repressão, e um grafo de pessoas vivas pode voltar a sê-lo. Anonimizar nomes não basta, porque a estrutura identifica.
    - tipo: caso
      titulo: A Comuna de Paris, bairro a bairro
      md: |
        Marx via na Comuna de 1871 a ação de uma classe. @gould1991 testou a ideia com a composição dos batalhões da Guarda Nacional e as baixas de cada bairro. Encontrou uma resistência ligada às redes de **vizinhança**: os batalhões recrutavam por rua, e os bairros cujos habitantes se alistavam em batalhões de zonas vizinhas influenciavam-se mutuamente.

        A transformação urbana do Segundo Império criara bairros operários periféricos, em que as pessoas se conheciam por morar perto e não por partilhar o ofício. A conclusão não elimina a classe. Mostra que a mobilização passou por organizações formais sobrepostas a laços informais, e que nenhuma das duas camadas chegaria sozinha.
    - tipo: tendencias
      titulo: Redes múltiplas e redes no tempo
      md: |
        As análises recentes abandonam a ideia de uma só rede. As mesmas pessoas ligam-se por parentesco, crédito, vizinhança e associação, e o que interessa é como umas relações arrastam as outras. Acrescenta-se o tempo: laços que se formam, duram e acabam, com modelos estatísticos próprios que verás na unidade sobre estrutura social.

        Outra mudança é a cautela com dados digitais. Uma lista de seguidores parece uma rede social perfeita, e regista apenas aquilo que a plataforma decidiu chamar *seguir*. O manual aberto de @easley2010 é um bom sítio para ver juntas a sociologia, a economia e a informática destes fenómenos.
    codigo:
      titulo: Laços que o acaso não explica
      md: |
        Projeta a rede com pesos que descontam o tamanho da associação e compara a mistura de profissões com a de mil redes baralhadas que mantêm quantas associações tem cada pessoa e quantos membros tem cada associação.
      code: |
        import csv, random
        from collections import defaultdict
        from itertools import combinations

        with open("dados/rede_associacoes.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))
        pares = [(l["pessoa"], l["associacao"]) for l in linhas]
        profissao = {l["pessoa"]: l["profissao"] for l in linhas}

        def projetar(pares):
            membros = defaultdict(set)
            for p, a in pares:
                membros[a].add(p)
            laco = defaultdict(float)
            for ms in membros.values():
                for x, y in combinations(sorted(ms), 2):
                    laco[x, y] += 1 / (len(ms) - 1)
            return laco

        laco = projetar(pares)
        print("Laços mais fortes")
        for (x, y), w in sorted(laco.items(), key=lambda k: (-k[1], k[0]))[:4]:
            print(f"  {w:.2f}  {x} ({profissao[x]}) e {y} ({profissao[y]})")

        def mistura(laco):
            """Peso dos laços entre profissões diferentes, em proporção do total."""
            return sum(w for (x, y), w in laco.items() if profissao[x] != profissao[y]) / sum(laco.values())

        def baralhar(pares, trocas=200):
            ps = list(pares)
            existentes = set(ps)
            for _ in range(trocas):                      # troca associações entre duas pessoas, sem mudar totais
                i, j = random.sample(range(len(ps)), 2)
                (p1, a1), (p2, a2) = ps[i], ps[j]
                if (p1, a2) in existentes or (p2, a1) in existentes:
                    continue
                existentes -= {(p1, a1), (p2, a2)}
                existentes |= {(p1, a2), (p2, a1)}
                ps[i], ps[j] = (p1, a2), (p2, a1)
            return ps

        random.seed(2026)
        obs = mistura(laco)
        nulas = [mistura(projetar(baralhar(pares))) for _ in range(1000)]
        print(f"\\nLaços entre profissões diferentes: {obs:.0%}")
        print(f"Em redes baralhadas: média {sum(nulas) / 1000:.0%}; valor igual ou menor em {sum(v <= obs for v in nulas) / 1000:.1%} dos casos")
    ficha:
      fundamentos: 'Sociologia relacional, com duas raízes em tensão: o formalismo, que estuda formas de relação, e o relacionismo, que liga a relação ao seu significado. A posição estrutural é entendida como recurso e como constrangimento.'
      objetivos: Explicar difusão, apoio, poder, mobilização ou mobilidade a partir das relações entre pessoas e organizações.
      pressupostos:
      - Relações observáveis ou inferíveis de afiliações
      - População delimitada
      - Medidas adequadas ao tipo de laço
      - Ética compatível com dados de pessoas
      procedimento:
      - Definir população e relações
      - Recolher por inquérito, observação ou arquivo
      - Guardar os dois modos
      - Projetar com pesos
      - Medir posições e grupos
      - Comparar com modelos nulos
      - Cruzar com atributos
      - Validar com fontes
      ferramentas: UCINET, statnet e RSiena em R, NetworkX, Gephi; PNet para modelos exponenciais.
      vantagens:
      - Explica além dos atributos individuais
      - Liga o micro ao macro
      - Aproveita listas e atas
      limites:
      - Laços inferidos podem não ter existido
      - Exige dados quase completos
      - Risco de vigilância
      escolher: Quando se supõe que o comportamento depende de quem está ligado a quem. Se as relações forem só pano de fundo, uma análise de grupos chega.
      avaliar:
      - Justificação do tipo de laço
      - Tratamento de ausências
      - Teste contra o acaso
      - Proteção das pessoas representadas
    termos:
    - termo: Rede de dois modos
      def: Rede entre dois tipos de nós, como pessoas e associações.
    - termo: Projeção
      def: Transformação de uma rede de dois modos numa rede entre nós do mesmo tipo.
    - termo: Laço fraco
      def: Relação pouco intensa, que costuma ligar círculos diferentes [@granovetter1973].
    - termo: Buraco estrutural
      def: Ausência de ligação entre grupos, que dá vantagem a quem os liga [@burt1992].
    - termo: Homofilia
      def: Tendência para que pessoas parecidas se liguem entre si.
    seminario:
    - Numa associação de quinhentos sócios, que fonte te diria quem se conhecia realmente?
    - A Comuna explicada pela vizinhança é uma tese formalista ou relacionista? Usa a distinção de Erikson.
    - Que informação retirarias de um grafo de sindicalistas antes de o publicar, se alguns estivessem vivos?
    leituras:
    - easley2010
  visualizacao-dados:
    seccoes:
    - tipo: historia
      titulo: Gráficos para persuadir
      md: |
        William Playfair publicou em 1786 os primeiros gráficos de linhas e de barras para mostrar o comércio inglês. @friendly2008 descreve o século XIX como uma idade de ouro, com mapas temáticos, diagramas de mortalidade e álbuns estatísticos, seguida de décadas em que os gráficos pareceram pouco sérios face às fórmulas.

        A partir dos anos 1970, a área refez-se em três frentes: a semiologia de @bertin1967, que descreveu as variáveis visuais e o que cada uma consegue exprimir; a estética funcional de @tufte2001; e a experiência, com @cleveland1984 a medir com que rigor as pessoas leem posições, comprimentos, ângulos e áreas.
    - tipo: teoria
      titulo: Codificar e descodificar
      md: |
        Um gráfico **codifica** números em propriedades visuais, e quem lê faz a operação inversa. @cleveland1984 ordenaram as codificações pela exatidão: posição numa escala comum, comprimento, ângulo, área, cor. Daí a superioridade habitual das barras e dos pontos sobre os círculos.

        @wilkinson2005 deu à construção uma **gramática**. Um gráfico compõe-se de dados, transformações, escalas, coordenadas e formas geométricas. Um gráfico circular é um gráfico de barras empilhadas em coordenadas polares. A ideia está por trás das bibliotecas atuais, e obriga a perguntar pelo que se quer exprimir e não pelo tipo de gráfico.

        A revisão de @franconeri2021 junta a isto os limites da atenção. Vê-se depressa a forma geral e a média; comparar pares específicos é lento. O desenho deve, por isso, guiar para a comparação que interessa.
    - tipo: metodo
      titulo: Do inquérito ao gráfico honesto
      md: |
        1. **Escreve a frase** que o gráfico deve permitir verificar.
        2. **Escolhe a codificação** mais exata para essa comparação.
        3. **Ordena pelos valores** ou por uma ordem com sentido, nunca pelo alfabeto por preguiça.
        4. **Começa as barras em zero.** Nas linhas, escolhe uma escala que mostre a variação relevante e assinala-a.
        5. **Mostra a incerteza e o número de casos.**
        6. **Põe no título a conclusão,** e na legenda a fonte, a população e as exclusões.
        7. **Testa com alguém** que não conhece os dados e pergunta-lhe o que viu.
        8. **Verifica o acesso:** contraste, daltonismo, descrição textual.

        O manual aberto de @wilke2019 tem exemplos comentados de cada decisão.
    - tipo: debate
      titulo: Quanta tinta?
      md: |
        Para @tufte2001, cada traço que não representa dados é ruído. @bateman2010 testaram a ideia com gráficos ilustrados de um infografista muito criticado, e encontraram compreensão igual e **memória melhor** ao fim de semanas. A discussão continua, porque a memória de um boneco não é a mesma coisa que a memória do argumento.

        Outra crítica vem de quem estuda poder. @dignazio2020 lembram que a aparência limpa e neutra é uma retórica: esconde quem recolheu os dados e quem ficou de fora. Propõem incluir emoção e contexto quando fazem parte do tema. O inquérito desta lição fala de pessoas que não conseguem pagar a casa, e a pergunta é legítima: que gráfico permitiria não o esquecer?
    - tipo: caso
      titulo: Os retratos de dados de W. E. B. Du Bois
      md: |
        Para a Exposição Universal de Paris de 1900, o sociólogo W. E. B. Du Bois e os seus estudantes da Universidade de Atlanta desenharam à mão cerca de sessenta gráficos sobre a população negra dos Estados Unidos: educação, propriedade, ocupações, migrações [@dubois2018].

        São inventivos (espirais, barras dobradas, cores intensas) e têm um programa. Numa época em que a estatística era usada para sustentar a inferioridade racial, mostravam, com dados oficiais, o progresso de uma população a que se negavam direitos. As escolhas formais seguem o argumento. Uma barra em espiral lê-se pior do que uma reta, e obrigava o visitante a parar.
    - tipo: tendencias
      titulo: Enganar, inferir, conversar
      md: |
        @pandey2015 mediram o efeito de distorções comuns: eixos truncados, áreas em vez de comprimentos e proporções alteradas levam a exagerar as diferenças de modo sistemático. @wainer1984 já tinha satirizado as mesmas práticas, com regras para mostrar mal os dados.

        Uma ideia mais recente liga a visualização à estatística. @wickham2010 propõem a **inferência visual**: esconder o gráfico real entre outros feitos com dados baralhados. Se ninguém o distingue, o padrão que julgavas ver não se afasta do acaso. É simples, e serve para grupos de investigação e para salas de aula. O programa da Universidade de Washington [@cse512] trata estes temas em conjunto com a interação.
    codigo:
      titulo: Encontra o gráfico verdadeiro
      md: |
        Quatro gráficos de rendimento por idade. Um tem os dados do inquérito; nos outros, os rendimentos foram baralhados. Escolhe antes de veres a solução.
      code: |
        import csv, random
        from humancode import grafico_pontos

        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            linhas = [l for l in csv.DictReader(f) if l["idade"].isdigit() and l["rendimento"].isdigit()]
        idade = [int(l["idade"]) for l in linhas]
        rendimento = [int(l["rendimento"]) for l in linhas]

        random.seed()                                  # diferente de cada vez que executas
        paineis = [rendimento] + [random.sample(rendimento, len(rendimento)) for _ in range(3)]
        ordem = random.sample(range(4), 4)
        for n, k in enumerate(ordem, 1):
            grafico_pontos([{"nome": "", "x": x, "y": y} for x, y in zip(idade, paineis[k])],
                           titulo=f"Painel {n}", eixo_x="idade", eixo_y="rendimento")

        print("Em que painel há uma relação diferente das outras? Se hesitas, a relação é fraca.")
        print("Para saber a solução, acrescenta: print(ordem.index(0) + 1)")
    ficha:
      fundamentos: Psicologia da perceção, semiologia gráfica e estatística exploratória. Um gráfico é um argumento codificado visualmente, cuja leitura depende de capacidades percetivas e de convenções culturais.
      objetivos: Explorar dados, verificar análises e comunicar resultados de forma rigorosa e legível.
      pressupostos:
      - Codificação adequada à tarefa
      - Público conhecido
      - Escalas e exclusões declaradas
      - Dados com qualidade suficiente para o nível de pormenor
      procedimento:
      - Formular a comparação
      - Escolher a codificação
      - Desenhar versões alternativas
      - Mostrar incerteza
      - Anotar e intitular
      - Testar com leitores
      - Garantir acessibilidade
      - Publicar dados e código
      ferramentas: ggplot2, Matplotlib, Vega-Lite, Datawrapper, RAWGraphs; simuladores de daltonismo.
      vantagens:
      - Revela o que os resumos escondem
      - Comunica depressa
      - Facilita a crítica
      limites:
      - Pode exagerar ou esconder
      - Depende de literacia gráfica
      - Reduz pessoas a marcas
      escolher: Em quase todas as análises com números, para explorar e para comunicar. Quando há dois ou três valores, uma frase ou uma tabela é melhor.
      avaliar:
      - Quem lê recupera a comparação correta
      - Escalas honestas
      - Incerteza visível
      - Conformidade com critérios de acessibilidade
    termos:
    - termo: Variável visual
      def: Propriedade gráfica (posição, tamanho, cor, forma) que pode representar dados [@bertin1967].
    - termo: Gramática dos gráficos
      def: Descrição de um gráfico como composição de dados, escalas, coordenadas e formas [@wilkinson2005].
    - termo: Fator de mentira
      def: Razão entre o tamanho do efeito no gráfico e nos dados [@tufte2001].
    - termo: Inferência visual
      def: Comparação de um gráfico com outros gerados ao acaso para avaliar se o padrão se distingue [@wickham2010].
    - termo: Rácio dados-tinta
      def: Proporção da tinta de um gráfico que representa dados.
    seminario:
    - Desenha o mesmo resultado para um relatório técnico e para uma assembleia de moradores. O que muda legitimamente?
    - Du Bois escolheu formas menos exatas. Defende a escolha com a investigação sobre memória e atenção.
    - Que decisão do teu último gráfico não conseguirias justificar se te perguntassem?
    leituras:
    - cse512
  visualizacao-informacao:
    seccoes:
    - tipo: historia
      titulo: Usar a visão para pensar
      md: |
        A visualização de informação nasceu nos anos 1980 e 1990, com ecrãs capazes de animar milhares de objetos. A coletânea de @card1999 fixou o programa no subtítulo, *usar a visão para pensar*, e distinguiu-a da visualização científica: aqui os dados são abstratos e **não têm forma própria**. Uma hierarquia de arquivo não se parece com nada; alguém escolhe a metáfora.

        Ben Shneiderman procurava uma maneira de ver que ficheiros enchiam um disco partilhado e inventou o *treemap*, retângulos dentro de retângulos com área proporcional ao tamanho [@shneiderman1992]. Pouco depois resumiu a experiência num lema: primeiro a visão geral, depois a ampliação e o filtro, por fim o pormenor a pedido [@shneiderman1996].
    - tipo: teoria
      titulo: Quatro níveis onde se pode falhar
      md: |
        @munzner2009 propõe pensar o desenho em quatro níveis encaixados: o **problema** das pessoas, a **abstração** de dados e tarefas, a **codificação** visual e a interação, e o **algoritmo**. Cada nível tem os seus erros e a sua forma de validação. Um programa muito rápido pode mostrar bem os dados errados às pessoas erradas.

        Aplicado a um fundo de arquivo: o problema é de quem nunca o consultou; a abstração é uma árvore com datas e quantidades; a codificação pode ser uma lista indentada, um treemap ou um diagrama; o algoritmo só interessa quando há milhares de documentos.

        A norma internacional de descrição arquivística [@isadg] já contém uma teoria da visualização: descrever do geral para o particular, dar em cada nível só a informação que lhe pertence e não a repetir abaixo.
    - tipo: metodo
      titulo: Dar a ver uma coleção
      md: |
        1. **Entrevista quem consulta** e quem descreve, e faz uma lista de tarefas concretas.
        2. **Caracteriza os dados:** hierarquia, tempo, quantidades, lacunas de descrição.
        3. **Esboça em papel** três codificações diferentes.
        4. **Escolhe a que serve a tarefa principal,** e não a mais vistosa.
        5. **Dá sempre um caminho até ao documento.**
        6. **Representa o não descrito,** porque a ausência também é informação para quem consulta.
        7. **Observa pessoas** a usar um protótipo, sem as ajudar.
        8. **Documenta e prevê o fim:** quem mantém isto daqui a cinco anos?
    - tipo: debate
      titulo: Procurar ou passear?
      md: |
        O lema de Shneiderman supõe alguém com uma tarefa. @dork2011 propõem outra figura, o **flâneur** da informação, que percorre uma coleção com curiosidade, muda de escala e se deixa surpreender. @whitelaw2015 critica, na mesma linha, a caixa de pesquisa vazia, que só mostra algo a quem já sabe o que pedir, e chama às alternativas *interfaces generosas*.

        @drucker2011 leva a crítica ao fundamento: a visualização trouxe das ciências naturais a ideia de que os dados são dados, quando nas humanidades são sempre **capta**, tomados e interpretados. @lamqaddam2021 procuram uma ponte. Pedem que cada marca no ecrã possa mostrar as camadas de sentido por baixo dela, do número à fonte e ao contexto.
    - tipo: caso
      titulo: Os desenhos de um rei
      md: |
        Frederico Guilherme IV da Prússia deixou milhares de desenhos e esboços, digitalizados por uma fundação de Berlim. @glinka2017 desenharam uma visualização que os dispõe por ano, em pilhas de miniaturas, com temas selecionáveis e ampliação contínua desde a totalidade da coleção até ao traço de um único desenho.

        Três opções merecem estudo. As imagens são o próprio gráfico, e não pontos que as representam. As datas incertas têm lugar próprio, sem serem forçadas a um ano. E a passagem entre a visão geral e o pormenor faz-se sem mudar de ecrã, o que mantém o contexto. O artigo descreve também o que não funcionou e as negociações com quem catalogava.
    - tipo: tendencias
      titulo: Castelos de areia
      md: |
        @hinrichs2019 defendem as visualizações como **castelos de areia**: construções provisórias em que o valor está em construir e discutir. Contra a exigência de produtos acabados, argumentam que um protótipo que obrigou uma equipa a definir o que é um tema já produziu conhecimento.

        @windhager2019 reviram dezenas de sistemas para coleções culturais e notaram a escassez de avaliações e a dominância da linha de tempo e da grelha. No plano técnico, as bibliotecas que ligam dados a elementos da página [@bostock2011] tornaram possível desenhar formas novas sem começar do nada, o que transferiu a dificuldade para onde devia estar: decidir o que mostrar.
    codigo:
      titulo: O tempo do fundo, nível a nível
      md: |
        Uma visão geral que junta hierarquia e cronologia: cada unidade de descrição ocupa o seu período. Os buracos entre o que a série promete e os documentos que existem ficam visíveis.
      code: |
        import csv

        with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
            unidades = list(csv.DictReader(f))

        def anos(datas):
            p = [int(x) for x in datas.split("-")]
            return p[0], p[-1]

        inicio, fim, passo = 1840, 1950, 2
        print(" " * 44 + "".join(f"{a:<10}" for a in range(inicio, fim, 20)))
        for u in unidades:
            nivel = u["codigo"].count("/") - 1
            a, b = anos(u["datas"])
            simbolo = {"fundo": "=", "secção": "=", "série": "-", "documento": "●"}[u["nivel"]]
            linha = [simbolo if a <= ano + passo - 1 and ano <= b else " " for ano in range(inicio, fim, passo)]
            print(f"{'  ' * nivel + u['titulo'][:40 - 2 * nivel]:<44}{''.join(linha)}")

        print("\\nSéries e a parte do seu período coberta por documentos descritos")
        for s in (u for u in unidades if u["nivel"] == "série"):
            a, b = anos(s["datas"])
            cobertos = set()
            for d in unidades:
                if d["nivel"] == "documento" and d["codigo"].startswith(s["codigo"] + "/"):
                    x, y = anos(d["datas"])
                    cobertos |= set(range(x, y + 1))
            print(f"  {s['titulo']:<32} {len(cobertos):>2} de {b - a + 1} anos")
    ficha:
      fundamentos: Cognição externa, interação pessoa-computador e, nas humanidades, teoria crítica da representação. Dá forma visual a estruturas abstratas para apoiar exploração e raciocínio.
      objetivos: Tornar compreensível a estrutura de coleções, hierarquias, textos ou relações; apoiar a descoberta e o acesso.
      pressupostos:
      - Tarefas e públicos conhecidos
      - Metadados suficientemente consistentes
      - Metáfora visual adequada à estrutura
      - Ligação permanente às fontes
      procedimento:
      - Estudar pessoas e tarefas
      - Abstrair dados
      - Esboçar alternativas
      - Construir protótipos
      - Avaliar com utilizadores
      - Representar lacunas e incerteza
      - Planear a manutenção
      ferramentas: D3, Observable, Vega; RAWGraphs para experimentar; VIKUS Viewer para coleções de imagens.
      vantagens:
      - Mostra a totalidade de uma coleção
      - Convida à exploração
      - Expõe lacunas da descrição
      limites:
      - Curva de aprendizagem
      - Manutenção cara
      - Metáforas podem sugerir relações inexistentes
      escolher: Para coleções e estruturas complexas que se consultam muitas vezes. Para uma comparação de valores, um gráfico simples é melhor.
      avaliar:
      - Cumprimento de tarefas por pessoas do público
      - Descobertas não previstas
      - Validação em cada nível do desenho
      - Sustentabilidade técnica
    termos:
    - termo: Treemap
      def: Representação de uma hierarquia por retângulos encaixados de área proporcional [@shneiderman1992].
    - termo: Capta
      def: Termo proposto para lembrar que os dados são tomados e interpretados, e não dados [@drucker2011].
    - termo: Interface generosa
      def: Interface que mostra a riqueza da coleção antes de pedir uma pesquisa [@whitelaw2015].
    - termo: Modelo encaixado
      def: Quadro de quatro níveis para desenhar e validar visualizações [@munzner2009].
    - termo: Descrição multinível
      def: Princípio arquivístico de descrever do geral para o particular, sem repetição [@isadg].
    seminario:
    - Classifica uma falha de um sítio de arquivo que conheces num dos quatro níveis de Munzner.
    - Como mostrarias o que o arquivo perdeu ou destruiu?
    - O que seria, para a tua coleção, um castelo de areia útil?
    leituras:
    - bostock2011
`;export{e as default};