var e=`course: texto-leitura-computacional
lessons:
  mineracao-texto:
    seccoes:
    - tipo: historia
      titulo: Da indexação automática à mineração
      md: |
        @luhn1958, engenheiro da IBM, propôs que um programa escolhesse as frases mais importantes de um artigo a partir da frequência das palavras, com um raciocínio que ainda se usa: as muito frequentes são gramaticais, as muito raras são acidentais, e a informação está no meio. @sparckjones1972 completou a ideia do lado contrário: uma palavra discrimina tanto mais quanto **menos documentos** a contiverem. Da junção das duas nasceu a ponderação *tf-idf*.

        A expressão *mineração de texto* é dos anos 1990. @hearst1999 pediu rigor no seu uso: procurar documentos relevantes é recuperação de informação; minerar é descobrir o que **ninguém escreveu**, por exemplo uma ligação entre dois factos que só aparecem em artigos diferentes. Boa parte do que hoje se chama mineração é, nesse sentido, descrição, o que também tem valor.
    - tipo: teoria
      titulo: Estatística de um objeto muito desigual
      md: |
        As palavras distribuem-se de forma extremamente desigual. A regularidade associada a @zipf1949 diz que a frequência de uma palavra é aproximadamente inversa à sua posição na lista: a segunda aparece metade das vezes da primeira, a décima um décimo. Metade do vocabulário de um corpus ocorre uma única vez.

        Isto tem três consequências para quem conta:

        - as médias por palavra dizem pouco e as comparações dominam-se por meia dúzia de termos;
        - o vocabulário **cresce** com o corpus, e a riqueza lexical de textos de tamanho diferente não se compara com uma divisão simples;
        - quase toda a informação específica está em palavras raras, para as quais a evidência é fraca.

        A ponderação responde a uma pergunta de discriminação. @salton1988 compararam centenas de combinações e fixaram a prática: frequência no documento, vezes raridade na coleção, com normalização pelo comprimento.
    - tipo: metodo
      titulo: Do corpus à tabela, com decisões à vista
      md: |
        Cada etapa de preparação é uma hipótese. Passar tudo a minúsculas junta "Rosa" e "rosa". Retirar palavras gramaticais apaga "nós" e "eles", que podem ser o centro de uma análise política. @denny2018 testaram as 128 combinações possíveis de sete decisões comuns e mostraram que, em métodos não supervisionados, a escolha pode alterar as conclusões. Propõem relatar a sensibilidade dos resultados a essa escolha.

        Um percurso defensável: descreve o corpus antes de o contar; fixa a unidade de análise; escreve a lista de paragem e justifica cada exceção; conta de duas maneiras, em ocorrências e em **documentos** onde o termo aparece; compara com um corpus de referência; e, para cada termo saliente, lê pelo menos dez contextos.
    - tipo: debate
      titulo: Quantidade não é representatividade
      md: |
        @michel2011 reuniram cerca de cinco milhões de livros digitalizados e propuseram estudar a cultura com curvas de frequência, sob o nome *culturómica*. @pechenick2015 mostraram o que se escondia na amostra: cada livro conta uma vez, seja muito ou pouco lido, e a proporção de literatura científica aumenta ao longo do século XX. Uma parte das "tendências culturais" reflete a mudança do tipo de livro.

        A discussão generaliza-se a qualquer arquivo de imprensa. Um jornal que passa a publicar um suplemento de imobiliário faz subir "habitação" sem que o debate público tenha mudado.
    - tipo: caso
      titulo: Teoria social com texto em massa
      md: |
        @evans2016 organizam a literatura sociológica por aquilo que se quer inferir: a atenção coletiva, as relações sociais, os estados e identidades de quem escreve, e o jogo social da comunicação. A lista serve de teste para uma pergunta. "Que palavras dominam os textos sobre habitação?" mede atenção de um jornal; não mede preocupação de quem lê nem a situação do mercado.

        No arquivo desta lição, com sessenta notícias inventadas, a contagem de "rendas" diz-te de que falam aqueles textos. Para passar à frase "a cidade está preocupada com as rendas" precisas de uma teoria sobre como as redações escolhem assuntos, e de outra fonte.
    - tipo: tendencias
      titulo: Texto que já vem transformado
      md: |
        A mineração trabalha cada vez mais sobre representações densas (vetores) em vez de contagens, porque aproximam sinónimos e captam contexto. O ganho em cobertura tem um custo em **explicação**: uma frequência verifica-se à mão, uma distância entre vetores não.

        A outra mudança é jurídica. A diretiva europeia de 2019 sobre direitos de autor criou uma exceção para a prospeção de textos e dados com fins de investigação científica, por organismos de investigação e instituições de património com acesso legítimo às obras. Os programas de mestrado, como o de Leiden [@leidentdm], ensinam as duas coisas juntas: o método e as condições de acesso.
    codigo:
      titulo: A lei de Zipf e o vocabulário que não para de crescer
      md: |
        Verifica a regularidade em dois conjuntos: entrevistas e notícias. Num texto escrito por pessoas, muitas formas ocorrem uma só vez: cerca de metade em corpora grandes, mais ainda em textos curtos. O corpus de imprensa não tem nenhuma, sinal de que foi montado com frases repetidas para esta lição. A lei de Zipf também serve para desconfiar de um corpus.
      code: |
        import csv, re
        from collections import Counter

        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            noticias = " ".join(n["texto"] for n in csv.DictReader(f))
        with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:
            entrevistas = f.read()

        def palavras(texto):
            return re.findall(r"[a-zà-ÿ]+", texto.lower())

        for nome, texto in [("entrevistas", entrevistas), ("notícias", noticias)]:
            ps = palavras(texto)
            contagem = Counter(ps)
            hapax = sum(1 for n in contagem.values() if n == 1)
            print(f"{nome}: {len(ps)} ocorrências, {len(contagem)} formas, {hapax / len(contagem):.0%} ocorrem uma só vez")

        # Posição × frequência devia ser aproximadamente constante
        contagem = Counter(palavras(entrevistas))
        print("posição  palavra     frequência  produto")
        for i, (p, n) in enumerate(contagem.most_common(), 1):
            if i in (1, 2, 5, 10, 20, 50):
                print(f"{i:>7}  {p:<10} {n:>10} {i * n:>8}")

        # Riqueza lexical (formas / ocorrências) cai quando o texto cresce
        ps = palavras(entrevistas)
        for corte in (50, 100, 200, len(ps)):
            print(f"Primeiras {corte:>3} palavras: riqueza {len(set(ps[:corte])) / corte:.2f}")
    ficha:
      fundamentos: Assenta na hipótese distribucional (as palavras que ocorrem nos mesmos contextos têm sentidos próximos) e na ideia de que as frequências de um corpus são indícios de atenção, estilo ou uso. É um conhecimento de padrões agregados, probabilístico e dependente da construção do corpus.
      objetivos: Descrever grandes conjuntos de textos, encontrar termos característicos de grupos ou períodos, selecionar documentos para leitura e gerar hipóteses. Usa-se em sociologia, ciência política, história, estudos literários e saúde pública.
      pressupostos:
      - O corpus foi delimitado com critério e a sua composição é conhecida
      - A frequência de um termo relaciona-se com o fenómeno estudado
      - A segmentação em palavras é adequada à língua e à época dos textos
      - Os documentos são comparáveis depois de normalizados pelo tamanho
      procedimento:
      - Delimitar o corpus e descrever a sua composição
      - Normalizar os textos e escolher a unidade de análise
      - Construir a matriz de documentos e termos
      - Ponderar e comparar com uma referência
      - Ler contextos dos termos salientes
      - Testar a sensibilidade às decisões de preparação
      ferramentas: Python (coleções da biblioteca padrão, scikit-learn, spaCy), R (quanteda, tidytext), AntConc e Voyant Tools para exploração sem código.
      vantagens:
      - Escala de leitura inacessível a uma pessoa
      - Procedimento repetível e auditável
      - Deteta termos que a leitura dirigida ignora
      limites:
      - Perde ordem, ironia e contexto
      - Muito sensível à composição do corpus e ao pré-processamento
      - Descreve textos e não opiniões, leituras ou efeitos
      escolher: Indicada quando há demasiados textos para ler e a pergunta admite indicadores lexicais. Com menos de algumas dezenas de documentos curtos, a leitura aprofundada rende mais.
      avaliar:
      - Comparação com uma amostra codificada à mão
      - Estabilidade perante preparações alternativas
      - Plausibilidade dos contextos lidos
      - Documentação da composição do corpus
    termos:
    - termo: Matriz de documentos e termos
      def: Tabela em que cada linha é um documento, cada coluna um termo e cada célula uma contagem ou um peso.
    - termo: tf-idf
      def: Peso que aumenta com a frequência do termo no documento e diminui com o número de documentos que o contêm.
    - termo: Hápax
      def: Forma que ocorre uma única vez num corpus.
    - termo: Lei de Zipf
      def: Regularidade segundo a qual a frequência de uma palavra é aproximadamente inversa à sua posição na lista de frequências [@zipf1949].
    - termo: Corpus de referência
      def: Corpus usado como termo de comparação para saber o que é característico de outro.
    seminario:
    - 'Aplica a distinção de Hearst: que descoberta, no arquivo de imprensa, seria mineração e não apenas recuperação?'
    - Identifica no teu corpus uma mudança de composição que possa ser confundida com uma mudança de conteúdo.
    - Que palavras de uma lista de paragem normal nunca retirarias numa análise de discursos políticos? Porquê?
    leituras:
    - hovy2020
  processamento-linguagem-natural:
    seccoes:
    - tipo: historia
      titulo: Regras, contagens, redes
      md: |
        A área nasceu com a tradução. Em janeiro de 1954, uma demonstração pública da IBM e da Universidade de Georgetown traduziu cerca de sessenta frases de russo para inglês com seis regras gramaticais, e prometeu-se a solução em poucos anos [@hutchins2004]. A promessa falhou, e com ela o financiamento. Entre os trabalhos dessa época ficou o ELIZA, que imitava uma terapeuta com substituições de texto. @weizenbaum1966 escreveu-o para mostrar como é superficial a conversa com uma máquina e surpreendeu-se com a facilidade com que as pessoas lhe atribuíam compreensão.

        Nos anos 1980 e 1990, a estatística substituiu as regras, apoiada em corpora anotados e em ideias que vinham de @shannon1948. A partir de 2017, uma arquitetura baseada em mecanismos de atenção [@vaswani2017] permitiu pré-treinar modelos em enormes quantidades de texto e adaptá-los a cada tarefa [@devlin2019].
    - tipo: teoria
      titulo: Forma, uso e sentido
      md: |
        Todos os sistemas estatísticos assentam na **hipótese distribucional**: conhece-se uma palavra pelas companhias em que anda. A partir dela, medem-se associações. A *informação mútua pontual* compara a frequência com que duas palavras ocorrem juntas com a que se esperaria se fossem independentes [@church1990]. "Alojamento local" tem associação forte; "a casa" não.

        A medida tem um defeito conhecido, que é favorecer pares raríssimos. @dunning1993 propôs a razão de verosimilhança, que tem em conta a quantidade de evidência, e é por isso a escolha habitual para termos e colocações.

        Se a distribuição basta para o sentido é outra questão. @bender2020 argumentam que um sistema treinado só com forma não pode aprender significado, entendido como relação entre a forma e uma intenção comunicativa sobre o mundo. Outras correntes respondem que parte do sentido é relacional e se aprende no uso. A disputa é filosófica e tem consequências práticas: determina que tarefas se podem confiar ao modelo sem verificação externa.
    - tipo: metodo
      titulo: Uma cadeia de decisões que se acumulam
      md: |
        A cadeia clássica separa frases, separa palavras, classifica gramaticalmente, reduz ao lema e reconhece entidades. Os erros **propagam-se**: se cada uma de cinco etapas acerta 95% dos casos, a cadeia toda acerta cerca de 77%, supondo erros independentes.

        Para português há dificuldades próprias. As contrações ("da", "nele") juntam duas palavras; os clíticos com hífen ("dir-lhe-ei") partem o verbo; as grafias anteriores a 1911 confundem ferramentas treinadas com textos atuais. Antes de usar uma ferramenta, avalia-a numa amostra **tua**: cem frases anotadas à mão, precisão e cobertura por categoria, e uma lista dos erros mais frequentes.
    - tipo: debate
      titulo: Papagaios estocásticos?
      md: |
        @bender2021 criticaram a corrida a modelos cada vez maiores por três vias: custo ambiental e concentração de meios; dados recolhidos sem documentação, que sobrerrepresentam quem já domina a escrita na rede; e o risco de se tomar por compreensão um texto que é apenas plausível. A metáfora do *papagaio estocástico* ficou.

        Os críticos da crítica apontam que os modelos resolvem tarefas que exigem generalização. Para quem investiga sociedades, a parte menos contestada é também a mais útil: um modelo traz consigo o retrato linguístico de um conjunto de textos que não foi descrito, e as suas classificações herdam-no.
    - tipo: caso
      titulo: Modelos para o português
      md: |
        Uma língua com muitos falantes pode ter poucos recursos. O BERTimbau foi o primeiro modelo do género BERT treinado de raiz para o português do Brasil e superou o modelo multilingue nas tarefas testadas, incluindo o reconhecimento de entidades [@bertimbau]. O projeto Albertina, com participação da Universidade de Lisboa, seguiu-se com versões separadas para o português europeu e para o brasileiro [@albertina].

        A separação importa. Um modelo treinado sobretudo com textos brasileiros trata formas europeias como desvios, e a quantidade de dados disponíveis para cada variante é muito desigual. Quem estuda cartas do Minho do século XIX está ainda mais longe dos dados de treino, e deve contar com desempenhos inferiores aos anunciados.
    - tipo: tendencias
      titulo: Uma cadeia, um modelo, uma instrução
      md: |
        A cadeia de ferramentas especializadas está a ser absorvida por modelos gerais a que se pede cada tarefa por palavras. As competências de base mantêm-se necessárias por uma razão de método: é preciso saber o que é um lema ou uma entidade para avaliar a resposta. O programa de Stanford [@cs224n] continua a ensinar a sequência completa, das representações vetoriais aos grandes modelos, e o manual de @jurafsky2025 é atualizado ao mesmo ritmo.

        Para humanidades, a investigação mais ativa trata a adaptação a textos históricos e a línguas com poucos dados, onde alguns milhares de exemplos bem anotados valem mais do que um modelo maior.
    codigo:
      titulo: Duas maneiras de medir quem anda com quem
      md: |
        Compara a informação mútua e a razão de verosimilhança nos pares de palavras do corpus. A primeira premeia pares raros; a segunda pede evidência.
      code: |
        import csv, re
        from collections import Counter
        from math import log, log2

        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            textos = [n["texto"].lower() for n in csv.DictReader(f)]
        with open("dados/stopwords_pt.txt", encoding="utf-8") as f:
            paragem = set(f.read().split())

        uni, bi = Counter(), Counter()
        for t in textos:
            for frase in re.split(r"[.!?;:]", t):
                ps = re.findall(r"[a-zà-ÿ]+", frase)
                uni.update(ps)
                bi.update((a, b) for a, b in zip(ps, ps[1:]) if a not in paragem and b not in paragem)
        N = sum(uni.values())

        def pmi(par):
            a, b = par
            return log2(bi[par] * N / (uni[a] * uni[b]))

        def verosimilhanca(par):
            a, b = par
            k11, k12, k21 = bi[par], uni[a] - bi[par], uni[b] - bi[par]
            k22 = N - k11 - k12 - k21
            def termo(k, linha, coluna):
                return k * log(k * N / (linha * coluna)) if k > 0 else 0
            return 2 * (termo(k11, k11 + k12, k11 + k21) + termo(k12, k11 + k12, k12 + k22)
                        + termo(k21, k21 + k22, k11 + k21) + termo(k22, k21 + k22, k12 + k22))

        for nome, medida in [("Informação mútua", pmi), ("Razão de verosimilhança", verosimilhanca)]:
            topo = sorted(bi, key=lambda p: (-medida(p), p))[:6]
            print(nome)
            for p in topo:
                print("  ", " ".join(p), "| juntas:", bi[p], "| valor:", round(medida(p), 1))
    ficha:
      fundamentos: Trata a língua como sistema de formas com regularidades estatísticas, a partir da hipótese distribucional e da teoria da informação. Oscila entre modelos de regras (competência) e modelos treinados em dados (uso), com posições divergentes sobre se a forma basta para o sentido.
      objetivos: Converter texto em estrutura analisável (frases, palavras, lemas, categorias, entidades, relações) para pesquisa, contagem, extração de informação ou anotação assistida.
      pressupostos:
      - A ferramenta foi treinada numa língua, variedade e época próximas das do corpus
      - As categorias usadas (nome, lugar, verbo) são as que a investigação precisa
      - Os erros de uma etapa são conhecidos antes de se passar à seguinte
      procedimento:
      - Definir a tarefa e as categorias
      - Anotar à mão uma amostra de avaliação
      - Escolher e aplicar a ferramenta
      - Medir precisão e cobertura por categoria
      - Analisar os erros e adaptar
      - Aplicar ao corpus e relatar o erro estimado
      ferramentas: spaCy, Stanza e NLTK; modelos pré-treinados distribuídos pela biblioteca Transformers; para português, BERTimbau e Albertina.
      vantagens:
      - Dá acesso a unidades linguísticas e não só a cadeias de caracteres
      - Reduz muito o trabalho de anotação
      - Há padrões de avaliação estabelecidos
      limites:
      - Desempenho desigual entre variedades, géneros e épocas
      - Erros que se propagam ao longo da cadeia
      - Modelos grandes são opacos e trazem enviesamentos dos dados de treino
      escolher: Indicado quando a pergunta depende de categorias linguísticas ou de entidades. Para contar palavras simples, uma expressão regular é mais transparente.
      avaliar:
      - Precisão, cobertura e medida F numa amostra própria
      - Desempenho por subgrupo e por género textual
      - Concordância entre anotadores na amostra de referência
    termos:
    - termo: Segmentação (tokenization)
      def: Divisão do texto em unidades, em geral palavras ou partes de palavras.
    - termo: Lema
      def: Forma de dicionário que representa todas as formas flexionadas.
    - termo: Entidade mencionada
      def: Expressão que designa uma pessoa, lugar, organização ou data.
    - termo: Informação mútua pontual
      def: Medida da associação entre duas palavras em relação ao que seria de esperar por acaso [@church1990].
    - termo: Pré-treino
      def: Treino geral de um modelo em grandes quantidades de texto, antes da adaptação a uma tarefa.
    - termo: Medida F
      def: Média harmónica da precisão e da cobertura.
    seminario:
    - Reproduz o argumento de Bender e Koller com um exemplo da tua área. Que evidência faria alguém mudar de posição?
    - 'Planeia a avaliação de um reconhecedor de nomes próprios em cartas do século XIX: amostra, categorias, medida e limiar de aceitação.'
    - Que consequências tem, para a investigação em português europeu, usar um modelo treinado com maioria de textos brasileiros?
    leituras:
    - hovy2020
  modelacao-topicos:
    seccoes:
    - tipo: historia
      titulo: Da indexação semântica aos tópicos probabilísticos
      md: |
        O problema de partida era de pesquisa: quem procura "automóvel" não encontra documentos que dizem "carro". @deerwester1990 reduziram a matriz de termos e documentos a poucas dimensões, de modo que palavras com distribuições semelhantes ficassem próximas. O método funcionava e não tinha interpretação estatística clara.

        @blei2003 deram-lha com a *alocação latente de Dirichlet* (LDA), que é também o centro da tese de David Blei em Berkeley [@blei2004]. A ideia é uma história sobre como os textos poderiam ter surgido: cada documento mistura tópicos em certas proporções, cada tópico é uma distribuição de palavras, e cada palavra é tirada de um deles. Dados os textos, o algoritmo infere as misturas mais plausíveis. A técnica saiu da informática e, por volta de 2010, estava nas ciências sociais e nos estudos literários.
    - tipo: teoria
      titulo: O que é um tópico?
      md: |
        Formalmente, um tópico é uma **distribuição de probabilidade sobre o vocabulário**. Chamar-lhe "habitação" é uma interpretação. Entre as duas coisas cabe quase todo o debate metodológico.

        @dimaggio2013 defendem que há uma afinidade real com a sociologia da cultura. O modelo admite que o mesmo termo pertença a tópicos diferentes (*polissemia*), que um documento tenha várias vozes (*heteroglossia*) e que o sentido venha das relações. Um tópico pode funcionar como **enquadramento**: não apenas de que se fala, mas de que ponto de vista.

        Três pressupostos merecem ser ditos em voz alta: a ordem das palavras não conta, a ordem dos documentos não conta e o número de tópicos é escolhido por quem analisa. O terceiro não tem resposta certa. Mudar de dez para trinta tópicos é mudar a escala do mapa.
    - tipo: metodo
      titulo: Estimar, interpretar, validar
      md: |
        1. **Prepara o corpus** e regista cada decisão, porque estes modelos são sensíveis a elas [@denny2018].
        2. **Estima vários modelos** com números diferentes de tópicos e várias sementes aleatórias.
        3. **Interpreta cada tópico** pelas palavras mais prováveis, pelas mais **exclusivas** e pelos documentos em que é dominante. Só as palavras não chegam.
        4. **Dá nome no fim** e guarda a lista de palavras ao lado do nome.
        5. **Valida com pessoas.** No teste do intruso, junta-se às palavras de um tópico uma palavra estranha; se ninguém a distingue, o tópico não é coerente [@chang2009].
        6. **Valida com o exterior:** um tópico sobre cheias deve subir quando houve cheias.
        7. **Trata os tópicos residuais** com honestidade: há sempre alguns que juntam restos.
    - tipo: debate
      titulo: Boas medidas, maus tópicos
      md: |
        @chang2009 mostraram que os modelos com melhor ajuste estatístico podem ser **menos** interpretáveis para pessoas. A área respondeu com medidas automáticas de coerência, que passaram a decidir que modelo é melhor. @hoyle2021 reexaminaram-nas e verificaram que exageram diferenças entre modelos que as pessoas não distinguem, e concluem que a avaliação automática da área está desligada do uso real.

        Nas humanidades, a crítica vem de outro lado: ao apresentar uma lista de palavras como tema, arrisca-se a dar por objetivo o que resultou de afinações sucessivas até "fazer sentido". A melhor defesa é publicar o que não fez sentido.
    - tipo: caso
      titulo: Um século de crítica literária
      md: |
        @goldstone2014 modelaram cerca de treze mil artigos de revistas de estudos literários publicados ao longo de mais de um século. Encontraram mudanças que a história da disciplina, contada por escolas e polémicas, não registava: transformações lentas de vocabulário, como a ascensão de termos ligados à interpretação e a erosão de outros ligados à filologia, sem um momento de rutura.

        O estudo é também exemplar no modo de apresentar. Os autores publicaram uma interface para percorrer o modelo inteiro, discutem tópicos difíceis de nomear e comparam modelos com parâmetros diferentes. A modelação serviu para **contestar uma periodização** e não para a ilustrar.
    - tipo: tendencias
      titulo: Covariáveis e vetores
      md: |
        O modelo estrutural de tópicos permite que a proporção de cada tópico dependa de características do documento (ano, partido, grupo experimental), com medidas de incerteza. @roberts2014 aplicam-no a respostas abertas de inquéritos, um uso em que o ganho sobre a codificação manual é evidente.

        Outra família abandona a história generativa: representa documentos por vetores de um modelo de linguagem, agrupa-os e descreve os grupos por palavras características [@grootendorst2022]. Resulta bem em textos curtos. Perde-se a mistura (cada documento fica, por regra, num só grupo) e ganha-se uma dependência de um modelo treinado noutro lado.
    ficha:
      fundamentos: 'Modelo generativo probabilístico: supõe que os textos resultam da mistura de distribuições latentes de palavras. É um método indutivo de descoberta de padrões, cuja leitura como temas, discursos ou enquadramentos depende de quem investiga.'
      objetivos: Explorar coleções extensas, resumir o seu conteúdo, seguir a presença de temas no tempo ou entre grupos e escolher documentos para leitura.
      pressupostos:
      - Documentos descritíveis como saco de palavras
      - Número de tópicos definido por quem analisa
      - Vocabulário estável no período estudado
      - Textos com extensão suficiente para misturar temas
      procedimento:
      - Preparar o corpus e registar as decisões
      - Estimar vários modelos
      - Interpretar palavras e documentos representativos
      - Nomear e descrever os tópicos
      - Validar com testes humanos e com fontes exteriores
      - Relatar tópicos não interpretáveis
      ferramentas: MALLET, Gensim, tomotopy e scikit-learn; stm em R; BERTopic para abordagens com vetores.
      vantagens:
      - Não exige categorias prévias
      - Admite vários temas por documento
      - Permite percorrer milhares de textos com um mapa
      limites:
      - Instável perante mudanças de parâmetros
      - Interpretação sujeita a viés de confirmação
      - Fraco em textos muito curtos e em corpora pequenos
      escolher: Útil para descobrir e não para medir uma categoria já definida. Para essa, usa codificação manual ou classificação supervisionada.
      avaliar:
      - Teste do intruso com várias pessoas
      - Estabilidade entre sementes e números de tópicos
      - Correspondência com acontecimentos ou metadados conhecidos
      - Leitura de documentos de cada tópico
    termos:
    - termo: Alocação latente de Dirichlet
      def: Modelo em que cada documento é uma mistura de tópicos e cada tópico uma distribuição de palavras [@blei2003].
    - termo: Variável latente
      def: Quantidade não observada que o modelo infere a partir dos dados.
    - termo: Coerência
      def: Grau em que as palavras de um tópico formam um conjunto com sentido.
    - termo: Teste do intruso
      def: Prova em que pessoas procuram a palavra que não pertence ao tópico [@chang2009].
    - termo: Exclusividade
      def: Grau em que uma palavra é característica de um só tópico.
    - termo: Enquadramento
      def: Seleção e realce de certos aspetos de um assunto, que sugere uma interpretação.
    seminario:
    - Duas pessoas dão nomes diferentes ao mesmo tópico. O que se faz com esse desacordo?
    - Que hipótese historiográfica da tua área poderias contestar, como Goldstone e Underwood, e que resultado te faria recuar?
    - Se as medidas de coerência não captam o que as pessoas acham útil, como escolherias o número de tópicos num artigo?
    leituras:
    - hovy2020
  analise-sentimentos:
    seccoes:
    - tipo: historia
      titulo: Do diferencial semântico às estrelas dos filmes
      md: |
        Medir a carga afetiva das palavras é um projeto da psicologia. @osgood1957 pediram a pessoas que situassem conceitos em escalas entre adjetivos opostos e encontraram três dimensões recorrentes: avaliação (bom ou mau), potência e atividade. @russell1980 propôs um círculo com dois eixos, valência e ativação, que explica porque *raiva* e *tristeza* são ambas negativas e muito diferentes.

        A informática chegou ao tema pelo comércio. @pang2002 classificaram críticas de cinema como positivas ou negativas, usando as estrelas como verdade, e repararam que era mais difícil do que classificar por assunto: as críticas constroem expectativas para depois as contrariar. A expressão *análise de sentimentos* fixou-se nesses anos, e com ela a redução de Osgood à primeira das três dimensões.
    - tipo: teoria
      titulo: Sentimento de quem, sobre quê?
      md: |
        Um número entre −1 e 1 esconde quatro perguntas: quem sente (quem escreve, uma personagem, uma fonte citada), em relação a quê (a política, o ministro, o tempo), que afeto (medo, indignação, esperança) e expresso por que meio (vocabulário, ironia, pontuação).

        Numa notícia, a dificuldade agrava-se. "A polícia deteve o autor do homicídio" tem palavras negativas e descreve algo que muitos leitores consideram positivo. O **tom** do vocabulário, a **avaliação** de um ator e a **emoção** suscitada são três construtos. Os dicionários medem o primeiro e são citados como se medissem os outros.

        A validade de um dicionário também depende do domínio. "Imprevisível" é elogio num filme e defeito num travão.
    - tipo: metodo
      titulo: Medir tom sem se enganar
      md: |
        1. **Define o construto** e o alvo, por escrito.
        2. **Escolhe um dicionário** da língua e do domínio. Para português, o SentiLex reúne adjetivos e outras formas usadas para julgar pessoas, com polaridade atribuída ao alvo [@sentilex].
        3. **Trata a negação e os intensificadores.** "Não é mau" não é a soma de duas negativas.
        4. **Normaliza** pelo número de palavras e guarda a **cobertura**, isto é, a proporção de palavras do texto que existem no dicionário.
        5. **Codifica à mão uma amostra** e compara.
        6. **Compara grupos** com intervalos de incerteza, porque textos curtos dão valores muito variáveis.
        7. **Lê os extremos:** os dez textos mais positivos e os dez mais negativos.
    - tipo: debate
      titulo: Os dicionários servem?
      md: |
        @young2012 construíram um dicionário a partir de vários recursos, testaram-no contra codificação humana de notícias e defenderam a sua validade para o tom político. @vanatteveldt2021 repetiram o exercício em títulos de economia neerlandeses e compararam codificadores treinados, trabalhadores de plataformas, vários dicionários e aprendizagem automática. Os humanos ficaram muito à frente; a aprendizagem automática a seguir; os dicionários concordaram pouco com a referência e pouco entre si.

        A conclusão dos autores é prática: não há atalho para a validação, e um dicionário nunca se deve usar sem ser testado no material em causa.
    - tipo: caso
      titulo: Duzentos sistemas e os nomes das pessoas
      md: |
        @kiritchenko2018 submeteram a mais de duzentos sistemas frases iguais, mudando só o nome ou o pronome da pessoa. "Fulana está zangada" devia ter a mesma intensidade para qualquer fulana. Mais de três quartos dos sistemas deram, em pelo menos uma emoção, valores consistentemente mais altos para um género ou para nomes associados a um grupo racial.

        A diferença era pequena em cada frase e sistemática no conjunto. Uma comparação de "tom" entre notícias sobre bairros diferentes, feita com uma ferramenta deste tipo, pode medir o enviesamento da ferramenta. O ensaio que os autores usaram é fácil de repetir: frases-modelo e substituições.
    - tipo: tendencias
      titulo: Classificar com contexto, medir com cautela
      md: |
        Os modelos pré-treinados captam negação e parte da ironia, e há versões multilingues afinadas com publicações de redes sociais, com avaliação também em português [@barbieri2022]. O erro diminui e muda de natureza, porque deixa de ser possível apontar a palavra responsável.

        Na ciência política e na comunicação, a tendência é abandonar o sentimento geral a favor de construtos definidos: posição sobre uma proposta, atribuição de culpa, incivilidade. É um regresso à análise de conteúdo, com melhores ferramentas e a mesma obrigação de definir primeiro.
    codigo:
      titulo: A palavra "não" e a cobertura do dicionário
      md: |
        Mede o tom com e sem tratamento da negação e calcula quantas palavras de cada texto o dicionário conhece. Uma cobertura baixa torna a pontuação quase aleatória.
      code: |
        import csv, re
        from statistics import mean

        with open("dados/lexico_sentimento.csv", encoding="utf-8") as f:
            lexico = {l["palavra"]: int(l["polaridade"]) for l in csv.DictReader(f)}
        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            noticias = list(csv.DictReader(f))

        NEGACAO = {"não", "nem", "nunca", "jamais", "sem"}

        def tom(texto, com_negacao=True, janela=3):
            ps = re.findall(r"[a-zà-ÿ]+", texto.lower())
            soma = conhecidas = 0
            for i, p in enumerate(ps):
                if p in lexico:
                    conhecidas += 1
                    inverte = com_negacao and any(q in NEGACAO for q in ps[max(0, i - janela):i])
                    soma += -lexico[p] if inverte else lexico[p]
            return soma, conhecidas / len(ps)

        for frase in ["O desemprego não desceu", "Sem esperança e sem apoio", "O bairro não é mau"]:
            print(f"{frase!r}: sem negação {tom(frase, False)[0]:+}, com negação {tom(frase)[0]:+}")

        print("Tema           n   tom    cobertura  textos sem nenhuma palavra conhecida")
        for tema in sorted({n["tema"] for n in noticias}):
            r = [tom(n["texto"]) for n in noticias if n["tema"] == tema]
            print(f"{tema:<12} {len(r):>3}  {mean(s for s, _ in r):+.2f}  {mean(c for _, c in r):>8.1%}  {sum(c == 0 for _, c in r):>4}")
    ficha:
      fundamentos: Parte da psicologia dimensional do afeto (valência, ativação) e da hipótese de que o vocabulário avaliativo exprime uma atitude. A inferência do texto para a emoção é indireta e tem de ser justificada.
      objetivos: Estimar o tom de textos, comparar a avaliação de atores ou assuntos e seguir a evolução no tempo. Usa-se em comunicação política, marketing, saúde pública e estudos literários.
      pressupostos:
      - O construto (tom, avaliação, emoção) está definido
      - O alvo da avaliação é conhecido
      - O dicionário ou modelo adequa-se à língua e ao domínio
      - A ironia é rara ou foi tratada
      procedimento:
      - Definir o construto e o alvo
      - Codificar à mão uma amostra
      - Escolher dicionário ou modelo
      - Tratar negação e intensificadores
      - Validar contra a amostra
      - Aplicar, com cobertura e incerteza
      - Ler os casos extremos
      ferramentas: SentiLex para português; dicionários gerais em quanteda; modelos pré-treinados multilingues; classificadores próprios em scikit-learn.
      vantagens:
      - Barato e rápido em grandes quantidades
      - Com dicionário, cada resultado é explicável
      - Permite séries temporais longas
      limites:
      - Fraca validade fora do domínio de origem
      - Confunde assunto com avaliação
      - Enviesamentos por género, origem e variedade linguística
      escolher: Só quando a pergunta é mesmo sobre valência. Para posições políticas ou enquadramentos, define categorias próprias e codifica-as.
      avaliar:
      - Correlação e medida F contra codificação humana
      - Cobertura do dicionário por grupo
      - Teste de substituição de nomes
      - Leitura dos textos extremos
    termos:
    - termo: Valência
      def: Dimensão positiva ou negativa de um afeto.
    - termo: Ativação
      def: Intensidade fisiológica associada a uma emoção, da calma à agitação [@russell1980].
    - termo: Dicionário de polaridade
      def: Lista de palavras com um valor afetivo atribuído.
    - termo: Cobertura do dicionário
      def: Proporção das palavras do texto que constam do dicionário.
    - termo: Teste de substituição
      def: Avaliação que altera um só elemento (um nome) e verifica se a resposta muda.
    seminario:
    - Formula três construtos diferentes escondidos na pergunta "as notícias sobre turismo são mais positivas?". Qual consegues medir?
    - Se os dicionários falham na validação, porque continuam a ser tão usados? Discute razões práticas e institucionais.
    - Desenha um teste de substituição para detetar enviesamento em relação a bairros de uma cidade portuguesa.
    leituras:
    - hovy2020
  analise-conteudo-fiabilidade:
    seccoes:
    - tipo: historia
      titulo: Medir o acordo para poder confiar
      md: |
        A exigência de que duas pessoas cheguem ao mesmo código nasceu com a análise de conteúdo quantitativa. Durante décadas bastou a percentagem de acordo, até se notar que duas pessoas que codificam ao acaso também concordam, e tanto mais quanto menos categorias houver. @cohen1960 propôs o *kappa*, que desconta o acordo esperado por acaso. @krippendorff2018 desenvolveu um coeficiente mais geral, o *alfa*, que aceita vários codificadores, dados em falta e diferentes níveis de medida.

        A linguística computacional herdou o problema quando precisou de dados anotados para treinar sistemas. @artstein2008 fizeram a síntese das duas tradições e mostraram que os coeficientes diferem sobretudo na maneira de imaginar o acaso.
    - tipo: teoria
      titulo: O que é concordar por acaso?
      md: |
        A fórmula geral é simples: (acordo observado − acordo esperado) / (1 − acordo esperado). Toda a teoria está no segundo termo.

        O kappa de Cohen usa os **hábitos de cada pessoa**: se a Ana usa muito a categoria A e o Rui a usa pouco, isso entra no cálculo. O alfa de Krippendorff usa a distribuição conjunta de códigos e pergunta quanto desacordo haveria se os códigos fossem distribuídos ao acaso pelas unidades, sem olhar a quem os deu.

        Convém separar três conceitos. A **estabilidade** é a mesma pessoa repetir-se. A **reprodutibilidade** é outra pessoa chegar ao mesmo. A **exatidão** é coincidir com um padrão. Uma concordância alta garante a segunda, e nenhuma garante validade: duas pessoas podem partilhar o mesmo mal-entendido.
    - tipo: metodo
      titulo: Construir concordância com um livro de códigos
      md: |
        O ciclo é iterativo: definições, codificação independente de uma amostra, cálculo **por categoria**, discussão dos casos discordantes, revisão das definições, nova amostra. Cada volta usa material novo, ou mede-se a memória.

        @hayes2007 recomendam relatar o coeficiente com intervalo de confiança e discutem os requisitos de uma boa medida. Os limiares habituais (0,80 para conclusões firmes, 0,667 como mínimo para conclusões provisórias) vêm de Krippendorff e são convenções, que dependem do custo do erro. No relatório devem constar o número de codificadores, a formação que tiveram, o tamanho da amostra comum, o coeficiente por variável e o modo como se resolveram os desacordos.
    - tipo: debate
      titulo: O kappa engana? E faz falta na investigação qualitativa?
      md: |
        @feinstein1990 descreveram um paradoxo: com 90% de acordo pode obter-se um kappa próximo de zero, quando uma categoria é muito rara. O coeficiente está a dizer a verdade (concordar que quase tudo é *não* prova pouco) e frustra quem esperava um número alto. A resposta é mostrar a tabela e não esconder o coeficiente.

        Outra discussão é de princípio. Parte da investigação interpretativa rejeita a medida, porque o olhar de cada pessoa é uma riqueza e não um erro. @oconnor2020 examinam os argumentos e concluem que o uso depende do objetivo: é útil para dar transparência e forçar a explicitação, é inadequado como selo de objetividade.
    - tipo: caso
      titulo: Milhares de frases e muitas pessoas não especialistas
      md: |
        @benoit2016 pediram a trabalhadores de uma plataforma, sem formação em ciência política, que classificassem frases de programas eleitorais britânicos quanto à economia e à política social. Cada frase foi lida por várias pessoas, e a média das classificações reproduziu muito de perto as posições obtidas com especialistas.

        O argumento vai além do custo. O procedimento pode ser **repetido** por outra equipa, em dias, com as mesmas instruções. A reprodutibilidade deixa de se referir ao código de uma frase e passa a referir-se ao processo que gera os dados. Repara na condição: as tarefas eram pequenas, muito bem definidas e com perguntas de controlo.
    - tipo: tendencias
      titulo: E se o desacordo não for ruído?
      md: |
        @plank2022 chama *variação de rótulos humana* ao que se costumava eliminar por votação. Em tarefas como identificar ofensas, ironia ou inferências, as pessoas divergem de forma estável e por razões legítimas. A maioria apaga perspetivas minoritárias, e os modelos aprendem a certeza onde não a há.

        A proposta é guardar todas as anotações, treinar com distribuições e avaliar em função delas. Para a análise de conteúdo é um regresso interessante: o desacordo passa a dado, desde que se saiba **quem** discorda. Os modelos de linguagem, usados como mais um codificador [@gilardi2023], tornam a pergunta urgente, porque concordam muito consigo próprios e isso não é fiabilidade.
    codigo:
      titulo: 'O paradoxo: 90% de acordo e kappa quase nulo'
      md: |
        Calcula kappa e alfa em duas situações com o mesmo acordo observado. O segundo quadro tem uma categoria rara. O alfa nominal coincide quase com o kappa, com outra forma de imaginar o acaso.
      code: |
        from collections import Counter

        def acordo(a, b):
            return sum(x == y for x, y in zip(a, b)) / len(a)

        def kappa(a, b):
            n, ca, cb = len(a), Counter(a), Counter(b)
            pe = sum(ca[c] * cb[c] for c in set(a) | set(b)) / n**2
            return (acordo(a, b) - pe) / (1 - pe)

        def alfa_nominal(a, b):
            """Alfa de Krippendorff para dois codificadores, sem dados em falta."""
            n = 2 * len(a)
            todos = Counter(a) + Counter(b)
            do = 1 - acordo(a, b)
            de = 1 - sum(v * (v - 1) for v in todos.values()) / (n * (n - 1))
            return 1 - do / de

        def quadro(sim_sim, sim_nao, nao_sim, nao_nao):
            a = ["sim"] * (sim_sim + sim_nao) + ["não"] * (nao_sim + nao_nao)
            b = ["sim"] * sim_sim + ["não"] * sim_nao + ["sim"] * nao_sim + ["não"] * nao_nao
            return a, b

        for nome, q in [("Categorias equilibradas", (45, 5, 5, 45)), ("Categoria rara", (1, 5, 5, 89))]:
            a, b = quadro(*q)
            print(f"{nome:<24} acordo {acordo(a, b):.2f} | kappa {kappa(a, b):.2f} | alfa {alfa_nominal(a, b):.2f}")
    ficha:
      fundamentos: 'Tradição da análise de conteúdo sistemática, com a teoria da medida como base: um código só serve de dado se outra pessoa, com as mesmas instruções, o atribuir ao mesmo caso. Combina interpretação (na construção das categorias) com controlo estatístico (na sua aplicação).'
      objetivos: Transformar textos, imagens ou entrevistas em categorias comparáveis e demonstrar que a codificação não depende de quem codifica. É usada em comunicação, ciência política, educação, saúde e psicologia.
      pressupostos:
      - As categorias são exaustivas e mutuamente exclusivas
      - As unidades de codificação estão bem delimitadas
      - Os codificadores trabalham de forma independente
      - O acordo é desejável para a pergunta feita
      procedimento:
      - Definir unidades e categorias
      - Escrever o livro de códigos
      - Formar codificadores
      - Codificar em paralelo uma amostra
      - Calcular a concordância por variável
      - Rever definições e repetir
      - Codificar o conjunto e relatar
      ferramentas: Folhas de cálculo, ATLAS.ti, NVivo, MAXQDA, Taguette (livre); irr em R; krippendorff e scikit-learn em Python.
      vantagens:
      - Obriga a explicitar critérios
      - Permite dividir o trabalho por equipas
      - Dá dados comparáveis entre estudos
      limites:
      - Fiabilidade não garante validade
      - Categorias demasiado simples ganham concordância e perdem interesse
      - Coeficientes sensíveis a categorias raras
      escolher: Adequada quando há categorias definíveis e se quer comparar ou contar. Para explorar sentidos em profundidade, prefere análise temática reflexiva ou leitura aprofundada.
      avaliar:
      - Alfa ou kappa por variável, com intervalo
      - Análise qualitativa dos desacordos
      - Reaplicação a material novo
      - Confronto com um critério externo
    termos:
    - termo: Fiabilidade entre codificadores
      def: Grau em que pessoas independentes atribuem os mesmos códigos às mesmas unidades.
    - termo: Kappa de Cohen
      def: Concordância entre dois codificadores corrigida do acaso, com base nos hábitos de cada um [@cohen1960].
    - termo: Alfa de Krippendorff
      def: Coeficiente baseado no desacordo observado e esperado, válido para vários codificadores e níveis de medida.
    - termo: Paradoxo da prevalência
      def: Coeficiente baixo apesar de acordo alto, quando uma categoria domina [@feinstein1990].
    - termo: Variação de rótulos
      def: Divergência estável e legítima entre anotadores sobre o mesmo caso [@plank2022].
    seminario:
    - A Ana e a Beatriz discordam sempre no mesmo tipo de excerto. Que hipóteses formulas antes de mudar o livro de códigos?
    - Em que projeto teu a votação por maioria apagaria informação? Como a guardarias?
    - Um modelo de linguagem codifica os mesmos textos duas vezes com 99% de acordo. O que ficou demonstrado?
    leituras:
    - hovy2020
    - sicss
  leitura-distante:
    seccoes:
    - tipo: historia
      titulo: Uma provocação com antepassados
      md: |
        Franco Moretti lançou a expressão num ensaio de 2000 sobre literatura mundial [@moretti2000]: como ninguém pode ler tudo, é preciso aprender a **não ler**, e a distância é uma condição do conhecimento. Em 2005 deu exemplos em três formas emprestadas de outras disciplinas, gráficos, mapas e árvores [@moretti2005].

        @underwood2017 contesta a ideia de que tudo começou aí ou com os computadores. Mostra uma genealogia anterior, em que historiadores da literatura e sociólogos recolhiam amostras de livros e contavam características, com métodos das ciências sociais. O que define a leitura distante, nessa versão, é a prática de construir amostras e testar hipóteses sobre períodos longos, e não a ferramenta.
    - tipo: teoria
      titulo: Distância é um modelo
      md: |
        Moretti fala de *modelos abstratos*: uma curva do número de romances por ano é uma construção que elimina quase tudo para mostrar uma relação. O que se ganha é ver objetos que não têm escala humana, como o ciclo de vida de um género.

        @underwood2019 desloca a ênfase para os modelos preditivos usados como instrumento de interpretação. Treina-se um modelo para distinguir, por exemplo, ficção policial de outros romances, a partir de decisões de leitores do passado, e pergunta-se se o modelo de uma época reconhece as obras de outra. Se reconhece, a categoria tem continuidade. A exatidão não é o fim, é uma medida de **quão partilhada** era uma distinção.

        Esta posição chama-se perspetivismo: o modelo não descreve o que o género é, descreve o que certas pessoas consideravam que era.
    - tipo: metodo
      titulo: Séries longas sem ilusões
      md: |
        1. **Define a população e a amostra,** e escreve o que falta.
        2. **Escolhe a unidade de tempo** segundo a quantidade de texto, para que cada ponto tenha evidência suficiente.
        3. **Usa frequências relativas** e mostra o tamanho de cada período.
        4. **Suaviza com parcimónia** e deixa ver os pontos por baixo da curva.
        5. **Controla o género textual** e a publicação, que mudam a par do tempo.
        6. **Procura o termo e os seus sinónimos históricos.** "Turismo" pode ter sido "vilegiatura".
        7. **Desce às fontes** nos pontos de viragem: lê os artigos do ano em que a curva sobe.
    - tipo: debate
      titulo: O caso contra os estudos literários computacionais
      md: |
        @da2019 reexaminou vários trabalhos conhecidos e argumentou que os resultados robustos eram óbvios e os interessantes não eram robustos, com erros de estatística e de interpretação. Seguiu-se uma polémica longa, em que vários autores visados contestaram a reanálise e apontaram erros nela.

        Uma crítica mais construtiva é a de @bode2018. O problema de muita leitura distante, diz, é tratar uma coleção digital como se fosse o sistema literário. Propõe uma **edição académica do sistema literário**: um conjunto de dados descrito com o rigor de uma edição crítica, com a história da sua constituição e dos seus vazios. A qualidade do argumento depende do trabalho bibliográfico anterior ao algoritmo.
    - tipo: caso
      titulo: A América nos jornais neerlandeses
      md: |
        @wevers2017, numa tese de Utrecht, estudou como os Estados Unidos funcionaram como cultura de referência nos discursos sobre bens de consumo nos Países Baixos, entre 1890 e 1990. Usou milhões de páginas de jornais digitalizados, com atenção especial à **publicidade**, e combinou contagens, colocações e modelação com a leitura de anúncios escolhidos.

        Um dos méritos está na alternância de escalas. As séries indicam quando a associação entre um produto e a América se intensifica; os anúncios mostram o que ela significa em cada momento, da modernidade técnica à liberdade juvenil. A curva dá a pergunta, e a resposta vem do texto.
    - tipo: tendencias
      titulo: Mudança de sentido e corpora comparáveis
      md: |
        Uma frequência constante pode esconder uma palavra que mudou de sentido. @hamilton2016 treinam representações vetoriais para cada década e medem o deslocamento das palavras, com duas regularidades: as mais frequentes mudam mais devagar, e as mais polissémicas mudam mais depressa. O resultado foi discutido por poder depender em parte do método, o que estimulou testes de controlo.

        Em paralelo, constroem-se coleções comparáveis. A coleção literária europeia ELTeC reúne romances de cerca de 1840 a 1920 em muitas línguas, incluindo o português, com cem títulos por língua escolhidos segundo critérios comuns de data, extensão, género de quem escreve e presença no cânone [@eltec].
    codigo:
      titulo: A curva e a sua incerteza
      md: |
        Frequência relativa de um termo por década, com o número de textos de cada período e um intervalo por reamostragem de **artigos** (não de palavras, porque as palavras do mesmo artigo não são independentes).
      code: |
        import csv, re, random
        from collections import defaultdict

        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            noticias = list(csv.DictReader(f))

        ALVOS = {"turismo", "turistas", "turista", "alojamento"}
        por_decada = defaultdict(list)
        for n in noticias:
            ps = re.findall(r"[a-zà-ÿ]+", (n["titulo"] + " " + n["texto"]).lower())
            por_decada[int(n["ano"]) // 10 * 10].append((sum(p in ALVOS for p in ps), len(ps)))

        def por_mil(artigos):
            return 1000 * sum(a for a, _ in artigos) / sum(t for _, t in artigos)

        random.seed(2026)
        serie = []
        for decada in sorted(por_decada):
            artigos = por_decada[decada]
            amostras = sorted(por_mil(random.choices(artigos, k=len(artigos))) for _ in range(1000))
            print(f"{decada}: {por_mil(artigos):5.1f} por mil  (95%: {amostras[25]:.1f} a {amostras[975]:.1f})  {len(artigos)} artigos")
            serie.append((decada, round(por_mil(artigos), 1)))

        from humancode import grafico_linhas
        grafico_linhas(dict(serie), titulo="Presença do turismo na imprensa (fictícia)", unidade="por mil palavras")
    ficha:
      fundamentos: História e sociologia da literatura com métodos de amostragem, na linha da história serial. Trata o arquivo como população e o modelo abstrato como forma de conhecimento; na versão mais recente, adota um perspetivismo em que os modelos representam categorias de leitores situados.
      objetivos: 'Descrever e explicar mudanças em grandes conjuntos de textos ao longo do tempo ou do espaço: géneros, temas, estilos, reputações.'
      pressupostos:
      - O corpus representa de forma conhecida a produção estudada
      - Os indicadores textuais são comparáveis entre períodos
      - A digitalização não introduz diferenças sistemáticas entre épocas
      procedimento:
      - Definir população e amostra
      - Documentar metadados e lacunas
      - Escolher indicadores e normalizá-los
      - Construir séries com incerteza
      - Localizar mudanças
      - Ler textos dos pontos de viragem
      - Comparar com hipóteses históricas
      ferramentas: Python (pandas, scikit-learn) e R; ELTeC, HathiTrust e hemerotecas digitais como fontes; Voyant para exploração.
      vantagens:
      - Escala de séculos e milhares de obras
      - Inclui textos fora do cânone
      - Permite testar periodizações
      limites:
      - A coleção digital não é o sistema literário
      - Pouca atenção à forma e ao pormenor
      - Mudanças de sentido e de OCR podem parecer mudanças culturais
      escolher: Para perguntas sobre conjuntos e durações longas. Se a pergunta é sobre uma obra ou uma ambiguidade, começa pela leitura aprofundada.
      avaliar:
      - Descrição pública do corpus
      - Intervalos de incerteza e tamanho por período
      - Testes com amostras alternativas
      - Confronto com bibliografias e história do período
    termos:
    - termo: Leitura distante
      def: Estudo de grandes conjuntos de textos através de modelos e medidas, em vez da leitura integral de cada um [@moretti2000].
    - termo: História serial
      def: Corrente que constrói séries homogéneas de factos repetidos e compara a sua evolução.
    - termo: Modelação perspetivista
      def: Uso de modelos treinados com juízos de grupos situados para comparar as perspetivas desses grupos [@underwood2019].
    - termo: Cânone
      def: Conjunto de obras consagradas pelas instituições literárias e escolares.
    - termo: Deslocamento semântico
      def: Mudança do sentido de uma palavra ao longo do tempo, estimada pela mudança dos seus contextos.
    seminario:
    - Escreve a ficha de "edição académica" do corpus de imprensa desta lição, na linha de Bode. Que lacunas tens de declarar?
    - Da defende que resultados óbvios não justificam a computação. Um resultado óbvio com medida de incerteza tem algum valor?
    - Escolhe um termo atual e procura como se dizia há cem anos. Como tratarias a transição numa série?
    leituras:
    - eltec
  leitura-aprofundada:
    seccoes:
    - tipo: historia
      titulo: O exercício do poema sem nome
      md: |
        Em Cambridge, nos anos 1920, I. A. Richards distribuiu aos alunos poemas sem título nem autor e pediu-lhes que os comentassem. O resultado, analisado em *Practical criticism* [@richards1929], mostrou leituras cheias de respostas prontas, e o autor propôs um treino de atenção às palavras. Nos Estados Unidos, a chamada Nova Crítica transformou a prática em doutrina. @brooks1947 defendeu que o sentido de um poema está na sua estrutura de tensões e que parafraseá-lo é uma heresia.

        @smith2016 reconstrói um século de usos da expressão e mostra que *close reading* designou coisas diferentes, da explicação de texto escolar à desconstrução, e que só recentemente, em contraste com a leitura distante, ganhou a aparência de um método único.
    - tipo: teoria
      titulo: Repetição, ritmo e foco
      md: |
        A computação ajuda onde a leitura aprofundada já tinha conceitos formais. @genette1972 distinguiu, na narrativa, a **ordem**, a **duração** e a **frequência**: contar uma vez o que aconteceu uma vez, contar uma vez o que aconteceu muitas. A duração tem um correlato mensurável, a quantidade de texto por unidade de tempo contado.

        @barthes1970 fez outra coisa: partiu uma novela de Balzac em 561 pequenas unidades de leitura e comentou cada uma segundo cinco códigos. É uma anotação sistemática antes dos computadores. Mostra também que a segmentação é interpretação, porque as fronteiras não estavam no texto.

        A concordância muda a **forma de ver**. Lida na vertical, apaga o fio da história e revela hábitos: o que precede sempre a palavra *água*, com que verbos aparece.
    - tipo: metodo
      titulo: Alternar entre a página e a concordância
      md: |
        1. **Lê o texto inteiro** sem ferramentas, duas vezes, e escreve a tua hipótese.
        2. **Escolhe palavras** por essa leitura e não pela lista de frequências.
        3. **Faz a concordância** com contexto suficiente e lê-a na vertical.
        4. **Marca a posição** das ocorrências ao longo do texto: concentram-se no início, no fim, nas viragens?
        5. **Mede o ritmo:** comprimento das frases, pontuação, diálogo.
        6. **Procura o que falta:** palavras esperadas que não aparecem.
        7. **Regressa à página** e reescreve a hipótese, citando as passagens.

        O critério de sucesso é o passo 7. Se a concordância não mudou nada na leitura, foi decoração.
    - tipo: debate
      titulo: O computador deforma a leitura?
      md: |
        Uma reserva frequente é que a máquina favorece o que é repetido, quando a força de um texto pode estar num desvio único. É verdade para listas de frequência, e menos para concordâncias, que também localizam ausências e exceções.

        Outra reserva, mais séria, diz respeito ao objeto. @mccurdy2016 juntaram especialistas em visualização e poetas para desenhar uma ferramenta que mostra as relações sonoras de um poema. Num poema, som, sintaxe e sentido alteram-se uns aos outros enquanto se lê, e uma representação que fixa uma só leitura perde o que interessa a quem o lê de perto. A ferramenta útil é a que deixa ver várias relações ao mesmo tempo. @ramsay2011 tira partido desta ideia e propõe a **deformação** deliberada (inverter a ordem, isolar os verbos) como maneira de ver de novo.
    - tipo: caso
      titulo: O corpo das personagens de Dickens
      md: |
        A equipa de Michaela Mahlberg estudou as pausas na fala das personagens de Dickens, em que o narrador intercala um gesto: *"…", disse ele, com as mãos nos bolsos, "…"*. Com uma plataforma que separa a fala do resto do texto [@clic], conseguiu pesquisar só dentro dessas interrupções e ler as concordâncias.

        @mahlberg2016 mostram que certos gestos repetidos individualizam personagens, enquanto outros passam despercebidos e constroem um fundo de vida social. A observação liga uma medida textual (repetição num lugar preciso) a uma teoria da leitura (como se formam personagens na mente de quem lê). Sem a separação da fala, uma decisão de codificação, o padrão estaria diluído.
    - tipo: tendencias
      titulo: Ler ao perto e ao longe na mesma página
      md: |
        @janicke2017 reviram dezenas de projetos de visualização de texto em humanidades e verificaram que a maioria procura combinar as duas escalas: mapas de calor sobre a página, alinhamento de versões, ligação de um gráfico às passagens que o compõem. A dificuldade recorrente é fazer com que o caminho de volta ao texto seja imediato.

        Há também um uso novo a acompanhar com espírito crítico: pedir a um modelo de linguagem uma leitura aprofundada. O que se obtém é um género escolar, verosímil e atento a temas, com citações que é preciso confirmar palavra por palavra. Pode servir como o conjunto de respostas prontas que Richards recolheu, isto é, como ponto de partida para as contrariar.
    codigo:
      titulo: O ritmo do conto, frase a frase
      md: |
        Mede o comprimento das frases ao longo do conto e localiza a palavra-chave. A pergunta é de leitura: onde é que o texto abranda, onde acelera, e o que está a acontecer aí?
      code: |
        import re
        from humancode import grafico_barras

        with open("dados/conto_a_cheia.txt", encoding="utf-8") as f:
            conto = f.read().strip()

        frases = [f.strip() for f in re.split(r"(?<=[.!?…])\\s+", conto) if re.search(r"\\w", f)]
        tamanhos = [len(re.findall(r"\\w+", f)) for f in frases]
        print(len(frases), "frases; mediana de", sorted(tamanhos)[len(tamanhos) // 2], "palavras")

        curta = min(range(len(frases)), key=lambda i: tamanhos[i])
        longa = max(range(len(frases)), key=lambda i: tamanhos[i])
        print(f"Mais curta (n.º {curta + 1}): {frases[curta]}")
        print(f"Mais longa (n.º {longa + 1}): {frases[longa]}")

        alvo = "água"
        marcas = [i + 1 for i, f in enumerate(frases) if alvo in f.lower()]
        print(f"'{alvo}' surge nas frases:", marcas)

        grafico_barras([(f"{i + 1}{' ●' if alvo in frases[i].lower() else ''}", t) for i, t in enumerate(tamanhos)],
                       titulo="Palavras por frase, pela ordem do conto (● contém 'água')", ordenar=False)
    ficha:
      fundamentos: 'Tradições formalistas e hermenêuticas que situam o sentido na organização verbal do texto. A versão assistida por computador combina-as com a estilística de corpus: a máquina aponta padrões de forma, a pessoa interpreta a sua função.'
      objetivos: Interpretar em profundidade textos singulares, descrever processos formais e fundamentar leituras com evidência textual localizada.
      pressupostos:
      - A forma participa no sentido
      - A repetição e a posição são significativas
      - Há uma leitura prévia que orienta a procura
      - O texto digital é fiel à edição escolhida
      procedimento:
      - Ler integralmente e formular uma hipótese
      - Escolher palavras e traços formais
      - Produzir concordâncias e mapas de posição
      - Observar padrões e desvios
      - Regressar às passagens
      - Reformular a interpretação com citações
      ferramentas: AntConc, CLiC, Voyant Tools; concordâncias em Python com a biblioteca padrão ou NLTK.
      vantagens:
      - Liga cada afirmação a passagens verificáveis
      - Revela hábitos e ausências pouco visíveis
      - Não exige grandes quantidades de texto
      limites:
      - Não generaliza para além dos textos lidos
      - Favorece o que é lexical e repetido
      - Depende da competência de quem lê
      escolher: Para um texto ou um pequeno conjunto, quando a pergunta é sobre como significa. Para tendências em muitos textos, usa a leitura distante e volta aqui nos casos decisivos.
      avaliar:
      - Densidade e exatidão das citações
      - Consideração de contraexemplos
      - Capacidade de a leitura explicar pormenores resistentes
      - Discussão com outras leituras
    termos:
    - termo: Concordância (KWIC)
      def: Lista das ocorrências de uma palavra com o contexto imediato, alinhadas ao centro.
    - termo: Colocação
      def: Associação habitual entre palavras próximas.
    - termo: Frequência narrativa
      def: Relação entre o número de vezes que algo acontece e o número de vezes que é contado [@genette1972].
    - termo: Lexia
      def: Unidade de leitura de extensão variável definida por quem comenta [@barthes1970].
    - termo: Deformação
      def: Transformação deliberada de um texto para tornar visíveis aspetos da sua forma [@ramsay2011].
    seminario:
    - Repete a experiência de Richards com um texto e a leitura de um modelo de linguagem. Que respostas prontas reconheces?
    - Segmenta o conto em lexias e compara com a segmentação de outra pessoa. O que explica as diferenças?
    - Que traço formal importante do teu texto não se consegue procurar numa concordância?
    leituras:
    - clic
  hermeneutica-digital:
    seccoes:
    - tipo: historia
      titulo: Da interpretação dos textos à interpretação das máquinas
      md: |
        A hermenêutica moderna formou-se à volta de um problema: como compreender um texto distante? @gadamer1960 respondeu que não há compreensão sem pré-juízos e que interpretar é uma *fusão de horizontes* entre o do texto e o de quem lê. @ricoeur1986 procurou um lugar para a explicação estrutural dentro da interpretação: explicar mais, para compreender melhor.

        A formulação digital é recente. @rockwell2016 propuseram uma prática em que ferramentas e ensaio se escrevem em conjunto, e chamaram *hermeneutica* às pequenas ferramentas com que se pensa sobre textos. Andreas Fickers, no Luxemburgo, falou da necessidade de **atualizar** a hermenêutica histórica para uma época em que as fontes, os instrumentos e as narrativas são digitais [@fickers2020].
    - tipo: teoria
      titulo: Onde se esconde a interpretação
      md: |
        Uma análise computacional tem interpretação em, pelo menos, cinco lugares:

        1. **na fonte digital,** que é uma seleção e uma transformação do original;
        2. **nos dados,** porque se decidiu o que registar;
        3. **no algoritmo,** que traz pressupostos (independência, distância, frequência);
        4. **na interface,** que mostra umas coisas primeiro;
        5. **na narrativa** que se constrói a partir dos resultados.

        O círculo hermenêutico aplica-se inteiro: escolhe-se o parâmetro em função do que se espera ver, vê-se em função do parâmetro. A saída não é eliminá-lo, é percorrê-lo com registo.

        @ramsay2011 tira daqui uma consequência incómoda para quem procura validação. Nas humanidades, diz, o objetivo de uma análise pode ser multiplicar leituras interessantes, e não convergir para uma. @romele2020 acrescentam uma segunda pergunta: as próprias máquinas interpretam? Alguns sistemas ordenam e classificam de modo relativamente autónomo, e convém estudá-los como intérpretes com horizontes herdados dos dados.
    - tipo: metodo
      titulo: O diário de decisões
      md: |
        1. **Abre um registo** no início do projeto: data, decisão, alternativas consideradas, razão, consequência esperada.
        2. **Critica a fonte digital** como criticarias um documento: quem a produziu, para quê, com que perdas.
        3. **Lista os pressupostos** de cada método numa linha.
        4. **Faz variar as decisões** mais discutíveis e regista o que muda.
        5. **Distingue três tipos de alteração:** correção de erro, mudança de pergunta, afinação para obter um resultado melhor. A terceira tem de ser confessada.
        6. **Escreve a interpretação** com referência a entradas do diário.
        7. **Partilha-o** com o código. É a versão contemporânea do caderno de campo.
    - tipo: debate
      titulo: Excesso de reflexividade?
      md: |
        Quem vem das ciências experimentais pode achar que tanta declaração paralisa. A objeção tem força quando o diário substitui a verificação: declarar um pressuposto não o torna verdadeiro. A resposta é ligar os dois mundos. A hermenêutica pergunta de onde vem uma decisão; a estatística mede quanto ela pesa.

        Também há quem veja no termo um rótulo novo para a crítica das fontes. Em parte é, e com vantagem: @fickerstatarinov2022 reúnem projetos de doutoramento em que essa crítica foi posta à prova com ferramentas concretas, e o que se aprende está nos atritos, nos formatos que não encaixam e nas categorias que não servem.
    - tipo: caso
      titulo: Vinte e nove equipas e uma pergunta
      md: |
        @silberzahn2018 entregaram os mesmos dados a 29 equipas, com a mesma pergunta: os árbitros de futebol mostram mais cartões vermelhos a jogadores de pele escura? Vinte equipas encontraram uma associação estatisticamente significativa e nove não. As estimativas iam de um efeito ligeiramente inverso a um quase triplo.

        Nenhuma cometeu um erro óbvio. Escolheram variáveis de controlo, modelos e exclusões diferentes, todas defensáveis, e as análises foram avaliadas pelas outras equipas. É a demonstração mais limpa de que há interpretação no interior de uma análise quantitativa. O caso mostra também o remédio: a pluralidade só se tornou conhecimento porque foi **organizada e relatada**.
    - tipo: tendencias
      titulo: Forense digital e fontes que se fazem passar por fontes
      md: |
        @fickers2020 descreve a passagem da crítica externa e interna dos documentos para uma espécie de **forense digital**: verificar metadados, versões, cadeias de custódia, sinais de manipulação. A geração automática de textos e imagens torna a competência geral.

        A Universidade do Luxemburgo mantém um recurso de ensino aberto sobre crítica de fontes na era digital [@ranke2], com módulos sobre o que acontece a um documento quando é digitalizado, publicado na rede ou recolhido de uma rede social. É um bom exemplo de como o tema passou da teoria para o currículo.
    codigo:
      titulo: Um diário que se verifica a si próprio
      md: |
        As decisões ficam numa lista, e cada combinação corre a mesma análise. A interpretação honesta descreve o que se mantém em todas e o que depende de uma delas.
      code: |
        import csv, re
        from collections import Counter
        from itertools import product

        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            textos = [n["texto"] for n in csv.DictReader(f) if n["tema"] == "habitação"]
        with open("dados/stopwords_pt.txt", encoding="utf-8") as f:
            paragem = set(f.read().split())

        diario = {
            "contar": ["ocorrências", "documentos"],
            "palavras de paragem": ["manter", "retirar"],
            "plurais": ["separados", "juntos"],
        }

        def analisar(contar, paragens, plurais):
            c = Counter()
            for t in textos:
                ps = re.findall(r"[a-zà-ÿ]+", t.lower())
                if plurais == "juntos":
                    ps = [p[:-1] if len(p) > 4 and p.endswith("s") else p for p in ps]
                if paragens == "retirar":
                    ps = [p for p in ps if p not in paragem]
                c.update(set(ps) if contar == "documentos" else ps)
            return [p for p, _ in sorted(c.items(), key=lambda x: (-x[1], x[0]))[:5]]

        resultados = []
        for combinacao in product(*diario.values()):
            topo = analisar(*combinacao)
            resultados.append(topo)
            print(" | ".join(combinacao).ljust(38), "->", ", ".join(topo))

        estaveis = set.intersection(*map(set, resultados))
        print("No topo em todas as combinações:", sorted(estaveis) or "nenhuma palavra")
    ficha:
      fundamentos: Hermenêutica filosófica (pré-compreensão, círculo, distância) aplicada à mediação digital, em diálogo com os estudos da ciência. Entende o conhecimento como interpretação situada, sem abdicar da explicação e da verificação.
      objetivos: Tornar explícitas e discutíveis as interpretações incorporadas em fontes, dados, algoritmos, interfaces e narrativas digitais.
      pressupostos:
      - Toda a análise supõe uma pré-compreensão
      - Os instrumentos participam no resultado
      - A transparência sobre as decisões aumenta a possibilidade de crítica
      procedimento:
      - Criticar a fonte digital
      - Registar decisões e alternativas
      - Identificar os pressupostos dos métodos
      - Variar as decisões discutíveis
      - Interpretar o que se mantém e o que muda
      - Publicar diário, dados e código
      ferramentas: Cadernos computacionais, controlo de versões, Voyant Tools; Ranke.2 como material de formação; protocolos de documentação de dados.
      vantagens:
      - Liga a tradição interpretativa à prática computacional
      - Aplica-se a qualquer método quantitativo
      - Produz investigação auditável
      limites:
      - Exige tempo e disciplina de registo
      - Pode transformar-se em declaração ritual
      - Não resolve por si os desacordos que expõe
      escolher: Como camada transversal em todos os projetos digitais; como método principal, quando o objeto é a própria mediação (uma base de dados, um motor de pesquisa, um arquivo digital).
      avaliar:
      - Decisões rastreáveis até ao resultado
      - Relato das variações testadas
      - Outra pessoa consegue discordar com base no que foi publicado
      - Ligação entre reflexão e consequências analíticas
    termos:
    - termo: Círculo hermenêutico
      def: Movimento entre a compreensão das partes e a do todo, cada uma corrigindo a outra.
    - termo: Pré-juízo
      def: Em Gadamer, antecipação de sentido que torna a compreensão possível e que ela pode rever [@gadamer1960].
    - termo: Crítica das fontes digitais
      def: Exame da origem, das transformações e das perdas de uma fonte em formato digital.
    - termo: Forense digital
      def: Conjunto de técnicas para verificar a autenticidade e a história de objetos digitais.
    - termo: Diário de decisões
      def: Registo datado das escolhas de um projeto, com alternativas e razões.
    seminario:
    - Localiza a interpretação nos cinco lugares para um projeto teu. Em qual tens menos controlo?
    - As 29 equipas divergiram com métodos defensáveis. O que deve afirmar quem lê um artigo escrito só por uma delas?
    - Uma máquina que ordena resultados interpreta? Defende uma posição com Gadamer e outra contra ele.
    leituras:
    - ranke2
`;export{e as default};