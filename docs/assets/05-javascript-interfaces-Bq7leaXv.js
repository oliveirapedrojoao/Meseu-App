var e=`course: javascript-interfaces
lessons:
  primeiros-passos-js:
    seccoes:
    - tipo: historia
      titulo: Dez dias e trinta anos
      md: |
        O JavaScript foi criado em maio de 1995 na Netscape, por Brendan Eich, em cerca de dez dias, para permitir pequenos programas dentro das páginas. O nome aproveitava a fama do Java, com o qual pouco tem em comum. @wirfsbrock2020 contam a história completa: a guerra entre navegadores, a normalização com o nome ECMAScript, uma quarta edição abandonada em 2008 e a retoma, em 2015, com um ritmo anual.

        A web para onde foi feito era um sistema de documentos ligados. @bernerslee1992 apresentaram-na como um universo de informação acessível por endereços e, muito antes, @bush1945 imaginara uma secretária em que quem investiga percorre e guarda *trilhos* entre documentos. O JavaScript transformou esses documentos em programas, e é hoje a única linguagem que todos os navegadores executam diretamente, a par do WebAssembly.
    - tipo: teoria
      titulo: Uma linguagem que nunca quebra a web
      md: |
        A regra que governa a evolução da linguagem é invulgar: nada que funcione numa página publicada pode deixar de funcionar. Por isso os defeitos antigos ficam e as soluções novas aparecem ao lado. É a razão de haver \`var\` e \`let\`, \`==\` e \`===\`.

        Três traços ajudam a ler código:

        - **Coerção.** O operador \`==\` converte os valores antes de comparar: \`"5" == 5\` é verdadeiro, e \`null == 0\` é falso. A especificação descreve o algoritmo passo a passo [@ecma262]. Usa \`===\`.
        - **Âmbito.** \`let\` e \`const\` existem só dentro do bloco. O \`const\` fixa a ligação, não o conteúdo: um array constante pode crescer.
        - **Um só tipo numérico corrente.** Todos os números são de vírgula flutuante de 64 bits, e por isso \`0.1 + 0.2\` dá o mesmo resultado estranho que em Python [@goldberg1991].
    - tipo: metodo
      titulo: Datas históricas sem armadilhas
      md: |
        Calcular a idade de Amélia parece uma subtração. Há quatro cuidados:

        1. **Subtrair anos dá um limite.** Quem nasceu em 1858 tinha 32 ou 33 anos em maio de 1891. Sem o dia de nascimento, a resposta honesta é um intervalo.
        2. **Não confundas data e texto.** \`"1891-05-12"\` ordena-se bem como texto, e o objeto \`Date\` traz fusos horários que podem fazer recuar um dia.
        3. **O calendário muda.** Portugal passou do juliano ao gregoriano em outubro de 1582; a Rússia só em 1918. Duas cartas com a mesma data podem distar dez dias ou mais.
        4. **Escreve os modelos de frase com variantes:** singular e plural, valor em falta, intervalo.

        O modelo de texto com crases (\`\` \`…\${valor}…\` \`\`) facilita a redação, e por isso convida a escrever frases seguras a partir de dados inseguros.
    - tipo: debate
      titulo: Código que manda
      md: |
        Quem escreve o programa que corre no dispositivo de outra pessoa exerce um poder. @galloway2004 descreve a rede como um sistema em que o controlo não desaparece com a descentralização: passa para os **protocolos**, regras técnicas que tornam certos comportamentos possíveis e outros impensáveis.

        O exemplo quotidiano é o rastreio. A mesma linguagem que mostra a idade de Amélia pode registar os movimentos do cursor de quem lê. Em projetos culturais, o hábito de incluir ferramentas de medição de terceiros leva os dados de visitantes de um arquivo público para empresas privadas. Escolher o que o código **não** faz é também uma decisão editorial.
    - tipo: caso
      titulo: A arquitetura escrita numa tese
      md: |
        A web funciona à escala do planeta graças a restrições formuladas por poucas pessoas. Roy Fielding, um dos autores do protocolo HTTP, explicou-as na sua tese de doutoramento, com o nome **REST** [@fielding2000]: separação entre cliente e servidor, ausência de memória entre pedidos, respostas que se podem guardar em cache, interface uniforme baseada em endereços de recursos.

        Para uma edição digital, a consequência é concreta. Se cada carta tiver um endereço estável, pode ser citada, ligada e guardada por um arquivo da web. Se a carta só aparece depois de carregar em três botões, sem que o endereço mude, deixa de existir para quem cita. É uma propriedade da arquitetura, decidida antes de haver conteúdo.
    - tipo: tendencias
      titulo: Outras linguagens no navegador
      md: |
        O WebAssembly permite correr no navegador código escrito em C, Rust ou Python. @jangda2019 mediram o desempenho de programas de grande dimensão e encontraram uma penalização média próxima de 50% em relação ao código nativo, bastante mais do que se dizia, mas suficiente para levar análises sérias a um dispositivo comum. É o que faz esta aplicação.

        A tendência tem interesse para a preservação e para a ética: um projeto que corre todo do lado de quem lê não precisa de servidor, dura mais e não envia dados a ninguém.
    codigo:
      titulo: Comparar, converter e admitir a incerteza
      md: |
        As comparações com \`==\` seguem regras que surpreendem. A função de idade devolve um intervalo quando só se conhece o ano de nascimento e escolhe a frase certa.
      code: |
        const pares = [["5", 5], ["", 0], [null, 0], [null, undefined], ["1891", 1891]];
        for (const [a, b] of pares) {
          console.log(JSON.stringify(a) ?? "undefined", "e", JSON.stringify(b) ?? "undefined", "| == dá", a == b, "| === dá", a === b);
        }

        function idade(nascimento, data) {
          // nascimento: "1858" ou "1858-09-03"; data: "1891-05-12"
          const anos = Number(data.slice(0, 4)) - Number(nascimento.slice(0, 4));
          if (nascimento.length === 4) return { min: anos - 1, max: anos };
          const jaFez = data.slice(5) >= nascimento.slice(5);
          const exata = jaFez ? anos : anos - 1;
          return { min: exata, max: exata };
        }

        const frase = ({ min, max }) => (min === max ? \`\${min} anos\` : \`\${min} ou \${max} anos\`);
        console.log("Só com o ano:   Amélia tinha", frase(idade("1858", "1891-05-12")));
        console.log("Com a data:     Amélia tinha", frase(idade("1858-09-03", "1891-05-12")));
    termos:
    - termo: ECMAScript
      def: Nome da norma que define o JavaScript [@ecma262].
    - termo: Coerção
      def: Conversão automática de um valor de um tipo para outro durante uma operação.
    - termo: Âmbito de bloco
      def: Região delimitada por chavetas em que uma variável existe.
    - termo: REST
      def: Estilo de arquitetura da web baseado em recursos com endereço e interface uniforme [@fielding2000].
    - termo: Compatibilidade retroativa
      def: Garantia de que o que funcionava continua a funcionar nas versões novas.
    seminario:
    - A web preserva os seus erros para não quebrar páginas antigas. Que outras infraestruturas culturais funcionam assim, e a que preço?
    - 'Analisa uma página de um arquivo ou museu: que endereços são estáveis e que programas de terceiros são carregados?'
    - Compara a noção de protocolo de Galloway com a de categoria estatística de Desrosières.
    leituras:
    - haverbeke2018
  colecoes-objetos:
    seccoes:
    - tipo: historia
      titulo: O inventário antes do objeto informático
      md: |
        Os museus registaram objetos em livros de entrada, depois em fichas e, a partir dos anos 1960, em computador. @turner2020 estuda o catálogo etnográfico do museu nacional de história natural dos Estados Unidos e mostra que as colunas dos livros do século XIX passaram para as fichas, destas para a base de dados e daí para a página pública. A infraestrutura mudou três vezes e as categorias coloniais atravessaram-na quase intactas.

        Na computação, a palavra *objeto* designa um conjunto de propriedades com nome e, em muitos casos, comportamento. A coincidência é útil: um registo de museu e um objeto em JavaScript respondem à mesma pergunta, a de saber que propriedades bastam para representar uma coisa.
    - tipo: teoria
      titulo: Descrever coisas ou descrever acontecimentos
      md: |
        Um objeto como \`{titulo, tipo, ano, material}\` adota uma posição: as propriedades pertencem à coisa. O modelo conceptual de referência do CIDOC, desenvolvido para o património, adota outra [@doerr2003]. O centro são os **acontecimentos**: houve uma *produção*, com um lugar, uma data e intervenientes, da qual resultou o objeto; houve uma *aquisição*, uma *transferência de custódia*, uma *mudança de identificação*.

        A diferença nota-se quando a pergunta é histórica. Com \`ano: 1735\`, não sabes se é a data de fabrico, de compra ou de inventário. Com acontecimentos, cada data pertence a um, e o objeto pode ter vários.

        Em JavaScript, a forma simples continua a ser a mais prática para mostrar uma coleção. @cook2009 distingue duas maneiras de abstrair dados, os tipos abstratos e os objetos, e mostra que nenhuma domina a outra: uma facilita acrescentar operações, a outra facilita acrescentar formas.
    - tipo: metodo
      titulo: Contar uma coleção com fiabilidade
      md: |
        1. **Inspeciona os campos:** que propriedades existem em todos os registos e quais faltam em alguns.
        2. **Verifica os valores distintos** de cada campo classificatório antes de contar.
        3. **Trata \`undefined\`, \`null\` e texto vazio** como três situações e decide o que fazer com cada uma.
        4. **Separa a contagem da apresentação.** Uma função devolve números, outra escreve a frase.
        5. **Cuidado com a cópia.** \`const b = a\` não copia um array; as alterações a \`b\` aparecem em \`a\`. Usa \`[...a]\` ou \`structuredClone\`.
        6. **Calcula a percentagem sobre a base certa:** objetos digitalizados sobre o total inventariado e, se possível, sobre o total estimado por inventariar.

        O sexto ponto é o que distingue um relatório de uma peça de comunicação.
    - tipo: debate
      titulo: Quem escolhe os campos
      md: |
        @turner2017 revê a literatura sobre organização do conhecimento em museus e recolhe uma crítica persistente: os sistemas foram desenhados para gerir e não para interpretar, e a comunidade de origem dos objetos raramente aparece como autora da descrição. Campos como *cultura* ou *tribo*, preenchidos por colecionadores, apresentam-se com a mesma autoridade que as medidas.

        Há respostas técnicas em uso: campos múltiplos com autoria ("nome atribuído por…"), etiquetas definidas pelas comunidades sobre o uso apropriado e acesso condicionado. Todas pedem que um campo deixe de ser um valor e passe a ser uma **lista de afirmações com autor**, o que em JavaScript é um array de objetos.
    - tipo: caso
      titulo: O registo aberto e as suas consequências
      md: |
        O livro coordenado pela galeria nacional da Dinamarca [@sanderhoff2014] reuniu experiências de instituições que abriram imagens e registos à reutilização. Os argumentos eram de missão (o património é público) e os resultados foram desiguais: as imagens circularam muito, os registos menos, porque estavam escritos para uso interno, com abreviaturas e campos vazios.

        @villaespesa2021 seguiram a presença de coleções de museus na Wikipédia e verificaram que a abertura leva os objetos a públicos muito maiores do que os do sítio do museu, concentrados num número pequeno de peças célebres. Uma taxa de digitalização de 64%, como a da coleção desta lição, diz pouco sobre a parte que alguém chega a ver.
    - tipo: tendencias
      titulo: Do registo ao grafo
      md: |
        @oldman2018 descrevem uma plataforma em que os registos de coleções são interpretados segundo o modelo do CIDOC, ligados entre instituições e enriquecidos por investigadores que podem discordar uns dos outros. O registo deixa de ser uma ficha fechada e passa a ser um ponto num grafo de argumentos.

        A mudança traz custos de aprendizagem consideráveis. Por isso, a maioria das instituições segue uma via intermédia: ficha simples para o público, com identificadores que a ligam a modelos mais ricos para quem precisa deles.
    codigo:
      titulo: Um campo que é uma lista de afirmações
      md: |
        O mesmo objeto com um só valor e com valores atribuídos. A função de resumo mostra o desacordo. No fim, um clássico: a cópia que não era cópia.
      code: |
        const { objetos } = dados.json("colecao.json");

        // 1. Que campos existem em todos os registos?
        const campos = {};
        for (const o of objetos) for (const [k, v] of Object.entries(o)) if (v !== null && v !== "") campos[k] = (campos[k] ?? 0) + 1;
        console.log("Preenchimento em", objetos.length, "registos:", campos);

        // 2. Um campo com várias vozes
        const peca = {
          id: "OBJ-X",
          designacoes: [
            { valor: "Figura ritual", por: "livro de entrada, 1911", tipo: "colecionador" },
            { valor: "Retrato de antepassado", por: "associação comunitária, 2019", tipo: "comunidade" },
          ],
        };
        const resumo = (p) => p.designacoes.map((d) => \`\${d.valor} (\${d.por})\`).join(" | ");
        console.log(resumo(peca));

        // 3. A cópia que não era cópia
        const lista = ["azulejo", "carta"];
        const mesma = lista;
        const copia = [...lista];
        mesma.push("retrato");
        console.log("original:", lista.length, "| 'mesma':", mesma.length, "| cópia:", copia.length);
    termos:
    - termo: Objeto (JavaScript)
      def: Coleção de propriedades, cada uma com nome e valor.
    - termo: Modelo centrado em acontecimentos
      def: Modelo que liga coisas, pessoas e lugares através do que aconteceu, como o CIDOC CRM [@doerr2003].
    - termo: Passagem por referência
      def: Partilha do mesmo array ou objeto por dois nomes; a alteração num vê-se no outro.
    - termo: Livro de entrada
      def: Registo cronológico das incorporações de um museu, muitas vezes a origem dos campos atuais.
    - termo: Coleção aberta
      def: Coleção cujas imagens e registos podem ser reutilizados sob condições explícitas.
    seminario:
    - Reescreve a ficha de um objeto como sequência de acontecimentos. Que perguntas passaram a ter resposta?
    - Turner mostra que as categorias sobrevivem às mudanças de tecnologia. Que mecanismo as faria mudar?
    - Que indicador usarias, em vez da percentagem digitalizada, para avaliar o acesso a uma coleção?
    leituras:
    - haverbeke2018
  funcoes-transformacoes:
    seccoes:
    - tipo: historia
      titulo: Libertar a programação do passo a passo
      md: |
        Na conferência do Prémio Turing, @backus1978, que tinha dirigido a criação do FORTRAN, fez uma autocrítica pública. As linguagens dominantes obrigavam a pensar palavra a palavra, movendo valores entre a memória e o processador. Propunha um estilo em que programas se combinam por operações gerais, como aplicar uma função a todos os elementos.

        A ideia vinha do LISP [@mccarthy1960], que já trazia a aplicação de uma função a uma lista. Chegou ao grande público por um caminho inesperado: em 2004, a Google descreveu um sistema para processar enormes quantidades de texto em milhares de máquinas, em que quem programa só escreve duas funções, *map* e *reduce* [@dean2008]. O \`filter\`, o \`map\` e o \`reduce\` dos arrays são os mesmos conceitos em ponto pequeno.
    - tipo: teoria
      titulo: Uma álgebra para listas
      md: |
        As três operações têm propriedades que se podem demonstrar e que explicam a sua utilidade:

        - \`map\` preserva o tamanho e a ordem, e \`lista.map(f).map(g)\` equivale a \`lista.map(x => g(f(x)))\`;
        - \`filter\` devolve uma sublista, e dois filtros seguidos podem trocar de ordem se as condições não dependerem uma da outra;
        - \`reduce\` resume uma lista num valor. Se a operação for **associativa** e tiver elemento neutro, o resumo pode ser feito por partes, em paralelo, e juntado no fim.

        A última propriedade é a que permite distribuir o cálculo por muitas máquinas. A soma e o máximo são associativos. A média não é: a média das médias das partes não é a média do todo. Para a calcular por partes, transporta-se o par (soma, contagem).

        @hughes1989 chama a estas funções *cola*. O valor não está em cada uma, está em poder ligá-las sem variáveis intermédias.
    - tipo: metodo
      titulo: Encadear sem perder o fio
      md: |
        1. **Uma transformação por linha,** cada uma com um verbo claro.
        2. **Filtra antes de transformar,** se a condição não precisar do resultado.
        3. **Dá nome às funções** que têm significado no domínio: \`eFragil\`, \`doSeculo(18)\`.
        4. **Indica sempre o valor inicial** do \`reduce\`. Sem ele, uma lista vazia dá erro.
        5. **Prefere \`Object.groupBy\`** ou uma função própria a um \`reduce\` complicado.
        6. **Não alteres o array original** dentro de um \`map\`. O \`sort\` altera-o; usa \`toSorted\` ou uma cópia.
        7. **Espreita os passos intermédios** com \`console.log\` antes de confiar no fim.
    - tipo: debate
      titulo: O estilo funcional é mais legível?
      md: |
        Quem o defende diz que sim, e com frequência sem provas. A investigação empírica é cautelosa. @uesbeck2016 compararam, numa experiência controlada, programas com funções anónimas e com iteradores tradicionais em C++, e não encontraram vantagem das primeiras; em pessoas com menos experiência, encontraram desvantagens de tempo e de conclusão das tarefas.

        O resultado é de uma linguagem com sintaxe pesada e não se transfere tal e qual. Serve de aviso contra confundir elegância com compreensão. Se a tua equipa inclui pessoas que estão a aprender, um ciclo \`for\` com nomes claros pode ser a melhor opção, e @wilson2017 lembram que o código de investigação tem leitores acidentais.
    - tipo: caso
      titulo: Uma gramática para transformar tabelas
      md: |
        @wickham2014 deu nome a uma forma de organizar dados (cada variável uma coluna, cada observação uma linha, cada tipo de unidade uma tabela) e mostrou que, com ela, as operações de análise se tornam poucas e combináveis: filtrar, transformar, agregar, ordenar. O pacote de R que daí resultou influenciou a maneira como hoje se ensina análise de dados.

        A correspondência com os arrays é direta. O que aprendes aqui (filtrar objetos frágeis, extrair títulos, resumir anos) é a mesma gramática, com outra sintaxe. A vantagem de a reconhecer é poder ler código em R, em SQL ou em pandas com o mesmo modelo mental.
    - tipo: tendencias
      titulo: Declarar em vez de programar
      md: |
        A linha evoluiu para linguagens em que se declara o resultado e o sistema organiza os passos. @satyanarayan2017 propõem uma gramática de gráficos interativos em que a transformação, a codificação visual e a interação se descrevem num objeto JSON, sem ciclos nem desenho manual.

        O padrão repete-se em muitas bibliotecas de interfaces, onde se escreve o aspeto da página em função do estado e se deixa ao sistema a tarefa de atualizar o que mudou. Ganha-se em brevidade e perde-se em transparência quando algo corre mal, e a competência de perceber o que está por baixo volta a ser necessária.
    codigo:
      titulo: O que se pode resumir por partes
      md: |
        Divide a coleção em três blocos, como fariam três máquinas. O máximo e a soma juntam-se bem; a média das médias falha; o par (soma, contagem) resolve.
      code: |
        const { objetos } = dados.json("colecao.json");
        const anos = objetos.map((o) => o.ano).filter((a) => Number.isFinite(a));

        const blocos = [anos.slice(0, 5), anos.slice(5, 12), anos.slice(12)];
        const soma = (xs) => xs.reduce((s, x) => s + x, 0);
        const media = (xs) => soma(xs) / xs.length;

        console.log("Anos válidos:", anos.length, "| blocos:", blocos.map((b) => b.length));
        console.log("Máximo do todo e por partes:", Math.max(...anos), Math.max(...blocos.map((b) => Math.max(...b))));
        console.log("Média do todo:         ", media(anos).toFixed(2));
        console.log("Média das médias:      ", media(blocos.map(media)).toFixed(2));

        const parciais = blocos.map((b) => ({ soma: soma(b), n: b.length }));
        const total = parciais.reduce((a, b) => ({ soma: a.soma + b.soma, n: a.n + b.n }), { soma: 0, n: 0 });
        console.log("Soma e contagem juntas:", (total.soma / total.n).toFixed(2));

        // Encadear com nomes do domínio
        const doSeculo = (s) => (o) => Math.ceil(o.ano / 100) === s;
        const porDigitalizar = (o) => !o.digitalizado;
        console.log("Século XVIII por digitalizar:", objetos.filter(doSeculo(18)).filter(porDigitalizar).map((o) => o.titulo));
    termos:
    - termo: Função de ordem superior
      def: Função que recebe ou devolve outra função.
    - termo: Associatividade
      def: Propriedade de uma operação em que a forma de agrupar os termos não altera o resultado.
    - termo: MapReduce
      def: Modelo de computação distribuída baseado em duas funções, uma por elemento e outra de resumo [@dean2008].
    - termo: Imutabilidade
      def: Prática de criar valores novos em vez de alterar os existentes.
    - termo: Dados arrumados (tidy)
      def: Organização em que cada variável é uma coluna e cada observação uma linha [@wickham2014].
    seminario:
    - A mediana pode calcular-se por partes? Demonstra a tua resposta com um contraexemplo ou um algoritmo.
    - O estudo de Uesbeck usou C++. Desenha a experiência equivalente para JavaScript com estudantes de humanidades.
    - Que perguntas de investigação não se exprimem como filtro, transformação e resumo?
    leituras:
    - haverbeke2018
  gerar-html:
    seccoes:
    - tipo: historia
      titulo: O documento e as suas remediações
      md: |
        O HTML foi desenhado para documentos científicos: títulos, parágrafos, listas, ligações. Herdou do SGML a separação entre o que uma parte **é** e o modo como **aparece**, princípio que a guerra dos navegadores dos anos 1990 desrespeitou com etiquetas de cor e de tipo de letra, e que as folhas de estilo restauraram depois.

        @bolter1999 deram um enquadramento cultural a este processo. Um meio novo define-se por retomar os anteriores, e a essa retoma chamam *remediação*: a página web imitou a revista, a ficha digital imita a ficha de papel. A imitação oscila entre fazer esquecer o meio e exibi-lo. Uma ficha de coleção gerada por programa herda decisões do catálogo impresso que talvez não façam sentido no ecrã.
    - tipo: teoria
      titulo: A semântica serve quem não vê
      md: |
        Uma página é uma árvore com significado. O navegador constrói a partir dela uma segunda árvore, a de **acessibilidade**, que os leitores de ecrã percorrem. Um \`<button>\` aparece ali como botão, recebe foco e responde ao teclado; um \`<div>\` com aspeto de botão não aparece como nada.

        As recomendações do W3C organizam-se em quatro princípios [@wcag22]: o conteúdo tem de ser **percetível** (texto alternativo, contraste, legendas), **operável** (teclado, tempo suficiente), **compreensível** (língua declarada, comportamento previsível) e **robusto** (código que as tecnologias de apoio interpretam). Cada princípio tem critérios verificáveis em três níveis. Na União Europeia, o nível intermédio é a referência das obrigações legais dos organismos públicos.

        A segunda teoria a reter é a da **confiança**. Tudo o que vem dos dados e entra na página pode conter código. A distinção entre texto e marcação tem de ser imposta por ti.
    - tipo: metodo
      titulo: Fichas legíveis, acessíveis e seguras
      md: |
        1. **Estrutura primeiro:** \`article\` por objeto, um título por ficha com o nível certo, \`dl\` para pares campo e valor.
        2. **Escapa sempre** o texto dos dados: \`&\`, \`<\`, \`>\`, aspas. O modo de escapar depende do sítio (conteúdo, atributo, endereço), e a referência da OWASP detalha os casos [@owaspxss].
        3. **Prefere a API do documento** (\`textContent\`) à junção de cadeias, quando estiveres numa página real.
        4. **Texto alternativo com função:** diz o que a imagem acrescenta à ficha e não repete o título.
        5. **Declara a língua** e a mudança de língua (\`lang="fr"\` num título francês).
        6. **Trata a ausência com palavras:** "data desconhecida" em vez de um campo vazio.
        7. **Testa** com teclado, com um leitor de ecrã e com 200% de ampliação.
    - tipo: debate
      titulo: Cumprir a norma não chega
      md: |
        @power2012 pediram a pessoas cegas que usassem dezasseis sítios da web e registaram mais de mil problemas. Só cerca de metade estava coberta pelos critérios de sucesso das recomendações em vigor, e sítios conformes continuavam a ter muitos problemas. A conclusão é que as normas são um mínimo e não substituem os testes com pessoas.

        A discussão tem uma versão patrimonial. Descrever a imagem de um corpo, de uma cerimónia ou de uma violência não é uma operação neutra: que palavras se usam, o que se diz do género ou da origem de alguém numa fotografia sem legenda? O texto alternativo é um pequeno género de escrita curatorial.
    - tipo: caso
      titulo: Um milhão de páginas de entrada
      md: |
        A organização WebAIM analisa todos os anos, com uma ferramenta automática, as páginas de entrada de um milhão de sítios populares [@webaim]. Ano após ano, mais de nove em cada dez têm falhas detetáveis, e as mais frequentes são quase sempre as mesmas: contraste insuficiente, imagens sem texto alternativo, campos de formulário sem etiqueta, ligações vazias, botões vazios e falta de declaração da língua.

        São erros que um programa evita uma vez para todas as fichas. É a grande vantagem de gerar HTML a partir de dados: uma função bem escrita torna acessíveis 40 ou 40 000 objetos. O reverso também é verdadeiro.
    - tipo: tendencias
      titulo: Interfaces generosas
      md: |
        @whitelaw2015 criticou a caixa de pesquisa como porta única para coleções: é uma interface avarenta, que pede a pergunta antes de mostrar o que há. Propõe **interfaces generosas**, que oferecem amostras, panoramas e relações, para quem não sabe o que procurar. A ideia influenciou muitos sítios de museus e bibliotecas.

        @drucker2013 acrescenta uma dimensão teórica: a interface não é uma janela transparente para o conteúdo, é um acontecimento produzido no encontro entre quem lê e o sistema. Desenhar fichas é encenar uma leitura.
    codigo:
      titulo: Escapar, descrever, declarar
      md: |
        Um título com código escondido, um objeto sem data e um título em francês. Compara a ficha ingénua com a cuidada e procura onde a primeira deixaria passar um programa.
      code: |
        const objetos = [
          { titulo: "Lettre de Paris", lingua: "fr", ano: 1893, imagem: "carta.jpg", descricao: "Folha dobrada em quatro, com carimbo dos correios no verso" },
          { titulo: 'Leque <img src=x onerror="roubar()">', ano: null, imagem: "leque.jpg", descricao: "" },
        ];

        const escapar = (t) =>
          String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

        const ingenua = (o) => \`<div><b>\${o.titulo}</b> \${o.ano}<img src="\${o.imagem}"></div>\`;

        const cuidada = (o) => {
          const lingua = o.lingua ? \` lang="\${escapar(o.lingua)}"\` : "";
          return [
            "<article>",
            \`  <h3\${lingua}>\${escapar(o.titulo)}</h3>\`,
            \`  <img src="\${escapar(encodeURI(o.imagem))}" alt="\${escapar(o.descricao)}">\`,
            \`  <dl><dt>Data</dt><dd>\${o.ano === null ? "desconhecida" : escapar(o.ano)}</dd></dl>\`,
            "</article>",
          ].join("\\n");
        };

        for (const o of objetos) {
          console.log("INGÉNUA\\n" + ingenua(o));
          console.log("CUIDADA\\n" + cuidada(o) + "\\n");
        }
        const semDescricao = objetos.filter((o) => !o.descricao).length;
        console.log("Fichas cuja imagem ainda precisa de descrição:", semDescricao);
    termos:
    - termo: DOM
      def: Representação da página em árvore de objetos, que o JavaScript pode ler e alterar.
    - termo: Árvore de acessibilidade
      def: Versão da página que as tecnologias de apoio percorrem, derivada da semântica do HTML.
    - termo: Injeção de código (XSS)
      def: Execução de código contido em dados que foram inseridos na página sem tratamento [@owaspxss].
    - termo: Escapar
      def: Substituir caracteres com função sintática por representações que os tornam texto.
    - termo: Remediação
      def: Retoma de um meio por outro [@bolter1999].
    - termo: Interface generosa
      def: Interface que mostra a riqueza de uma coleção sem exigir uma pesquisa prévia [@whitelaw2015].
    seminario:
    - Escreve três textos alternativos para a mesma fotografia de arquivo, para três públicos. O que mudou, além da extensão?
    - Avalia a interface de uma coleção à luz do conceito de generosidade. O que esconde e a quem?
    - Se cumprir as recomendações resolve só metade dos problemas, deve a lei exigir testes com utilizadores?
    leituras:
    - haverbeke2018
  visualizar-colecao:
    seccoes:
    - tipo: historia
      titulo: Desenhar o tempo
      md: |
        A linha cronológica parece natural e tem data de invenção. @rosenberg2010 mostram que, durante séculos, o tempo se representou em tabelas, à maneira das crónicas de Eusébio, e que a linha com escala uniforme só se impôs em meados do século XVIII, com as cartas biográficas de Joseph Priestley, em que cada vida é um segmento. A novidade fez-se passar rapidamente por evidência.

        Nas coleções digitais, a linha do tempo tornou-se a visualização por omissão. @kraeutli2016 dedicou-lhe uma tese de doutoramento e tira uma conclusão com uso imediato: a visualização de dados culturais mostra, antes de tudo, a história da **catalogação**. As acumulações em anos redondos e os séculos vazios são, muitas vezes, efeitos de registo.
    - tipo: teoria
      titulo: Tarefas, granularidades e tempos
      md: |
        @shneiderman1996 condensou décadas de prática numa fórmula: primeiro a visão geral, depois aproximação e filtro, e por fim os pormenores a pedido. É também uma sequência de perguntas: que forma tem o conjunto, onde está o que me interessa, o que é este objeto.

        @windhager2019 reviram dezenas de sistemas para coleções patrimoniais e classificaram-nos por utilizadores, tarefas, granularidade (do objeto isolado à coleção inteira) e codificação do tempo. Notam que quase todos supõem um público especialista à procura de algo, e poucos servem quem quer vaguear.

        Num histograma de datas há três escolhas que fazem a figura: a **largura dos intervalos**, a **origem** do primeiro e o tratamento das datas incertas. "Século XVIII" não é 1750, embora muitas bases de dados o registem assim.
    - tipo: metodo
      titulo: Um histograma que resiste a perguntas
      md: |
        1. **Conta primeiro as datas em falta** e escreve esse número na legenda.
        2. **Separa datas exatas de estimadas.** Se a base não distingue, procura acumulações em múltiplos de 10, 25 e 50.
        3. **Experimenta três larguras** de intervalo e duas origens. Uma forma que só aparece numa delas não é um resultado.
        4. **Distribui a incerteza:** um objeto do século XVIII pode contar um décimo em cada década, em vez de um inteiro no meio.
        5. **Compara com uma referência.** Um pico no século XIX pode refletir produção, conservação ou gosto de quem colecionou.
        6. **Sobrepõe a data de aquisição,** quando existir. São duas histórias diferentes na mesma imagem.
        7. **Escreve a frase** que o gráfico autoriza e a que não autoriza.
    - tipo: debate
      titulo: O gráfico conta a história de quem?
      md: |
        Uma distribuição temporal de uma coleção parece falar do passado. Fala de quatro coisas ao mesmo tempo: o que se produziu, o que sobreviveu, o que se escolheu guardar e o que se registou. @drucker2011 diria que tratar estas camadas como dados sobre a produção é confundir *capta* com realidade.

        A posição pragmática responde que a mistura não impede a leitura, desde que se nomeie. Uma quebra na década de 1910 pode não dizer nada sobre a arte dessa época e dizer muito sobre a instituição que, na guerra ou na república, deixou de comprar. A pergunta muda de "o que se fazia?" para "o que se guardou?", e é uma boa pergunta.
    - tipo: caso
      titulo: Séculos com uma barra só
      md: |
        Na coleção desta lição, conta os objetos por década e depois por século. Por décadas, há picos isolados e muitos vazios. Por séculos, surge um pico nítido no século XVIII, com 16 dos 36 objetos, que sugere uma época de ouro.

        As duas imagens são corretas, e a segunda conta uma história que os dados não sustentam: com 36 objetos, o pico depende de poucas peças e do que cada instituição quis guardar. Kräutli encontrou o mesmo em coleções de grandes museus, com centenas de milhares de registos, em que os picos coincidiam com convenções como "cerca de 1900" [@kraeutli2016]. Aumentar a coleção não elimina o problema, torna-o mais nítido.
    - tipo: tendencias
      titulo: Da exploração à crítica
      md: |
        As revisões recentes apontam para sistemas que combinam escalas e perspetivas, com passagem contínua do conjunto para o objeto [@windhager2019], e para uma visualização que mostra as suas próprias condições: quantos registos ficaram de fora, quem catalogou, quando.

        No plano técnico, a declaração de gráficos em JSON [@satyanarayan2017] facilita partilhar a especificação ao lado da imagem. Um gráfico publicado passa a poder ser lido, alterado e contestado por outra pessoa, que é aquilo que se espera de um argumento.
    codigo:
      titulo: A mesma coleção, três histogramas
      md: |
        Muda a largura e a origem dos intervalos e observa quantas "tendências" aparecem. A segunda parte procura sinais de datas arredondadas: nesta coleção inventada não os há, nas reais são frequentes.
      code: |
        const { objetos } = dados.json("colecao.json");
        const anos = objetos.map((o) => o.ano).filter(Number.isFinite);
        console.log("Com data:", anos.length, "| sem data:", objetos.length - anos.length);

        function histograma(valores, largura, origem = 0) {
          const conta = {};
          const inicio = (a) => Math.floor((a - origem) / largura) * largura + origem;
          for (let i = inicio(Math.min(...valores)); i <= Math.max(...valores); i += largura) conta[\`\${i}–\${i + largura - 1}\`] = 0;
          for (const a of valores) conta[\`\${inicio(a)}–\${inicio(a) + largura - 1}\`] += 1;
          return conta;
        }

        grafico.barras(histograma(anos, 100), "Por século", "objetos", false);
        grafico.barras(histograma(anos, 50), "Por meio século", "objetos", false);
        grafico.barras(histograma(anos, 50, 25), "Por meio século, com a origem deslocada 25 anos", "objetos", false);

        for (const m of [5, 10, 25, 50]) {
          const n = anos.filter((a) => a % m === 0).length;
          console.log(\`Múltiplos de \${m}: \${n} (esperado ao acaso: \${(anos.length / m).toFixed(1)})\`);
        }
    termos:
    - termo: Histograma
      def: Gráfico que mostra quantos casos caem em cada intervalo de uma variável contínua.
    - termo: Visão geral primeiro
      def: Princípio de mostrar o conjunto, permitir filtrar e dar os pormenores a pedido [@shneiderman1996].
    - termo: Granularidade
      def: 'Escala a que se mostra a coleção: objeto, grupo, conjunto.'
    - termo: Acumulação em valores redondos
      def: Excesso de datas ou idades terminadas em 0 e 5, sinal de estimativa.
    - termo: Viés de sobrevivência
      def: Distorção que resulta de só se observar o que se conservou.
    seminario:
    - Que gráfico mostraria ao mesmo tempo a data de produção e a data de aquisição? Desenha-o e diz o que se aprende.
    - Discute a escolha entre atribuir "século XVIII" a 1750 e distribuí-lo por cem anos. Que leitura favorece cada uma?
    - Uma coleção mostra poucos objetos feitos por mulheres. Enumera cinco explicações e a informação necessária para distinguir entre elas.
    leituras:
    - cse512
`;export{e as default};