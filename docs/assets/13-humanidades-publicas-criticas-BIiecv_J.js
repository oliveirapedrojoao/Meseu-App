var e=`course: humanidades-publicas-criticas
lessons:
  humanidades-publicas-digitais:
    seccoes:
    - tipo: historia
      titulo: Para quem se escreve a história?
      md: |
        A história pública organizou-se nos anos 1970 nos Estados Unidos, com historiadores que trabalhavam em museus, parques e agências. A pergunta que a animava é mais antiga. @rosenzweig1998 fizeram-na de outra maneira: perguntaram a cerca de 1500 pessoas como usavam o passado, e descobriram uma prática intensa, feita de fotografias, conversas de família, visitas e coleções, com muito pouca confiança nos livros de escola.

        A rede alterou as condições. @cohenrosenzweig2005 escreveram o primeiro guia completo para recolher, preservar e apresentar o passado em linha, e já avisavam que publicar um sítio não é o mesmo que ter público.
    - tipo: teoria
      titulo: Autoridade partilhada
      md: |
        O conceito central é de @frisch1990. Numa entrevista de história oral, a interpretação constrói-se entre quem pergunta e quem recorda, e por isso a **autoridade** está partilhada, quer se reconheça quer não. Fazer história pública é organizar essa partilha: quem escolhe o tema, quem interpreta, quem assina.

        @brennan2016 tira daí uma distinção que corta muitos equívocos. Pôr investigação em linha não a torna pública; é pública a que se faz **a partir** de um público identificado, com as suas perguntas e desde o início do projeto.

        A legibilidade é uma condição modesta deste programa. As fórmulas, como a de @flesch1948, estimam a dificuldade pelo comprimento de frases e palavras. Medem um sintoma e não a compreensão, que depende do que quem lê já sabe e do que quer saber.
    - tipo: metodo
      titulo: Desenhar com um público
      md: |
        1. **Nomeia o público** com precisão: "antigos operários da fábrica e as suas famílias", e não "o público em geral".
        2. **Conversa antes de construir.** Que perguntas têm? Que palavras usam?
        3. **Define com eles** o que o projeto lhes deixa.
        4. **Escreve em camadas:** uma frase, um parágrafo, um ensaio, as fontes.
        5. **Usa a fórmula de legibilidade como alarme** e testa com pessoas a sério.
        6. **Assegura o acesso:** telemóvel, ligação lenta, leitores de ecrã, língua gestual.
        7. **Prevê a conversa:** quem responde a comentários e correções?
        8. **Avalia** com o que mudou, e não com visitas à página.
    - tipo: debate
      titulo: Simplificar ou traduzir?
      md: |
        Há quem tema que escrever para fora da academia implique perder rigor. @cauvin2016 trata a escrita pública como um ofício com exigências próprias: escolher um ângulo, assumir incertezas numa frase clara, dar acesso às provas. O rigor mantém-se quando quem lê consegue saber **como se sabe**.

        A outra tensão é política. Os públicos têm memórias em conflito, e um projeto sobre a guerra colonial, a emigração ou uma fábrica fechada não agrada a todos. Partilhar a autoridade não obriga a dar razão a toda a gente. Obriga a explicar as decisões, incluindo a de contrariar o que alguns queriam ouvir.
    - tipo: caso
      titulo: Os hábitos digitais de quem investiga por gosto
      md: |
        Na sua tese na Open University, @ridge2016 estudou projetos de participação e as práticas de historiadores locais, genealogistas e académicos. Observou que a fronteira entre amador e profissional passa menos pelo rigor do que pelo **propósito e reconhecimento**. Muitos participantes em projetos de transcrição desenvolvem competências, fazem perguntas novas e acabam por investigar por conta própria.

        A consequência para o desenho é direta. Um projeto que oferece só tarefas repetitivas perde essas pessoas; um que mostra o documento inteiro, permite discutir e abre os resultados, forma investigadores. O contributo público deixa de ser mão de obra e passa a ser parte do conhecimento produzido.
    - tipo: tendencias
      titulo: Um campo com manual próprio
      md: |
        O volume organizado por @noiret2022 reúne dezenas de contribuições de vários continentes e fixa o vocabulário: *história pública digital* distingue-se da história digital por incluir a participação e a comunicação no próprio método.

        Entre as frentes atuais estão a recolha rápida de testemunhos durante acontecimentos (pandemias, incêndios, protestos), com difíceis questões de consentimento; os formatos curtos, em plataformas que premeiam a indignação; e o uso de texto gerado automaticamente em exposições. Neste último, a pergunta de @frisch1990 regressa com força: quem tem autoridade sobre uma frase que ninguém escreveu?
    codigo:
      titulo: O que a fórmula não vê
      md: |
        Aplica uma medida de legibilidade a um texto, ao mesmo texto com as palavras baralhadas e a uma versão com termos técnicos curtos. A pontuação quase não se altera quando o sentido desaparece.
      code: |
        import random, re

        def silabas(palavra):
            """Aproximação: grupos de vogais."""
            return max(1, len(re.findall(r"[aeiouáéíóúâêôãõàü]+", palavra.lower())))

        def legibilidade(texto):
            frases = [f for f in re.split(r"[.!?]+", texto) if f.strip()]
            palavras = re.findall(r"[^\\W\\d_]+", texto)
            return 248.8 - 1.015 * len(palavras) / len(frases) - 84.6 * sum(map(silabas, palavras)) / len(palavras)

        exposicao = "O rio subiu de noite. A água entrou nas casas da rua de baixo. Maria levantou os móveis e ficou à espera do barco."
        random.seed(2026)
        baralhado = ". ".join(" ".join(random.sample(p := f.split(), len(p))) for f in exposicao.split(". "))
        gria = "O lote foi ao forro do fisco. O juro do foro caiu no dolo. A mora da pena foi nula e vaga no auto."
        tecnico = "A vulnerabilidade habitacional das populações ribeirinhas intensificou-se durante o episódio hidrológico extremo de novembro."

        for nome, t in [("texto de exposição", exposicao), ("as mesmas palavras baralhadas", baralhado),
                        ("gíria jurídica curta", gria), ("frase académica", tecnico)]:
            print(f"{legibilidade(t):>6.0f}  {nome}: {t[:58]}…")
        print("\\nEscala: quanto maior, mais fácil. A fórmula mede comprimento; só pessoas medem compreensão.")
    ficha:
      fundamentos: História pública e história oral, com a noção de autoridade partilhada. O conhecimento histórico constrói-se também fora da academia, e o público participa na sua definição.
      objetivos: Produzir e comunicar investigação com e para públicos identificados, em formatos digitais acessíveis e com fontes verificáveis.
      pressupostos:
      - Público definido e ouvido
      - Recursos para manter a relação
      - Linguagem testada
      - Fontes acessíveis a partir do texto público
      procedimento:
      - Identificar o público
      - Escutar
      - Definir objetivos comuns
      - Prototipar com linguagem e meios adequados
      - Testar
      - Publicar em camadas
      - Moderar e responder
      - Avaliar o que mudou
      ferramentas: Omeka, StoryMapJS, Scalar; testes de utilização; guias de linguagem clara.
      vantagens:
      - Investigação com utilidade social
      - Novas fontes e perguntas
      - Maior confiança pública
      limites:
      - Exige tempo e continuidade
      - Memórias em conflito
      - Reconhecimento académico desigual
      escolher: Quando os resultados dizem respeito a comunidades ou interessam ao debate público. Se não houver capacidade de manter a relação, prefere colaborar com quem já a tem.
      avaliar:
      - Participação nas decisões
      - Compreensão testada com pessoas
      - Uso feito pelo público
      - Acesso às fontes
    termos:
    - termo: Autoridade partilhada
      def: Reconhecimento de que a interpretação do passado se constrói entre especialistas e participantes [@frisch1990].
    - termo: Legibilidade
      def: Facilidade estimada de leitura de um texto a partir de propriedades formais.
    - termo: Escrita em camadas
      def: Organização de um conteúdo em níveis crescentes de pormenor.
    - termo: Recolha rápida
      def: Constituição de coleções durante os próprios acontecimentos.
    - termo: Linguagem clara
      def: Conjunto de práticas para que um texto seja compreendido à primeira leitura por quem o deve usar.
    seminario:
    - Define três públicos diferentes para o mesmo achado. O que mudarias além das palavras?
    - Um grupo local discorda da tua interpretação de um massacre. O que significa aqui partilhar a autoridade?
    - Que indicador escolherias para avaliar um projeto público, se te proibissem de contar visitas?
    leituras:
    - noiret2022
  humanidades-participativas:
    seccoes:
    - tipo: historia
      titulo: Uma escada e uma pedagogia
      md: |
        Em 1969, Sherry Arnstein desenhou uma escada com oito degraus para classificar a participação em programas urbanos norte-americanos [@arnstein1969]. Em baixo, a **manipulação**; no meio, a informação e a consulta, a que chamou simbolismo; no topo, a delegação e o controlo pelos cidadãos. O critério era o poder de decidir.

        Na mesma época, @freire1970 propôs uma educação em que ninguém educa ninguém e os seres humanos se educam em comunhão, mediados pelo mundo. As duas obras são o fundo comum da investigação-ação, da ciência cidadã e dos arquivos comunitários, e lembram que participar não é responder a um inquérito.
    - tipo: teoria
      titulo: De onde se vê
      md: |
        @haraway1988 criticou o *truque de deus*, a visão a partir de lado nenhum, e defendeu **conhecimentos situados**: toda a objetividade é parcial e melhora quando se diz de onde se olha. A participação tem aqui uma justificação epistemológica e não só ética. Quem viveu um acontecimento sabe coisas que nenhum documento regista e reconhece erros que ninguém de fora vê.

        @costanza2020 leva a ideia ao desenho de sistemas e resume-a num lema usado pelo movimento das pessoas com deficiência: nada sobre nós sem nós. Pergunta quem beneficia, quem suporta os danos e **quem participou** em cada projeto.

        A representatividade é um problema diferente. Um grupo pode ser estatisticamente equilibrado e não ter poder, e pode ter poder e deixar metade da comunidade de fora.
    - tipo: metodo
      titulo: Participação com consequências
      md: |
        1. **Situa-te na escada** e escreve em que degrau estará cada fase.
        2. **Negoceia o acordo** antes de recolher: propriedade, autoria, anonimato, direito de retirar.
        3. **Paga ou compensa** o tempo das pessoas.
        4. **Mapeia a comunidade** e quem costuma faltar: horários, línguas, transportes, medos.
        5. **Forma em conjunto,** para que a técnica não reproduza a hierarquia.
        6. **Decide em conjunto** categorias e palavras de descrição.
        7. **Compara quem participou** com quem poderia participar, e publica a diferença.
        8. **Devolve** os resultados em formato útil e planeia a saída.
    - tipo: debate
      titulo: A participação como nova tirania
      md: |
        A coletânea de @cooke2001 reúne críticas de quem trabalhou em projetos de desenvolvimento: a participação pode ser um ritual que legitima decisões já tomadas, que reforça quem já tem voz na comunidade e que esconde conflitos sob a aparência de consenso.

        A objeção é séria e não conduz ao abandono. Leva a perguntas concretas. O que aconteceria se os participantes dissessem que não? Quem ficou calado na reunião? O projeto mudou alguma coisa por causa deles? Se a resposta à primeira for "nada", convém chamar-lhe consulta.
    - tipo: caso
      titulo: Descobrir que se existe
      md: |
        Os arquivos comunitários nascem muitas vezes de uma ausência. @flinn2007 estudou, no Reino Unido, iniciativas de comunidades negras, operárias e locais que recolheram a sua própria história porque as instituições não o tinham feito, e discutiu a relação, útil e desconfiada, com os arquivos públicos.

        @caswell2016 entrevistaram pessoas ligadas a um arquivo digital sobre sul-asiáticos nos Estados Unidos. Descrevem três efeitos do encontro com documentos em que se reconhecem: **ontológico** (existimos), **epistemológico** (sabemo-lo com provas) e **social** (pertencemos). Chamam ao conjunto *pertença representacional*. O impacto de um arquivo não se mede só em consultas.
    - tipo: tendencias
      titulo: Ciência cidadã em português
      md: |
        Em Portugal, o programa *Memória para Todos* organiza recolhas com autarquias, escolas e associações, digitaliza documentos que as pessoas levam de casa e regista testemunhos sobre trabalho, migrações e vida quotidiana [@rollo2020]. A digitalização faz-se no local e o original volta para casa, uma solução simples para o medo de perder o que é da família.

        As questões em aberto são de longo prazo: quem mantém as coleções quando acaba o financiamento, como se retira um testemunho a pedido, que usos futuros, incluindo o treino de modelos, cabem no consentimento que alguém deu numa tarde de sábado na junta de freguesia.
    codigo:
      titulo: Quantas vozes há em quarenta participantes?
      md: |
        O equilíbrio por pessoas pode esconder um desequilíbrio por contribuições. Calcula os dois e o *número efetivo* de participantes, e vê o que muda sem a pessoa mais ativa.
      code: |
        import csv
        from collections import defaultdict

        with open("dados/contribuicoes.csv", encoding="utf-8") as f:
            gente = [{**l, "contribuicoes": int(l["contribuicoes"])} for l in csv.DictReader(f)]

        def partilhas(linhas):
            pessoas, contributos = defaultdict(int), defaultdict(int)
            for l in linhas:
                pessoas[l["regiao"]] += 1
                contributos[l["regiao"]] += l["contribuicoes"]
            n, t = len(linhas), sum(contributos.values())
            return {r: (pessoas[r] / n, contributos[r] / t) for r in pessoas}

        print("região        pessoas  contribuições   sem a pessoa mais ativa")
        mais_ativa = max(gente, key=lambda l: l["contribuicoes"])
        todos, sem = partilhas(gente), partilhas([l for l in gente if l is not mais_ativa])
        for r in sorted(todos, key=lambda r: -todos[r][1]):
            print(f"{r:<12} {todos[r][0]:>7.0%} {todos[r][1]:>12.0%} {sem[r][1]:>18.0%}")

        t = sum(l["contribuicoes"] for l in gente)
        efetivo = 1 / sum((l["contribuicoes"] / t) ** 2 for l in gente)
        print(f"\\nParticipantes: {len(gente)}. Número efetivo: {efetivo:.1f}")
        print("(quantas pessoas igualmente ativas dariam a mesma concentração)")

        acumulado = 0
        for i, l in enumerate(sorted(gente, key=lambda l: -l["contribuicoes"]), 1):
            acumulado += l["contribuicoes"]
            if acumulado >= t / 2:
                print(f"Metade das contribuições vem de {i} pessoas.")
                break
        idades = defaultdict(int)
        for l in gente:
            idades[l["faixa_etaria"]] += 1
        print("Por idades:", dict(sorted(idades.items())))
    ficha:
      fundamentos: Investigação-ação, pedagogia crítica e epistemologias situadas. Quem vive uma realidade é produtor de conhecimento sobre ela, e a participação altera quem decide o que se investiga.
      objetivos: Produzir conhecimento com comunidades, reequilibrar a autoridade e deixar resultados úteis a quem participa.
      pressupostos:
      - Poder de decisão efetivo dos participantes
      - Relação de confiança construída no tempo
      - Compensação e devolução
      - Conflitos reconhecidos
      procedimento:
      - Preparar com a comunidade
      - Acordar regras e direitos
      - Definir perguntas em conjunto
      - Recolher e formar
      - Descrever com as palavras de quem viveu
      - Analisar quem ficou de fora
      - Devolver e planear a continuidade
      ferramentas: Omeka, Mukurtu para acesso diferenciado, gravadores e digitalizadores portáteis; acordos escritos em linguagem clara.
      vantagens:
      - Acesso a conhecimento ausente dos arquivos
      - Correção de erros de quem vem de fora
      - Impacto direto
      limites:
      - Lenta e dependente de confiança
      - Risco de participação simbólica
      - Difícil de enquadrar em prazos de projeto
      escolher: Quando a investigação diz respeito a pessoas vivas ou à memória de um grupo. Se só houver espaço para consultar, chama-lhe consulta.
      avaliar:
      - Decisões que mudaram por causa dos participantes
      - Comparação entre participantes e comunidade
      - Cumprimento do acordo
      - Continuidade depois do projeto
    termos:
    - termo: Escada da participação
      def: Classificação de práticas participativas segundo o poder efetivo dos cidadãos [@arnstein1969].
    - termo: Conhecimento situado
      def: Conhecimento que assume a posição a partir da qual é produzido [@haraway1988].
    - termo: Arquivo comunitário
      def: Coleção criada e gerida por um grupo sobre a sua própria história [@flinn2007].
    - termo: Pertença representacional
      def: Efeito de se reconhecer em documentos de um arquivo [@caswell2016].
    - termo: Número efetivo
      def: Quantidade de participantes igualmente ativos que daria a mesma concentração de contributos.
    seminario:
    - Em que degrau da escada está o último projeto em que participaste? Que decisão mostra isso?
    - Quem falta sempre nas reuniões da tua localidade, e o que teria de mudar para vir?
    - Um participante pede que o testemunho seja apagado depois de publicado. O que diz o teu acordo?
    leituras:
    - costanza2020
    - ridge2016
  crowdsourcing:
    seccoes:
    - tipo: historia
      titulo: Uma palavra nova para um hábito antigo
      md: |
        Em 1879, o editor do *Oxford English Dictionary* apelou aos leitores para que lhe enviassem citações, e milhares de voluntários responderam com fichas escritas à mão. A palavra *crowdsourcing* só apareceu em 2006, num artigo de revista sobre empresas que entregavam tarefas a multidões na rede [@howe2006].

        As instituições culturais adotaram a prática com outro espírito. A biblioteca nacional da Austrália abriu ao público a correção do OCR dos seus jornais, e @holley2010 contou o que aprendeu: as pessoas querem uma tarefa com sentido, um resultado visível, confiança e um lugar onde conversar. A maior parte do trabalho é feita por uma minoria muito dedicada.
    - tipo: teoria
      titulo: Da multidão ao grupo
      md: |
        @dunn2013 classificam os projetos segundo **ativo**, **processo**, **tarefa** e **resultado**, e observam que os mais bem-sucedidos deixam de ser multidões e tornam-se comunidades. A coletânea de @ridge2014 insiste no mesmo: a produtividade é consequência do envolvimento.

        A teoria estatística trata outra questão. Se várias pessoas transcrevem o mesmo registo, como decidir? A maioria funciona quando todas são igualmente fiáveis. @dawid1979 resolveram o caso geral num contexto médico: estimar **em simultâneo** a resposta verdadeira e a taxa de erro de cada observador, alternando entre as duas estimativas até estabilizarem. O método está na origem de quase todos os sistemas atuais de agregação de anotações.
    - tipo: metodo
      titulo: Desenhar uma tarefa
      md: |
        1. **Pergunta se a tarefa precisa de pessoas** e o que elas ganham com ela.
        2. **Divide em unidades pequenas** sem perder o contexto: mostra a página inteira.
        3. **Escreve instruções curtas** com exemplos de casos difíceis e uma opção para "não consigo ler".
        4. **Testa** com dez pessoas e mede o tempo e as dúvidas.
        5. **Decide a redundância:** quantas respostas por item?
        6. **Agrega** por maioria ou por modelo, e guarda **todas** as respostas.
        7. **Revê** os itens com desacordo.
        8. **Reconhece, responde e devolve,** com nomes de quem quiser e dados abertos.

        O manual coletivo coordenado pela British Library reúne experiência de muitas equipas [@collectivewisdom].
    - tipo: debate
      titulo: Voluntariado, trabalho e plataformas
      md: |
        O mesmo nome cobre práticas muito diferentes. Numa plataforma de microtarefas, pessoas recebem cêntimos para etiquetar imagens ou filtrar violência, sem contrato nem rosto. @gray2019 chamam-lhe **trabalho fantasma**, porque os sistemas que o usam se apresentam como automáticos.

        Os projetos culturais são voluntários, e a questão não desaparece. Quando uma instituição corta postos de trabalho e pede ajuda ao público, ou quando as transcrições gratuitas treinam produtos comerciais, a fronteira entre participação e exploração fica fina. Os critérios úteis são concretos: transparência sobre o uso, possibilidade de sair, benefício para quem contribui, dados que ficam em comum.
    - tipo: caso
      titulo: Qualidade e custo em Transcribe Bentham
      md: |
        Ao analisar o projeto, @causer2018 compararam o trabalho dos voluntários com o que custaria a transcrição por pessoal especializado. Ao longo de vários anos, a qualidade foi alta e a proporção de alterações na revisão diminuiu, graças a um grupo pequeno de participantes muito experientes, a melhorias na interface e a instruções mais simples.

        Os autores fazem as contas todas, incluindo o que costuma ficar escondido: desenvolvimento, apoio, moderação, controlo. A conclusão é que o ganho económico aparece **com o tempo** e que não devia ser a razão principal. O projeto trouxe leitores a Bentham, e alguns tornaram-se especialistas.
    - tipo: tendencias
      titulo: Pessoas e modelos na mesma fila
      md: |
        A pergunta atual é como dividir o trabalho com sistemas automáticos. Um desenho frequente deixa a máquina fazer a primeira versão e reserva às pessoas os casos de baixa confiança. Aumenta o rendimento e tem um efeito conhecido: quem corrige uma sugestão tende a aceitá-la, e os erros plausíveis passam.

        Há também o risco de esvaziar a experiência. Se o que atraía os voluntários era decifrar, oferecer-lhes só a verificação do que uma máquina leu pode acabar com o grupo. Alguns projetos mantêm por isso tarefas inteiras para pessoas, por escolha.
    codigo:
      titulo: Quem é mais fiável? Deixa os dados responder
      md: |
        Uma versão simples do método de Dawid e Skene. Começa com o voto da maioria, estima a fiabilidade de cada voluntário, volta a votar com pesos e repete até estabilizar.
      code: |
        import csv
        from collections import defaultdict
        from math import log

        with open("dados/transcricoes_crowd.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))
        itens = defaultdict(dict)
        for l in linhas:
            itens[l["registo"], l["campo"]][l["voluntario"]] = l["transcricao"]
        voluntarios = sorted({l["voluntario"] for l in linhas})

        def decidir(pesos):
            escolha, margem = {}, {}
            for item, votos in itens.items():
                total = defaultdict(float)
                for v, resposta in votos.items():
                    total[resposta] += pesos[v]
                ordem = sorted(total.values(), reverse=True)
                escolha[item] = max(total, key=total.get)
                margem[item] = (ordem[0] - (ordem[1] if len(ordem) > 1 else 0)) / sum(ordem)
            return escolha, margem

        pesos = dict.fromkeys(voluntarios, 1.0)
        for volta in range(20):
            escolha, margem = decidir(pesos)
            # fiabilidade com correção para nunca chegar a 0 ou 1
            fiavel = {v: (sum(votos[v] == escolha[i] for i, votos in itens.items()) + 1) / (len(itens) + 2) for v in voluntarios}
            novos = {v: max(0.05, log(p / (1 - p))) for v, p in fiavel.items()}
            if novos == pesos:
                break
            pesos = novos

        print("Voltas até estabilizar:", volta)
        for v in voluntarios:
            print(f"  {v}: fiabilidade estimada {fiavel[v]:.0%}, peso {pesos[v]:.2f}")
        print("\\nItens a rever primeiro (menor margem)")
        for item in sorted(margem, key=margem.get)[:4]:
            print(f"  {item[0]} {item[1]:<10} margem {margem[item]:.0%}  escolha: {escolha[item]:<20} respostas: {sorted(set(itens[item].values()))}")
    ficha:
      fundamentos: Teoria da participação e estatística da agregação de juízos. Muitas contribuições independentes, combinadas com critério, podem igualar o trabalho especializado em tarefas bem definidas.
      objetivos: Transcrever, classificar, localizar ou identificar materiais em quantidade, criando ao mesmo tempo uma comunidade ligada à coleção.
      pressupostos:
      - Tarefa divisível e compreensível
      - Contribuições independentes
      - Controlo de qualidade previsto
      - Benefício real para quem participa
      procedimento:
      - Definir tarefa e propósito
      - Preparar materiais
      - Escrever instruções e testar
      - Recolher com redundância
      - Agregar e estimar fiabilidade
      - Rever desacordos
      - Reconhecer e publicar
      - Avaliar
      ferramentas: Zooniverse, FromThePage, Transkribus; plataformas próprias; scripts de agregação.
      vantagens:
      - Escala com envolvimento público
      - Conhecimento local
      - Dados redundantes que medem o erro
      limites:
      - Participação muito concentrada
      - Custos de apoio subestimados
      - Questões de trabalho e reconhecimento
      escolher: Quando a tarefa é interessante para pessoas e difícil para máquinas. Se for só repetitiva, automatiza ou paga.
      avaliar:
      - Exatidão numa amostra de controlo
      - Evolução do desacordo
      - Continuidade e satisfação dos participantes
      - Uso dos dados resultantes
    termos:
    - termo: Redundância
      def: Número de respostas independentes pedidas para cada item.
    - termo: Agregação
      def: Regra que combina várias respostas numa decisão.
    - termo: Modelo de Dawid e Skene
      def: Método que estima ao mesmo tempo as respostas corretas e a fiabilidade de cada pessoa [@dawid1979].
    - termo: Trabalho fantasma
      def: Trabalho humano invisível em sistemas apresentados como automáticos [@gray2019].
    - termo: Microtarefa
      def: Unidade pequena e autónoma de trabalho distribuído.
    seminario:
    - O modelo dá menos peso a um voluntário. Deverias dizer-lho? Como?
    - Em que condições um projeto cultural voluntário passaria a ser exploração?
    - Um voluntário experiente discorda dos outros três e tem razão. Como garantes que o sistema o deteta?
    leituras:
    - howe2006
  humanidades-digitais-criticas:
    seccoes:
    - tipo: historia
      titulo: Onde está a crítica?
      md: |
        Em 2012, @liu2012 perguntou onde estava a crítica cultural nas humanidades digitais. A área construía ferramentas, arquivos e métodos e raramente discutia a economia, o poder e a cultura que os tornavam possíveis. A pergunta marcou uma geração.

        No mesmo ano, @fiormonte2012 criticou a composição do campo: língua inglesa, instituições do Norte, normas e associações geridas por um grupo pequeno. @risam2018 propôs, a partir dos estudos pós-coloniais, que não basta acrescentar conteúdos esquecidos a sistemas existentes. É preciso intervir nos **modos de fazer**: as normas, os algoritmos e a formação.
    - tipo: teoria
      titulo: Camadas de poder numa caixa de pesquisa
      md: |
        Uma pesquisa num arquivo digital depende de decisões sucessivas: o que se conservou, o que se digitalizou, com que qualidade de OCR, como se descreveu, como se ordenam os resultados. Em cada camada há exclusões, e todas são invisíveis para quem pesquisa.

        @noble2018 estudou a última. Mostrou que pesquisas por *raparigas negras* devolviam pornografia em lugar de destaque e argumentou que os motores de busca são empresas de publicidade, cujos resultados refletem interesses e preconceitos com uma aparência de neutralidade.

        @zaagsma2023 trata a segunda, a digitalização. As escolhas seguiram prioridades nacionais, políticas de memória, direitos de autor e dinheiro. Sem uma **história da digitalização**, quem usa coleções em linha não sabe que passado tem à frente.
    - tipo: metodo
      titulo: Uma auditoria de coleção
      md: |
        1. **Reconstitui o percurso** da coleção: quem financiou, quando, com que critério.
        2. **Compara o digitalizado com o existente** por época, género, região, língua e tipo.
        3. **Mede a pesquisabilidade:** qualidade do OCR e da descrição por grupo.
        4. **Testa a interface** com pesquisas sobre grupos marginalizados e regista a ordem dos resultados.
        5. **Estima o efeito** na tua pergunta: que resposta darias só com o que está em linha?
        6. **Corrige quando puderes,** com pesos ou visitas ao arquivo, e diz o que não é corrigível.
        7. **Escreve uma nota crítica** no trabalho e envia-a à instituição.
    - tipo: debate
      titulo: Crítica de fora ou construção por dentro?
      md: |
        Um conflito clássico opõe quem constrói a quem critica. Os primeiros lembram que uma crítica sem conhecimento técnico falha o alvo; os segundos, que construir sem crítica reproduz o existente. O campo tem respondido com práticas mistas, em que o arquivo ou o programa **é** o argumento crítico.

        Há também uma crítica institucional: as humanidades digitais atraem financiamento porque se parecem com o que as universidades querem ser, com projetos, métricas e parcerias, enquanto os departamentos de línguas encolhem. A acusação é exagerada como retrato do conjunto e certeira em casos concretos. Vale a pena perguntar, em cada projeto, que trabalho deixou de se fazer.
    - tipo: caso
      titulo: O jornal que está em linha é o que se cita
      md: |
        @milligan2013 examinou as teses de história canadiana entre 1997 e 2010 e as fontes que citavam. Depois de dois jornais de Toronto passarem a estar disponíveis e pesquisáveis em linha, as citações desses jornais dispararam, enquanto as de outros, de outras cidades, ficaram na mesma ou desceram.

        Quase nenhuma tese dizia que tinha consultado a versão digital, nem discutia a qualidade do reconhecimento. O autor chama-lhe *ordem ilusória*. A história do Canadá estava a tornar-se, sem ninguém o decidir, um pouco mais a história vista de Toronto. É um efeito mensurável de uma decisão técnica sobre o conhecimento de um país inteiro.
    - tipo: tendencias
      titulo: Dados, soberania e outras línguas
      md: |
        A crítica tornou-se mais propositiva. Os princípios de governação indígena de dados, os arquivos com acesso diferenciado e os projetos de tecnologia de baixo custo mostram alternativas a funcionar. A investigação feminista sobre dados deu instrumentos para examinar poder e trabalho em cada fase [@dignazio2020].

        Para quem trabalha em português, a questão linguística é diária: modelos treinados sobretudo em inglês, OCR pior para grafias antigas, corpora dominados pela variante brasileira. Documentar essas diferenças, em vez de as contornar, é uma contribuição que o campo internacional não pode fazer por nós.
    codigo:
      titulo: O que responderias só com o que está em linha?
      md: |
        Estima a proporção de autoras na coleção a partir da parte digitalizada, e corrige-a dando mais peso ao que teve menos hipóteses de ser digitalizado. Depois vê quando a correção falha.
      code: |
        import csv
        from collections import defaultdict

        with open("dados/arquivo_digitalizado.csv", encoding="utf-8") as f:
            docs = list(csv.DictReader(f))
        em_linha = [d for d in docs if d["digitalizado"] == "1"]
        mulheres = lambda ds: sum(d["genero_autor"] == "F" for d in ds) / len(ds)

        taxa = defaultdict(lambda: [0, 0])
        for d in docs:
            for chave in (("região", d["regiao"]), ("género", d["genero_autor"]), ("ambos", d["regiao"], d["genero_autor"])):
                taxa[chave][0] += d["digitalizado"] == "1"
                taxa[chave][1] += 1
        print("Digitalizado, por género:", {k[1]: f"{a / b:.0%}" for k, (a, b) in taxa.items() if k[0] == "género"})
        print("Digitalizado, por região:", {k[1]: f"{a / b:.0%}" for k, (a, b) in taxa.items() if k[0] == "região"})

        def ponderada(chave):
            """Cada documento em linha representa também os semelhantes que ficaram na caixa."""
            peso = lambda d: taxa[chave(d)][1] / taxa[chave(d)][0]
            return sum(peso(d) for d in em_linha if d["genero_autor"] == "F") / sum(map(peso, em_linha))

        print(f"\\nAutoras na coleção completa:             {mulheres(docs):.1%}")
        print(f"Autoras no que está em linha:            {mulheres(em_linha):.1%}")
        print(f"Corrigindo só por região:                {ponderada(lambda d: ('região', d['regiao'])):.1%}")
        print(f"Corrigindo por região e género:          {ponderada(lambda d: ('ambos', d['regiao'], d['genero_autor'])):.1%}")
        print("\\nA última correção só é possível porque alguém descreveu também o que não foi digitalizado.")
    ficha:
      fundamentos: Teoria crítica, estudos pós-coloniais, feminismo e estudos da ciência e da tecnologia. As infraestruturas digitais incorporam relações de poder que afetam o que se pode conhecer.
      objetivos: Revelar e corrigir exclusões em coleções, ferramentas e práticas digitais; construir alternativas.
      pressupostos:
      - Nenhuma infraestrutura é neutra
      - As ausências podem ser parcialmente medidas
      - A crítica exige conhecimento técnico
      - Quem é afetado deve participar
      procedimento:
      - Reconstituir a história da infraestrutura
      - Medir desigualdades de cobertura
      - Examinar descrição e interface
      - Estimar o efeito nas conclusões
      - Corrigir ou declarar
      - Propor alternativas
      - Comunicar às instituições
      ferramentas: Catálogos completos e relatórios de digitalização; auditorias de pesquisa; Mukurtu e plataformas de acesso diferenciado.
      vantagens:
      - Previne conclusões enviesadas
      - Melhora coleções e normas
      - Liga investigação e responsabilidade
      limites:
      - Faltam dados sobre o que falta
      - Pode ficar pela denúncia
      - Resistência institucional
      escolher: Como componente de qualquer projeto com coleções digitais; como método principal, quando a infraestrutura é o objeto de estudo.
      avaliar:
      - Cobertura medida e publicada
      - Efeito nas conclusões discutido
      - Alterações conseguidas
      - Participação dos grupos afetados
    termos:
    - termo: Política da digitalização
      def: Conjunto de decisões e interesses que determinam o que é digitalizado [@zaagsma2023].
    - termo: Enviesamento de cobertura
      def: Diferença entre o que está disponível e o conjunto que se quer conhecer.
    - termo: Ponderação
      def: Atribuição de pesos para compensar probabilidades diferentes de inclusão.
    - termo: Ordem ilusória
      def: Impressão de completude dada por uma base de dados pesquisável [@milligan2013].
    - termo: Pós-colonial (humanidades digitais)
      def: Orientação que examina e altera as heranças coloniais em normas, ferramentas e arquivos digitais [@risam2018].
    seminario:
    - Repete o estudo de Milligan em pequena escala com dissertações portuguesas. Que jornais escolherias?
    - Que grupos estão ausentes da própria base de dados sobre o que não foi digitalizado?
    - Mostra um caso em que construir algo foi a melhor crítica possível.
    leituras:
    - haraway1988
    - trouillot1995
    - ranke2
  etnografia-digital:
    seccoes:
    - tipo: historia
      titulo: Do atol ao fórum
      md: |
        A etnografia definiu-se pela presença prolongada: viver com, aprender a língua, observar o que as pessoas fazem e não só o que dizem. @geertz1973 deu-lhe a formulação mais influente, a **descrição densa**, que distingue um piscar de olhos de um tique pelo sentido que tem para quem participa.

        Quando surgiram comunidades em rede, @hine2000 perguntou se podia haver campo sem lugar. Defendeu que a internet é, ao mesmo tempo, **cultura** (um sítio onde se faz vida social) e **artefacto cultural** (um produto cujo sentido varia com quem o usa). Quinze anos depois reviu a posição [@hine2015]: a rede está incorporada, corporizada e é quotidiana, e segui-la obriga a sair do ecrã.
    - tipo: teoria
      titulo: O que é público para quem escreve
      md: |
        A distinção entre público e privado falha na rede. Uma mensagem num fórum aberto está tecnicamente disponível e foi escrita para vinte vizinhos. @nissenbaum2004 oferece um conceito melhor, a **integridade contextual**: a informação circula segundo normas do contexto em que foi partilhada, e há violação quando muda de contexto, mesmo que nunca tenha sido secreta.

        @fiesler2018 perguntaram a utilizadores de uma rede social o que pensavam do uso das suas mensagens em investigação. Poucos sabiam que acontecia, a maioria achava que devia ser pedida autorização, e as respostas dependiam do tema, de quem investigava e de haver citação.
    - tipo: metodo
      titulo: Observar sem expor
      md: |
        1. **Define o campo** como um conjunto de relações e não um endereço.
        2. **Passa tempo antes de recolher:** aprende as regras, as piadas, os silêncios.
        3. **Apresenta-te** a quem modera e, quando possível, ao grupo.
        4. **Mantém um diário** com o que viste e com o que sentiste.
        5. **Conta traços de interação** (respostas, menções, horários) como pista.
        6. **Entrevista,** porque o fórum só mostra quem escreve.
        7. **Protege:** muda nomes, evita citar literalmente o que se pode pesquisar.
        8. **Aplica as orientações da associação internacional de investigadores da internet** em cada fase [@aoir2020].
        9. **Devolve** e aceita correções.
    - tipo: debate
      titulo: Fabricar para proteger?
      md: |
        Citar literalmente uma frase num artigo permite encontrá-la num motor de busca em segundos, e com ela o autor. @markham2012 propôs uma solução provocadora: a **fabricação** ética, criando exemplos compostos ou reescritos que conservam o sentido analítico e tornam impossível a identificação. Para ela, toda a escrita etnográfica já compõe, e assumi-lo é mais honesto.

        A objeção é evidente: se os excertos foram inventados, como se verifica a análise? As respostas intermédias incluem paráfrase declarada, autorização para citar e depósito do material original com acesso controlado.

        O caso estudado por @zimmer2010 serve de aviso contra a falsa segurança. Dados de perfis de estudantes, publicados como anónimos, foram identificados em pouco tempo a partir da descrição da universidade.
    - tipo: caso
      titulo: Etnografia de uma etiqueta
      md: |
        Depois da morte de Michael Brown, em Ferguson, em 2014, milhões de mensagens usaram a mesma etiqueta. @bonilla2015 analisam o que significa fazer etnografia desse espaço. A etiqueta funciona como **índice** e como **campo**, junta pessoas que não se conhecem e mistura testemunho, notícia, ironia e propaganda.

        As autoras defendem que a rede permitiu contestar a representação mediática de corpos negros, com iniciativas em que as pessoas escolhiam que fotografia sua os jornais usariam se morressem. Avisam também que contar mensagens não dá o contexto de cada uma, que muitos utilizadores estavam longe e que parte da vida do protesto acontecia na rua. A etiqueta é uma entrada, e não o campo inteiro.
    - tipo: tendencias
      titulo: Plataformas fechadas e observação com máquinas
      md: |
        As conversas migraram para grupos privados e aplicações de mensagens, onde a observação exige convite e o consentimento volta ao centro. O fecho das interfaces de dados empurra na mesma direção: menos recolha em massa, mais relação.

        Alguns trabalhos combinam os dois mundos, com contagens para localizar momentos e imersão para os compreender. A tentação nova é pedir a um modelo de linguagem que resuma um fórum. O resumo perde a ironia, o tom e o que ficou por dizer, que são a matéria da etnografia, e envia para um servidor externo conversas de pessoas que não consentiram.
    codigo:
      titulo: A paráfrase protege mesmo?
      md: |
        Verifica se uma citação permite chegar à mensagem original. O teste imita uma pesquisa por sequências de palavras: basta uma sequência única em comum para identificar.
      code: |
        import csv, re

        with open("dados/forum_habitacao.csv", encoding="utf-8") as f:
            mensagens = [l["texto"] for l in csv.DictReader(f)]
        palavras = lambda t: re.findall(r"[^\\W_]+", t.lower())

        def sequencias(t, n):
            p = palavras(t)
            return {tuple(p[i:i + n]) for i in range(len(p) - n + 1)}

        def exposta(citacao, n=4):
            """Mensagens que uma pesquisa por n palavras seguidas encontraria."""
            return [i for i, m in enumerate(mensagens) if sequencias(citacao, n) & sequencias(m, n)]

        def semelhante(citacao):
            """Mensagem com mais palavras em comum: o que faria um motor de busca."""
            c = set(palavras(citacao))
            pontos = [len(c & set(palavras(m))) / len(c | set(palavras(m))) for m in mensagens]
            return pontos.index(max(pontos)), max(pontos)

        versoes = {
            "citação literal": "No meu prédio já só restam duas famílias. O resto é alojamento local",
            "troca de palavras": "No meu prédio já só restam poucas famílias; o resto é para turistas",
            "paráfrase": "Conta que quase todos os vizinhos saíram e que os apartamentos passaram a ter turistas",
        }
        for nome, texto in versoes.items():
            alvo, grau = semelhante(texto)
            print(f"{nome:<18} pesquisa exata: {exposta(texto) or 'nada'} | mais parecida: mensagem {alvo} ({grau:.0%} de palavras comuns)")
        print("\\nA mensagem de origem é a número 2. Uma boa paráfrase não devia apontar para ela.")
    ficha:
      fundamentos: Antropologia interpretativa e estudos da internet. O sentido das práticas digitais só se compreende a partir do ponto de vista de quem participa, em continuidade com a vida fora do ecrã.
      objetivos: Compreender culturas, relações e significados em espaços digitais e na sua ligação ao quotidiano.
      pressupostos:
      - Presença prolongada
      - Reflexão sobre a posição de quem observa
      - Normas do contexto respeitadas
      - Dados numéricos como pista e não como resposta
      procedimento:
      - Delimitar o campo
      - Entrar e apresentar-se
      - Observar e participar
      - Registar em diário
      - Entrevistar
      - Codificar e interpretar
      - Proteger identidades
      - Devolver
      ferramentas: Diário de campo cifrado, Taguette ou ATLAS.ti; capturas com metadados; orientações éticas da AoIR.
      vantagens:
      - Profundidade e contexto
      - Deteta ironias, normas e silêncios
      - Adapta-se a espaços fechados
      limites:
      - Não generaliza estatisticamente
      - Demorada
      - Dilemas de consentimento e anonimato
      escolher: Para perguntas sobre sentido e prática num grupo. Para medir a difusão de mensagens, usa análise computacional e volta aqui para interpretar.
      avaliar:
      - Densidade da descrição
      - Reflexividade explícita
      - Proteção testada das identidades
      - Reconhecimento da interpretação por participantes
    termos:
    - termo: Descrição densa
      def: Descrição que inclui os significados das ações para quem participa [@geertz1973].
    - termo: Integridade contextual
      def: Conformidade da circulação de informação com as normas do contexto em que foi partilhada [@nissenbaum2004].
    - termo: Fabricação ética
      def: Reescrita ou composição de exemplos para impedir a identificação [@markham2012].
    - termo: Observação participante
      def: Método em que quem investiga toma parte na vida do grupo.
    - termo: Etnografia de etiquetas
      def: Estudo de práticas em torno de uma etiqueta numa rede social.
    seminario:
    - A tua paráfrase conserva a raiva da mensagem original? O que se perdeu, e importa para a análise?
    - Que normas de circulação da informação tem um grupo de pais numa aplicação de mensagens?
    - Quem lê o fórum e nunca escreve? Como o incluirias?
    leituras:
    - hine2015
  jornalismo-dados:
    seccoes:
    - tipo: historia
      titulo: O repórter com um computador emprestado
      md: |
        Em 1967, depois dos motins de Detroit, o jornalista Philip Meyer usou um inquérito e um computador para testar as explicações correntes. Os participantes não eram os mais pobres nem os menos instruídos, ao contrário do que se escrevia. Chamou ao método **jornalismo de precisão** e escreveu um manual que ensinava amostragem e estatística a repórteres [@meyer2002].

        @coddington2015 distingue três descendentes: a reportagem assistida por computador, feita por jornalistas de investigação; o jornalismo de dados, aberto e visual, com cultura de código partilhado; e o jornalismo computacional, que constrói sistemas. Têm técnicas parecidas e ideias diferentes sobre o que é informar.
    - tipo: teoria
      titulo: Um facto que precisa de método
      md: |
        Uma notícia feita com dados afirma algo que ninguém viu acontecer. *As rendas subiram mais em Lisboa* só existe depois de escolher fonte, período, medida e unidade de comparação. A autoridade deixa de vir de quem contou e passa para o **procedimento**, que por isso tem de ser público. As próprias categorias têm história: @desrosieres1998 mostra que as estatísticas são reais e, ao mesmo tempo, fruto de convenções entre Estado, ciência e administração.

        @parasie2013 estudaram jornalistas programadores em Chicago e observaram essa mudança epistemológica: em lugar de usar dados para provar uma história, publicavam a base inteira, com a ideia de que cada leitor encontraria a sua. A transparência passa de meio a fim. Os autores notam o limite: uma base pesquisável não substitui a interpretação de quem conhece o assunto.
    - tipo: metodo
      titulo: Da tabela à manchete, com prudência
      md: |
        1. **Formula a pergunta** antes de abrir o ficheiro.
        2. **Investiga a origem:** quem recolheu, para quê, o que mudou na definição.
        3. **Verifica** totais, extremos e valores impossíveis.
        4. **Escolhe a medida justa:** absoluto, percentagem, por habitante, em relação ao rendimento.
        5. **Experimenta outra data de partida.** Se a conclusão se inverte, conta isso.
        6. **Fala com pessoas** que vivem o que os números descrevem e com quem discorda deles.
        7. **Dá direito de resposta.**
        8. **Publica** dados, código e uma nota de método com as limitações.
        9. **Corrige** em público.

        O manual organizado por @ddjhandbook reúne experiências de muitos países, incluindo os que têm poucos dados oficiais.
    - tipo: debate
      titulo: O algoritmo era enviesado?
      md: |
        A investigação *Machine Bias* analisou um sistema usado em tribunais norte-americanos para prever a reincidência e concluiu que errava de forma desigual: entre quem **não** reincidiu, as pessoas negras tinham sido classificadas como de alto risco quase com o dobro da frequência [@angwin2016]. A empresa respondeu que, para uma mesma pontuação, a taxa de reincidência era semelhante entre grupos.

        As duas afirmações eram verdadeiras. @chouldechova2017 demonstrou que, quando as taxas de base diferem, os dois critérios de justiça são **matematicamente incompatíveis**. A reportagem não encerrou a questão, abriu uma área de investigação, e fê-lo porque publicou dados e código. É o melhor argumento a favor da transparência em jornalismo.
    - tipo: caso
      titulo: Três manchetes para a mesma tabela
      md: |
        A tabela de rendas desta lição permite escrever, sem mentir, três manchetes. *Lisboa lidera a subida das rendas*, em euros e em percentagem. *Em Faro, a renda já ultrapassa o salário mediano*, e em maior proporção do que em Lisboa. *Leiria, o esforço que ninguém vê*: quase no fim da lista das subidas percentuais, é o quarto concelho em que a renda mais pesa. Cada escolha aponta para um problema e para um responsável.

        O exemplo repete-se com dados reais todos os anos, quando saem estatísticas de rendas ou de preços da habitação. A mediana das novas rendas não é a renda que as pessoas pagam, porque os contratos antigos ficam de fora. Dizer que *a renda média em Lisboa é X* quando se trata de novos contratos exagera o que paga a maioria e descreve bem o que espera quem chega. Uma frase de contexto distingue as duas coisas.
    - tipo: tendencias
      titulo: Automatizar e investigar algoritmos
      md: |
        @diakopoulos2019 estuda a automatização nas redações, dos relatos desportivos gerados a partir de tabelas aos alertas que detetam anomalias, e conclui que os sistemas deslocam o trabalho editorial para quem define regras e escolhe dados. A responsabilidade não se automatiza.

        Um género em crescimento usa os métodos desta aplicação para examinar plataformas: contas de teste, recolha sistemática, comparação de preços ou anúncios. A colaboração entre redações e universidades tornou-se frequente, e as diferenças de ritmo e de prova obrigam a acordos explícitos, porque um jornal publica amanhã e um artigo daqui a um ano.
    codigo:
      titulo: A manchete depende da medida
      md: |
        Ordena os mesmos concelhos por quatro medidas defensáveis e vê quais mudam de lugar. Depois escreve a nota de método que falta.
      code: |
        import csv

        INFLACAO = 1.21      # subida acumulada dos preços entre as duas datas: valor de exemplo, substitui pelo oficial
        with open("dados/rendas_concelhos.csv", encoding="utf-8") as f:
            d = [{"concelho": l["concelho"], **{k: float(v) for k, v in l.items() if k != "concelho"}} for l in csv.DictReader(f)]

        medidas = {
            "subida em euros": (lambda l: l["renda_2023"] - l["renda_2015"], "{:.0f} €"),
            "subida em percentagem": (lambda l: 100 * (l["renda_2023"] / l["renda_2015"] - 1), "{:.0f}%"),
            "subida real (sem inflação)": (lambda l: 100 * (l["renda_2023"] / (l["renda_2015"] * INFLACAO) - 1), "{:.0f}%"),
            "renda em proporção do salário": (lambda l: 100 * l["renda_2023"] / l["salario_mediano_2023"], "{:.0f}%"),
        }
        lugares = {l["concelho"]: [] for l in d}
        for nome, (f, formato) in medidas.items():
            ordem = sorted(d, key=f, reverse=True)
            for i, l in enumerate(ordem, 1):
                lugares[l["concelho"]].append(i)
            print(f"{nome:<30} " + ", ".join(f"{l['concelho']} ({formato.format(f(l))})" for l in ordem[:3]))

        print("\\nLugar de cada concelho nas quatro medidas")
        for c, ls in sorted(lugares.items(), key=lambda p: sum(p[1])):
            print(f"  {c:<10} {ls}  {'estável' if max(ls) - min(ls) <= 1 else 'depende da medida'}")
    ficha:
      fundamentos: Jornalismo de investigação combinado com métodos das ciências sociais. O rigor vem de um procedimento público e verificável, a par das fontes humanas.
      objetivos: Encontrar, verificar e contar histórias de interesse público a partir de dados, e escrutinar instituições e algoritmos.
      pressupostos:
      - Fonte e definições conhecidas
      - Medida adequada à pergunta
      - Confronto com pessoas e especialistas
      - Método publicado
      procedimento:
      - Perguntar
      - Obter e avaliar dados
      - Limpar e verificar
      - Analisar com medidas alternativas
      - Confirmar no terreno
      - Dar resposta aos visados
      - Contar e visualizar
      - Publicar método e correções
      ferramentas: Folhas de cálculo, Python ou R, Datawrapper, OpenRefine; portais de estatística oficial; pedidos de acesso a documentos.
      vantagens:
      - Revela padrões que ninguém testemunhou
      - Verificável
      - Reutilizável por cidadãos e outros jornais
      limites:
      - Depende de dados existentes
      - Médias sem rosto
      - Prazos curtos favorecem erros
      escolher: Quando a história é sobre um padrão. Se é sobre um caso, começa pela reportagem e usa os dados para o situar.
      avaliar:
      - Conclusão resistente a outras medidas
      - Método e dados acessíveis
      - Respostas dos visados incluídas
      - Correções assinaladas
    termos:
    - termo: Jornalismo de precisão
      def: Aplicação de métodos das ciências sociais à reportagem [@meyer2002].
    - termo: Taxa de base
      def: Frequência de um fenómeno num grupo, antes de qualquer previsão.
    - termo: Valor nominal e real
      def: Valor em moeda corrente; valor corrigido da inflação.
    - termo: Nota de método
      def: Explicação publicada das fontes, decisões e limites de uma análise.
    - termo: Direito de resposta
      def: Oportunidade dada aos visados para comentar antes ou depois da publicação.
    seminario:
    - Qual das quatro medidas escolherias para um jornal local do Algarve? E para um sindicato?
    - Porque é que a transparência do código tornou melhor a crítica a *Machine Bias*?
    - Encontra uma notícia com dados sem nota de método e escreve a nota que lhe falta.
    leituras:
    - desrosieres1998
  narrativa-interativa:
    seccoes:
    - tipo: historia
      titulo: Livros que se percorrem
      md: |
        A narrativa que se bifurca é mais antiga do que os ecrãs, do *I Ching* aos romances em fichas soltas. Nos anos 1990, @murray2017 perguntou, na primeira edição do seu livro, que forma teria o contar histórias num meio procedimental, participativo, espacial e enciclopédico. @aarseth1997 respondeu com um conceito mais seco, o de **cibertexto**: textos em que é preciso um esforço não trivial para os percorrer, e cuja mecânica faz parte da obra.

        Em Portugal, a poesia experimental fez experiências combinatórias e computacionais desde os anos 1960, documentadas num arquivo digital próprio [@poex]. É uma tradição a conhecer antes de julgar que a interatividade começou com a rede.
    - tipo: teoria
      titulo: Imersão contra interação
      md: |
        @ryan2015 examina a tensão que atravessa o campo. A **imersão** pede que se esqueça o suporte; a **interação** obriga a pensar nele a cada escolha. Distingue formas de participação consoante quem lê está dentro ou fora do mundo narrado e consoante as suas ações mudam ou não esse mundo.

        Numa página sobre uma casa-museu, abrir uma gaveta não altera a história, permite explorá-la. É interatividade **exploratória**, adequada a um conteúdo documental em que inventar desfechos seria falsear.

        @segel2010 analisaram dezenas de visualizações jornalísticas e situaram-nas entre dois polos: conduzidas por quem conta ou por quem lê. Um dos formatos híbridos mais usados é o do **copo de martini**: um começo estreito e guiado que se abre à exploração.
    - tipo: metodo
      titulo: Escrever para percursos
      md: |
        1. **Escreve a história numa página,** linear, com princípio e fim.
        2. **Decide o que a escolha acrescenta:** comparação, perspetiva, ritmo, descoberta.
        3. **Divide em unidades autónomas** que façam sentido em mais do que uma ordem.
        4. **Desenha o grafo** de passagens e assinala as indispensáveis.
        5. **Dá orientação:** onde estou, o que já vi, como volto.
        6. **Escreve ligações** que prometem algo concreto.
        7. **Verifica o grafo:** passagens inalcançáveis, becos, percursos que saltam o essencial.
        8. **Testa com pessoas** e pergunta-lhes que história ouviram.
        9. **Garante teclado, leitor de ecrã e versão sem animações.**
    - tipo: debate
      titulo: Quem perde o fio?
      md: |
        Defensores do hipertexto viram nele a libertação do leitor. A investigação e a experiência foram menos eufóricas: muitas escolhas sem consequência cansam, e quem não encontra o essencial fica com fragmentos. A liberdade de percurso é também uma transferência de trabalho.

        Em história, há uma objeção de método. Um argumento tem ordem, e apresentar provas soltas para que cada um conclua pode ser uma forma de não assumir uma tese. A resposta é declarar a interpretação e abrir as fontes, de modo que quem lê possa seguir o autor **e** verificar ou contrariar.
    - tipo: caso
      titulo: Um artigo de história em forma de rede
      md: |
        @thomas2003 publicaram na revista da associação americana de historiadores um texto sobre dois condados, um com escravatura e outro sem ela, antes da guerra civil. O artigo era a apresentação de uma versão digital, com argumento, provas e historiografia ligados entre si, construída sobre um grande arquivo em linha.

        A experiência é instrutiva pelo que correu mal. Na primeira versão, os avaliadores perderam-se na estrutura, e os autores redesenharam-na para tornar visível o fio do argumento. O texto impresso explica a escolha e discute se a forma digital permite pensar de outra maneira. Vinte anos depois, muito poucas revistas repetiram a tentativa, o que diz tanto sobre a avaliação académica como sobre a forma.
    - tipo: tendencias
      titulo: Deslizar, conversar, percorrer
      md: |
        O formato dominante no jornalismo passou a ser a página que se desenrola, com imagens e gráficos que mudam ao ritmo da leitura. É linear por fora e permite pormenores a pedido, uma cedência às pessoas que leem no telemóvel.

        @koenitz2023 defende que a narrativa digital interativa deve ser entendida como um sistema, um processo e um produto, e que a sua força está em representar **problemas complexos** com perspetivas concorrentes, como migrações ou alterações climáticas. As personagens que conversam com base em modelos de linguagem levantam, no património, uma pergunta de honestidade: pôr uma figura histórica a dizer frases que nunca disse exige mais do que uma nota em letra pequena.
    codigo:
      titulo: Que história leem as pessoas?
      md: |
        Verifica o grafo de uma narrativa e simula mil visitantes que escolhem ao acaso e desistem ao fim de algum tempo. A pergunta é quantos chegam ao essencial.
      code: |
        import random
        from collections import Counter, deque

        passagens = {
            "entrada": ["família", "escola", "cheia"],
            "família": ["carta de 1891", "retrato", "entrada"],
            "carta de 1891": ["Rosa Teixeira", "família"],
            "Rosa Teixeira": ["carta de 1891", "tradução francesa"],
            "tradução francesa": [],
            "retrato": ["família"],
            "escola": ["livro de matrícula", "entrada"],
            "livro de matrícula": ["fecho da escola", "escola"],
            "fecho da escola": ["entrada"],
            "cheia": ["linha na parede", "entrada"],
            "linha na parede": ["entrada"],
            "oficina": ["entrada"],
        }
        ESSENCIAIS = ["carta de 1891", "fecho da escola", "linha na parede"]

        distancia, fila = {"entrada": 0}, deque(["entrada"])
        while fila:
            p = fila.popleft()
            for q in passagens[p]:
                if q not in distancia:
                    distancia[q] = distancia[p] + 1
                    fila.append(q)
        print("Inalcançáveis:", [p for p in passagens if p not in distancia])
        print("Becos sem saída:", [p for p, s in passagens.items() if not s])
        print("Cliques até ao essencial:", {e: distancia[e] for e in ESSENCIAIS})

        def visita(rng, desistir=0.12):
            p, vistas = "entrada", {"entrada"}
            while passagens[p] and rng.random() > desistir:
                novas = [q for q in passagens[p] if q not in vistas]
                p = rng.choice(novas or passagens[p])          # prefere o que ainda não viu
                vistas.add(p)
            return vistas

        rng = random.Random(2026)
        visitas = [visita(rng) for _ in range(1000)]
        vistas = Counter(p for v in visitas for p in v)
        for e in ESSENCIAIS:
            print(f"  {e:<18} visto por {vistas[e] / 1000:.0%}")
        print(f"Viram tudo o que é essencial: {sum(set(ESSENCIAIS) <= v for v in visitas) / 1000:.0%}")
        print("Percurso mais comum em número de passagens:", Counter(len(v) for v in visitas).most_common(1)[0][0])
      runtime: python
    ficha:
      fundamentos: Narratologia, teoria do hipertexto e desenho de interação. O sentido nasce da relação entre a estrutura preparada e o percurso de cada pessoa.
      objetivos: Contar processos complexos com perspetivas múltiplas, dar acesso às fontes e envolver públicos em património e investigação.
      pressupostos:
      - A escolha acrescenta sentido
      - Unidades compreensíveis em várias ordens
      - Interpretação declarada
      - Acesso garantido sem rato nem animação
      procedimento:
      - Escrever a versão linear
      - Definir o papel da interação
      - Dividir em passagens
      - Desenhar e verificar o grafo
      - Escrever ligações e orientação
      - Prototipar
      - Testar percursos
      - Publicar e manter
      ferramentas: Twine, Ink, Scalar, StoryMapJS; bibliotecas de desenrolar narrativo; HTML, CSS e JavaScript simples.
      vantagens:
      - Várias entradas para públicos diferentes
      - Liga narrativa e prova
      - Mostra conflitos de perspetiva
      limites:
      - Fio que se perde
      - Produção cara
      - Obsolescência técnica
      escolher: Quando há perspetivas ou percursos que ganham em ser comparados. Se só há uma linha a contar, um bom texto ilustrado é melhor.
      avaliar:
      - Proporção de visitantes que chega ao essencial
      - Compreensão da tese
      - Uso das fontes
      - Funcionamento acessível e duradouro
    termos:
    - termo: Cibertexto
      def: Texto cuja leitura exige um esforço não trivial de percurso e cuja mecânica faz parte da obra [@aarseth1997].
    - termo: Interatividade exploratória
      def: Participação que revela partes do mundo narrado sem o alterar.
    - termo: Estrutura em copo de martini
      def: Narrativa com início guiado e final aberto à exploração [@segel2010].
    - termo: Passagem
      def: Unidade de conteúdo ligada a outras num grafo narrativo.
    - termo: Scrollytelling
      def: Formato em que os elementos visuais mudam com o deslocamento da página.
    seminario:
    - Que tese defende a tua narrativa? Consegue descobri-la quem percorrer só três passagens?
    - Darias voz gerada automaticamente a Amélia Sarmento? Em que condições?
    - Redesenha o grafo para que 80% dos visitantes vejam o essencial. O que sacrificaste?
    leituras:
    - koenitz2023
`;export{e as default};