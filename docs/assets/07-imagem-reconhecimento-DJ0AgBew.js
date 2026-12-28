var e=`course: imagem-reconhecimento
lessons:
  ocr:
    seccoes:
    - tipo: historia
      titulo: Ler para quem não vê, ler para os bancos
      md: |
        As primeiras patentes de máquinas de leitura são do início do século XX e tinham dois destinos: ajudar pessoas cegas e automatizar a telegrafia. @mori1992 dividem a história em gerações. Nos anos 1960, máquinas comerciais liam só tipos de letra desenhados para elas, usados em cheques. Depois vieram os sistemas para letra impressa corrente e, por fim, os que admitem má qualidade e layouts complexos.

        A viragem técnica foi trocar regras por aprendizagem. @lecun1998 mostraram que uma rede convolucional treinada em exemplos superava as características desenhadas à mão, e o seu sistema leu cheques em bancos norte-americanos. O Tesseract, desenvolvido na Hewlett-Packard entre 1984 e 1994 e aberto em 2005 [@smith2007], tornou-se o motor livre de referência e passou depois a redes neuronais.
    - tipo: teoria
      titulo: O erro não é uniforme
      md: |
        Reconhecer é inferir o texto mais provável a partir de uma imagem imperfeita, combinando duas fontes: a **evidência visual** (esta mancha parece *rn* ou *m*) e um **modelo de língua** (em português, "invemo" é improvável). A segunda corrige e também inventa: moderniza grafias, porque foi treinada com textos atuais.

        Os erros concentram-se. Afetam mais as palavras raras, os nomes próprios, os números, as notas de rodapé, o jornal mal impresso e a tipografia antiga. Quem conta palavras num corpus com OCR está, por isso, a contar melhor umas coisas do que outras.

        A medida corrente é a **taxa de erro por carácter** (distância de edição a dividir pelo comprimento da referência). Uma taxa de 2% parece excelente. Se os erros fossem independentes, uma palavra de oito letras sairia intacta em cerca de 85% dos casos, e um nome próprio de quinze, em 74%.
    - tipo: metodo
      titulo: Medir antes de usar
      md: |
        1. **Sorteia páginas** por estratos (década, jornal, qualidade de imagem), e não as mais bonitas.
        2. **Transcreve-as à mão** com regras escritas.
        3. **Mede por carácter e por palavra,** no total e por estrato.
        4. **Classifica os erros:** confusões de forma (\`rn\`/\`m\`), segmentação, linhas trocadas.
        5. **Avalia a tarefa e não só o texto.** Quantos dos nomes que procuras aparecem?
        6. **Corrige com parcimónia** e guarda a saída original.
        7. **Publica o relatório** com o corpus: motor, versão, parâmetros, taxas.

        @holley2009, no programa de jornais da biblioteca nacional da Austrália, fez este trabalho em grande escala e concluiu que os ganhos maiores vinham da correção feita pelo público, e não dos ajustes ao programa.
    - tipo: debate
      titulo: OCR sujo ou edição de pleno direito?
      md: |
        @cordell2017 propõe levar a sério o texto com erros. Um OCR não é uma cópia falhada, é uma **edição** produzida por instituições, contratos e programas, com uma história que a bibliografia sabe estudar. Quem trabalha em jornais do século XIX cita quase sempre a imagem e pesquisa sempre o OCR, sem o dizer. A sua proposta é tornar visível essa camada.

        O argumento tem uma consequência metodológica: a crítica do OCR faz parte da crítica das fontes, e a citação de uma pesquisa devia indicar a versão do texto pesquisado.
    - tipo: caso
      titulo: Quanto erro aguenta uma análise?
      md: |
        @hill2019 compararam um mesmo conjunto de obras inglesas do século XVIII em duas versões: OCR e transcrição manual. Repetiram nas duas versões a modelação de tópicos, a atribuição de autoria, a análise de colocações e os modelos vetoriais. Os erros não pesam o mesmo em todos os métodos: o que resiste numa análise pode falhar noutra, e a qualidade mínima aceitável depende da pergunta.

        @vanstrien2020 mediram outras tarefas em jornais e encontraram um quadro menos uniforme. A pesquisa resistia bem; a segmentação de frases, o reconhecimento de entidades e a análise sintática pioravam depressa com erros moderados. A pergunta certa não é "o OCR é bom?". É "é bom para quê?".
    - tipo: tendencias
      titulo: Cadeias abertas e línguas esquecidas
      md: |
        O projeto alemão OCR-D construiu um ecossistema aberto de módulos combináveis para impressos dos séculos XVI a XVIII, com formatos comuns e avaliação em cada etapa [@neudecker2019]. A aposta é na **reprodutibilidade**: saber exatamente que cadeia produziu cada página.

        Usa-se também correção por modelos de linguagem, com resultados irregulares. Quando corrigem, melhoram a leitura; quando se enganam, produzem uma frase perfeita que não está na página. Para investigação, é preferível um erro visível a uma correção invisível.
    codigo:
      titulo: De 2% por carácter a quantas palavras?
      md: |
        Mede a taxa de erro do excerto de jornal, por carácter e por palavra, e mostra que tipo de palavras falha. As frases são as da lição.
      code: |
        def distancia(a, b):
            anterior = list(range(len(b) + 1))
            for i, x in enumerate(a, 1):
                atual = [i]
                for j, y in enumerate(b, 1):
                    atual.append(min(anterior[j] + 1, atual[-1] + 1, anterior[j - 1] + (x != y)))
                anterior = atual
            return anterior[-1]

        verdade = open("dados/ocr_verdade.txt", encoding="utf-8").read().strip()
        ocr = open("dados/ocr_jornal.txt", encoding="utf-8").read().strip()

        cer = distancia(verdade, ocr) / len(verdade)
        wer = distancia(verdade.split(), ocr.split()) / len(verdade.split())
        print(f"Erro por carácter: {cer:.1%} | erro por palavra: {wer:.1%}")
        print("Erradas:", [(v, o) for v, o in zip(verdade.split(), ocr.split()) if v != o])

        # Se os erros fossem independentes, que palavras sairiam intactas?
        for n in (3, 8, 15):
            print(f"Palavra de {n:>2} letras: intacta em {(1 - 0.02) ** n:.0%} dos casos com 2% de erro, {(1 - cer) ** n:.0%} com a taxa deste excerto")
    ficha:
      fundamentos: 'Reconhecimento de padrões e inferência estatística: o texto é a sequência mais provável dada a imagem e um modelo da língua. Do ponto de vista bibliográfico, o resultado é uma nova edição do documento.'
      objetivos: 'Converter impressos digitalizados em texto pesquisável e analisável: jornais, livros, relatórios, formulários.'
      pressupostos:
      - Imagem com resolução e contraste suficientes
      - Tipografia e língua representadas no treino do motor
      - Estrutura da página corretamente segmentada
      - Taxa de erro compatível com a tarefa
      procedimento:
      - Selecionar e digitalizar segundo normas
      - Pré-processar a imagem
      - Segmentar colunas e linhas
      - Reconhecer
      - Avaliar numa amostra transcrita
      - Corrigir ou treinar
      - Publicar texto, imagem e relatório
      ferramentas: Tesseract, Kraken, Calamari, OCR-D, eScriptorium; serviços comerciais; ocreval e dinglehopper para avaliação.
      vantagens:
      - Abre à pesquisa milhões de páginas
      - Custo por página muito baixo
      - Pode ser melhorado com treino específico
      limites:
      - Erros concentrados em nomes, números e material degradado
      - Modernização involuntária da grafia
      - Pesquisa que não encontra não prova ausência
      escolher: Para impressos em quantidade. Em manuscritos usa HTR; em poucos documentos decisivos, transcreve à mão.
      avaliar:
      - Taxas de erro por carácter e por palavra, por estrato
      - Cobertura na pesquisa de nomes
      - Efeito na análise final
      - Documentação da cadeia usada
    termos:
    - termo: Taxa de erro por carácter (CER)
      def: Distância de edição entre a saída e a referência, dividida pelo número de caracteres da referência.
    - termo: Verdade de terreno (ground truth)
      def: Transcrição de referência, feita por pessoas, usada para treinar ou avaliar.
    - termo: Segmentação de página
      def: Identificação de colunas, blocos, linhas e da sua ordem de leitura.
    - termo: Modelo de língua
      def: Componente que estima a probabilidade de sequências de caracteres ou palavras.
    - termo: Rede convolucional
      def: Rede neuronal que aplica os mesmos filtros a todas as zonas da imagem [@lecun1998].
    seminario:
    - Como redigirias a nota de rodapé que cita uma pesquisa num jornal digitalizado, seguindo a proposta de Cordell?
    - Um nome não aparece na pesquisa. Que passos seguirias antes de escrever "não há registo"?
    - As conclusões de Hill e Hengchen sobre o inglês do século XVIII valem para português do século XIX? Desenha o estudo que o verificaria.
    leituras:
    - neudecker2019
  htr:
    seccoes:
    - tipo: historia
      titulo: A escrita que resiste
      md: |
        A letra impressa repete formas; a manuscrita liga-as, varia com a mão, o instrumento e o cansaço. Durante décadas, os sistemas só liam o que se podia isolar, como códigos postais. O salto veio de redes recorrentes que leem a linha inteira sem a cortar em letras. @graves2009 mostraram que essa abordagem superava de forma clara a anterior, baseada em modelos de Markov.

        A passagem ao arquivo fez-se com projetos europeus que juntaram informática, história e bibliotecas. A plataforma Transkribus permitiu que quem investiga treinasse modelos com as suas próprias transcrições [@muehlberger2019]. Em poucos anos, passou-se de "não é possível" a "que modelo uso?".
    - tipo: teoria
      titulo: Transcrever é treinar
      md: |
        O reconhecimento de escrita manual é aprendizagem supervisionada: o modelo ajusta-se a pares de imagem e texto. Daí decorrem três princípios.

        **O modelo aprende as tuas convenções.** Se desdobras abreviaturas em metade das páginas, aprende a fazê-lo de forma inconsistente. A verdade de terreno é uma edição em miniatura e precisa de critérios explícitos.

        **Generaliza para o que se parece com o treino.** Um modelo para uma mão erra noutra. Os modelos gerais, treinados com muitas mãos, têm um desempenho médio razoável e servem de ponto de partida. @hodel2021 mostram-no para a escrita alemã corrente e discutem quanto se ganha com treino adicional.

        **A confiança não é a exatidão.** O programa indica probabilidades que podem estar mal calibradas, e as leituras erradas mais perigosas são as que ele dá com segurança.
    - tipo: metodo
      titulo: Da primeira página ao modelo próprio
      md: |
        1. **Escreve as normas** de transcrição com exemplos de abreviaturas, maiúsculas e pontuação.
        2. **Experimenta um modelo público** próximo da época e da língua.
        3. **Transcreve ou corrige** 25 a 75 páginas da mesma mão, a ordem de grandeza recomendada na literatura para começar [@muehlberger2019].
        4. **Reserva páginas de validação** que o treino nunca vê, de documentos diferentes.
        5. **Mede a taxa de erro** e lê os erros. Abaixo de 10%, corrigir costuma compensar face a transcrever de raiz; perto de 5%, a revisão é rápida.
        6. **Itera** com as páginas em que o modelo falhou.
        7. **Decide o uso:** pesquisa aproximada aceita mais erro do que edição.
    - tipo: debate
      titulo: O que acontece à paleografia?
      md: |
        @terras2022 estuda a receção destas ferramentas entre quem investiga em arquivos e encontra entusiasmo, desconfiança e um conjunto de preocupações concretas: perda de competências, dependência de plataformas, invisibilidade do trabalho de transcrição, uso dos dados.

        Há um argumento de fundo dos dois lados. Decifrar devagar é uma forma de conhecer a fonte, e parte das descobertas acontece nesse tempo. Mas a paleografia também ganha objeto: @kestemont2017 usaram redes para classificar tipos de escrita medieval e verificaram que os casos em que a máquina hesita são, muitas vezes, os que os especialistas discutem.
    - tipo: caso
      titulo: 'Bentham: voluntários e depois máquinas'
      md: |
        O projeto *Transcribe Bentham*, da University College London, pediu ao público que transcrevesse os manuscritos do filósofo, de letra difícil e cheios de emendas. @causer2018 analisaram a qualidade e o custo: a transcrição de voluntários, depois de experiência acumulada, exigia pouca intervenção, e o tempo de verificação diminuiu ao longo dos anos.

        As transcrições tornaram-se depois verdade de terreno para treinar modelos. É um percurso exemplar e uma questão ética em aberto. O trabalho gratuito de pessoas dedicadas transformou-se em infraestrutura, e o reconhecimento desse contributo não vem incluído no ficheiro do modelo.
    - tipo: tendencias
      titulo: Modelos partilhados, modelos generalistas
      md: |
        @nockels2022 reviram a literatura que usa o Transkribus e encontraram um crescimento rápido, uma concentração em línguas europeias e pouca normalização no modo de relatar os resultados: muitos artigos não indicam a taxa de erro nem o tamanho do treino.

        Duas frentes estão ativas. Uma é a partilha de verdade de terreno com licença aberta e metadados paleográficos. A outra é o uso de modelos generalistas que leem imagens diretamente, com boa fluência e risco de invenção. A regra de ouro mantém-se: mede numa amostra tua, da tua mão, do teu século.
    codigo:
      titulo: Pesquisar nomes num texto com erros
      md: |
        Taxa de erro por linha e uma pesquisa tolerante que encontra "Fernandes" escrito "Femandes". Aumenta a tolerância e vê surgirem os falsos positivos.
      code: |
        import csv, re

        def distancia(a, b):
            anterior = list(range(len(b) + 1))
            for i, x in enumerate(a, 1):
                atual = [i]
                for j, y in enumerate(b, 1):
                    atual.append(min(anterior[j] + 1, atual[-1] + 1, anterior[j - 1] + (x != y)))
                anterior = atual
            return anterior[-1]

        with open("dados/transcricoes_htr.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))

        erros = letras = 0
        for l in linhas:
            d = distancia(l["verdade"], l["htr"])
            erros += d
            letras += len(l["verdade"])
            print(f"linha {l['linha']}: {d / len(l['verdade']):.1%}")
        print(f"Taxa global: {erros / letras:.1%} ({erros} em {letras} caracteres)")

        palavras = [p for l in linhas for p in re.findall(r"\\w+", l["htr"])]
        for nome in ["Fernandes", "Sylva", "Barcellos"]:
            exata = [p for p in palavras if p == nome]
            for tolerancia in (1, 2, 3):
                achadas = sorted({p for p in palavras if distancia(p.lower(), nome.lower()) <= tolerancia})
                print(f"{nome}: exata {len(exata)}, tolerância {tolerancia} -> {achadas}")
    ficha:
      fundamentos: Aprendizagem supervisionada de sequências a partir de pares de imagem e transcrição, apoiada na paleografia e na teoria da edição. O modelo reproduz as convenções de quem transcreveu.
      objetivos: Transcrever, em quantidade, manuscritos de arquivo; permitir a pesquisa em fundos nunca transcritos; preparar edições.
      pressupostos:
      - Verdade de terreno consistente
      - Mãos e épocas do treino próximas das do fundo
      - Linhas bem segmentadas
      - Revisão humana proporcional ao uso
      procedimento:
      - Definir normas de transcrição
      - Testar modelos existentes
      - Transcrever páginas de treino
      - Treinar e validar com páginas separadas
      - Analisar erros e reforçar
      - Aplicar ao fundo
      - Rever ou publicar com a taxa de erro
      ferramentas: Transkribus, eScriptorium com Kraken, PyLaia; modelos públicos partilhados pelas comunidades.
      vantagens:
      - Torna pesquisáveis fundos inteiros
      - Reutiliza transcrições existentes
      - Melhora com o uso
      limites:
      - Fraco em mãos raras, tabelas e margens
      - Custo inicial da verdade de terreno
      - Dependência de plataformas e possível invenção de texto fluente
      escolher: Quando há centenas de páginas de mãos semelhantes. Para um maço pequeno e heterogéneo, transcrever à mão é mais rápido.
      avaliar:
      - Taxa de erro em páginas de validação independentes
      - Análise por tipo de erro
      - Sucesso na pesquisa de nomes
      - Tempo de revisão por página
    termos:
    - termo: HTR
      def: Reconhecimento automático de texto manuscrito, geralmente linha a linha.
    - termo: Transcrição de treino
      def: Conjunto de imagens e transcrições com que se ajusta o modelo.
    - termo: Sobreajuste
      def: Situação em que o modelo decora o treino e falha em material novo.
    - termo: Calibração
      def: Correspondência entre a confiança indicada pelo modelo e a frequência com que acerta.
    - termo: Pesquisa aproximada
      def: Pesquisa que aceita diferenças até um certo número de caracteres.
    seminario:
    - Escreve cinco normas de transcrição para uma escritura de 1755 e testa-as com outra pessoa. Onde divergiram?
    - Como creditarias os voluntários cujas transcrições treinaram um modelo usado por terceiros?
    - Que descobertas são prováveis só quando se transcreve devagar? E quais só são possíveis com dez mil páginas pesquisáveis?
    leituras:
    - transkribus
  visao-computacional:
    seccoes:
    - tipo: historia
      titulo: Ver é calcular?
      md: |
        @marr1982 propôs que compreender a visão exige três níveis de análise: o que se calcula e porquê, com que representação e algoritmo, e em que suporte físico. O quadro organizou uma geração de investigação que construía a perceção por etapas, da mancha ao objeto.

        A viragem empírica foi feita com dados. O ImageNet reuniu milhões de imagens etiquetadas segundo a hierarquia de um dicionário [@deng2009], e em 2012 uma rede convolucional reduziu drasticamente o erro na competição associada [@krizhevsky2017]. A partir daí, a área deixou de perguntar que características medir e passou a perguntar com que imagens treinar.
    - tipo: teoria
      titulo: Características, semelhança e atalhos
      md: |
        Classificar uma fotografia como *paisagem* ou *retrato* exige transformá-la em números e definir uma fronteira. Na lição usas características escolhidas por ti (brilho da metade superior, contraste). Uma rede profunda aprende as suas, em camadas, do contorno ao padrão complexo.

        A diferença tem um custo de compreensão. @geirhos2020 descrevem a **aprendizagem de atalhos**: o modelo encontra uma regularidade que resolve o teste e não a tarefa. Reconhece vacas pelo pasto e pneumonia pela marca do hospital na radiografia. No teste habitual, tudo parece certo; fora dele, falha.

        No teu arquivo de 16 fotografias, o atalho pode ser a moldura, a cor do papel ou a máquina usada por um fotógrafo. A única defesa é testar com imagens em que o atalho não funciona.
    - tipo: metodo
      titulo: Avaliar um classificador de imagens
      md: |
        1. **Escreve a definição** das categorias e o que fazes aos casos mistos.
        2. **Separa treino e teste por origem** (álbum, fotógrafo) e não ao acaso, para não deixar cópias do mesmo estilo dos dois lados.
        3. **Compara com uma referência simples:** acertar sempre na categoria mais frequente.
        4. **Mostra a matriz de confusão** e o erro por grupo.
        5. **Dá intervalos.** Acertar em 14 de 16 é compatível com uma taxa verdadeira entre cerca de 64% e 97%.
        6. **Vê as imagens erradas,** todas.
        7. **Decide o uso:** sugerir uma etiqueta a rever é muito diferente de a publicar.
    - tipo: debate
      titulo: A política das etiquetas
      md: |
        @crawford2021 examinaram as categorias de pessoas do ImageNet e encontraram rótulos morais, raciais e insultuosos aplicados a fotografias de desconhecidos, herdados do dicionário e confirmados por trabalhadores mal pagos. Para os autores, a questão não é haver etiquetas más entre outras boas. É a suposição de que o carácter ou a identidade de alguém se **lê** numa imagem.

        @buolamwini2018 mediram, em sistemas comerciais, o erro da classificação de género por tom de pele e género: menos de 1% para homens de pele clara e até perto de 35% para mulheres de pele escura. O estudo nasceu de uma tese de mestrado no MIT [@buolamwini2017] e mudou a prática da avaliação, que passou a pedir resultados por subgrupo e pelas suas interseções.
    - tipo: caso
      titulo: Jornais vistos por uma rede
      md: |
        @wevers2020 aplicaram redes convolucionais a centenas de milhares de anúncios e ilustrações de jornais neerlandeses. Conseguiram separar fotografias de desenhos e datar a passagem de um regime visual ao outro, agrupar anúncios visualmente semelhantes e recuperar imagens a partir de um exemplo.

        O valor histórico vem da combinação das escalas. A curva global mostra quando a fotografia passa a dominar; a pesquisa por semelhança mostra que certos produtos mantêm o desenho muito depois. A rede tinha sido treinada com fotografias do século XXI e, ainda assim, serviu para imagens antigas, com limites que os autores discutem.
    - tipo: tendencias
      titulo: Ver com palavras
      md: |
        @arnold2019 dão à prática um enquadramento teórico com o nome de *visão distante*: extrair metadados de imagens não é revelar o que lá está, é aplicar um código interpretativo, e esse código deve ser escolhido e discutido. Imagem e palavra não têm uma relação direta, ao contrário do que a etiqueta sugere.

        Os modelos que aprendem a associar imagens a legendas [@radford2021] permitem classificar com categorias escritas por ti, sem treino. A flexibilidade é notável e transporta os enviesamentos das legendas da rede. O curso de Stanford [@cs231n] acompanha estas mudanças e continua a começar pelo mesmo ponto, o classificador mais simples e a sua avaliação.
    codigo:
      titulo: 16 em 16 não é 100%
      md: |
        Um classificador de uma só regra, avaliado como deve ser: referência ingénua, matriz de confusão e intervalo de confiança. A segunda parte procura o limiar ótimo **nos mesmos dados** e mostra por que isso engana.
      code: |
        import json
        from math import sqrt

        fotos = json.load(open("dados/imagens.json", encoding="utf-8"))["fotografias"]

        def gradiente(foto):
            """Brilho da metade de cima menos o da metade de baixo."""
            p = foto["pixels"]
            m = len(p) // 2
            media = lambda linhas: sum(map(sum, linhas)) / sum(map(len, linhas))
            return media(p[:m]) - media(p[m:])

        def avaliar(limiar, conjunto):
            certos = sum(("paisagem" if gradiente(f) > limiar else "retrato") == f["rotulo"] for f in conjunto)
            return certos, len(conjunto)

        def wilson(k, n, z=1.96):
            p, d = k / n, 1 + z * z / n
            c, m = (p + z * z / (2 * n)) / d, z * sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
            return max(0, c - m), min(1, c + m)

        n_pais = sum(f["rotulo"] == "paisagem" for f in fotos)
        print("Referência ingénua (categoria mais frequente):", max(n_pais, len(fotos) - n_pais), "em", len(fotos))
        for limiar in (0, 20, 40, 60):
            k, n = avaliar(limiar, fotos)
            b, a = wilson(k, n)
            print(f"limiar {limiar:>2}: {k}/{n} certos, taxa verdadeira entre {b:.0%} e {a:.0%}")

        # Validação cruzada: escolher o limiar sem ver a fotografia que se avalia
        certos = 0
        for i, f in enumerate(fotos):
            resto = fotos[:i] + fotos[i + 1:]
            melhor = max(range(0, 101, 5), key=lambda l: avaliar(l, resto)[0])
            certos += avaliar(melhor, [f])[0]
        print("Com validação cruzada:", certos, "em", len(fotos))
    ficha:
      fundamentos: Teoria computacional da perceção e aprendizagem estatística. Reconhecer é atribuir categorias definidas socialmente a padrões de píxeis; a teoria da imagem lembra que a categoria não está na imagem.
      objetivos: Classificar, localizar e comparar conteúdos visuais em grandes coleções; sugerir metadados; permitir a pesquisa por semelhança.
      pressupostos:
      - Categorias visíveis e bem definidas
      - Imagens de treino próximas das do arquivo
      - Ausência de atalhos entre a categoria e o contexto
      - Erro conhecido por grupo
      procedimento:
      - Definir categorias e casos-limite
      - Etiquetar uma amostra com duas pessoas
      - Escolher características ou modelo
      - Separar treino e teste por origem
      - Avaliar com matriz de confusão e intervalos
      - Examinar os erros
      - Aplicar com revisão
      ferramentas: OpenCV, scikit-image, PyTorch, modelos do tipo CLIP; interfaces de anotação como Label Studio.
      vantagens:
      - Percorre coleções sem descrição
      - Permite pesquisar imagens com imagens
      - Adapta-se com poucos exemplos a categorias novas
      limites:
      - Atalhos e enviesamentos de treino
      - Difícil explicar decisões individuais
      - Riscos éticos sérios quando classifica pessoas
      escolher: Para organizar e pesquisar coleções grandes com categorias observáveis. Não a uses para inferir género, etnia, emoção ou carácter.
      avaliar:
      - Exatidão face à referência ingénua
      - Erro por subgrupo
      - Teste com imagens de outra proveniência
      - Taxa de aceitação das sugestões por quem cataloga
    termos:
    - termo: Característica (feature)
      def: Medida extraída de uma imagem que serve de base à classificação.
    - termo: Matriz de confusão
      def: Tabela que cruza as categorias verdadeiras com as atribuídas.
    - termo: Aprendizagem de atalhos
      def: Uso, pelo modelo, de regularidades acidentais que resolvem o teste e não a tarefa [@geirhos2020].
    - termo: Avaliação interseccional
      def: Cálculo do erro em grupos definidos pela combinação de características [@buolamwini2018].
    - termo: Visão distante
      def: Análise computacional de grandes conjuntos de imagens, entendida como aplicação de códigos interpretativos [@arnold2019].
    - termo: Validação cruzada
      def: Avaliação em que cada caso é testado por um modelo que não o viu.
    seminario:
    - Que atalhos existem no teu arquivo de fotografias? Propõe um teste para cada um.
    - Uma instituição quer etiquetar automaticamente "mulher" e "homem" em retratos antigos. Escreve o parecer.
    - Os três níveis de Marr ajudam a discutir um sistema como o CLIP? Qual deles falta?
    leituras:
    - cs231n
  analise-imagem:
    seccoes:
    - tipo: historia
      titulo: Limpar imagens do espaço e do papel
      md: |
        O processamento digital de imagem cresceu com a exploração espacial e com a medicina nos anos 1960, quando se tornou possível corrigir por computador fotografias da Lua e reconstruir cortes do corpo. O manual de @gonzalez2018 mantém a ordem histórica das operações: melhorar, restaurar, segmentar, descrever.

        O tratamento de documentos escritos tomou daí uma pergunta simples: que píxeis são tinta? @otsu1979 deu-lhe uma resposta elegante, ainda hoje a primeira que se experimenta: escolher o limiar que torna os dois grupos de píxeis tão homogéneos quanto possível. @canny1986 fez o mesmo pelos contornos, definindo primeiro o que é uma boa deteção e derivando depois o algoritmo.
    - tipo: teoria
      titulo: O limiar como teoria do documento
      md: |
        Binarizar supõe que o documento tem duas populações, tinta e suporte, e que o cinzento chega para as separar. O histograma mostra se a hipótese é razoável: dois montes separados, limiar fácil.

        O método de Otsu percorre todos os limiares possíveis e escolhe o que **maximiza a variância entre grupos**, o que equivale a minimizar a variância dentro deles. Falha em três situações: quando a tinta ocupa uma parte minúscula da página, quando a iluminação varia de um lado para o outro e quando há uma terceira população (mancha de humidade, tinta que atravessa o papel).

        O remédio é tornar o limiar **local**. @sauvola2000 calculam um valor para cada píxel a partir da média e do desvio-padrão da vizinhança: em zonas uniformes o limiar baixa, em zonas com contraste sobe. O preço é um parâmetro a mais, o tamanho da vizinhança, que tem de acompanhar a altura da letra.
    - tipo: metodo
      titulo: Uma cadeia para páginas difíceis
      md: |
        1. **Guarda a imagem original** sem alterações, em formato sem perdas.
        2. **Verifica a captura:** resolução, cor, alvo de calibração. As normas técnicas definem níveis de qualidade mensuráveis [@fadgi].
        3. **Olha para o histograma** antes de escolher o método.
        4. **Corrige a iluminação** ou usa limiar local.
        5. **Localiza as linhas** pela projeção horizontal: soma da tinta em cada linha de píxeis, com vales entre linhas de texto.
        6. **Avalia contra uma máscara** feita à mão numa pequena zona.
        7. **Regista os parâmetros,** porque são parte da edição.
    - tipo: debate
      titulo: Realçar ou fabricar?
      md: |
        Quem lê tabuinhas romanas ou papiros sabe que ver é um processo. @tarte2011 observou papirólogos a trabalhar e descreve uma alternância entre duas atitudes: uma que segue o gesto de quem escreveu e outra que reconhece formas. Uma ferramenta digital útil tem de apoiar as duas e deixar rasto das hipóteses.

        O risco simétrico é o de o realce **criar** o traço. Aumentar o contraste de um ruído até parecer uma letra é fácil, e quem espera um nome vê-o. Por isso as boas práticas pedem que a imagem tratada seja publicada com a original e com a sequência de operações.
    - tipo: caso
      titulo: Um rolo que ninguém podia abrir
      md: |
        Um rolo carbonizado encontrado na sinagoga de En-Gedi, junto ao mar Morto, desfazia-se ao toque. @seales2016 fizeram-lhe uma tomografia, segmentaram as camadas do pergaminho enrolado, projetaram a tinta (mais densa) sobre a superfície e **desenrolaram-no virtualmente**. Leu-se o início do Levítico, numa forma idêntica à do texto hebraico medieval.

        As etapas são as desta lição numa escala extrema: segmentar o suporte, separar tinta e fundo, aplanar. E a prudência é a mesma. Os autores publicam o processo completo, para que cada letra se possa seguir até aos dados da tomografia.
    - tipo: tendencias
      titulo: Segmentar por aprendizagem
      md: |
        As redes treinadas para classificar cada píxel fazem hoje a segmentação de páginas com poucos exemplos. O sistema de @aresoliveira2018, da École Polytechnique Fédérale de Lausanne, resolve com a mesma arquitetura a localização de páginas, linhas, ornamentos e fotografias, com algumas dezenas de imagens anotadas.

        As operações clássicas não desapareceram. São rápidas, explicáveis, funcionam sem treino e estão disponíveis em bibliotecas livres bem documentadas [@scikitimage]. Num projeto pequeno, continuam a ser o ponto de partida sensato.
    codigo:
      titulo: O limiar de Otsu, à mão
      md: |
        Percorre os limiares possíveis e escolhe o que melhor separa os dois grupos. Depois escurece metade da página, como uma lombada mal digitalizada, e vê o limiar global falhar onde o local resiste.
      code: |
        import json

        doc = json.load(open("dados/imagens.json", encoding="utf-8"))["documento"]

        def otsu(pixeis):
            n, total = len(pixeis), sum(pixeis)
            melhor, limiar = -1, None
            for t in range(1, 256):
                escuros = [p for p in pixeis if p < t]
                if not escuros or len(escuros) == n:
                    continue
                w = len(escuros) / n
                m0, m1 = sum(escuros) / len(escuros), (total - sum(escuros)) / (n - len(escuros))
                entre = w * (1 - w) * (m0 - m1) ** 2
                if entre > melhor:
                    melhor, limiar = entre, t
            return limiar

        plano = [p for linha in doc for p in linha]
        t = otsu(plano)
        referencia = [[p < t for p in linha] for linha in doc]
        print("Limiar de Otsu:", t, "| tinta:", f"{sum(map(sum, referencia)) / len(plano):.0%} dos píxeis")

        # Sombra progressiva da esquerda para a direita
        largura = len(doc[0])
        sombra = [[int(p * (1 - 0.7 * j / largura)) for j, p in enumerate(linha)] for linha in doc]
        tg = otsu([p for linha in sombra for p in linha])

        def local(img, i, j, raio=4, k=0.8):
            viz = [img[a][b] for a in range(max(0, i - raio), min(len(img), i + raio + 1))
                   for b in range(max(0, j - raio), min(len(img[0]), j + raio + 1))]
            return img[i][j] < k * sum(viz) / len(viz)

        def concordancia(decisao):
            iguais = sum(decisao(i, j) == referencia[i][j] for i in range(len(doc)) for j in range(largura))
            return iguais / len(plano)

        print(f"Com sombra, limiar global ({tg}): {concordancia(lambda i, j: sombra[i][j] < tg):.0%} de acordo com a página limpa")
        print(f"Com sombra, limiar local:       {concordancia(lambda i, j: local(sombra, i, j)):.0%} de acordo")
    ficha:
      fundamentos: 'Processamento de sinal: a imagem é uma função amostrada, e cada operação supõe um modelo do que é objeto e do que é ruído. Na leitura de documentos, articula-se com a papirologia, a codicologia e a conservação.'
      objetivos: Melhorar, segmentar e medir imagens de documentos e objetos para leitura humana, reconhecimento automático ou estudo material.
      pressupostos:
      - Captura de qualidade conhecida
      - Contraste entre o que se procura e o resto
      - Parâmetros ajustados à escala do objeto
      - Reversibilidade das operações
      procedimento:
      - Controlar a captura
      - Examinar o histograma
      - Corrigir iluminação e ruído
      - Binarizar ou segmentar
      - Extrair medidas ou linhas
      - Avaliar contra uma referência manual
      - Documentar parâmetros
      ferramentas: ImageJ/Fiji, scikit-image, OpenCV, ScanTailor; imagem multiespectral e tomografia em casos especiais.
      vantagens:
      - Explicável e rápida
      - Funciona sem dados de treino
      - Recupera informação invisível a olho nu
      limites:
      - Sensível a parâmetros
      - Pode criar traços inexistentes
      - Limitada em fundos complexos
      escolher: Como primeira etapa de qualquer reconhecimento e sempre que se queira medir. Para segmentar páginas muito variadas, prefere redes treinadas.
      avaliar:
      - Concordância com máscara manual
      - Efeito no reconhecimento seguinte
      - Repetição por outra pessoa com os mesmos parâmetros
      - Publicação da imagem original
    termos:
    - termo: Binarização
      def: Conversão de uma imagem em dois valores, em geral tinta e fundo.
    - termo: Limiar de Otsu
      def: Limiar que maximiza a variância entre os dois grupos de píxeis [@otsu1979].
    - termo: Limiar adaptativo
      def: Limiar calculado localmente para cada zona ou píxel [@sauvola2000].
    - termo: Projeção horizontal
      def: Soma dos píxeis de tinta em cada linha da imagem, usada para localizar linhas de texto.
    - termo: Imagem multiespectral
      def: Conjunto de imagens captadas em diferentes comprimentos de onda.
    - termo: Desenrolamento virtual
      def: Reconstrução da superfície escrita de um rolo fechado a partir de dados volumétricos [@seales2016].
    seminario:
    - Onde colocas a fronteira entre melhorar a legibilidade e produzir evidência? Escreve um critério para um editor de revista.
    - Que consequências tem, para quem pesquisa em OCR, uma binarização que apaga traços finos?
    - Compara o trabalho do papirólogo descrito por Tarte com o de quem etiqueta dados de treino.
    leituras:
    - fadgi
  analise-cultural:
    seccoes:
    - tipo: historia
      titulo: Comparar imagens antes dos computadores
      md: |
        A história da arte ensina a comparar há mais de um século, com duas projeções lado a lado. @wolfflin1915 sistematizou pares de categorias formais (linear e pictórico, superfície e profundidade) para descrever a passagem do Renascimento ao Barroco sem nomes de artistas. Aby Warburg montou, nos anos 1920, painéis com quase mil imagens para seguir a sobrevivência de gestos da Antiguidade [@johnson2012].

        Lev Manovich retomou a ambição com outros meios. Em 2012 descreveu como visualizar um milhão de páginas de *manga* dispostas segundo propriedades visuais [@manovich2012], e chamou *cultural analytics* ao programa de estudar a cultura contemporânea na sua escala real [@manovich2020].
    - tipo: teoria
      titulo: O que mede uma medida visual
      md: |
        Brilho médio, saturação ou complexidade são propriedades da **reprodução digital**, e chegar daí à pintura exige uma cadeia de suposições: a fotografia é fiel, o verniz não amareleceu, a digitalização não corrigiu a cor.

        A passagem da propriedade à interpretação é outra. Wölfflin diria que uma mudança de estilo é uma mudança de modo de ver, e nenhuma média de píxeis a contém. O que a medida pode fazer é localizar mudanças, comparar conjuntos que ninguém comparou e contrariar generalizações.

        Manovich acrescenta uma razão teórica para medir: as categorias verbais são poucas e descontínuas, e a cultura visual é contínua. Entre *realista* e *impressionista* há infinitos graus, que uma escala numérica representa melhor do que uma etiqueta.
    - tipo: metodo
      titulo: Da coleção à tendência
      md: |
        1. **Descreve a coleção:** quem reuniu as imagens, com que critério, o que falta.
        2. **Verifica a reprodução:** origem, perfil de cor, molduras, datas de digitalização.
        3. **Escolhe poucas medidas** com interpretação clara e liga cada uma a uma hipótese.
        4. **Mostra as imagens** no gráfico, e não só pontos.
        5. **Separa composição de mudança:** se há mais paisagens no fim do século, a média de brilho sobe sem que as paisagens mudem.
        6. **Agrega por artista** antes de comparar períodos, para que quem pintou muito não decida tudo.
        7. **Volta às obras** nos extremos e nas exceções.
    - tipo: debate
      titulo: Contra a história da arte digital
      md: |
        @bishop2018 critica com dureza a análise quantitativa de imagens: os resultados confirmam o que já se sabia ou respondem a perguntas que ninguém fez, e a adoção de métodos empresariais na universidade tem uma dimensão política. Distingue a história da arte **digitalizada** (repositórios, catálogos), que aceita, da **digital**, que recusa.

        A resposta mais interessante não nega a crítica. Aponta trabalhos em que a computação serviu perguntas próprias da disciplina. @impett2016 procuraram os gestos do atlas de Warburg através da pose das figuras, e encontraram agrupamentos compatíveis com as fórmulas de emoção que ele descrevera. O critério, em ambos os casos, é o mesmo: a pergunta vem da história da arte?
    - tipo: caso
      titulo: Cor, rugosidade e o que se escolhe digitalizar
      md: |
        @kim2014 analisaram milhares de pinturas ocidentais, do século XI a meados do XIX, disponíveis numa galeria digital. Encontraram uma variedade de cores menor na época medieval e um aumento continuado do contraste de brilho, que associam a técnicas como o *chiaroscuro*. @sigaki2018, com cerca de 137 mil imagens, descrevem a evolução em dois eixos, ordem e complexidade, com fases que lembram as periodizações clássicas.

        São resultados sugestivos e com uma fragilidade comum: a coleção resulta do que foi conservado, consagrado e fotografado. O século XX dessa base é o das obras cujos direitos permitiram a digitalização. Um historiador da arte começaria por aí.
    - tipo: tendencias
      titulo: Pesquisar por semelhança
      md: |
        A aplicação mais bem recebida tem sido a pesquisa visual. Na sua tese na EPFL, @seguin2018 construiu um sistema para arquivos fotográficos de história da arte com centenas de milhares de imagens, em que se procura uma composição a partir de outra e se encontram cópias, variantes e séries.

        A mudança de papel é significativa. A máquina não classifica nem data: **propõe vizinhos**, e a pessoa decide se há filiação, citação ou coincidência. É uma forma de cooperação que a história da arte reconhece, porque prolonga o gesto de pôr duas reproduções lado a lado.
    codigo:
      titulo: A tendência é das pinturas ou da mistura?
      md: |
        As telas ficam mais claras. É porque cada género ficou mais claro ou porque mudou a proporção de géneros? A decomposição separa os dois efeitos.
      code: |
        import csv
        from collections import defaultdict
        from statistics import mean

        with open("dados/pinturas.csv", encoding="utf-8") as f:
            obras = [{**o, "ano": int(o["ano"]), "brilho": float(o["brilho"])} for o in csv.DictReader(f)]

        antes = [o for o in obras if o["ano"] < 1870]
        depois = [o for o in obras if o["ano"] >= 1870]

        def por_genero(conjunto):
            g = defaultdict(list)
            for o in conjunto:
                g[o["genero"]].append(o["brilho"])
            return {k: (len(v) / len(conjunto), mean(v)) for k, v in g.items()}

        a, d = por_genero(antes), por_genero(depois)
        print("género       peso antes  depois   brilho antes  depois")
        for g in sorted(a.keys() | d.keys()):
            (pa, ba), (pd_, bd) = a.get(g, (0, 0)), d.get(g, (0, 0))
            print(f"{g:<12} {pa:>8.0%} {pd_:>8.0%} {ba:>12.2f} {bd:>8.2f}")

        total = mean(o["brilho"] for o in depois) - mean(o["brilho"] for o in antes)
        comuns = a.keys() & d.keys()
        composicao = sum((d[g][0] - a[g][0]) * (a[g][1] + d[g][1]) / 2 for g in comuns)
        interna = sum((d[g][1] - a[g][1]) * (a[g][0] + d[g][0]) / 2 for g in comuns)
        print(f"Diferença total: {total:+.3f} = composição {composicao:+.3f} + mudança interna {interna:+.3f}")

        artistas = defaultdict(set)
        for o in obras:
            artistas["antes" if o["ano"] < 1870 else "depois"].add(o["artista"])
        print("Artistas em cada período:", {k: len(v) for k, v in artistas.items()})
    ficha:
      fundamentos: Morfologia da história da arte e estudos da cultura digital, com métodos de estatística descritiva. Trata a cultura visual como um espaço contínuo de variação e a coleção como amostra a criticar.
      objetivos: Descrever padrões visuais em grandes conjuntos, comparar épocas, géneros, plataformas ou autores, e localizar obras atípicas.
      pressupostos:
      - As reproduções são comparáveis entre si
      - As medidas têm relação interpretável com a pergunta
      - A composição da coleção é conhecida
      - O nível médio não esgota a mudança
      procedimento:
      - Descrever a coleção
      - Controlar a qualidade das reproduções
      - Extrair medidas visuais
      - Visualizar com as próprias imagens
      - Decompor efeitos de composição
      - Observar extremos
      - Interpretar com a historiografia
      ferramentas: ImagePlot, scikit-image, OpenCV; modelos pré-treinados para vetores de imagem; ferramentas de visualização como PixPlot.
      vantagens:
      - Escala impossível para o olhar
      - Inclui obras menores
      - Torna comparáveis conjuntos heterogéneos
      limites:
      - Mede a reprodução e não a obra
      - Medidas simples dizem pouco do sentido
      - Forte dependência do que foi digitalizado
      escolher: Quando a pergunta é sobre conjuntos e propriedades visíveis. Para significado, contexto ou receção, usa métodos iconográficos e históricos.
      avaliar:
      - Estabilidade com outra coleção
      - Controlo da composição
      - Confronto com periodizações
      - Pertinência da pergunta para a disciplina
    termos:
    - termo: Cultural analytics
      def: Programa de análise computacional de grandes conjuntos de cultura visual e digital [@manovich2020].
    - termo: Efeito de composição
      def: Parte de uma diferença que resulta da mudança nas proporções dos grupos e não dentro deles.
    - termo: Saturação
      def: Pureza de uma cor, do cinzento à cor plena.
    - termo: Pathosformel
      def: Em Warburg, fórmula gestual que transporta uma emoção através das épocas.
    - termo: Pesquisa visual
      def: Procura de imagens a partir de uma imagem, por proximidade de representações.
    seminario:
    - Responde a Bishop com um projeto em que a computação sirva uma pergunta da história da arte. Que pergunta é?
    - Escolhe um par de categorias de Wölfflin e propõe uma medida. O que se perdeu na operacionalização?
    - Como distinguirias uma mudança no gosto dos museus de uma mudança na pintura?
    leituras:
    - seguin2018
  analise-multimodal:
    seccoes:
    - tipo: historia
      titulo: O texto diz como ler a imagem
      md: |
        @barthes1964 analisou um anúncio de massas alimentícias e encontrou três mensagens: a linguística, a denotada (as coisas fotografadas) e a conotada (a "italianidade"). Descreveu também duas funções do texto junto da imagem. Na **ancoragem**, a legenda fixa um dos sentidos possíveis; no **revezamento**, texto e imagem completam-se, como na banda desenhada.

        Panofsky dera à história da arte uma escada interpretativa: descrever o que se vê, identificar os temas, compreender o sentido cultural [@panofsky1939]. @kress2021 propuseram, a partir da linguística, uma *gramática* do desenho visual: enquadramento, ângulo e disposição realizam significados que não dependem de palavras.
    - tipo: teoria
      titulo: Modos que se multiplicam
      md: |
        Um cartaz político tem vários **modos** em simultâneo: palavra, tipografia, cor, fotografia, composição. O sentido não resulta da soma. Um slogan de esperança sobre fundo negro e um rosto sério pode ler-se como luto ou como determinação.

        @bateman2017 criticam a facilidade com que se fala de "gramática visual" e pedem definições operacionais: que materialidade, que ações sobre ela são reconhecíveis pela comunidade, que relações discursivas as organizam. Sem isso, a análise multimodal transforma-se em descrição livre.

        Do lado computacional, @baltrusaitis2019 dividem o campo em cinco problemas: **representar** modalidades diferentes, **traduzir** entre elas, **alinhá-las**, **fundi-las** e transferir conhecimento de umas para outras. A tabela da lição, com slogan, cor e presença de rosto por cartaz, é uma fusão muito simples de codificações separadas.
    - tipo: metodo
      titulo: Codificar cartazes em conjunto
      md: |
        1. **Define a unidade:** o cartaz inteiro, ou cada zona?
        2. **Codifica cada modo em separado,** com livro de códigos, e só depois cruza. Quem lê o slogan primeiro vê a cor de outra maneira.
        3. **Distingue o observável do interpretado:** "cor dominante vermelha" e "apelo revolucionário" são variáveis diferentes.
        4. **Mede a concordância por modo.** A dos rostos será alta; a da atitude, baixa.
        5. **Cruza modos entre si e com o tempo,** e mostra os tamanhos.
        6. **Procura combinações:** que pares de cor e tema são mais frequentes do que o esperado?
        7. **Regressa aos cartazes** que contrariam o padrão.
    - tipo: debate
      titulo: Reduzir a imagem a palavras
      md: |
        A tabela traduz a imagem em etiquetas verbais, e parte do que faz funcionar um cartaz (o grão da serigrafia, a mão que o colou, o sítio na parede) fica de fora. @arnold2019 diriam que essa tradução é inevitável e que o problema é não a discutir.

        @joo2022 defendem o tratamento automático de imagens em ciência política com argumentos de escala e de consistência, e enumeram o que exige validação: rótulos subjetivos, enviesamentos dos detetores de rostos, diferença entre o que a imagem mostra e o que provoca em quem a vê. Os autores tratam a codificação humana como padrão a igualar, e a semiótica pergunta se há um padrão.
    - tipo: caso
      titulo: Os cartazes de uma revolução
      md: |
        Entre 1974 e o início dos anos 1990, as paredes portuguesas foram um meio de comunicação político. O arquivo *Ephemera* conserva uma parte muito grande desse material, em conjunto com panfletos, autocolantes e fotografias, reunido por doação e por recolha [@ephemera].

        Trabalhar com ele obriga a decisões que um conjunto preparado esconde. Muitos cartazes não têm data nem autoria, e a datação faz-se pelos acontecimentos referidos, pelo que não pode servir depois para provar a relação com eles. As tiragens são desconhecidas: um cartaz raro e um impresso aos milhares contam o mesmo. A conservação depende de quem colecionava, e nem todas as forças políticas tinham colecionadores.
    - tipo: tendencias
      titulo: Uma viragem multimodal
      md: |
        @smits2023 defendem que os modelos treinados com pares de imagem e texto permitem finalmente tratar as fontes visuais **com** o seu texto, em vez de em separado, e demonstram-no em coleções históricas: pesquisa por descrição livre, classificação sem treino, exploração de conceitos. Mostram também os limites, com o vocabulário contemporâneo a impor-se a imagens antigas.

        Para as ciências sociais, @williams2020 oferecem uma introdução à classificação de imagens com redes convolucionais e insistem no mesmo ponto prático: a parte cara e decisiva é a etiquetagem cuidadosa. A ferramenta mudou; a obrigação de definir categorias, não.
    codigo:
      titulo: Combinações que aparecem mais do que o esperado
      md: |
        Cruza cor e tema, compara com o que se esperaria se fossem independentes e testa por permutação se há associação em 40 cartazes. Repara em quantas células têm menos de cinco casos.
      code: |
        import csv, random
        from collections import Counter

        with open("dados/cartazes.csv", encoding="utf-8") as f:
            cartazes = list(csv.DictReader(f))
        n = len(cartazes)
        cores, temas = [c["cor_dominante"] for c in cartazes], [c["tema"] for c in cartazes]

        def qui2(a, b):
            ca, cb, pares = Counter(a), Counter(b), Counter(zip(a, b))
            return sum((pares[x, y] - ca[x] * cb[y] / n) ** 2 / (ca[x] * cb[y] / n) for x in ca for y in cb)

        ca, cb, pares = Counter(cores), Counter(temas), Counter(zip(cores, temas))
        desvios = sorted(((pares[x, y] - ca[x] * cb[y] / n, x, y, pares[x, y], ca[x] * cb[y] / n) for x in ca for y in cb), reverse=True)
        print("Combinações mais frequentes do que o esperado")
        for d, cor, tema, obs, esp in desvios[:4]:
            print(f"  {cor} + {tema}: {obs} (esperados {esp:.1f})")

        random.seed(2026)
        observado = qui2(cores, temas)
        baralhar = lambda: random.sample(temas, n)
        p = sum(qui2(cores, baralhar()) >= observado for _ in range(2000)) / 2000
        print(f"Proporção de baralhamentos com associação igual ou maior: {p:.3f}")
        print("Células com menos de 5 casos esperados:", sum(ca[x] * cb[y] / n < 5 for x in ca for y in cb), "em", len(ca) * len(cb))
    ficha:
      fundamentos: Semiótica, iconologia e linguística sistémico-funcional, que tratam o sentido como produto de vários modos em interação. Na vertente computacional, junta aprendizagem de representações comuns a texto, imagem e som.
      objetivos: 'Estudar documentos em que palavra, imagem, cor, som ou gesto significam em conjunto: cartazes, anúncios, notícias, vídeos, redes sociais.'
      pressupostos:
      - Os modos são separáveis para efeitos de análise
      - Existem convenções partilhadas pelo público de origem
      - As codificações são feitas de forma independente
      - A materialidade conta e é registada
      procedimento:
      - Delimitar o corpus e a unidade
      - Escolher os modos pertinentes
      - Escrever livros de códigos por modo
      - Codificar e medir a concordância
      - Cruzar modos e contexto
      - Interpretar combinações e exceções
      ferramentas: ELAN e ATLAS.ti para anotação; pandas para cruzamentos; modelos do tipo CLIP para pesquisa e classificação.
      vantagens:
      - Próxima da experiência real dos documentos
      - Revela tensões entre modos
      - Combina leitura fina e padrões de conjunto
      limites:
      - Trabalhosa
      - Categorias visuais pouco normalizadas
      - Amostras pequenas para tantas combinações
      escolher: Quando o sentido depende da relação entre modos. Se só o texto interessa à pergunta, a análise de conteúdo textual chega.
      avaliar:
      - Concordância por modo
      - Tamanho das células nos cruzamentos
      - Consideração da materialidade e do contexto
      - Coerência entre análise fina e padrão geral
    termos:
    - termo: Modo
      def: Recurso socialmente organizado para significar, como a escrita, a cor ou o gesto [@kress2021].
    - termo: Ancoragem
      def: Função do texto que fixa um dos sentidos possíveis da imagem [@barthes1964].
    - termo: Denotação e conotação
      def: Aquilo que a imagem mostra e os valores culturais que evoca.
    - termo: Fusão (multimodal)
      def: Combinação de informação de várias modalidades numa só análise [@baltrusaitis2019].
    - termo: Iconologia
      def: Estudo do significado cultural das imagens para além da identificação dos temas [@panofsky1939].
    seminario:
    - Aplica os três níveis de Panofsky a um cartaz de 1975. Em que nível deixa de ser possível codificar com concordância?
    - Como tratarias um arquivo em que a datação depende do conteúdo que queres estudar?
    - Descreve um cartaz a alguém que não o vê e compara com as colunas da tabela. O que não coube?
    leituras:
    - ephemera
`;export{e as default};