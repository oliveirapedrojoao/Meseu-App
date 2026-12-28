var e=`course: preparar-dados
lessons:
  tabelas-pandas:
    seccoes:
    - tipo: historia
      titulo: Da folha de registo ao quadro de dados
      md: |
        A ideia de um *quadro de dados*, com colunas de tipos diferentes e nomes nas linhas e nas colunas, vem da linguagem S, dos laboratórios Bell, e passou para o R. @mckinney2010 trouxe-a para Python a partir de uma necessidade do setor financeiro, tratar séries de painel com datas desalinhadas, e chamou-lhe *pandas*.

        O trabalho que ela facilita é velho e pouco celebrado. @donoho2017, ao contar cinquenta anos de ciência de dados, põe a **preparação e exploração** em primeiro lugar entre as divisões da área e lembra que John Tukey já o reclamava nos anos 1960, contra uma estatística que só reconhecia como digno o que se podia demonstrar.
    - tipo: teoria
      titulo: Dividir, aplicar, juntar
      md: |
        @wickham2011 deu nome ao padrão que atravessa quase toda a análise: **dividir** os dados em grupos, **aplicar** uma operação a cada um e **juntar** os resultados. Reconhecê-lo permite trocar ciclos escritos à mão por uma frase, e ver que médias por grupo, padronizações e modelos por região são o mesmo gesto.

        @petersohn2020 formalizaram o que distingue um quadro de dados de uma relação de base de dados: as linhas têm ordem, as colunas podem ser tratadas como linhas, os tipos descobrem-se nos valores. Estas liberdades explicam a comodidade e uma parte dos erros. Uma operação alinha por rótulos sem avisar, um vazio transforma inteiros em decimais, e um texto com espaços cria uma categoria nova.
    - tipo: metodo
      titulo: Preparar à vista
      md: |
        1. **Lê sem transformar** e confirma dimensões, tipos e vazios.
        2. **Define a unidade:** o que é uma linha?
        3. **Escreve cada decisão numa frase,** em comentário, antes da instrução.
        4. **Encadeia passos pequenos** e verifica o número de linhas depois de cada um.
        5. **Afirma o que tem de ser verdade:** sem repetidos, valores entre limites, soma conservada.
        6. **Resume com mais de uma medida:** contagem, mediana, dispersão.
        7. **Guarda o resultado com outro nome** e o guião que o produziu.
        8. **Repete com decisões alternativas** e compara a conclusão.
    - tipo: debate
      titulo: Limpeza ou análise?
      md: |
        Costuma dizer-se que a preparação ocupa a maior parte do tempo de um projeto, como se fosse uma antecâmara. @kandel2011 mostram que a fronteira não se sustenta: transformar dados é interpretá-los, e as ferramentas deviam ajudar a **justificar** as transformações, com histórico e visualização.

        O corolário incomoda. Se excluir valores extremos é uma escolha analítica, tem de aparecer no artigo ao lado do modelo. A maioria das publicações resume-a numa frase, *os dados foram limpos*. As revistas que pedem o código deram o passo que faltava, e a leitura do código por quem avalia continua a ser rara.
    - tipo: caso
      titulo: Sete equipas, os mesmos dados, amostras diferentes
      md: |
        @huntington2021 entregaram a vários economistas os dados em bruto de dois estudos já publicados e a mesma pergunta causal, sem dizer o que os originais tinham feito. Cada estudo foi refeito por sete pessoas de forma independente.

        Nenhuma chegou ao mesmo número de observações. As escolhas de preparação, que quase nunca se relatam, foram diferentes logo no início: quem excluir, como definir a variável, que anos usar. As estimativas variaram muito mais do que os erros-padrão de cada análise faziam supor, e num dos estudos mudaram de sinal. A incerteza publicada, que supõe a preparação fixa, subestimava a incerteza real.
    - tipo: tendencias
      titulo: Motores rápidos e perguntas em português
      md: |
        Uma geração de ferramentas escritas em linguagens compiladas trata milhões de linhas num portátil, com uma ideia herdada das bases de dados: descrever a operação inteira e deixar que um otimizador escolha a ordem. O pensamento por passos, que se aprende com pandas, transfere-se bem.

        Os assistentes que escrevem código a partir de uma pergunta mudam o ponto de dificuldade. O código vem correto em geral, e as **decisões** vêm escondidas nele: uma linha que descarta vazios sem dizer, uma média onde devia haver uma mediana. Quem sabe ler a preparação consegue interrogá-la.
    codigo:
      titulo: Uma pergunta, doze preparações defensáveis
      md: |
        "As instituições têm mais seguidores do que as pessoas? Quantas vezes mais?" Cruza três decisões razoáveis e olha para a amplitude das respostas.
      code: |
        import itertools
        import pandas as pd

        contas = pd.read_csv("dados/praca_contas.csv", parse_dates=["criada_em"])
        assert contas["conta"].is_unique and contas["seguidores"].ge(0).all()

        decisoes = {
            "o que é instituição": {"só instituição": ["instituição"], "inclui os media": ["instituição", "media"]},
            "extremos": {"mantém": lambda s: s, "corta os 10% maiores": lambda s: s[s <= s.quantile(0.9)]},
            "medida": {"média": "mean", "mediana": "median", "média geométrica": None},
        }
        print(contas["tipo"].value_counts().to_dict())

        linhas = []
        for (q, tipos), (e, corta), (m, medida) in itertools.product(*(d.items() for d in decisoes.values())):
            def resumir(s):
                s = corta(s)
                return s.agg(medida) if medida else s.prod() ** (1 / len(s))
            seguidores = contas.set_index("tipo")["seguidores"].astype(float)
            linhas.append((q, e, m, resumir(seguidores.loc[tipos]) / resumir(seguidores.loc[["pessoa"]])))

        r = pd.DataFrame(linhas, columns=[*decisoes, "vezes mais"]).sort_values("vezes mais")
        print(r.round(1).to_string(index=False))
        print(f"\\nEntre {r['vezes mais'].min():.1f} e {r['vezes mais'].max():.1f} vezes. A direção é estável; o número da manchete, não.")
    ficha:
      fundamentos: Análise exploratória e modelo relacional. A transformação de dados é um conjunto de decisões interpretativas que se exprimem como operações reprodutíveis sobre tabelas.
      objetivos: Passar de dados recolhidos a dados analisáveis, com cada passo explicado e verificável.
      pressupostos:
      - Unidade de análise definida
      - Original preservado
      - Decisões registadas
      - Propriedades verificadas por código
      procedimento:
      - Ler e inspecionar
      - Definir a unidade
      - Selecionar e corrigir
      - Criar variáveis
      - Agrupar e resumir
      - Verificar
      - Testar alternativas
      - Guardar guião e resultado
      ferramentas: pandas e Polars em Python, dplyr em R, DuckDB com SQL; pandera para validar.
      vantagens:
      - Rápida, legível e repetível
      - Escala melhor do que uma folha de cálculo
      - Torna visíveis as decisões
      limites:
      - Erros silenciosos de tipo e alinhamento
      - Muitas maneiras de fazer o mesmo
      - Memória limitada em dados grandes
      escolher: Para dados em tabela que serão tratados mais de uma vez. Para uma correção única em poucas linhas, uma folha de cálculo com registo pode bastar.
      avaliar:
      - Contagem de linhas explicada em cada passo
      - Verificações a passar
      - Conclusão estável em alternativas
      - Guião corre de raiz
    termos:
    - termo: Quadro de dados
      def: Tabela com nomes de linhas e colunas e tipos diferentes por coluna.
    - termo: Dividir-aplicar-juntar
      def: Padrão de análise por grupos [@wickham2011].
    - termo: Unidade de análise
      def: Aquilo que cada linha representa.
    - termo: Asserção
      def: Verificação no código que interrompe o programa se uma condição não se cumprir.
    - termo: Média geométrica
      def: Raiz do produto dos valores, menos sensível a extremos do que a média aritmética.
    seminario:
    - Das doze respostas, qual publicarias? Que duas mostrarias também?
    - Porque é que a incerteza das decisões de preparação raramente aparece nos artigos?
    - Pede a um assistente que responda à pergunta e identifica as decisões que tomou sem avisar.
    leituras:
    - mckinney2022
    - tukey1977
  largo-longo:
    seccoes:
    - tipo: historia
      titulo: A forma dos dados tem teoria
      md: |
        Há muito que se organizam tabelas para serem lidas. Um livro de estatísticas oficiais põe anos no topo e concelhos ao lado, porque o olho compara em linha. @codd1970 mudou a perspetiva: numa relação, cada linha é uma afirmação do mesmo tipo e a ordem não significa nada.

        @wickham2014 traduziu essas ideias para quem analisa dados e chamou-lhes **dados arrumados**: cada variável uma coluna, cada observação uma linha, cada tipo de unidade uma tabela. A frase de abertura do artigo adapta Tolstói, e diz que as tabelas arrumadas são todas iguais enquanto as desarrumadas o são cada uma à sua maneira. Um conjunto inteiro de ferramentas foi construído em volta deste princípio [@wickham2019].
    - tipo: teoria
      titulo: O que é uma variável?
      md: |
        O princípio parece óbvio até ser preciso aplicá-lo. Numa tabela com colunas *homens* e *mulheres*, o sexo é uma variável escondida nos nomes. Numa com altura e peso, são duas variáveis, a menos que se queira um gráfico com um painel para cada medida, caso em que *medida* passa a ser a variável. A forma arrumada depende do **uso**.

        A passagem ao formato longo traz à superfície outro problema. No largo, uma célula vazia é um buraco discreto; no longo, é uma linha sem valor ou, pior, uma linha que não existe. @rubin1976 mostrou que só se pode ignorar o processo que gerou a falta em certas condições, e distinguiu o que falta **ao acaso** do que falta por causa do próprio valor.
    - tipo: metodo
      titulo: Mudar de forma sem perder nada
      md: |
        1. **Enumera as variáveis** em voz alta, incluindo as escondidas em cabeçalhos, nomes de folhas e cores.
        2. **Define a chave:** que combinação identifica uma linha?
        3. **Passa a longo** e converte os tipos.
        4. **Confere:** número de linhas igual ao produto esperado; soma total igual.
        5. **Torna explícitos os vazios** e escreve o motivo de cada um.
        6. **Volta a largo** só para mostrar ou para operações com matrizes.
        7. **Não preenchas com zero** nem com a média sem o dizer.
        8. **Compara resultados** com casos completos, com tudo e com uma imputação.
    - tipo: debate
      titulo: Apagar linhas ou preencher vazios?
      md: |
        Apagar as linhas incompletas é o comportamento habitual dos programas, e supõe que os casos em falta são como os outros. Em ciência política e economia comparada raramente o são: os países que não publicam estatísticas são os mais pobres, os mais autoritários ou os que estão em guerra. @king2001 propuseram a **imputação múltipla**, que preenche várias vezes com valores plausíveis e propaga a incerteza.

        @lall2016 refez com ela estudos publicados em duas revistas de referência de relações internacionais. Em quase metade, resultados centrais deixaram de ser estatisticamente significativos. O método tem pressupostos próprios, e a alternativa também os tem, só que ninguém os escreve.
    - tipo: caso
      titulo: A pandemia na despesa em cultura
      md: |
        Na tabela desta lição faltam valores. Se faltarem mais nos municípios pequenos, a média anual sobe apenas porque **mudou quem responde**, e um corte real passa por crescimento. É o efeito de composição, frequente em painéis de empresas, escolas ou associações, em que quem fecha deixa de aparecer.

        A verificação é simples: comparar a média de todos os disponíveis com a dos municípios presentes em **todos** os anos. Se as duas contarem histórias diferentes, a composição está a falar. Nenhuma das duas é a verdadeira. A primeira responde a "quanto gastam os que responderam", a segunda a "como mudaram os que nunca faltaram".
    - tipo: tendencias
      titulo: Arrumado para quem?
      md: |
        O formato longo tornou-se a língua franca das bibliotecas de análise e de gráficos. Para grandes matrizes, como imagens, redes ou textos com milhares de palavras, continua a ser ineficiente, e surgiram estruturas com dimensões nomeadas que juntam rótulos e velocidade.

        As estatísticas oficiais também se aproximam. Muitos institutos publicam agora ficheiros longos com metadados, a par das tabelas para leitura. O ganho pedagógico é duradouro: quem aprende a perguntar *o que é uma linha?* antes de abrir o programa evita uma família inteira de erros, em qualquer ferramenta e em papel.
    codigo:
      titulo: A média sobe porque alguém deixou de responder?
      md: |
        Compara quatro tratamentos dos valores em falta na mesma tabela. Aqui faltam só três e a conclusão aguenta-se. Apaga mais alguns, os dos municípios que gastam menos, e repete.
      code: |
        import pandas as pd
        from humancode import grafico_linhas

        largo = pd.read_csv("dados/cultura_largo.csv")
        longo = largo.melt(id_vars="municipio", var_name="ano", value_name="despesa").astype({"ano": int})
        anos, n = sorted(longo["ano"].unique()), largo["municipio"].nunique()
        assert len(longo) == n * len(anos), "a passagem a longo devia dar municípios × anos linhas"
        assert abs(longo["despesa"].sum() - largo.drop(columns="municipio").sum().sum()) < 1e-6

        faltas = longo[longo["despesa"].isna()]
        print(f"{len(faltas)} vazios em {len(longo)}:", faltas.groupby("ano").size().to_dict())
        com_falta = longo["municipio"].isin(faltas["municipio"])
        print("Despesa média de quem nunca falhou:", round(longo[~com_falta]["despesa"].mean(), 1),
              "| de quem falhou alguma vez:", round(longo[com_falta]["despesa"].mean(), 1))

        def interpolar(s):
            return s.interpolate(limit_direction="both")     # valor entre os anos vizinhos do mesmo município

        preenchido = longo.sort_values(["municipio", "ano"]).copy()
        preenchido["despesa"] = preenchido.groupby("municipio")["despesa"].transform(interpolar)
        series = {
            "disponíveis": longo.groupby("ano")["despesa"].mean(),
            "sempre presentes": longo[~com_falta].groupby("ano")["despesa"].mean(),
            "interpolados": preenchido.groupby("ano")["despesa"].mean(),
            "vazio como zero": longo.fillna({"despesa": 0}).groupby("ano")["despesa"].mean(),
        }
        quadro = pd.DataFrame(series).round(1)
        print(quadro)
        print("\\nQueda de 2019 para 2020:", {k: f"{v[2020] / v[2019] - 1:.0%}" for k, v in series.items()})
        grafico_linhas({k: {str(a): round(float(x), 1) for a, x in v.items()} for k, v in series.items()}, titulo="Despesa média em cultura, quatro tratamentos")
    ficha:
      fundamentos: Álgebra relacional e estatística dos dados em falta. A estrutura de uma tabela exprime um modelo do que são observações e variáveis.
      objetivos: Pôr dados num formato que sirva a análise, tornar explícitos vazios e variáveis escondidas.
      pressupostos:
      - Variáveis e observações definidas
      - Chave única por linha
      - Motivo das faltas investigado
      - Conversão sem perdas
      procedimento:
      - Identificar variáveis escondidas
      - Definir a chave
      - Passar a longo
      - Converter tipos
      - Conferir totais
      - Descrever os vazios
      - Comparar tratamentos
      - Voltar a largo para apresentar
      ferramentas: melt e pivot em pandas, tidyr em R, UNPIVOT em SQL; mice e Amelia para imputação.
      vantagens:
      - As ferramentas encaixam sem adaptação
      - Vazios visíveis
      - Fácil de juntar com outras tabelas
      limites:
      - Mais difícil de ler a olho
      - Ocupa mais espaço
      - A escolha do que é variável depende do uso
      escolher: Para analisar e desenhar gráficos, formato longo. Para publicar uma tabela ou calcular com matrizes, formato largo.
      avaliar:
      - Linhas esperadas e obtidas iguais
      - Totais conservados
      - Chave sem repetidos
      - Conclusão comparada entre tratamentos dos vazios
    termos:
    - termo: Dados arrumados
      def: Tabelas em que cada variável é uma coluna e cada observação uma linha [@wickham2014].
    - termo: Chave
      def: Conjunto mínimo de colunas que identifica cada linha.
    - termo: Falta ao acaso
      def: Situação em que a probabilidade de faltar depende só do que se observou, e não do valor em falta [@rubin1976].
    - termo: Imputação múltipla
      def: Preenchimento repetido com valores plausíveis para incluir a incerteza das faltas [@king2001].
    - termo: Efeito de composição
      def: Alteração de uma média causada pela mudança de quem está no grupo.
    seminario:
    - Que variável está escondida nas cores de uma folha de cálculo que conheces?
    - Um município não respondeu em 2020. Propõe três motivos e o tratamento adequado a cada um.
    - Em que caso preencherias com zero sem hesitar?
    leituras:
    - r4ds
  cruzar-tabelas:
    seccoes:
    - tipo: historia
      titulo: Separar para não mentir
      md: |
        As primeiras bases de dados guardavam tudo junto e obrigavam a percorrer ligações fixas. @codd1970 propôs separar os factos em tabelas independentes e reuni-los por valores comuns quando fosse preciso. A vantagem é a coerência: a morada de uma pessoa está escrita uma vez, e corrigi-la num sítio corrige-a em todos.

        @chen1976 acrescentou um modo de desenhar o mundo antes de o guardar, com entidades, relações e **cardinalidades**. Nas ciências sociais, a ligação entre fontes (censos, registos, inquéritos) é anterior aos computadores e tornou-se nas últimas décadas uma das suas maiores forças e uma das maiores fontes de erro.
    - tipo: teoria
      titulo: A cardinalidade decide tudo
      md: |
        Cruzar é um produto seguido de um filtro. Se cada linha da esquerda encontra **no máximo uma** à direita, o número de linhas não cresce. Se encontra várias, cada linha multiplica-se, e qualquer soma feita depois conta a mesma coisa mais de uma vez. É o erro mais frequente e o mais silencioso.

        Há um segundo efeito. A junção interna elimina quem não tem par, e quem não tem par raramente é um caso ao acaso: são as contas apagadas, as pessoas que mudaram de nome, os concelhos que se fundiram. Uma junção é, por isso, também uma **seleção**.

        A distinção entre factos (acontecimentos com medidas) e dimensões (quem, onde, quando) [@kimball2013] ajuda a escolher onde somar: agrega-se primeiro a tabela de factos e só depois se cruza.
    - tipo: metodo
      titulo: Cruzar com contas feitas
      md: |
        1. **Escreve a cardinalidade esperada:** um para um, muitos para um.
        2. **Verifica as chaves:** únicas onde devem ser, sem vazios, com o mesmo tipo e grafia.
        3. **Cruza com indicador** e conta quem ficou de cada lado.
        4. **Declara a validação** no próprio comando, para que falhe se houver surpresa.
        5. **Compara somas** antes e depois.
        6. **Agrega antes de cruzar** quando os níveis são diferentes.
        7. **Descreve quem não encontrou par** e pergunta porquê.
        8. **Guarda a tabela de ligação** quando a correspondência exigiu juízo.
    - tipo: debate
      titulo: Ligar sem chave comum
      md: |
        Muitas fontes não partilham identificador. A solução probabilística de @fellegi1969 pesa as concordâncias em nome, idade ou lugar e estabelece limiares, e continua a ser a base dos métodos atuais. @binette2022 mostram o caminho percorrido e o que falta: quase nenhuma análise propaga a incerteza da ligação para as conclusões.

        Há ainda a questão ética. Cada cruzamento cria informação que nenhuma das fontes tinha. Uma lista de sócios e uma lista de doentes são, em separado, banais; juntas, revelam. A finalidade com que cada fonte foi recolhida não se transfere automaticamente para a combinação.
    - tipo: caso
      titulo: Os erros de ligação têm padrão
      md: |
        @bailey2020 compararam os algoritmos mais usados para ligar censos históricos norte-americanos com ligações feitas à mão por pessoas treinadas. Entre 15% e 37% das ligações automáticas foram classificadas como erradas, conforme o método. Nenhum, nem o manual, produziu amostras representativas.

        Mais grave do que a quantidade é o padrão. Os erros relacionam-se com características das pessoas, como nomes comuns ou origem, e alteram resultados substantivos: as estimativas da persistência de rendimentos entre pais e filhos mudam com o algoritmo. Os autores recomendam combinar critérios, descrever a representatividade da amostra ligada e pesar os casos. Uma ligação é uma **medição** com erro.
    - tipo: tendencias
      titulo: Ligar cada vez mais, com mais proteção
      md: |
        Os institutos de estatística substituem perguntas por registos administrativos ligados, o que reduz custos e a carga sobre quem responde. A contrapartida é a dependência de sistemas feitos para outros fins e um poder de observação que exige controlo público.

        Técnicas de ligação com preservação da privacidade permitem comparar identificadores cifrados sem os revelar, e ambientes seguros deixam analisar sem copiar. O manual de @doan2012 cobre o problema geral, incluindo a correspondência entre esquemas diferentes, área em que os modelos de linguagem começam a propor equivalências entre nomes de colunas, com a revisão humana do costume.
    codigo:
      titulo: O cruzamento que inventa gostos
      md: |
        Soma os gostos por bairro depois de juntar as coletividades. O total cresce sem que ninguém tenha gostado de mais nada. Vê como a validação o apanha e como se corrige.
      code: |
        import pandas as pd

        pubs = pd.read_csv("dados/praca_publicacoes.csv")
        contas = pd.read_csv("dados/praca_contas.csv")
        col = pd.read_csv("dados/praca_coletividades.csv")
        total = pubs["gostos"].sum()

        errado = pubs.merge(contas[["conta", "bairro"]], on="conta").merge(col, on="conta", how="left")
        print(f"Gostos na tabela original: {total}. Depois de cruzar: {errado['gostos'].sum()} ({len(pubs)} → {len(errado)} linhas)")

        try:
            pubs.merge(col, on="conta", how="left", validate="many_to_one")
        except pd.errors.MergeError as e:
            print("A validação interrompe:", str(e).split(";")[0])

        # Correção: uma linha por conta antes de cruzar
        por_conta = col.groupby("conta")["coletividade"].agg(["size", "first"]).rename(columns={"size": "n_coletividades"})
        certo = (pubs.merge(contas[["conta", "bairro", "tipo"]], on="conta", how="left", validate="many_to_one", indicator=True)
                     .merge(por_conta, left_on="conta", right_index=True, how="left", validate="many_to_one")
                     .fillna({"n_coletividades": 0}))
        assert len(certo) == len(pubs) and certo["gostos"].sum() == total
        print("Pares encontrados:", certo["_merge"].value_counts().loc[lambda s: s > 0].to_dict())

        comparar = pd.DataFrame({"certo": certo.groupby("bairro")["gostos"].sum(), "inflacionado": errado.groupby("bairro")["gostos"].sum()})
        comparar["excesso"] = (comparar["inflacionado"] / comparar["certo"] - 1).map("{:.0%}".format)
        print(comparar.sort_values("certo", ascending=False))

        dentro = certo["n_coletividades"] > 0
        print(f"\\nA junção interna com as coletividades deixaria de fora {(~dentro).sum()} publicações:",
              certo[~dentro]["tipo"].value_counts().to_dict())
    ficha:
      fundamentos: Modelo relacional e teoria da ligação de registos. Os factos guardam-se uma vez e reúnem-se por chaves; quando a chave falta, a correspondência é uma inferência.
      objetivos: Combinar informação de várias fontes sem duplicar, perder ou inventar casos.
      pressupostos:
      - Cardinalidade conhecida
      - Chaves limpas e do mesmo tipo
      - Seleção criada pela junção examinada
      - Finalidades compatíveis
      procedimento:
      - Definir níveis e chaves
      - Verificar unicidade
      - Agregar ao mesmo nível
      - Cruzar com validação
      - Contar pares e órfãos
      - Comparar totais
      - Descrever a seleção
      - Documentar a ligação
      ferramentas: merge em pandas, joins em dplyr, SQL; Splink e fastLink para ligação probabilística.
      vantagens:
      - Dados sem redundância
      - Perguntas que nenhuma fonte responde sozinha
      - Verificável por contagens
      limites:
      - Multiplicação silenciosa
      - Perda seletiva de casos
      - Risco para a privacidade
      escolher: Sempre que a informação está em tabelas com níveis diferentes. Se uma das fontes não tem chave, planeia tempo para a ligação e para a sua avaliação.
      avaliar:
      - Linhas e totais conservados
      - Taxa de pares por subgrupo
      - Erros estimados numa amostra revista
      - Tabela de ligação publicada
    termos:
    - termo: Cardinalidade
      def: Número de linhas de uma tabela que podem corresponder a uma linha da outra.
    - termo: Multiplicação de linhas
      def: Repetição de casos causada por uma junção de um para muitos.
    - termo: Tabela de factos e de dimensões
      def: Separação entre acontecimentos medidos e os seus contextos [@kimball2013].
    - termo: Ligação probabilística
      def: Correspondência entre registos sem chave comum, com pesos e limiares [@fellegi1969].
    - termo: Órfão
      def: Linha que não encontra par na outra tabela.
    seminario:
    - Quem são os órfãos da tua última junção? Tinham alguma coisa em comum?
    - Desenha as tabelas para um estudo sobre alunos, turmas e escolas, com cardinalidades.
    - Duas fontes públicas, uma vez cruzadas, revelam uma doença. Quem responde por isso?
    leituras:
    - weidmann2023
  expressoes-regulares:
    seccoes:
    - tipo: historia
      titulo: Dos nervos ao terminal
      md: |
        Os padrões que usas para procurar hashtags nasceram num estudo de neurónios. @kleene1956 quis caracterizar que sequências de acontecimentos uma rede nervosa simplificada consegue reconhecer, e definiu os *conjuntos regulares* com três operações: alternativa, concatenação e repetição. O asterisco dos padrões ainda tem o seu nome.

        @thompson1968 transformou a teoria num algoritmo que compilava a expressão para código de máquina e a pôs num editor de texto. Daí passou para o Unix, para as linguagens de programação e, mais tarde, para a investigação com textos. Poucos conceitos fizeram um percurso tão curto entre a lógica e o uso diário.
    - tipo: teoria
      titulo: O que um padrão consegue ver
      md: |
        Uma expressão regular descreve uma linguagem que se reconhece com memória finita. Consegue encontrar datas, códigos, números seguidos de *euros*. Não consegue, por princípio, verificar parênteses encaixados a qualquer profundidade, e é por isso que não serve para interpretar HTML em geral.

        As versões modernas juntaram extensões (referências ao que já foi encontrado, espreitar em volta) que aumentam o poder e custam caro. Muitos motores procuram por **tentativa e recuo**, e certos padrões inocentes fazem disparar o número de tentativas de forma exponencial.

        Há também uma dimensão linguística: \`[a-z]\` não inclui *ç* nem *ã*. A norma Unicode define o que uma expressão deve entender por letra, palavra ou maiúscula em cada escrita [@unicode18].
    - tipo: metodo
      titulo: Um padrão que se testa
      md: |
        1. **Recolhe exemplos reais,** positivos e negativos, antes de escrever.
        2. **Começa pelo caso simples** e alarga com um exemplo de cada vez.
        3. **Usa grupos com nome** e o modo comentado para padrões longos.
        4. **Ancora:** limites de palavra, início, fim.
        5. **Prefere classes negadas** (\`[^"]*\`) a pontos com asterisco.
        6. **Guarda os exemplos como testes** e corre-os a cada alteração.
        7. **Mede precisão e cobertura** numa amostra anotada à mão.
        8. **Lê o que ficou de fora** com uma versão mais larga do padrão.
    - tipo: debate
      titulo: Regras ou aprendizagem?
      md: |
        Na investigação, as regras escritas à mão foram consideradas ultrapassadas. @chiticariu2013 compararam publicações académicas e produtos comerciais e encontraram um contraste: a academia quase só publicava métodos estatísticos, e a indústria usava sobretudo regras, porque se explicam, se corrigem num minuto e não precisam de dados de treino.

        O argumento mantém-se perante os modelos de linguagem. Um padrão que extrai datas é auditável, gratuito e dá sempre o mesmo resultado. Falha em tudo o que não previu. O modelo apanha *na véspera de Natal* e às vezes inventa. Muitas equipas usam o segundo para descobrir formas, e transformam-nas depois em regras.
    - tipo: caso
      titulo: Encontrar o tempo nos textos
      md: |
        Extrair expressões temporais parece fácil até se encontrar *na segunda-feira seguinte*, *nos anos vinte* ou *no dia de São João*. O sistema HeidelTime, de @strotgen2013, resolve-o com regras: padrões para reconhecer a expressão e regras de normalização para a converter numa data, com atenção ao tipo de texto.

        Numa notícia, *ontem* calcula-se a partir da data de publicação; numa narrativa histórica, a partir da última data mencionada. O sistema obteve os melhores resultados numa avaliação internacional e foi adaptado a muitas línguas, porque a parte linguística está separada do motor. É um exemplo de regras com **teoria** por trás, e não de uma coleção de remendos.
    - tipo: tendencias
      titulo: Padrões perigosos e ajuda para os escrever
      md: |
        @michael2019 entrevistaram programadores e confirmaram o que toda a gente suspeita: as expressões regulares são difíceis de ler, de procurar e de validar, e copiam-se sem se compreender. @davisjc2018 procuraram padrões vulneráveis em centenas de milhares de módulos e encontraram milhares com tempo de execução explosivo.

        O risco é concreto para quem publica ferramentas de pesquisa: um padrão enviado por um visitante pode bloquear o servidor. Usa um motor de tempo linear ou um limite de tempo. Os assistentes escrevem bons padrões a partir de exemplos, e a tua tarefa passa a ser escolher os exemplos que os fazem falhar.
    codigo:
      titulo: Três versões de um padrão, medidas
      md: |
        Extrai valores em euros de frases anotadas à mão. Cada versão corrige uma falha e pode criar outra: a terceira evita o ano 2024 e começa a ler a meio dele. Que âncora falta? No fim, conta as tentativas de um padrão perigoso.
      code: |
        import re

        exemplos = [   # (frase, o que uma pessoa marcaria)
            ("A minha renda subiu 90 euros.", ["90 euros"]),
            ("Pagam 1.250 euros por um T2.", ["1.250 euros"]),
            ("O apoio é de 45,50 € por mês.", ["45,50 €"]),
            ("Custa 850€ ou 900 €.", ["850€", "900 €"]),
            ("Investimento de 2,3 milhões de euros.", ["2,3 milhões de euros"]),
            ("Em 2024 euros e dólares valiam quase o mesmo.", []),
            ("Votaram 58% dos eleitores.", []),
            ("Cem euros não chegam.", ["Cem euros"]),
        ]
        versoes = {
            "1. número e 'euros'": r"\\d+ euros",
            "2. separadores e €": r"\\d+(?:\\.\\d{3})*(?:,\\d+)?\\s?(?:euros|€)",
            "3. com milhões e sem anos": r"(?!(?:19|20)\\d\\d euros e)\\d+(?:\\.\\d{3})*(?:,\\d+)?\\s?(?:(?:milhões|mil) (?:de )?)?(?:euros|€)",
        }
        for nome, padrao in versoes.items():
            certos = a_mais = perdidos = 0
            falhas = []
            for frase, esperado in exemplos:
                achado = re.findall(padrao, frase)
                certos += len(set(achado) & set(esperado))
                a_mais += len(set(achado) - set(esperado))
                perdidos += len(set(esperado) - set(achado))
                if set(achado) != set(esperado):
                    falhas.append((achado, "em vez de", esperado))
            print(f"{nome}: precisão {certos / max(1, certos + a_mais):.0%}, cobertura {certos / (certos + perdidos):.0%}")
            for f in falhas[:2]:
                print("    ", *f)

        def tentativas(texto):
            """Conta as divisões que o padrão ^(a+)+$ experimenta antes de desistir de um texto com um 'b' no fim."""
            def grupos(resto):
                return 1 + sum(grupos(resto - k) for k in range(1, resto + 1))
            return grupos(texto.count("a"))

        print("\\nPadrão ^(a+)+$ perante 'aaa…ab':", {n: tentativas("a" * n + "b") for n in (5, 10, 15)})
    ficha:
      fundamentos: Teoria das linguagens formais e dos autómatos. Um padrão define um conjunto de sequências, que se reconhece sem compreender o texto.
      objetivos: Localizar e extrair elementos com forma regular em grandes quantidades de texto.
      pressupostos:
      - Elementos com forma previsível
      - Exemplos representativos
      - Alfabeto e acentos tratados
      - Avaliação numa amostra
      procedimento:
      - Recolher exemplos
      - Escrever o padrão mais simples
      - Alargar com testes
      - Medir precisão e cobertura
      - Ler as falhas
      - Documentar o que não apanha
      - Aplicar
      ferramentas: módulo re e regex em Python, stringr em R, grep; regex101 para experimentar; RE2 para tempo linear.
      vantagens:
      - Transparente e determinista
      - Rápida e gratuita
      - Fácil de corrigir caso a caso
      limites:
      - Cega ao sentido
      - Ilegível quando cresce
      - Risco de tempo explosivo
      escolher: Quando a forma é estável, como códigos, datas ou menções. Se o que procuras varia livremente, usa um modelo treinado e avalia-o.
      avaliar:
      - Precisão e cobertura com exemplos anotados
      - Testes guardados
      - Falhas descritas
      - Tempo aceitável no pior caso
    termos:
    - termo: Conjunto regular
      def: Conjunto de sequências definido por alternativa, concatenação e repetição [@kleene1956].
    - termo: Precisão e cobertura
      def: Proporção do que se extraiu que está certo; proporção do que existe que se extraiu.
    - termo: Recuo
      def: Estratégia de um motor que volta atrás para tentar outra divisão do texto.
    - termo: Grupo com nome
      def: Parte de um padrão a que se dá um nome para ler o resultado.
    - termo: Âncora
      def: Símbolo que fixa uma posição, como o início ou um limite de palavra.
    seminario:
    - '"Cem euros" ficou de fora nas três versões. Vale a pena alargar o padrão? Quanto custa?'
    - Que expressões de tempo de um diário do século XIX não cabem em nenhum padrão?
    - Escreve cinco exemplos maldosos para um padrão de moradas portuguesas.
    leituras:
    - unicode18
  normalizar-texto:
    seccoes:
    - tipo: historia
      titulo: Cortar sufixos à força
      md: |
        Nos anos 1970, a memória era cara e os sistemas de pesquisa precisavam de juntar *connect*, *connected* e *connection*. @porter1980 publicou um algoritmo de poucas dezenas de regras que cortava terminações do inglês sem dicionário nenhum. Fez-se norma pela simplicidade, e o próprio autor lamentou depois as versões erradas que circulavam.

        O português exige mais, com verbos de dezenas de formas, plurais irregulares e aumentativos. @orengo2001 propuseram um algoritmo em oito passos (plural, feminino, advérbio, grau, sufixos nominais e verbais, vogais, acentos) com listas de exceções, que ainda hoje é a base de várias bibliotecas.
    - tipo: teoria
      titulo: Cada normalização é uma hipótese
      md: |
        Reduzir palavras a uma forma comum é afirmar que a diferença entre elas **não interessa** à pergunta. Passar tudo a minúsculas apaga a fronteira entre *Porto* e *porto*. Retirar a flexão verbal apaga quem fala e quando.

        As palavras funcionais são o caso mais claro. Parecem ruído quando se procuram temas, e são o sinal quando se procuram pessoas. A atribuição de autoria baseia-se nelas [@mosteller1963], e @pennebaker2011 reuniu investigação que associa o uso de pronomes a estatuto, atenção e estado emocional.

        A lematização usa análise gramatical e devolve palavras reais. O projeto das dependências universais [@demarneffe2021] deu a mais de cem línguas, incluindo o português europeu e do Brasil, um esquema comum de categorias que torna estas análises comparáveis.
    - tipo: metodo
      titulo: Decidir com critério
      md: |
        1. **Escreve a pergunta** e pergunta que diferenças entre palavras lhe interessam.
        2. **Conserva o texto original** e cria colunas para cada versão.
        3. **Define palavra:** hífenes, clíticos (*disse-lhe*), hashtags, números, emojis.
        4. **Escolhe entre forma, radical e lema.** Em português, para leitura humana, o lema.
        5. **Constrói a lista de palavras vazias** a partir do teu corpus e lê-a inteira.
        6. **Protege expressões:** *sem abrigo*, *não violento*.
        7. **Experimenta combinações** e mede se a conclusão muda.
        8. **Relata** ordem, ferramentas e versões.
    - tipo: debate
      titulo: Será que ajuda?
      md: |
        Muito do pré-processamento faz-se por hábito. @schofield2016 compararam algoritmos de radicalização em modelos de temas e não encontraram melhorias consistentes; em alguns casos, os temas ficaram menos estáveis e mais difíceis de ler. @schofield2017 fizeram o mesmo com listas de palavras vazias: retirar as mais frequentes ajuda um pouco, retirar centenas quase nada, e apagá-las só na apresentação dá um resultado parecido.

        @nothman2018 examinaram dezenas de listas distribuídas em programas livres. Encontraram erros, ausências inexplicáveis e incompatibilidades com a forma como o próprio programa divide as palavras. Uma lista descarregada é uma decisão de alguém que não conheces.
    - tipo: caso
      titulo: Os manifestos que mudavam de lugar
      md: |
        @denny2018 pegaram em sete decisões binárias comuns (pontuação, números, minúsculas, radicais, palavras vazias, expressões de várias palavras, termos raros) e combinaram-nas: 128 versões do mesmo corpus. Aplicaram-nas a manifestos eleitorais britânicos e ordenaram os partidos num eixo ideológico.

        A ordem mudava com a preparação, e algumas escolhas correntes produziam posições que nenhum especialista aceitaria. Propuseram um teste que mede quanto cada decisão altera as distâncias entre documentos, para avisar **antes** da análise. O artigo mudou a prática de uma parte da ciência política: declarar a preparação deixou de ser um pormenor de anexo.
    - tipo: tendencias
      titulo: Menos preparação, outras decisões
      md: |
        Os modelos de linguagem recebem o texto como está e dividem-no em fragmentos aprendidos com os dados. Dispensam radicais e palavras vazias. A normalização não desapareceu, passou para sítios menos visíveis: que caracteres são convertidos, que textos foram excluídos, como se dividem palavras de línguas com menos dados.

        Em português, uma palavra rara parte-se em mais fragmentos do que a equivalente inglesa, o que torna os textos mais caros e pode baixar a qualidade. Para arquivos com grafias antigas, a modernização automática ajuda a pesquisa, desde que a forma original continue visível e pesquisável.
    codigo:
      titulo: Trinta e duas versões do mesmo jornal
      md: |
        Aplica todas as combinações de cinco decisões e pergunta, em cada uma, qual é o par de notícias mais parecido. A frequência com que a resposta muda é a medida da tua dependência.
      code: |
        import itertools, re, unicodedata
        from collections import Counter
        import numpy as np
        import pandas as pd

        n = pd.read_csv("dados/jornal_noticias.csv")
        with open("dados/stopwords_pt.txt", encoding="utf-8") as f:
            vazias = set(f.read().split())
        textos = (n["titulo"] + ". " + n["texto"]).tolist()

        def sem_acentos(t):
            return "".join(c for c in unicodedata.normalize("NFD", t) if not unicodedata.combining(c))
        def radical(p):
            return re.sub(r"(amentos?|imentos?|ações|ação|idades?|mente|adas?|ados?|aram|avam|ar|er|ir|as|os|es|a|o|e|s)$", "", p) if len(p) > 4 else p

        def preparar(t, minusculas, vazia, acentos, radicais, raras, frequencia):
            p = re.findall(r"\\w+", t)
            if vazia: p = [x for x in p if x.lower() not in vazias]
            if raras: p = [x for x in p if frequencia[x.lower()] > 1]
            if minusculas: p = [x.lower() for x in p]
            if radicais: p = [radical(x) for x in p]
            if acentos: p = [sem_acentos(x) for x in p]
            return Counter(p)

        frequencia = Counter(p for t in textos for p in set(re.findall(r"\\w+", t.lower())))
        nomes = ["minúsculas", "palavras vazias", "sem acentos", "radicais", "sem raras"]
        vencedores, por_opcao = Counter(), {k: [Counter(), Counter()] for k in nomes}
        for opcoes in itertools.product([0, 1], repeat=5):
            docs = [preparar(t, *opcoes, frequencia) for t in textos]
            termos = sorted(set().union(*docs))
            X = np.array([[d[t] for t in termos] for d in docs], float)
            X /= np.linalg.norm(X, axis=1, keepdims=True)
            S = X @ X.T - 2 * np.eye(len(docs))
            par = tuple(sorted(int(v) for v in np.unravel_index(S.argmax(), S.shape)))
            vencedores[par] += 1
            for k, o in zip(nomes, opcoes):
                por_opcao[k][o][par] += 1

        print("Par mais parecido em 32 preparações:")
        for (a, b), v in vencedores.most_common():
            print(f"  {v:>2}×  {n['titulo'][a][:44]}  +  {n['titulo'][b][:44]}")
        print("\\nDecisão que mais muda a resposta (distância entre ligada e desligada):")
        for k, (nao, sim) in por_opcao.items():
            print(f"  {k:<16} {sum(abs(nao[p] - sim[p]) for p in vencedores) / 32:.2f}")
    ficha:
      fundamentos: Morfologia, recuperação de informação e metodologia da medição. Normalizar é declarar que certas diferenças entre formas não importam para uma pergunta.
      objetivos: Reduzir a variação irrelevante e obter unidades comparáveis para contar, comparar ou modelar.
      pressupostos:
      - Pergunta definida
      - Original conservado
      - Listas e regras lidas por uma pessoa
      - Efeito das decisões testado
      procedimento:
      - Definir o que é palavra
      - Dividir
      - Normalizar grafia
      - Escolher forma, radical ou lema
      - Tratar palavras funcionais
      - Proteger expressões
      - Testar combinações
      - Relatar
      ferramentas: spaCy e Stanza com modelos de português, NLTK com RSLP, quanteda e preText em R.
      vantagens:
      - Menos dispersão em corpora pequenos
      - Resultados mais legíveis
      - Processos rápidos
      limites:
      - Apaga distinções com sentido
      - Ferramentas piores para textos antigos ou orais
      - Efeitos difíceis de prever
      escolher: Com contagens e modelos clássicos. Com modelos de linguagem, mexe o menos possível e concentra-te na qualidade do texto.
      avaliar:
      - Estabilidade da conclusão entre preparações
      - Lista de palavras vazias publicada
      - Amostra de lemas revista
      - Ordem das operações declarada
    termos:
    - termo: Radical e lema
      def: Forma truncada por regras; forma de dicionário obtida por análise.
    - termo: Palavra vazia
      def: Palavra muito frequente que se decide ignorar numa análise.
    - termo: Clítico
      def: Pronome ligado ao verbo, como em "disse-lhe".
    - termo: Divisão em unidades
      def: Separação do texto em palavras, sinais ou fragmentos.
    - termo: Dependências universais
      def: Esquema comum de anotação gramatical para muitas línguas [@demarneffe2021].
    seminario:
    - Lê a lista de palavras vazias desta lição. Que três palavras nunca retirarias num estudo sobre o referendo?
    - A resposta mudou com a preparação. Que versão defenderias, e com que argumento anterior ao resultado?
    - Que se perde ao modernizar automaticamente a grafia de cartas do século XIX?
    leituras:
    - hovy2020
    - jurafsky2025
  tfidf-semelhanca:
    seccoes:
    - tipo: historia
      titulo: Documentos como pontos no espaço
      md: |
        Nos anos 1960 e 1970, o sistema SMART, de Gerard Salton, representava cada documento por uma lista de números, um por palavra, e uma pergunta do mesmo modo. Procurar passava a ser encontrar os pontos mais próximos [@salton1975]. Faltava dizer que palavras contam mais.

        A resposta veio de @sparckjones1972. Observou que um termo é tanto mais útil para distinguir documentos quanto **menos** documentos o contêm, e propôs um peso que hoje se chama frequência inversa de documento. A intuição era tão simples que demorou a ser levada a sério, e está em todos os motores de busca.
    - tipo: teoria
      titulo: Porque funciona o peso inverso?
      md: |
        O logaritmo da fórmula sugere teoria da informação, e muitos textos o justificam assim. @robertson2004 examinou essas justificações e considerou-as frágeis. A explicação mais sólida vem dos modelos probabilísticos de pesquisa: o peso aproxima a evidência que a presença de um termo dá a favor da **relevância**, quando nada mais se sabe.

        A semelhança do cosseno mede o ângulo entre dois vetores e ignora o comprimento, o que permite comparar uma notícia curta com uma longa. @turney2010 organizam o campo pelo tipo de matriz: termo-documento para semelhança entre textos, palavra-contexto para semelhança entre palavras, par-padrão para relações. Mudar de matriz muda o que *parecido* significa.
    - tipo: metodo
      titulo: Comparar textos com cuidado
      md: |
        1. **Define parecido em quê:** assunto, estilo, opinião, origem.
        2. **Escolhe a unidade:** documento, parágrafo, discurso.
        3. **Prepara o texto** de acordo com isso.
        4. **Calcula os pesos dentro do teu corpus** e anota a fórmula, porque há muitas variantes [@salton1988].
        5. **Lê os termos com maior peso** de alguns documentos: fazem sentido?
        6. **Compara pares** e lê os mais próximos, alguns intermédios e os surpreendentes.
        7. **Valida** com juízos humanos numa escala, antes de fixar um limiar.
        8. **Relata** o que a medida não vê: negação, ironia, sinónimos.
    - tipo: debate
      titulo: O cosseno de quê?
      md: |
        Os vetores aprendidos por redes neuronais resolvem o problema dos sinónimos, e a mesma medida, o cosseno, passou a ser aplicada a eles sem grande reflexão. @steck2024 mostraram que, em certos modelos, a semelhança resultante depende da forma como o modelo foi regularizado e pode ser **arbitrária**, com soluções equivalentes a darem vizinhanças diferentes.

        Nos vetores de contagens, cada dimensão é uma palavra e pode explicar-se porque são dois textos próximos. Nos aprendidos, não. Ganha-se sensibilidade ao sentido e perde-se a explicação. Em investigação, usar os dois e comparar é barato, e as discordâncias são os casos que merece a pena ler.
    - tipo: caso
      titulo: Quem concorre com quem?
      md: |
        As estatísticas arrumam empresas em ramos fixos. @hoberg2016 tiveram outra ideia: ler as descrições de produtos que as empresas cotadas norte-americanas têm de apresentar todos os anos, transformá-las em vetores e calcular a semelhança entre todos os pares.

        Cada empresa ficou com a sua própria lista de concorrentes, como num espaço social em que cada pessoa tem o seu círculo, e a vizinhança muda de ano para ano. A classificação explicava melhor os lucros e as margens do que a oficial, e mostrava como as empresas se afastam umas das outras depois de choques. Uma técnica de biblioteca dos anos 1970 redefiniu o conceito de setor.
    - tipo: tendencias
      titulo: Frases inteiras como vetores
      md: |
        @reimers2019 adaptaram modelos de linguagem para produzir vetores de frases comparáveis pelo cosseno, o que tornou possível a pesquisa por sentido em coleções grandes. É hoje a base de sistemas que procuram passagens relevantes antes de responder.

        Para textos históricos e línguas com menos recursos, a contagem com pesos continua a ser uma referência difícil de bater, e um termo de comparação obrigatório. Mede sempre as duas. Se a mais simples chega, tens um método que se explica num parágrafo e corre em qualquer computador.
    codigo:
      titulo: Parecido nas palavras, oposto na opinião
      md: |
        Compara frases com o cosseno ponderado. As que defendem coisas contrárias ficam próximas, e as que dizem o mesmo por outras palavras ficam longe. Vê também o que cada termo contribui.
      code: |
        import csv, re
        import numpy as np

        with open("dados/jornal_noticias.csv", encoding="utf-8") as f:
            corpus = [n["titulo"] + " " + n["texto"] for n in csv.DictReader(f)]
        frases = {
            "A": "A zona sem carros vai salvar o comércio do centro",
            "B": "A zona sem carros não vai salvar o comércio do centro",
            "C": "Proibir automóveis na Baixa traz clientes às lojas",
            "D": "O concerto da banda filarmónica foi no jardim",
        }
        palavras = lambda t: re.findall(r"\\w+", t.lower())
        todos = [palavras(t) for t in [*corpus, *frases.values()]]
        termos = {t: i for i, t in enumerate(sorted({p for d in todos for p in d}))}
        df = np.zeros(len(termos))
        for d in todos:
            for p in set(d):
                df[termos[p]] += 1
        idf = np.log(len(todos) / df)

        def vetor(texto):
            v = np.zeros(len(termos))
            for p in palavras(texto):
                v[termos[p]] += 1
            v = np.where(v > 0, 1 + np.log(np.maximum(v, 1)), 0) * idf      # contagem amortecida × raridade
            return v / np.linalg.norm(v)

        V = {k: vetor(t) for k, t in frases.items()}
        nomes = list(termos)
        for a, b, nota in [("A", "B", "opiniões opostas"), ("A", "C", "mesma ideia, outras palavras"), ("A", "D", "assuntos diferentes")]:
            parcelas = V[a] * V[b]
            top = [(nomes[i], round(float(parcelas[i]), 2)) for i in parcelas.argsort()[::-1][:3] if parcelas[i] > 0]
            print(f"{a}–{b} ({nota}): {parcelas.sum():.2f}   {top}")

        print("\\nPeso de algumas palavras:", {p: round(float(idf[termos[p]]), 1) for p in ("a", "não", "centro", "carros", "filarmónica")})
    ficha:
      fundamentos: Recuperação de informação e hipótese distribucional. A proximidade entre textos aproxima-se pela sobreposição ponderada das suas palavras.
      objetivos: Encontrar textos parecidos, termos característicos e grupos de documentos.
      pressupostos:
      - Vocabulário partilhado indica assunto partilhado
      - Ordem das palavras irrelevante para a pergunta
      - Pesos calculados no corpus certo
      - Validação humana
      procedimento:
      - Definir a semelhança pretendida
      - Preparar textos
      - Contar e ponderar
      - Normalizar o comprimento
      - Calcular semelhanças
      - Ler extremos
      - Validar e fixar limiar
      - Relatar a fórmula
      ferramentas: scikit-learn, gensim, quanteda; FAISS para coleções grandes; Sentence-Transformers para comparar.
      vantagens:
      - Simples, rápida e explicável
      - Sem dados de treino
      - Boa referência para métodos mais complexos
      limites:
      - Cega a sinónimos e negação
      - Sensível à preparação
      - Pesos dependentes do corpus
      escolher: Para assunto e repetição de texto. Para opinião ou paráfrase, usa vetores aprendidos ou codificação humana.
      avaliar:
      - Correlação com juízos humanos
      - Termos de maior peso interpretáveis
      - Limiar justificado
      - Comparação com um método alternativo
    termos:
    - termo: Espaço vetorial
      def: Representação em que cada documento é um ponto com uma coordenada por termo [@salton1975].
    - termo: Frequência inversa de documento
      def: Peso que cresce quanto menos documentos contêm o termo [@sparckjones1972].
    - termo: Cosseno
      def: Medida de semelhança que compara a direção de dois vetores e ignora o comprimento.
    - termo: Vetor denso
      def: Representação aprendida, com poucas dimensões sem significado individual.
    - termo: Limiar
      def: Valor a partir do qual se considera que dois textos são parecidos.
    seminario:
    - A frase com *não* fica quase igual à original. Em que estudo isso seria fatal?
    - Define os setores de atividade cultural da tua cidade pela semelhança dos programas. Que surpresas esperas?
    - Como construirias uma escala humana de semelhança com três colegas?
    leituras:
    - manning2008
    - jurafsky2025
  texto-para-rede:
    seccoes:
    - tipo: historia
      titulo: Palavras que se encontram
      md: |
        Nos anos 1980, um grupo francês de sociologia da ciência queria seguir a formação de temas de investigação sem os impor de fora. @callon1983 usaram as palavras-chave dos artigos: duas palavras que aparecem juntas muitas vezes estão ligadas, e a teia das ligações mostra problemas a nascer e a morrer. Chamaram-lhe análise de copalavras.

        Em paralelo, @carley1993 comparou a análise de conteúdo, que conta conceitos, com a análise de *mapas*, que regista também as relações entre eles. Mostrou que as escolhas de codificação (quantos conceitos, que relações, com que direção) mudam o que se vê, e defendeu que fossem tratadas como decisões teóricas.
    - tipo: teoria
      titulo: O que passa a ser um laço
      md: |
        Uma rede extraída de textos nasce de três definições: o **nó** (palavra, pessoa, hashtag), o **laço** (menção, resposta, coocorrência numa janela) e o **peso**. Nenhuma está nos dados. Uma janela de um parágrafo liga o que uma janela de cinco palavras separa.

        @fuhse2021 propõe uma leitura sociológica: as redes sociais são feitas de comunicação, e as relações são **expectativas** que se formam no que se diz e em como se diz. Uma menção é um acontecimento comunicativo de que se pode inferir uma relação, com cautela.

        A coocorrência bruta tem um defeito conhecido. Termos frequentes encontram-se com todos por simples probabilidade, e a rede enche-se de laços que só refletem popularidade.
    - tipo: metodo
      titulo: Da frase ao grafo
      md: |
        1. **Define nó e laço** numa frase e dá um exemplo e um contraexemplo.
        2. **Unifica variantes:** grafias, maiúsculas, nomes com e sem apelido.
        3. **Escolhe a janela** e testa duas.
        4. **Conta** e guarda a tabela de ligações com a passagem de origem.
        5. **Normaliza pelo acaso:** quantos encontros se esperariam com estas frequências?
        6. **Extrai o esqueleto** com um teste, em vez de um corte arbitrário no peso. @serrano2009 dão um método que respeita as escalas diferentes dos nós.
        7. **Regressa aos textos** das ligações mais importantes.
        8. **Compara** com uma rede baralhada.
    - tipo: debate
      titulo: Mencionar é aproximar?
      md: |
        @conover2011 estudaram mensagens políticas antes de umas eleições norte-americanas e construíram duas redes com as mesmas pessoas. A das **partilhas** separava-se nitidamente em dois campos. A das **menções** não: pessoas de lados opostos falavam umas com as outras, muitas vezes para se atacarem.

        O estudo é um aviso contra conclusões rápidas. Quem visse só a primeira rede falaria de bolhas isoladas; quem visse só a segunda, de diálogo. As duas são verdadeiras e medem relações diferentes. O tipo de laço faz parte da hipótese, e uma rede de menções sem leitura do tom das mensagens é difícil de interpretar.
    - tipo: caso
      titulo: Dois séculos de discursos à nação
      md: |
        @rule2015 aplicaram redes de coocorrência a todos os discursos sobre o estado da União entre 1790 e 2014. Extraíram os termos principais, ligaram os que apareciam juntos, detetaram grupos em cada período e seguiram a sua continuidade ao longo do tempo.

        A visão corrente situa a modernidade política americana no New Deal ou depois da segunda guerra. A rede apontou para mais cedo: a entrada na **primeira guerra mundial**, em 1917, marca a transição para novos objetos e um ritmo de mudança mais rápido. Os autores mostram também continuidades que as palavras escondem, em que o vocabulário muda e a categoria se mantém. O método não dispensou historiadores, deu-lhes uma hipótese datada.
    - tipo: tendencias
      titulo: Relações extraídas por modelos
      md: |
        A extração automática de relações (quem acusa quem, quem apoia o quê) deixou de exigir meses de anotação. Permite redes com sinal, em que um laço pode ser de apoio ou de conflito, e com tipo. A qualidade varia muito com a língua e o género de texto, e o erro nas relações multiplica-se na rede.

        O princípio de guardar a **passagem de origem** de cada laço torna-se indispensável. É o que permite passar de um nó central a trinta frases concretas, e verificar se a centralidade se deve a uma pessoa influente ou a um apelido comum que o programa confundiu.
    codigo:
      titulo: Popularidade ou associação?
      md: |
        Liga duas hashtags quando a mesma conta usa as duas. As mais populares encontram-se com quase todas. Compara o observado com o que daria o acaso e fica só com os laços que ele não explica.
      code: |
        import random, re
        from collections import Counter
        from itertools import combinations
        import pandas as pd
        from humancode import grafico_rede

        pubs = pd.read_csv("dados/praca_publicacoes.csv")
        pubs["tags"] = pubs["texto"].str.findall(r"#\\w+")
        usos = pubs.explode("tags").dropna(subset=["tags"])
        por_conta = [sorted(set(g)) for _, g in usos.groupby("conta")["tags"]]
        contas_por_tag = Counter(t for l in por_conta for t in l)
        frequentes = {t for t, n in contas_por_tag.items() if n >= 4}
        por_conta = [[t for t in l if t in frequentes] for l in por_conta]
        pares = Counter(p for l in por_conta for p in combinations(l, 2))

        random.seed(2026)
        def baralhar(listas, trocas=600):
            """Troca hashtags entre contas: cada conta fica com o mesmo número e cada hashtag com a mesma popularidade."""
            L = [set(l) for l in listas]
            for _ in range(trocas):
                a, b = random.sample(range(len(L)), 2)
                so_a, so_b = sorted(L[a] - L[b]), sorted(L[b] - L[a])
                if so_a and so_b:
                    x, y = random.choice(so_a), random.choice(so_b)
                    L[a] = L[a] - {x} | {y}
                    L[b] = L[b] - {y} | {x}
            return Counter(p for l in L for p in combinations(sorted(l), 2))

        acaso = [baralhar(por_conta) for _ in range(300)]
        esqueleto = []
        print(f"{'par':<40} contas  esperado  o acaso iguala")
        for (a, b), n in pares.most_common():
            valores = [c[a, b] for c in acaso]
            p = sum(v >= n for v in valores) / len(valores)
            if p < 0.05:
                esqueleto.append((a, b, n))
            if n >= 4:
                print(f"{a + ' + ' + b:<40} {n:>5} {sum(valores) / len(valores):>9.1f} {p:>10.0%}   {'fica' if p < 0.05 else 'sai'}")
        print(f"\\nLaços: {len(pares)} observados, {len(esqueleto)} no esqueleto")
        grafico_rede(esqueleto, titulo="Hashtags que se atraem mais do que o acaso")
    ficha:
      fundamentos: Sociologia da ciência, análise relacional do discurso e teoria das redes. As relações entre termos ou pessoas são inferidas de acontecimentos de comunicação.
      objetivos: Transformar textos em redes de atores, conceitos ou ambos, para estudar temas, posições e conversas.
      pressupostos:
      - Nó e laço definidos antes
      - Variantes unificadas
      - Peso comparado com o acaso
      - Ligação à passagem de origem
      procedimento:
      - Definir nós e laços
      - Extrair e unificar
      - Escolher a janela
      - Contar com origem
      - Normalizar e filtrar
      - Visualizar
      - Ler as passagens
      - Testar outra definição
      ferramentas: networkx e igraph, spaCy para entidades, Gephi; textnets em R e Python.
      vantagens:
      - Estrutura de temas sem categorias prévias
      - Liga conteúdo e relações
      - Escala com o corpus
      limites:
      - Muito sensível às definições
      - Coocorrência não é relação
      - Erros de identificação ampliados
      escolher: Quando a pergunta é sobre ligações entre termos ou pessoas. Para saber quanto se fala de cada coisa, basta contar.
      avaliar:
      - Laços verificados numa amostra de passagens
      - Resultado estável com outra janela
      - Comparação com rede baralhada
      - Definições publicadas
    termos:
    - termo: Coocorrência
      def: Presença de dois termos na mesma unidade de texto.
    - termo: Janela
      def: Extensão de texto dentro da qual dois termos se consideram ligados.
    - termo: Esqueleto
      def: Subconjunto dos laços mais fortes do que o esperado [@serrano2009].
    - termo: Rede com sinal
      def: Rede em que os laços podem ser positivos ou negativos.
    - termo: Análise de copalavras
      def: Estudo de um campo pelas palavras-chave que surgem juntas [@callon1983].
    seminario:
    - Que laços eliminados pelo teste te parecem, ainda assim, importantes? O que lhes falta?
    - Desenha as duas redes de Conover para o parlamento português. O que seria o equivalente de uma partilha?
    - Escreve a definição de laço para uma rede de personagens. Dois nomes na mesma página chegam?
    leituras:
    - hagberg2008
`;export{e as default};