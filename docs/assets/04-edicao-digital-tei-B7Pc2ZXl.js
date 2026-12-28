var e=`course: edicao-digital-tei
lessons:
  marcar-um-texto:
    seccoes:
    - tipo: historia
      titulo: Das instruções ao tipógrafo à marcação descritiva
      md: |
        Marcar um texto é prática de oficina: o revisor escrevia nas margens instruções para o tipógrafo. Os primeiros programas de composição copiaram o hábito, com códigos do género "salta uma linha, põe em itálico". Em 1969, na IBM, Charles Goldfarb, Edward Mosher e Raymond Lorie inverteram a lógica e marcaram **o que cada parte é** em vez de como deve aparecer. @goldfarb1981 apresentou o princípio com dois postulados: a marcação deve descrever a estrutura e ser rigorosa o bastante para ser processada por programas.

        Desse trabalho veio a norma SGML, de 1986, e dela, por simplificação, o XML [@xml10]. O artigo de @coombs1987 foi decisivo nas humanidades: classificou os tipos de marcação e defendeu que só a **descritiva** serve a investigação, porque não prende o texto a um uso.
    - tipo: teoria
      titulo: O que se afirma quando se marca
      md: |
        Uma etiqueta é uma afirmação sobre um segmento de texto. \`<persName>Rosa</persName>\` diz: *estes quatro caracteres são o nome de uma pessoa*. Há três graus de compromisso nessa frase:

        1. **Segmentação:** onde começa e onde acaba. "Minha querida Rosa" ou só "Rosa"?
        2. **Classificação:** é nome de pessoa e não de flor.
        3. **Referência:** é *esta* pessoa, \`ref="#RT"\`, Rosa Teixeira.

        O XML acrescenta uma restrição formal: os elementos têm de encaixar. A tese de que um texto **é** uma hierarquia ordenada [@derose1990] foi revista pelos próprios autores, que reconheceram estruturas legítimas e cruzadas: um verso que atravessa duas falas, uma citação que atravessa dois parágrafos [@renear1996]. A hierarquia passou a ser entendida como própria de uma *perspetiva* sobre o texto, e não do texto.
    - tipo: metodo
      titulo: Decidir a marcação antes de marcar
      md: |
        1. **Escreve para que serve.** Marcar datas serve para ordenar cartas; marcar emoções serve outra investigação.
        2. **Define cada etiqueta** com critério, exemplo positivo e exemplo negativo. "O Porto" é um lugar; "vinho do Porto" não.
        3. **Marca uma amostra a duas mãos** e compara. A concordância na segmentação costuma ser pior do que na classificação.
        4. **Preserva o texto da fonte.** O que acrescentas vai para atributos: \`<date when="1891-05-12">12 de Maio de 1891</date>\`.
        5. **Valida** a boa formação e, depois, o esquema.
        6. **Documenta** as decisões no próprio ficheiro.

        A regra 4 permite uma verificação simples e poderosa: se retirares todas as etiquetas, tens de obter exatamente a transcrição de partida.
    - tipo: debate
      titulo: Marcar dentro ou marcar fora
      md: |
        @buzzetti2002 criticou a marcação embebida por confundir duas coisas: a estrutura do suporte de escrita (a sequência de caracteres) e a estrutura do conteúdo, que não tem de ser linear. @schmidt2010 é mais duro e considera que a marcação dentro do texto, com as suas árvores, é inadequada para manuscritos com variantes e revisões, e que o ficheiro se torna ilegível para quem o edita.

        A alternativa é a anotação **separada** (*stand-off*): o texto fica intacto e as anotações apontam para posições. Resolve a sobreposição e cria outro problema, porque corrigir uma gralha desloca todas as posições seguintes. A prática atual combina as duas.
    - tipo: caso
      titulo: O verso partido
      md: |
        Num drama em verso, uma personagem começa um decassílabo e outra acaba-o. Há duas árvores legítimas: a peça divide-se em falas, e as falas em versos; o poema divide-se em versos, e os versos repartem-se por falas. Em XML só uma pode ser a árvore principal.

        A solução corrente é fragmentar: cada metade é um \`<l>\` com um atributo que diz se é parte inicial ou final. O programa que conta versos tem de saber juntá-las, ou contará a mais. É um bom exemplo de como uma opção de codificação passa para os resultados, e @renear1996 usam casos deste género para mostrar que o problema está no modelo e não numa falha de quem marca.
    - tipo: tendencias
      titulo: Para lá da árvore
      md: |
        Continuam a surgir propostas de marcação sem a restrição do encaixe. @haentjens2018 apresentam uma linguagem baseada em hipergrafos, em que o texto pode ter várias camadas sobrepostas, conteúdo não linear e elementos descontínuos. A dificuldade é o ecossistema: o XML tem quarenta anos de editores, validadores e pessoas formadas.

        Em paralelo, os sistemas de reconhecimento de entidades propõem a marcação automaticamente. Reduzem a tarefa de segmentar e classificar e deixam por resolver a da referência: saber *qual* Rosa. É aí que se concentra o trabalho especializado.
    codigo:
      titulo: Marcar sem alterar, com estruturas que se cruzam
      md: |
        O segundo verso está repartido por duas falas. Em vez de violar o encaixe, cada parte é um \`<l>\` e o atributo \`part\` diz que pertencem ao mesmo verso. Troca a ordem de duas etiquetas de fecho e lê o erro.
      code: |
        <div type="cena">
          <sp who="#amelia">
            <speaker>Amélia</speaker>
            <l n="1">As cartas que não chegam são as minhas,</l>
            <l n="2" part="I">e ninguém sabe</l>
          </sp>
          <sp who="#rosa">
            <speaker>Rosa</speaker>
            <l n="2" part="F">quantas eu guardei.</l>
          </sp>
          <note resp="#ed">Marcação: um verso (n. 2) em duas falas. Contar <gi>l</gi> daria três versos; contar valores distintos de <att>n</att> dá dois.</note>
        </div>
    termos:
    - termo: Marcação descritiva
      def: Marcação que diz o que é cada parte de um texto, e não como deve ser apresentada [@coombs1987].
    - termo: OHCO
      def: '*Ordered Hierarchy of Content Objects*, tese de que o texto é uma hierarquia ordenada de objetos de conteúdo [@derose1990].'
    - termo: Hierarquias sobrepostas
      def: Estruturas legítimas de um mesmo texto que não encaixam umas nas outras.
    - termo: Anotação separada (stand-off)
      def: Anotação guardada fora do texto, que remete para posições ou identificadores.
    - termo: Bem formado
      def: Documento que cumpre as regras de sintaxe do XML, independentemente do vocabulário.
    seminario:
    - Marca a mesma carta para duas investigações diferentes. As duas marcações podem conviver no mesmo ficheiro?
    - Se a hierarquia pertence à perspetiva e não ao texto, que estatuto tem a transcrição sem etiquetas?
    - Um sistema automático marca nomes com 95% de exatidão. Que nomes estarão, provavelmente, entre os 5% restantes?
    leituras:
    - teibyexample
  estrutura-tei:
    seccoes:
    - tipo: historia
      titulo: Um acordo entre filólogos e informáticos
      md: |
        Nos anos 1980, cada centro de investigação tinha o seu sistema de codificação, e os textos digitalizados por um eram inúteis para os outros. Em novembro de 1987, uma reunião no Vassar College, em Nova Iorque, aprovou os princípios de um formato comum. Saiu daí a *Text Encoding Initiative*, com a primeira versão completa das recomendações em 1994 e a atual família P5 desde 2007 [@teip5].

        O problema de fundo tinha sido exposto por @coombs1987: marcar a aparência prende o texto a um programa. A TEI não é uma norma fechada, é um conjunto de recomendações mantido por uma comunidade, com centenas de elementos organizados em módulos. @burnard2014 apresenta-a como resposta a uma pergunta simples: que aspetos de um texto queremos tornar explícitos para que outras pessoas, e outros programas, os possam usar?
    - tipo: teoria
      titulo: O cabeçalho como contrato
      md: |
        Um documento TEI tem duas partes: o cabeçalho e o texto. O \`teiHeader\` corresponde ao que numa edição impressa ocupa a folha de rosto, a introdução e a nota editorial, e tem até cinco componentes:

        - \`fileDesc\` (obrigatório): o ficheiro, quem o fez, como se publica e **de que fonte vem**;
        - \`encodingDesc\`: critérios de transcrição e normalização;
        - \`profileDesc\`: língua, participantes, contexto de produção;
        - \`xenoData\`: metadados noutros formatos;
        - \`revisionDesc\`: história das alterações.

        A separação entre o ficheiro e a fonte é teórica e prática. O documento digital é um objeto novo, com autoria própria, que *representa* outro. Confundi-los (atribuir a data da carta ao ficheiro ou a licença do ficheiro ao original) é o erro mais comum em catálogos.

        O segundo mecanismo decisivo é a **personalização**. Ninguém usa a TEI inteira: cada projeto escolhe módulos, restringe valores e escreve as suas regras num ficheiro ODD, do qual se geram a documentação e o esquema de validação.
    - tipo: metodo
      titulo: Construir um cabeçalho que se possa citar
      md: |
        1. **Identifica a fonte** com país, localidade, instituição, fundo e cota (\`msIdentifier\`).
        2. **Atribui responsabilidades** por tarefa, com \`respStmt\`: transcrição, revisão, codificação, tradução.
        3. **Escreve a declaração editorial:** o que fizeste a maiúsculas, pontuação, abreviaturas e quebras de linha.
        4. **Descreve a correspondência** com \`correspDesc\`: quem enviou, de onde, quando, a quem.
        5. **Usa identificadores externos** para pessoas e lugares, sempre que existam.
        6. **Indica a licença** do ficheiro e o estatuto jurídico da imagem do original.
        7. **Regista as revisões** com data e autoria.
    - tipo: debate
      titulo: Serve para trocar textos?
      md: |
        A promessa inicial era a interoperabilidade. A crítica mais repetida é que dois projetos TEI raramente se conseguem processar com o mesmo programa, porque a flexibilidade permite codificar a mesma coisa de maneiras diferentes. @cummings2019 responde a uma lista de mitos (que é demasiado grande, que é só XML, que não se pode adaptar) e propõe uma distinção útil: a TEI não garante **interoperabilidade** sem intervenção, mas facilita a **troca** entre pessoas que leem a documentação umas das outras.

        A resposta prática têm sido os subconjuntos por género: perfis partilhados para cartas, epigrafia ou manuscritos, muito mais restritos e realmente processáveis em conjunto.
    - tipo: caso
      titulo: As cartas de gente comum
      md: |
        O projeto *P.S. Post Scriptum*, da Universidade de Lisboa, reuniu cartas privadas de Portugal e Espanha, do século XVI ao início do XIX, escritas em boa parte por pessoas com pouca instrução e conservadas porque serviram de prova em processos judiciais [@marquilhas2010]. A edição em TEI guarda a transcrição semidiplomática e gera a partir dela uma versão modernizada, lematizada e anotada, o que permite servir historiadores e linguistas com o mesmo ficheiro [@vaamonde2015].

        O cabeçalho tem aqui um peso especial, porque regista o **contexto de conservação** (que tribunal, que processo) além do contexto de escrita. Sem essa informação, uma carta apreendida pela Inquisição parece uma carta como as outras.
    - tipo: tendencias
      titulo: Cabeçalhos que se encontram
      md: |
        O serviço *correspSearch* recolhe os metadados de cartas de edições independentes, desde que estejam no formato comum baseado em \`correspDesc\`, e permite procurar numa só interface as cartas trocadas entre duas pessoas em edições diferentes [@dumont2016]. É um exemplo raro de interoperabilidade conseguida, e o segredo é a modéstia: apenas remetente, destinatário, lugares e datas, com identificadores de autoridade.

        A lição generaliza-se. Tornar comparáveis cinco campos bem definidos rende mais do que harmonizar quinhentos, conclusão que serve também para quem desenha uma base de dados.
    codigo:
      titulo: Um cabeçalho com critérios e responsabilidades
      md: |
        Compara com o cabeçalho mínimo da lição: aqui estão a declaração editorial, a identificação do suporte e o histórico. Apaga o \`sourceDesc\` e pergunta-te o que deixa de se poder afirmar.
      code: |
        <teiHeader xmlns="http://www.tei-c.org/ns/1.0">
          <fileDesc>
            <titleStmt>
              <title>Carta de Amélia Sarmento a Rosa Teixeira, 12 de maio de 1891: edição digital</title>
              <respStmt><resp>transcrição</resp><name xml:id="ed1">Editora 1</name></respStmt>
              <respStmt><resp>revisão e codificação</resp><name xml:id="ed2">Editor 2</name></respStmt>
            </titleStmt>
            <publicationStmt>
              <publisher>HumanCode (edição fictícia)</publisher>
              <availability><licence target="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</licence></availability>
            </publicationStmt>
            <sourceDesc>
              <msDesc><msIdentifier>
                <country>Portugal</country><settlement>Braga</settlement>
                <repository>Casa-Museu Sarmento</repository><idno>CMS-CART-0042</idno>
              </msIdentifier></msDesc>
            </sourceDesc>
          </fileDesc>
          <encodingDesc>
            <editorialDecl>
              <normalization><p>A grafia do original mantém-se; as formas modernas vão em <gi>reg</gi>.</p></normalization>
              <hyphenation><p>A translineação foi eliminada sem indicação.</p></hyphenation>
            </editorialDecl>
          </encodingDesc>
          <revisionDesc>
            <change when="2026-03-01" who="#ed1">Primeira transcrição.</change>
            <change when="2026-03-14" who="#ed2">Leitura de "prox." confirmada no original.</change>
          </revisionDesc>
        </teiHeader>
    termos:
    - termo: Cabeçalho TEI
      def: Conjunto de metadados que descreve o ficheiro, a fonte, os critérios e as alterações [@teip5].
    - termo: ODD
      def: '*One Document Does it all*, ficheiro que personaliza a TEI e do qual se geram o esquema e a documentação.'
    - termo: Validação
      def: 'Verificação de que um documento cumpre um esquema: elementos, atributos e valores permitidos.'
    - termo: Edição semidiplomática
      def: Transcrição próxima do original com intervenções limitadas e assinaladas.
    - termo: Ficheiro de autoridade
      def: Lista controlada de entidades (pessoas, lugares) com identificadores estáveis.
    seminario:
    - Lê a declaração editorial de uma edição digital à tua escolha. O que ficou por dizer que te impeça de reutilizar os dados?
    - A distinção de Cummings entre troca e interoperabilidade é uma defesa ou uma desistência?
    - Como descreverias no cabeçalho uma carta que só se conserva por ter sido prova contra quem a escreveu?
    leituras:
    - postscriptum
  fenomenos-textuais:
    seccoes:
    - tipo: historia
      titulo: O que é que se edita?
      md: |
        A crítica textual ocidental formou-se em torno de textos cujo original se perdeu, com a tarefa de o reconstruir a partir de cópias. No mundo impresso, @greg1950 propôs uma regra influente: escolher um texto-base para os aspetos acidentais (grafia, pontuação) e decidir caso a caso as variantes substantivas, com o objetivo de recuperar a intenção final do autor.

        @mcgann1983 contestou o centro da teoria. Um texto literário é um produto **social**, feito por autores, editores, tipógrafos e leitores, e a "intenção final" é uma abstração. @mckenzie1999 alargou o argumento: a forma material também significa. A edição digital apareceu quando esta mudança já estava em curso e deu-lhe um meio para mostrar várias formas do texto sem escolher só uma.
    - tipo: teoria
      titulo: O documento, o texto e a edição
      md: |
        @pierazzo2015 organiza a teoria da edição digital em torno de uma distinção. O **documento** é o objeto físico com sinais; o **texto** é o que uma pessoa leitora constrói a partir de alguns desses sinais; a **edição** é um modelo que torna pública essa construção. Nenhum passo é automático: ver um traço como rasura ou como cedilha já é interpretar.

        A TEI permite registar as intervenções sem apagar o ponto de partida, através de pares:

        | Fenómeno | O que está na fonte | O que propõe quem edita |
        | --- | --- | --- |
        | abreviatura | \`<abbr>\` | \`<expan>\` |
        | erro aparente | \`<sic>\` | \`<corr>\` |
        | grafia antiga | \`<orig>\` | \`<reg>\` |

        O elemento \`<choice>\` junta as duas leituras. É uma posição teórica escrita em sintaxe: não há uma leitura e um aparato, há duas leituras com o mesmo estatuto.
    - tipo: metodo
      titulo: Transcrever em camadas
      md: |
        1. **Decide a profundidade.** Uma transcrição que regista cada quebra de linha e cada letra sobrescrita custa várias vezes mais do que uma transcrição de leitura.
        2. **Marca primeiro o que está no papel:** rasuras (\`del\`), acrescentos (\`add\`), lacunas (\`gap\`), passagens duvidosas (\`unclear\`).
        3. **Junta depois as interpretações,** com \`choice\`, e atribui-as (\`resp\`) com grau de certeza (\`cert\`).
        4. **Não corrijas em silêncio.** Toda a intervenção tem de ser reversível.
        5. **Regista a causa das lacunas:** rasgão, tinta desvanecida, censura.
        6. **Gera as versões** (diplomática, de leitura) a partir do mesmo ficheiro, por programa.
        7. **Revê com uma segunda pessoa** os casos marcados como duvidosos.
    - tipo: debate
      titulo: Até onde transcrever?
      md: |
        @pierazzo2011 pergunta quais são os limites de uma edição documental digital, quando deixa de haver limite de papel. A resposta não pode ser "tudo", porque o conjunto dos factos observáveis num documento é inesgotável. Propõe critérios: o objetivo da edição, as necessidades de quem a vai usar, a natureza do documento, os recursos disponíveis.

        Há uma objeção de fundo. Se a imagem do manuscrito está disponível ao lado, para quê reproduzir a disposição da página em código? A resposta é que a imagem mostra e a transcrição **afirma**: só a segunda pode ser procurada, contada e contestada.
    - tipo: caso
      titulo: Um livro que nunca existiu
      md: |
        O *Livro do Desassossego*, de Fernando Pessoa, é um conjunto de fragmentos deixados sem ordem definitiva. Cada edição impressa (Jacinto do Prado Coelho, Teresa Sobral Cunha, Richard Zenith, Jerónimo Pizarro) selecionou, ordenou e leu de outra maneira. O *Arquivo LdoD*, da Universidade de Coimbra, codificou os testemunhos e as quatro edições e permite compará-los ao nível do fragmento e da variante [@ldod].

        @portela2013 descrevem o modelo: além das camadas genética e crítica, há uma camada **virtual**, em que quem lê pode construir a sua própria seleção e ordem. A codificação tornou visível que "o livro" é resultado de decisões editoriais, e abriu essas decisões ao público.
    - tipo: tendencias
      titulo: Codificar o tempo da escrita
      md: |
        As edições genéticas procuram representar a **ordem** por que o texto foi escrito: primeiro esta palavra, depois o risco, depois a emenda à margem. A edição sinóptica do *Ulysses* dirigida por Hans Walter Gabler [@gabler1984], apoiada em computador nos anos 1980, foi um precedente célebre e muito discutido. A TEI integrou depois um módulo para a transcrição documental e para as etapas de revisão.

        Em paralelo, o reconhecimento automático de escrita manual passou a fornecer a primeira camada da transcrição. O trabalho editorial desloca-se para onde a máquina não sabe que está errada, e a marcação da incerteza (\`unclear\`, \`cert\`) ganha uma função nova: registar também a confiança do programa.
    codigo:
      titulo: Uma passagem com quatro camadas
      md: |
        Rasura e acrescento, abreviatura, grafia antiga e uma leitura incerta, com a responsabilidade de quem decidiu. Lê primeiro só o que está na fonte e depois só o que propõe quem editou.
      code: |
        <p xmlns="http://www.tei-c.org/ns/1.0">
          A escola
          <subst><del rend="riscado">fechou</del><add place="above">reabriu</add></subst>
          na semana
          <choice><abbr>prox.</abbr><expan resp="#ed1">próxima</expan></choice>
          ao
          <choice><orig>mez</orig><reg>mês</reg></choice>
          de
          <unclear reason="tinta desvanecida" cert="medium" resp="#ed2">Maio</unclear>
          e tenho trinta e
          <choice><sic>quarto</sic><corr resp="#ed1" cert="high">quatro</corr></choice>
          meninas<gap reason="rasgão" extent="2" unit="palavras"/>.
        </p>
    termos:
    - termo: Texto-base
      def: Testemunho escolhido como fundamento de uma edição [@greg1950].
    - termo: Aparato crítico
      def: Registo sistemático das variantes entre testemunhos e das decisões de quem edita.
    - termo: Edição diplomática
      def: Transcrição que reproduz o documento com o mínimo de intervenção.
    - termo: Edição genética
      def: Edição que representa o processo de escrita e não apenas o seu resultado.
    - termo: Edição sinóptica
      def: Edição que mostra em conjunto vários estados do texto.
    - termo: Lacuna
      def: Parte do texto que não se conserva ou não se lê, cuja extensão e causa se registam.
    seminario:
    - McGann dissolve a intenção final. Que critério sobra para escolher entre duas variantes numa edição de leitura?
    - O Arquivo LdoD permite edições feitas por leitores. Que responsabilidade editorial tem quem as faz?
    - Transcreve uma linha de manuscrito em três profundidades e calcula o tempo de cada uma. O que justifica a mais cara?
    leituras:
    - driscoll2016
  interrogar-xpath:
    seccoes:
    - tipo: historia
      titulo: Caminhos numa árvore
      md: |
        Com o XML veio a necessidade de apontar para partes de um documento. O XPath tornou-se recomendação do W3C em novembro de 1999 [@xpath1], partilhado por duas tecnologias que precisavam dele: uma para transformar documentos (XSLT) e outra para os ligar (XPointer). A sintaxe com barras lembra os caminhos de ficheiros, mas a ideia é mais rica: em cada passo pode andar-se em treze direções, os **eixos**, incluindo para cima e para os lados.

        A linguagem foi depois alargada com tipos, funções e sequências, e tornou-se a base do XQuery, que faz às coleções de XML o que o SQL faz às tabelas. Esta aplicação usa a versão 1.0, a que está nos navegadores.
    - tipo: teoria
      titulo: Um passo, três decisões
      md: |
        Cada passo de uma expressão tem três partes: **eixo**, **teste de nó** e **predicados**. Em \`//persName[@ref='#RT']/parent::salute\`, o primeiro passo desce até qualquer nome, filtra pelo atributo e sobe à saudação que o contém.

        Duas propriedades explicam a maioria das surpresas:

        - O resultado é um **conjunto de nós**, sem repetições, na ordem do documento. \`//name\` conta ocorrências e não pessoas.
        - O **contexto** muda a cada passo. \`//p[1]\` significa "todos os parágrafos que são o primeiro do seu pai" e não "o primeiro parágrafo do documento", que se escreve \`(//p)[1]\`.

        Também aqui há teoria dos custos. @gottlob2005 mostraram que os primeiros motores precisavam de tempo exponencial no tamanho da expressão para certas consultas simples, e que o problema se resolve em tempo polinomial com programação dinâmica.
    - tipo: metodo
      titulo: Interrogar uma edição
      md: |
        1. **Conhece o esquema:** que elementos usou este projeto, com que valores.
        2. **Começa pelo geral** (\`//persName\`) e restringe por etapas, contando em cada uma.
        3. **Distingue a menção da entidade.** Para pessoas diferentes, usa o identificador (\`@ref\`), e não o texto.
        4. **Procura também as ausências:** \`//persName[not(@ref)]\` lista nomes por identificar.
        5. **Escolhe a camada:** com \`choice\`, o texto junto (\`string(p)\`) contém as duas leituras coladas. Exclui uma delas.
        6. **Atenção ao espaço de nomes.** Um documento TEI declara o seu, e o motor não encontra \`p\` sem o prefixo \`tei:\`. Nesta secção omite-se o prefixo para facilitar a leitura; no laboratório tens de o escrever.
        7. **Verifica à mão** três resultados e três casos que deviam ter aparecido e não apareceram.
    - tipo: debate
      titulo: Consultar a marcação é consultar quem marcou
      md: |
        Uma contagem em XPath mede a codificação. Se a equipa marcou nomes na primeira metade do projeto com um critério e na segunda com outro, a curva das menções mostra a mudança de critério. As edições grandes têm quase sempre uma história deste tipo, que fica no \`revisionDesc\` ou se perde.

        @ciotti2016 levantam uma questão mais funda. A semântica dos elementos da TEI está em prosa, nas recomendações, e não é formal. Um programa sabe que há um \`persName\`, mas não sabe que uma pessoa pode ser remetente e que um remetente é humano. Propõem ligar a TEI a ontologias formais, de modo que certas inferências passem a ser possíveis. Os críticos lembram que muita da utilidade da TEI vem justamente de não obrigar a esse compromisso, e que @burnard2014 já a apresentava como um vocabulário para pessoas que se explicam umas às outras.
    - tipo: caso
      titulo: Contar sem repetir
      md: |
        Pergunta: quantas pessoas são mencionadas na carta de Amélia Sarmento? É uma contagem de ocorrências ou de entidades, distinção que a linguística de corpus trata com os termos *token* e *type* [@sinclair1991]. \`count(//persName)\` responde com o número de etiquetas, incluindo as do cabeçalho, onde remetente e destinatária voltam a aparecer. \`count(//body//persName)\` fica pelo corpo da carta e continua a contar duas vezes quem é nomeado duas vezes.

        Em XPath 1.0 não há função para valores distintos, e a solução clássica consiste em guardar só a primeira ocorrência de cada identificador: um nó conta se nenhum anterior tiver o mesmo \`@ref\`. O laboratório dá as três respostas: 7 etiquetas, 5 no corpo da carta e 5 pessoas. As duas últimas coincidem por acaso, porque ninguém é nomeado duas vezes no corpo. A diferença entre as três é a que separa menções, menções no texto e pessoas, três conceitos que a pergunta inicial misturava.
    - tipo: tendencias
      titulo: Da consulta ao serviço
      md: |
        As edições digitais mais recentes disponibilizam, além da página, uma forma de as interrogar: interfaces de programação que devolvem um parágrafo, uma variante ou uma lista de nomes a partir de um endereço estável. Quem lê passa a poder fazer perguntas que a equipa editorial não previu. O volume coletivo organizado por @bleier2018 discute a edição como **interface** e pergunta se é possível separar os dados do modo como se mostram.

        Os modelos de linguagem escrevem hoje expressões XPath a partir de uma descrição. Costumam errar no contexto e no espaço de nomes, dois pontos que não dão erro e devolvem zero resultados.
    codigo:
      titulo: Menções, menções no texto, pessoas
      md: |
        As expressões correm sobre a carta da lição. A terceira guarda só a primeira ocorrência de cada identificador; a última lista os nomes que alguém ainda tem de identificar.
      code: |
        count(//tei:persName)
        count(//tei:body//tei:persName)
        count(//tei:persName[not(@ref = preceding::tei:persName/@ref)])
        //tei:persName[not(@ref = preceding::tei:persName/@ref)]/@ref
        //tei:body//tei:persName[not(@ref)]
        //tei:choice/tei:abbr | //tei:choice/tei:expan
    termos:
    - termo: Eixo
      def: 'Direção de navegação na árvore a partir de um nó: filho, antepassado, irmão seguinte, entre outros.'
    - termo: Predicado (XPath)
      def: Condição entre parênteses retos que filtra os nós de um passo.
    - termo: Nó de contexto
      def: Nó a partir do qual um passo é avaliado.
    - termo: Espaço de nomes
      def: Identificador que distingue vocabulários com elementos do mesmo nome.
    - termo: XQuery
      def: Linguagem de interrogação de coleções XML que inclui o XPath.
    seminario:
    - Traduz uma consulta SQL da unidade anterior para XPath. Que perguntas se fazem melhor numa árvore do que numa tabela?
    - Como apurarias se a frequência de um elemento reflete a fonte ou uma mudança de critério da equipa?
    - A TEI deve ganhar uma semântica formal? Pesa o que se ganharia em consulta e o que se perderia em liberdade.
    leituras:
    - teip5
    - pierazzo2015
  do-documento-ao-corpus:
    seccoes:
    - tipo: historia
      titulo: Corpus, uma palavra com duas histórias
      md: |
        Na filologia, um *corpus* é um conjunto de textos definido por uma tradição: as inscrições latinas, a obra de um autor. Na linguística, passou a designar uma amostra da língua **construída com critérios** e legível por computador. O primeiro grande exemplo, o Corpus Brown, de 1964, reuniu um milhão de palavras de inglês escrito, em quinhentos excertos distribuídos por géneros.

        @sinclair1991 defendeu uma ideia mais radical: com textos suficientes, a língua mostra padrões que nenhuma intuição prevê, e a descrição deve partir deles. As edições de cartas ficam a meio: são filológicas na origem e, quando se juntam em grande número com a mesma marcação, passam a poder usar-se como corpora.
    - tipo: teoria
      titulo: Representar o quê?
      md: |
        @biber1993 fixou o vocabulário da representatividade. Antes de recolher, é preciso definir a **população** (que textos existem ou existiram) e o quadro de amostragem (de que lista se escolhem). Distingue ainda a representatividade **situacional**, que é a variedade de géneros e situações, da **linguística**, isto é, a presença suficiente dos fenómenos que se estudam.

        Num corpus de cartas antigas, a população é inacessível: conhecem-se as que se guardaram. @marquilhas2010 enfrenta o problema de modo exemplar ao tratar o motivo de conservação como variável, e não como defeito. Se as cartas de pessoas pobres sobrevivem quase só em processos judiciais, o corpus representa a escrita que interessou aos tribunais. Sabendo isso, pode ainda responder a muitas perguntas sobre a língua e a poucas sobre a frequência com que essas pessoas escreviam.
    - tipo: metodo
      titulo: Juntar documentos sem perder diferenças
      md: |
        1. **Escreve o critério de inclusão** e aplica-o também às cartas famosas.
        2. **Uniformiza os metadados mínimos** (língua, data, remetente, lugar) e valida que nenhum está vazio.
        3. **Partilha o cabeçalho comum** no \`teiCorpus\` e deixa em cada documento só o que é seu.
        4. **Dá um identificador estável** a cada carta.
        5. **Descreve o desequilíbrio:** quadro com número de cartas e de palavras por língua, década e remetente.
        6. **Normaliza as frequências** pelo tamanho de cada parte.
        7. **Verifica o peso de cada pessoa.** Se metade das palavras é de Amélia, os resultados falam de Amélia.
        8. **Publica uma versão com número,** porque os corpora crescem e as conclusões têm de poder ser repetidas.
    - tipo: debate
      titulo: Fiel ao texto ou útil à contagem?
      md: |
        O linguista quer palavras separadas, lematizadas e classificadas; a historiadora quer a página com as rasuras. Durante muito tempo fizeram-se dois ficheiros, que divergiam ao fim de algumas correções. @janssen2016 propõe uma plataforma em que a palavra é o elemento central e cada uma guarda, ao mesmo tempo, a forma transcrita, a expandida, a normalizada e a anotação linguística.

        A solução tem custos. O ficheiro cresce muito, a edição manual torna-se difícil e a noção de *palavra* tem de ser decidida para textos que não a separavam como nós. A alternativa é gerar a versão linguística por programa e aceitar que as correções se fazem sempre na origem.
    - tipo: caso
      titulo: O que é, afinal, uma edição digital?
      md: |
        @sahle2016 distingue a edição **digitalizada**, que é uma edição impressa passada para o ecrã, da edição **digital**, que segue um paradigma próprio e não pode ser impressa sem perda de informação ou de função. O critério é prático, e o catálogo que mantém há décadas [@sahlecat] aplica-o a centenas de projetos.

        Um pequeno corpus de quatro cartas com metadados completos já ilustra a diferença. Impresso, é um livrinho. Interrogado, responde a perguntas ("que cartas em francês falam de política?") que nenhum índice previu. O que define a edição como digital é este conjunto de operações, e não o suporte.
    - tipo: tendencias
      titulo: Corpora que se juntam e corpora que se corrigem
      md: |
        Há dois movimentos visíveis. O primeiro é a **agregação**: serviços que recolhem metadados de muitas edições, como os que juntam correspondências [@dumont2016], ou corpora parlamentares com esquema único [@parlamint]. O segundo é a edição como **processo**: versões públicas, histórico de alterações, correções propostas por leitores.

        A questão em aberto é a manutenção. Uma edição impressa não precisa de ninguém para continuar a existir; um corpus digital precisa de servidores, de atualizações e de alguém que responda. Muitos projetos preveem a construção e não preveem o décimo ano, em que já ninguém da equipa original responde ao correio.
    codigo:
      titulo: O retrato do corpus antes das perguntas
      md: |
        Antes de interrogar, descreve: quantas cartas, em que línguas, de quando a quando e quem pesa mais. A última expressão procura documentos com metadados em falta.
      code: |
        count(//tei:TEI)
        count(//tei:TEI[.//tei:language/@ident='fr'])
        //tei:TEI[.//tei:language/@ident='fr']//tei:correspAction[@type='sent']/tei:persName
        //tei:correspAction[@type='sent']/tei:date/@when
        count(//tei:TEI[.//tei:correspAction[@type='sent']/tei:persName/@ref='#AS'])
        //tei:TEI[not(.//tei:correspAction[@type='sent']/tei:date/@when)]/@xml:id
    termos:
    - termo: Corpus
      def: Conjunto de textos reunidos segundo critérios explícitos para servir de base a uma análise.
    - termo: Quadro de amostragem
      def: Lista ou descrição operacional da população, de onde se escolhem os textos [@biber1993].
    - termo: Representatividade
      def: Grau em que a variação da amostra abrange a da população.
    - termo: Lematização
      def: Associação de cada forma flexionada à forma que a representa no dicionário.
    - termo: Edição digital
      def: Edição guiada por um paradigma digital, que não se imprime sem perda de informação ou de função [@sahle2016].
    seminario:
    - Define a população de um corpus de cartas de emigrantes portugueses. Que parte dela é impossível de amostrar, e como o dirias num artigo?
    - Quantos dos critérios de Sahle cumpre uma coleção de PDF pesquisáveis?
    - Quem deve manter uma edição digital quando o financiamento acaba? Compara três soluções institucionais.
    leituras:
    - postscriptum
    - sahlecat
`;export{e as default};