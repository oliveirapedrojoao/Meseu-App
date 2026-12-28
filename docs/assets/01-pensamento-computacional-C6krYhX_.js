var e=`course: pensamento-computacional
lessons:
  o-que-e-programar:
    seccoes:
    - tipo: historia
      titulo: Da máquina universal ao gabinete de humanidades
      md: |
        A ideia de programa é anterior aos computadores eletrónicos. @turing1937 descreveu uma máquina abstrata que executa qualquer cálculo exprimível como uma lista finita de instruções, e mostrou que uma única máquina, a *universal*, pode simular todas as outras se receber a descrição delas como dados. É daqui que vem a distinção que usas sem reparar: a mesma máquina corre um inventário, um jogo ou uma análise, porque as instruções também são dados.

        As humanidades entraram cedo nesta história. Em 1949, o jesuíta Roberto Busa procurou a IBM para construir uma concordância da obra de Tomás de Aquino, projeto que ocupou cerca de trinta anos [@busa1980]. A narrativa do pioneiro solitário tem sido corrigida: @nyhan2022 reconstituiu, com arquivos e entrevistas, o trabalho das operadoras que perfuraram os cartões e cujos nomes ficaram fora das publicações. Programar, neste primeiro grande projeto, era uma organização social com hierarquias de género, e não apenas uma sequência de instruções.
    - tipo: teoria
      titulo: Um programa é um texto e é uma teoria
      md: |
        Há pelo menos três maneiras de responder à pergunta "o que é um programa?".

        - **Formal:** um programa denota uma função, isto é, uma correspondência entre entradas e saídas. Dois programas diferentes podem ser equivalentes.
        - **Comunicativa:** para @abelson1996, os programas escrevem-se para serem lidos por pessoas e só acessoriamente para serem executados por máquinas. @knuth1984 levou a ideia ao limite com a *programação literária*, em que o código nasce dentro de um ensaio que o explica. Os cadernos de código atuais são herdeiros diretos.
        - **Epistémica:** para @naur1985, o resultado principal de programar não é o código, mas a *teoria* que quem programa constrói sobre o problema: saber porque é que cada parte existe e como responderia a uma pergunta nova. Quando essa pessoa sai, o código fica e a teoria perde-se.

        A terceira perspetiva é a mais fértil para a investigação. Se programar é construir uma teoria, então escrever o programa que organiza 500 respostas a um inquérito obriga-te a decidir o que é uma resposta válida, uma categoria ou uma exceção. Essas decisões são metodológicas e pertencem ao artigo, não ao anexo técnico.
    - tipo: metodo
      titulo: Do enunciado à especificação
      md: |
        Entre a pergunta e o código há um passo que os manuais costumam saltar: a **especificação**. Uma especificação diz *o quê* sem dizer *como*. Podes escrevê-la com três componentes:

        1. **Pré-condições:** o que tem de ser verdade à entrada. "Recebe uma lista de respostas, cada uma com texto e identificador; o texto pode estar vazio."
        2. **Pós-condições:** o que tem de ser verdade à saída. "Cada resposta aparece exatamente uma vez, com uma categoria ou com a marca *por classificar*."
        3. **Invariantes:** o que nunca pode deixar de ser verdade. "O número total de respostas não muda."

        Os invariantes são a melhor defesa contra erros silenciosos, aqueles em que o programa corre até ao fim e devolve um resultado errado. Contar as linhas antes e depois de cada operação custa uma instrução e apanha uma parte considerável dos erros reais em análise de dados.
    - tipo: debate
      titulo: Toda a gente deve aprender a programar?
      md: |
        A tese da *literacia de código* compara a programação com a escrita: uma técnica de especialistas que se tornou condição de participação. @vee2017 leva a comparação a sério e tira dela uma conclusão menos confortável. A literacia nunca foi neutra, porque serviu também para classificar, excluir e governar, e a programação herda essas ambivalências.

        Do lado da engenharia, @ko2011 mostram que a maioria das pessoas que programam não são programadoras de profissão: escrevem fórmulas, *scripts* e macros para resolver problemas do seu próprio trabalho. Chamam-lhes *programadores utilizadores finais*. O risco característico é o excesso de confiança, porque o código que "funciona" raramente é testado. Uma investigadora de ciências sociais que programa está quase sempre nesta situação, e por isso precisa mais de hábitos de verificação do que de truques de linguagem.
    - tipo: caso
      titulo: O Index Thomisticus como projeto de dados
      md: |
        O Index Thomisticus tratou mais de dez milhões de palavras, contando com os autores relacionados [@busa1980]. Três decisões do projeto continuam atuais. A primeira foi **lematizar**: reunir as formas flexionadas sob uma entrada, o que exige interpretação e não pode ser mecanizado por completo. A segunda foi separar a **preparação do texto** (marcar, desambiguar, perfurar) do **cálculo**: a preparação consumiu a maior parte do esforço, proporção que quem trabalha com dados reconhece. A terceira foi a **divisão do trabalho**, em que as tarefas consideradas mecânicas foram atribuídas a mulheres jovens em formação e a sua contribuição intelectual ficou por reconhecer [@nyhan2022]. Quando planeares um projeto, faz as três perguntas: o que é interpretação, quanto custa preparar e quem aparece nos créditos.
    - tipo: tendencias
      titulo: Programar quando a máquina também escreve
      md: |
        Os modelos de linguagem escrevem código plausível a partir de descrições em linguagem natural. O relatório de @prather2023 sobre o ensino da computação documenta ganhos e riscos: os exercícios introdutórios são resolvidos pelos modelos com facilidade, e a competência que ganha peso é a de **especificar, ler e avaliar** código alheio.

        A distinção de @naur1985 ajuda a pensar nisto. Um modelo devolve texto de programa, mas não te devolve a teoria do problema. Se não souberes dizer porque é que cada passo existe e em que casos falha, não tens um método, tens um resultado. É uma linha de investigação aberta saber se a leitura crítica de código gerado chega para construir essa teoria, ou se ela só se constrói a escrever.
    termos:
    - termo: Programa
      def: Descrição finita de um processo, escrita numa linguagem com sintaxe e semântica definidas, que uma máquina pode executar.
    - termo: Máquina universal
      def: Máquina que simula qualquer outra a partir da descrição desta, dada como entrada [@turing1937]. É o fundamento do computador de programa armazenado.
    - termo: Especificação
      def: Descrição do que um programa deve garantir, sem dizer como o faz.
    - termo: Invariante
      def: Propriedade que se mantém verdadeira durante toda a execução e que se pode verificar.
    - termo: Erro silencioso
      def: Falha que não interrompe o programa nem produz mensagem, e que só se descobre por verificação dos resultados.
    - termo: Programação literária
      def: Prática de escrever código e explicação num único documento destinado a leitores humanos [@knuth1984].
    seminario:
    - Naur defende que o código não contém a teoria de quem o escreveu. Que documentos teria de deixar um projeto de investigação para que outra equipa a reconstruísse?
    - Compara a especificação de um programa com um livro de códigos de análise de conteúdo. O que têm em comum e onde deixam de se parecer?
    - O trabalho das operadoras de Busa foi classificado como mecânico. Que tarefas são hoje descritas assim nos projetos de dados, e com que consequências para os créditos?
    leituras:
    - mit60001
  pensar-como-programador:
    seccoes:
    - tipo: historia
      titulo: Uma expressão com três vidas
      md: |
        A expressão *computational thinking* aparece em @papert1980, que via o computador como um objeto com que se pensa: a criança que programa uma tartaruga gráfica explora a sua própria ideia de ângulo. O objetivo era aprender matemática e, mais do que isso, aprender a aprender.

        Vinte e seis anos depois, @wing2006 deu-lhe outro sentido, num texto curto que se tornou programa político-educativo: formular problemas e soluções de modo a que um agente de processamento de informação os possa executar seria uma competência de base, ao lado de ler, escrever e contar. A formulação fez carreira nos currículos escolares, onde passou a designar um conjunto de operações: decompor, reconhecer padrões, abstrair e desenhar algoritmos.

        @denning2019 situam as duas versões numa história mais longa. Muito antes dos computadores, astrónomos, contabilistas e engenheiros já organizavam cálculos em passos distribuídos por pessoas. O que mudou foi o agente que executa e, com ele, o grau de explicitação exigido.
    - tipo: teoria
      titulo: Abstração, conceito e indicador
      md: |
        Das quatro operações, a **abstração** é a que mais interessa às ciências humanas, porque toca num problema que elas já tinham. Abstrair é decidir o que se ignora. @sartori1970 chamou *escada da abstração* à relação entre a intensão de um conceito (os seus atributos) e a sua extensão (os casos a que se aplica): quanto mais atributos exiges, menos casos cabem. Subir a escada sem perder precisão é o ofício da comparação.

        @adcock2001 descrevem o caminho completo em quatro níveis:

        1. o **conceito de fundo**, com todos os significados em disputa;
        2. o **conceito sistematizado**, a definição que adotas;
        3. os **indicadores**, ou seja, as operações de medida;
        4. as **pontuações** de cada caso.

        Escrever código torna visível a passagem do nível 2 para o 3. "Falar de habitação" passa a ser "conter pelo menos uma destas palavras", e o que se perde nessa passagem é exatamente o que está em jogo na *validade de medida*. @moretti2013op faz a mesma viagem na teoria literária: ao tentar medir o "espaço da personagem", descobre que a operacionalização transforma o conceito e, por vezes, a teoria de que ele veio.
    - tipo: metodo
      titulo: Decompor sem perder a pergunta
      md: |
        Um protocolo de trabalho para passar da pergunta ao problema computável:

        1. **Escreve a pergunta** e sublinha os substantivos. Cada um é um candidato a dado ("inquiridos", "habitação").
        2. **Sublinha os verbos.** Cada um é um candidato a operação ("falam de").
        3. **Para cada par, escreve o conceito sistematizado** numa frase e o indicador noutra.
        4. **Procura o contraexemplo:** um caso que o indicador aceita e o conceito recusa, e o inverso. "A casa da democracia" contém *casa*; "pago um balúrdio ao senhorio" não contém *renda*.
        5. **Decide a granularidade:** a unidade de análise é a resposta, a frase ou a pessoa? Trocar de unidade a meio é a origem da *falácia ecológica*.
        6. **Deixa por escrito o que ficou de fora**, porque essa lista será a secção de limitações.

        Weintrop e colegas organizam práticas deste tipo em quatro famílias (dados, modelação e simulação, resolução de problemas e pensamento sistémico), o que ajuda a ver que a programação é só uma parte [@weintrop2016].
    - tipo: debate
      titulo: Expansionismo e armadilhas da abstração
      md: |
        O entusiasmo teve críticos dentro da própria computação. @denning2017 aponta três problemas: as definições são vagas, falta evidência de que a competência se transfira para outros domínios e a promessa de que serve a toda a gente é exagerada. A investigação em educação confirma, no mínimo, que a transferência não é automática e depende de ser ensinada como tal.

        A crítica mais útil para quem estuda pessoas é a de @selbst2019. Quando a unidade de abstração é o algoritmo, as relações sociais em que ele vai funcionar desaparecem do problema. Os autores enumeram cinco armadilhas, entre elas a do **enquadramento** (modelar só a parte técnica do sistema), a da **portabilidade** (levar uma solução para um contexto diferente) e a do **solucionismo** (não considerar que a melhor resposta pode não ser tecnológica). São boas perguntas para qualquer projeto, com ou sem aprendizagem automática.
    - tipo: caso
      titulo: Medir o espaço de uma personagem
      md: |
        @moretti2013op parte de uma noção de Alex Woloch, o *character-space*, para a qual não havia medida. Se o espaço de uma personagem no teatro for a quantidade de palavras que pronuncia, então pode contar-se. A contagem confirma em geral as intuições sobre protagonistas, mas também separa duas coisas que a noção de protagonista juntava: falar muito e estar ligado a muitas outras personagens. Em *Antígona*, por exemplo, quem fala mais não é quem dá o título à peça.

        O interesse do caso está no movimento de volta. A medida não substitui a interpretação: obriga a dividir um conceito que parecia uno e devolve à teoria uma pergunta que ela não tinha feito.
    - tipo: tendencias
      titulo: Do pensamento computacional ao pensamento com dados
      md: |
        O debate atual desloca-se em duas direções. A primeira é a integração disciplinar: em vez de ensinar pensamento computacional em abstrato, estudam-se as práticas computacionais próprias de cada área [@weintrop2016]. É a opção desta aplicação.

        A segunda nasce da aprendizagem automática. Na programação clássica, a pessoa escreve a regra; num modelo treinado, escolhe exemplos e um critério de sucesso, e a regra é inferida. @denning2019 discutem o que isto faz à definição corrente, que assume passos explícitos. Decompor e abstrair continuam necessários, mas a abstração decisiva passa a estar nos dados de treino e nos rótulos, onde é mais difícil vê-la.
    termos:
    - termo: Abstração
      def: Seleção deliberada dos aspetos de um fenómeno que contam para o problema, com omissão dos restantes.
    - termo: Operacionalização
      def: Definição de um conceito através das operações que o medem.
    - termo: Validade de medida
      def: Grau em que as pontuações refletem o conceito que se quer medir [@adcock2001].
    - termo: Escada da abstração
      def: Relação inversa entre o número de atributos de um conceito e o número de casos que abrange [@sartori1970].
    - termo: Falácia ecológica
      def: Inferir características de indivíduos a partir de relações observadas entre grupos.
    - termo: Armadilha da portabilidade
      def: Reutilizar um sistema num contexto social diferente daquele para que foi concebido [@selbst2019].
    seminario:
    - Escolhe um conceito da tua área e escreve os quatro níveis de Adcock e Collier. Em que passagem perdes mais?
    - Que evidência seria necessária para defender que aprender a programar melhora a capacidade de resolver problemas noutros domínios?
    - Discute um caso em que recusar a operacionalização seja a decisão metodologicamente correta.
    leituras:
    - mit60002
  algoritmos:
    seccoes:
    - tipo: historia
      titulo: Receitas, regras e cálculos
      md: |
        A palavra vem do nome latinizado de al-Khwarizmi, matemático de Bagdade do século IX, mas a prática é muito mais antiga: tabuinhas babilónicas descrevem procedimentos de cálculo passo a passo, e o método de Euclides para o maior divisor comum ainda se ensina [@chabert1999].

        @daston2022 recoloca os algoritmos numa história geral das regras. Durante séculos, uma regra foi sobretudo um **modelo** a imitar com discernimento, e as suas exceções faziam parte dela. A regra fina, explícita e rígida, que dispensa o juízo, só se torna dominante quando há um mundo suficientemente uniforme para a aplicar, e gente ou máquinas treinadas para não a interpretar. A divisão do cálculo em tarefas simples entregues a calculadores com pouca formação, no fim do século XVIII, antecede a máquina e prepara-a.
    - tipo: teoria
      titulo: O que tem de ter um algoritmo
      md: |
        @knuth1997 propõe cinco propriedades: **finitude** (termina), **definição** (cada passo é inequívoco), **entradas**, **saídas** e **eficácia** (cada passo é executável em tempo finito com meios básicos). Um protocolo de anonimização que diga "retirar informação sensível" falha a segunda: *sensível* não está definido.

        A definição continua em discussão. @hill2016 sublinha que um algoritmo é uma estrutura de controlo abstrata, dada de forma imperativa e com um fim, e distingue-o tanto do programa que o implementa como da função matemática que calcula. A distinção tem consequências práticas: o mesmo algoritmo de ordenação tem muitas implementações, e um erro na implementação não é um defeito do algoritmo.

        A segunda dimensão é o **custo**. Comparar cada nome de uma lista com todos os outros exige cerca de n²/2 comparações: para mil nomes são meio milhão, para um milhão são quinhentos mil milhões. A notação O(n²) resume esse crescimento e ignora as constantes. É o que decide se um método chega ao fim num corpus real.
    - tipo: metodo
      titulo: Escrever um protocolo executável
      md: |
        Um protocolo está pronto a programar quando duas pessoas o aplicam em separado e chegam ao mesmo resultado. Para lá chegar:

        1. **Enumera os casos** antes das regras: nomes, alcunhas, moradas, profissões raras, datas.
        2. **Ordena as regras.** Substituir "Porto" antes de "Vinho do Porto" e depois são algoritmos diferentes.
        3. **Define a regra residual:** o que acontece ao caso que nenhuma regra prevê. Sinalizar para revisão é quase sempre melhor do que adivinhar.
        4. **Decide se as substituições são consistentes.** Se "Amélia" for sempre \`P01\`, a rede de relações mantém-se analisável, mas também mais fácil de reidentificar.
        5. **Testa com casos difíceis** escolhidos de propósito, e não só com exemplos representativos.
        6. **Mede:** quantas entidades escaparam (falsos negativos) e quantas foram apagadas sem necessidade (falsos positivos).
    - tipo: debate
      titulo: Algoritmo técnico e algoritmo social
      md: |
        Nas ciências sociais, *algoritmo* designa muitas vezes outra coisa: o sistema que ordena um *feed*, atribui crédito ou distribui vagas. @seaver2017 propõe não corrigir esse uso. Os algoritmos, diz ele, não são objetos técnicos que depois têm efeitos na cultura: são *feitos* de práticas, por equipas que mudam regras todas as semanas, e estudam-se com etnografia.

        @kitchin2017 organiza o problema metodológico: estes sistemas são opacos, heterogéneos e mudam com o contexto. Enumera seis caminhos para os investigar, da leitura de código à engenharia inversa, da entrevista a quem programa ao estudo dos efeitos no mundo. A definição de Knuth e a de Seaver respondem a perguntas diferentes, e convém dizer qual delas se usa.
    - tipo: caso
      titulo: A matrícula do governador
      md: |
        Nos anos 1990, o estado do Massachusetts disponibilizou dados hospitalares de funcionários públicos sem nome nem morada. Latanya Sweeney cruzou-os com o caderno eleitoral, usando a data de nascimento, o sexo e o código postal, e identificou o registo do governador. O protocolo de anonimização fora cumprido e era insuficiente: tinha regras para os **identificadores diretos** e nenhuma para os **quase-identificadores**.

        A resposta formal foi o **k-anonimato** [@sweeney2002], desenvolvido a partir da sua tese [@sweeney2001]: cada combinação de quase-identificadores tem de ser partilhada por, pelo menos, *k* pessoas. É um bom exemplo de algoritmo de proteção porque transforma uma intenção (não identificar) numa propriedade que se pode verificar.
    - tipo: tendencias
      titulo: O fim da anonimização por supressão
      md: |
        @rocher2019 estimaram, com um modelo estatístico, a probabilidade de uma reidentificação estar correta mesmo quando os dados são uma amostra incompleta, e concluíram que quinze atributos demográficos bastariam para identificar corretamente quase toda a população dos Estados Unidos. O argumento "é só uma amostra" deixou de proteger.

        A investigação responde com garantias de outro tipo. A **privacidade diferencial** não promete que os dados sejam anónimos: limita o quanto o resultado de uma consulta pode depender de uma única pessoa. Para arquivos qualitativos, onde o próprio relato identifica, a resposta mais defensável continua a ser combinar pseudonimização, acesso controlado e acordo com os participantes.
    codigo:
      titulo: Verificar o k-anonimato de um ficheiro
      md: |
        O programa procura os grupos demasiado pequenos num inquérito fictício. Muda a lista de quase-identificadores e o valor de *k*, e observa quantas pessoas ficam expostas. Repara no custo: cada coluna que acrescentas parte os grupos e aproxima-os de 1.
      code: |
        import csv
        from collections import Counter

        QUASE_IDENTIFICADORES = ["regiao", "situacao", "idade"]
        K = 3

        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            pessoas = list(csv.DictReader(f))

        def expostas(colunas, k, agrupar_idade=False):
            """Devolve quantas pessoas estão em grupos com menos de k elementos."""
            def chave(p):
                valores = []
                for c in colunas:
                    v = p[c]
                    if c == "idade" and agrupar_idade:
                        v = f"{int(v) // 20 * 20}-{int(v) // 20 * 20 + 19}"  # generalizar
                    valores.append(v)
                return tuple(valores)
            grupos = Counter(chave(p) for p in pessoas)
            return sum(n for n in grupos.values() if n < k)

        print("Pessoas no ficheiro:", len(pessoas))
        for n in range(1, len(QUASE_IDENTIFICADORES) + 1):
            cols = QUASE_IDENTIFICADORES[:n]
            print(cols, "-> expostas com k =", K, ":", expostas(cols, K))
        print("Com a idade em intervalos de 20 anos:", expostas(QUASE_IDENTIFICADORES, K, agrupar_idade=True))
    termos:
    - termo: Algoritmo
      def: Procedimento finito, inequívoco e executável que transforma entradas em saídas [@knuth1997].
    - termo: Complexidade
      def: Crescimento do tempo ou da memória com o tamanho da entrada, expresso em notação O.
    - termo: Pseudocódigo
      def: Descrição de um algoritmo em linguagem quase natural, sem as exigências de sintaxe de uma linguagem.
    - termo: Quase-identificador
      def: Atributo que não identifica sozinho, mas identifica em combinação com outros (idade, código postal, profissão).
    - termo: k-anonimato
      def: Propriedade de um conjunto de dados em que cada combinação de quase-identificadores ocorre pelo menos *k* vezes [@sweeney2002].
    - termo: Pseudonimização
      def: Substituição de identificadores por códigos, reversível por quem tiver a chave. Pelo RGPD, os dados continuam a ser pessoais.
    seminario:
    - Daston distingue regras que pedem discernimento de regras que o dispensam. Em que ponto de um protocolo de codificação qualitativa colocas cada tipo?
    - O k-anonimato falha quando todas as pessoas do grupo partilham o mesmo valor sensível. Explica porquê e propõe uma condição adicional.
    - Desenha um estudo empírico de um algoritmo opaco (um motor de recomendação, por exemplo) usando dois dos caminhos enumerados por Kitchin.
    leituras:
    - mit6006
  variaveis:
    seccoes:
    - tipo: historia
      titulo: Do bit ao tipo de dados
      md: |
        Num computador, tudo são sequências de bits. O que faz de uma sequência um número, uma letra ou uma data é a interpretação que lhe dás, e a história das linguagens de programação é, em boa parte, a história de tornar essa interpretação explícita. O FORTRAN dos anos 1950 distinguia inteiros de reais pela primeira letra do nome da variável; nos anos 1970, os tipos passaram a servir para organizar programas e apanhar erros; @cardelli1985 deram-lhes a formulação teórica que ainda se usa, apresentando os tipos como uma proteção contra interpretações indevidas da informação.

        As ciências sociais fizeram um percurso paralelo. Em 1946, no meio de uma longa controvérsia sobre se as sensações se podem medir, @stevens1946 propôs que medir é atribuir números segundo uma regra, e classificou as regras em quatro escalas: nominal, ordinal, de intervalo e de razão.
    - tipo: teoria
      titulo: Dois sistemas de tipos que não coincidem
      md: |
        Um tipo de dados define os **valores possíveis** e as **operações permitidas**. Uma escala de medida define as **transformações que preservam o significado**. Parecem a mesma coisa e não são.

        | Variável | Tipo em Python | Escala | Operação legal na linguagem, mas sem sentido |
        | --- | --- | --- | --- |
        | Código postal | \`int\` | nominal | calcular a média |
        | Satisfação de 1 a 5 | \`int\` | ordinal | dizer que 4 é o dobro de 2 |
        | Ano de nascimento | \`int\` | intervalo | dizer que 1980 é maior em percentagem do que 1900 |
        | Rendimento | \`float\` | razão | nenhuma das anteriores |

        O Python tem tipagem **dinâmica** (o tipo pertence ao valor, não ao nome) e **forte** (não soma um texto com um número sem que lho peças). A documentação do *modelo de dados* descreve cada objeto por identidade, tipo e valor [@pydatamodel]. A linguagem impede a soma de "34" com 1. Não impede a média dos códigos postais: isso cabe-te a ti.
    - tipo: metodo
      titulo: Um dicionário de variáveis antes do código
      md: |
        Antes de carregar dados, escreve para cada variável:

        1. **nome** e pergunta de origem, com a formulação exata;
        2. **tipo** com que será lida e **escala** com que será analisada;
        3. **domínio:** valores admissíveis e unidade;
        4. **codificação da ausência**, distinguindo não respondeu, não sabe e não se aplica;
        5. **transformações** previstas (agrupar, arredondar, padronizar).

        Dois cuidados técnicos. Os números decimais são representados em base 2 com precisão finita, e por isso \`0.1 + 0.2\` não é exatamente \`0.3\`. @goldberg1991 explica porquê e o que fazer: comparar com tolerância, somar por ordem ou usar aritmética decimal quando há dinheiro. E a ausência não é um valor: ler "99" como idade ou "" como zero é um dos erros mais antigos da análise de inquéritos.
    - tipo: debate
      titulo: As escalas de Stevens são uma lei ou um conselho?
      md: |
        Durante décadas, manuais de estatística proibiram a média de escalas ordinais em nome de Stevens. @velleman1993 contestam a proibição: a escala não é uma propriedade fixa dos dados, depende da pergunta, e uma análise "proibida" pode revelar estrutura real. O número da camisola de um jogador é nominal, até alguém perguntar se os números baixos foram atribuídos primeiro.

        A discussão de fundo é sobre classificação. @bowker1999 mostram que as categorias incorporam decisões políticas e que, depois de instaladas em infraestruturas, deixam de se ver. O coletivo editado por @gitelman2013 ataca a expressão "dados em bruto": os dados são sempre obtidos com um propósito e num formato, e portanto já vêm interpretados. O tipo que escolhes para a variável *género* (booleano, texto livre, lista fechada) é uma dessas decisões.
    - tipo: caso
      titulo: Quando a variável só admite dois valores
      md: |
        @scheuerman2019 examinaram serviços comerciais de análise facial que devolvem o género como atributo com dois valores possíveis. Testaram-nos com fotografias de pessoas que se identificam de várias formas e verificaram duas coisas: o desempenho era pior para pessoas trans e as identidades não binárias eram, por construção, sempre mal classificadas. Nenhum aumento de dados de treino corrige este segundo problema, porque a resposta certa não pertence ao domínio da variável.

        A lição é geral. O domínio de uma variável é uma afirmação sobre o mundo, feita antes de haver dados. Todas as análises seguintes a herdam em silêncio.
    - tipo: tendencias
      titulo: A medida volta ao centro
      md: |
        @jacobs2021 trazem para a computação o vocabulário da teoria da medida das ciências sociais: um sistema que prevê "risco" ou "qualidade" está a medir um **construto não observável** através de um modelo, e muitos danos atribuídos ao algoritmo são desajustes entre construto e operacionalização. Perguntas clássicas, como a da validade de conteúdo ou de consequências, passam a fazer parte da engenharia.

        No sentido inverso, as linguagens dinâmicas adotam anotações de tipo verificáveis e bibliotecas que validam tabelas (domínios, unidades, ausências) antes da análise. A distância entre o dicionário de variáveis e o código está a diminuir, porque o primeiro pode ser escrito como o segundo.
    codigo:
      titulo: Arredondar é uma decisão
      md: |
        Três maneiras de somar as mesmas dez parcelas de dez cêntimos, e duas de arredondar o mesmo valor. O Python arredonda os empates para o algarismo par, para não introduzir um desvio sistemático em somas longas.
      code: |
        from decimal import Decimal, ROUND_HALF_UP
        from math import fsum, isclose

        parcelas = [0.10] * 10
        acumulado = 0
        for p in parcelas:
            acumulado += p
        print("Soma num ciclo: ", acumulado, "| é igual a 1?", acumulado == 1)
        print("Soma compensada:", fsum(parcelas))
        print("Em decimal:     ", sum(Decimal("0.10") for _ in range(10)))
        print("Com tolerância: ", isclose(acumulado, 1))

        # O empate resolve-se de duas maneiras
        for valor in ["0.5", "1.5", "2.5", "3.5"]:
            par = round(float(valor))
            comercial = Decimal(valor).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
            print(valor, "-> Python:", par, "| arredondamento comercial:", comercial)

        # O tipo permite a conta, a escala não lhe dá sentido
        codigos_postais = [4700, 1000, 3000]
        print("Média dos códigos postais:", sum(codigos_postais) / 3)
    termos:
    - termo: Tipagem dinâmica
      def: O tipo está associado ao valor em memória e é verificado durante a execução.
    - termo: Tipagem forte
      def: A linguagem recusa operações entre tipos incompatíveis em vez de os converter em silêncio.
    - termo: Escala ordinal
      def: Categorias com ordem, sem garantia de que as distâncias entre elas sejam iguais.
    - termo: Vírgula flutuante
      def: Representação aproximada dos números reais com um número fixo de algarismos binários [@goldberg1991].
    - termo: Construto
      def: Entidade teórica não observável (confiança, risco, bem-estar) que se infere a partir de indicadores.
    - termo: Domínio
      def: Conjunto de valores que uma variável pode tomar.
    seminario:
    - Velleman e Wilkinson aceitam a média de uma escala ordinal em certas condições. Quais, e como as justificarias num artigo?
    - Compara três formas de registar o género num inquérito e discute, para cada uma, o que ganha a análise e o que perde a pessoa inquirida.
    - Que verificações automáticas podem substituir a confiança no dicionário de variáveis, e que partes dele nunca são automatizáveis?
  condicoes-ciclos:
    seccoes:
    - tipo: historia
      titulo: Três peças bastam
      md: |
        Nos primeiros programas, a ordem de execução fazia-se com saltos: "vai para a linha 40". Ler um programa era seguir um novelo. @bohm1966 demonstraram que qualquer fluxo de controlo se pode escrever só com três peças: a **sequência**, a **seleção** (\`if\`) e a **repetição** (\`while\`). Dois anos depois, @dijkstra1968 publicou uma carta curta contra a instrução *go to*, com um argumento que é sobre pessoas: a nossa capacidade de imaginar processos que evoluem no tempo é fraca, e por isso o texto do programa deve corresponder tanto quanto possível ao desenrolar da execução.

        A indentação obrigatória do Python é uma consequência distante desta disputa. A forma visual do código mostra o que está dentro de quê.
    - tipo: teoria
      titulo: Classificar é uma ação
      md: |
        Uma cadeia de condições é um **sistema de classificação**, e a sociologia tem muito a dizer sobre eles. @desrosieres1998 mostra que as categorias estatísticas são *convenções de equivalência*: antes de contar, foi preciso acordar que coisas diferentes contam como iguais. "Desempregado" ou "arrendatário" são o resultado de negociações entre administrações, juristas e estatísticos.

        @hacking1999 acrescenta que as classificações de pessoas são **interativas**. Um quark não se comporta de maneira diferente por lhe chamarmos quark; uma pessoa classificada como "jovem em risco" pode mudar de comportamento, e com isso alterar a própria categoria. Um \`if\` sobre pessoas nunca descreve apenas.

        Do lado lógico, um bom sistema de classes é **exaustivo** (todo o caso cabe nalguma) e **mutuamente exclusivo** (nenhum cabe em duas). Numa cadeia \`if/elif/else\`, a exclusividade é garantida pela ordem e a exaustividade pelo \`else\`. É por isso que um \`else\` nunca deve atribuir uma categoria substantiva: deve apanhar o que não previste.
    - tipo: metodo
      titulo: Fronteiras, ausências e ordem
      md: |
        Três verificações resolvem a maioria dos erros de classificação:

        1. **Fronteiras.** Para cada corte, testa o valor imediatamente abaixo, o próprio e o imediatamente acima. "Entre 30 e 50" inclui o 50?
        2. **Ausências.** Em Python, uma comparação com um valor em falta pode dar erro ou dar falso. No segundo caso, quem não respondeu cai no \`else\` e fica classificado.
        3. **Ordem.** Numa cadeia de \`elif\`, a primeira condição verdadeira ganha. Se as condições se sobrepõem, a ordem é uma regra de prioridade e tem de estar escrita no protocolo.

        Para ciclos, usa o raciocínio por **invariante**: escreve numa frase o que é verdade no início de cada volta ("\`total\` é a soma dos casos já vistos"). Se a frase é verdadeira antes da primeira volta e cada volta a preserva, o resultado final está certo. Se não consegues escrever a frase, provavelmente o ciclo faz duas coisas e deve ser dividido.
    - tipo: debate
      titulo: O preço de cortar uma variável contínua
      md: |
        Transformar o rendimento em "baixo, médio, alto" torna a tabela legível e tem custos conhecidos. @altman2006 lembram que dividir uma variável em duas metades deita fora informação numa medida equivalente a perder cerca de um terço dos dados, trata como iguais pessoas muito diferentes e como diferentes pessoas quase iguais. @maccallum2002 mostram ainda que, com duas variáveis cortadas, podem surgir efeitos que não existem.

        Há boas razões para cortar: uma lei define um limiar, a relação tem mesmo um salto, a leitura do público exige grupos. O que não se sustenta é escolher os cortes **depois** de ver o resultado. @simmons2011 chamam a esta margem *graus de liberdade do investigador* e mostram por simulação que poucas escolhas deste tipo bastam para "provar" quase tudo.
    - tipo: caso
      titulo: Regras de elegibilidade escritas em código
      md: |
        @citron2008 analisou sistemas automáticos de prestações sociais em vários estados norte-americanos. No Colorado, a tradução das regras para código introduziu centenas de regras incorretas, com efeitos na elegibilidade de milhares de pessoas. Quem programou não violou a lei de propósito: teve de decidir casos que a lei deixava em aberto, e decidiu-os sem mandato, sem registo e sem recurso possível.

        Citron tira daqui um princípio: quando uma regra passa a código, o código passa a legislar. A garantia do direito ao processo exige por isso que as condições sejam publicadas, testadas com casos reais e contestáveis. É uma exigência que podes aplicar aos teus critérios de classificação.
    - tipo: tendencias
      titulo: Mostrar o multiverso
      md: |
        Em vez de defender um corte, a **análise multiverso** corre todas as combinações razoáveis de decisões e apresenta a distribuição dos resultados [@steegen2016]. Se a conclusão se mantém em quase todas, é robusta. Se depende de um corte em particular, isso passa a ser a conclusão.

        É um uso muito direto de ciclos: um ciclo exterior sobre as decisões e um interior sobre os casos. O laboratório abaixo faz uma versão mínima. A dificuldade que continua em aberto não é técnica: é decidir o que conta como "razoável", porque a escolha do conjunto de alternativas é, ela própria, uma decisão.
    codigo:
      titulo: Um multiverso de cortes
      md: |
        A pergunta é simples: quem tem rendimento baixo está menos satisfeito com a habitação? O que é "baixo" é que não é. O programa percorre vários cortes e mostra a diferença de satisfação média em cada um, com o tamanho dos grupos.
      code: |
        import csv

        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            pessoas = [p for p in csv.DictReader(f) if p["rendimento"] and p["satisfacao"]]

        def media(valores):
            return sum(valores) / len(valores)

        diferencas = []
        print("corte  n baixo  n alto  diferença (alto - baixo)")
        for corte in range(800, 1601, 100):
            baixo = [int(p["satisfacao"]) for p in pessoas if float(p["rendimento"]) < corte]
            alto = [int(p["satisfacao"]) for p in pessoas if float(p["rendimento"]) >= corte]
            if len(baixo) < 5 or len(alto) < 5:
                print(corte, " grupo demasiado pequeno")
                continue
            d = media(alto) - media(baixo)
            diferencas.append(d)
            print(corte, len(baixo), len(alto), round(d, 2), sep="\\t")

        print("Menor e maior diferença:", round(min(diferencas), 2), round(max(diferencas), 2))
    termos:
    - termo: Seleção
      def: Estrutura que escolhe um caminho conforme o valor de uma condição.
    - termo: Convenção de equivalência
      def: Acordo que permite tratar casos diferentes como iguais para os poder contar [@desrosieres1998].
    - termo: Classificação interativa
      def: Classificação que altera o comportamento de quem é classificado [@hacking1999].
    - termo: Dicotomização
      def: Redução de uma variável com muitos valores a duas categorias.
    - termo: Graus de liberdade do investigador
      def: Decisões de recolha e análise deixadas em aberto que podem ser ajustadas ao resultado [@simmons2011].
    - termo: Análise multiverso
      def: Repetição da análise em todas as combinações defensáveis de decisões [@steegen2016].
    seminario:
    - Escreve em pseudocódigo a regra de uma prestação social que conheças. Em que casos tiveste de decidir por conta própria?
    - A análise multiverso elimina a arbitrariedade ou apenas a desloca? Defende uma das posições.
    - Dá um exemplo de classificação interativa no teu campo e diz como a detetarias em dados recolhidos ao longo do tempo.
    leituras:
    - mit60001
  funcoes:
    seccoes:
    - tipo: historia
      titulo: Do cálculo lambda à biblioteca
      md: |
        A noção matemática de função como correspondência é antiga, mas a de função como **regra de cálculo** é dos anos 1930, quando Alonzo Church procurava, como Turing, delimitar o que é calculável. @mccarthy1960 transformou essa notação numa linguagem de programação, o LISP, em que tudo são funções aplicadas a listas, incluindo funções que se chamam a si próprias.

        Em paralelo, a prática de reutilizar sequências de instruções levou às bibliotecas de sub-rotinas dos primeiros computadores. A pergunta que faltava era *como dividir*. @parnas1972 comparou duas decomposições do mesmo programa e concluiu que a divisão intuitiva, um módulo por etapa do fluxograma, é pior. Cada módulo deve esconder uma **decisão que pode mudar**.
    - tipo: teoria
      titulo: Funções puras e transparência referencial
      md: |
        Uma função é **pura** quando o resultado depende só dos argumentos e a chamada não altera nada fora dela. Uma função pura pode ser trocada pelo seu valor sem mudar o programa, propriedade a que se chama *transparência referencial*. @hughes1989 argumenta que a grande vantagem do estilo funcional é a **modularidade**: funções pequenas que se combinam, incluindo funções que recebem funções.

        Para a investigação, a pureza tem uma tradução direta. O critério de codificação que depende da data de hoje, de uma variável global ou da ordem dos casos não é um critério: é um procedimento que ninguém consegue repetir. Se \`classificar(resposta)\` for pura, a mesma resposta recebe a mesma categoria hoje, daqui a um ano e noutro computador.

        A ocultação de informação de Parnas tem também a sua leitura: quem usa \`classificar\` não precisa de saber como funciona, mas tem de poder saber. É a diferença entre encapsular e obscurecer.
    - tipo: metodo
      titulo: Escrever funções de investigação
      md: |
        1. **Uma função, uma decisão.** Se a descrição precisa de um "e", são duas funções.
        2. **Contrato na docstring:** o que recebe, o que devolve, o que faz com casos em falta e de onde vem o critério, com referência.
        3. **Parâmetros em vez de constantes escondidas.** O corte de 1000 euros é um argumento com valor por omissão, e não um número a meio do código.
        4. **Testes com exemplos.** Três \`assert\` por função: um caso típico, um caso de fronteira e um caso que deve ser recusado.
        5. **Sem efeitos laterais** nas funções de cálculo. Ler ficheiros e escrever resultados ficam nas pontas do programa.

        Estas recomendações coincidem com as *práticas suficientemente boas* que @wilson2017 propõem para quem programa sem ser da área: dar nomes com significado, eliminar duplicação, fornecer dados de teste e tratar o código como parte do resultado.
    - tipo: debate
      titulo: Caixas-pretas
      md: |
        Para @latour1987, um facto científico estabilizado funciona como uma caixa-preta: entra uma coisa, sai outra, e ninguém volta a abri-la, a não ser que haja uma controvérsia. As funções importadas de uma biblioteca são caixas-pretas em sentido literal. Usar \`media()\` sem a abrir é razoável. Usar um classificador de sentimento da mesma maneira já não é.

        A questão é saber onde colocar a fronteira da confiança. A resposta prática é proporcional às consequências: quanto mais a conclusão depende de uma função, mais dela deves conhecer, testar e descrever. @merali2010 recolheu casos em que erros em código científico obrigaram a retirar artigos, e nota que muitos investigadores nunca receberam formação para o escrever.
    - tipo: caso
      titulo: A folha de cálculo que não tinha funções
      md: |
        Em 2010, um artigo de Reinhart e Rogoff associou níveis de dívida pública acima de 90% do PIB a crescimento económico muito mais baixo, e foi citado em debates sobre austeridade. @herndon2014 obtiveram a folha de cálculo original e encontraram três problemas: a exclusão de dados disponíveis de alguns países, uma ponderação pouco habitual e uma fórmula que deixava cinco países de fora, porque o intervalo selecionado acabava cedo de mais. Corrigidos, a média de crescimento dos países muito endividados passou de cerca de −0,1% para 2,2%.

        O erro do intervalo é típico de ferramentas em que a operação é copiada célula a célula. Uma função aplicada a uma lista inteira não elimina os erros, mas põe a regra num só lugar, onde se pode ler, testar e discutir. O caso mostra também o valor da partilha: o problema só foi encontrado porque o ficheiro foi cedido.
    - tipo: tendencias
      titulo: O código corre noutra máquina?
      md: |
        @trisovic2022 executaram de novo mais de nove mil ficheiros de código em R depositados no repositório Dataverse, da Universidade de Harvard. Na primeira tentativa, cerca de três quartos falharam; depois de uma limpeza automática, a percentagem de falhas desceu para um pouco mais de metade. As causas mais comuns eram banais: caminhos de ficheiros da máquina de origem e bibliotecas em falta.

        As revistas respondem com verificação antes da publicação, e a engenharia com ambientes que se podem congelar. Nas ciências humanas, o passo seguinte é cultural: aceitar que uma função documentada é uma contribuição citável, com autoria e versão.
    termos:
    - termo: Função pura
      def: Função cujo resultado depende apenas dos argumentos e que não produz efeitos exteriores.
    - termo: Transparência referencial
      def: Possibilidade de substituir uma chamada pelo seu resultado sem alterar o programa.
    - termo: Ocultação de informação
      def: Princípio de decompor um sistema em módulos que escondem decisões suscetíveis de mudar [@parnas1972].
    - termo: Efeito lateral
      def: Alteração do estado exterior a uma função (ficheiro, variável global, ecrã).
    - termo: Docstring
      def: Texto no início de uma função que descreve o seu contrato e fica acessível com \`help()\`.
    - termo: Teste unitário
      def: Verificação automática do comportamento de uma unidade pequena de código.
    seminario:
    - Que decisões do teu projeto são suscetíveis de mudar? Propõe uma decomposição que esconda cada uma no seu módulo.
    - Em que condições é legítimo usar uma função que não compreendes? Formula um critério e testa-o com um classificador de sentimento.
    - O caso Reinhart–Rogoff foi um erro de software, de método ou de publicação? Que prática o teria apanhado mais cedo?
    leituras:
    - missingsemester
  estruturas-dados:
    seccoes:
    - tipo: historia
      titulo: Antes da base de dados, a ficha
      md: |
        A ideia de guardar cada unidade de informação num suporte móvel e ordenável tem uma história longa. @krajewski2011 segue-a desde as tiras de papel de Conrad Gessner, no século XVI, até aos ficheiros das bibliotecas e à racionalização dos escritórios no início do século XX, e chama aos catálogos *máquinas de papel*: endereçam, armazenam e processam. Quem investigava com fichas já praticava a separação entre registo e ordem.

        A computação formalizou a intuição. @wirth1976 resumiu-a no título de um livro que fez escola: algoritmos mais estruturas de dados igual a programas. Escolher como representar os dados decide que algoritmos são simples e quais são penosos. Em 1970, @codd1970 propusera que a organização lógica dos dados fosse independente da forma como estão guardados, princípio que dá origem às bases de dados relacionais.
    - tipo: teoria
      titulo: Três formas elementares e o que supõem
      md: |
        Quase todos os dados de investigação são representados por uma destas formas:

        - **Tabela:** entidades do mesmo tipo com os mesmos atributos. Supõe regularidade: todas as cartas têm data, mesmo que desconhecida.
        - **Árvore:** partes dentro de partes, como um fundo de arquivo, um documento TEI ou um ficheiro JSON [@rfc8259]. Supõe que cada parte pertence a um só todo.
        - **Grafo:** coisas ligadas a coisas, sem centro nem topo. Não supõe quase nada e, por isso, verifica menos.

        @flanders2019 insistem em que modelar dados nas humanidades é modelar também uma interpretação: escolher a árvore para um texto é afirmar que as suas divisões encaixam umas nas outras, o que falha quando uma fala atravessa dois versos. A estrutura exprime uma **ontologia** no sentido filosófico: que coisas há e como se relacionam.

        Em termos de custo, procurar um elemento numa lista exige percorrê-la, enquanto um dicionário o encontra num tempo que quase não depende do tamanho. Para cruzar mil cartas com dez mil pessoas, a diferença é entre dez milhões de comparações e mil consultas.
    - tipo: metodo
      titulo: Modelar um catálogo de cartas
      md: |
        1. **Lista as entidades:** carta, pessoa, lugar, instituição.
        2. **Atribui identificadores** que não dependam do conteúdo. O nome não serve: há homónimos e há pessoas com três grafias.
        3. **Distingue atributo de relação.** A data é um atributo da carta; o remetente é uma relação com uma pessoa.
        4. **Regista a incerteza como dado.** Uma data provável precisa de três campos: valor mais antigo, valor mais recente e a justificação.
        5. **Guarda a forma da fonte** ao lado da forma normalizada ("Lxª" e "Lisboa").
        6. **Escolhe a forma de troca.** CSV para tabelas, JSON quando há listas dentro de registos. Ambos são texto e sobrevivem ao software.

        Um teste rápido: formula cinco perguntas de investigação e verifica se cada uma se responde com a estrutura que desenhaste. Se alguma exigir abrir o texto livre, falta uma entidade ou um campo.
    - tipo: debate
      titulo: Os dados são sempre locais
      md: |
        @loukissas2019 propõe trocar a palavra *dataset* pela expressão *data setting*: não há dados sem o lugar onde foram feitos, com as suas práticas, instrumentos e pessoas. Num dos seus casos, os registos de uma coleção de plantas só se compreendem a partir da história da instituição que os produziu. Uma lista de dicionários muito limpa é, muitas vezes, uma lista a que tiraram o contexto.

        Há também uma crítica pragmática. Modelos muito finos custam caro a preencher, e um campo que fica vazio em 80% dos registos produz estatísticas enganadoras. O equilíbrio encontra-se com um projeto-piloto: descreve vinte cartas, muda o modelo, e só depois avança para as restantes duas mil.
    - tipo: caso
      titulo: A República das Letras em registos
      md: |
        O projeto *Mapping the Republic of Letters*, de Stanford, reuniu metadados de correspondências de figuras como Voltaire, Locke e Franklin para estudar as redes intelectuais dos séculos XVII e XVIII. No balanço, @edelstein2017 contam que as visualizações serviram menos para provar do que para levantar perguntas, e que o maior problema foi a **incompletude desigual**: as cartas que se conservam e se editam não são uma amostra das que se escreveram.

        Em paralelo, a rede europeia coordenada a partir de Oxford construiu um catálogo coletivo de cartas [@emlo] e discutiu durante anos o modelo mínimo comum: o que é uma carta, quem conta como remetente quando assinam dois, como datar com dois calendários em uso [@hotson2019]. A leitura das duas experiências mostra que o acordo sobre a estrutura é ele próprio um resultado de investigação.
    - tipo: tendencias
      titulo: Dados como publicação
      md: |
        As revistas de dados e os princípios FAIR levaram as estruturas a sair do disco de quem investiga. O trabalho recente concentra-se em três frentes: **esquemas partilhados** que permitem juntar catálogos de instituições diferentes [@hotson2019]; **representação explícita da incerteza e da discordância**, em vez de um único valor "correto"; e **documentação das condições de produção**, na linha de @loukissas2019. A terceira é a menos resolvida, porque os formatos de troca foram pensados para valores e não para circunstâncias.
    termos:
    - termo: Estrutura de dados
      def: Forma de organizar valores que determina que operações são simples e quanto custam.
    - termo: Tabela de dispersão (hash)
      def: Estrutura por trás do dicionário do Python; localiza um valor a partir da chave sem percorrer os restantes.
    - termo: Identificador persistente
      def: Código estável que designa uma entidade, independentemente do nome ou da localização.
    - termo: Serialização
      def: Conversão de uma estrutura em texto ou bytes para guardar ou transmitir, por exemplo em JSON [@rfc8259].
    - termo: Independência dos dados
      def: Separação entre a organização lógica e o armazenamento físico [@codd1970].
    - termo: Modelo de dados
      def: Especificação das entidades, atributos e relações que um conjunto de dados pode exprimir.
    seminario:
    - Representa a mesma carta como linha de tabela, como árvore e como grafo. Que perguntas ficam mais fáceis e que informação se perde em cada forma?
    - Como registarias uma atribuição de autoria em disputa entre duas especialistas, sem escolher uma delas?
    - Em que é que o ficheiro de fichas em papel era superior a uma base de dados?
  resolucao-problemas:
    seccoes:
    - tipo: historia
      titulo: A arte de resolver, dos gregos ao depurador
      md: |
        @polya1945 sistematizou a **heurística**, estudo dos meios de descobrir soluções: compreender o problema, conceber um plano, executá-lo e olhar para trás. O livro foi escrito para professores de matemática e tornou-se leitura corrente na informática, onde a quarta fase ganhou nome próprio, *revisão*.

        As ciências sociais qualitativas construíram uma heurística sua. @glaser1967 propuseram que as categorias emergissem dos dados por comparação constante, em ciclos de codificação e escrita, contra a ideia de partir sempre de hipóteses. As duas tradições partilham um traço: descrevem um **processo iterativo**, em que a formulação do problema muda à medida que se trabalha nele. Um primeiro código que falha faz parte do método.
    - tipo: teoria
      titulo: Quatro princípios para texto como dados
      md: |
        @grimmer2013 resumem a posição mais aceite sobre análise automática de texto em quatro princípios:

        1. todos os modelos quantitativos da linguagem estão errados, mas alguns são úteis;
        2. os métodos automáticos **amplificam** a leitura humana, não a substituem;
        3. não há um método globalmente melhor;
        4. **valida, valida, valida.**

        O quarto pede precisão. Validar um codificador automático não é ver se os resultados "fazem sentido", porque quase tudo faz sentido a quem procura. É comparar com uma referência construída de forma independente e, para isso, @krippendorff2018 exige que os dados humanos sejam **fiáveis** antes de servirem de medida: se duas pessoas não concordam entre si, não há padrão com que avaliar a máquina.
    - tipo: metodo
      titulo: Um ciclo completo de codificação assistida
      md: |
        1. **Lê uma amostra** e escreve um livro de códigos com definição, critério de inclusão, critério de exclusão e exemplo.
        2. **Duas pessoas codificam** os mesmos 100 casos, sem falar. Mede a concordância corrigida do acaso.
        3. **Resolve as divergências** alterando as definições, não os casos. Repete até estabilizar.
        4. **Separa um conjunto de validação** que não voltas a ver enquanto desenvolves.
        5. **Escreve o codificador** (palavras-chave, regras ou modelo) usando só os casos restantes.
        6. **Avalia** no conjunto de validação, com precisão e cobertura por categoria.
        7. **Analisa os erros**, lendo-os um a um. Agrupam-se quase sempre em dois ou três tipos.

        Quando algo não corre, aplica o método científico ao próprio código: observa a falha, formula uma hipótese sobre a causa, desenha uma experiência que a possa refutar (reduzir o caso ao mínimo que ainda falha) e só então altera. Mudar várias coisas ao mesmo tempo destrói a informação.
    - tipo: debate
      titulo: Emergência ou dedução?
      md: |
        As tradições qualitativa e computacional discordam sobre a origem das categorias. O dicionário de palavras-chave é dedutivo: já sabes o que procuras. O agrupamento automático é indutivo, mas induz padrões de palavras, que podem não ser categorias sociais.

        @nelson2020 propõe uma articulação em três etapas, a *teoria fundamentada computacional*. Primeiro, a deteção automática de padrões sugere categorias que a leitura não veria. Depois, a leitura aprofundada, guiada pelos textos mais característicos, reinterpreta-as. Por fim, a confirmação verifica se os padrões se mantêm fora dos textos que os sugeriram. A ordem é o contributo: o computador entra para desarrumar os hábitos de leitura e não para os certificar.
    - tipo: caso
      titulo: Três etapas na história do movimento de mulheres
      md: |
        O exemplo com que @nelson2020 desenvolve o método são documentos de organizações de mulheres de Chicago e Nova Iorque, da primeira e da segunda vagas do feminismo norte-americano. A deteção de padrões separou os textos por **lugar** mais do que por época, resultado que a historiografia por vagas não previa. A leitura aprofundada interpretou a diferença como duas lógicas políticas persistentes, uma mais ligada a instituições e a outra a experiências individuais. A terceira etapa testou essa interpretação com medidas novas.

        O caso é instrutivo porque a máquina não respondeu à pergunta inicial. Fez aparecer uma variável que ninguém tinha pedido.
    - tipo: tendencias
      titulo: Codificar com modelos de linguagem
      md: |
        @gilardi2023 compararam o ChatGPT com trabalhadores de plataformas em tarefas de anotação de *tweets* e notícias e encontraram maior exatidão a uma fração do custo. O resultado foi recebido com entusiasmo e com reservas. @reiss2023 mostra que pequenas alterações na formulação do pedido, ou a simples repetição, mudam as classificações, e desaconselha o uso sem validação. Num estudo mais amplo, com dezenas de tarefas, @ziems2024 concluem que os modelos não superam sistemas afinados para tarefas de classificação específicas, mas atingem níveis razoáveis de concordância com pessoas.

        A síntese prática é conservadora: um modelo de linguagem é mais um codificador, que passa pelas mesmas sete etapas que os outros e cuja versão, instrução e data têm de ficar registadas.
    termos:
    - termo: Heurística
      def: Estratégia de procura que aumenta a probabilidade de encontrar uma solução sem a garantir [@polya1945].
    - termo: Livro de códigos
      def: Documento com as categorias, as definições, os critérios e os exemplos de uma codificação.
    - termo: Conjunto de validação
      def: Casos reservados para avaliar um procedimento e que não participaram no seu desenvolvimento.
    - termo: Comparação constante
      def: Confronto sistemático de cada novo caso com os anteriores e com as categorias em formação [@glaser1967].
    - termo: Precisão e cobertura
      def: Proporção de casos assinalados que estão certos e proporção de casos certos que foram assinalados.
    - termo: Exemplo mínimo reprodutível
      def: A menor porção de código e dados que ainda reproduz uma falha.
    seminario:
    - Aplica as quatro fases de Pólya a um problema de investigação teu. Em que fase costumas parar cedo de mais?
    - Um modelo de linguagem concorda com a codificação humana em 85% dos casos e a concordância entre duas pessoas é de 80%. Que conclusões são legítimas?
    - Discute se a terceira etapa de Nelson confirma uma interpretação ou apenas a operacionaliza de outra maneira.
    leituras:
    - salganik2018
`;export{e as default};