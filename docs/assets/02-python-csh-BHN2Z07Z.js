var e=`course: python-csh
lessons:
  introducao-python:
    seccoes:
    - tipo: historia
      titulo: Uma linguagem desenhada para ser lida
      md: |
        O Python nasceu em Amesterdão no fim dos anos 1980, no centro de investigação CWI, onde Guido van Rossum tinha trabalhado no ABC, uma linguagem de ensino. Herdou dela a indentação com significado e a preocupação com quem lê. O texto conhecido como *Zen of Python* resume a filosofia em aforismos, entre eles "a legibilidade conta" e "face à ambiguidade, recusa a tentação de adivinhar" [@pep20].

        A adoção pela ciência veio por acumulação de ferramentas. @perez2007 criaram uma consola interativa pensada para o ciclo de quem investiga (experimentar, ver, corrigir), que deu origem aos cadernos Jupyter. O NumPy trouxe tabelas de números com operações rápidas e tornou-se a base comum de quase todas as bibliotecas de dados [@harris2020]. A linguagem ganhou por ser uma boa cola entre comunidades, e não por ser a mais rápida.
    - tipo: teoria
      titulo: O custo de escrever e o custo de executar
      md: |
        Uma linguagem **interpretada** e de tipagem dinâmica executa mais devagar do que uma compilada, mas escreve-se mais depressa. @prechelt2000 comparou dezenas de soluções do mesmo problema em sete linguagens e verificou que as escritas em linguagens de *script* exigiam cerca de metade do tempo de programação e metade das linhas, com maior consumo de memória. A variação entre pessoas era maior do que a variação entre linguagens.

        Em investigação, a análise corre poucas vezes e é lida muitas. O critério económico favorece, por isso, a clareza. Quando a velocidade importa, o trabalho pesado passa para código compilado que o Python apenas comanda: \`sum\` sobre uma lista e a soma de um vetor NumPy parecem iguais e têm custos muito diferentes, porque a segunda percorre a memória sem voltar ao interpretador.
    - tipo: metodo
      titulo: Da contagem à afirmação
      md: |
        Dizer "46,7% vivem em casa arrendada" quando 28 em 60 pessoas o disseram é uma conta certa e uma frase incompleta. Três perguntas transformam-na numa afirmação:

        1. **Qual é a base?** 60 respostas válidas, de quantas pessoas contactadas?
        2. **Com que precisão?** Se a amostra fosse aleatória, o intervalo de confiança a 95% iria de cerca de 35% a 59%. Uma casa decimal sugere uma precisão que não existe.
        3. **Para quem vale?** Sem amostragem probabilística, o intervalo descreve incerteza de cálculo, e não cobre o viés de quem respondeu.

        O intervalo mais ensinado (estimativa ± 1,96 erros-padrão) comporta-se mal com amostras pequenas e proporções extremas. @brown2001 recomendam alternativas, entre elas a de @wilson1927, que nunca ultrapassa 0 nem 1. O laboratório calcula-a de raiz.
    - tipo: debate
      titulo: Percentagens que enganam sem mentir
      md: |
        @gigerenzer2007 mostram que médicos, jornalistas e doentes interpretam mal estatísticas corretas quando são apresentadas em certos formatos. "Duplica o risco" pode querer dizer passar de 1 para 2 em 7000. A recomendação é usar **frequências naturais** ("28 em cada 60 pessoas"), dar sempre o valor absoluto a par do relativo e dizer a quem se refere a percentagem.

        Outra discussão é sobre a ferramenta. O Python tornou-se a escolha por omissão em muitos cursos, mas o R mantém vantagens claras em estatística de inquéritos, e a folha de cálculo continua adequada para tarefas curtas com verificação visual. Convém separar o argumento metodológico do argumento de moda.
    - tipo: caso
      titulo: O que acontece a um milhão de cadernos
      md: |
        @pimentel2019 recolheram cerca de 1,4 milhões de cadernos Jupyter públicos e tentaram executá-los de novo. Só uma parte pequena, próxima de um quarto dos que tinham condições para ser testados, correu sem erro até ao fim, e uma percentagem muito menor, à volta de 4%, produziu os mesmos resultados.

        Duas causas repetem-se: células executadas fora de ordem, que deixam no caderno valores que o código escrito já não produz, e bibliotecas sem versão indicada. O remédio é um hábito de dez segundos: antes de partilhar, reiniciar e correr tudo de cima a baixo.
    - tipo: tendencias
      titulo: O Python fora do computador de quem investiga
      md: |
        Duas mudanças recentes alteram o acesso. A primeira é a execução no navegador através de WebAssembly, como nesta aplicação: o interpretador corre no dispositivo do leitor, sem instalação nem servidor, e os dados não saem dali, o que tem interesse direto quando são sensíveis. A segunda é a normalização das operações sobre vetores entre bibliotecas, que @harris2020 apresentam como condição para que o mesmo código corra em processadores gráficos ou em máquinas distribuídas.

        Fica por resolver a **fragilidade do ecossistema**: muita ciência depende de bibliotecas mantidas por poucas pessoas, sem financiamento estável.
    codigo:
      titulo: Um intervalo de confiança escrito de raiz
      md: |
        A função implementa o intervalo de Wilson. Repara no que acontece à largura quando a amostra passa de 60 para 600 e no que acontece nos extremos.
      code: |
        from math import sqrt

        def intervalo_wilson(sucessos, n, z=1.96):
            """Intervalo de confiança de Wilson para uma proporção (z = 1,96 para 95%)."""
            p = sucessos / n
            centro = (p + z**2 / (2 * n)) / (1 + z**2 / n)
            margem = z * sqrt(p * (1 - p) / n + z**2 / (4 * n**2)) / (1 + z**2 / n)
            return max(0, centro - margem), min(1, centro + margem)

        for sucessos, n in [(28, 60), (280, 600), (1, 60), (0, 60)]:
            baixo, alto = intervalo_wilson(sucessos, n)
            print(f"{sucessos:>3} em {n:>3}: {sucessos / n:.1%}, entre {baixo:.1%} e {alto:.1%}")
    termos:
    - termo: Linguagem interpretada
      def: Linguagem cujas instruções são executadas por outro programa, sem uma etapa prévia de compilação para a máquina.
    - termo: Caderno computacional
      def: Documento que junta código, resultados e texto e que se executa célula a célula.
    - termo: Intervalo de confiança
      def: Intervalo obtido por um procedimento que, em amostras repetidas, contém o valor verdadeiro na percentagem de vezes indicada.
    - termo: Frequência natural
      def: Apresentação de um resultado como contagem numa base concreta ("3 em cada 100") [@gigerenzer2007].
    - termo: WebAssembly
      def: Formato binário que permite executar no navegador programas escritos noutras linguagens.
    seminario:
    - O estudo de Prechelt é de 2000. Que partes da conclusão esperarias que se mantivessem hoje e como o testarias?
    - Reescreve um parágrafo de resultados de um artigo que conheças em frequências naturais. O que muda na força da afirmação?
    - Que responsabilidade tem um projeto de investigação para com as bibliotecas de que depende?
    leituras:
    - mit60001
  textos:
    seccoes:
    - tipo: historia
      titulo: De 128 sinais a todas as escritas
      md: |
        Os primeiros computadores guardavam texto com códigos de seis ou sete bits. O ASCII, dos anos 1960, reservou 128 posições, suficientes para o inglês e sem lugar para um *ã*. Cada país e cada fabricante preencheu o espaço seguinte à sua maneira, e um ficheiro português aberto com a tabela errada mostrava "informaÃ§Ã£o" em vez de "informação".

        O Unicode, a partir de 1991, separou duas questões que andavam misturadas: que **carácter** é (um número único por sinal, para todas as escritas) e como se **codifica** em bytes (UTF-8, na maioria dos casos). A separação resolve quase tudo e deixa uma armadilha: o *é* pode ser um sinal único ou a sequência *e* mais acento. São iguais para quem lê e diferentes para o programa. As **formas de normalização** existem para isso [@unicode15].
    - tipo: teoria
      titulo: O que é um texto, afinal?
      md: |
        @derose1990 defenderam que um texto é uma *hierarquia ordenada de objetos de conteúdo*: capítulos com parágrafos, parágrafos com frases. A tese justificou a marcação estrutural e foi logo posta à prova por textos em que as hierarquias se cruzam: versos e frases, páginas e capítulos.

        Para o programa, um texto é ainda menos do que isso: uma sequência de caracteres. Tudo o que reconheces como palavra, frase ou fala tem de ser reconstruído. Isto é especialmente sério numa entrevista, que já chega ao ficheiro como resultado de uma transformação. @bucholtz2000 mostra que transcrever envolve decisões interpretativas (o que se regista) e representacionais (como se escreve), e que nenhuma é neutra: escrever "tá" ou "está" muda a imagem social de quem fala.
    - tipo: metodo
      titulo: Procurar passagens com critério
      md: |
        Procurar "contrato" em quatro entrevistas é um problema de **recuperação de informação**, e a área tem vocabulário para o avaliar [@manning2008]:

        1. **Normaliza** os textos para a mesma forma Unicode e guarda o original.
        2. **Decide a unidade** a devolver: frase, turno de fala ou parágrafo. Sem os turnos, atribuis a uma pessoa o que disse a entrevistadora.
        3. **Constrói a interrogação** por etapas: a palavra, as formas flexionadas, os sinónimos do terreno ("recibos verdes", "a termo", "a papelada").
        4. **Mede as duas falhas:** passagens devolvidas que não interessam (precisão) e passagens que interessam e não foram devolvidas (cobertura). A segunda só se conhece lendo pelo menos uma entrevista inteira.
        5. **Regista a interrogação** com a data, como registarias uma cota de arquivo.
    - tipo: debate
      titulo: O silêncio não tem carácter
      md: |
        A procura por palavras privilegia o que foi dito com as palavras esperadas. Uma pessoa pode descrever precariedade durante dez minutos sem usar o termo, e as hesitações, os risos e as pausas costumam desaparecer na transcrição. A análise computacional herda essa seleção e torna-a invisível, porque trabalha sobre um ficheiro que parece completo.

        Há quem responda com sistemas de transcrição muito detalhados, que são caros e difíceis de processar. @bucholtz2000 propõe outra saída: uma transcrição **reflexiva**, que declara as suas convenções e as justifica pela pergunta, sem fingir transparência.
    - tipo: caso
      titulo: Quem é bem transcrito pela máquina
      md: |
        @koenecke2020 submeteram entrevistas com pessoas negras e brancas dos Estados Unidos a cinco serviços comerciais de reconhecimento de fala. A taxa média de erro foi quase o dobro para falantes negros (0,35 contra 0,19 de palavras erradas). Os autores atribuem a diferença sobretudo aos modelos acústicos, treinados com poucas gravações de inglês afro-americano.

        Se o teu corpus de entrevistas for transcrito assim, a contagem de palavras fica enviesada **antes** de a análise começar, e o enviesamento está correlacionado com o grupo que queres comparar. A verificação é direta: transcreve à mão uma amostra de cada grupo e compara as taxas de erro.
    - tipo: tendencias
      titulo: Transcrição automática e as suas invenções
      md: |
        Os modelos treinados com centenas de milhares de horas de áudio, como o descrito por @radford2023, tornaram a transcrição automática utilizável em muitas línguas, incluindo o português. Baixou o custo e surgiu um erro novo. @koenecke2024 encontraram, em cerca de 1% dos segmentos analisados, frases inteiras que ninguém disse, e perto de 40% dessas invenções eram potencialmente danosas. Eram mais frequentes em gravações com pausas longas.

        Um erro de reconhecimento deixa um rasto que se nota; uma frase inventada lê-se bem. Para investigação, a transcrição automática é um rascunho que se revê com o áudio, e a decisão de enviar gravações para um serviço externo tem de estar no consentimento informado.
    codigo:
      titulo: Iguais para ti, diferentes para o programa
      md: |
        A mesma palavra escrita com duas sequências Unicode, e o efeito numa contagem. A normalização NFC junta as duas; retirar os acentos (via NFD) é outra decisão, com custos em português.
      code: |
        import unicodedata
        from collections import Counter

        composta = "caf\\u00e9"      # é num só carácter
        decomposta = "cafe\\u0301"   # e + acento agudo combinante
        print(composta, decomposta, "| iguais?", composta == decomposta, "| comprimentos:", len(composta), len(decomposta))

        textos = [composta, decomposta, composta]
        print("Sem normalizar:", Counter(textos).most_common())
        print("Com NFC:       ", Counter(unicodedata.normalize("NFC", t) for t in textos).most_common())

        def sem_acentos(t):
            return "".join(c for c in unicodedata.normalize("NFD", t) if not unicodedata.combining(c))

        # O preço de retirar os acentos em português
        for a, b in [("avó", "avô"), ("sé", "se"), ("está", "esta")]:
            print(a, "/", b, "->", sem_acentos(a), "/", sem_acentos(b), "| confundem-se:", sem_acentos(a) == sem_acentos(b))
    termos:
    - termo: Ponto de código
      def: Número que o Unicode atribui a cada carácter abstrato.
    - termo: UTF-8
      def: Codificação que representa cada ponto de código com um a quatro bytes e é compatível com o ASCII.
    - termo: Normalização Unicode
      def: Conversão de sequências equivalentes para uma forma única (NFC, NFD) [@unicode15].
    - termo: Turno de fala
      def: Intervenção contínua de um participante numa conversa.
    - termo: Transcrição reflexiva
      def: Transcrição que explicita e justifica as suas convenções [@bucholtz2000].
    - termo: Taxa de erro de palavra
      def: Substituições, omissões e inserções divididas pelo número de palavras da referência.
    seminario:
    - Transcreve trinta segundos de conversa de duas maneiras, para uma análise de conteúdo e para uma análise da conversa. Que dados existem só numa delas?
    - A cobertura de uma procura só se conhece lendo tudo. Que procedimento de amostragem permite estimá-la com esforço razoável?
    - Deve um comité de ética aceitar transcrição automática em serviços externos? Em que condições?
    leituras:
    - jurafsky2025
  limpar-dados:
    seccoes:
    - tipo: historia
      titulo: Ligar registos antes de haver identificadores
      md: |
        O problema de reconhecer que dois registos falam da mesma pessoa surgiu na saúde pública dos anos 1950, com a ligação de nascimentos, casamentos e óbitos. @fellegi1969 deram-lhe a forma estatística que ainda se usa: cada campo comparado aumenta ou diminui a probabilidade de se tratar da mesma entidade, com um peso que depende da raridade do valor. Coincidir no apelido "Silva" diz pouco; coincidir em "Sarmento" diz mais.

        A expressão *limpeza de dados* generalizou-se depois, com os armazéns de dados das empresas nos anos 1990, e trouxe uma metáfora de higiene que é preciso vigiar: supõe que a variação é sujidade. A história das duas palavras explica uma tensão que ainda existe entre quem quer **identificar** (a mesma pessoa em dois registos) e quem quer **uniformizar** (um só valor por coluna).
    - tipo: teoria
      titulo: Rastrear, diagnosticar, tratar
      md: |
        @vandenbroeck2005 descrevem a limpeza como um ciclo de três fases: **rastreio** (procurar valores em falta, em excesso, inconsistentes ou estranhos), **diagnóstico** (perceber se são erros, extremos verdadeiros ou valores corretos inesperados) e **tratamento** (corrigir, apagar ou deixar). A fase esquecida é a segunda. Uma idade de 103 anos é rara, e não está errada por isso.

        A harmonização de grafias assenta em medidas de distância entre textos. A mais conhecida, a **distância de edição**, conta as inserções, remoções e substituições necessárias para passar de um texto a outro [@navarro2001]. "Lisboa" e "lisboa " estão a duas operações. "Lx" e "Lisboa" estão a cinco, e no entanto são o mesmo sítio, enquanto "Faro" e "Fafe" estão a duas e não são. Nenhuma distância substitui o conhecimento do domínio.
    - tipo: metodo
      titulo: Um protocolo reversível
      md: |
        1. **Nunca escrevas sobre o original.** Cria uma coluna nova (\`regiao_norm\`) e mantém a antiga.
        2. **Faz o inventário** dos valores distintos e das suas frequências antes de decidir o que quer que seja.
        3. **Normalizações seguras primeiro:** espaços, maiúsculas, forma Unicode.
        4. **Tabela de correspondências** para o resto ("Lx" → "Lisboa"), num ficheiro à parte, com quem decidiu e quando.
        5. **Deixa os casos duvidosos assinalados.** "Vila Nova" não se resolve sem mais informação.
        6. **Relata o efeito:** quantos registos mudaram em cada passo e se alguma conclusão se altera com e sem a limpeza.

        A última regra transforma a limpeza em **análise de sensibilidade**, e é a que mais raramente aparece nos artigos.
    - tipo: debate
      titulo: Contra a limpeza
      md: |
        No ensaio com esse título, @rawson2019 observam que a expressão "limpar os dados" esconde o trabalho e a perda. Partem de um projeto sobre ementas de restaurantes da Biblioteca Pública de Nova Iorque, em que juntar as variantes do nome de um prato apagava precisamente aquilo que interessava à história: como se escrevia, onde e quando. Propõem **indexar** em vez de limpar, ou seja, criar uma estrutura que ligue as variantes e as preserve.

        A posição não é contra a normalização. É contra a ideia de que há um estado limpo e único, independente da pergunta. Para calcular rendas médias por região, "Lx" e "Lisboa" devem ser o mesmo; para estudar como as pessoas nomeiam o lugar onde vivem, a diferença é o dado.
    - tipo: caso
      titulo: Seguir pessoas de um recenseamento para o seguinte
      md: |
        A história económica liga recenseamentos separados por décadas para estudar mobilidade social. @abramitzky2021 compararam vários métodos automáticos com ligações feitas por pessoas treinadas e concluíram que os algoritmos mais exigentes têm poucas ligações falsas, à custa de perderem muitas verdadeiras, e que as estimativas de mobilidade resistem razoavelmente à escolha do método.

        O problema que sobra é de **representatividade**: liga-se mais facilmente quem tem nome raro, idade declarada com cuidado e não mudou de apelido. As mulheres que casaram desaparecem das séries. A limpeza decide, aqui, quem tem história.
    - tipo: tendencias
      titulo: Resolver entidades com incerteza
      md: |
        A resolução de entidades moderna deixou de devolver uma tabela única. @binette2022 passam em revista os métodos bayesianos, que produzem uma distribuição de ligações possíveis e permitem propagar essa incerteza até à conclusão final, e apontam a **avaliação** como o ponto fraco da área: raramente há uma amostra verdadeira com que comparar.

        Os modelos de linguagem começaram a ser usados para propor correspondências, com bons resultados em casos que exigem conhecimento do mundo ("Lx" é Lisboa). O protocolo de cima mantém-se: propõem, alguém decide e fica registado.
    codigo:
      titulo: A distância não sabe geografia
      md: |
        Distância de edição por programação dinâmica e propostas de correspondência para grafias soltas. Vê em que casos a proposta mais próxima está errada e onde o programa deve calar-se.
      code: |
        def distancia(a, b):
            """Número mínimo de inserções, remoções e substituições (Levenshtein)."""
            anterior = list(range(len(b) + 1))
            for i, ca in enumerate(a, 1):
                atual = [i]
                for j, cb in enumerate(b, 1):
                    atual.append(min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + (ca != cb)))
                anterior = atual
            return anterior[-1]

        regioes = ["Lisboa", "Porto", "Braga", "Faro", "Évora"]
        grafias = ["lisboa ", "LISBOA", "Lx", "Pôrto", "Bragança", "Fafe", "Evora"]

        for g in grafias:
            limpa = g.strip().lower()
            ordem = sorted((distancia(limpa, r.lower()), r) for r in regioes)
            d, melhor = ordem[0]
            semelhanca = 1 - d / max(len(limpa), len(melhor))
            decisao = melhor if semelhanca >= 0.75 else "rever à mão"
            print(f"{g!r:<11} mais próxima: {melhor:<7} distância {d}  semelhança {semelhanca:.2f}  -> {decisao}")
    termos:
    - termo: Ligação de registos
      def: Identificação dos registos que se referem à mesma entidade, dentro de um ficheiro ou entre ficheiros [@fellegi1969].
    - termo: Distância de edição
      def: Número mínimo de operações elementares que transformam uma sequência noutra.
    - termo: Análise de sensibilidade
      def: Repetição da análise com decisões alternativas, para ver se a conclusão se mantém.
    - termo: Forma normalizada
      def: Representante escolhido para um conjunto de variantes, guardado ao lado delas.
    - termo: Proveniência
      def: Registo da origem de um valor e das transformações por que passou.
    seminario:
    - Aplica o argumento de Rawson e Muñoz a uma variável dos teus dados. Que história se perde quando a normalizas?
    - As ligações automáticas perdem mais mulheres do que homens. Como corrigirias as conclusões, sabendo que não podes recuperar os registos?
    - Que informação deve acompanhar uma tabela de correspondências para que outra equipa a possa reutilizar?
    leituras:
    - phopenrefine
  ficheiros-csv:
    seccoes:
    - tipo: historia
      titulo: Tabelas, da argila à célula
      md: |
        A tabela é uma tecnologia intelectual muito mais antiga do que o computador: linhas e colunas ordenavam cálculos na Mesopotâmia há cerca de quatro mil anos. @campbellkelly2003 conta como a folha de cálculo eletrónica, a partir do VisiCalc de 1979, transformou uma prática contabilística num meio geral de pensar com números, em que uma alteração se propaga imediatamente.

        O CSV corre ao lado dessa história e quase sem autor. Usava-se há décadas quando, em 2005, a RFC 4180 descreveu as suas regras habituais, avisando que documentava uma prática e não criava uma norma [@rfc4180]. É por isso que "abrir um CSV" ainda dá problemas: há ficheiros com ponto e vírgula, com vírgula decimal, com aspas por fechar e com três linhas de título.
    - tipo: teoria
      titulo: Um formato sem semântica
      md: |
        O CSV guarda **posições e texto**. Não diz o tipo de cada coluna, nem a unidade, nem o que significa uma célula vazia. A sua força é a mesma que a fraqueza: qualquer programa o lê, agora e daqui a trinta anos, porque não supõe nada.

        A informação que falta tem de viver noutro lado. O W3C propôs um modelo em que um ficheiro de metadados acompanha a tabela e declara tipos, chaves e unidades [@w3ccsvw]. A folha de cálculo resolve o problema ao contrário: junta ao valor o formato, a fórmula, a cor e o comentário, e mistura quatro camadas que só uma pessoa sabe separar. Uma célula amarela que significa "por confirmar" é um dado que se perde ao exportar.
    - tipo: metodo
      titulo: Regras para tabelas que outra pessoa vai ler
      md: |
        @broman2018 reuniram recomendações simples e com muito efeito:

        1. uma célula, um valor (nunca "12 (est.)");
        2. datas no formato \`AAAA-MM-DD\`;
        3. nomes de colunas curtos, sem espaços nem acentos, explicados num dicionário à parte;
        4. nenhuma célula vazia por preguiça: escolhe um código para "em falta" e usa-o sempre;
        5. um retângulo por ficheiro, sem totais no fim nem tabelas ao lado;
        6. nenhum cálculo no ficheiro de dados primários;
        7. cor e negrito nunca como informação.

        Ao ler com Python, declara a codificação (\`encoding="utf-8"\`) e o separador, converte os tipos de forma explícita e **conta** as linhas lidas, comparando com o que esperavas. O \`csv.DictReader\` devolve tudo como texto, e essa franqueza é uma vantagem.
    - tipo: debate
      titulo: A folha de cálculo é o problema?
      md: |
        @panko1998 reviu auditorias e experiências e encontrou erros na grande maioria das folhas de cálculo com dimensão considerável, com taxas por célula semelhantes às de outras tarefas humanas complexas. A novidade não está na taxa, está na confiança: quem as constrói raramente as verifica.

        O argumento contrário também tem peso. A folha de cálculo é a ferramenta de programação mais usada no mundo, deixa ver os dados e é partilhada por equipas em que nem todas as pessoas programam. A conclusão sensata é dividir funções: folha de cálculo para **recolher e ver**, com validação de entrada, e código para **transformar e analisar**.
    - tipo: caso
      titulo: Dezasseis mil casos fora da folha
      md: |
        No outono de 2020, a autoridade de saúde inglesa importava resultados de testes à COVID-19 a partir de ficheiros CSV para um formato antigo de folha de cálculo, limitado a 65 536 linhas. As que não cabiam foram cortadas sem aviso. Quase 16 000 casos positivos ficaram temporariamente fora do sistema de rastreio de contactos.

        @fetzer2021 usaram o acidente como experiência natural: compararam zonas mais e menos afetadas pela falha e estimaram que o atraso no rastreio esteve associado a um número considerável de infeções e mortes adicionais. Um erro de formato tornou-se variável independente. A verificação que faltou é a mais barata de todas: linhas à saída iguais às linhas à entrada.
    - tipo: tendencias
      titulo: Ler ficheiros que ninguém descreveu
      md: |
        @ziemann2016 encontraram nomes de genes convertidos em datas pela folha de cálculo ("SEPT2" passa a 2 de setembro) em cerca de um quinto dos artigos com listas de genes em ficheiros suplementares. Cinco anos depois, a situação não tinha melhorado [@abeysooriya2021], e a comissão de nomenclatura acabou por mudar o nome de alguns genes: foi mais fácil alterar a biologia do que o programa.

        Do lado da computação, estuda-se como adivinhar a estrutura de ficheiros mal formados. @vandenburg2019 combinam padrões de linhas e de tipos para detetar o separador e as aspas e obtêm resultados muito acima do que faz a biblioteca do Python. A dificuldade mostra o que se poupa quando quem produz o ficheiro o descreve.
    codigo:
      titulo: O mesmo ficheiro, três leituras
      md: |
        Um CSV europeu com ponto e vírgula, vírgula decimal, um campo com quebra de linha e um valor em falta. A primeira leitura não dá erro nenhum, e é esse o problema.
      code: |
        import csv, io

        bruto = '''concelho;renda;nota
        Lisboa;1509,50;"inclui
        condomínio"
        Porto;1210,00;
        Braga;;"sem resposta; repetir"
        '''

        print("Linhas de texto:", len(bruto.strip().splitlines()))

        errada = list(csv.DictReader(io.StringIO(bruto)))
        print("Separador errado:", len(errada), "registos, colunas:", list(errada[0])[:1])

        certa = list(csv.DictReader(io.StringIO(bruto), delimiter=";"))
        print("Separador certo: ", len(certa), "registos, colunas:", list(certa[0]))

        def numero(texto):
            """Converte '1509,50' em 1509.5 e devolve None quando não há valor."""
            texto = texto.strip()
            return float(texto.replace(".", "").replace(",", ".")) if texto else None

        rendas = [numero(r["renda"]) for r in certa]
        validas = [r for r in rendas if r is not None]
        print("Rendas:", rendas)
        print(f"Média de {len(validas)} valores em {len(rendas)} registos: {sum(validas) / len(validas):.2f}")
    termos:
    - termo: Delimitador
      def: Carácter que separa os campos de uma linha; em Portugal é frequente o ponto e vírgula, porque a vírgula é decimal.
    - termo: Metadados
      def: 'Informação sobre os dados: origem, tipos, unidades, licença e significado das ausências.'
    - termo: Codificação de caracteres
      def: Correspondência entre sequências de bytes e caracteres, que tem de ser conhecida para ler um ficheiro.
    - termo: Validação de entrada
      def: Regras que impedem o registo de valores fora do domínio.
    - termo: Experiência natural
      def: Situação em que um acontecimento exterior reparte casos por condições de forma próxima do acaso.
    seminario:
    - Escolhe uma folha de cálculo do teu trabalho e enumera a informação que está em cores, posições ou comentários. Como a passarias para colunas?
    - A mudança de nome dos genes foi uma derrota ou uma boa solução de engenharia? Que lição tira para as normas de dados em humanidades?
    - Que verificações colocarias entre a exportação de um inquérito e a primeira análise?
    leituras:
    - broman2018
  analisar-inqueritos:
    seccoes:
    - tipo: historia
      titulo: Do levantamento social à sondagem
      md: |
        O inquérito moderno nasceu de duas práticas. A primeira foi o levantamento social do fim do século XIX, com reformadores que contavam pobres casa a casa. A segunda foi a sondagem de opinião e de mercado, que nos anos 1930 aprendeu a dispensar a contagem completa graças à amostragem. @converse1987 reconstrói a passagem destas práticas para a universidade e mostra que as técnicas (a escala, o entrevistador treinado, a amostra por áreas) vieram muitas vezes da administração e do comércio.

        Um episódio ficou como lição. Em 1936, a revista *Literary Digest* recebeu mais de dois milhões de respostas e previu a vitória do candidato errado nas presidenciais dos Estados Unidos. Sondagens com amostras muito mais pequenas e mais bem construídas acertaram. O número de respostas não compensa a forma como se chegou a elas.
    - tipo: teoria
      titulo: O erro total de um inquérito
      md: |
        A teoria que organiza a área chama-se **erro total do inquérito** [@groves2010]. Entre a realidade e a estatística publicada há duas cadeias:

        - **Medida:** construto → pergunta → resposta → dado editado. Em cada passo pode entrar erro: a pergunta não mede o que se queria, a pessoa não se lembra ou diz o que fica bem, a codificação troca valores.
        - **Representação:** população → base de amostragem → amostra → respondentes → ajustamentos. Também aqui há perdas: quem não consta da lista, quem não atende, quem recusa.

        Cada fonte tem uma parte **sistemática** (viés) e uma parte **variável** (variância). A margem de erro que os jornais publicam cobre só uma: a variância de amostragem. Um cruzamento em Python herda todas as outras sem as assinalar.

        A tabela cruzada, por seu lado, responde a uma pergunta precisa: a distribuição da coluna é a mesma em todas as linhas? Dizer que não é não explica porquê, nem em que sentido corre a influência.
    - tipo: metodo
      titulo: Do ficheiro ao cruzamento
      md: |
        1. **Lê o questionário** antes do ficheiro. Vê a formulação exata, a ordem das perguntas e quem foi autorizado a saltar cada uma.
        2. **Descreve cada variável sozinha:** frequências, em falta incluídos.
        3. **Escolhe a base das percentagens.** Percentagens na direção da variável explicativa: se a pergunta é "a satisfação varia com a situação habitacional?", cada situação soma 100%.
        4. **Mostra sempre o n** por linha. Uma percentagem sobre oito pessoas muda doze pontos quando uma delas muda de resposta.
        5. **Mede a força da associação,** e não só a sua existência. O V de Cramér varia entre 0 e 1, e @cohen1988 dá pontos de referência que servem apenas quando não há outros melhores no teu campo.
        6. **Procura a terceira variável:** repete a tabela por idade ou por região. Se a relação desaparece ou se inverte, o cruzamento inicial enganava.
    - tipo: debate
      titulo: A opinião pública existe?
      md: |
        @bourdieu1973 atacou três pressupostos das sondagens: que toda a gente pode ter uma opinião sobre qualquer assunto, que todas as opiniões têm o mesmo peso e que há consenso sobre as perguntas que merecem ser feitas. As não-respostas, que o tratamento habitual elimina, seriam a informação mais importante, porque se distribuem segundo o capital escolar e o género.

        A investigação experimental deu razão a parte da crítica por outra via. @schuman1981 variaram ao acaso a forma das perguntas e obtiveram diferenças grandes: oferecer a opção "não sei", trocar "proibir" por "não permitir" ou mudar a ordem altera os resultados. As relações entre variáveis resistem melhor do que as percentagens simples, o que é um bom argumento para confiar mais em cruzamentos do que em totais.
    - tipo: caso
      titulo: Duzentas e cinquenta mil respostas e uma estimativa pior
      md: |
        Na primavera de 2021, duas grandes sondagens norte-americanas, uma delas com cerca de 250 mil respostas por semana, sobrestimaram a vacinação contra a COVID-19 em muitos pontos percentuais: 17 no pior caso, em maio. Uma terceira, com cerca de mil pessoas e um método mais cuidado, acertou.

        @bradley2021 decompõem o erro em três fatores: a qualidade dos dados (a correlação entre responder e estar vacinado), a quantidade e a dificuldade do problema. Mostram que uma correlação minúscula basta para reduzir as 250 mil respostas ao equivalente a uma dezena de respostas escolhidas ao acaso. Chamam-lhe o *paradoxo dos grandes dados*: quanto maior o ficheiro enviesado, mais estreito o intervalo de confiança e mais certa a conclusão errada.
    - tipo: tendencias
      titulo: Amostras que ninguém sorteou e respostas que ninguém deu
      md: |
        As taxas de resposta desceram tanto que a amostra probabilística pura é hoje um ideal raro. Uma linha de trabalho aceita amostras não probabilísticas e corrige-as por modelação: @wang2015 previram eleições a partir de utilizadores de uma consola de jogos, um público muito enviesado, usando regressão multinível com pós-estratificação.

        Outra linha, mais polémica, substitui pessoas por modelos de linguagem. @argyle2023 mostram que um modelo condicionado por perfis sociodemográficos reproduz alguns padrões de grupos norte-americanos. @bisbee2024 respondem que as respostas sintéticas têm menos variação do que as reais, que as relações entre variáveis saem diferentes e que os resultados mudam com a instrução e com a data. Para estudar pessoas, o modelo pode servir para testar um questionário e não para o responder.
    codigo:
      titulo: Associação, tamanho e acaso
      md: |
        Calcula o V de Cramér para a relação entre situação habitacional e satisfação e depois baralha as respostas mil vezes, para ver que valores apareceriam se não houvesse relação nenhuma. É um **teste de permutação**, sem fórmulas de distribuição. A associação é muito mais forte do que encontrarias num inquérito real, porque o ficheiro é fictício.
      code: |
        import csv, random
        from collections import Counter
        from math import sqrt

        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            pessoas = [p for p in csv.DictReader(f) if p["situacao"] and p["satisfacao"]]

        situacao = [p["situacao"] for p in pessoas]
        satisfeito = [int(p["satisfacao"]) >= 4 for p in pessoas]

        def v_cramer(a, b):
            n, la, lb, pares = len(a), Counter(a), Counter(b), Counter(zip(a, b))
            qui2 = sum((pares[x, y] - la[x] * lb[y] / n) ** 2 / (la[x] * lb[y] / n) for x in la for y in lb)
            return sqrt(qui2 / (n * (min(len(la), len(lb)) - 1)))

        for s, n in Counter(situacao).most_common():
            k = sum(1 for x, y in zip(situacao, satisfeito) if x == s and y)
            print(f"{s:<24} n = {n:>2}  satisfeitas: {k:>2}  ({k / n:.0%})")

        observado = v_cramer(situacao, satisfeito)
        random.seed(2026)
        acaso = []
        for _ in range(1000):
            baralhado = satisfeito[:]
            random.shuffle(baralhado)
            acaso.append(v_cramer(situacao, baralhado))

        print("V de Cramér observado:", round(observado, 2))
        print("Valor mediano com respostas baralhadas:", round(sorted(acaso)[500], 2))
        print("Proporção de baralhamentos com V igual ou maior:", sum(v >= observado for v in acaso) / 1000)
    termos:
    - termo: Erro total do inquérito
      def: Soma de todas as fontes de erro, de medida e de representação, entre a população e a estatística publicada [@groves2009].
    - termo: Base de amostragem
      def: Lista ou procedimento de que se extrai a amostra; quem não consta nunca pode ser selecionado.
    - termo: Não-resposta
      def: Falta de dados de uma pessoa (total) ou de uma pergunta (parcial).
    - termo: V de Cramér
      def: Medida de associação entre variáveis categóricas, entre 0 e 1, derivada do qui-quadrado.
    - termo: Teste de permutação
      def: Teste que compara o valor observado com os obtidos ao redistribuir os dados ao acaso.
    - termo: Pós-estratificação
      def: Ponderação que ajusta a amostra às proporções conhecidas da população.
    seminario:
    - Coloca cada problema de um inquérito que conheças numa das caixas do erro total. Quais são os que nenhum tamanho de amostra resolve?
    - Bourdieu e o paradoxo dos grandes dados criticam as sondagens por razões diferentes. Onde se encontram?
    - Em que condições aceitarias respostas sintéticas num artigo, e que validação exigirias?
    leituras:
    - sicss
    - salganik2018
  estatistica:
    seccoes:
    - tipo: historia
      titulo: O homem médio e os seus críticos
      md: |
        A estatística nasceu como ciência do Estado e só depois se tornou ciência dos erros. @porter1986 conta como a curva usada pelos astrónomos para descrever erros de observação foi aplicada, nos anos 1830, por Adolphe Quetelet às medidas do corpo e às taxas de crime. A média deixou de ser uma estimativa de um valor verdadeiro e passou a ser um tipo humano, o *homem médio*, do qual os indivíduos seriam desvios.

        Francis Galton inverteu o interesse: a variação deixou de ser erro e tornou-se objeto. Dessa viragem vêm a correlação e a regressão, desenvolvidas no quadro do programa eugenista a que ele e Karl Pearson estiveram ligados. Conhecer essa origem não invalida as fórmulas. Lembra que uma medida de dispersão é também uma posição sobre o que conta como desvio.
    - tipo: teoria
      titulo: O que minimiza a média, o que minimiza a mediana
      md: |
        A média e a mediana respondem a perguntas diferentes, e há uma maneira precisa de o dizer. Se tiveres de resumir todos os rendimentos por um único número *c* e pagares uma penalização por cada erro:

        - a **média** é o *c* que minimiza a soma dos erros ao **quadrado**;
        - a **mediana** é o *c* que minimiza a soma dos erros em **valor absoluto**.

        O quadrado dá peso enorme aos valores distantes, e por isso um salário de cem mil euros arrasta a média e mal toca na mediana. Diz-se que a mediana é *robusta*: pode contaminar-se quase metade dos dados sem que ela saia do intervalo dos restantes.

        A escolha depende do uso. Para saber o rendimento de quem está a meio da distribuição, mediana. Para estimar a receita total de um imposto, média, porque só ela se multiplica pelo número de pessoas. @tukey1977 fez desta atitude um programa: primeiro explorar, com resumos resistentes e gráficos, e só depois confirmar.
    - tipo: metodo
      titulo: Descrever uma distribuição
      md: |
        1. **Desenha primeiro.** @anscombe1973 construiu quatro conjuntos com a mesma média, variância, correlação e reta, e formas completamente diferentes.
        2. **Dá um centro e uma dispersão do mesmo género:** média com desvio-padrão, ou mediana com intervalo interquartil.
        3. **Olha para a assimetria.** Média muito acima da mediana sugere uma cauda de valores altos.
        4. **Trata os extremos como perguntas:** erro de registo, outra população ou caso real?
        5. **Quantifica a incerteza.** O *bootstrap* de @efron1979 fá-lo sem fórmulas: reamostra os teus próprios dados, com reposição, milhares de vezes, e observa quanto varia a estatística.
        6. **Diz a quem se aplica.** O intervalo do *bootstrap* supõe que a amostra representa a população. Se não representa, mede com precisão a coisa errada.
    - tipo: debate
      titulo: O valor p e as suas confusões
      md: |
        Em 2016, a Associação Americana de Estatística tomou uma posição invulgar sobre uma técnica [@wasserstein2016]: o valor *p* não mede a probabilidade de a hipótese ser verdadeira, não mede o tamanho nem a importância de um efeito, e as conclusões não devem basear-se apenas em ficar abaixo de um limiar.

        @gelman2014 acrescentam um problema menos conhecido. Em estudos pequenos, um resultado que passa o limiar é quase forçosamente **exagerado** (erro de magnitude) e pode ter o **sinal trocado**. A significância estatística, nesse contexto, seleciona os acasos mais espetaculares. A consequência para um inquérito com 60 pessoas é clara: relata a estimativa, o intervalo e o n, e resiste à palavra "comprova".
    - tipo: caso
      titulo: Doze gráficos com a mesma estatística
      md: |
        @matejka2017 levaram a ideia de Anscombe ao extremo. Partiram de uma nuvem de pontos em forma de dinossauro e, por alterações minúsculas, transformaram-na numa estrela, num círculo, em linhas paralelas, mantendo iguais até à segunda casa decimal as médias, os desvios-padrão e a correlação.

        O exercício tem um equivalente quotidiano. Dois concelhos podem ter o mesmo rendimento médio e o mesmo desvio-padrão, um com quase toda a gente perto do centro e alguns casos extremos, o outro com dois grupos separados. A política pública adequada é diferente em cada caso, e a tabela-resumo não os distingue.
    - tipo: tendencias
      titulo: Da média à distribuição inteira
      md: |
        O estudo da desigualdade raramente se satisfaz com um número. O **índice de Gini** resume a distância à igualdade, mas é mais sensível ao centro da distribuição do que às pontas, e duas sociedades muito diferentes podem partilhá-lo. @jenkins2009 comparam as famílias de índices e mostram que cada uma traz juízos de valor sobre que transferências importam mais.

        O ensino universitário caminha no mesmo sentido. O manual do curso de ciência de dados de Berkeley [@inferentialthinking] introduz a inferência por simulação e reamostragem, e só depois por fórmulas, o que torna visíveis os pressupostos. O laboratório segue essa ordem.
    codigo:
      titulo: A incerteza do rendimento típico
      md: |
        Compara a média e a mediana do rendimento no inquérito, calcula os respetivos intervalos por *bootstrap* e mede a sensibilidade de cada uma a um único valor extremo.
      code: |
        import csv, random
        from statistics import mean, median, quantiles

        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            rendimentos = [float(p["rendimento"]) for p in csv.DictReader(f) if p["rendimento"]]

        random.seed(2026)

        def bootstrap(dados, estatistica, vezes=2000):
            """Intervalo percentil de 95% para uma estatística."""
            valores = sorted(estatistica(random.choices(dados, k=len(dados))) for _ in range(vezes))
            return valores[int(vezes * 0.025)], valores[int(vezes * 0.975)]

        print("n =", len(rendimentos))
        for nome, est in [("média", mean), ("mediana", median)]:
            baixo, alto = bootstrap(rendimentos, est)
            print(f"{nome:<8} {est(rendimentos):7.0f}   intervalo de 95%: {baixo:.0f} a {alto:.0f}")

        q1, _, q3 = quantiles(rendimentos, n=4)
        print("Metade central entre", round(q1), "e", round(q3))

        com_extremo = rendimentos + [50000]
        print("Com um rendimento de 50 000: média", round(mean(com_extremo)), "| mediana", round(median(com_extremo)))

        def gini(valores):
            x, n = sorted(valores), len(valores)
            return 2 * sum(i * v for i, v in enumerate(x, 1)) / (n * sum(x)) - (n + 1) / n

        print("Gini do inquérito:", round(gini(rendimentos), 3), "| com o valor extremo:", round(gini(com_extremo), 3))
    termos:
    - termo: Estimador robusto
      def: Estatística pouco afetada por uma pequena proporção de valores anómalos.
    - termo: Intervalo interquartil
      def: Distância entre o primeiro e o terceiro quartis, onde está a metade central dos casos.
    - termo: Bootstrap
      def: Método que avalia a incerteza de uma estatística reamostrando os dados com reposição [@efron1979].
    - termo: Valor p
      def: Probabilidade, supondo verdadeira a hipótese nula e o modelo, de obter um resultado pelo menos tão extremo como o observado.
    - termo: Erro de magnitude
      def: Exagero esperado de uma estimativa quando só se relatam as que passam um limiar [@gelman2014].
    - termo: Índice de Gini
      def: Medida de desigualdade entre 0 (todos iguais) e 1 (tudo numa só pessoa).
    seminario:
    - Que resumo escolherias para o rendimento num relatório municipal, num pedido de financiamento e numa notícia? Justifica pela função de perda.
    - A origem eugenista da correlação deve ser ensinada com a fórmula? Com que objetivo?
    - Um estudo com 40 participantes encontra um efeito enorme e significativo. Redige o parágrafo de interpretação à luz do erro de magnitude.
    leituras:
    - inferentialthinking
  analise-conteudo:
    seccoes:
    - tipo: historia
      titulo: Contar a propaganda
      md: |
        A análise sistemática de conteúdos cresceu com a imprensa de massas e com as guerras. @lasswell1938 estudou a propaganda da Primeira Guerra Mundial, num livro publicado originalmente em 1927, e nos anos 1940 dirigiu equipas que contavam símbolos políticos em jornais de vários países. @berelson1952 fixou a definição que dominou décadas: descrição *objetiva, sistemática e quantitativa* do conteúdo *manifesto* da comunicação.

        Em França, @bardin1977 organizou outra tradição, muito lida em Portugal e no Brasil: a análise de conteúdo como conjunto de técnicas que combina a categorização com a **inferência** sobre as condições de produção. A diferença não é de pormenor. Para Berelson, a contagem descreve o que está escrito; para Bardin, é um indicador do que não está.
    - tipo: teoria
      titulo: Do texto à inferência
      md: |
        @krippendorff2018 recusa a ideia de que o conteúdo está dentro do texto à espera de ser extraído. Os textos têm significados diferentes para leitores diferentes, e a análise só faz sentido em relação a um **contexto** declarado. Propõe por isso um esquema com seis componentes: unidades, amostragem, codificação, redução, inferência e narração.

        Quando a contagem é feita por computador, juntam-se três hipóteses que convém tornar explícitas:

        1. a **frequência indica importância**, o que é discutível, porque o que é óbvio não se diz;
        2. a **ordem das palavras pode ignorar-se**, hipótese do *saco de palavras*, que trata "corrupção do governo" e "governo contra a corrupção" como quase iguais;
        3. as **palavras mantêm o sentido** ao longo do tempo, o que falha em cinquenta anos de discursos.
    - tipo: metodo
      titulo: Comparar vocabulários com rigor
      md: |
        1. **Normaliza pelo tamanho.** Frequências por mil palavras, porque os discursos crescem.
        2. **Declara o pré-processamento:** maiúsculas, palavras gramaticais, formas flexionadas. Cada passo altera a lista final.
        3. **Escolhe a medida de diferença.** A simples subtração de frequências favorece palavras comuns; a razão favorece palavras raríssimas. @monroe2008 propõem a razão de possibilidades logarítmica com uma distribuição *a priori*, que puxa para zero as palavras com pouca evidência.
        4. **Volta ao contexto.** Para cada palavra saliente, lê as frases onde aparece.
        5. **Testa a estabilidade:** retira um discurso de cada vez. Se a lista muda muito, descreve um orador, e não uma época.
        6. **Distingue descrição de explicação.** O vocabulário mudou porque o partido mudou, porque o género do discurso mudou ou porque a língua mudou?
    - tipo: debate
      titulo: Manifesto, latente e o lugar da máquina
      md: |
        A fronteira entre conteúdo manifesto e latente continua a dividir a área. Restringir a análise ao manifesto garante fiabilidade e pode deixar de fora o essencial: a ironia, o eufemismo, o que se cala. Alargá-la ao latente devolve a interpretação e exige provas de que não é arbitrária.

        A contagem automática baralha os termos da discussão. É totalmente fiável, no sentido em que repete o resultado, e isso nada diz da **validade**. @grimmer2013 insistem que a facilidade de obter um número é o principal risco. @grimmer2022 vão mais longe e propõem uma lógica diferente para cada fase: na descoberta, um método serve se sugerir uma boa conceptualização; na medida, só serve se passar por validação.
    - tipo: caso
      titulo: Inovar e ser imitado na Assembleia Constituinte
      md: |
        @barron2018 analisaram cerca de quarenta mil intervenções na primeira assembleia da Revolução Francesa. Para cada discurso calcularam duas quantidades: a **novidade**, isto é, quanto difere dos anteriores, e a **transiência**, quanto difere dos seguintes. Um discurso novo cujo padrão persiste *ressoou*.

        O resultado distingue papéis. Algumas figuras, sobretudo à esquerda, introduziam padrões novos que os outros retomavam. Outras, conservadoras, mantinham os padrões existentes. E as comissões, que trabalhavam fora do plenário, tornaram-se um centro de inovação próprio. É uma análise de conteúdo em que a pergunta não é "de que falam?", e sim "quem muda a conversa?".
    - tipo: tendencias
      titulo: Parlamentos comparáveis
      md: |
        O projeto ParlaMint construiu corpora de debates parlamentares de dezenas de parlamentos europeus com a mesma estrutura, codificados em TEI, com metadados de oradores, partidos e mandatos [@parlamint]. Pela primeira vez, a pergunta "como mudou o vocabulário?" pode fazer-se da mesma maneira em vários países e com traduções automáticas alinhadas.

        Dois problemas acompanham esta escala. A comparação entre línguas depende da tradução, que uniformiza justamente os termos políticos mais interessantes. E a transcrição oficial é uma edição: os serviços parlamentares corrigem, omitem e normalizam, cada um à sua maneira.
    codigo:
      titulo: Que palavras distinguem dois períodos
      md: |
        Implementa a razão de possibilidades logarítmica com distribuição *a priori* informada, no espírito de Monroe, Colaresi e Quinn, e ordena pelo valor padronizado. Compara com a simples diferença de frequências.
      code: |
        import csv, re
        from collections import Counter
        from math import log, sqrt

        with open("dados/stopwords_pt.txt", encoding="utf-8") as f:
            paragem = set(f.read().split())
        with open("dados/discursos_parlamentares.csv", encoding="utf-8") as f:
            discursos = list(csv.DictReader(f))

        def palavras(texto):
            return [p for p in re.findall(r"[a-zà-ÿ]+", texto.lower()) if p not in paragem and len(p) > 2]

        antes, depois = Counter(), Counter()
        for d in discursos:
            (antes if int(d["ano"]) < 2000 else depois).update(palavras(d["excerto"]))

        todas = antes + depois
        n1, n2, n0 = sum(antes.values()), sum(depois.values()), sum(todas.values())
        print("Palavras antes de 2000:", n1, "| de 2000 em diante:", n2)

        def z(p, forca=50):
            """Diferença de log-possibilidades com prior proporcional ao corpus todo, em erros-padrão."""
            a = forca * todas[p] / n0
            l1 = log((antes[p] + a) / (n1 + forca - antes[p] - a))
            l2 = log((depois[p] + a) / (n2 + forca - depois[p] - a))
            return (l2 - l1) / sqrt(1 / (antes[p] + a) + 1 / (depois[p] + a))

        ordem = sorted(todas, key=z)
        print("Mais próprias do primeiro período:", [(p, round(z(p), 1)) for p in ordem[:6]])
        print("Mais próprias do segundo período: ", [(p, round(z(p), 1)) for p in ordem[-6:][::-1]])
        print("Palavras com |z| acima de 1,96:", sum(abs(z(p)) > 1.96 for p in todas), "em", len(todas))
    termos:
    - termo: Conteúdo manifesto
      def: O que está expresso no texto e se identifica sem interpretação adicional.
    - termo: Conteúdo latente
      def: Sentido implícito que se infere do contexto, do tom ou das ausências.
    - termo: Unidade de registo
      def: 'Segmento que recebe um código: palavra, tema, frase ou documento [@bardin1977].'
    - termo: Saco de palavras
      def: Representação de um texto pelas frequências das palavras, sem a ordem.
    - termo: Distribuição a priori informada
      def: Conhecimento prévio incorporado no cálculo, aqui a frequência de cada palavra no conjunto do corpus [@monroe2008].
    - termo: Ressonância
      def: Diferença entre a novidade e a transiência de um texto; é alta quando a inovação persiste [@barron2018].
    seminario:
    - Krippendorff define seis componentes da análise de conteúdo. Em quais pode o computador participar e em quais só pode atrapalhar?
    - O laboratório mostra poucas palavras acima do limiar. O que se pode e não se pode concluir de um corpus deste tamanho?
    - Escolhe um conceito político cujo sentido mudou entre 1976 e hoje. Como impedirias que a mudança de sentido se confundisse com mudança de frequência?
    leituras:
    - krippendorff2018
  visualizacao:
    seccoes:
    - tipo: historia
      titulo: Gráficos antes do ecrã
      md: |
        Os gráficos estatísticos têm pouco mais de dois séculos. William Playfair introduziu a linha temporal económica e o gráfico de barras em 1786 e o circular em 1801, com a convicção de que o olho apreende proporções mais depressa do que a tabela. @friendly2008 descreve a segunda metade do século XIX como uma idade de ouro, com os diagramas de Florence Nightingale sobre a mortalidade militar e os mapas de fluxos de Charles Joseph Minard.

        A teoria chegou depois. @bertin1967, cartógrafo, tratou o gráfico como um sistema de signos: marcas no plano que variam em posição, tamanho, valor, grão, cor, orientação e forma. Cada **variável visual** serve para certas relações (ordem, quantidade, diferença) e não para outras. É o esqueleto conceptual das bibliotecas de gráficos atuais.
    - tipo: teoria
      titulo: O que o olho compara bem
      md: |
        @cleveland1984 testaram experimentalmente a exatidão com que as pessoas leem quantidades e propuseram uma hierarquia: posição numa escala comum, depois comprimento, ângulo e inclinação, área, volume e, por fim, sombreado e cor. Por isso um gráfico de barras se lê melhor do que um circular, e um mapa colorido transmite a forma geral e não os valores.

        @tufte2001 acrescentou critérios de economia e de honestidade: a representação deve ser proporcional às quantidades, e a tinta deve servir os dados. O **fator de mentira** que propõe divide o tamanho do efeito no gráfico pelo tamanho do efeito nos dados. Uma barra que começa em 90 em vez de 0 pode multiplicar a diferença visual por dez.

        Há exceções com fundamento. O zero é obrigatório nas barras porque o comprimento codifica o valor. Num gráfico de linhas, em que se lê a inclinação, pode não ser.
    - tipo: metodo
      titulo: Decisões de um gráfico honesto
      md: |
        1. **Escreve a frase** que o gráfico deve permitir verificar. Se não há frase, falta a pergunta.
        2. **Identifica os tipos** das variáveis e escolhe a codificação mais exata disponível para a mais importante.
        3. **Ordena as categorias** por valor, ou por uma ordem própria, e nunca pela ordem alfabética do ficheiro.
        4. **Mostra os casos** quando são poucos. Com 12 pessoas por grupo, pontos em vez de barras.
        5. **Representa a incerteza** e o tamanho dos grupos.
        6. **Verifica o acesso:** contraste, distinção que não dependa só da cor, texto alternativo que diga a conclusão e tabela de dados.
        7. **Escreve o título como afirmação** e a nota com fonte, data, n e exclusões.
    - tipo: debate
      titulo: Dados ou *capta*?
      md: |
        @drucker2011 contesta a própria ideia de representação. Os gráficos correntes supõem quantidades independentes do observador; nas humanidades, tudo o que se regista foi *tomado* e não dado, e por isso propõe a palavra **capta**. As consequências são gráficas: eixos que se deformam com a experiência do tempo, fronteiras difusas, ambiguidade desenhada em vez de escondida.

        @dignazio2020 fazem uma crítica convergente a partir do feminismo. O estilo neutro (vista de cima, geometria limpa, ausência de autoria) é uma retórica que sugere objetividade, e a exclusão da emoção é uma opção, e não uma ausência dela. Quem defende a tradição de Tufte responde que a sobriedade protege quem lê. As duas posições concordam num ponto: as escolhas têm de ser ditas.
    - tipo: caso
      titulo: O que escondem as barras
      md: |
        @weissgerber2015 examinaram as figuras de centenas de artigos de fisiologia e verificaram que a maioria apresentava dados contínuos de amostras pequenas em gráficos de barras. O mesmo par de barras com barras de erro é compatível com distribuições muito diferentes: simétricas, com um extremo, com dois grupos ou com tamanhos desiguais. O artigo levou várias revistas a pedir que se mostrem os pontos.

        O teu inquérito tem a mesma dimensão. Uma barra com a satisfação média de cada situação habitacional pode esconder que os inquilinos se dividem em dois grupos, muito satisfeitos e muito insatisfeitos, cuja média não descreve ninguém.
    - tipo: tendencias
      titulo: Desenhar a incerteza
      md: |
        As barras de erro são o modo mais comum de mostrar incerteza e um dos mais mal lidos. @correll2014 mostraram que as pessoas tratam os valores dentro da barra como mais prováveis do que os que ficam mesmo por cima dela, e propõem alternativas em que a densidade esbate gradualmente. @hullman2015 foram mais longe: em vez de um intervalo, mostram uma animação de resultados possíveis, e as pessoas avaliam melhor a fiabilidade de uma diferença.

        O ensino pós-graduado da área reflete a mudança: no curso de visualização da Universidade de Washington [@cse512], a perceção e a avaliação com utilizadores ocupam tanto espaço como o desenho. Um gráfico é uma hipótese sobre como alguém o vai ler, e essa hipótese pode ser testada.
    termos:
    - termo: Codificação visual
      def: Correspondência entre uma variável dos dados e uma propriedade gráfica (posição, comprimento, cor).
    - termo: Variáveis visuais
      def: Propriedades das marcas que se podem fazer variar para transmitir informação [@bertin1967].
    - termo: Fator de mentira
      def: Razão entre o efeito mostrado no gráfico e o efeito existente nos dados [@tufte2001].
    - termo: Capta
      def: Termo de Johanna Drucker para sublinhar que os dados das humanidades são recolhidos e construídos.
    - termo: Pequenos múltiplos
      def: Série de gráficos iguais, com as mesmas escalas, um por grupo ou por momento.
    - termo: Texto alternativo
      def: Descrição que transmite o conteúdo de uma imagem a quem não a vê.
    seminario:
    - Refaz a hierarquia de Cleveland e McGill para um público que usa leitor de ecrã. O que ocupa o lugar da posição?
    - Desenha à mão uma visualização de *capta* para a experiência de procurar casa. Que convenção tiveste de abandonar?
    - Um eixo cortado é sempre desonesto? Dá um exemplo em que a exigência do zero prejudique a leitura.
    leituras:
    - cse512
`;export{e as default};