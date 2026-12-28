var e=`course: sql-arquivos
lessons:
  do-arquivo-a-tabela:
    seccoes:
    - tipo: historia
      titulo: Da prosopografia em fichas ao modelo relacional
      md: |
        Quando @codd1970 propôs que os dados se organizassem em relações, o problema era industrial: nos sistemas da época, mudar a forma de guardar os dados obrigava a reescrever os programas. A solução separou a organização lógica do armazenamento. Seis anos depois, @chen1976 deu-lhe um vocabulário de modelação mais próximo do senso comum (entidades, relações, atributos), com o diagrama que ainda se desenha nos quadros.

        Os historiadores adotaram as bases de dados cedo, sobretudo para **prosopografia**, o estudo de grupos através das biografias dos seus membros. @harvey1996 escreveram um manual inteiro sobre a tensão que daí nasce: o modelo relacional pede regularidade e as fontes não a têm. @bradley2005 contam a saída encontrada no King's College de Londres: deixar de registar pessoas e passar a registar **afirmações** sobre pessoas.
    - tipo: teoria
      titulo: Relações, chaves e o que uma tabela afirma
      md: |
        Uma relação, no sentido de Codd, é um conjunto de tuplos: sem ordem e sem repetições. Cada linha é uma proposição verdadeira ("existe uma carta 12, de Rosa Teixeira para Amélia Sarmento, com a data de 18 de janeiro de 1906"). Uma tabela é, portanto, uma lista de afirmações com a mesma forma.

        A **normalização** evita que a mesma afirmação esteja escrita em dois sítios. Se a cidade de nascimento de Rosa constar de cada carta, basta corrigir uma e a base passa a contradizer-se. A regra prática resume-se assim: cada atributo depende da chave, da chave inteira e de nada mais do que a chave.

        O modelo entidade-relação obriga também a decidir o que é entidade. "Assunto" é um atributo de texto ou uma tabela com hierarquia própria? @ramsay2004 lembra que estas decisões constituem uma ontologia do domínio, e que é por isso que a construção de uma base de dados pode ser trabalho intelectual de pleno direito.
    - tipo: metodo
      titulo: Modelar a partir da fonte
      md: |
        1. **Transcreve vinte fichas** sem modelo, em texto livre.
        2. **Sublinha o que se repete** e nomeia as entidades.
        3. **Desenha as relações** com a sua cardinalidade. Uma carta pode ter dois remetentes? Se sim, é uma relação de muitos para muitos e pede uma tabela intermédia.
        4. **Separa três camadas:** o que a fonte diz, o que normalizaste e o que inferiste. No modelo de *factoides*, cada linha é uma afirmação ("a fonte F diz que P foi professor em 1891"), com a referência da fonte e a responsabilidade de quem registou [@pasin2015].
        5. **Escolhe chaves artificiais** e nunca reutilizes uma chave apagada.
        6. **Declara restrições:** \`NOT NULL\`, \`UNIQUE\`, chaves estrangeiras. São hipóteses sobre os dados que a máquina verifica por ti.
        7. **Escreve as perguntas em SQL** antes de carregar o resto do arquivo.
    - tipo: debate
      titulo: Orientado para a fonte ou para o método?
      md: |
        Nos anos 1980 e 1990 opuseram-se duas escolas. A primeira queria reproduzir a fonte com a máxima fidelidade, incluindo contradições e grafias, e construiu para isso programas próprios. A segunda preparava os dados para um método (em geral estatístico) e aceitava perder detalhe. @harvey1996 defendem um compromisso em duas etapas: uma base fiel, da qual se derivam tabelas de análise.

        O modelo de factoides desloca a questão. Não pergunta "quando nasceu esta pessoa?", mas "que fontes dizem o quê sobre o seu nascimento?". Ganha honestidade e paga em complexidade: a pergunta mais simples passa a exigir uma regra para escolher entre afirmações, que alguém tem de escrever.
    - tipo: caso
      titulo: Uma base de dados sobre o indizível
      md: |
        A base de dados do tráfico transatlântico de escravizados reúne informação de cerca de 36 mil viagens [@slavevoyages] e mudou o conhecimento sobre a dimensão, as rotas e a mortalidade do tráfico, incluindo o peso da navegação portuguesa e brasileira [@eltis2008]. A unidade é a **viagem**, porque é o que os registos comerciais documentam.

        @johnson2018 mostra o preço desse desenho. As pessoas aparecem como quantidades embarcadas e desembarcadas, tal como nos livros dos traficantes, e o modelo prolonga essa contabilidade se não for acompanhado de outra coisa. O projeto respondeu ao problema com bases complementares de nomes de pessoas africanas. A escolha da entidade principal foi uma decisão técnica com consequências historiográficas.
    - tipo: tendencias
      titulo: Bases que se ligam a outras bases
      md: |
        A tendência mais clara é a passagem de bases isoladas a dados **ligados**, em que pessoas e lugares recebem identificadores partilhados com bibliotecas e enciclopédias. @pasin2015 traduzem os factoides para ontologias formais e mostram o que se ganha: uma pergunta pode atravessar projetos.

        @quamen2016 lembram o outro lado, numa introdução pensada para quem faz o seu primeiro projeto. A base relacional continua a ser a melhor escolha para a maioria dos casos, porque obriga a decidir cedo. O formato mais flexível não evita as decisões, adia-as para quem vier interrogar os dados.
    codigo:
      titulo: Normalizar e registar afirmações
      md: |
        Cria duas tabelas à maneira dos factoides: as fontes discordam sobre o ano de nascimento de Rosa Teixeira, e a consulta mostra o desacordo em vez de o esconder. Experimenta inserir uma afirmação sem fonte e lê o erro.
      code: |
        CREATE TABLE fontes (id INTEGER PRIMARY KEY, cota TEXT NOT NULL UNIQUE, tipo TEXT);
        CREATE TABLE afirmacoes (
          id INTEGER PRIMARY KEY,
          pessoa_id INTEGER NOT NULL REFERENCES pessoas(id),
          propriedade TEXT NOT NULL,
          valor TEXT NOT NULL,
          fonte_id INTEGER NOT NULL REFERENCES fontes(id),
          registado_por TEXT NOT NULL
        );
        INSERT INTO fontes VALUES (1, 'PT/BAT/1862/114', 'registo de batismo'), (2, 'PT/IMP/1931/07', 'necrologia');
        INSERT INTO afirmacoes VALUES
          (1, 3, 'nascimento', '1862', 1, 'AB'),
          (2, 3, 'nascimento', '1865', 2, 'AB'),
          (3, 3, 'profissão', 'Escritora', 2, 'CD');

        -- O que dizem as fontes, e quantas versões há?
        SELECT p.nome, a.propriedade,
               COUNT(DISTINCT a.valor) AS versoes,
               GROUP_CONCAT(a.valor || ' (' || f.tipo || ')', '; ') AS testemunhos
        FROM afirmacoes a
        JOIN pessoas p ON p.id = a.pessoa_id
        JOIN fontes f ON f.id = a.fonte_id
        GROUP BY p.nome, a.propriedade
        ORDER BY versoes DESC;
    termos:
    - termo: Relação
      def: No modelo de Codd, conjunto de tuplos com os mesmos atributos; corresponde a uma tabela sem linhas repetidas.
    - termo: Normalização
      def: Decomposição das tabelas para que cada facto esteja registado uma só vez.
    - termo: Chave estrangeira
      def: Coluna que só admite valores existentes na chave de outra tabela.
    - termo: Cardinalidade
      def: Número de ocorrências de uma entidade que se podem associar a outra (um para muitos, muitos para muitos).
    - termo: Prosopografia
      def: Estudo coletivo das biografias de um grupo definido de pessoas.
    - termo: Factoide
      def: Afirmação de uma fonte sobre uma pessoa, registada como tal e não como facto [@pasin2015].
    seminario:
    - Desenha o modelo de um arquivo epistolar em que uma carta possa ter vários remetentes, várias cópias e datas em disputa. Quantas tabelas são inevitáveis?
    - A unidade "viagem" veio das fontes dos traficantes. Que unidade alternativa proporias e que documentação permitiria preenchê-la?
    - Em que situação preferirias uma folha de cálculo a uma base relacional, depois de tudo isto?
    leituras:
    - cmu15445
  filtrar-ordenar:
    seccoes:
    - tipo: historia
      titulo: Uma linguagem para quem não programa
      md: |
        O SQL foi desenhado na IBM, em meados dos anos 1970, por Donald Chamberlin e Raymond Boyce, com o nome SEQUEL [@chamberlin1974]. O público que os autores tinham em mente eram profissionais sem formação em programação, como contabilistas, engenheiros ou urbanistas, que queriam fazer perguntas aos dados sem escrever um programa. Décadas depois, @chamberlin2012 reconhece que a linguagem acabou por ser usada sobretudo por quem programa e por programas que geram consultas.

        A opção por uma linguagem **declarativa** foi decisiva: dizes que linhas queres, e o sistema decide como as encontrar. É por isso que consultas dos anos 1980 ainda funcionam, e mais depressa, em máquinas que então não existiam.
    - tipo: teoria
      titulo: Lógica de três valores
      md: |
        Filtrar é avaliar uma proposição para cada linha. O problema começa quando um valor falta. @codd1979 propôs tratar a ausência com uma terceira hipótese, além de verdadeiro e falso: **desconhecido**. É o que o SQL faz com o \`NULL\`, e três consequências apanham quase toda a gente:

        - \`data = NULL\` nunca é verdadeiro, nem quando a data falta. Usa-se \`data IS NULL\`.
        - \`lingua <> 'fr'\` **não** devolve as cartas sem língua registada, porque a comparação dá *desconhecido*.
        - Uma pessoa pode desaparecer dos dois lados de uma partição: não está entre as cartas em francês nem entre as que não são em francês.

        Num arquivo, a ausência tem muitos significados: não consta, está ilegível, não foi lida, não se aplica. O \`NULL\` confunde-os todos. Se a distinção interessa à investigação, precisa de uma coluna própria.
    - tipo: metodo
      titulo: Escrever filtros auditáveis
      md: |
        1. **Conta antes de filtrar** e depois, e confirma que as partes somam o todo, com os nulos à vista.
        2. **Usa intervalos fechados para datas** em texto ISO. \`data < '1900-01-01'\` funciona porque a ordem alfabética coincide com a cronológica no formato \`AAAA-MM-DD\`, e falha com "12-05-1891".
        3. **Datas incertas pedem limites.** Guarda a data mais antiga e a mais recente possíveis. "Anterior a 1900 com certeza" e "possivelmente anterior a 1900" são dois filtros. A norma EDTF dá uma forma padronizada para o escrever [@edtf].
        4. **Parênteses sempre** que juntares \`AND\` e \`OR\`, porque o \`AND\` liga primeiro.
        5. **Ordena por critérios completos.** Se dois registos empatam, a ordem entre eles não é garantida e a tua "primeira carta" pode mudar de um dia para o outro.
        6. **Guarda a consulta** com a data e o número de resultados, como guardarias uma cota.
    - tipo: debate
      titulo: O que a pesquisa ilumina e o que deixa às escuras
      md: |
        @putnam2016 pergunta o que muda na historiografia quando as fontes se tornam pesquisáveis. O ganho é real: encontram-se pessoas que atravessaram fronteiras e que nenhum catálogo nacional juntava. Há também uma perda. Quem procura uma palavra deixa de passar pelas páginas vizinhas e pelo lugar onde o documento foi produzido, e o que está digitalizado acaba por se confundir com o que existe.

        O filtro é a forma pura deste problema. O resultado \`0 linhas\` pode querer dizer que nunca se escreveu em francês sobre política, que ninguém registou a língua, ou que essas cartas estão por digitalizar. Só o conhecimento da construção da base permite escolher entre as três hipóteses.
    - tipo: caso
      titulo: O registo que não estava em lado nenhum
      md: |
        Imagina um relatório de conservação com duas listas: objetos do século XVIII em bom estado e objetos do século XVIII que não estão em bom estado. A direção soma as duas e obtém menos objetos do que os inventariados. Não há erro de contagem: os que não têm estado registado não satisfazem nenhuma das condições.

        O laboratório reproduz a situação. Em termos de investigação, é um caso de **dados em falta não aleatórios**: os objetos sem avaliação são muitas vezes os mais degradados ou os menos valorizados, precisamente os que o relatório queria encontrar. A correção técnica demora um segundo (\`OR estado IS NULL\`). A correção metodológica é perguntar porque não foram avaliados.
    - tipo: tendencias
      titulo: Perguntar em português
      md: |
        Traduzir perguntas em linguagem natural para SQL é um problema antigo, que os modelos de linguagem tornaram praticável. Os sistemas atuais acertam muitas consultas sobre bases pequenas e bem documentadas e falham quando os nomes das colunas são ambíguos, quando é preciso conhecer uma convenção ("estado 9 quer dizer por avaliar") ou quando há valores em falta.

        A falha é difícil de notar porque a consulta errada também devolve uma tabela. Fica assim reposta a intenção de @chamberlin1974, com uma condição que os autores não previram: quem pergunta em português continua a precisar de ler SQL para saber o que foi perguntado.
    codigo:
      titulo: Onde foram parar as linhas?
      md: |
        Um inventário de demonstração com dois objetos por avaliar. As duas primeiras consultas parecem complementares e não somam o total; a terceira mostra porquê.
      code: |
        CREATE TABLE inventario (id INTEGER PRIMARY KEY, titulo TEXT, seculo INTEGER, estado TEXT);
        INSERT INTO inventario VALUES
          (1, 'Painel de azulejos', 18, 'Bom'), (2, 'Cómoda', 18, 'Mau'), (3, 'Missal', 18, NULL),
          (4, 'Leque', 18, 'Bom'), (5, 'Retrato', 18, NULL), (6, 'Jarra', 18, 'Razoável');

        SELECT COUNT(*) AS em_bom_estado FROM inventario WHERE estado = 'Bom';
        SELECT COUNT(*) AS nao_em_bom_estado FROM inventario WHERE estado <> 'Bom';

        SELECT COUNT(*) AS total,
               SUM(estado = 'Bom') AS bom,
               SUM(estado <> 'Bom') AS nao_bom,
               SUM(estado IS NULL) AS por_avaliar
        FROM inventario;

        -- A precedência de AND sobre OR também muda o resultado
        SELECT 'sem parênteses' AS versao, COUNT(*) AS n FROM cartas
         WHERE lingua = 'fr' OR lingua = 'de' AND data < '1900-01-01'
        UNION ALL
        SELECT 'com parênteses', COUNT(*) FROM cartas
         WHERE (lingua = 'fr' OR lingua = 'de') AND data < '1900-01-01';
    termos:
    - termo: Linguagem declarativa
      def: Linguagem em que se descreve o resultado pretendido e não os passos para o obter.
    - termo: Predicado
      def: Condição que cada linha satisfaz, não satisfaz ou deixa indeterminada.
    - termo: Lógica trivalente
      def: Lógica com três valores (verdadeiro, falso, desconhecido), usada pelo SQL quando há \`NULL\`.
    - termo: Dados em falta não aleatórios
      def: Ausências cuja probabilidade depende do próprio valor em falta.
    - termo: EDTF
      def: Norma para escrever datas incertas, aproximadas ou incompletas [@edtf].
    seminario:
    - Enumera cinco significados de um campo vazio num arquivo e propõe um esquema que os distinga sem tornar o preenchimento impraticável.
    - Aplica a crítica de Putnam a uma pesquisa que tenhas feito. Que contexto deixaste de ver?
    - Uma linguagem criada para não programadores acabou nas mãos de quem programa. O que diz isso sobre a promessa das interfaces em linguagem natural?
    leituras:
    - sqlite
  contar-agrupar:
    seccoes:
    - tipo: historia
      titulo: Agrupar é uma operação com história
      md: |
        Muito antes do \`GROUP BY\`, os serviços de estatística agrupavam com fichas perfuradas: em 1890, o recenseamento dos Estados Unidos usou as máquinas de Herman Hollerith para ordenar e contar por categorias. A tabulação deixou de ser um trabalho manual e tornou-se barato cruzar variáveis, o que mudou o que se perguntava.

        O SQL herdou a operação e @gray1997 generalizaram-na com o *cubo de dados*, que calcula de uma vez os agregados para todas as combinações de categorias, incluindo totais e subtotais. As ferramentas de análise empresarial e os quadros interativos de hoje são, por baixo, navegação num cubo.
    - tipo: teoria
      titulo: O que se perde quando se agrega
      md: |
        Agregar troca informação por legibilidade, e a troca tem regras.

        - **A contagem supõe uma unidade.** Contar cartas não é contar correspondentes nem contar palavras. A frase "escrevia-se sobretudo sobre negócios" pode ser verdadeira numa unidade e falsa noutra.
        - **As categorias criam o resultado.** Juntar *saúde* e *família* num só grupo faz aparecer um tema dominante. Em dados geográficos, este efeito tem nome próprio, o *problema da unidade de área modificável* [@openshaw1984]: a mesma nuvem de pontos dá correlações diferentes conforme as fronteiras com que se agrega.
        - **O agregado pode inverter a relação.** @simpson1951 mostrou que uma associação presente em todos os subgrupos pode desaparecer ou trocar de sinal quando se juntam.

        A média de médias merece um aviso próprio. A média das médias por língua só coincide com a média geral se todas as línguas tiverem o mesmo número de cartas. A primeira dá o mesmo peso a cada língua, a segunda o mesmo peso a cada carta. São respostas a perguntas diferentes, e o título do quadro tem de dizer qual delas se fez.
    - tipo: metodo
      titulo: Agregar com segurança
      md: |
        1. **Escreve a unidade de contagem** no título da coluna: \`n_cartas\`, \`n_pessoas\`.
        2. **Inclui sempre o n** ao lado de qualquer média.
        3. **Distingue \`COUNT(*)\`, \`COUNT(coluna)\` e \`COUNT(DISTINCT coluna)\`:** linhas, linhas com valor, valores diferentes.
        4. **Filtra no sítio certo:** \`WHERE\` antes de agrupar, \`HAVING\` depois.
        5. **Fixa um limiar mínimo** de casos para interpretar um grupo e declara-o.
        6. **Repete com outra categorização** plausível e compara.
        7. **Desagrega** antes de concluir: a diferença entre línguas mantém-se dentro de cada assunto e de cada remetente?
    - tipo: debate
      titulo: O paradoxo de Simpson não se resolve com mais contas
      md: |
        Perante uma inversão, a tentação é acreditar na tabela mais fina. @hernan2011 argumentam que os números, sozinhos, não decidem. A escolha entre o total e os subgrupos depende da **estrutura causal**: se a terceira variável influencia as outras duas, deve controlar-se; se é um passo intermédio do efeito que se quer medir, controlá-la apaga aquilo que se procurava.

        A lição vale para qualquer base de dados. O SQL calcula os dois quadros com a mesma facilidade e não sabe qual responde à pergunta. A resposta está num argumento sobre como os dados surgiram, que a consulta não contém. Esse argumento desenha-se, com setas, antes de escrever o \`GROUP BY\`.
    - tipo: caso
      titulo: Admissões em Berkeley
      md: |
        Em 1973, os números globais da Universidade da Califórnia em Berkeley mostravam que 44% dos candidatos e 35% das candidatas a pós-graduação tinham sido admitidos. Parecia discriminação. @bickel1975 agruparam os dados por departamento e a diferença desapareceu, com ligeira vantagem das mulheres em vários casos: elas candidatavam-se mais a departamentos em que quase toda a gente era recusada.

        Os autores não concluíram que estava tudo bem. Perguntaram porque se distribuíam assim as candidaturas e apontaram para a socialização e a escolaridade anteriores. A desagregação não absolveu a instituição, mudou a pergunta de lugar. É também um aviso para quem estuda arquivos: se as mulheres escrevem menos cartas de negócios no total, convém ver primeiro em que círculos lhes era possível escrever.
    - tipo: tendencias
      titulo: Do quadro publicado ao microdado
      md: |
        Durante décadas, quem investigava trabalhava com tabelas já agregadas pelos institutos de estatística, isto é, com as perguntas de outrem. @ruggles2014 descreve a mudança: centenas de milhões de registos individuais de recenseamentos históricos, harmonizados e disponíveis, que permitem fazer os agrupamentos que a pergunta pede.

        O reverso é a responsabilidade. Quanto mais fino o agrupamento, mais fácil é identificar pessoas, e por isso os institutos arredondam, suprimem células pequenas ou acrescentam ruído calibrado. Uma célula com três casos é, ao mesmo tempo, estatisticamente frágil e eticamente delicada.
    codigo:
      titulo: O paradoxo em quatro linhas de SQL
      md: |
        Dados fictícios de um concurso de bolsas de arquivo, construídos para mostrar a inversão. Compara a taxa global com a taxa por área.
      code: |
        CREATE TABLE candidaturas (area TEXT, genero TEXT, candidatos INTEGER, aprovados INTEGER);
        INSERT INTO candidaturas VALUES
          ('Fotografia', 'M', 80, 48), ('Fotografia', 'F', 20, 13),
          ('Manuscritos', 'M', 20, 3), ('Manuscritos', 'F', 80, 16);

        SELECT genero, SUM(candidatos) AS n_candidatos,
               ROUND(100.0 * SUM(aprovados) / SUM(candidatos), 1) AS taxa_global
        FROM candidaturas GROUP BY genero;

        SELECT area, genero, candidatos AS n_candidatos,
               ROUND(100.0 * aprovados / candidatos, 1) AS taxa
        FROM candidaturas ORDER BY area, genero;

        -- E na correspondência: a média das médias não é a média
        SELECT ROUND(AVG(media), 1) AS media_das_medias,
               (SELECT ROUND(AVG(palavras), 1) FROM cartas) AS media_geral
        FROM (SELECT lingua, AVG(palavras) AS media FROM cartas GROUP BY lingua);

        SELECT lingua, COUNT(*) AS n_cartas, COUNT(DISTINCT remetente_id) AS n_remetentes,
               ROUND(AVG(palavras), 1) AS media_palavras
        FROM cartas GROUP BY lingua ORDER BY n_cartas DESC;
    termos:
    - termo: Função de agregação
      def: Função que resume várias linhas num valor (\`COUNT\`, \`SUM\`, \`AVG\`).
    - termo: Granularidade
      def: Nível de detalhe da unidade representada por cada linha.
    - termo: Paradoxo de Simpson
      def: Inversão de uma associação quando se juntam subgrupos [@simpson1951].
    - termo: Problema da unidade de área modificável
      def: Dependência dos resultados em relação às fronteiras usadas para agregar [@openshaw1984].
    - termo: Microdados
      def: Registos individuais, anteriores a qualquer agregação.
    seminario:
    - Formula uma pergunta sobre a correspondência em que o total seja mais informativo do que os subgrupos. Justifica com um esquema causal.
    - O caso de Berkeley é citado para defender e para atacar a acusação de discriminação. O que é que os dados permitem afirmar?
    - Que limiar mínimo de casos adotarias para divulgar um quadro de um arquivo com pessoas vivas?
    leituras:
    - sqlite
  cruzar-tabelas:
    seccoes:
    - tipo: historia
      titulo: A álgebra por trás da consulta
      md: |
        @codd1972 mostrou que um pequeno conjunto de operações (seleção, projeção, união, diferença, produto) tem o mesmo poder expressivo que a lógica de primeira ordem aplicada a relações. O \`JOIN\` é a combinação de um produto com uma seleção: forma todos os pares possíveis e fica com os que satisfazem a condição.

        A ideia parecia impraticável. Um produto entre cem mil cartas e dez mil pessoas tem mil milhões de pares. O que tornou o modelo relacional utilizável foi o **otimizador** do System R, da IBM, que estima o custo de vários planos equivalentes e escolhe um [@selinger1979]. O mesmo princípio, com refinamentos, está no motor que corre nesta página.
    - tipo: teoria
      titulo: Quatro junções e o que cada uma afirma
      md: |
        Escolher o tipo de junção é escolher o que acontece a quem não tem par:

        - \`INNER JOIN\` guarda só os pares. Afirma: *interessam-me as cartas com remetente identificado*.
        - \`LEFT JOIN\` guarda tudo o que está à esquerda e preenche com \`NULL\`. Afirma: *interessam-me todas as cartas, e quero ver as que não têm remetente conhecido*.
        - \`FULL JOIN\` guarda os dois lados.
        - \`CROSS JOIN\` forma todos os pares, útil para construir grelhas completas (todos os anos por todos os assuntos, para que os zeros apareçam).

        A segunda propriedade a vigiar é a **multiplicação de linhas**. Se uma carta tem dois assuntos numa tabela auxiliar, juntá-la duplica a carta, e a soma das palavras duplica com ela. A regra é saber a cardinalidade antes de juntar e contar as linhas depois.
    - tipo: metodo
      titulo: Um protocolo para junções
      md: |
        1. **Declara a granularidade esperada** do resultado: "uma linha por carta".
        2. **Verifica que a chave é única** do lado em que deve sê-lo.
        3. **Conta antes e depois.** Se eram 90 cartas e são 97, houve multiplicação. Se são 84, houve exclusão.
        4. **Lista os órfãos** com \`LEFT JOIN … WHERE chave IS NULL\` e explica-os um a um.
        5. **Agrega antes de juntar** quando as duas tabelas têm muitos registos por chave.
        6. **Usa nomes que digam o papel:** a mesma tabela \`pessoas\` entra duas vezes, como \`remetente\` e como \`destinatario\`.

        O passo 4 é o que transforma uma junção num instrumento crítico: a lista de órfãos é um retrato das lacunas do arquivo.
    - tipo: debate
      titulo: Juntar não é neutro
      md: |
        Cada junção afirma que duas coisas são a mesma: o "J. Ferraz" da carta e o Joaquim Ferraz da tabela de pessoas. A chave estrangeira guarda a decisão, mas não a dúvida. Quando a identificação é provável, e não certa, a base precisa de o dizer (um grau de confiança, uma justificação), ou a incerteza evapora-se na primeira consulta.

        @johnson2018 leva a questão ao terreno político. Nos arquivos da escravatura, ligar fragmentos pode devolver continuidade a uma vida e também pode repetir a lógica de quem inventariou pessoas. A junção que torna alguém visível num sistema é a mesma que permite segui-lo. Por isso, antes de cruzar, convém perguntar a quem serve a ligação.
    - tipo: caso
      titulo: Reconstruir uma viagem a partir de várias fontes
      md: |
        Na base das viagens do tráfico, a mesma viagem é muitas vezes documentada em três sítios: o registo do porto de partida, a correspondência de um consulado e a notícia da chegada. @eltis2008 descrevem a tarefa de decidir se são três viagens ou uma, com nomes de navios repetidos, capitães com grafias diferentes e datas que não coincidem.

        É uma junção sem chave, resolvida por regras e por leitura. O resultado muda totais nacionais: uma fusão a mais apaga pessoas embarcadas, uma a menos conta-as duas vezes. As variáveis que os autores calculam para preencher lacunas são guardadas em colunas separadas das que vêm das fontes, exemplo de como uma base pode distinguir dado de inferência [@slavevoyages].
    - tipo: tendencias
      titulo: Otimizadores que aprendem e dados que se federam
      md: |
        @leis2015 avaliaram otimizadores comerciais e livres e mostraram que as estimativas do número de linhas erram por ordens de grandeza quando se juntam muitas tabelas com dados reais, em que as colunas estão correlacionadas. O estudo abriu uma linha de investigação que usa aprendizagem automática para fazer essas estimativas.

        Para as humanidades, a tendência com mais efeito é outra: junções **entre instituições**, através de identificadores partilhados de pessoas, lugares e obras. A dificuldade deixa de estar no \`JOIN\` e passa para os acordos sobre o que é a mesma pessoa.
    codigo:
      titulo: Órfãos e multiplicações
      md: |
        Primeiro, uma junção que multiplica linhas sem avisar; depois, a versão correta. No fim, a grelha completa com \`CROSS JOIN\`, que faz aparecer os zeros.
      code: |
        CREATE TABLE etiquetas (carta_id INTEGER, etiqueta TEXT);
        INSERT INTO etiquetas VALUES (1,'saúde'),(1,'inverno'),(1,'família'),(2,'imprensa'),(2,'prelo'),(3,'imprensa');

        SELECT 'antes de juntar' AS momento, COUNT(*) AS linhas, SUM(palavras) AS palavras FROM cartas WHERE id <= 3
        UNION ALL
        SELECT 'depois de juntar', COUNT(*), SUM(c.palavras) FROM cartas c JOIN etiquetas e ON e.carta_id = c.id
        UNION ALL
        SELECT 'agregar antes', COUNT(*), SUM(c.palavras)
        FROM cartas c JOIN (SELECT carta_id, COUNT(*) AS n FROM etiquetas GROUP BY carta_id) e ON e.carta_id = c.id;

        -- Pessoas que nunca surgem como remetentes
        SELECT p.nome, p.profissao FROM pessoas p
        LEFT JOIN cartas c ON c.remetente_id = p.id
        WHERE c.id IS NULL;

        -- Grelha língua × década, com zeros
        WITH linguas AS (SELECT DISTINCT lingua FROM cartas),
             decadas AS (SELECT DISTINCT substr(data, 1, 3) || '0' AS decada FROM cartas)
        SELECT l.lingua, d.decada, COUNT(c.id) AS n_cartas
        FROM linguas l CROSS JOIN decadas d
        LEFT JOIN cartas c ON c.lingua = l.lingua AND substr(c.data, 1, 3) || '0' = d.decada
        WHERE l.lingua <> 'pt'
        GROUP BY l.lingua, d.decada ORDER BY l.lingua, d.decada;
    termos:
    - termo: Álgebra relacional
      def: Conjunto de operações sobre relações que dá fundamento formal às consultas [@codd1972].
    - termo: Junção externa
      def: Junção que conserva as linhas sem correspondência, completando-as com \`NULL\`.
    - termo: Registo órfão
      def: Linha cuja referência não encontra correspondência na outra tabela.
    - termo: Otimizador
      def: Componente que escolhe a forma de executar uma consulta estimando custos [@selinger1979].
    - termo: Expressão de tabela comum
      def: Consulta com nome, definida com \`WITH\`, que se usa dentro de outra.
    seminario:
    - Escreve o procedimento para decidir se dois registos descrevem a mesma viagem. Que erro é mais grave, e para que pergunta?
    - Que informação guardarias numa junção incerta para que outra pessoa a possa desfazer?
    - Discute um cruzamento de dados que seja tecnicamente trivial e eticamente inaceitável.
  rede-correspondencia:
    seccoes:
    - tipo: historia
      titulo: Da carta ao grafo
      md: |
        As cartas são uma fonte antiga da história intelectual, estudada durante muito tempo através de grandes nomes. A análise de redes entrou na história pela sociologia: @wetherell1998 fez o balanço das primeiras tentativas e apontou a dificuldade principal, que é aplicar conceitos concebidos para populações observáveis a registos incompletos.

        A mudança de escala veio com catálogos digitais de correspondência. Com milhares de cartas em tabelas de remetente, destinatário e data, a rede deixou de se desenhar à mão e passou a calcular-se. @ahnert2020 propõem falar de uma *viragem para as redes* e insistem num ponto prático: o trabalho decisivo é a transformação do arquivo em nós e ligações, feita quase sempre em tabelas como estas.
    - tipo: teoria
      titulo: Centralidades são teorias
      md: |
        "Quem está no centro?" só tem resposta depois de se dizer o que é estar no centro. @freeman1978 organizou o campo em três ideias:

        - **grau:** quantas ligações diretas; mede atividade ou visibilidade;
        - **proximidade:** a que distância média está de todos; mede autonomia ou acesso;
        - **intermediação:** quantos caminhos mais curtos passam por ali; mede controlo do que circula.

        Numa rede de cartas, há ainda que distinguir direção (escrever não é receber) e peso (uma carta ou cem). Cada opção muda o resultado, e nenhuma é a rede verdadeira.

        A base de dados impõe também um ponto de vista. Se o arquivo é o espólio de Amélia Sarmento, ela estará no centro por construção: conservaram-se as cartas que recebeu e as cópias das que enviou. É o efeito das **redes egocentradas**, e nenhuma medida o corrige.
    - tipo: metodo
      titulo: Da tabela à rede, com crítica da fonte
      md: |
        1. **Define nó e ligação** por escrito. Uma pessoa mencionada numa carta é um nó? E uma casa comercial?
        2. **Agrega as cartas** por par, guardando número, primeira e última datas.
        3. **Decide a direção** e conta à parte cartas enviadas e recebidas.
        4. **Compara o centro com a proveniência:** de que espólio vem cada carta?
        5. **Testa a robustez.** Retira cartas ao acaso, recalcula e vê se a ordem se mantém.
        6. **Procura as ausências:** pessoas mencionadas e nunca remetentes, reciprocidades em falta, décadas vazias.
        7. **Volta às cartas** dos nós inesperados. A medida serve para escolher o que ler.
    - tipo: debate
      titulo: A rede é o arquivo?
      md: |
        @trouillot1995 descreveu quatro momentos em que o silêncio entra na história: quando se produzem as fontes, quando se reúnem os arquivos, quando se constroem as narrativas e quando se atribui significado. Uma rede de correspondência está exposta aos quatro. A pessoa que não sabia escrever, a criada que levava as cartas e a mulher cujo espólio não foi guardado não são nós com grau zero, são ausências sem linha na tabela.

        A resposta computacional consiste em perguntar quanto da estrutura depende das perdas. A resposta crítica consiste em lembrar que as perdas não são aleatórias e que alguém decidiu, em cada geração, o que valia a pena guardar. São compatíveis, e um bom artigo traz as duas.
    - tipo: caso
      titulo: Protestantes na clandestinidade
      md: |
        @ahnert2015 estudaram as cartas trocadas entre protestantes ingleses durante o reinado de Maria I, entre 1553 e 1558. As medidas de grau destacam os mártires célebres, que escreviam muito. A combinação de medidas revelou outro grupo, com poucas cartas e intermediação elevada: pessoas que sustentavam a rede com dinheiro, alojamento e transporte de correspondência, entre elas várias mulheres pouco presentes na historiografia.

        Quando os dirigentes foram executados, foram estas pessoas que mantiveram a comunicação. O estudo é um modelo de articulação: a medida aponta, o arquivo explica, e o resultado muda a interpretação do movimento.
    - tipo: tendencias
      titulo: Quanto arquivo se pode perder?
      md: |
        @ryan2021 fizeram a experiência em grande escala: apagaram cartas de grandes coleções dos séculos XVI e XVII de várias maneiras (ao acaso, por pastas, por anos) e mediram quanto se alteravam as medidas. As centralidades mais comuns mostraram-se bastante resistentes, mesmo com perdas grandes, com diferenças entre medidas e entre formas de perda.

        O resultado é encorajador e limitado. Vale para estimar a ordem relativa de pessoas que **estão** no arquivo. Nada diz sobre quem nunca entrou nele. Uma linha de trabalho complementar compara vários arquivos do mesmo meio, de modo que as lacunas de um sejam testadas com as existências do outro, o que depende de catálogos que se possam juntar.
    codigo:
      titulo: Quanto resiste o centro?
      md: |
        Calcula cartas enviadas, recebidas e correspondentes distintos. Depois retira, de forma determinística, um terço das cartas e compara a ordem. Aqui a ordem resiste. Troca \`% 3\` por \`% 2\` e descobre a partir de que perda deixa de resistir.
      code: |
        WITH pontas AS (
          SELECT id, remetente_id AS pessoa, destinatario_id AS outra, 1 AS enviada FROM cartas
          UNION ALL
          SELECT id, destinatario_id, remetente_id, 0 FROM cartas
        ),
        completa AS (
          SELECT pessoa, COUNT(*) AS cartas, SUM(enviada) AS enviadas, COUNT(DISTINCT outra) AS correspondentes
          FROM pontas GROUP BY pessoa
        ),
        desfalcada AS (
          SELECT pessoa, COUNT(DISTINCT outra) AS correspondentes
          FROM pontas WHERE id % 3 <> 0 GROUP BY pessoa
        )
        SELECT p.nome, c.enviadas, c.cartas - c.enviadas AS recebidas, c.correspondentes,
               COALESCE(d.correspondentes, 0) AS com_menos_um_terco,
               RANK() OVER (ORDER BY c.correspondentes DESC) AS posicao,
               RANK() OVER (ORDER BY COALESCE(d.correspondentes, 0) DESC) AS posicao_depois
        FROM completa c JOIN pessoas p ON p.id = c.pessoa
        LEFT JOIN desfalcada d ON d.pessoa = c.pessoa
        ORDER BY c.correspondentes DESC, p.nome;

        -- Pares em que só uma das pessoas escreve
        SELECT a.nome AS escreve, b.nome AS nunca_responde, COUNT(*) AS cartas
        FROM cartas c JOIN pessoas a ON a.id = c.remetente_id JOIN pessoas b ON b.id = c.destinatario_id
        WHERE NOT EXISTS (SELECT 1 FROM cartas r WHERE r.remetente_id = c.destinatario_id AND r.destinatario_id = c.remetente_id)
        GROUP BY a.nome, b.nome ORDER BY cartas DESC;
    termos:
    - termo: Centralidade de grau
      def: Número de ligações diretas de um nó, com ou sem direção.
    - termo: Intermediação
      def: Proporção dos caminhos mais curtos entre outros pares que passam por um nó [@freeman1978].
    - termo: Rede egocentrada
      def: Rede recolhida a partir de uma pessoa, com as suas ligações diretas.
    - termo: Reciprocidade
      def: Proporção de ligações que existem nos dois sentidos.
    - termo: Robustez
      def: Estabilidade de uma medida quando se retiram dados.
    - termo: Silêncio do arquivo
      def: Ausência produzida na criação, na conservação ou na interpretação das fontes [@trouillot1995].
    seminario:
    - Que definição de ligação usarias se quisesses que a pessoa que transportava as cartas aparecesse na rede?
    - Ryan e Ahnert retiram cartas que existem. Como desenharias um teste para as que nunca foram guardadas?
    - Escolhe uma das três centralidades de Freeman e formula a teoria social que ela supõe.
    leituras:
    - hotson2019
    - emlo
`;export{e as default};