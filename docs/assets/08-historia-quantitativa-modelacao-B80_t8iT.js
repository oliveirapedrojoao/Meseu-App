var e=`course: historia-quantitativa-modelacao
lessons:
  historia-quantitativa:
    seccoes:
    - tipo: historia
      titulo: Preços, homens e máquinas
      md: |
        A história quantitativa tem várias origens. Em França, a crise dos anos 1930 levou historiadores e economistas a estudar os preços do passado. @labrousse1933 construiu séries de cereais do século XVIII e ligou o seu movimento às tensões que antecederam a Revolução. A partir dos anos 1950, a demografia histórica descobriu nos registos paroquiais um arquivo de quem nunca escreveu. Em Cambridge, @wrigley1989 agregaram os livros de 404 paróquias para reconstituir três séculos de população inglesa.

        Nos Estados Unidos, a *nova história económica* juntou teoria económica e econometria. O livro de @fogel1974 sobre a escravatura abriu a polémica mais violenta do género, em parte sobre dados e em parte sobre o que é legítimo calcular.
    - tipo: teoria
      titulo: O que faz de uma fonte uma série
      md: |
        Uma série supõe **homogeneidade**: que o mesmo facto foi registado, da mesma forma, ao longo do tempo. O livro de batismos de 1700 e o de 1850 parecem iguais, e entre os dois mudaram os padres, os limites da paróquia, o hábito de registar os recém-nascidos mortos.

        Convém distinguir três níveis. O **facto** (nasceu uma criança), o **ato** (foi batizada) e o **registo** (o ato foi escrito e conservado). A demografia histórica trabalha com o terceiro para inferir o primeiro, e as correções entre níveis são hipóteses que se têm de publicar.

        O contributo teórico da escola serial foi o de deslocar o acontecimento. Um facto deixa de ser importante por ser único e passa a sê-lo pelo lugar numa sucessão: o ano de 1809 só é extraordinário em relação ao esperado.
    - tipo: metodo
      titulo: Reconhecer uma crise de mortalidade
      md: |
        Comparar óbitos com batismos é um começo, mas depende da natalidade. As crises identificam-se melhor face ao nível **normal** de óbitos.

        1. **Transcreve com critérios** e regista as folhas em falta.
        2. **Testa a homogeneidade:** quebras bruscas que coincidem com mudança de pároco.
        3. **Estima o normal,** com uma média ou mediana móvel dos anos vizinhos que exclua o próprio ano.
        4. **Calcula o índice** óbitos observados / esperados.
        5. **Fixa um limiar** (por exemplo, 1,5) antes de ver os resultados, e testa outros.
        6. **Procura a assinatura** da crise: a epidemia sobe depressa e concentra-se em semanas; a fome reduz também casamentos e conceções nos meses seguintes.
        7. **Confronta com outras fontes** locais.
    - tipo: debate
      titulo: Contar pessoas, calcular vidas
      md: |
        Em 1979, @stone1979 anunciou o regresso da narrativa e criticou o quantitativismo por exigir equipas enormes, esconder os dados e produzir respostas a perguntas secundárias. A crítica teve efeito, embora parte dela já não se aplique: hoje os dados publicam-se e a computação é barata.

        A discussão reacendeu-se com *The history manifesto*, em que @guldi2014 defenderam a longa duração e os grandes dados como caminho para a relevância pública da disciplina. @cohenmandler2015 contestaram os próprios números do livro sobre a evolução das teses e acusaram-no de confundir escala com importância. A lição metodológica é irónica: um manifesto quantitativo criticado pela qualidade das suas contagens.
    - tipo: caso
      titulo: Portugal, do avanço ao atraso
      md: |
        @palmareis2019 construíram a primeira série anual do produto por habitante em Portugal entre 1527 e 1850, a partir de preços, salários e rendas de muitas instituições. Encontraram um crescimento persistente desde a década de 1630, acelerado depois de 1710 e com máximo cerca de 1750, quando o país tinha um rendimento elevado à escala europeia. Seguiu-se um declínio, e em 1850 o nível era semelhante ao dos anos 1530.

        O resultado contraria a imagem de um atraso contínuo. Repara na cadeia de inferência: salários de algumas ocupações, dias de trabalho supostos por ano, consumo estimado por elasticidades. Cada elo está justificado no artigo e pode ser discutido. É esse o padrão de exigência a imitar.
    - tipo: tendencias
      titulo: Microdados e reconstituição automática
      md: |
        A tendência atual é ir além dos agregados e ligar pessoas entre fontes, dos batismos aos recenseamentos, para seguir vidas. A tarefa apoia-se em reconhecimento de escrita e em ligação de registos, com os problemas de erro e de representatividade que já conheces [@abramitzky2021]. Em Portugal, a reconstituição de paróquias tem uma tradição própria e bases de dados construídas ao longo de décadas.

        @ruggles2021 lembram que as fontes de massa também são máquinas políticas. A história da tecnologia dos recenseamentos norte-americanos, dos cartões perfurados aos computadores, mostra que o que se conta e como se conta foi sempre decidido entre a administração, a indústria e a política.
    codigo:
      titulo: Crises segundo três definições
      md: |
        Aplica o critério simples (mais óbitos do que batismos) e um índice face aos anos vizinhos. Os anos que só aparecem num dos critérios são os que merecem leitura.
      code: |
        import csv
        from statistics import median

        with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
            linhas = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]

        def esperado(i, janela=5):
            viz = [linhas[j]["obitos"] for j in range(max(0, i - janela), min(len(linhas), i + janela + 1)) if j != i]
            return median(viz)

        indice = {l["ano"]: l["obitos"] / esperado(i) for i, l in enumerate(linhas)}
        saldo = {l["ano"] for l in linhas if l["obitos"] > l["batismos"]}

        for limiar in (1.25, 1.5, 1.75):
            crise = {a for a, v in indice.items() if v >= limiar}
            print(f"índice >= {limiar}: {len(crise):>2} anos | só pelo índice {sorted(crise - saldo)} | só pelo saldo {sorted(saldo - crise)}")

        print("\\nAnos mais graves")
        for ano, v in sorted(indice.items(), key=lambda p: -p[1])[:6]:
            l = linhas[ano - linhas[0]["ano"]]
            print(f"  {ano}: {l['obitos']} óbitos, {v:.2f} vezes o normal, trigo a {l['preco_trigo']}")
    ficha:
      fundamentos: História serial, demografia histórica e história económica. Pressupõe que factos repetidos, registados de modo estável, revelam estruturas que nenhum documento isolado mostra; a crítica das fontes aplica-se à série inteira.
      objetivos: Reconstituir evoluções de população, preços, salários ou trocas; identificar crises e ciclos; testar hipóteses sobre as suas causas.
      pressupostos:
      - Registo homogéneo ao longo do tempo
      - Lacunas conhecidas e tratáveis
      - Relação estável entre o facto e o seu registo
      - Unidades convertíveis
      procedimento:
      - Criticar a fonte e a sua produção
      - Transcrever com regras
      - Testar homogeneidade e lacunas
      - Construir a série e os índices
      - Comparar com séries paralelas
      - Interpretar com fontes qualitativas
      - Depositar os dados
      ferramentas: Folhas de cálculo, R e Python; bases de demografia histórica; IPUMS; programas de ligação de registos.
      vantagens:
      - Dá visibilidade a populações sem voz nos arquivos
      - Permite comparar regiões e séculos
      - Resultados verificáveis por outras pessoas
      limites:
      - Agregados escondem experiências
      - Fontes administrativas refletem interesses das instituições
      - Risco de anacronismo nas categorias
      escolher: Quando há fontes repetitivas e a pergunta é sobre níveis, ritmos ou relações. Para motivos e significados, combina-a com fontes narrativas.
      avaliar:
      - Crítica explícita da fonte
      - Resistência a outros limiares e correções
      - Coerência entre séries independentes
      - Dados e transcrições acessíveis
    termos:
    - termo: História serial
      def: Estudo de séries homogéneas de factos repetidos ao longo do tempo.
    - termo: Reconstituição de famílias
      def: Técnica de ligação de batismos, casamentos e óbitos para reconstruir percursos familiares.
    - termo: Crise de mortalidade
      def: Período em que os óbitos excedem claramente o nível esperado.
    - termo: Cliometria
      def: Aplicação da teoria económica e da econometria à história.
    - termo: Homogeneidade
      def: Condição de uma série em que as diferenças vêm dos factos e não do modo de os registar.
    seminario:
    - Um pároco novo chega em 1743 e os óbitos infantis duplicam. Que hipóteses distingues e com que documentos?
    - Reconstrói a cadeia de inferência que vai de um livro de contas a uma estimativa do rendimento por habitante. Onde é mais frágil?
    - O que mudaria na crítica de Stone se a escrevesses hoje?
    leituras:
    - feinstein2002
    - navarro2001
  analise-estatistica:
    seccoes:
    - tipo: historia
      titulo: De calcular o Estado a medir a relação
      md: |
        A palavra estatística designou primeiro a descrição do Estado. A passagem ao cálculo da incerteza fez-se na astronomia, com a teoria dos erros, e só depois nas ciências sociais [@stigler1986]. @galton1886 comparou a altura de pais e filhos, notou que os filhos de pais muito altos eram altos mas menos, e chamou *regressão* ao fenómeno. O nome ficou para a técnica.

        O lado sombrio é conhecido: Galton fundou a eugenia, e parte da estatística nasceu para medir diferenças entre pessoas que se queriam hierarquizar. @desrosieres1998 mostra como as médias e as categorias foram construídas em conjunto com as instituições que as usavam.
    - tipo: teoria
      titulo: Quantidade de interesse, estimativa, incerteza
      md: |
        @lundberg2021 propõem começar por uma pergunta que muitos artigos não respondem: qual é exatamente a quantidade que se quer conhecer? Chamam-lhe **estimando** e pedem que se defina sem falar do modelo: em que população, para que unidades, com que comparação. Só depois se escolhe a estratégia que a liga aos dados.

        Uma correlação resume a relação **linear** entre duas variáveis no conjunto observado. Não indica direção, nem mecanismo, nem se vale noutra população. Um valor próximo de zero é compatível com uma relação forte em forma de U.

        O valor *p* responde a uma pergunta estreita: se todos os pressupostos do modelo fossem verdadeiros, incluindo a hipótese nula, com que frequência surgiriam dados tão ou mais extremos? @greenland2016 listam 25 interpretações erradas de *p*, de intervalos e de potência, quase todas frequentes em revistas.
    - tipo: metodo
      titulo: Uma análise que se possa defender
      md: |
        1. **Escreve o estimando** e o que contaria como resposta.
        2. **Desenha os dados** antes de calcular: dispersão, distribuição, casos extremos.
        3. **Resume com medidas adequadas:** mediana em distribuições assimétricas, correlação ordinal quando há casos dominantes.
        4. **Quantifica a incerteza** com intervalos, por fórmula ou reamostragem.
        5. **Analisa o tamanho do efeito** em unidades com sentido, antes de falar de significância.
        6. **Procura variáveis comuns** e estrutura: tempo, espaço, grupos.
        7. **Testa a dependência** do resultado em relação às tuas escolhas.
    - tipo: debate
      titulo: Dados melhores ou modelos melhores?
      md: |
        @freedman1991 contou a história de John Snow e da cólera para defender uma tese impopular. O avanço veio do trabalho de campo, da comparação engenhosa entre companhias de água e do raciocínio, o que chamou *shoe leather*, e não de técnicas sofisticadas. A regressão múltipla dá aparência de controlo sobre variáveis que ninguém mediu bem.

        A posição contrária lembra que as observações não falam por si e que os modelos explicitam o que de outro modo ficaria implícito. As duas convergem num ponto prático: um desenho de investigação forte precisa de pouca estatística, e nenhuma estatística salva um desenho fraco.
    - tipo: caso
      titulo: Trigo caro, óbitos e conceções
      md: |
        @galloway1988 comparou variações anuais de preços de cereais, nascimentos, casamentos e óbitos em vários territórios europeus antes da industrialização. Nos anos seguintes a uma subida de preços, os casamentos e os nascimentos diminuíam de forma regular; os óbitos aumentavam, com intensidade muito diferente de região para região e ao longo do tempo.

        O pormenor decisivo é que comparou **variações** e não níveis, e mediu os efeitos com desfasamento de um ou mais anos. Se tivesse correlacionado os níveis, teria apanhado sobretudo tendências longas: a população cresce, os preços sobem, os óbitos também.
    - tipo: tendencias
      titulo: Para lá do 0,05
      md: |
        A discussão sobre significância mudou o vocabulário das revistas. Pede-se que se relatem estimativas e intervalos, que se registem as análises antes de ver os dados e que se mostrem várias especificações. O manual em aberto de @shalizi, usado na Carnegie Mellon, é representativo do ensino atual: simulação, reamostragem e verificação de modelos ocupam o lugar que antes era das tabelas de testes.

        Em história, a consequência mais útil é a franqueza. Com 60 casos conservados por acaso, um intervalo largo é um resultado, e dizê-lo é preferível a esconder a largura atrás de um asterisco.
    codigo:
      titulo: Correlações sem sentido
      md: |
        @yule1926 mostrou que duas séries independentes que variam lentamente parecem muitas vezes correlacionadas. Simula-o e aplica a lição aos óbitos e ao trigo: compara a correlação dos níveis com a das variações anuais.
      code: |
        import csv, random
        from statistics import mean

        def corr(x, y):
            mx, my = mean(x), mean(y)
            sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
            return sxy / (sum((a - mx) ** 2 for a in x) * sum((b - my) ** 2 for b in y)) ** 0.5

        random.seed(2026)
        def passeio(n):
            s = [0]
            for _ in range(n - 1):
                s.append(s[-1] + random.gauss(0, 1))
            return s

        dif = lambda s: [b - a for a, b in zip(s, s[1:])]
        niveis, variacoes = [], []
        for _ in range(1000):
            a, b = passeio(150), passeio(150)
            niveis.append(abs(corr(a, b)))
            variacoes.append(abs(corr(dif(a), dif(b))))
        print("Séries independentes com |r| > 0,5")
        print(f"  em níveis:    {sum(r > 0.5 for r in niveis) / 1000:.0%}")
        print(f"  em variações: {sum(r > 0.5 for r in variacoes) / 1000:.0%}")

        with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
            d = [{k: float(v) for k, v in l.items()} for l in csv.DictReader(f)]
        trigo, obitos = [l["preco_trigo"] for l in d], [l["obitos"] for l in d]
        print(f"\\nTrigo e óbitos: níveis r = {corr(trigo, obitos):.2f}; variações r = {corr(dif(trigo), dif(obitos)):.2f}")
    ficha:
      fundamentos: 'Teoria das probabilidades e inferência, nas tradições frequencista e bayesiana. O conhecimento obtido é condicional: vale sob um modelo, para uma população, com uma margem.'
      objetivos: Descrever distribuições, medir relações e quantificar a incerteza das conclusões tiradas de dados incompletos.
      pressupostos:
      - Dados gerados por um processo conhecido ou aproximado
      - Independência entre casos ou modelação da dependência
      - Medidas válidas
      - Pergunta fixada antes da análise
      procedimento:
      - Definir o estimando
      - Explorar graficamente
      - Resumir
      - Estimar com intervalos
      - Verificar pressupostos
      - Testar alternativas
      - Relatar tamanho, incerteza e limites
      ferramentas: R, Python (statsmodels, scipy, pandas), JASP e jamovi (livres); Stata e SPSS.
      vantagens:
      - Linguagem comum entre disciplinas
      - Torna explícita a incerteza
      - Detetar relações invisíveis à leitura
      limites:
      - Associação não demonstra causa
      - Facilmente manipulável por escolhas de análise
      - Pouco adequada a poucos casos muito diferentes
      escolher: Quando há casos comparáveis em número suficiente e variáveis bem medidas. Com poucos casos ricos, prefere comparação histórica ou estudo de caso.
      avaliar:
      - Estimando claro
      - Intervalos e tamanhos de efeito
      - Análises alternativas
      - Código e dados disponíveis
    termos:
    - termo: Estimando
      def: Quantidade teórica que a análise pretende conhecer, definida antes do modelo [@lundberg2021].
    - termo: Regressão à média
      def: Tendência para que casos extremos sejam seguidos por outros menos extremos.
    - termo: Correlação espúria
      def: Associação que resulta de tendências ou causas comuns, sem relação direta.
    - termo: Valor p
      def: Probabilidade de dados tão ou mais extremos, sob todos os pressupostos do modelo, incluindo a hipótese nula.
    - termo: Primeiras diferenças
      def: Variações de um período para o seguinte, usadas para retirar tendências.
    seminario:
    - Escreve o estimando da pergunta "o trigo caro mata?". Quantas versões diferentes consegues formular?
    - Freedman diria que a tua análise precisa de sapatos ou de modelos? Que trabalho de arquivo a melhoraria?
    - Escolhe um artigo da tua área e procura três das interpretações erradas listadas por Greenland e colegas.
    leituras:
    - shalizi
  series-temporais:
    seccoes:
    - tipo: historia
      titulo: O barómetro e o acaso
      md: |
        No início do século XX, economistas procuravam nos preços ciclos regulares que permitissem prever crises, como se previa o tempo. Em 1927, Eugen Slutzky, em Moscovo, somou números de lotaria com médias móveis e obteve curvas ondulantes parecidas com as dos ciclos económicos ingleses. O artigo, traduzido uma década depois [@slutzky1937], é um dos avisos mais úteis da disciplina: **a suavização fabrica ondas**.

        A síntese moderna deve-se a Box e Jenkins, cujo manual de 1970 [@boxjenkins] propôs um ciclo de identificação, estimação e verificação de modelos em que cada valor depende dos anteriores.
    - tipo: teoria
      titulo: Observações com memória
      md: |
        O que distingue uma série temporal é a **dependência**: o mês de fevereiro parece-se com o de janeiro. Dez anos de dados mensais não são 120 observações independentes, e tratá-las como tal produz intervalos demasiado estreitos.

        A decomposição clássica separa tendência, sazonalidade e resto. É uma maneira de falar, com escolhas incluídas: a soma ou o produto das partes, a janela da média, a sazonalidade constante ou variável. O **resto** é onde costuma estar a história.

        A noção de **estacionariedade** diz quando se pode generalizar no tempo: média e variação não mudam. As séries históricas raramente a satisfazem, porque a história é mudança. Por isso, o objetivo na investigação não é tanto prever como construir um **contrafactual**: que valores se esperariam se nada de excecional tivesse acontecido?
    - tipo: metodo
      titulo: Medir um acontecimento
      md: |
        1. **Desenha a série** com eixo temporal contínuo, incluindo lacunas.
        2. **Procura quebras de registo** antes de quebras históricas.
        3. **Escolhe o período de referência,** anterior ao acontecimento e sem outros semelhantes.
        4. **Estima o esperado** para cada mês, com tendência e sazonalidade.
        5. **Calcula o excesso** e a sua incerteza, a partir da variabilidade dos anos normais.
        6. **Testa com datas falsas:** aplica o método a anos em que nada aconteceu.
        7. **Interpreta** a forma da curva: subida súbita, patamar, compensação posterior.

        @boxtiao1975 formalizaram a ideia com a análise de intervenção, e o tutorial de @bernal2017 explica a versão usada hoje em saúde pública, a regressão de séries interrompidas.
    - tipo: debate
      titulo: Quando é que tudo mudou?
      md: |
        Procurar visualmente o ponto de viragem é tentador e enganador, porque o olho encontra quebras em séries aleatórias. Também a data pode ter sido escolhida depois de ver o gráfico, o que invalida o teste.

        Do lado da história, a objeção é conceptual. Um modelo com uma intervenção datada supõe um tempo homogéneo, cortado por um acontecimento. Uma invasão, porém, começa antes de chegar: há fugas, requisições, subida de preços. A resposta técnica é permitir efeitos antecipados e graduais; a resposta histórica é explicar porque se escolheu aquele início.
    - tipo: caso
      titulo: Quantas mortes a mais?
      md: |
        @karlinsky2021 reuniram óbitos semanais ou mensais de mais de cem países para estimar a mortalidade excessiva durante a pandemia de COVID-19. O método é intencionalmente simples: uma tendência linear e um padrão sazonal estimados entre 2015 e 2019, projetados para 2020 e comparados com o observado.

        Essa simplicidade foi uma virtude. Contornou as diferenças de testagem e de classificação das causas de morte, que tornavam incomparáveis os números oficiais, e mostrou países em que o excesso era várias vezes superior às mortes declaradas. As limitações também são instrutivas: depende de registos de óbito completos, e faltavam precisamente os países com estatísticas mais frágeis.
    - tipo: tendencias
      titulo: Previsão em massa e intervalos honestos
      md: |
        A automatização tornou a previsão acessível. O método de @taylor2018, desenvolvido numa grande empresa, permite que pessoas sem formação específica ajustem tendências, feriados e quebras a milhares de séries. O risco é a confiança excessiva em intervalos que supõem que o futuro se comporta como o passado.

        O manual aberto de @fpp3 insiste em duas práticas que servem também à investigação histórica: comparar sempre com métodos ingénuos (o mesmo mês do ano anterior) e avaliar com origens sucessivas, isto é, simulando que se está em cada momento do passado sem conhecer o que veio depois.
    codigo:
      titulo: Quantos óbitos a mais em 1809?
      md: |
        Usa 1800–1808 como referência, estima o esperado para cada mês e calcula a incerteza deixando de fora um ano normal de cada vez. É a estrutura do estudo do caso, em miniatura.
      code: |
        import csv
        from statistics import mean, stdev

        with open("dados/obitos_mensais.csv", encoding="utf-8") as f:
            d = {(int(l["ano"]), int(l["mes"])): int(l["obitos"]) for l in csv.DictReader(f)}
        MESES = "jan fev mar abr mai jun jul ago set out nov dez".split()

        def esperado(ano, referencia):
            """Tendência linear do total anual, repartida pelo perfil sazonal dos anos de referência."""
            totais = {a: sum(d[a, m] for m in range(1, 13)) for a in referencia}
            ma, mt = mean(totais), mean(totais.values())
            b = sum((a - ma) * (t - mt) for a, t in totais.items()) / sum((a - ma) ** 2 for a in totais)
            total = mt + b * (ano - ma)
            return {m: total * mean(d[a, m] / totais[a] for a in referencia) for m in range(1, 13)}

        normais = list(range(1800, 1809))
        erros = []
        for a in normais:                                   # datas falsas: anos em que nada aconteceu
            e = esperado(a, [x for x in normais if x != a])
            erros.append(sum(d[a, m] for m in range(1, 13)) - sum(e.values()))
        print("Erro anual do método em anos normais:", [round(e) for e in erros], f"| desvio {stdev(erros):.0f}")

        e = esperado(1809, normais)
        for m in range(1, 13):
            dif = d[1809, m] - e[m]
            print(f"{MESES[m - 1]}  observado {d[1809, m]:>3}  esperado {e[m]:>5.1f}  {'+' * max(0, round(dif))}")
        excesso = sum(d[1809, m] for m in range(1, 13)) - sum(e.values())
        print(f"Excesso no ano: {excesso:.0f} óbitos (margem aproximada: ± {2 * stdev(erros):.0f})")
    ficha:
      fundamentos: Teoria dos processos estocásticos e econometria, com raízes na meteorologia e na análise de preços. O passado da própria série é a principal informação sobre o esperado.
      objetivos: Descrever tendências e ritmos, medir o efeito de acontecimentos datados, prever a curto prazo e comparar séries.
      pressupostos:
      - Intervalos regulares de observação
      - Registo estável ao longo do tempo
      - Período de referência normal
      - Dependência temporal modelada
      procedimento:
      - Representar a série
      - Verificar quebras de registo
      - Decompor
      - Escolher o período de referência
      - Estimar o esperado
      - Medir desvios com incerteza
      - Testar com datas falsas
      - Interpretar
      ferramentas: pandas e statsmodels em Python; fable e forecast em R; Prophet.
      vantagens:
      - Separa rotina de acontecimento
      - Quantifica efeitos sem grupo de controlo
      - Aplica-se a fontes administrativas antigas
      limites:
      - Sensível à escolha do período de referência
      - Não distingue acontecimentos simultâneos
      - Suavização pode criar padrões
      escolher: Com observações repetidas e regulares, em número suficiente antes e depois do que interessa. Com duas ou três datas, usa comparação simples.
      avaliar:
      - Erro em anos normais
      - Estabilidade com outras referências
      - Intervalos que acertam a proporção anunciada
      - Coerência com fontes qualitativas
    termos:
    - termo: Autocorrelação
      def: Correlação de uma série consigo própria em momentos anteriores.
    - termo: Sazonalidade
      def: Padrão que se repete a intervalos fixos, como os meses do ano.
    - termo: Estacionariedade
      def: Propriedade de séries cujas características estatísticas não mudam no tempo.
    - termo: Mortalidade excessiva
      def: Diferença entre os óbitos observados e os esperados na ausência do acontecimento [@karlinsky2021].
    - termo: Série interrompida
      def: Desenho que compara a evolução antes e depois de uma intervenção datada [@bernal2017].
    seminario:
    - Repete a experiência de Slutzky com uma média móvel de sete valores. O que concluis sobre os ciclos que já viste em livros?
    - Para estudar a invasão de 1809, onde começaria o teu período de referência? Justifica com fontes.
    - O que aconteceria ao excesso estimado se os óbitos de soldados não fossem registados na paróquia?
    leituras:
    - fpp3
  modelacao-computacional:
    seccoes:
    - tipo: historia
      titulo: A epidemia em três equações
      md: |
        Em 1927, um médico militar e um bioquímico cego, ambos escoceses, publicaram um modelo em que a população se divide em suscetíveis, infetados e removidos [@kermack1927]. Mostraram que uma epidemia termina antes de infetar toda a gente e que existe um **limiar** de densidade abaixo do qual não arranca. Compararam a curva teórica com os óbitos de peste em Bombaim, em 1905 e 1906.

        A simulação por computador alargou o alcance a problemas sem solução algébrica. Nas humanidades digitais, @mccarty2005 fez da modelação o centro da disciplina: constrói-se um modelo de um conceito, procura-se onde falha, e a falha ensina mais do que o acerto.
    - tipo: teoria
      titulo: Que relação tem um modelo com o mundo?
      md: |
        @morgan1999 propõem que os modelos são **mediadores**: não se deduzem da teoria nem se leem nos dados, têm autonomia parcial em relação a ambos e por isso servem para explorar um com o outro. @weisberg2013 descreve a relação com o mundo como uma semelhança ponderada, em que quem constrói o modelo declara os aspetos que quer captar e com que fidelidade.

        Daqui sai um critério para ler a frase de Box de que todos os modelos estão errados [@box1976]. No contexto original, o ponto é a parcimónia e a atenção aos erros que importam: "não é caso para nos preocuparmos com ratos quando há tigres à solta". A pergunta útil não é se o modelo é verdadeiro. É se os erros que tem afetam a conclusão que tiras.

        @epstein2008 lista dezasseis razões para modelar além da previsão: explicar, orientar a recolha de dados, descobrir perguntas, delimitar o plausível, treinar a intuição.
    - tipo: metodo
      titulo: Construir e interrogar um modelo
      md: |
        1. **Escreve o modelo por palavras** e desenha as transições.
        2. **Lista os pressupostos.** No SIR: população fechada, mistura homogénea, imunidade duradoura, parâmetros constantes.
        3. **Implementa e verifica** com casos de resposta conhecida: sem contágio, nada acontece; o total de pessoas mantém-se.
        4. **Calibra** com dados, se existirem, e guarda uma parte para testar.
        5. **Analisa a sensibilidade:** que resultados mudam com que parâmetros?
        6. **Propaga a incerteza:** apresenta faixas, não uma linha.
        7. **Testa pressupostos estruturais,** e não apenas números. Uma população por idades dá outra curva.
    - tipo: debate
      titulo: Modelos que decidem
      md: |
        Durante a pandemia de COVID-19, os modelos saíram dos artigos para as conferências de imprensa. @saltelli2020 publicaram um manifesto com cinco exigências: explorar as incertezas, evitar a ilusão de precisão que vem da complexidade, tornar visíveis os interesses e valores de quem modela, medir as consequências e reconhecer a ignorância.

        Um equívoco persistente merece análise. Se uma previsão pessimista leva a medidas que a evitam, o modelo não falhou: descrevia um cenário condicional. Avaliá-lo exige perguntar se os mecanismos estavam certos. O equívoco simétrico é usar essa defesa para nunca aceitar um erro.
    - tipo: caso
      titulo: A aldeia de Eyam
      md: |
        Em 1665, a peste chegou a Eyam, uma aldeia inglesa de cerca de 700 habitantes que se terá isolado para proteger as vizinhas. Morreram mais de 250 pessoas em catorze meses. @whittles2016 usaram a lista de óbitos e a composição das famílias para comparar mecanismos de transmissão.

        O modelo que melhor explica os dados inclui duas vias: cerca de um quarto das infeções a partir de roedores e três quartos **entre pessoas**, com maior risco dentro de cada casa. A conclusão alimenta um debate historiográfico longo sobre a transmissão da peste europeia. O registo paroquial, com nomes, datas e moradas, foi o que tornou possível distinguir os mecanismos; uma curva de totais não chegaria.
    - tipo: tendencias
      titulo: Conjuntos de modelos e transparência
      md: |
        As práticas mais recentes combinam modelos independentes em vez de escolher um, porque a diversidade de pressupostos mostra a incerteza estrutural que nenhum isolado declara. Exigem ainda a publicação do código, para que se possa procurar erros.

        Nas ciências históricas, os modelos servem cada vez mais para **delimitar possibilidades** onde faltam documentos: rotas viáveis, rendimentos agrícolas máximos, velocidades de difusão. O argumento assume a forma "esta explicação exigiria valores que nenhuma fonte torna plausíveis", e é um uso rigoroso que não pretende substituir a prova.
    codigo:
      titulo: Uma faixa em vez de uma linha
      md: |
        Os parâmetros não se conhecem ao certo. Sorteia mil combinações plausíveis e descreve a distribuição dos picos. Depois verifica a parte que quase nunca se mostra: o que determina essa variação.
      code: |
        import random
        from statistics import quantiles, mean

        def sir(beta, gama, n=10_000, infetados=5, dias=400):
            s, i, r = n - infetados, infetados, 0
            pico, dia = i, 0
            for t in range(1, dias + 1):
                novos, curados = beta * s * i / n, gama * i
                s, i, r = s - novos, i + novos - curados, r + curados
                if i > pico:
                    pico, dia = i, t
            assert abs(s + i + r - n) < 1e-6      # verificação: ninguém aparece nem desaparece
            return pico, dia, r

        random.seed(2026)
        corridas = []
        for _ in range(1000):
            r0, duracao = random.uniform(1.5, 3.0), random.uniform(5, 12)
            pico, dia, total = sir(r0 / duracao, 1 / duracao)
            corridas.append((r0, duracao, pico, dia, total))

        for nome, i in [("Infetados no pico", 2), ("Dia do pico", 3), ("Total de infetados", 4)]:
            q = quantiles([c[i] for c in corridas], n=20)
            print(f"{nome:<20} mediana {q[9]:>6.0f}   90% das corridas entre {q[0]:.0f} e {q[18]:.0f}")

        def corr(a, b):
            ma, mb = mean(a), mean(b)
            return sum((x - ma) * (y - mb) for x, y in zip(a, b)) / (sum((x - ma) ** 2 for x in a) * sum((y - mb) ** 2 for y in b)) ** 0.5
        colunas = list(zip(*corridas))
        print("\\nO que faz variar cada resultado (correlação com R0 e com a duração)")
        for nome, i in [("Infetados no pico", 2), ("Dia do pico", 3), ("Total de infetados", 4)]:
            print(f"{nome:<20} R0 {corr(colunas[0], colunas[i]):+.2f}   duração {corr(colunas[1], colunas[i]):+.2f}")
    ficha:
      fundamentos: Filosofia da modelação e sistemas dinâmicos. O modelo é um instrumento intermédio entre teoria e dados, com pressupostos declarados e um domínio de validade.
      objetivos: Explorar consequências de hipóteses, comparar mecanismos, delimitar cenários e identificar os dados que faltam.
      pressupostos:
      - Mecanismos essenciais representados
      - Parâmetros estimáveis ou variáveis em faixas plausíveis
      - Implementação verificada
      - Conclusões limitadas ao que o modelo inclui
      procedimento:
      - Formular a pergunta
      - Descrever o modelo por palavras e equações
      - Implementar e verificar
      - Calibrar
      - Analisar sensibilidade e incerteza
      - Comparar com alternativas
      - Comunicar condições e limites
      ferramentas: Python (numpy, scipy), R (deSolve), Stella e Vensim para dinâmica de sistemas; Mesa e NetLogo para agentes.
      vantagens:
      - Torna explícitas as suposições
      - Permite experiências impossíveis na realidade
      - Mostra efeitos não intuitivos
      limites:
      - Pode parecer mais certo do que é
      - Parâmetros difíceis de conhecer no passado
      - Vários modelos ajustam-se aos mesmos dados
      escolher: Quando interessa o mecanismo e não só a descrição. Se bastar resumir observações, usa estatística; se as pessoas diferem e interagem, usa agentes.
      avaliar:
      - Verificação do código
      - Ajuste a dados não usados
      - Análise de sensibilidade
      - Comparação com modelos rivais
    termos:
    - termo: Número básico de reprodução (R0)
      def: Média de infeções causadas por uma pessoa infetada numa população toda suscetível.
    - termo: Verificação e validação
      def: Confirmar que o programa faz o que se pretendia; confirmar que o modelo representa bem o fenómeno.
    - termo: Análise de sensibilidade
      def: Estudo de como os resultados mudam quando mudam parâmetros ou pressupostos.
    - termo: Calibração
      def: Ajuste dos parâmetros para reproduzir observações.
    - termo: Incerteza estrutural
      def: Incerteza sobre a forma do próprio modelo, e não sobre os seus números.
    seminario:
    - Quais dos pressupostos do SIR falham mais gravemente numa vila do século XVI? Que consequência têm para o pico?
    - Aplica a imagem dos ratos e dos tigres ao modelo desta lição.
    - Escolhe três das dezasseis razões de Epstein e exemplifica com um problema das humanidades.
    leituras:
    - sicss
  modelacao-agentes:
    seccoes:
    - tipo: historia
      titulo: Moedas num tabuleiro
      md: |
        Thomas Schelling começou por mover moedas à mão sobre uma grelha. Com uma regra modesta (cada pessoa quer que pelo menos um terço dos vizinhos seja do seu grupo), o tabuleiro separava-se em zonas quase homogéneas [@schelling1971]. O resultado surpreende porque ninguém o quer.

        @epstein1999 transformou a ideia em programa, a *ciência social generativa*, com um lema: "se não o fizeste crescer, não explicaste o seu aparecimento". Explicar uma regularidade social seria especificar pessoas, ambiente e regras a partir das quais ela emerge. @macy2002 traduziram a proposta para a sociologia como uma passagem **dos fatores aos atores**.
    - tipo: teoria
      titulo: Emergência e mecanismos
      md: |
        Um modelo de agentes tem três componentes: agentes com estados e regras, um ambiente (grelha, rede, território) e uma ordem de atuação. O que interessa é o nível de cima, que não está escrito em lado nenhum.

        A teoria por trás é a dos **mecanismos sociais**: uma explicação que mostra como ações individuais, em contexto, produzem um resultado coletivo, e como esse resultado muda o contexto das ações seguintes. O modelo de Schelling mostra um mecanismo **suficiente**. Não mostra que foi esse o que atuou, porque a discriminação no arrendamento, o preço ou a política de habitação produzem o mesmo mapa.

        É a distinção mais importante da lição. A suficiência generativa é uma condição necessária para uma boa explicação, longe de a esgotar.
    - tipo: metodo
      titulo: Do quadro branco à experiência
      md: |
        1. **Escolhe um fenómeno coletivo** e o padrão que queres reproduzir.
        2. **Escreve as regras** mais simples que possam bastar, e justifica cada uma com literatura.
        3. **Descreve o modelo** segundo o protocolo ODD (visão geral, conceitos de desenho, pormenores) [@grimm2020], que permite a outra equipa reprogramá-lo.
        4. **Verifica com casos extremos:** tolerância total, tolerância nula.
        5. **Repete muitas vezes** com sementes diferentes, porque uma corrida é uma anedota.
        6. **Varre os parâmetros** e procura limiares.
        7. **Compara com vários padrões reais** em simultâneo, e não só com um.
    - tipo: debate
      titulo: Um pormenor de programação, uma conclusão diferente
      md: |
        @bruchmare2006 estimaram preferências reais de vizinhança a partir de inquéritos e verificaram que, na sua simulação, a segregação forte dependia de reações em **limiar**. Com preferências que variam de forma contínua, a separação quase desaparecia. A conclusão parecia arrumar o modelo de Schelling como caso especial.

        @vanderijt2009 reexaminaram o modelo e chegaram ao contrário: a conclusão dependia de opções de implementação, e preferências contínuas também podem levar a níveis altos de segregação. Na resposta, os autores reconheceram o erro nesse resultado e defenderam que preferências contínuas só separam quando são suficientemente fortes. O episódio é exemplar. Em simulação, a discussão teórica passa pelo código, e sem código acessível não teria acontecido.
    - tipo: caso
      titulo: O vale que ficou vazio
      md: |
        Long House Valley, no Arizona, foi habitado por comunidades ancestrais dos Pueblo e abandonado por volta de 1300. @axtell2002 reconstituíram, ano a ano, a produtividade do milho no terreno e simularam agregados familiares que escolhiam onde viver e cultivar. O modelo reproduziu o crescimento, a localização dos povoados e a grande quebra do século XIII.

        O dado mais interessante é onde falha. Segundo a simulação, o vale podia continuar a sustentar uma população menor, e ficou vazio. A seca explica a diminuição e não a partida completa, o que abre lugar a razões sociais e rituais. @janssen2009 reprogramou o modelo e mostrou que grande parte do ajuste vinha da capacidade de sustento estimada, um exemplo de revisão que torna o resultado mais claro.
    - tipo: tendencias
      titulo: Agentes que conversam
      md: |
        @park2023 criaram uma pequena vila de 25 agentes controlados por um modelo de linguagem, com memória e planos. Organizaram uma festa e espalharam convites sem instruções para o fazer. A demonstração abriu uma área de simulação com agentes verosímeis.

        Para a investigação, verosímil não chega. Um agente que fala bem tem milhares de milhões de parâmetros que ninguém consegue interpretar, muda com a versão do modelo e reproduz estereótipos dos textos com que foi treinado. O modelo de Schelling cabe numa página e percebe-se porque funciona. O manual de @romanowska2021, escrito para a arqueologia, ensina a manter essa virtude: começar pelo mais simples que possa estar errado de forma interessante.
    codigo:
      titulo: Onde está o limiar?
      md: |
        Varre a tolerância, repete com várias sementes e compara com uma cidade distribuída ao acaso. A curva não é proporcional: pequenas exigências bastam para separar, e com uma exigência muito alta ninguém assenta e a cidade fica misturada.
      code: |
        import random
        from statistics import mean

        L = 18
        VIZ = [(a, b) for a in (-1, 0, 1) for b in (-1, 0, 1) if (a, b) != (0, 0)]

        def iguais(g, i, j):
            viz = [g[(i + a) % L][(j + b) % L] for a, b in VIZ]
            viz = [v for v in viz if v]
            return sum(v == g[i][j] for v in viz) / len(viz) if viz else 1.0

        def semelhanca(g):
            return mean(iguais(g, i, j) for i in range(L) for j in range(L) if g[i][j])

        def schelling(exigencia, semente, vazias=0.15, rondas=40):
            random.seed(semente)
            n = L * L
            k = int(n * vazias)
            casas = [None] * k + ["A", "B"] * ((n - k + 1) // 2)
            casas = casas[:n]
            random.shuffle(casas)
            g = [casas[i * L:(i + 1) * L] for i in range(L)]
            inicio = semelhanca(g)
            for ronda in range(rondas):
                descontentes = [(i, j) for i in range(L) for j in range(L) if g[i][j] and iguais(g, i, j) < exigencia]
                if not descontentes:
                    break
                random.shuffle(descontentes)
                livres = [(i, j) for i in range(L) for j in range(L) if not g[i][j]]
                for i, j in descontentes:
                    k = random.randrange(len(livres))
                    a, b = livres[k]
                    g[a][b], g[i][j] = g[i][j], None
                    livres[k] = (i, j)
            return inicio, semelhanca(g), len(descontentes) / (n - int(n * vazias))

        print("exigência  início  fim   por satisfazer")
        for exigencia in (0.2, 0.3, 0.4, 0.5, 0.6, 0.8):
            r = [schelling(exigencia, s) for s in range(4)]
            print(f"{exigencia:>8.0%} {mean(x[0] for x in r):>7.0%} {mean(x[1] for x in r):>5.0%} {mean(x[2] for x in r):>10.0%}")
    ficha:
      fundamentos: Individualismo metodológico moderado, teoria dos mecanismos e ciência da complexidade. Explicar é mostrar como um padrão coletivo pode surgir da interação entre pessoas heterogéneas.
      objetivos: Explorar mecanismos possíveis, estudar efeitos de limiar e interação, e simular cenários em sociedades presentes ou passadas.
      pressupostos:
      - Regras de comportamento plausíveis
      - Interações locais relevantes
      - Ordem de atuação e ambiente definidos
      - Reprodução do padrão não prova a causa
      procedimento:
      - Escolher o padrão a explicar
      - Definir agentes, ambiente e regras
      - Descrever com ODD
      - Implementar e verificar
      - Repetir com sementes
      - Varrer parâmetros
      - Confrontar com vários padrões
      - Publicar o código
      ferramentas: NetLogo, Mesa (Python), Repast, GAMA; Python puro para modelos pequenos.
      vantagens:
      - Acolhe heterogeneidade e interação
      - Revela consequências não intencionais
      - Serve contextos com poucos dados
      limites:
      - Muitas regras produzem o mesmo resultado
      - Difícil validar no passado
      - Tentação de acrescentar pormenores
      escolher: Quando o fenómeno depende de quem interage com quem. Para médias de grandes populações homogéneas, um modelo de equações é mais simples.
      avaliar:
      - Reprogramação independente
      - Sensibilidade a parâmetros e à ordem
      - Ajuste a vários padrões
      - Comparação com mecanismos rivais
    termos:
    - termo: Agente
      def: Unidade autónoma da simulação, com estados e regras de decisão.
    - termo: Emergência
      def: Aparecimento de um padrão coletivo que não está inscrito nas regras individuais.
    - termo: Suficiência generativa
      def: Capacidade de um conjunto de regras produzir o fenómeno; não prova que foi essa a causa [@epstein1999].
    - termo: Protocolo ODD
      def: Formato normalizado de descrição de modelos de agentes [@grimm2020].
    - termo: Equifinalidade
      def: Situação em que processos diferentes conduzem ao mesmo resultado.
    seminario:
    - Que dados sobre a tua cidade permitiriam distinguir o mecanismo de Schelling da discriminação no arrendamento?
    - O modelo do vale falhou no fim, e os autores fizeram disso um resultado. Encontra um exemplo parecido na tua área.
    - Um colega propõe agentes baseados num modelo de linguagem para simular eleitores. Que perguntas lhe fazes?
    leituras:
    - romanowska2021
  aprendizagem-automatica:
    seccoes:
    - tipo: historia
      titulo: Aprender sem ser programado
      md: |
        Em 1959, Arthur Samuel descreveu um programa que jogava damas e melhorava com a experiência, ao ponto de vencer o próprio autor [@samuel1959]. Na mesma época, um problema das humanidades foi tratado com métodos que hoje chamaríamos aprendizagem supervisionada: @mosteller1963 usaram a frequência de palavras funcionais para atribuir doze *Federalist Papers* de autoria disputada.

        Durante décadas, estatística e aprendizagem automática cresceram separadas. @breiman2001 descreveu-as como duas culturas. Uma supõe um modelo de como os dados foram gerados e procura interpretá-lo; a outra trata esse processo como desconhecido e avalia o modelo pela capacidade de prever casos novos. Defendia que a primeira se tinha fechado sobre si.
    - tipo: teoria
      titulo: Generalizar é o único teste
      md: |
        O objetivo da aprendizagem supervisionada é acertar em casos **que ainda não viu**. A teoria descreve um equilíbrio [@hastie2009]: um modelo demasiado simples erra por não captar a regularidade (enviesamento), um demasiado flexível erra por decorar os acasos do treino (variância).

        A garantia tem uma condição escondida: os casos novos vêm da mesma distribuição que os antigos. Um classificador de temas treinado com jornais de 2010 pode falhar com os de 1970, porque a língua mudou.

        @grimmer2021 propõem às ciências sociais uma atitude agnóstica: nenhum modelo é verdadeiro, e a escolha faz-se pela tarefa. Descobrir categorias, medir conceitos, prever e inferir causas são tarefas diferentes, com critérios de sucesso diferentes.
    - tipo: metodo
      titulo: Um protocolo contra o autoengano
      md: |
        1. **Define a tarefa e o uso** do resultado, incluindo o custo de cada tipo de erro.
        2. **Constrói rótulos** com livro de códigos e concordância medida.
        3. **Separa um conjunto de teste** e esquece-o. Agrupa por autor, jornal ou data, para que casos aparentados fiquem do mesmo lado.
        4. **Escolhe uma referência ingénua** (a classe mais frequente).
        5. **Faz todas as escolhas dentro do treino,** incluindo a seleção de palavras e a normalização.
        6. **Usa validação cruzada** para comparar modelos.
        7. **Avalia uma vez no teste,** com precisão, abrangência e medida F por classe.
        8. **Lê os erros** e documenta o modelo.
    - tipo: debate
      titulo: A crise de reprodutibilidade da previsão
      md: |
        @kapoor2023 recensearam artigos com erros de **fuga de informação** (o modelo teve acesso, no treino, a algo que não teria na realidade) e identificaram o problema em 17 áreas, afetando perto de 300 trabalhos. Reproduziram estudos sobre previsão de guerras civis em que a superioridade dos métodos complexos desaparecia depois de corrigida a fuga.

        O segundo debate é sobre justiça. @fairml mostram que critérios razoáveis de equidade entre grupos são, em geral, incompatíveis entre si, pelo que a escolha é política. O exemplo clássico é o de @obermeyer2019: um algoritmo usado em hospitais norte-americanos previa **custos** como medida de **necessidade** de cuidados. Como se gastava menos com doentes negros igualmente doentes, atribuía-lhes menos prioridade. O modelo acertava no alvo errado.
    - tipo: caso
      titulo: Quem escreveu os doze ensaios?
      md: |
        Entre 1787 e 1788, Hamilton, Madison e Jay publicaram, sob o mesmo pseudónimo, 85 textos a favor da constituição americana. A autoria de doze era reclamada por dois deles. @mosteller1963 escolheram palavras que não dependem do assunto (*upon*, *whilst*, *enough*), mediram as taxas em textos de autoria conhecida e calcularam as probabilidades. O resultado favoreceu Madison em todos.

        O estudo continua a ser um modelo de método. As variáveis tinham uma justificação teórica, testaram-se os pressupostos, usaram-se textos conhecidos para avaliar e a conclusão foi comparada com a dos historiadores, que coincidia. A previsão ganhou força por não estar sozinha.
    - tipo: tendencias
      titulo: Previsão ao serviço da explicação
      md: |
        @molina2019 descrevem usos em sociologia que ultrapassam a classificação: procurar grupos em que um efeito é diferente, medir o limite do previsível, gerar hipóteses a partir de interações inesperadas. A previsão deixa de ser um fim e passa a ser um instrumento de crítica das teorias.

        Na prática das humanidades, a mudança recente é a classificação com modelos de linguagem, sem treino próprio. Dispensa rótulos para começar e não os dispensa para avaliar. A biblioteca mais usada para os métodos clássicos [@scikitlearn] continua a ser a melhor escola, porque obriga a explicitar cada etapa da cadeia.
    codigo:
      titulo: Prever ruído com quase 90% de acerto
      md: |
        Os dados são **puro acaso**: rótulos e variáveis sorteados. Com a seleção de variáveis feita antes da validação cruzada, o classificador parece excelente. Com a seleção dentro de cada volta, volta ao que é: uma moeda ao ar.
      code: |
        import random
        random.seed(2026)

        N, P, K = 40, 1500, 10                     # casos, variáveis, variáveis a escolher
        y = [i % 2 for i in range(N)]
        X = [[random.gauss(0, 1) for _ in range(P)] for _ in range(N)]

        def melhores(treino):
            """As K variáveis com maior diferença de médias entre as classes, no conjunto dado."""
            a, b = [i for i in treino if y[i] == 0], [i for i in treino if y[i] == 1]
            dif = [abs(sum(X[i][p] for i in a) / len(a) - sum(X[i][p] for i in b) / len(b)) for p in range(P)]
            return sorted(range(P), key=lambda p: -dif[p])[:K]

        def prever(caso, treino, variaveis):
            dist = []
            for c in (0, 1):
                g = [i for i in treino if y[i] == c]
                centro = [sum(X[i][p] for i in g) / len(g) for p in variaveis]
                dist.append(sum((X[caso][p] - m) ** 2 for p, m in zip(variaveis, centro)))
            return dist.index(min(dist))

        todos = list(range(N))
        dobras = [todos[k::10] for k in range(10)]
        fora = melhores(todos)                     # ERRO: viu os casos de teste

        certo = errado = 0
        for teste in dobras:
            treino = [i for i in todos if i not in teste]
            dentro = melhores(treino)              # correto: só vê o treino
            for i in teste:
                errado += prever(i, treino, fora) == y[i]
                certo += prever(i, treino, dentro) == y[i]
        print(f"Seleção antes da validação (com fuga): {errado / N:.0%} de acerto")
        print(f"Seleção dentro da validação:           {certo / N:.0%} de acerto")
    ficha:
      fundamentos: 'Teoria estatística da aprendizagem: escolhe-se, num conjunto de funções, a que se espera que erre menos em casos novos. Epistemologicamente, avalia-se pela previsão e não pela verdade do modelo.'
      objetivos: Classificar, prever e descobrir grupos em dados abundantes; medir conceitos em grandes corpora; avaliar quão previsível é um fenómeno.
      pressupostos:
      - Casos novos semelhantes aos do treino
      - Rótulos válidos
      - Ausência de fuga entre treino e teste
      - Medida de erro alinhada com o uso
      procedimento:
      - Definir a tarefa
      - Rotular com fiabilidade
      - Separar o teste por grupos
      - Escolher a referência
      - Treinar e comparar por validação cruzada
      - Avaliar uma vez
      - Analisar erros e grupos
      - Documentar
      ferramentas: scikit-learn, tidymodels (R), Weka e Orange para uso visual; spaCy para texto.
      vantagens:
      - Trata grandes volumes
      - Avaliação empírica clara
      - Capta relações não lineares
      limites:
      - Correlações sem explicação
      - Reproduz desigualdades dos dados
      - Degrada-se quando o contexto muda
      escolher: Quando há muitos casos e a tarefa é classificar ou prever. Para estimar efeitos ou explicar decisões individuais, prefere modelos interpretáveis e desenho causal.
      avaliar:
      - Desempenho em teste independente por classe e por grupo
      - Comparação com referência ingénua
      - Lista de verificação de fugas
      - Exame dos erros
    termos:
    - termo: Generalização
      def: Desempenho do modelo em casos não usados no treino.
    - termo: Enviesamento e variância
      def: Erro por excesso de simplicidade e erro por excesso de sensibilidade ao treino.
    - termo: Fuga de informação
      def: Presença, no treino, de informação que não existiria no momento da previsão [@kapoor2023].
    - termo: Precisão e abrangência
      def: Proporção de acertos entre os casos assinalados; proporção dos casos verdadeiros que foram assinalados.
    - termo: Variável-alvo substituta
      def: Medida disponível usada em lugar daquilo que se quer prever, como custos em vez de necessidade.
    seminario:
    - Encontra uma possível fuga num projeto que classifica notícias por tema usando o nome da secção do jornal.
    - Que variável-alvo substituta usa um sistema que conheces? Quem fica prejudicado?
    - Em que condições aceitarias uma atribuição de autoria feita só por computador?
    leituras:
    - fairml
    - scikitlearn
  aprendizagem-profunda:
    seccoes:
    - tipo: historia
      titulo: Uma controvérsia com vencedores alternados
      md: |
        Em 1958, o psicólogo Frank Rosenblatt propôs o *perceptrão*, uma máquina que ajustava ligações a partir de exemplos [@rosenblatt1958]. Onze anos depois, Minsky e Papert demonstraram limites dos perceptrões de uma camada, entre eles a incapacidade de aprender o "ou exclusivo". A história oficial diz que o livro matou o campo. @olazaran1996 mostra que essa história foi construída durante a própria disputa: a investigação continuou, e o significado da demonstração foi negociado entre grupos que competiam por financiamento.

        O regresso veio com a retropropagação, popularizada por @rumelhart1986, e depois com dados e processadores gráficos. @cardon2018 leem as sete décadas como o confronto entre duas ideias de máquina: a **simbólica**, que raciocina com regras, e a **conexionista**, que induz a partir de exemplos.
    - tipo: teoria
      titulo: Aprender representações
      md: |
        Um neurónio artificial faz uma soma ponderada e aplica-lhe uma curva. A camada seguinte trabalha sobre os resultados da anterior. O que distingue a aprendizagem profunda, segundo @lecun2015, é que as **características não são desenhadas por pessoas**: aprendem-se, do simples ao composto, em função da tarefa.

        O ajuste faz-se por descida do gradiente. Calcula-se quanto cada peso contribuiu para o erro, propagando as derivadas de trás para a frente, e altera-se um pouco cada um. Não há procura de regras nem compreensão no sentido comum, há milhões de pequenas correções.

        Os **pesos** são o conhecimento do modelo, e não são legíveis. Pode perguntar-se o que ativa um neurónio, sem garantia de que a resposta corresponda a um conceito humano.
    - tipo: metodo
      titulo: Quando e como usar uma rede
      md: |
        1. **Começa por um modelo simples.** Se uma regressão chega, fica com ela.
        2. **Parte de um modelo pré-treinado** e adapta-o, porque raramente terás dados para começar do zero.
        3. **Normaliza as entradas** e verifica que a rede consegue decorar dez exemplos. Se não consegue, há um erro no código.
        4. **Separa treino, validação e teste,** e para quando o erro de validação deixa de descer.
        5. **Repete com várias sementes** e relata a variação.
        6. **Testa em dados de outra proveniência.**
        7. **Regista** arquitetura, dados, versão e consumo.

        O manual de @goodfellow2016 é a referência para os fundamentos matemáticos.
    - tipo: debate
      titulo: Explicar a caixa ou não a usar?
      md: |
        @lipton2018 observa que *interpretabilidade* designa coisas diferentes: poder simular o modelo de cabeça, decompô-lo em partes com sentido, ou explicar uma decisão depois de tomada. As explicações posteriores podem ser convincentes e falsas.

        @rudin2019 vai mais longe: em decisões de grande impacto (justiça, saúde, crédito), deve usar-se um modelo **interpretável à partida**, porque a suposta troca entre exatidão e clareza é, com dados estruturados, muitas vezes um mito. A discordância existe sobretudo em imagem, som e texto, em que as redes têm vantagem real. O argumento serve para as humanidades: a clareza é um valor de investigação e não uma perda a compensar.
    - tipo: caso
      titulo: Restaurar inscrições gregas
      md: |
        @assael2022 treinaram uma rede com dezenas de milhares de inscrições gregas para três tarefas: propor letras em falta, atribuir região e datar. Sozinho, o modelo restaurou corretamente 62% dos textos danificados de teste. Historiadores, sozinhos, 25%. Historiadores **com** o modelo, 72%.

        Esse terceiro número é o resultado científico. O sistema não devolve uma resposta, devolve vinte hipóteses ordenadas e mostra que partes do texto pesaram em cada uma, para que a pessoa decida. Um dos usos foi a datação de decretos atenienses que é discutida há décadas, em que as estimativas do modelo se aproximaram das propostas mais recentes. A discussão continua entre epigrafistas, que é o lugar dela.
    - tipo: tendencias
      titulo: Dimensão, energia e dependência
      md: |
        O desempenho cresceu com a dimensão dos modelos e dos dados, e isso tem consequências. @strubell2019 estimaram o consumo e as emissões do treino de modelos de língua e recomendaram que os artigos os relatassem, por razões ambientais e de equidade: uma investigação que só algumas empresas podem repetir deixa de ser verificável.

        Nas humanidades, a resposta tem sido trabalhar com modelos pequenos adaptados, partilhar pesos e dados, e preferir modelos abertos cuja versão se possa citar. A competência a desenvolver é menos a de construir redes do que a de **avaliar** as que outros construíram.
    codigo:
      titulo: O "ou exclusivo", antes e depois da camada escondida
      md: |
        Um neurónio sozinho nunca acerta nos quatro casos, por muito que treine. Com dois neurónios escondidos, a rede aprende em quase todas as tentativas. Repara na que fica presa a meio caminho: é por isso que se repete com várias sementes.
      code: |
        import math, random

        XOR = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
        sig = lambda z: 1 / (1 + math.exp(-z))

        def neuronio(epocas=4000, ritmo=0.5):
            w = [random.uniform(-1, 1) for _ in range(3)]
            for _ in range(epocas):
                for (a, b), alvo in XOR:
                    s = sig(w[0] * a + w[1] * b + w[2])
                    for k, x in enumerate((a, b, 1)):
                        w[k] -= ritmo * (s - alvo) * x
            return [sig(w[0] * a + w[1] * b + w[2]) for (a, b), _ in XOR]

        def rede(epocas=6000, ritmo=0.5):
            h = [[random.uniform(-1, 1) for _ in range(3)] for _ in range(2)]     # camada escondida
            o = [random.uniform(-1, 1) for _ in range(3)]                          # saída
            def frente(a, b):
                e = [sig(w[0] * a + w[1] * b + w[2]) for w in h]
                return e, sig(o[0] * e[0] + o[1] * e[1] + o[2])
            for _ in range(epocas):
                for (a, b), alvo in XOR:
                    e, s = frente(a, b)
                    d = s - alvo                                                   # erro à saída
                    atras = [d * o[k] * e[k] * (1 - e[k]) for k in range(2)]       # parte de cada neurónio
                    for k, x in enumerate((*e, 1)):
                        o[k] -= ritmo * d * x
                    for k in range(2):
                        for m, x in enumerate((a, b, 1)):
                            h[k][m] -= ritmo * atras[k] * x
            return [frente(a, b)[1] for (a, b), _ in XOR]

        certos = lambda r: sum(round(v) == alvo for v, (_, alvo) in zip(r, XOR))
        for semente in range(5):
            random.seed(semente)
            um = neuronio()
            random.seed(semente)
            dois = rede()
            print(f"semente {semente}: um neurónio {certos(um)}/4 {[round(v, 2) for v in um]} | com camada escondida {certos(dois)}/4 {[round(v, 2) for v in dois]}")
    ficha:
      fundamentos: 'Conexionismo e otimização estatística: o conhecimento está distribuído por pesos ajustados a exemplos. Epistemologicamente indutivo, privilegia o desempenho e adia a explicação.'
      objetivos: Reconhecer padrões complexos em imagem, som e texto; adaptar modelos gerais a coleções específicas; gerar hipóteses para revisão humana.
      pressupostos:
      - Muitos dados ou um modelo pré-treinado adequado
      - Semelhança entre treino e aplicação
      - Capacidade de avaliar sem abrir a caixa
      - Recursos de cálculo e registo do consumo
      procedimento:
      - Estabelecer uma referência simples
      - Escolher um modelo pré-treinado
      - Preparar e dividir os dados
      - Adaptar com validação
      - Repetir com várias sementes
      - Testar noutra proveniência
      - Documentar e citar a versão
      ferramentas: PyTorch, Keras, Hugging Face Transformers; cadernos com processador gráfico; micrograd para aprender.
      vantagens:
      - Dispensa desenhar características
      - Excelente em dados não estruturados
      - Reutilizável por adaptação
      limites:
      - Opaca
      - Exige dados e energia
      - Sensível a atalhos e a mudanças de contexto
      escolher: Para imagens, manuscritos, som e texto em grande escala. Com tabelas pequenas ou decisões que exigem justificação, usa modelos interpretáveis.
      avaliar:
      - Ganho sobre a referência simples
      - Variação entre sementes
      - Desempenho fora da coleção
      - Utilidade para quem investiga, medida com pessoas
    termos:
    - termo: Retropropagação
      def: Cálculo da contribuição de cada peso para o erro, da saída para a entrada [@rumelhart1986].
    - termo: Função de ativação
      def: Curva não linear aplicada à soma de cada neurónio.
    - termo: Pré-treino e adaptação
      def: Treino geral num grande conjunto, seguido de ajuste a uma tarefa específica.
    - termo: Paragem antecipada
      def: Interrupção do treino quando o erro de validação deixa de diminuir.
    - termo: Interpretabilidade
      def: Conjunto de propriedades que permitem a uma pessoa compreender o funcionamento ou as decisões de um modelo [@lipton2018].
    seminario:
    - Olazaran mostra que uma demonstração matemática teve um significado negociado. Que outro resultado científico conheces assim?
    - Porque é que os 72% são mais importantes do que os 62%? Desenha uma avaliação semelhante para o teu domínio.
    - Que decisão da tua instituição nunca deveria ser tomada por um modelo que ninguém sabe explicar?
    leituras:
    - cs231n
    - goodfellow2016
`;export{e as default};