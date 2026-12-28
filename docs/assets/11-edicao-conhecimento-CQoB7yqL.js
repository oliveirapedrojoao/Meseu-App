var e=`course: edicao-conhecimento
lessons:
  edicao-critica-digital:
    seccoes:
    - tipo: historia
      titulo: Do arquétipo à rede de versões
      md: |
        A crítica textual moderna formou-se no século XIX em torno de uma ideia económica: se dois testemunhos partilham **erros** que dificilmente surgiriam duas vezes, têm um antepassado comum. Com esse princípio desenha-se uma árvore, o *stemma*, e reconstitui-se o texto perdido. @maas1958 deu-lhe a forma mais concisa.

        No século XX, a certeza abalou-se. @greg1950 separou, para impressos, variantes substantivas de acidentais; @mcgann1983 mostrou que o texto é um produto social, com editores e tipógrafos, e não a intenção pura de alguém. O computador entrou primeiro para comparar testemunhos, tarefa fastidiosa e propensa a falhas, e só depois para publicar.
    - tipo: teoria
      titulo: Comparar é modelar
      md: |
        A colação automática faz quatro coisas distintas: divide o texto em unidades, normaliza-as, **alinha-as** e apresenta as diferenças. O alinhamento é um problema de otimização. O algoritmo de @needleman1970, criado para proteínas, procura a correspondência global de menor custo entre duas sequências, com penalizações para substituições e lacunas.

        As decisões filológicas estão escondidas nesses custos. Normalizar *Naquelle* e *Naquele* antes de comparar equivale a declarar a diferença irrelevante; o estudo da ortografia pede o contrário.

        Quanto ao resultado, @robinson2013 distingue o **texto como documento**, o que está em cada testemunho, do **texto como obra**, aquilo de que os testemunhos são testemunhos. Uma edição digital precisa dos dois, e muitas dão apenas imagens e transcrições.
    - tipo: metodo
      titulo: Da colação ao aparato
      md: |
        1. **Recenseia os testemunhos** e descreve cada um.
        2. **Transcreve com critérios comuns** e guarda a transcrição sem normalizar.
        3. **Normaliza numa camada à parte,** só para alinhar.
        4. **Alinha** com CollateX ou equivalente [@dekker2015] e revê os pontos difíceis: transposições, longas omissões.
        5. **Classifica as variantes:** gráficas, morfológicas, substantivas.
        6. **Interpreta as concordâncias.** Só os erros comuns provam parentesco; conservar os dois a lição original não prova nada.
        7. **Escolhe o tipo de edição** (documental, crítica, genética) e justifica.
        8. **Publica** transcrições, regras, aparato e código.
    - tipo: debate
      titulo: Edição crítica ou arquivo de testemunhos?
      md: |
        A facilidade de publicar todas as versões levou alguns projetos a abdicar de estabelecer um texto. @sahle2016 e @driscoll2016 discutem o que distingue então uma edição de uma coleção digitalizada, e a resposta comum é o **juízo crítico** documentado.

        @vanzundert2022, na sua tese de Leiden, desloca a pergunta para o código. Se um programa decide que duas palavras se correspondem, o programa participa no argumento filológico e deve ser lido e criticado como um capítulo. Tratar o *software* como instrumento neutro é uma forma de não assinar parte da edição.
    - tipo: caso
      titulo: A árvore genealógica de um poema
      md: |
        Do prólogo de um dos *Contos de Cantuária* de Chaucer conservam-se 58 testemunhos do século XV. @barbrook1998 trataram-nos como espécies: codificaram as variantes de cada um e usaram programas da biologia evolutiva para inferir relações de parentesco. Obtiveram grupos coerentes com a investigação anterior e identificaram manuscritos próximos da origem que tinham recebido pouca atenção.

        A analogia tem limites. Um copista pode consultar dois modelos e misturá-los, a **contaminação**, enquanto uma árvore biológica supõe um só ramo. O manual de @roelli2020 dedica boa parte das suas páginas a esse problema e à combinação de métodos manuais e computacionais, e a conclusão habitual é que cada um deteta o que o outro perde.
    - tipo: tendencias
      titulo: Edições feitas de interação
      md: |
        A tradição portuguesa oferece um exemplo avançado. O arquivo do *Livro do Desassossego* deixa comparar as edições existentes e montar outras, porque a obra nunca teve uma ordem fixada por Pessoa [@portela2013].

        Tecnicamente, a tendência é separar as camadas (transcrição, alinhamento, interpretação) em serviços que se citam de forma independente. O desafio é a duração. Uma edição impressa de 1920 ainda se lê, e muitas digitais de 2005 já não abrem. Publicar os dados em formatos simples, com a interface como uma leitura possível entre outras, é a resposta que melhor envelhece.
    codigo:
      titulo: Alinhar três testemunhos e pesar as concordâncias
      md: |
        Um alinhador global em poucas linhas. Normaliza a grafia só para comparar e separa as variantes gráficas das substantivas. As concordâncias mostram que testemunhos se aproximam.
      code: |
        import json, unicodedata
        from itertools import combinations

        with open("dados/testemunhos.json", encoding="utf-8") as f:
            T = {k: v.split() for k, v in json.load(f)["testemunhos"].items()}

        def norma(p):
            p = unicodedata.normalize("NFD", p.lower())
            return "".join(c for c in p if not unicodedata.combining(c)).replace("ll", "l")

        def alinhar(a, b, troca=1.0, lacuna=0.8):
            n, m = len(a), len(b)
            custo = [[0.0] * (m + 1) for _ in range(n + 1)]
            for i in range(1, n + 1):
                custo[i][0] = i * lacuna
            for j in range(1, m + 1):
                custo[0][j] = j * lacuna
            for i in range(1, n + 1):
                for j in range(1, m + 1):
                    igual = norma(a[i - 1]) == norma(b[j - 1])
                    custo[i][j] = min(custo[i - 1][j - 1] + (0 if igual else troca), custo[i - 1][j] + lacuna, custo[i][j - 1] + lacuna)
            pares, i, j = [], n, m
            while i or j:
                igual = i and j and norma(a[i - 1]) == norma(b[j - 1])
                if i and j and abs(custo[i][j] - custo[i - 1][j - 1] - (0 if igual else troca)) < 1e-9:
                    i, j = i - 1, j - 1
                    pares.append((a[i], b[j]))
                elif i and abs(custo[i][j] - custo[i - 1][j] - lacuna) < 1e-9:
                    i -= 1
                    pares.append((a[i], "–"))
                else:
                    j -= 1
                    pares.append(("–", b[j]))
            return pares[::-1]

        for x, y in combinations(T, 2):
            difs = [(a, b) for a, b in alinhar(T[x], T[y]) if a != b]
            graficas = [d for d in difs if norma(d[0]) == norma(d[1])]
            substantivas = [d for d in difs if d not in graficas]
            print(f"{x} e {y}: {len(substantivas)} substantivas {substantivas}")
            print(f"        {len(graficas)} gráficas {graficas}")
    ficha:
      fundamentos: Filologia e crítica textual, da reconstrução genealógica à sociologia dos textos, combinadas com teoria da edição digital. Editar é argumentar sobre o que um texto foi e deve ser para quem lê.
      objetivos: Estabelecer, documentar e tornar acessíveis textos transmitidos por um ou mais testemunhos, com as suas variantes e história.
      pressupostos:
      - Testemunhos identificados e transcritos com critérios
      - Distinção explícita entre variantes gráficas e substantivas
      - Alinhamento revisto por pessoas
      - Decisões editoriais declaradas
      procedimento:
      - Recensear testemunhos
      - Transcrever
      - Normalizar em camada separada
      - Colacionar
      - Classificar variantes
      - Estudar relações entre testemunhos
      - Fixar ou apresentar o texto
      - Publicar dados e critérios
      ferramentas: CollateX, Juxta, Stemmaweb; TEI Publisher e EVT para publicação; Transkribus para transcrição.
      vantagens:
      - Todas as versões ficam acessíveis
      - Cada decisão pode ser verificada
      - Permite estudos quantitativos da transmissão
      limites:
      - Trabalho longo e especializado
      - Contaminação difícil de modelar
      - Interfaces que envelhecem depressa
      escolher: Quando há variação entre testemunhos ou um texto sem edição fiável. Para pesquisa de conteúdo, uma transcrição documentada chega.
      avaliar:
      - Exatidão das transcrições
      - Critérios publicados
      - Aparato completo e consultável
      - Citabilidade e plano de preservação
    termos:
    - termo: Testemunho
      def: Cada documento, manuscrito ou impresso, que transmite um texto.
    - termo: Colação
      def: Comparação sistemática dos testemunhos para registar as diferenças.
    - termo: Stemma
      def: Árvore que representa as relações de parentesco entre testemunhos.
    - termo: Erro comum
      def: Lição secundária partilhada que indica um antepassado comum.
    - termo: Contaminação
      def: Mistura, numa cópia, de lições vindas de mais de um modelo.
    - termo: Aparato crítico
      def: Registo das variantes e das decisões de quem edita.
    seminario:
    - Nos três testemunhos da lição, que variante usarias como prova de parentesco? E qual não prova nada?
    - O custo de uma lacuna no algoritmo é uma decisão filológica? Muda-o e discute o resultado.
    - Uma edição que apresenta tudo sem escolher é crítica? Argumenta com Robinson e Sahle.
    leituras:
    - ldod
  codificacao-tei:
    seccoes:
    - tipo: historia
      titulo: Formalistas antes do XML
      md: |
        A ideia de que uma narrativa tem estrutura descritível é anterior aos computadores. @propp1968 analisou cem contos maravilhosos russos e identificou trinta e uma funções que se sucedem na mesma ordem, preenchidas por personagens diferentes. Era uma codificação: segmentar, etiquetar e comparar.

        A TEI nasceu em 1987 com um objetivo prático, evitar que cada projeto inventasse o seu formato, e tornou-se um lugar de reflexão sobre o que é um texto [@teip5]. O conto desta lição parece simples e já obriga a perguntar o que é uma fala, onde acaba, e a quem pertence uma frase que ninguém disse em voz alta.
    - tipo: teoria
      titulo: O que se marca numa narrativa
      md: |
        Num texto narrativo há, pelo menos, quatro ordens de fenómenos: a **estrutura** (partes, parágrafos), a **voz** (narrador, personagens), a **referência** (pessoas, lugares, tempo) e a **interpretação** (temas, funções). As duas primeiras são relativamente consensuais; a última varia com quem lê.

        Mesmo a voz é gradual. @semino2004 anotaram um corpus de textos ingleses com uma escala que vai do relato pelo narrador ao discurso direto livre, passando pelo indireto e pelo indireto livre, e tiveram de criar categorias para casos intermédios. No conto, *A casa fica, repetiu baixinho* não tem aspas e é uma fala. Marcá-la como discurso direto livre é uma leitura.

        Na sua tese, @boot2009 chama *mesotexto* a estas anotações intermédias, entre o texto e o artigo, e defende que devem ser modeladas e publicadas como contributo próprio.
    - tipo: metodo
      titulo: Codificar para um fim
      md: |
        1. **Escreve as perguntas** que a codificação deve permitir.
        2. **Escolhe o mínimo de elementos** que lhes responde: \`<p>\`, \`<said>\`, \`<persName>\`, \`<placeName>\`.
        3. **Define cada um** com exemplos e casos difíceis num guia do projeto.
        4. **Separa o consensual do interpretativo.** O segundo pode ir em anotação externa, com autoria.
        5. **Codifica a dois** uma amostra e discute as divergências.
        6. **Valida** com um esquema próprio, restrito.
        7. **Testa com as perguntas** do primeiro passo antes de codificar o resto.
        8. **Documenta** no cabeçalho.

        A coleção *TEI by Example* tem exercícios por género textual [@teibyexample].
    - tipo: debate
      titulo: O desacordo como proveito
      md: |
        @gius2017 trabalharam a anotação de fenómenos narrativos com várias pessoas e analisaram as causas das divergências. Umas vinham de descuido ou de instruções vagas e corrigiam-se. Outras vinham de **ambiguidade do próprio texto**, e apagá-las empobrecia a análise. Propõem um procedimento para distinguir os dois casos, de modo que o desacordo legítimo fique registado.

        Outra discussão é sobre a promessa de intercâmbio. @bauman2011 separa a **permuta**, em que uma pessoa lê a documentação e adapta, da **interoperabilidade**, em que as máquinas trocam ficheiros sem ajuda. A TEI assegura bem a primeira. A segunda exige restringir tanto que se perde parte do que torna os textos interessantes.
    - tipo: caso
      titulo: Um esquema para romances de toda a Europa
      md: |
        Para a coleção ELTeC, com romances em muitas línguas, @burnard2021 tinham de escolher um nível de codificação que permitisse comparar e que equipas muito diferentes conseguissem produzir. Definiram três níveis: um básico, com capítulos, parágrafos e poucos fenómenos; um mais rico; e um linguístico, com palavras etiquetadas.

        A regra de ouro foi incluir só o que se podia marcar de modo **consistente em toda a coleção**. O texto é por isso mais pobre do que o de uma edição crítica, e mais útil para leitura distante. É a demonstração de que não há codificação boa em abstrato, há codificação adequada a uma pergunta e a um orçamento.
    - tipo: tendencias
      titulo: Corpora programáveis
      md: |
        O projeto DraCor reúne peças de teatro europeias em TEI e oferece, por cima dos ficheiros, uma interface que calcula redes de personagens, número de falas e presença em cena [@fischer2019]. Os autores chamam-lhes *corpora programáveis*: o texto codificado deixa de ser um ficheiro para descarregar e passa a responder a perguntas.

        A segunda tendência é a codificação assistida por modelos de linguagem. Etiquetam nomes e falas com boa qualidade e produzem XML mal formado ou alteram discretamente o texto. Um controlo simples resolve parte do problema: retira as etiquetas e compara o que sobra com o original, carácter a carácter.
    codigo:
      titulo: Marcar as falas e provar que o texto não mudou
      md: |
        Gera TEI para o conto, com as falas em \`<said>\`, e aplica o controlo de integridade. Repara na fala sem aspas que a regra automática não apanha.
      code: |
        import re
        import xml.etree.ElementTree as ET

        with open("dados/conto_a_cheia.txt", encoding="utf-8") as f:
            titulo, *paragrafos = [b.strip() for b in f.read().split("\\n\\n") if b.strip()]

        TEI = "http://www.tei-c.org/ns/1.0"
        ET.register_namespace("", TEI)
        corpo = ET.Element(f"{{{TEI}}}body")
        div = ET.SubElement(corpo, f"{{{TEI}}}div", type="conto")
        ET.SubElement(div, f"{{{TEI}}}head").text = titulo

        for n, texto in enumerate(paragrafos, 1):
            p = ET.SubElement(div, f"{{{TEI}}}p", n=str(n))
            ultimo = None
            for parte in re.split(r'("[^"]*")', texto):
                if parte.startswith('"'):
                    ultimo = ET.SubElement(p, f"{{{TEI}}}said", direct="true")
                    ultimo.text = parte
                elif ultimo is None:
                    p.text = (p.text or "") + parte
                else:
                    ultimo.tail = (ultimo.tail or "") + parte

        falas = corpo.findall(f".//{{{TEI}}}said")
        print("Falas marcadas:", [s.text for s in falas])
        print("Um parágrafo codificado:\\n ", ET.tostring(div[3], encoding="unicode")[:230], "…")

        sem_etiquetas = "\\n\\n".join("".join(e.itertext()) for e in div)
        original = "\\n\\n".join([titulo, *paragrafos])
        print("\\nTexto intacto depois da codificação:", sem_etiquetas == original)
        print("Candidatas sem aspas:", re.findall(r"[^.]*\\b(?:repetiu|dizia|diziam|disse)\\b[^.\\"]*\\.", " ".join(paragrafos), re.I))
      runtime: python
    ficha:
      fundamentos: Teoria do texto como hierarquia de objetos de conteúdo, corrigida pela experiência das sobreposições, e narratologia. Codificar torna explícita uma leitura e submete-a a regras.
      objetivos: Estruturar textos para pesquisa, comparação, publicação e preservação, com significado independente da apresentação.
      pressupostos:
      - Fenómenos identificáveis e definíveis
      - Guia de codificação partilhado
      - Esquema adequado ao projeto
      - Texto de base fiável
      procedimento:
      - Definir perguntas
      - Escolher um subconjunto da TEI
      - Escrever o guia
      - Codificar uma amostra a dois
      - Restringir e validar com esquema
      - Codificar o conjunto
      - Controlar a integridade
      - Publicar com cabeçalho completo
      ferramentas: oXygen, VS Code com extensões XML, Roma para esquemas; TEI Publisher; CATMA para anotação externa.
      vantagens:
      - Norma internacional documentada
      - Independente de programas
      - Junta texto, metadados e interpretação
      limites:
      - Aprendizagem e trabalho manual
      - Hierarquia única lida mal com sobreposições
      - Interoperabilidade parcial
      escolher: Quando a estrutura e os nomes do texto serão consultados muitas vezes. Para contar palavras uma só vez, texto simples basta.
      avaliar:
      - Validação sem erros
      - Concordância entre quem codifica
      - Texto idêntico ao original
      - Capacidade de responder às perguntas definidas
    termos:
    - termo: Discurso direto livre
      def: Fala ou pensamento de uma personagem apresentados sem aspas nem verbo introdutor claro.
    - termo: Personalização (ODD)
      def: Definição formal do subconjunto da TEI usado por um projeto.
    - termo: Permuta e interoperabilidade
      def: Troca de ficheiros com adaptação humana; troca automática sem adaptação [@bauman2011].
    - termo: Anotação externa
      def: Marcação guardada fora do texto e ligada a posições dele.
    - termo: Cabeçalho TEI
      def: Parte do documento com descrição da fonte, critérios e responsabilidades.
    seminario:
    - Codifica "A casa fica, repetiu baixinho". Escreve a regra que justifica a decisão e testa-a noutra frase.
    - Que perguntas sobre o conto não precisam de nenhuma etiqueta?
    - Se um modelo de linguagem codificar por ti, que três controlos farias antes de aceitar o ficheiro?
    leituras:
    - coombs1987
    - eltec
  representacao-conhecimento:
    seccoes:
    - tipo: historia
      titulo: Da rede de palavras ao quadro
      md: |
        A inteligência artificial dos anos 1960 e 1970 enfrentou um problema das humanidades: como escrever o que se sabe. Surgiram as redes semânticas, em que conceitos se ligam por relações, e os *quadros* de @minsky1974, estruturas com lugares por preencher que descrevem situações típicas. Uma festa de aniversário traz consigo a expectativa de bolo, presentes e idade.

        Os sistemas de regras dos anos 1980 mostraram a força e a fragilidade da ideia. Funcionavam em domínios pequenos e partiam-se perante o senso comum. Desse período ficou a pergunta mais útil: que papel cumpre uma representação?
    - tipo: teoria
      titulo: Cinco papéis e uma perda inevitável
      md: |
        @davis1993 respondem com cinco papéis. Uma representação do conhecimento é um **substituto** da coisa, um conjunto de **compromissos ontológicos** (o que se admite que existe), uma teoria parcial do **raciocínio**, um meio de **cálculo** eficiente e uma forma de **expressão** entre pessoas. Melhorar um papel prejudica outro.

        Escrever "Amélia Sarmento, professora, nascida em Braga" em triplos compromete-nos: *professora* é uma propriedade permanente ou uma situação com datas? Quem o afirma?

        @ciula2017 aproximam a modelação da semiótica. Um modelo é um signo que representa algo para alguém, com semelhanças parciais, e a parte interessante está no processo de o construir e rever, que obriga a tornar explícito o que se pressupunha.
    - tipo: metodo
      titulo: Modelar afirmações, não factos
      md: |
        1. **Reúne frases reais** da documentação e sublinha entidades e relações.
        2. **Decide a granularidade:** um facto por triplo; os que têm data ou contexto pedem um **acontecimento** intermédio.
        3. **Separa a afirmação da fonte.** Regista quem diz, onde, com que certeza.
        4. **Reutiliza vocabulários** existentes, incluindo os de proveniência [@provo].
        5. **Escreve as perguntas** que o modelo deve responder e testa-as cedo.
        6. **Procura contraexemplos** que o modelo não consiga exprimir.
        7. **Decide o que fica em texto livre.** Nem tudo ganha em ser estruturado.
    - tipo: debate
      titulo: Verdade única ou afirmações concorrentes?
      md: |
        Uma base de dados clássica guarda um valor por campo. A investigação histórica trabalha com fontes que se contradizem. A solução das prosopografias digitais é a **factoide**: um registo de que certa fonte afirma certa coisa sobre certa pessoa [@bradley2005; @pasin2015]. A pessoa resulta da reunião de factoides, e a contradição fica visível.

        No plano técnico, há várias formas de falar *sobre* uma afirmação: transformá-la num objeto, agrupá-la num grafo com nome e autoria [@carroll2005], anotá-la diretamente. Todas complicam as consultas. É um preço que se paga com gosto em projetos com fontes em conflito e que é escusado num catálogo simples.
    - tipo: caso
      titulo: O modelo do Wikidata
      md: |
        O Wikidata adotou para milhões de entradas uma estrutura próxima da necessidade histórica. Cada declaração pode ter **qualificadores** (desde quando, até quando), **referências** e uma **ordem de preferência**, e pode coexistir com outra que a contradiga [@vrandecic2014]. Uma cidade tem várias populações, cada uma com data e fonte.

        Os criadores justificam a escolha pela natureza de uma enciclopédia plural, que regista o que as fontes dizem sem decidir a verdade. Na prática, muitas declarações têm como referência outra Wikipédia, ou nenhuma. O modelo permite o rigor e não o garante, e a observação aplica-se a qualquer modelo.
    - tipo: tendencias
      titulo: Símbolos e vetores
      md: |
        Os modelos de linguagem representam conhecimento de outra maneira, distribuído em pesos, sem triplos nem fontes. São fluentes, abrangentes e incapazes de dizer de onde sabem uma coisa. As representações simbólicas têm as virtudes e os defeitos simétricos.

        A combinação mais promissora para as humanidades usa os primeiros para **propor** afirmações a partir de textos e as segundas para as guardar com proveniência, sujeitas a revisão. O trabalho de definir o modelo, com compromissos claros, passa a ser ainda mais importante, porque é a única parte do sistema que se pode ler e discutir.
    codigo:
      titulo: Duas fontes, duas datas de nascimento
      md: |
        Cada afirmação guarda a fonte e a certeza. As consultas respondem "segundo quem" e assinalam as contradições em vez de as esconder.
      code: |
        from collections import defaultdict

        # (sujeito, relação, valor, fonte, certeza 0–1, válida desde, até)
        AFIRMACOES = [
            ("Amélia Sarmento", "nasceu em", "Braga", "registo de batismo", 0.95, None, None),
            ("Amélia Sarmento", "nasceu no ano", 1856, "registo de batismo", 0.95, None, None),
            ("Amélia Sarmento", "nasceu no ano", 1859, "necrológio de jornal", 0.40, None, None),
            ("Amélia Sarmento", "profissão", "professora", "livro de matrícula", 0.90, 1885, 1912),
            ("Amélia Sarmento", "profissão", "tradutora", "carta de 1893", 0.50, 1893, 1893),
            ("Rosa Teixeira", "nasceu em", "Lisboa", "carta de 1891", 0.70, None, None),
        ]
        UNICAS = {"nasceu em", "nasceu no ano"}        # relações que só admitem um valor

        def saber(sujeito, relacao, ano=None, minimo=0.0):
            r = [a for a in AFIRMACOES if a[0] == sujeito and a[1] == relacao and a[4] >= minimo
                 and (ano is None or a[5] is None or a[5] <= ano <= a[6])]
            return sorted(r, key=lambda a: -a[4])

        print("Profissão de Amélia em 1893, segundo as fontes:")
        for a in saber("Amélia Sarmento", "profissão", ano=1893):
            print(f"  {a[2]} ({a[3]}, certeza {a[4]:.0%})")
        print("Em 1870:", saber("Amélia Sarmento", "profissão", ano=1870) or "nada consta (o que não quer dizer que não tivesse)")

        valores = defaultdict(list)
        for s, r, v, fonte, c, *_ in AFIRMACOES:
            if r in UNICAS:
                valores[s, r].append((v, fonte, c))
        print("\\nContradições a resolver ou a manter:")
        for (s, r), vs in valores.items():
            if len({v for v, *_ in vs}) > 1:
                print(f"  {s}, {r}: " + " / ".join(f"{v} [{f}, {c:.0%}]" for v, f, c in vs))
    ficha:
      fundamentos: Lógica, inteligência artificial simbólica e semiótica. Uma representação é um substituto parcial da realidade, com compromissos sobre o que existe e o que se pode inferir.
      objetivos: Exprimir conhecimento de modo que pessoas e máquinas o possam consultar, cruzar e discutir, com fontes e graus de certeza.
      pressupostos:
      - Entidades identificáveis
      - Relações definidas sem ambiguidade
      - Proveniência registada
      - Aceitação de que parte do conhecimento não cabe no modelo
      procedimento:
      - Recolher exemplos reais
      - Identificar entidades e relações
      - Escolher vocabulários
      - Modelar acontecimentos e fontes
      - Testar com perguntas e contraexemplos
      - Rever
      - Documentar os compromissos
      ferramentas: Papel e quadro para começar; RDF e Turtle, Protégé, Wikibase; bases de dados relacionais quando chegam.
      vantagens:
      - Obriga a explicitar pressupostos
      - Permite inferir e cruzar
      - Preserva contradições entre fontes
      limites:
      - Simplifica nuances
      - Modelação demorada
      - Consultas complexas quando se regista a proveniência
      escolher: Quando há muitas entidades relacionadas e fontes que divergem. Para listas homogéneas, uma tabela é suficiente.
      avaliar:
      - Perguntas respondidas
      - Contraexemplos acomodados
      - Fonte de cada afirmação
      - Compreensão do modelo por colegas
    termos:
    - termo: Compromisso ontológico
      def: Decisão sobre que tipos de coisas o modelo admite que existem [@davis1993].
    - termo: Triplo
      def: Afirmação elementar composta por sujeito, predicado e objeto.
    - termo: Factoide
      def: Afirmação de uma fonte acerca de uma pessoa ou acontecimento, registada como tal.
    - termo: Reificação
      def: Tratamento de uma afirmação como objeto, para poder falar sobre ela.
    - termo: Grafo com nome
      def: Conjunto de triplos com identificador próprio, ao qual se pode atribuir autoria [@carroll2005].
    seminario:
    - Representa "terá provavelmente estudado em Coimbra" sem perder *terá* nem *provavelmente*.
    - Que papel, dos cinco de Davis, Shrobe e Szolovits, sai prejudicado quando registas a proveniência de tudo?
    - Que conhecimento da tua área nunca deveria ser posto em triplos? Porquê?
    leituras:
    - flanders2019
  engenharia-ontologias:
    seccoes:
    - tipo: historia
      titulo: Dos filósofos aos ficheiros
      md: |
        Em filosofia, a ontologia pergunta o que existe. A engenharia tomou a palavra nos anos 1990 com um sentido mais modesto, fixado por @gruber1993: uma **especificação explícita de uma conceptualização**, isto é, um acordo escrito sobre os termos com que um grupo descreve o seu domínio.

        Pouco depois, @uschold1996 trataram a construção como engenharia, com fases, critérios e documentação, e a comunidade dos museus iniciou o CIDOC CRM, hoje norma internacional [@cidoc]. O seu desenho afastou-se dos catálogos centrados em objetos e pôs no meio os **acontecimentos**: um objeto foi produzido, transferido, descoberto, e é assim que se liga a pessoas, lugares e datas [@doerr2003].
    - tipo: teoria
      titulo: O que uma ontologia acrescenta a uma lista
      md: |
        @guarino2009 distinguem a conceptualização (as distinções que uma comunidade faz) da linguagem que a tenta captar. Uma ontologia é sempre uma aproximação: restringe as interpretações possíveis sem as reduzir a uma.

        Três elementos bastam para começar: **classes** organizadas em hierarquia, **propriedades** com domínio e alcance, e **axiomas**. A hierarquia só está correta se cada caso da subclasse for sempre um caso da classe. *Carta* é um *documento*; *remetente* não é um tipo de *pessoa*, é um papel que uma pessoa desempenha num momento.

        O ponto que mais surpreende quem vem das bases de dados é o **mundo aberto**. O que não está dito é desconhecido, e não falso. E o domínio de uma propriedade não é uma validação, serve para inferir: se *remetente* se aplica a cartas, tudo o que tiver remetente passa a ser uma carta.
    - tipo: metodo
      titulo: Perguntas de competência
      md: |
        1. **Delimita o âmbito** e o uso.
        2. **Escreve perguntas de competência** que a ontologia tem de permitir responder.
        3. **Procura o que já existe** e reutiliza.
        4. **Enumera termos,** separa classes, propriedades e instâncias.
        5. **Constrói a hierarquia** testando "é sempre um".
        6. **Define propriedades** com domínio e alcance prudentes.
        7. **Povoa com casos reais,** incluindo os esquisitos.
        8. **Verifica** com um raciocinador e com as perguntas de competência.

        O guia de @noy2001, da Universidade de Stanford, continua a ser a melhor introdução prática.
    - tipo: debate
      titulo: Quem define o mundo?
      md: |
        Uma ontologia universal é cómoda para partilhar e impõe uma visão. @bowker1999 mostraram que as classificações têm consequências para quem não cabe nelas. @duarte2015 levam a crítica aos sistemas de organização do conhecimento sobre povos indígenas, que os arrumam na história ou no folclore, e propõem criar espaços para ontologias próprias em vez de acrescentar termos às existentes.

        Há também uma objeção prática. Os modelos muito ricos são difíceis de aplicar, e cada instituição usa-os à sua maneira, o que anula parte do ganho. A tendência é trabalhar com perfis reduzidos e documentados.
    - tipo: caso
      titulo: O património italiano num grafo
      md: |
        @carriero2019 transformaram o catálogo nacional italiano, com centenas de milhares de fichas de bens culturais, num grafo de conhecimento apoiado numa rede de ontologias. Trabalharam com **padrões de desenho** reutilizáveis (situações, atribuições, localizações no tempo) e com um grupo de utilizadores externos que ia enviando perguntas.

        O exemplo mais instrutivo é o da autoria. Numa ficha, *autor* parece um campo. No modelo, é uma **atribuição**: alguém, numa data, com certos argumentos, atribuiu a obra a um artista, e outra pessoa pode ter discordado. O que era um valor passou a ser um acontecimento interpretativo, e a história da arte reconhece-se nele.
    - tipo: tendencias
      titulo: Ontologias pequenas e assistidas
      md: |
        Depois de uma fase de grandes modelos, valorizam-se ontologias pequenas, modulares e testadas como se testa um programa, com perguntas de competência convertidas em verificações automáticas.

        Os modelos de linguagem ajudam a propor termos, hierarquias e definições a partir de documentos. Erram justamente onde a disciplina é exigente: confundem papel com tipo, parte com subclasse, instância com classe. Um revisor humano com as distinções de @guarino2009 na cabeça apanha a maioria desses erros em minutos.
    codigo:
      titulo: Inferir não é validar
      md: |
        Um pequeno raciocinador com subclasses, domínio e alcance. Acrescenta uma afirmação errada e vê o que o sistema conclui: em vez de protestar, deduz.
      code: |
        SUB = {"Carta": "DocumentoEpistolar", "Bilhete": "DocumentoEpistolar", "DocumentoEpistolar": "Documento", "Professora": "Pessoa"}
        DOMINIO = {"remetente": "DocumentoEpistolar", "nasceuEm": "Pessoa"}
        ALCANCE = {"remetente": "Pessoa", "nasceuEm": "Lugar"}
        DISJUNTAS = [("Pessoa", "Documento"), ("Lugar", "Pessoa")]

        factos = {("Carta42", "tipo", "Carta"), ("Carta42", "remetente", "Amélia"), ("Amélia", "nasceuEm", "Braga")}

        def raciocinar(factos):
            f = set(factos)
            while True:
                novos = {(s, "tipo", SUB[o]) for s, p, o in f if p == "tipo" and o in SUB}
                novos |= {(s, "tipo", DOMINIO[p]) for s, p, o in f if p in DOMINIO}
                novos |= {(o, "tipo", ALCANCE[p]) for s, p, o in f if p in ALCANCE}
                if novos <= f:
                    return f
                f |= novos

        def tipos(f):
            t = {}
            for s, p, o in sorted(f):
                if p == "tipo":
                    t.setdefault(s, set()).add(o)
            return t

        print("Ninguém escreveu que Amélia é uma pessoa nem que Braga é um lugar:")
        for s, t in tipos(raciocinar(factos)).items():
            print(f"  {s}: {sorted(t)}")

        errado = factos | {("Braga", "remetente", "Carta42")}      # sujeito e objeto trocados
        t = tipos(raciocinar(errado))
        print("\\nCom um erro nos dados, o sistema conclui:")
        print("  Braga:", sorted(t["Braga"]), "| Carta42:", sorted(t["Carta42"]))
        print("Só as classes disjuntas permitem detetar o problema:")
        for s, ts in t.items():
            for a, b in DISJUNTAS:
                if a in ts and b in ts:
                    print(f"  incoerência: {s} é {a} e {b}")
    ficha:
      fundamentos: Lógica descritiva e ontologia formal, com o contributo dos estudos sobre classificação. Uma ontologia é um acordo situado, revisível, sobre as distinções relevantes de um domínio.
      objetivos: Dar semântica partilhada a dados de origens diferentes, permitir inferência e tornar explícitas as categorias de um domínio.
      pressupostos:
      - Comunidade disposta a acordar termos
      - Mundo aberto compreendido por quem modela
      - Reutilização antes de criação
      - Manutenção assegurada
      procedimento:
      - Delimitar âmbito
      - Escrever perguntas de competência
      - Reutilizar ontologias
      - Definir classes, propriedades e axiomas
      - Povoar com casos
      - Raciocinar e corrigir
      - Documentar e versionar
      ferramentas: Protégé, WebVOWL, raciocinadores HermiT e ELK; SHACL para validação; Git para versões.
      vantagens:
      - Integra coleções heterogéneas
      - Deduz informação implícita
      - Expõe divergências conceptuais
      limites:
      - Curva de aprendizagem
      - Risco de impor uma visão
      - Modelos ricos são aplicados de forma desigual
      escolher: Quando várias fontes ou equipas precisam de um significado comum. Para um só projeto com poucos tipos, um dicionário de dados basta.
      avaliar:
      - Perguntas de competência respondidas
      - Coerência lógica
      - Aplicação uniforme por pessoas diferentes
      - Reutilização externa
    termos:
    - termo: Classe e instância
      def: Tipo de coisas; caso particular desse tipo.
    - termo: Pergunta de competência
      def: Pergunta que a ontologia deve permitir responder, usada como requisito e como teste [@uschold1996].
    - termo: Mundo aberto
      def: Pressuposto de que a ausência de uma afirmação significa desconhecimento e não falsidade.
    - termo: Domínio e alcance
      def: Classes a que pertencem o sujeito e o objeto de uma propriedade, usadas para inferir.
    - termo: Classes disjuntas
      def: Classes que não podem ter instâncias em comum.
    seminario:
    - Escreve cinco perguntas de competência para um arquivo de associações. Qual delas obriga a modelar acontecimentos?
    - '"Viúva" é uma classe, um papel ou um estado com datas? Defende a tua opção.'
    - Que categorias do CIDOC CRM causariam estranheza a uma comunidade que conheças?
    leituras:
    - cidoc
  grafos-conhecimento:
    seccoes:
    - tipo: historia
      titulo: Uma ideia velha com um nome novo
      md: |
        @quillian1967 propôs representar o significado das palavras como uma rede de conceitos ligados e simulou a compreensão como um percurso entre nós. Em 2012, um motor de pesquisa anunciou o seu *grafo de conhecimento* e a expressão ganhou uso corrente.

        O levantamento de @hogan2021 dá uma definição sóbria: um grafo de dados destinado a acumular e a transmitir conhecimento do mundo real, em que os nós representam entidades e as arestas relações. O que o distingue de uma rede social é a **variedade** de tipos de nós e de relações, e a possibilidade de acrescentar um esquema, identidade e contexto.
    - tipo: teoria
      titulo: Três camadas sobre os triplos
      md: |
        Um conjunto de triplos passa a ser um grafo de conhecimento quando se lhe junta o seguinte.

        - **Identidade.** O mesmo nó tem de representar a mesma coisa. Dois registos de *Rosa Teixeira* podem ser uma pessoa ou duas.
        - **Esquema.** Pode ser semântico (para inferir), de validação (para exigir) ou emergente (extraído dos dados).
        - **Contexto.** Quando é verdade, segundo quem, em que língua.

        O conhecimento novo obtém-se por **dedução**, com regras, ou por **indução**, com padrões estatísticos que sugerem ligações em falta. São operações de natureza diferente: a primeira conserva a verdade, a segunda propõe hipóteses. Misturá-las sem as assinalar contamina o grafo.
    - tipo: metodo
      titulo: Construir e cuidar de um grafo
      md: |
        1. **Define perguntas** e escolhe entidades e relações.
        2. **Extrai** de tabelas, de textos ou de outros grafos, com a origem de cada triplo.
        3. **Resolve identidades** contra autoridades.
        4. **Valida a forma** com regras: cada carta tem exatamente um remetente e uma data [@shacl].
        5. **Mede a completude** por tipo de entidade.
        6. **Deduz** com regras explícitas e guarda o deduzido à parte.
        7. **Consulta e visualiza** subconjuntos, nunca o todo.
        8. **Corrige** e regista as alterações. @paulheim2017 distingue completar de corrigir, e mostra que a investigação cuidou muito mais da primeira tarefa.
    - tipo: debate
      titulo: O grafo e as suas lacunas
      md: |
        A forma do grafo sugere que o conhecimento está lá todo e ligado. As lacunas têm padrão. @klein2016 usaram o Wikidata para acompanhar a proporção de mulheres nas biografias, por língua, época e país, e encontraram uma sub-representação persistente, com diferenças entre culturas. O grafo é, neste caso, uma fonte para estudar **quem** produz enciclopédias.

        Há ainda a crítica da descontextualização. Um triplo extraído de uma frase perde a modalidade, a ironia, a posição no argumento. "Consta que era filha do conde" transforma-se em *filhaDe*. A resposta passa por guardar a passagem de origem junto do triplo.
    - tipo: caso
      titulo: Treze mil biografias finlandesas
      md: |
        O projeto BiographySampo converteu o dicionário biográfico nacional da Finlândia, escrito por centenas de especialistas, num grafo ligado a outras bases [@hyvonen2019]. A extração automática a partir dos textos produziu nascimentos, cargos, famílias e lugares, e a interface permite percorrer pessoas por profissão, desenhar vidas em mapas e comparar grupos.

        @hyvonen2020 lê esta experiência como a passagem por três fases: publicar dados, oferecer ferramentas de análise e, no futuro, **descobrir** ligações surpreendentes e explicá-las. As duas primeiras estão maduras. A terceira levanta a questão que interessa às humanidades: quem julga se uma ligação é interessante?
    - tipo: tendencias
      titulo: Grafos e modelos de linguagem
      md: |
        Ligar um modelo de linguagem a um grafo com fontes ataca o ponto fraco de cada um. O grafo fornece factos citáveis, e o modelo traduz perguntas em consultas e consultas em frases. Os resultados melhoram em perguntas factuais e continuam frágeis em perguntas que exigem vários passos ou que o grafo não previu.

        A extração de triplos por modelos de linguagem cresceu também, com precisão variável em textos históricos. Trata-a como transcrição automática: mede o erro numa amostra, guarda a passagem de origem e marca o que ainda não foi revisto.
    codigo:
      titulo: Regras de forma para um grafo real
      md: |
        Lê o grafo da correspondência e verifica-o como uma validação SHACL faria. Repara no que falta e pergunta se é erro, lacuna da fonte ou do projeto.
      code: |
        import re
        from collections import defaultdict

        grafo = set()
        with open("dados/grafo_correspondencia.nt", encoding="utf-8") as f:
            for linha in f:
                m = re.match(r'<([^>]+)> <([^>]+)> (?:<([^>]+)>|"([^"]*)").*\\.', linha)
                if m:
                    curto = lambda u: re.split(r"[/#]", u)[-1]
                    grafo.add((curto(m[1]), curto(m[2]), curto(m[3]) if m[3] else m[4]))

        def valores(s, p):
            return {o for a, b, o in grafo if a == s and b == p}

        superclasse = {s: o for s, p, o in grafo if p == "subClassOf"}
        def e_um(no, classe):
            pend = set(valores(no, "type"))
            while pend:
                c = pend.pop()
                if c == classe:
                    return True
                if c in superclasse:
                    pend.add(superclasse[c])
            return False

        nos = {s for s, p, o in grafo if p == "type"}
        FORMAS = {  # classe: [(propriedade, mínimo, máximo, classe do valor)]
            "DocumentoEpistolar": [("remetente", 1, 1, "Person"), ("destinatario", 1, None, "Person"), ("date", 1, 1, None), ("menciona", 1, None, "Person")],
            "Person": [("name", 1, 1, None), ("nasceuEm", 1, 1, "Cidade"), ("profissao", 1, None, None)],
        }
        for classe, regras in FORMAS.items():
            alvo = sorted(n for n in nos if e_um(n, classe))
            print(f"\\n{classe}: {len(alvo)} nós")
            for prop, minimo, maximo, tipo in regras:
                falhas = [n for n in alvo if len(valores(n, prop)) < minimo or (maximo and len(valores(n, prop)) > maximo)]
                errados = [v for n in alvo for v in valores(n, prop) if tipo and not e_um(v, tipo)]
                completude = 1 - len(falhas) / len(alvo)
                print(f"  {prop:<13} completude {completude:>4.0%}" + (f" | sem valor: {falhas}" if falhas else "") + (f" | tipo errado: {errados}" if errados else ""))
    ficha:
      fundamentos: Redes semânticas, bases de dados em grafo e lógica. O conhecimento organiza-se em entidades com identidade, relações com tipo e contexto explícito.
      objetivos: Integrar informação dispersa sobre pessoas, obras, lugares e acontecimentos, e permitir perguntas que atravessam várias fontes.
      pressupostos:
      - Identidades resolvidas
      - Origem de cada afirmação guardada
      - Esquema adequado
      - Distinção entre dado, dedução e previsão
      procedimento:
      - Definir perguntas e modelo
      - Extrair com origem
      - Reconciliar identidades
      - Validar a forma
      - Medir completude
      - Deduzir à parte
      - Consultar
      - Manter
      ferramentas: GraphDB, Apache Jena, Neo4j, Wikibase; RDFLib em Python; OpenRefine para preparar.
      vantagens:
      - Cruza fontes sem esquema único prévio
      - Cresce por acrescento
      - Suporta inferência
      limites:
      - Lacunas pouco visíveis
      - Custo de manutenção
      - Perda de nuance na extração
      escolher: Quando há muitas entidades de tipos diferentes ligadas entre si. Para dados homogéneos, uma base relacional é mais simples e rápida.
      avaliar:
      - Completude e correção numa amostra
      - Proporção de triplos com fonte
      - Perguntas respondidas
      - Atualização e responsáveis definidos
    termos:
    - termo: Entidade
      def: Pessoa, obra, lugar ou conceito representado por um nó com identificador.
    - termo: Resolução de identidade
      def: Decisão sobre se dois registos se referem à mesma entidade.
    - termo: Validação de forma
      def: Verificação de que os nós cumprem regras de número e tipo de valores [@shacl].
    - termo: Completude
      def: Proporção dos valores esperados que estão presentes.
    - termo: Previsão de ligações
      def: Estimativa estatística de relações prováveis que não estão no grafo.
    seminario:
    - Das lacunas detetadas no grafo, quais são da vida, quais são da fonte e quais são do projeto?
    - Como mostrarias, numa interface, a diferença entre um facto e uma dedução?
    - Que perguntas sobre desigualdade se podem fazer a um grafo de biografias? Que resposta seria um artefacto?
    leituras:
    - bizer2009
  web-semantica:
    seccoes:
    - tipo: historia
      titulo: Uma visão, uma desilusão e uma infraestrutura
      md: |
        Em 2001, @bernerslee2001 descreveram um futuro em que agentes informáticos marcavam consultas médicas porque as páginas da rede exprimiam **significado** e não só apresentação. O programa parecia prestes a cumprir-se.

        @marshall2003 perguntaram logo a seguir de que rede semântica se falava, e distinguiram três: uma biblioteca universal bem catalogada, uma base de conhecimento para agentes e uma infraestrutura de troca de dados. As duas primeiras repetiam ambições antigas com os mesmos obstáculos. A terceira vingou. @hitzler2021 resume duas décadas em ondas sucessivas (ontologias, dados ligados, grafos de conhecimento), em que o entusiasmo muda de nome e os métodos se acumulam.
    - tipo: teoria
      titulo: Consultar por padrões
      md: |
        A base é um modelo de grafo com identificadores globais e uma linguagem de consulta, o SPARQL. Uma consulta é um **padrão** com variáveis, e a resposta são todas as formas de o encaixar no grafo. @perez2009 deram-lhe uma semântica formal e mostraram que o operador opcional, tão cómodo, é responsável por grande parte da complexidade.

        Dois conceitos merecem atenção. O primeiro é que o **identificador** nomeia a coisa e não a página que a descreve: há um URI para Lisboa e outro para o documento sobre Lisboa. O segundo é a interpretação da ausência. Pedir "cartas que não mencionam ninguém" devolve cartas **sem menção registada**, o que é diferente. Em arquivos incompletos, a negação produz falsas certezas.
    - tipo: metodo
      titulo: Escrever consultas que se podem defender
      md: |
        1. **Escreve a pergunta em português** e sublinha as entidades e relações.
        2. **Explora o esquema** com consultas pequenas: que classes, que propriedades, quantos casos.
        3. **Constrói o padrão por partes,** verificando o número de resultados em cada passo.
        4. **Usa \`OPTIONAL\`** para o que pode faltar, para não perder linhas em silêncio.
        5. **Agrega com \`DISTINCT\`** quando um nó tem vários valores.
        6. **Interpreta a ausência** como desconhecimento.
        7. **Guarda a consulta, a data e o ponto de acesso,** porque os dados mudam.

        A especificação é legível e tem exemplos [@sparql]; @hitzler2009 é o manual de referência.
    - tipo: debate
      titulo: Significado para quem?
      md: |
        @oldman2016 fazem uma crítica de dentro. Muitos dados culturais publicados como semânticos são catálogos traduzidos para triplos, com as mesmas limitações e menos contexto. Ligar *autor* de um museu a *criador* de outro produz uma equivalência que nenhum especialista assinaria. Defendem modelos construídos com quem investiga, capazes de exprimir argumento e incerteza.

        A crítica pragmática vem da engenharia: a tecnologia é exigente, os pontos de acesso públicos são instáveis e muitas equipas conseguem o mesmo com ficheiros bem documentados. As duas concordam num ponto. A sintaxe não garante sentido.
    - tipo: caso
      titulo: Manuscritos que mudaram de mãos
      md: |
        Os manuscritos medievais viajaram durante séculos entre mosteiros, colecionadores e leiloeiras. O projeto de que falam @koho2022 reuniu três bases com mais de 200 mil manuscritos, de Oxford, da Pensilvânia e de Paris, num só grafo, para seguir a **história da posse**.

        O trabalho pesado foi a harmonização: três modelos com pressupostos diferentes, milhares de nomes por reconciliar, datas em formatos vários. O resultado permite perguntar por manuscritos que passaram por certa coleção no século XIX e estão hoje noutro continente. Os autores discutem com franqueza o que se perdeu na conversão, e essa secção é talvez a mais útil para quem vai começar.
    - tipo: tendencias
      titulo: De volta às ligações com sentido
      md: |
        Os grandes grafos públicos tornaram a consulta semântica uma prática comum em bibliotecas, museus e jornalismo. Em paralelo, os formatos aproximaram-se de quem programa para a rede, com dados ligados escritos em JSON.

        As interfaces em linguagem natural prometem dispensar o SPARQL. Convém manter a consulta visível: uma resposta em frase não deixa ver que o sistema escolheu uma propriedade em vez de outra. Quem sabe ler a consulta tem uma vantagem crítica que se mantém, mesmo que já não a escreva à mão.
    codigo:
      titulo: Um pequeno SPARQL, com OPTIONAL e negação
      md: |
        Um motor de padrões em trinta linhas. Compara a mesma pergunta com e sem a parte opcional, e lê com cuidado a última resposta.
      code: |
        import re

        grafo = set()
        with open("dados/grafo_correspondencia.nt", encoding="utf-8") as f:
            for linha in f:
                m = re.match(r'<([^>]+)> <([^>]+)> (?:<([^>]+)>|"([^"]*)").*\\.', linha)
                if m:
                    curto = lambda u: re.split(r"[/#]", u)[-1]
                    grafo.add((curto(m[1]), curto(m[2]), curto(m[3]) if m[3] else m[4]))

        def encaixar(padrao, ligacoes):
            for triplo in sorted(grafo):
                novo = dict(ligacoes)
                if all(novo.setdefault(p, t) == t if p.startswith("?") else p == t for p, t in zip(padrao, triplo)):
                    yield novo

        def consultar(padroes, opcionais=(), sem=()):
            sols = [{}]
            for p in padroes:
                sols = [n for s in sols for n in encaixar(p, s)]
            for p in opcionais:
                sols = [n for s in sols for n in (list(encaixar(p, s)) or [s])]
            return [s for s in sols if not any(list(encaixar(p, s)) for p in sem)]

        base = [("?doc", "remetente", "?quem"), ("?quem", "name", "?nome")]
        com = consultar(base + [("?quem", "profissao", "?prof")])
        opc = consultar(base, opcionais=[("?quem", "profissao", "?prof")])
        print("A profissão obrigatória elimina linhas:", len(com), "contra", len(opc))
        for s in opc:
            print(f"  {s['?doc']:<9} {s['?nome']:<16} {s.get('?prof', '(sem registo)')}")

        pt = consultar([("?d", "remetente", "?p"), ("?p", "nasceuEm", "?c"), ("?c", "pais", "Portugal"), ("?d", "date", "?data")])
        print("\\nEnviadas por quem nasceu em Portugal:", sorted((s["?data"], s["?d"]) for s in pt))

        nada = consultar([("?d", "remetente", "?p")], sem=[("?d", "menciona", "?x")])
        print("Sem menções registadas (o que não prova que não mencionem ninguém):", sorted(s["?d"] for s in nada))
    ficha:
      fundamentos: Teoria dos grafos rotulados, lógica e arquitetura da rede. O significado partilhado constrói-se com identificadores globais e vocabulários comuns, sob o pressuposto do mundo aberto.
      objetivos: Publicar e consultar dados com significado explícito, integrar coleções distribuídas e permitir inferências.
      pressupostos:
      - URI estáveis
      - Vocabulários bem aplicados
      - Pontos de acesso disponíveis
      - Ausência interpretada como desconhecimento
      procedimento:
      - Modelar com vocabulários existentes
      - Atribuir URI
      - Converter e validar
      - Publicar com ponto de acesso ou ficheiros
      - Escrever consultas por etapas
      - Registar consulta e data
      - Interpretar com o contexto da fonte
      ferramentas: Wikidata Query Service, Apache Jena Fuseki, GraphDB, RDFLib, Yasgui.
      vantagens:
      - Perguntas através de instituições
      - Significado documentado
      - Normas abertas e estáveis
      limites:
      - Exigente de aprender
      - Pontos de acesso instáveis
      - Equivalências superficiais entre vocabulários
      escolher: Quando se quer ligar dados de várias instituições ou reutilizar grafos públicos. Para uma coleção isolada, SQL ou ficheiros são mais simples.
      avaliar:
      - Respostas verificadas numa amostra
      - Consulta reproduzível
      - Vocabulários usados segundo a definição
      - Persistência dos identificadores
    termos:
    - termo: URI
      def: Identificador global de uma coisa ou de um documento na rede.
    - termo: Padrão de grafo
      def: Conjunto de triplos com variáveis que descreve o que se procura.
    - termo: SPARQL
      def: Linguagem de consulta normalizada para dados em RDF.
    - termo: OPTIONAL
      def: Parte de uma consulta que acrescenta informação quando existe, sem eliminar resultados quando falta.
    - termo: Ponto de acesso
      def: Serviço da rede que recebe consultas e devolve resultados.
    seminario:
    - Escreve uma pergunta de investigação em que a negação daria uma conclusão falsa. Como a reformularias?
    - Qual das três redes semânticas de Marshall e Shipman reconheces no Wikidata?
    - Que equivalência entre dois catálogos te recusarias a fazer?
    leituras:
    - hitzler2009
  dados-abertos-ligados:
    seccoes:
    - tipo: historia
      titulo: Quatro regras numa nota
      md: |
        A viragem dos dados ligados começa numa página curta. @bernerslee2006 propôs quatro regras: usa URI para nomear coisas, faz com que se possam consultar, devolve informação útil em formatos normalizados e inclui ligações a outros URI. As cinco estrelas vieram depois, como incentivo.

        @bizer2009 fizeram o balanço dos primeiros anos, com uma nuvem de bases ligadas que crescia todos os meses. As bibliotecas estavam entre as primeiras a aderir, por uma razão histórica: há mais de um século que mantinham **ficheiros de autoridade** com uma forma preferida para cada nome.
    - tipo: teoria
      titulo: O que significa "é o mesmo"
      md: |
        Todo o edifício assenta em ligações de identidade, e a mais usada é também a mais mal usada. \`owl:sameAs\` afirma que dois identificadores designam exatamente a mesma coisa, e tudo o que se diz de um vale para o outro. @halpin2010 examinaram o uso real e encontraram quatro sentidos misturados: idêntico, idêntico num contexto, muito parecido e relacionado.

        A consequência é que os erros se propagam por **transitividade**. Uma só ligação errada entre dois homónimos funde duas biografias em todas as bases que as seguem.

        No plano dos princípios, há dois conjuntos a conhecer. **FAIR** [@wilkinson2016] pede dados localizáveis, acessíveis, interoperáveis e reutilizáveis, incluindo por máquinas; e acessível não significa aberto. **CARE** [@carroll2020] pede benefício coletivo, autoridade para controlar, responsabilidade e ética, e nasceu das comunidades indígenas.
    - tipo: metodo
      titulo: Publicar uma ficha ligada
      md: |
        1. **Decide o que pode ser público** com quem tem direitos e com quem é representado.
        2. **Limpa e normaliza** os metadados.
        3. **Atribui identificadores persistentes** em domínio que a instituição controle.
        4. **Reconcilia com autoridades** (Wikidata, VIAF, GeoNames) com revisão humana.
        5. **Escolhe a relação certa:** igual, correspondência próxima ou "ver também".
        6. **Junta licença, proveniência e data** em formato legível por máquina.
        7. **Publica em mais de um formato** e testa com quem os vai usar.
        8. **Mantém:** ligações quebradas e identificadores alterados destroem a confiança.

        O manual de @vanhooland2014 percorre estas etapas com coleções reais e exercícios.
    - tipo: debate
      titulo: A informação quer mesmo ser livre?
      md: |
        @christen2012 trabalhou com comunidades indígenas em sistemas de arquivo digital e contesta a ideia de que abrir é sempre bom. Há cantos que só podem ser ouvidos em certa época, imagens reservadas a um grupo, nomes de pessoas mortas que não se pronunciam. A oposição entre aberto e fechado é, nesses casos, uma imposição cultural.

        Mais perto, o argumento aplica-se a registos de pessoas institucionalizadas, processos políticos ou diários de família. A fórmula corrente, *tão aberto quanto possível, tão fechado quanto necessário*, só resolve o problema se ficar claro **quem decide** o necessário.
    - tipo: caso
      titulo: Ligar a Antiguidade pelos lugares
      md: |
        O projeto Pelagios partiu de um acordo mínimo entre instituições que estudavam o mundo antigo: cada uma manteria os seus dados e o seu modelo, e limitar-se-ia a indicar, com um identificador comum do Pleiades, que lugares eram referidos em cada objeto [@isaksen2014].

        A modéstia foi a razão do êxito. Não foi preciso acordar uma ontologia nem centralizar nada, e passou a ser possível perguntar por tudo o que diz respeito a um lugar, de moedas a textos. O princípio generaliza-se: um **ponto de ligação** bem escolhido vale mais do que um modelo completo que ninguém aplica.
    - tipo: tendencias
      titulo: Bibliotecas nacionais e reutilização
      md: |
        Em Portugal, a Biblioteca Nacional disponibiliza conjuntos de dados bibliográficos e de autoridade em formatos abertos [@bnpdados], uma base concreta para trabalhos de história da edição ou da leitura.

        A questão nova é a **escala da reutilização**. Coleções abertas pensadas para pessoas são hoje recolhidas em massa para treinar modelos, por vezes com tal intensidade que afetam os servidores. As instituições discutem licenças, limites e formas de reconhecimento. Os princípios FAIR previam máquinas leitoras; não previam que os maiores leitores não dissessem o que leram.
    codigo:
      titulo: Uma ligação errada contamina o grupo inteiro
      md: |
        Junta identificadores ligados por "é o mesmo" e verifica se os grupos fazem sentido. Uma confusão entre homónimos funde duas pessoas, com datas incompatíveis.
      code: |
        fichas = {
            "cms:AmeliaSarmento": {"nome": "Amélia Sarmento", "nasceu": 1856, "morreu": 1915},
            "bib:0042":           {"nome": "Sarmento, Amélia", "nasceu": 1856},
            "wiki:Q1":            {"nome": "Amélia Sarmento", "morreu": 1915},
            "mus:A17":            {"nome": "Amélia Sarmento", "nasceu": 1903, "morreu": 1981},
            "arq:991":            {"nome": "Amélia de Sousa Sarmento", "nasceu": 1903},
        }
        ligacoes = [("cms:AmeliaSarmento", "bib:0042"), ("bib:0042", "wiki:Q1"), ("mus:A17", "arq:991"),
                    ("wiki:Q1", "mus:A17")]                 # a última é o erro: só coincide o nome

        def grupos(ligacoes):
            pai = {k: k for k in fichas}
            def raiz(x):
                while pai[x] != x:
                    x = pai[x]
                return x
            for a, b in ligacoes:
                pai[raiz(a)] = raiz(b)
            g = {}
            for k in fichas:
                g.setdefault(raiz(k), []).append(k)
            return list(g.values())

        def problemas(grupo):
            p = []
            for campo in ("nasceu", "morreu"):
                valores = {fichas[k][campo] for k in grupo if campo in fichas[k]}
                if len(valores) > 1:
                    p.append(f"{campo}: {sorted(valores)}")
            return p

        for titulo, l in [("Com todas as ligações", ligacoes), ("Sem a ligação suspeita", ligacoes[:-1])]:
            print(titulo)
            for g in grupos(l):
                print(f"  {g}\\n     {problemas(g) or 'coerente'}")

        print("\\nQue ligação, se for retirada, elimina os conflitos?")
        for i, l in enumerate(ligacoes):
            if not any(problemas(g) for g in grupos(ligacoes[:i] + ligacoes[i + 1:])):
                print("  ", l[0], "=", l[1])
    ficha:
      fundamentos: Arquitetura da rede, controlo de autoridade das bibliotecas e princípios de ciência aberta, em diálogo com a soberania dos dados. O valor de um dado cresce com as ligações corretas a outros.
      objetivos: Publicar dados reutilizáveis, ligados a autoridades e a outras coleções, com licença e proveniência claras.
      pressupostos:
      - Direitos resolvidos
      - Identificadores mantidos a longo prazo
      - Ligações de identidade revistas
      - Público, humano e automático, conhecido
      procedimento:
      - Avaliar direitos e sensibilidade
      - Limpar
      - Atribuir identificadores
      - Reconciliar com revisão
      - Escolher a relação adequada
      - Descrever licença e origem
      - Publicar
      - Monitorizar e corrigir
      ferramentas: OpenRefine, Wikidata, VIAF, GeoNames; JSON-LD; repositórios com DOI como o Zenodo.
      vantagens:
      - Reutilização inesperada
      - Enriquecimento mútuo entre instituições
      - Visibilidade das coleções
      limites:
      - Propagação de erros de identidade
      - Custos permanentes
      - Tensão com direitos e sensibilidades
      escolher: Quando a coleção tem interesse para outros e há compromisso de manutenção. Se há risco para pessoas, publica descrições e controla o acesso.
      avaliar:
      - Precisão das ligações numa amostra
      - Licença legível por máquina
      - Disponibilidade dos URI ao longo do tempo
      - Reutilizações conhecidas
    termos:
    - termo: Ficheiro de autoridade
      def: Registo da forma preferida e das variantes de um nome, com identificador.
    - termo: Reconciliação
      def: Ligação dos valores de uma coleção a identificadores externos.
    - termo: FAIR
      def: Princípios de dados localizáveis, acessíveis, interoperáveis e reutilizáveis [@wilkinson2016].
    - termo: CARE
      def: 'Princípios de governação de dados indígenas: benefício coletivo, autoridade para controlar, responsabilidade e ética [@carroll2020].'
    - termo: Identificador persistente
      def: Identificador cuja resolução é garantida por uma organização a longo prazo.
    seminario:
    - Que relação usarias entre a ficha do arquivo e a do Wikidata se só coincidissem nome e século?
    - Quem deveria decidir a abertura do arquivo de uma instituição psiquiátrica do século XX?
    - O que é, na tua área, o equivalente ao ponto de ligação mínimo do Pelagios?
    leituras:
    - vanhooland2014
`;export{e as default};