var e=`course: explicar-prever
lessons:
  regressao-multipla:
    seccoes:
    - tipo: historia
      titulo: Uma nota de rodapé que vale um curso
      md: |
        Galton tinha mostrado que filhos de pais muito altos tendem para a média [@galton1886]. @yule1899 levou a técnica para a política social. Queria saber porque variava a pobreza assistida em Inglaterra e ajustou uma equação com três causas: a política de assistência, o envelhecimento e o crescimento da população. É uma das primeiras regressões múltiplas das ciências sociais.

        Atribuiu a maior parte da mudança à política. E acrescentou, em nota, que onde se lia *devido a* se devia ler *associado a*. @freedman1991, que reabriu o estudo quase um século depois, viu ali o problema inteiro: a técnica avançou muito, e a passagem da associação à causa continua a depender de argumentos que não cabem na equação.
    - tipo: teoria
      titulo: Três papéis para uma terceira variável
      md: |
        Juntar uma variável a um modelo pode corrigir, estragar ou não fazer diferença, conforme o lugar que ocupa no mecanismo.

        - **Confundidor:** causa das outras duas. Controlar corrige.
        - **Mediador:** está no caminho. Controlar apaga parte do efeito que se queria medir.
        - **Colisor:** consequência das duas. Controlar **cria** uma associação onde não havia nenhuma.

        Os grafos causais de @pearl2009 dão regras para decidir, a partir de um desenho das relações supostas, o que controlar. @elwert2014 reuniram exemplos sociológicos do terceiro caso, e o mais frequente nem se vê como controlo: estudar só os que responderam, os que foram admitidos ou os que ficaram casados.
    - tipo: metodo
      titulo: Do estimando à tabela
      md: |
        1. **Escreve a quantidade que queres conhecer** antes do modelo: efeito de quê, em quem, comparado com quê [@lundberg2021].
        2. **Desenha o grafo** das relações que supões.
        3. **Escolhe os controlos** a partir dele, e não do que está disponível.
        4. **Observa os dados** e as relações, antes de ajustar.
        5. **Ajusta, vê os resíduos** e os casos influentes.
        6. **Interpreta só o coeficiente** para o qual o modelo foi desenhado.
        7. **Mostra o que muda** com alternativas defensáveis.
        8. **Pergunta quão forte** teria de ser uma causa omitida para anular o resultado.
    - tipo: debate
      titulo: A falácia da tabela 2
      md: |
        Muitos artigos apresentam uma tabela com todos os coeficientes e comentam um a um: *a idade aumenta, a escolaridade diminui, os homens têm mais*. @westreich2013 chamaram-lhe a **falácia da tabela 2**. O modelo foi construído para um efeito, e os controlos servem para o corrigir. Os coeficientes deles não têm a mesma interpretação, porque os seus próprios confundidores e mediadores não foram considerados.

        @cinelli2024 mostram, com uma coleção de grafos simples, que a regra popular de *controlar tudo* está errada. Existem maus controlos que aumentam o enviesamento, e controlos inúteis que só tiram precisão. O critério não está nos dados, está na teoria.
    - tipo: caso
      titulo: A idade que se evaporou
      md: |
        Nesta lição, os municípios envelhecidos votam mais, e o efeito quase desaparece quando entra o número de associações. A leitura depende do mecanismo. Se há terras com vida associativa forte que **por isso** retêm população mais velha e participam mais, as associações são confundidor e a idade não conta. Se são as pessoas mais velhas que fundam associações, elas são o **caminho** pelo qual a idade atua, e o controlo apagou o efeito.

        Os números são idênticos nos dois casos. Só o conhecimento das terras, das datas de fundação ou de quem dirige as associações permite escolher. É um bom exemplo de que a regressão responde melhor a quem já sabe muito sobre o assunto.
    - tipo: tendencias
      titulo: Menos modelos, melhores perguntas
      md: |
        @lundberg2021 propõem uma disciplina simples que está a mudar a escrita de artigos: separar o **estimando teórico**, a sua versão observável e a técnica de estimação. Muitas discordâncias entre estudos são, afinal, sobre quantidades diferentes.

        A aprendizagem automática entrou pela porta do lado, para estimar partes do problema que não interessam por si, como a relação dos controlos com o resultado, deixando a parte causal ao desenho. Em paralelo, a formação mudou de tom. O manual de @gelmanhill2020 ensina regressão a partir de comparações e de simulação, e desaconselha organizar conclusões em torno da significância.
    codigo:
      titulo: O controlo que cria a relação
      md: |
        Gera três mundos em que o efeito verdadeiro é conhecido e compara a regressão com e sem a terceira variável. Só num deles controlar é boa ideia.
      code: |
        import numpy as np

        rng = np.random.default_rng(2026)
        n = 20000
        def coef(y, *xs):
            A = np.column_stack([np.ones(n), *xs])
            return np.linalg.lstsq(A, y, rcond=None)[0][1]
        r = lambda: rng.normal(size=n)

        # Confundidor: a terra (z) influencia a idade média (x) e a participação (y). Efeito de x em y: 0
        z = r(); x = 0.8 * z + r(); y = 0.8 * z + r()
        # Mediador: a idade (x2) leva a associações (m), que levam à participação. Efeito total: 0,64
        x2 = r(); m = 0.8 * x2 + r(); y2 = 0.8 * m + r()
        # Colisor: idade (x3) e participação (y3) não têm relação, mas ambas levam a responder ao inquérito (c)
        x3 = r(); y3 = r(); c = 0.8 * x3 + 0.8 * y3 + r()

        print("papel de z    verdade   sem controlo   com controlo")
        for nome, verdade, (a, b, w) in [("confundidor", 0, (y, x, z)), ("mediador", 0.64, (y2, x2, m)), ("colisor", 0, (y3, x3, c))]:
            print(f"{nome:<12} {verdade:>7.2f} {coef(a, b):>13.2f} {coef(a, b, w):>14.2f}")

        ficam = c > 1                                   # estudar só quem respondeu é controlar sem dar por isso
        print(f"\\nSó os que responderam ({ficam.mean():.0%}): correlação entre idade e participação = {np.corrcoef(x3[ficam], y3[ficam])[0, 1]:.2f}")
        print(f"Toda a gente: {np.corrcoef(x3, y3)[0, 1]:.2f}")
    ficha:
      fundamentos: Teoria estatística dos mínimos quadrados e teoria causal. Um coeficiente compara casos que diferem numa variável e são iguais nas outras do modelo; o significado causal vem de pressupostos externos.
      objetivos: Descrever associações condicionais, ajustar comparações e, com um desenho adequado, estimar efeitos.
      pressupostos:
      - Relação aproximadamente linear
      - Controlos justificados por um grafo causal
      - Observações com dependência tratada
      - Causas omitidas discutidas
      procedimento:
      - Definir o estimando
      - Desenhar o grafo
      - Escolher controlos
      - Explorar
      - Ajustar
      - Examinar resíduos
      - Testar alternativas
      - Relatar com incerteza
      ferramentas: statsmodels e numpy em Python, lm e marginaleffects em R; DAGitty para grafos.
      vantagens:
      - Interpretável e bem conhecida
      - Funciona com poucos dados
      - Torna explícitas as comparações
      limites:
      - Causalidade não garantida
      - Sensível à escolha de controlos
      - Resume relações complexas num número
      escolher: Quando interessa uma relação ajustada e explicável. Se só importa prever, compara com outros modelos; se importa a causa, começa pelo desenho do estudo.
      avaliar:
      - Grafo apresentado
      - Resíduos sem padrão
      - Estabilidade entre especificações
      - Interpretação limitada ao coeficiente de interesse
    termos:
    - termo: Estimando
      def: Quantidade que se quer conhecer, definida antes de escolher a técnica [@lundberg2021].
    - termo: Confundidor, mediador, colisor
      def: Causa comum; etapa intermédia; consequência comum de duas variáveis.
    - termo: Grafo causal
      def: Desenho das relações de causa supostas entre variáveis [@pearl2009].
    - termo: Resíduo
      def: Diferença entre o valor observado e o previsto pelo modelo.
    - termo: Falácia da tabela 2
      def: Interpretação de todos os coeficientes de um modelo como efeitos [@westreich2013].
    seminario:
    - Desenha os dois grafos do caso das associações. Que dado recolherias para decidir?
    - Encontra um artigo que interprete todos os coeficientes e reescreve uma frase.
    - Que estudos da tua área analisam só quem "ficou"? Que relação falsa podem criar?
    leituras:
    - shalizi
  regressao-logistica:
    seccoes:
    - tipo: historia
      titulo: Da dose letal ao boletim de voto
      md: |
        A curva em forma de S foi inventada no século XIX para descrever populações que crescem depressa e estabilizam. @berkson1944 propôs usá-la em ensaios biológicos, para relacionar a dose de um veneno com a proporção de mortes, e criou a palavra *logit*. Os adeptos de outra curva muito parecida criticaram-no durante anos.

        @cox1958 deu à técnica a forma geral, com várias variáveis. Os computadores fizeram o resto, e nos anos 1980 tornou-se o método habitual para resultados de sim ou não: votar, casar, emigrar, abandonar a escola. O estudo clássico de @wolfinger1980 sobre quem vota usou um método aparentado, para mostrar que a escolaridade pesava mais do que o rendimento.
    - tipo: teoria
      titulo: O que um coeficiente não diz
      md: |
        A regressão logística trabalha com o logaritmo das possibilidades. Um coeficiente de 0,7 dobra as **possibilidades**, o que é diferente de dobrar a probabilidade. Quem está perto de 50% muda muito, quem está perto de 95% quase nada.

        Há um segundo problema, menos conhecido. Os coeficientes dependem também da variação que o modelo **não** explica. @mood2010 mostrou as consequências: juntar uma variável sem relação nenhuma com as outras altera os coeficientes, e por isso não se podem comparar entre modelos nem entre grupos como se fossem de uma regressão linear. O que muda pode ser só a escala.
    - tipo: metodo
      titulo: Relatar em probabilidades
      md: |
        1. **Verifica o resultado:** o que significa o 1, e quantos há?
        2. **Explora** proporções por grupo antes de ajustar.
        3. **Ajusta** e confirma que convergiu; um coeficiente enorme indica separação perfeita.
        4. **Converte em probabilidades** para casos concretos.
        5. **Calcula efeitos marginais médios,** com os valores observados de cada pessoa, como defendem @hanmer2013.
        6. **Nas interações,** olha para diferenças de probabilidade, e não para o termo de produto [@mize2019].
        7. **Compara previsto e observado** por faixas de probabilidade.
        8. **Escolhe o limiar** segundo o custo dos erros.
    - tipo: debate
      titulo: Usar a reta para o sim e o não?
      md: |
        Alguns economistas preferem a regressão linear mesmo com resultados binários: os coeficientes leem-se diretamente como diferenças de probabilidade e comparam-se entre modelos. A objeção clássica é que pode prever valores abaixo de 0 ou acima de 1.

        A disputa é menos funda do que parece. Quando as probabilidades estão longe dos extremos, os efeitos marginais das duas quase coincidem. Se o objetivo é uma **comparação média**, a reta serve e é mais simples. Se é descrever pessoas com probabilidades muito altas ou muito baixas, ou prever, a curva é melhor. O importante é relatar numa escala que quem lê compreenda, e as possibilidades raramente o são.
    - tipo: caso
      titulo: Dizem que votaram
      md: |
        Os inquéritos mostram sempre mais votantes do que as urnas. @ansolabehere2012 ligaram um grande inquérito norte-americano aos registos eleitorais oficiais, que indicam **se** cada pessoa votou, e puderam comparar o dito com o feito.

        Quem mente parece-se com quem vota: tem mais instrução, mais interesse e mais identificação partidária. Os modelos feitos com respostas declaradas atribuíam por isso a estes fatores um peso muito superior ao que tinham no comportamento validado. O erro estava na variável que se queria explicar, e nenhum controlo o corrigia. Antes de perguntar que modelo usar, convém perguntar **como se sabe** que o 1 é um 1.
    - tipo: tendencias
      titulo: Calibração e transparência
      md: |
        A regressão logística continua a ser uma referência difícil de vencer com dados sociais em tabela, e perde pouco perante métodos muito mais complexos. A atenção deslocou-se para a **calibração**: quando o modelo diz 70%, acontece mesmo em sete de cada dez casos? Uma ordenação excelente pode vir com probabilidades erradas, e as decisões públicas usam as probabilidades.

        É também o último andar de muitas redes neuronais, o que dá uma vantagem a quem a compreende. As discussões sobre explicabilidade, limiares e custos de erro, que verás na lição sobre justiça algorítmica, começam todas aqui.
    codigo:
      titulo: O coeficiente muda, o efeito não
      md: |
        Junta ao modelo uma variável independente da escolaridade. Na regressão linear nada aconteceria; na logística, o coeficiente cresce. O efeito marginal médio conta a história certa.
      code: |
        import numpy as np
        import pandas as pd

        def ajustar(X, y, passos=30):
            A = np.column_stack([np.ones(len(X)), X])
            b = np.zeros(A.shape[1])
            for _ in range(passos):
                p = 1 / (1 + np.exp(-A @ b))
                b += np.linalg.solve(A.T @ (A * (p * (1 - p))[:, None]), A.T @ (y - p))
            return b, A

        def efeito_medio(b, A, j, passo=1):
            """Diferença média de probabilidade se toda a gente tivesse mais uma unidade em j."""
            prob = lambda M: 1 / (1 + np.exp(-M @ b))
            B = A.copy(); B[:, j] += passo
            return (prob(B) - prob(A)).mean()

        rng = np.random.default_rng(2026)
        n = 40000
        escola, outra = rng.normal(size=n), rng.normal(size=n)         # sem relação uma com a outra
        votou = (rng.random(n) < 1 / (1 + np.exp(-(0.8 * escola + 2.0 * outra)))).astype(float)
        for nome, X in [("só escolaridade", escola[:, None]), ("mais a outra variável", np.column_stack([escola, outra]))]:
            b, A = ajustar(X, votou)
            print(f"{nome:<22} coeficiente {b[1]:.2f}   efeito médio {100 * efeito_medio(b, A, 1):.1f} pontos")

        d = pd.read_csv("dados/inquerito_referendo.csv")
        fatores = ["idade", "escolaridade", "associado", "confianca"]
        b, A = ajustar(d[fatores].to_numpy(float), d["votou"].to_numpy(float))
        print("\\nInquérito do referendo, em pontos percentuais:")
        for j, (f, passo) in enumerate(zip(fatores, (10, 3, 1, 1)), 1):
            print(f"  {f:<13} +{passo:<3} {100 * efeito_medio(b, A, j, passo):>5.1f}")
        p = 1 / (1 + np.exp(-A @ b))
        faixas = pd.cut(p, [0, .3, .5, .7, 1])
        print("\\nCalibração (previsto e observado):")
        print(pd.DataFrame({"previsto": p, "observado": d["votou"]}).groupby(faixas, observed=True).agg(["mean", "size"]).round(2).iloc[:, [0, 2, 3]].to_string(header=["previsto", "observado", "pessoas"]))
    ficha:
      fundamentos: Modelos para resultados binários, com a probabilidade ligada às variáveis por uma curva em S. A escala do coeficiente é a das possibilidades, e não a da probabilidade.
      objetivos: Explicar ou prever acontecimentos de sim ou não e estimar probabilidades.
      pressupostos:
      - Resultado bem medido
      - Observações com dependência tratada
      - Casos suficientes das duas respostas
      - Relação adequada na escala logarítmica
      procedimento:
      - Verificar o resultado
      - Explorar proporções
      - Ajustar
      - Calcular probabilidades e efeitos médios
      - Avaliar calibração
      - Escolher limiar
      - Relatar com incerteza
      ferramentas: statsmodels, scikit-learn; glm e marginaleffects em R.
      vantagens:
      - Probabilidades entre 0 e 1
      - Interpretável com efeitos marginais
      - Boa referência preditiva
      limites:
      - Coeficientes não comparáveis entre modelos
      - Instável com acontecimentos raros
      - Sensível a erros no resultado
      escolher: Para resultados binários. Com mais de duas categorias, usa versões multinomiais ou ordinais; para contagens, outros modelos.
      avaliar:
      - Calibração por faixas
      - Capacidade de ordenar em dados novos
      - Resultados em probabilidades
      - Validade da variável explicada
    termos:
    - termo: Possibilidades (odds)
      def: Probabilidade de acontecer dividida pela de não acontecer.
    - termo: Logit
      def: Logaritmo das possibilidades [@berkson1944].
    - termo: Efeito marginal médio
      def: Diferença média de probabilidade associada a uma mudança numa variável.
    - termo: Calibração
      def: Concordância entre probabilidades previstas e frequências observadas.
    - termo: Separação perfeita
      def: Situação em que uma variável adivinha sempre o resultado e o coeficiente cresce sem fim.
    seminario:
    - Explica a alguém sem formação o que significa "duas vezes as possibilidades". Usa bilhetes de lotaria.
    - Quem exagera a participação eleitoral em Portugal? Como o verificarias sem acesso aos cadernos?
    - Que limiar usarias para sinalizar alunos em risco? Quanto custa cada erro, e a quem?
    leituras:
    - gelmanhill2020
  explicar-ou-prever:
    seccoes:
    - tipo: historia
      titulo: Duas culturas
      md: |
        Em 2001, o estatístico Leo Breiman acusou os colegas de se fecharem numa cultura que inventa um modelo dos dados e discute os seus parâmetros, enquanto outra, vinda da informática, tratava o mecanismo como caixa negra e avaliava só a **previsão** [@breiman2001]. O artigo saiu com respostas indignadas e tornou-se um dos mais lidos da área.

        A ideia de avaliar um modelo em casos que ele não viu era mais antiga. @stone1974 formalizou a validação cruzada: deixar casos de fora, prever, repetir. Foi preciso esperar por computadores rápidos para que repetir cem vezes um ajuste deixasse de ser um luxo.
    - tipo: teoria
      titulo: Objetivos diferentes, modelos diferentes
      md: |
        @shmueli2010 argumenta que explicar e prever divergem em cada etapa: que dados recolher, que variáveis incluir, como escolher o modelo, como o avaliar. Um modelo **errado** pode prever melhor do que o verdadeiro, se este tiver parâmetros difíceis de estimar com poucos dados. E um modelo que explica bem pode não prever quase nada, porque o fenómeno é muito variável.

        A razão é a decomposição do erro. Uma parte vem da simplificação excessiva, outra da sensibilidade à amostra, outra é irredutível. Um modelo mais flexível reduz a primeira e aumenta a segunda. Os coeficientes significativos dizem pouco sobre este equilíbrio, que só aparece fora da amostra.
    - tipo: metodo
      titulo: Avaliar sem se enganar
      md: |
        1. **Escreve para que serve o modelo:** explicar, prever ou os dois.
        2. **Separa um conjunto final** e não lhe toques.
        3. **Põe tudo dentro da validação:** escolha de variáveis, normalização, preenchimento de vazios.
        4. **Respeita a estrutura:** pessoas da mesma família, anos seguidos ou lugares vizinhos ficam na mesma parte. @robertsdr2017 mostram quanto se exagera quando se ignora.
        5. **Compara com uma regra simples:** a média, o ano anterior.
        6. **Relata a variação** entre partes.
        7. **Usa o conjunto final uma vez.**
        8. **Pergunta se servirá** noutro país ou noutro ano.
    - tipo: debate
      titulo: A previsão devia julgar a teoria?
      md: |
        @hofman2017 defendem que as ciências sociais acumularam explicações que nunca foram postas à prova fora dos dados que as geraram, e que a previsão devia ser uma exigência normal. Notam também que a precisão depende de escolhas de quem avalia, pelo que deve haver normas comuns.

        A resposta de muitos sociólogos é que prever sem compreender não permite agir, e que uma teoria pode ser boa e o mundo pouco previsível. A síntese de @hofman2021 organiza os trabalhos num quadro de quatro casas, conforme se interessem por efeitos e por previsão, e chama a atenção para a casa quase vazia: a que **junta as duas**.
    - tipo: caso
      titulo: Cento e sessenta equipas tentam prever vidas
      md: |
        Um estudo norte-americano acompanhou milhares de famílias desde o nascimento de uma criança. @salganik2020 organizaram um desafio: com milhares de variáveis recolhidas até aos nove anos, prever seis resultados aos quinze, como as notas ou o despejo. Participaram 160 equipas, com todas as técnicas disponíveis.

        As melhores previsões foram **fracas**, e pouco melhores do que as de um modelo simples com quatro variáveis escolhidas por especialistas. Há várias leituras. Faltarão variáveis, há erro de medida, ou a vida tem uma parte grande de imprevisto. Qualquer delas é incómoda para quem vende sistemas de risco social, e obriga a perguntar pelo ganho face à regra simples.
    - tipo: tendencias
      titulo: Fugas e preditabilidade
      md: |
        @kapoor2023 encontraram, em muitas áreas, resultados espetaculares devidos a **fuga de informação** entre treino e teste, e propuseram uma ficha de verificação para os detetar. A maioria dos casos não era fraude, era normalizar ou escolher variáveis antes de dividir.

        Uma pergunta nova está a ganhar forma: em vez de *que modelo é melhor?*, *quanto se pode prever deste fenómeno?*. Estimar o limite da previsibilidade diz algo sobre o mundo social, e não apenas sobre técnicas. Uma vida pouco previsível é um resultado científico, e talvez uma boa notícia.
    codigo:
      titulo: Prever moedas ao ar com 90% de acerto
      md: |
        Cem variáveis de puro acaso e um resultado também sorteado. Se escolheres as melhores antes de validar, a previsão parece ótima. Põe a escolha dentro da validação e vê o que resta.
      code: |
        import numpy as np

        rng = np.random.default_rng(2026)

        def melhores(X, y, k):
            r = np.abs(((X - X.mean(0)) * (y - y.mean())[:, None]).mean(0) / X.std(0))
            return np.argsort(r)[-k:]

        def acertar(X, y, treino, teste, colunas):
            centro = [X[treino][y[treino] == c][:, colunas].mean(0) for c in (0, 1)]
            d = [((X[teste][:, colunas] - m) ** 2).sum(1) for m in centro]
            return ((d[1] < d[0]).astype(int) == y[teste]).mean()

        def validar(X, y, k, dentro, partes=5):
            ordem = rng.permutation(len(y))
            fora = melhores(X, y, k)                                     # escolha com TODOS os casos
            r = []
            for teste in np.array_split(ordem, partes):
                treino = np.setdiff1d(ordem, teste)
                colunas = melhores(X[treino], y[treino], k) if dentro else fora
                r.append(acertar(X, y, treino, teste, colunas))
            return np.mean(r)

        print("casos  variáveis   escolha antes   escolha dentro")
        for n, p in [(50, 100), (50, 1000), (50, 5000), (500, 1000)]:
            antes, dentro = [], []
            for _ in range(10):
                X, y = rng.normal(size=(n, p)), rng.permutation(np.arange(n) % 2)
                antes.append(validar(X, y, 10, dentro=False))
                dentro.append(validar(X, y, 10, dentro=True))
            print(f"{n:>5} {p:>9} {np.mean(antes):>13.0%} {np.mean(dentro):>15.0%}")
        print("\\nO resultado foi sorteado: 50% é o máximo honesto.")
    ficha:
      fundamentos: Teoria estatística da generalização. O valor preditivo de um modelo só se conhece em casos que não participaram em nenhuma das suas escolhas.
      objetivos: Estimar o desempenho em dados novos, escolher entre modelos e detetar ajuste excessivo.
      pressupostos:
      - Casos novos semelhantes aos conhecidos
      - Independência entre partes
      - Todas as decisões dentro da validação
      - Conjunto final intacto
      procedimento:
      - Definir objetivo e medida
      - Reservar o conjunto final
      - Dividir segundo a estrutura
      - Repetir preparação e ajuste em cada parte
      - Comparar com regra simples
      - Escolher
      - Avaliar uma vez
      - Relatar variação
      ferramentas: scikit-learn (Pipeline, GroupKFold), tidymodels em R.
      vantagens:
      - Estimativa honesta com poucos dados
      - Serve para qualquer modelo
      - Expõe ajustes excessivos
      limites:
      - Não garante validade noutros contextos
      - Fugas subtis
      - Custo de cálculo
      escolher: Sempre que se anuncia capacidade de prever. Para estimar um efeito, usa-a só como complemento.
      avaliar:
      - Escolhas dentro da validação
      - Estrutura dos dados respeitada
      - Ganho face à regra simples
      - Conjunto final usado uma vez
    termos:
    - termo: Validação cruzada
      def: Avaliação repetida em que cada parte dos dados serve uma vez de teste [@stone1974].
    - termo: Ajuste excessivo
      def: Aprendizagem de particularidades da amostra que não se repetem.
    - termo: Fuga de informação
      def: Entrada de dados do teste nas decisões do treino [@kapoor2023].
    - termo: Regra simples de referência
      def: Previsão elementar que qualquer modelo tem de superar.
    - termo: Erro irredutível
      def: Parte do erro que nenhum modelo elimina com a informação disponível.
    seminario:
    - Encontra as decisões tomadas fora da validação no último trabalho que fizeste ou leste.
    - Que uso público farias de um modelo que prevê o abandono escolar pouco melhor do que a regra simples?
    - '"A vida é pouco previsível" é uma conclusão sobre a vida ou sobre os dados? Como distinguirias?'
    leituras:
    - hastie2009
    - scikitlearn
  reduzir-dimensoes:
    seccoes:
    - tipo: historia
      titulo: A reta mais próxima e a inteligência
      md: |
        @pearson1901 procurava a linha que passasse mais perto de uma nuvem de pontos, um problema de geometria. Três anos depois, @spearman1904 notou que os alunos bons numa disciplina tendiam a sê-lo nas outras e propôs uma causa única, a *inteligência geral*. Usava uma matemática aparentada para uma afirmação muito maior.

        A confusão entre as duas coisas teve consequências. @gould1996 contou como o primeiro fator foi tratado como uma coisa real, herdada, mensurável, e usado para ordenar pessoas e grupos. Um eixo que resume correlações existe sempre, por construção. Daí a **reificação** ser o pecado original destes métodos.
    - tipo: teoria
      titulo: Rodar a nuvem até a ver bem
      md: |
        Os componentes principais são direções perpendiculares, ordenadas pela variância que captam. A primeira é a linha ao longo da qual os casos mais se distinguem. Não há hipótese nem causa, só uma mudança de ponto de vista. @jolliffe2016 sublinham as escolhas escondidas: com variáveis em escalas diferentes, padronizar ou não dá resultados distintos, e o sinal dos eixos é arbitrário.

        A análise fatorial, pelo contrário, **supõe** causas latentes. E a análise de correspondências, muito usada em França, aplica a geometria a categorias. @bourdieu1979 serviu-se dela porque pensava o espaço social como um conjunto de posições relativas, e não como uma soma de efeitos: o volume do capital num eixo, a sua composição no outro.
    - tipo: metodo
      titulo: Quantos eixos, e que nome?
      md: |
        1. **Escolhe as variáveis** por uma razão; repetir três medidas do mesmo assunto fabrica um eixo.
        2. **Vê as correlações.** Sem elas, não há nada para resumir.
        3. **Padroniza** se as unidades forem diferentes.
        4. **Decide o número de eixos** comparando com dados baralhados, a *análise paralela* de @horn1965.
        5. **Lê os pesos** e os casos dos extremos antes de dar um nome.
        6. **Dá nomes prudentes** e escreve a alternativa.
        7. **Avalia a estabilidade** com reamostragem.
        8. **Se fizeres um índice,** justifica pesos e mostra a sensibilidade, como recomenda o manual da OCDE [@oecd2008].
    - tipo: debate
      titulo: Migrações ou senos?
      md: |
        Nos anos 1970 a 1990, @cavalli1993 fizeram mapas dos componentes principais da variação genética humana. Os gradientes que atravessavam a Europa foram lidos como marcas de grandes migrações, como a expansão dos primeiros agricultores.

        @novembre2008 mostraram que gradientes e ondas muito parecidos aparecem **por razões matemáticas** sempre que há semelhança entre vizinhos, mesmo sem migração nenhuma. O primeiro eixo dá um declive, o segundo outro, os seguintes formam ondulações. Isso não prova que as migrações não existiram, e hoje há dados antigos que confirmam algumas. Mostra que aquele padrão, sozinho, não era a prova que parecia.
    - tipo: caso
      titulo: O espaço dos gostos
      md: |
        Em *La distinction*, @bourdieu1979 usou inquéritos franceses dos anos 1960 sobre música, mobília, comida e profissões. As análises de correspondências puseram no mesmo plano práticas e grupos: perto uns dos outros, professores e concertos exigentes; noutro canto, comerciantes e outras preferências.

        O livro mostra o que o método faz de melhor: revelar **oposições** sem as impor. E mostra o trabalho que os números não fazem, porque a interpretação apoia-se em entrevistas, fotografias e história. As réplicas noutros países encontraram espaços semelhantes na forma e diferentes no conteúdo, o que é coerente com a teoria: o que distingue muda, e a existência de distinções fica.
    - tipo: tendencias
      titulo: Mapas bonitos e enganadores
      md: |
        Métodos não lineares desenham mapas com ilhas nítidas a partir de dados com milhares de dimensões, e são populares para textos e imagens. @chari2023 mediram quanto distorcem, em biologia: distâncias, vizinhanças e densidades alteram-se tanto que os mapas podem sugerir estruturas que não existem.

        A recomendação atravessa disciplinas. Usa-os para explorar e gerar perguntas; confirma no espaço original; não meças distâncias no mapa. Um gráfico de componentes principais é menos vistoso, e cada eixo tem uma receita que se pode ler. Em ciências humanas, essa legibilidade vale muito.
    codigo:
      titulo: Eixos a sério e eixos do acaso
      md: |
        Compara os eixos dos municípios com os de tabelas baralhadas. Depois cria dados sem história nenhuma, em que só os vizinhos se parecem, e vê surgir gradientes e ondas.
      code: |
        import numpy as np
        import pandas as pd
        from humancode import grafico_linhas

        rng = np.random.default_rng(2026)
        m = pd.read_csv("dados/municipios.csv")
        v = ["populacao", "idade_media", "ensino_superior", "desemprego", "rendimento", "servicos", "associacoes"]
        X = m[v].to_numpy()

        def variancias(X):
            Z = (X - X.mean(0)) / X.std(0)
            s = np.linalg.svd(Z, compute_uv=False) ** 2
            return s / s.sum()

        observado = variancias(X)
        baralhado = np.array([variancias(np.column_stack([rng.permutation(c) for c in X.T])) for _ in range(500)])
        limite = np.quantile(baralhado, 0.95, axis=0)
        print("eixo   variância   limite do acaso")
        for i, (o, l) in enumerate(zip(observado, limite), 1):
            print(f"{i:>4} {o:>10.0%} {l:>15.0%}   {'fica' if o > l else 'ao nível do acaso'}")

        # Quarenta lugares em linha, 300 traços independentes: só há semelhança entre vizinhos
        lugares = np.arange(40)
        proximidade = np.exp(-np.abs(lugares[:, None] - lugares) / 12)
        tracos = np.linalg.cholesky(proximidade + 1e-9 * np.eye(40)) @ rng.normal(size=(40, 300))
        U, s, _ = np.linalg.svd(tracos - tracos.mean(0), full_matrices=False)
        trocas = [int((np.diff(np.sign(np.convolve(U[:, k], np.ones(5) / 5, "valid"))) != 0).sum()) for k in range(4)]
        print("\\nMudanças de sinal ao longo da linha, nos quatro primeiros eixos:", trocas)
        print("Um declive, um arco, uma onda… sem migração nenhuma.")
        grafico_linhas({f"eixo {k + 1}": {int(i): round(float(U[i, k]), 3) for i in lugares} for k in range(3)}, titulo="Gradientes que nascem só da vizinhança")
    ficha:
      fundamentos: Álgebra linear aplicada à descrição de correlações. Os eixos são combinações das variáveis que concentram variância, e o seu significado é atribuído por quem interpreta.
      objetivos: Resumir muitas variáveis em poucas dimensões, visualizar casos e construir índices.
      pressupostos:
      - Variáveis correlacionadas e pertinentes
      - Escala tratada
      - Número de eixos justificado
      - Nome dos eixos discutido
      procedimento:
      - Selecionar variáveis
      - Observar correlações
      - Padronizar
      - Calcular
      - Comparar com o acaso
      - Ler pesos e extremos
      - Testar a estabilidade
      - Interpretar com outras fontes
      ferramentas: numpy e scikit-learn; FactoMineR em R para correspondências; prince em Python.
      vantagens:
      - Descritiva e reprodutível
      - Mostra oposições inesperadas
      - Reduz ruído antes de outros métodos
      limites:
      - Só relações lineares
      - Convite à reificação
      - Sensível à escolha das variáveis
      escolher: Para explorar tabelas com muitas variáveis numéricas. Com categorias, usa correspondências; com hipótese sobre causas latentes, análise fatorial.
      avaliar:
      - Eixos acima do acaso
      - Pesos estáveis em reamostras
      - Nomes compreendidos por outros
      - Conclusão confirmada fora do gráfico
    termos:
    - termo: Componente principal
      def: Combinação de variáveis que capta o máximo de variância restante.
    - termo: Análise paralela
      def: Escolha do número de eixos por comparação com dados aleatórios [@horn1965].
    - termo: Reificação
      def: Tratar um resumo estatístico como se fosse uma coisa existente [@gould1996].
    - termo: Análise de correspondências
      def: Método geométrico para tabelas de categorias.
    - termo: Indicador composto
      def: Índice que combina várias medidas com pesos definidos [@oecd2008].
    seminario:
    - Dá dois nomes diferentes e defensáveis ao primeiro eixo dos municípios. O que muda na leitura?
    - Que variáveis escolherias para um espaço dos gostos em Portugal hoje? Que eixo esperas?
    - O argumento de Novembre e Stephens refuta as migrações? Distingue refutar uma tese de refutar uma prova.
    leituras:
    - jolliffe2016
  agrupar-casos:
    seccoes:
    - tipo: historia
      titulo: A tentação de arrumar
      md: |
        As ciências sociais fizeram tipologias muito antes dos computadores: tipos de suicídio, de dominação, de cidade. @baileykd1994 distingue duas vias. Na **tipologia**, os tipos definem-se por conceitos, e pode haver casas vazias. Na **taxonomia**, agrupam-se casos observados. Os algoritmos deram um impulso enorme à segunda e enfraqueceram o hábito de justificar os tipos.

        @ward1963 trabalhava para a força aérea norte-americana e queria juntar cargos com perfis parecidos, perdendo o mínimo de informação a cada fusão. @macqueen1967 deu nome às *k-médias*, que partem de centros provisórios. As duas ideias, juntar aos poucos ou dividir à volta de centros, cobrem ainda a maior parte dos usos.
    - tipo: teoria
      titulo: O que faz um bom grupo?
      md: |
        Dizer que um grupo é homogéneo e separado dos outros parece uma definição, e são duas exigências que podem chocar. As *k*-médias favorecem grupos redondos e de tamanho parecido, mesmo que os dados tenham filamentos ou núcleos muito desiguais.

        @hennig2015 responde à pergunta sobre os *verdadeiros* grupos recusando-a: não há resposta sem dizer **para quê**. Para comunicar, convêm poucos grupos bem distintos; para selecionar casos a entrevistar, muitos e homogéneos; para representar populações reais, um modelo de mistura. A distância escolhida é a decisão mais teórica de todas, porque define quem se parece com quem, e costuma ser deixada no valor por omissão.
    - tipo: metodo
      titulo: Uma tipologia que se defende
      md: |
        1. **Diz para que serve** e que diferenças importam.
        2. **Escolhe variáveis e pesos.** Padronizar é dar o mesmo peso a todas.
        3. **Representa os dados** antes de agrupar.
        4. **Experimenta dois métodos** com pressupostos diferentes.
        5. **Escolhe o número de grupos** com um índice, como a silhueta de @rousseeuw1987, com dados de referência sem grupos e com a interpretação.
        6. **Mede a estabilidade** com reamostras.
        7. **Descreve os casos centrais e os de fronteira.**
        8. **Valida com variáveis** que não entraram.
    - tipo: debate
      titulo: Quando os grupos passam a existir
      md: |
        Um grupo estatístico recebe um nome e começa a circular: as empresas vendem-no, os jornais usam-no, as pessoas reconhecem-se. O que era um corte num contínuo torna-se uma categoria social.

        @ahlquist2012 aplicaram um método probabilístico às *variedades do capitalismo*, que dividem as economias desenvolvidas em liberais e coordenadas. Encontraram provas fracas e contraditórias dos dois grupos previstos. Aconselham a não usar tipologias como variáveis em regressões sem as testar, porque a incerteza de pertença desaparece quando se transforma num rótulo. A alternativa é trabalhar com as dimensões contínuas ou com **graus** de pertença.
    - tipo: caso
      titulo: As sete classes da BBC
      md: |
        Em 2011, a BBC pôs em linha um inquérito sobre recursos económicos, contactos sociais e gostos culturais, e responderam mais de cento e sessenta mil pessoas. @savage2013 combinaram-no com uma amostra representativa de cerca de mil e propuseram sete classes, da *elite* ao *precariado*. Milhões usaram a calculadora para saber a sua.

        @mills2014 contestou quase tudo: voluntários muito instruídos, uma segunda amostra pequena para sete grupos, classes definidas por aquilo que deviam explicar. O debate é exemplar. Uma parte é técnica, e outra é sobre o que é uma **classe**: uma posição nas relações de trabalho ou um perfil de recursos e práticas. Nenhum algoritmo decide isso.
    - tipo: tendencias
      titulo: Incerteza e texto
      md: |
        Os modelos de mistura dão a cada caso a probabilidade de pertencer a cada grupo e permitem comparar números de grupos com um critério estatístico. Exigem hipóteses sobre a forma, que ficam escritas e podem discutir-se.

        Agrupar textos por vetores aprendidos, com nomes gerados por um modelo de linguagem, tornou-se comum em inquéritos com respostas abertas. O resultado lê-se bem, e a fluência dos nomes esconde grupos incoerentes. A verificação continua artesanal: tirar dez casos de cada grupo, baralhar e pedir a alguém que os volte a arrumar. Se não consegue, o nome não descreve nada.
    codigo:
      titulo: Há mesmo grupos, ou uma nuvem cortada?
      md: |
        Calcula a silhueta para vários números de grupos e compara-a com nuvens sem grupos, de igual dimensão e correlações. Depois mede se os mesmos municípios ficam juntos em reamostras.
      code: |
        import numpy as np
        import pandas as pd

        rng = np.random.default_rng(2026)
        m = pd.read_csv("dados/municipios.csv")
        v = ["populacao", "idade_media", "ensino_superior", "desemprego", "rendimento", "servicos", "associacoes"]
        Z = ((m[v] - m[v].mean()) / m[v].std()).to_numpy()

        def kmedias(X, k, inicios=8):
            melhor = (np.inf, None, None)
            for _ in range(inicios):
                c = X[rng.choice(len(X), k, replace=False)]
                for _ in range(40):
                    g = ((X[:, None] - c) ** 2).sum(2).argmin(1)
                    novo = np.array([X[g == j].mean(0) if (g == j).any() else c[j] for j in range(k)])
                    if np.allclose(novo, c): break
                    c = novo
                custo = ((X - c[g]) ** 2).sum()
                if custo < melhor[0]: melhor = (custo, g, c)
            return melhor[1], melhor[2]

        def silhueta(X, g):
            D = np.sqrt(((X[:, None] - X) ** 2).sum(2))
            s = []
            for i in range(len(X)):
                iguais = (g == g[i]) & (np.arange(len(X)) != i)
                if not iguais.any(): s.append(0); continue
                a = D[i, iguais].mean()
                b = min(D[i, g == j].mean() for j in set(g) - {g[i]})
                s.append((b - a) / max(a, b))
            return np.mean(s)

        print(" k   silhueta   nuvem sem grupos   estabilidade")
        L = np.linalg.cholesky(np.cov(Z.T))
        for k in (2, 3, 4, 5, 6):
            g, _ = kmedias(Z, k)
            nuvens = [(lambda N: silhueta(N, kmedias(N, k, 3)[0]))(rng.normal(size=Z.shape) @ L.T) for _ in range(12)]
            juntos = g[:, None] == g
            acordo = []
            for _ in range(12):
                _, c = kmedias(Z[rng.choice(len(Z), len(Z))], k, 3)          # centros de uma reamostra
                h = ((Z[:, None] - c) ** 2).sum(2).argmin(1)
                mesmo = h[:, None] == h
                acordo.append((juntos & mesmo).sum() / (juntos | mesmo).sum())
            print(f"{k:>2} {silhueta(Z, g):>9.2f} {max(nuvens):>17.2f} {np.mean(acordo):>15.0%}")

        g, _ = kmedias(Z, 4)
        print("\\nQuatro grupos e o tipo que ninguém deu ao algoritmo:")
        print(pd.crosstab(m["tipo"], pd.Series(g, name="grupo")).to_string())
    ficha:
      fundamentos: Taxonomia numérica e teoria das tipologias. A semelhança entre casos é definida por uma distância escolhida, e os grupos são um resumo útil para um fim.
      objetivos: Propor tipos, selecionar casos e descrever a diversidade de um conjunto.
      pressupostos:
      - Finalidade definida
      - Variáveis e escala justificadas
      - Existência de grupos posta à prova
      - Fronteiras examinadas
      procedimento:
      - Definir a finalidade
      - Escolher variáveis e distância
      - Explorar
      - Agrupar com mais de um método
      - Escolher o número
      - Comparar com dados sem grupos
      - Testar a estabilidade
      - Interpretar e validar
      ferramentas: scikit-learn, scipy; pacotes cluster, mclust e fpc em R.
      vantagens:
      - Descreve diversidade sem categorias prévias
      - Boa para escolher casos
      - Comunica com facilidade
      limites:
      - Devolve sempre grupos
      - Muito dependente da escala
      - Os nomes ganham vida própria
      escolher: Para explorar e selecionar casos. Se tens uma teoria dos tipos, define-os por critérios e verifica quantos casos cabem.
      avaliar:
      - Silhueta acima da nuvem de referência
      - Estabilidade em reamostras
      - Validação com variáveis externas
      - Casos de fronteira relatados
    termos:
    - termo: Tipologia e taxonomia
      def: Classificação a partir de conceitos; classificação a partir de casos [@baileykd1994].
    - termo: k-médias
      def: Método que atribui cada caso ao centro mais próximo e recalcula os centros.
    - termo: Silhueta
      def: Comparação, para cada caso, da distância ao seu grupo com a distância ao grupo vizinho [@rousseeuw1987].
    - termo: Modelo de mistura
      def: Modelo que supõe várias populações e dá probabilidades de pertença.
    - termo: Estabilidade
      def: Tendência para os mesmos casos ficarem juntos quando os dados mudam um pouco.
    seminario:
    - Que classe te daria a calculadora da BBC, e em que discordas? O que revela a discordância?
    - Constrói uma tipologia de municípios só com conceitos. Que casas ficariam vazias?
    - Para que finalidade seriam melhores doze grupos do que quatro?
    leituras:
    - scikitlearn
  temas-latentes:
    seccoes:
    - tipo: historia
      titulo: O problema das palavras erradas
      md: |
        Quem procurava *automóvel* não encontrava documentos com *carro*. No fim dos anos 1980, investigadores dos laboratórios Bellcore tentaram resolver o problema com um resultado antigo de álgebra. @eckart1936 tinham mostrado como aproximar uma tabela por outra mais simples com a menor perda possível. @deerwester1990 aplicaram-no à tabela de documentos e palavras: ao reduzir as dimensões, *carro* e *automóvel* ficavam próximos, porque apareciam em companhia parecida.

        @landauer1997 fizeram disso uma teoria psicológica. Propuseram que as crianças aprendem o vocabulário a um ritmo impossível de explicar pela instrução direta por um mecanismo semelhante, e apresentaram a ideia como solução para o problema de Platão: como sabemos tanto a partir de tão pouco?
    - tipo: teoria
      titulo: Decompor uma tabela
      md: |
        A decomposição em valores singulares escreve a tabela como soma de camadas, da mais importante à menos. Ficar com as primeiras conserva os padrões gerais e descarta o resto, que é em parte ruído e em parte pormenor. Os eixos têm dois sentidos, com valores **negativos**, o que os torna difíceis de ler como temas.

        @leeseung1999 impuseram uma restrição: só valores positivos. As partes passam a somar-se sem se anularem, e o resultado assemelha-se a temas. Os modelos probabilísticos [@blei2003] chegam perto por outro caminho, com uma história de como o texto teria sido gerado.

        @levy2014 fecharam o círculo: um dos métodos neuronais mais conhecidos para vetores de palavras faz, sem o dizer, uma decomposição do mesmo género.
    - tipo: metodo
      titulo: Temas que resistem
      md: |
        1. **Escolhe a unidade de texto:** documentos muito longos misturam tudo.
        2. **Prepara e pondera** as palavras, e regista como.
        3. **Experimenta vários números de dimensões** e compara estabilidade e leitura.
        4. **Repete com inícios diferentes** e fica com os temas que voltam.
        5. **Lê os documentos mais representativos** de cada tema, além das palavras.
        6. **Dá um nome** a dois, em separado, e compara.
        7. **Usa o tema como medida** só depois de validado.
        8. **Regista os temas de lixo** em vez de os esconder.
    - tipo: debate
      titulo: Quem percebe os temas?
      md: |
        @chang2009 pediram a pessoas que encontrassem a palavra intrusa entre as de um tema. Os modelos com melhor desempenho estatístico eram por vezes os **menos** compreensíveis. Desde então, usa-se a coerência automática como substituto do juízo humano, e @hoyle2021 mostraram que as versões recentes dessa medida se afastam do que as pessoas consideram coerente.

        @ying2022 mudaram a pergunta. Um tema coerente pode não medir o conceito que interessa ao estudo. Desenharam tarefas curtas em que várias pessoas verificam se o **rótulo** corresponde aos documentos, e concluíram que muitos temas publicados não passariam. Validar um tema é validar uma medição.
    - tipo: caso
      titulo: A máquina faz o exame de inglês
      md: |
        Para testar a sua teoria, @landauer1997 treinaram o modelo com cerca de trinta mil artigos de uma enciclopédia e deram-lhe oitenta perguntas de sinónimos de um exame de inglês para estrangeiros. O modelo escolhia a alternativa com o vetor mais próximo. Acertou em 64%, a mesma proporção dos candidatos a universidades norte-americanas que tinham feito o exame.

        O resultado impressionou e abriu a discussão que ainda dura. Aprender a escolher sinónimos pela companhia das palavras é **compreender**? Os autores não o afirmavam em sentido pleno. Notaram que o melhor resultado aparecia perto das trezentas dimensões, com quedas abruptas para menos e para mais, e isso merecia explicação.
    - tipo: tendencias
      titulo: O mesmo gesto noutra escala
      md: |
        Os métodos atuais agrupam vetores produzidos por modelos de linguagem e descrevem cada grupo pelas palavras distintivas [@grootendorst2022]. Trabalham bem com textos curtos, onde a contagem falha, e herdam do modelo aprendizagens que não se conseguem inspecionar.

        Com corpora pequenos, como os vinte e quatro artigos desta lição, a decomposição simples tem uma virtude pedagógica e científica: cada número pode ser reconstituído à mão. Um bom hábito é começar por ela, anotar o que vês, e só depois usar um método opaco, para perguntar o que ele acrescentou.
    codigo:
      titulo: Partes que se somam, temas que voltam
      md: |
        Decompõe as notícias em partes positivas, com vinte inícios diferentes, e mede que temas reaparecem. O número de temas em que a estabilidade cai é um bom sinal de paragem.
      code: |
        import re
        import numpy as np
        import pandas as pd

        n = pd.read_csv("dados/jornal_noticias.csv")
        with open("dados/stopwords_pt.txt", encoding="utf-8") as f:
            vazias = set(f.read().split())
        docs = [[t for t in re.findall(r"\\w+", f"{l.titulo} {l.etiquetas} {l.texto}".lower()) if t not in vazias and len(t) > 3] for l in n.itertuples()]
        termos = sorted({t for d in docs for t in d if sum(t in e for e in docs) > 1})
        X = np.array([[d.count(t) for t in termos] for d in docs], float)
        X *= np.log(len(docs) / (X > 0).sum(0))
        X /= np.maximum(np.linalg.norm(X, axis=1, keepdims=True), 1e-9)

        def partes(k, semente, voltas=150):
            rng = np.random.default_rng(semente)
            W, H = rng.random((len(X), k)) + .1, rng.random((k, X.shape[1])) + .1
            for _ in range(voltas):                                     # regras de Lee e Seung: tudo fica positivo
                H *= (W.T @ X) / (W.T @ W @ H + 1e-9)
                W *= (X @ H.T) / (W @ H @ H.T + 1e-9)
            H /= np.linalg.norm(H, axis=1, keepdims=True)
            return W, H, ((X - (X @ np.linalg.pinv(H)) @ H) ** 2).sum() / (X ** 2).sum()

        print("temas   por explicar   estabilidade")
        for k in (2, 3, 4, 5, 6, 8):
            corridas = [partes(k, s) for s in range(12)]
            base = min(corridas, key=lambda c: c[2])[1]
            estavel = np.mean([(base @ H.T).max(1).mean() for _, H, _ in corridas])
            print(f"{k:>4} {min(c[2] for c in corridas):>12.0%} {estavel:>14.2f}")

        W, H, _ = min((partes(4, s) for s in range(20)), key=lambda c: c[2])
        print()
        for t in range(4):
            fortes = W[:, t].argsort()[::-1][:3]
            print(f"Tema {t + 1}: " + ", ".join(termos[i] for i in H[t].argsort()[::-1][:6]))
            print("   lê:", " | ".join(n["titulo"][i][:42] for i in fortes))
    ficha:
      fundamentos: Álgebra de matrizes e hipótese distribucional. Padrões de coocorrência em muitos textos são resumidos num pequeno número de dimensões interpretáveis com cautela.
      objetivos: Explorar os assuntos de um corpus, agrupar documentos e melhorar a pesquisa por sentido.
      pressupostos:
      - Vocabulário partilhado entre textos do mesmo assunto
      - Unidade de texto adequada
      - Número de dimensões justificado
      - Nomes atribuídos por pessoas
      procedimento:
      - Preparar o corpus
      - Ponderar
      - Decompor com vários tamanhos
      - Medir estabilidade
      - Ler palavras e documentos
      - Nomear a dois
      - Validar
      - Relatar
      ferramentas: numpy e scikit-learn (TruncatedSVD, NMF), gensim, stm em R, BERTopic.
      vantagens:
      - Funciona com corpora pequenos
      - Determinista no caso da decomposição singular
      - Cada valor é explicável
      limites:
      - Eixos com sinais difíceis de ler
      - Dependente da preparação
      - Temas não são conceitos
      escolher: Para uma primeira leitura de um corpus. Se já sabes que temas procuras, codifica-os e mede-os diretamente.
      avaliar:
      - Temas estáveis entre execuções
      - Documentos representativos coerentes
      - Rótulos confirmados por outras pessoas
      - Comparação com categorias conhecidas
    termos:
    - termo: Decomposição em valores singulares
      def: Escrita de uma tabela como soma de camadas ordenadas por importância.
    - termo: Aproximação de ordem baixa
      def: Versão simplificada de uma tabela com poucas dimensões [@eckart1936].
    - termo: Fatorização não negativa
      def: Decomposição só com valores positivos, em que as partes se somam [@leeseung1999].
    - termo: Palavra intrusa
      def: Teste em que uma pessoa procura a palavra que não pertence a um tema [@chang2009].
    - termo: Tema de lixo
      def: Conjunto de palavras sem unidade de sentido produzido por um modelo.
    seminario:
    - Dá um nome aos quatro temas antes de ler as notícias e depois de as ler. O que mudou?
    - O modelo que acerta 64% dos sinónimos sabe inglês? Que teste te convenceria?
    - As secções do jornal são melhores do que os temas? Para que perguntas?
    leituras:
    - jurafsky2025
  avaliar-justica:
    seccoes:
    - tipo: historia
      titulo: Uma discussão dos anos sessenta
      md: |
        A pergunta sobre algoritmos justos tem mais de meio século. Depois das leis dos direitos civis norte-americanas, discutiu-se se os testes de admissão discriminavam. @cleary1968 deu uma definição precisa: um teste é enviesado para um grupo se, ao prever as notas futuras, errar **sistematicamente** para esse grupo.

        Seguiram-se dez anos de definições concorrentes, com provas de que não eram compatíveis, e o debate apagou-se sem acordo. @hutchinson2019 redescobriram essa literatura e mostraram que a aprendizagem automática estava a reinventar quase todas as fórmulas. A lição que retiram é política: a discussão técnica esgotou-se então por ter deixado de fora o que se considerava **justo**.
    - tipo: teoria
      titulo: Critérios que não cabem juntos
      md: |
        Três ideias parecem óbvias. **Calibração:** o mesmo resultado significa a mesma coisa em todos os grupos. **Igualdade de falsos positivos:** quem é inocente corre o mesmo risco de ser acusado. **Igualdade de falsos negativos:** quem precisa corre o mesmo risco de ser ignorado.

        @kleinberg2017 e @chouldechova2017 provaram, em separado, que não podem verificar-se ao mesmo tempo se a frequência do fenómeno for diferente entre grupos, exceto em casos triviais. Escolher um critério é escolher **quem suporta os erros**.

        Há ainda o que as médias por grupo escondem. @crenshaw1989 mostrou, a partir de casos judiciais, que mulheres negras podiam ser prejudicadas sem que os dados sobre mulheres ou sobre negros o revelassem. Daí a necessidade de examinar cruzamentos.
    - tipo: metodo
      titulo: Uma auditoria em oito passos
      md: |
        1. **Descreve a decisão** e o que acontece a quem é mal classificado.
        2. **Pergunta se o sistema deve existir.**
        3. **Examina a variável prevista:** mede o que se diz que mede?
        4. **Define grupos** e cruzamentos com quem é afetado.
        5. **Calcula taxas de erro** por grupo, com a dimensão e a incerteza.
        6. **Escolhe o critério** e escreve porquê, antes de ver que grupo favorece.
        7. **Testa em uso,** com as pessoas que decidem com o sistema.
        8. **Publica, prevê recurso** e repete a auditoria periodicamente.
    - tipo: debate
      titulo: Uma questão de métricas?
      md: |
        @selbst2019 enumeram as armadilhas da abstração: tratar a justiça como propriedade do modelo e esquecer a instituição que o usa; transportar uma solução de um contexto para outro; supor que conceitos sociais se reduzem a fórmulas; ignorar que o próprio sistema altera comportamentos.

        O caso estudado por @obermeyer2019 ilustra a terceira. Um sistema de saúde usava os **custos** como medida da necessidade. Como se gastava menos com doentes negros igualmente doentes, o algoritmo via-os como mais saudáveis. As previsões de custos estavam bem calibradas; a injustiça estava na escolha do que prever. Mudar a variável mais do que duplicava a proporção de doentes negros com apoio adicional.
    - tipo: caso
      titulo: A maneira de falar passa por ofensa
      md: |
        @sap2019 examinaram conjuntos de mensagens usados para treinar detetores de discurso de ódio. As mensagens escritas em inglês afro-americano eram marcadas como ofensivas muito mais vezes, e os modelos aprendiam e ampliavam a diferença: chegavam a ser duas vezes mais suscetíveis de as assinalar.

        Fizeram depois uma experiência com quem anotava. Quando se avisava que a mensagem podia estar escrita nessa variedade, a probabilidade de a considerarem ofensiva **diminuía**. O erro entrava pela anotação, por falta de contexto. O exercício desta lição, com o registo juvenil e o português do Brasil num sistema afinado para o registo padrão, imita a mesma estrutura, e o remédio começa por perguntar quem anotou e o que sabia.
    - tipo: tendencias
      titulo: Ouvir o desacordo, regular o uso
      md: |
        A anotação costuma resolver divergências por maioria, o que apaga sistematicamente as minorias. @davani2022 treinam modelos que preveem a resposta de cada pessoa e conservam a incerteza, com desempenho igual ou melhor e com informação sobre onde há desacordo social.

        No plano jurídico, a regulamentação europeia da inteligência artificial classifica usos por risco e exige documentação, qualidade de dados e supervisão humana nos mais graves. As obrigações não dizem que critério de justiça aplicar, e essa escolha volta às instituições. O livro de @fairml é a melhor porta de entrada, com exemplos, direito e história.
    codigo:
      titulo: A conta que não fecha
      md: |
        Audita o moderador com intervalos de confiança. Depois mostra a incompatibilidade: com frequências diferentes, igualar a precisão obriga a falsos positivos desiguais.
      code: |
        import numpy as np
        import pandas as pd

        rng = np.random.default_rng(2026)
        d = pd.read_csv("dados/moderacao.csv")

        def taxas(t):
            h, m = t["humano"].to_numpy() == 1, t["modelo"].to_numpy() == 1
            return {"frequência": h.mean(), "acerto": (h == m).mean(), "precisão": h[m].mean(),
                    "falsos positivos": m[~h].mean(), "falsos negativos": (~m[h]).mean()}

        grupos = {g: t for g, t in d.groupby("registo")}
        print(pd.DataFrame({g: taxas(t) for g, t in grupos.items()}).map("{:.0%}".format).to_string())

        print("\\nIntervalos de 95% para os falsos positivos")
        for g, t in grupos.items():
            r = [taxas(t.iloc[rng.integers(0, len(t), len(t))])["falsos positivos"] for _ in range(1000)]
            print(f"  {g:<11} {np.quantile(r, .025):.0%} a {np.quantile(r, .975):.0%}  ({(t['humano'] == 0).sum()} publicações aceitáveis)")

        def falsos_positivos(freq, precisao, falsos_negativos):
            """Relação obrigatória entre as quatro quantidades (Chouldechova, 2017)."""
            return freq / (1 - freq) * (1 - precisao) / precisao * (1 - falsos_negativos)

        print("\\nMesma precisão (80%) e mesmos falsos negativos (20%) nos dois grupos:")
        for freq in (0.1, 0.2, 0.3, 0.4):
            print(f"  se {freq:.0%} das publicações forem ofensivas -> falsos positivos de {falsos_positivos(freq, .8, .2):.1%}")
        print("Quem fala num grupo com mais ofensas paga por elas, mesmo sem ter ofendido ninguém.")
    ficha:
      fundamentos: Filosofia da justiça, teoria da medição e estatística das decisões. Todo o sistema de classificação distribui erros, e a sua distribuição é uma escolha normativa.
      objetivos: Detetar e reduzir diferenças injustificadas de tratamento, e decidir se um sistema deve ser usado.
      pressupostos:
      - Grupos relevantes identificados com os afetados
      - Variável prevista examinada
      - Critério de justiça explícito
      - Contexto de uso incluído
      procedimento:
      - Descrever decisão e danos
      - Questionar a necessidade
      - Examinar rótulos e anotação
      - Medir erros por grupo e cruzamento
      - Estimar incerteza
      - Escolher critério
      - Corrigir ou abandonar
      - Acompanhar em uso
      ferramentas: pandas para tabelas por grupo; Fairlearn e Aequitas; fichas de modelos e de dados.
      vantagens:
      - Torna visíveis danos escondidos na média
      - Obriga a justificar escolhas
      - Apoia o direito de recurso
      limites:
      - Critérios incompatíveis
      - Grupos pequenos dão estimativas incertas
      - Não corrige a instituição
      escolher: Sempre que uma classificação afete pessoas. Quando o dano possível é grave e o benefício incerto, a decisão certa pode ser não automatizar.
      avaliar:
      - Erros por grupo com intervalos
      - Critério justificado por escrito
      - Participação dos afetados
      - Mecanismo de recurso a funcionar
    termos:
    - termo: Falso positivo e falso negativo
      def: Caso inocente assinalado; caso relevante que escapou.
    - termo: Calibração entre grupos
      def: Propriedade de um resultado que tem o mesmo significado em todos os grupos.
    - termo: Interseccionalidade
      def: Análise de desvantagens que surgem do cruzamento de categorias [@crenshaw1989].
    - termo: Variável substituta
      def: Medida disponível usada no lugar do que se quer conhecer.
    - termo: Armadilha da abstração
      def: Erro de tratar um sistema social como se fosse só o seu modelo [@selbst2019].
    seminario:
    - 'Quem deve suportar mais erros no teu caso: quem é acusado sem culpa ou quem sofre a ofensa? Quem decide?'
    - Que variável substituta conheces que esconda uma desigualdade?
    - Escreve a carta de recurso de alguém cuja publicação foi apagada. Que informação lhe falta?
    leituras:
    - fairml
`;export{e as default};