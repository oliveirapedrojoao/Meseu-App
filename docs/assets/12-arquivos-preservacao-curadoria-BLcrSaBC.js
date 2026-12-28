var e=`course: arquivos-preservacao-curadoria
lessons:
  arquivistica-digital:
    seccoes:
    - tipo: historia
      titulo: Do guardião ao ativador
      md: |
        A teoria arquivística formou-se com o princípio da **proveniência**: os documentos de cada entidade não se misturam com os de outra e mantêm a ordem que tinham. @jenkinson1922 fez do arquivista um guardião imparcial, que não escolhe nem interpreta, para que os documentos conservem o valor de prova.

        @cook2013 resume a história posterior em quatro paradigmas que se sobrepõem: da **prova** à **memória**, desta à **identidade** e, por fim, à **comunidade**, em que quem é representado participa na constituição do arquivo. Os meios digitais apressaram a passagem, porque um documento que só existe em sistemas informáticos não pode esperar cinquenta anos por uma triagem.
    - tipo: teoria
      titulo: Descrever também é produzir
      md: |
        @schwartzcook2002 desmontam a imagem de neutralidade. Avaliar, ordenar e descrever são atos de poder: decidem o que se conserva, com que nome e por que caminho se encontra. O inventário orienta a investigação antes de ela começar.

        @duffharris2002 chamam à descrição uma **narrativa** e defendem normas *hospitaleiras*, abertas a vozes diferentes e honestas sobre quem descreveu. Na mesma linha, a diplomática, ciência nascida para distinguir diplomas falsos, voltou a ser útil com @duranti1998: um documento digital prova-se autêntico pela sua forma, pelo seu contexto e pela cadeia de responsabilidades, já que o suporte original deixou de existir.

        Estas ideias cabem num campo da norma ISAD(G) que muita gente deixa vazio, a **nota do arquivista** [@isadg].
    - tipo: metodo
      titulo: Descrição que se verifica
      md: |
        1. **Estuda a entidade produtora** antes dos documentos.
        2. **Reconstitui a ordem original,** ou explica porque não foi possível.
        3. **Descreve do geral para o particular,** com herança: o que se diz da série não se repete no documento.
        4. **Usa pontos de acesso controlados** para pessoas e lugares.
        5. **Codifica em EAD** para trocar e publicar [@ead3].
        6. **Verifica com um programa:** códigos únicos, datas contidas nas do nível superior, níveis pela ordem certa.
        7. **Data e assina** a descrição e as suas revisões.
        8. **Regista o que não está descrito,** com uma estimativa de dimensão.
    - tipo: debate
      titulo: Árvore ou rede?
      md: |
        A descrição multinível supõe uma hierarquia única: cada documento pertence a uma série, cada série a um fundo. Serve bem uma administração estável e mal uma organização que muda de nome, se funde ou partilha sistemas. A resposta internacional é o modelo *Records in Contexts* [@ric], em que documentos, agentes, atividades e lugares são entidades ligadas numa rede.

        O ganho é a fidelidade a contextos múltiplos. O custo é prático: milhares de arquivos têm décadas de inventários em árvore, poucos têm técnicos para os converter, e a leitura de uma rede é menos intuitiva. A convivência dos dois modelos vai durar.
    - tipo: caso
      titulo: Quando as próprias pessoas descrevem
      md: |
        O *apartheid* sul-africano produziu arquivos minuciosos sobre as pessoas que oprimia, classificadas por raça e vigiadas pela polícia. @duffharris2002 partem dessa experiência, em que um dos autores trabalhou, para mostrar que descrever esses fundos com a linguagem dos seus produtores prolongava a violência, e que substituí-la apagava a prova.

        A solução que discutem é descrever em **camadas**: conservar o título original, assinalá-lo como tal, acrescentar a contextualização e abrir espaço a quem foi descrito. A questão regressa em qualquer arquivo de polícia política, de hospital ou de colónia, incluindo os portugueses, e deve decidir-se antes de publicar um catálogo pesquisável.
    - tipo: tendencias
      titulo: Máquinas que avaliam
      md: |
        @colavizza2021 reviram a literatura sobre inteligência artificial em arquivos e organizaram-na segundo o ciclo de vida dos documentos: seleção automática em sistemas administrativos, descrição assistida, pesquisa em massa. Notam uma tensão produtiva, porque os arquivos fornecem dados de treino e, ao mesmo tempo, guardam os princípios de proveniência e contexto que faltam a quem treina modelos.

        O correio eletrónico é o caso-limite. Uma caixa com cem mil mensagens não se descreve à mão, contém dados pessoais em cada linha e perde sentido fora do fio da conversa. As soluções em teste combinam classificação automática, revisão por amostragem e acesso graduado.
    codigo:
      titulo: Do inventário ao EAD, com herança de datas
      md: |
        Gera a árvore XML a partir da lista e aplica a regra da não repetição: a data só se escreve quando difere do nível superior. Depois verifica a coerência.
      code: |
        import csv
        import xml.etree.ElementTree as ET

        with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
            linhas = {l["codigo"]: l for l in csv.DictReader(f)}
        NIVEIS = {"fundo": "fonds", "secção": "subgrp", "série": "series", "documento": "item"}
        ORDEM = list(NIVEIS)

        def anos(datas):
            p = [int(x) for x in datas.split("-")]
            return p[0], p[-1]

        nos, avisos = {}, []
        raiz = None
        for codigo, l in linhas.items():
            pai = codigo.rsplit("/", 1)[0]
            if pai in nos:
                no = ET.SubElement(nos[pai], "c", level=NIVEIS[l["nivel"]])
                acima = linhas[pai]
                (a, b), (c, d) = anos(l["datas"]), anos(acima["datas"])
                if a < c or b > d:
                    avisos.append(f"{codigo}: {l['datas']} sai do intervalo de {pai} ({acima['datas']})")
                if ORDEM.index(l["nivel"]) <= ORDEM.index(acima["nivel"]):
                    avisos.append(f"{codigo}: nível {l['nivel']} dentro de {acima['nivel']}")
            else:
                no = raiz = ET.Element("archdesc", level=NIVEIS[l["nivel"]])
                acima = None
            did = ET.SubElement(no, "did")
            ET.SubElement(did, "unitid").text = codigo
            ET.SubElement(did, "unittitle").text = l["titulo"]
            if acima is None or l["datas"] != acima["datas"]:
                ET.SubElement(did, "unitdate").text = l["datas"]
            nos[codigo] = no

        ET.indent(raiz)
        print("\\n".join(ET.tostring(raiz, encoding="unicode").splitlines()[:26]), "\\n  …")
        print("\\nProblemas de coerência:", avisos or "nenhum")
        sem = [c for c, n in nos.items() if linhas[c]["nivel"] == "série" and n.find("c") is None]
        print("Séries sem documentos descritos (a declarar no catálogo):", sem)
    ficha:
      fundamentos: Princípios da proveniência e da ordem original, diplomática e teoria arquivística pós-custodial. O sentido de um documento depende do contexto de produção, que a descrição constrói e tem de documentar.
      objetivos: Conservar, descrever e dar acesso a documentos como prova e memória, mantendo as relações que lhes dão sentido.
      pressupostos:
      - Entidade produtora identificada
      - Ordem original respeitada ou reconstituída
      - Descrição normalizada
      - Decisões de avaliação justificadas
      procedimento:
      - Estudar a produção
      - Avaliar e selecionar
      - Organizar por proveniência
      - Descrever do geral ao particular
      - Codificar e verificar
      - Definir acesso e restrições
      - Publicar e rever
      ferramentas: AtoM, ArchivesSpace, Archeevo; EAD e EAC-CPF; Archivematica para a receção de documentos digitais.
      vantagens:
      - Mantém o contexto e o valor de prova
      - Permite pesquisar entre instituições
      - Escalável por níveis
      limites:
      - Hierarquias rígidas
      - Linguagem herdada dos produtores
      - Muito material por descrever
      escolher: Para conjuntos produzidos por uma pessoa ou organização na sua atividade. Para coleções reunidas por tema ou objetos isolados, usa normas de biblioteca ou de museu.
      avaliar:
      - Conformidade com a norma
      - Coerência automática entre níveis
      - Autoria e data da descrição
      - Facilidade de encontrar, testada com utilizadores
    termos:
    - termo: Proveniência
      def: Relação entre os documentos e a entidade que os produziu ou reuniu.
    - termo: Ordem original
      def: Organização dada pelo produtor, que se conserva por informar sobre a sua atividade.
    - termo: Fundo
      def: Conjunto de documentos com a mesma proveniência.
    - termo: Avaliação arquivística
      def: Decisão fundamentada sobre o que conservar e o que eliminar.
    - termo: Autenticidade
      def: Qualidade de um documento que é o que afirma ser, demonstrada por forma, contexto e custódia.
    seminario:
    - Que nota do arquivista escreverias para um fundo de polícia política com títulos ofensivos?
    - Um disco rígido chega sem pastas nem ordem aparente. Que sentido tem ali a ordem original?
    - O que perde um historiador se o catálogo não disser que uma série inteira está por descrever?
    leituras:
    - ric
  preservacao-digital:
    seccoes:
    - tipo: historia
      titulo: Uma herança ilegível
      md: |
        Em 1995, @rothenberg1995 imaginou os netos a encontrar um disco com a indicação do lugar onde estava a sua fortuna. A tinta da carta lia-se; o disco precisava de uma máquina, de um programa e de um formato que já não existiam. O artigo tornou conhecido um problema que os arquivos começavam a sentir: preservar um documento digital é preservar a **capacidade de o interpretar**.

        Seguiu-se o modelo de referência OAIS, que definiu funções e responsabilidades de um arquivo digital e um vocabulário comum. O manual da Digital Preservation Coalition traduz esse vocabulário para instituições de todos os tamanhos [@dpchandbook].
    - tipo: teoria
      titulo: O que é o mesmo documento?
      md: |
        @kirschenbaum2008 distingue a materialidade **forense**, as marcas físicas únicas num suporte, da materialidade **formal**, a cadeia de símbolos que um sistema apresenta. A preservação escolhe um nível. Manter os bits não garante que se vejam; manter a aparência obriga a mudar os bits.

        @owens2018 organiza o campo em torno de ideias que contrariam a intuição: nada foi preservado, há apenas coisas a **ser** preservadas; a preservação exige pessoas e orçamento antes de programas; e é uma intervenção que transforma.

        Quanto ao risco, @baker2006 mostram que as falhas de armazenamento não são só discos avariados. Há erros latentes, que se descobrem tarde, falhas humanas, ataques e problemas económicos. A pior propriedade é a **correlação**: três cópias na mesma sala, com o mesmo programa e a mesma palavra-passe são quase uma só.
    - tipo: metodo
      titulo: Um plano à medida
      md: |
        1. **Faz um inventário:** o que existe, em que formato, com que valor.
        2. **Calcula somas de verificação** na entrada e guarda-as em separado.
        3. **Mantém três cópias,** em dois tipos de suporte ou sistema, uma noutro local.
        4. **Verifica com regularidade** e repara a partir de uma cópia sã. A orientação da NDSA ajuda a escolher a frequência [@ndsafixity].
        5. **Escolhe formatos** abertos e documentados, e guarda o original com a versão migrada.
        6. **Regista cada ação:** quem, quando, o quê, com que resultado.
        7. **Testa a recuperação.** Uma cópia que nunca se restaurou é uma hipótese.
        8. **Prevê a sucessão** institucional e o financiamento.
    - tipo: debate
      titulo: Migrar, emular ou deixar morrer?
      md: |
        **Migrar** converte para formatos atuais; é barato por ficheiro e acumula perdas. **Emular** recria a máquina antiga; conserva o comportamento e exige direitos sobre programas e muito saber técnico. Uma folha de cálculo aceita a primeira, uma obra de arte interativa pede a segunda.

        Outra discussão ganhou peso. Guardar tudo tem um custo ambiental que cresce com os dados, as cópias e as verificações. @pendergrass2019 propõem mudar o padrão: avaliar com rigor, aceitar níveis diferentes de perda conforme o valor, verificar menos vezes onde o risco é baixo. É uma ideia difícil para uma profissão formada na aversão à perda, e coerente com a tradição da avaliação arquivística.
    - tipo: caso
      titulo: O livro de 1986 que durou menos do que o de 1086
      md: |
        Para os 900 anos do *Domesday Book*, a BBC reuniu contributos de cerca de um milhão de pessoas num retrato multimédia da Grã-Bretanha, em videodisco. Quinze anos depois, quase não havia equipamento que o lesse; o original, em pergaminho, continua legível.

        @darlington2003 contam o salvamento. Foi preciso recuperar leitores, extrair dados e imagens, compreender um formato sem documentação completa e recriar o programa. As dificuldades técnicas resolveram-se, e as jurídicas foram mais duras, porque os direitos de milhares de contribuições nunca tinham sido pensados para outros meios. A lição prática: guardar a **documentação** e resolver os **direitos** na criação.
    - tipo: tendencias
      titulo: Arquivar a rede
      md: |
        A rede é o documento central da vida pública desde os anos 1990, e desaparece depressa. O Arquivo.pt recolhe e disponibiliza páginas sobretudo portuguesas desde 1996, com pesquisa por texto e por imagem e interfaces para investigação [@arquivopt].

        A obra coletiva de @gomes2021 mostra o que se faz com arquivos da rede e o que é preciso saber deles: uma página arquivada é uma **reconstrução**, com elementos recolhidos em momentos diferentes, e pode nunca ter existido assim. As redes sociais e as aplicações, com conteúdos personalizados, continuam em grande parte por preservar.
    codigo:
      titulo: Quantas cópias, verificadas de quanto em quanto tempo?
      md: |
        Simula trinta anos de falhas silenciosas. As cópias independentes ajudam muito; sem verificação, ajudam pouco; e um risco comum a todas põe um teto à segurança.
      code: |
        import random
        random.seed(2026)

        def perder(copias, verificar_cada, anos=30, falha=0.05, comum=0.0, ensaios=4000):
            """Proporção de ficheiros perdidos. Uma verificação repara as cópias más se restar uma boa."""
            perdidos = 0
            for _ in range(ensaios):
                boas = copias
                for ano in range(1, anos + 1):
                    if random.random() < comum:                      # incêndio, ataque, fim do contrato
                        boas = 0
                    boas -= sum(random.random() < falha for _ in range(boas))
                    if boas <= 0:
                        perdidos += 1
                        break
                    if verificar_cada and ano % verificar_cada == 0:
                        boas = copias
            return perdidos / ensaios

        print("cópias   nunca verifica   a cada 5 anos   todos os anos")
        for c in (1, 2, 3, 4):
            print(f"{c:>4}   " + "".join(f"{perder(c, v):>13.1%}   " for v in (None, 5, 1)))

        print("\\nTrês cópias verificadas todos os anos, com um risco comum:")
        for comum in (0, 0.001, 0.005, 0.01):
            print(f"  risco comum de {comum:.1%} por ano -> perda em 30 anos: {perder(3, 1, comum=comum):.1%}")
    ficha:
      fundamentos: Ciência arquivística, engenharia de fiabilidade e teoria da materialidade digital. Preservar é gerir riscos ao longo do tempo para manter objetos autênticos, compreensíveis e utilizáveis.
      objetivos: Garantir que documentos e dados digitais continuem acessíveis e fiáveis para lá da vida dos suportes, formatos e instituições.
      pressupostos:
      - Propriedades significativas definidas
      - Cópias independentes
      - Verificação e reparação regulares
      - Responsabilidade e financiamento atribuídos
      procedimento:
      - Inventariar e avaliar
      - Receber com soma de verificação
      - Descrever e registar metadados
      - Armazenar cópias independentes
      - Verificar e reparar
      - Migrar ou emular
      - Testar o acesso
      - Rever o plano
      ferramentas: Archivematica, BagIt, DROID, FITS; repositórios como o Zenodo; Arquivo.pt para páginas da rede.
      vantagens:
      - Reduz perdas de forma mensurável
      - Mantém o valor de prova
      - Torna possível a reutilização
      limites:
      - Custo permanente
      - Dependência de instituições
      - Impacto ambiental
      escolher: Para tudo o que tenha valor duradouro, com esforço proporcional. Para dados que se podem gerar de novo, guarda antes o código.
      avaliar:
      - Percentagem de ficheiros verificados
      - Recuperações testadas
      - Formatos em risco identificados
      - Plano de sucessão escrito
    termos:
    - termo: Fixidez
      def: Propriedade de um ficheiro que não sofreu alterações, demonstrada por soma de verificação.
    - termo: OAIS
      def: Modelo de referência que define funções e conceitos de um arquivo digital.
    - termo: Migração
      def: Conversão de um objeto para outro formato ou sistema.
    - termo: Emulação
      def: Recriação do ambiente original em que um objeto digital funcionava.
    - termo: Propriedades significativas
      def: Características que têm de sobreviver para que o objeto continue a ser o mesmo.
    - termo: Falha correlacionada
      def: Acontecimento que atinge várias cópias ao mesmo tempo.
    seminario:
    - 'Que propriedades de um fórum de moradores são significativas: o texto, a ordem, o aspeto, as reações?'
    - As três cópias da tua tese são independentes? Enumera os riscos comuns.
    - Propõe um critério para deixar perder alguma coisa, e defende-o perante quem a criou.
    leituras:
    - gomes2021
  curadoria-dados:
    seccoes:
    - tipo: historia
      titulo: De tratar objetos a tratar dados
      md: |
        *Curar* vem dos museus: escolher, cuidar, interpretar. A palavra passou para os dados no início dos anos 2000, quando a ciência em rede começou a produzir mais do que conseguia guardar. O modelo do ciclo de vida de @higgins2008, do Digital Curation Centre britânico, pôs a tónica num ponto simples: as decisões tomadas na **criação** determinam o que será possível no fim.

        @borgman2015 estudou durante anos como diferentes disciplinas lidam com dados e chegou a uma definição relacional: dados são entidades usadas como **evidência** de fenómenos por alguém. A mesma fotografia é uma recordação, um objeto de museu ou um dado, conforme o uso.
    - tipo: teoria
      titulo: O que viaja com os dados
      md: |
        @leonelli2016, filósofa da ciência, segue os dados biológicos nas suas **viagens** entre laboratórios. Para serem reutilizados noutro contexto, têm de ser retirados do original, etiquetados e acompanhados de informação suficiente para que alguém os recontextualize. Quem faz esse trabalho, em geral pouco reconhecido, decide que perguntas futuras serão possíveis.

        @posner2015 mostra porque é que nas humanidades a palavra *dados* incomoda. Uma pessoa que trabalha com um filme ou um manuscrito não o sente como dado, e tem razão, porque o interesse está muitas vezes no que resiste à tabela. A curadoria, neste campo, inclui explicar o que ficou de fora.
    - tipo: metodo
      titulo: Limpar deixando rasto
      md: |
        1. **Guarda o original** só para leitura.
        2. **Traça um perfil:** valores únicos, vazios, formatos, duplicados.
        3. **Escreve regras,** com o caso que as motivou.
        4. **Aplica-as por código,** uma de cada vez, com registo do que cada uma mudou.
        5. **Distingue vazios:** desconhecido, não se aplica, por preencher.
        6. **Normaliza contra vocabulários** e mede quantos termos se conseguem ligar. @vanhooland2013 encontraram diferenças grandes consoante a coleção e a língua.
        7. **Mostra as alterações a quem conhece a coleção.**
        8. **Publica** dados, regras e registo, com versão e licença.
    - tipo: debate
      titulo: O trabalho invisível da limpeza
      md: |
        @plantin2019 observou o quotidiano de um grande arquivo de dados sociais. Quem trata os ficheiros corrige, uniformiza e documenta segundo protocolos exigentes e, no fim, **apaga as marcas** do seu trabalho, porque o ideal é um conjunto de dados sem mácula. A invisibilidade serve a confiança e prejudica o reconhecimento e a crítica.

        O segundo debate é sobre até onde limpar. Corrigir "c. 1939" para "1939" simplifica e mente. Unificar *lavrador* e *agricultor* facilita contagens e apaga uma diferença social. A regra defensável é nunca substituir: **acrescentar** uma coluna normalizada ao lado da original.
    - tipo: caso
      titulo: Metadados de um museu a caminho do Wikidata
      md: |
        @vanhooland2013 trabalharam com os metadados abertos do Powerhouse Museum, de Sydney: cerca de 75 mil objetos descritos ao longo de décadas. Usaram uma ferramenta de limpeza para retirar duplicados, separar valores múltiplos e reconciliar as categorias com vocabulários controlados.

        Mediram o que outros costumam afirmar: que proporção de termos encontra correspondência, quantas ligações estão certas, em que tipo de termos falha. Os vocabulários gerais cobriam mais, os especializados acertavam mais. Concluíram que a reconciliação automática compensa **com revisão humana**, e que os resultados devem ser publicados com as taxas, para que quem reutiliza saiba com o que conta.
    - tipo: tendencias
      titulo: Curadoria antes do treino
      md: |
        A qualidade dos dados voltou ao centro com os modelos de aprendizagem automática. Um erro sistemático num catálogo que antes incomodava alguns investigadores passa a ser reproduzido por sistemas usados por milhões. Daí a multiplicação de fichas de documentação para conjuntos de dados, que verás noutra unidade.

        As práticas de laboratório aproximam-se da curadoria clássica: versões, proveniência, responsáveis nomeados. O contributo das humanidades é a pergunta sobre a **origem**: quem descreveu isto, para quê, com que palavras. Nenhuma ferramenta de limpeza a faz sozinha.
    codigo:
      titulo: Um registo que permite desfazer
      md: |
        Cada regra é uma função pequena com motivo. O programa aplica-as, regista cada alteração e mede a qualidade antes e depois. O original fica sempre ao lado.
      code: |
        import csv, re
        from collections import Counter

        with open("dados/metadados_colecao.csv", encoding="utf-8") as f:
            original = list(csv.DictReader(f))
        dados, registo = [dict(l) for l in original], []

        def regra(nome, motivo, campo, funcao):
            for i, l in enumerate(dados):
                novo = funcao(l[campo])
                if novo != l[campo]:
                    registo.append((nome, i, campo, l[campo], novo))
                    l[campo] = novo
            print(f"  {nome:<22} {sum(r[0] == nome for r in registo):>2} alterações   ({motivo})")

        def ano_minimo(data):
            m = re.search(r"\\d{4}", data)
            if m:
                return m[0]
            s = re.search(r"séc\\.\\s*([IVX]+)", data)
            if s:
                v = {"I": 1, "V": 5, "X": 10}
                n = [v[c] for c in s[1]]
                return str((sum(-a if a < b else a for a, b in zip(n, n[1:] + [0])) - 1) * 100 + 1)
            return ""

        print("Regras aplicadas")
        regra("espaços", "erro de digitação", "titulo", str.strip)
        regra("maiúscula inicial", "Azulejo e azulejo são o mesmo tipo", "tipo", lambda v: v.strip().capitalize())
        regra("licença explícita", "vazio não autoriza a reutilização", "licenca", lambda v: v or "por esclarecer")
        for l in dados:
            l["ano_minimo"] = ano_minimo(l["data"])          # coluna nova: a data original não se toca

        unicos, repetidos = {}, []
        for l in dados:
            if l["identificador"] in unicos:
                repetidos.append((l["identificador"], "igual" if unicos[l["identificador"]] == l else "DIFERENTE"))
            unicos.setdefault(l["identificador"], l)
        print("  duplicados:", repetidos)

        def perfil(linhas):
            n = len(linhas)
            return {"linhas": n, "tipos": len({l["tipo"] for l in linhas}), "vazios": sum(not v for l in linhas for v in l.values())}
        print("\\nAntes: ", perfil(original), "\\nDepois:", perfil(list(unicos.values())))
        print("Exemplo de data:", [(l["data"], l["ano_minimo"]) for l in dados if not l["data"].isdigit()][:3])

        for nome, i, campo, antes, depois in reversed(registo):
            dados[i][campo] = antes
        print("Desfeito a partir do registo:", all({k: l[k] for k in o} == o for l, o in zip(dados, original)))
    ficha:
      fundamentos: Ciência da informação e estudos da prática científica. Os dados são evidência para alguém num contexto, e a curadoria constrói as condições para que o sejam noutro.
      objetivos: Tornar conjuntos de dados coerentes, documentados, reutilizáveis e duradouros, sem apagar a sua história.
      pressupostos:
      - Original conservado
      - Regras explícitas
      - Conhecimento da coleção disponível
      - Público de reutilização previsto
      procedimento:
      - Conservar o original
      - Traçar o perfil
      - Definir regras com exemplos
      - Aplicar e registar
      - Reconciliar com vocabulários
      - Validar com especialistas
      - Documentar
      - Publicar com versão
      ferramentas: OpenRefine, pandas, Frictionless Data; vocabulários do Getty; Git para dados pequenos.
      vantagens:
      - Aumenta a confiança e a reutilização
      - Deteta erros antigos
      - Torna o processo auditável
      limites:
      - Demorada e pouco reconhecida
      - Normalizar pode apagar diferenças
      - Vocabulários desiguais por língua e cultura
      escolher: Sempre que os dados vão ser usados por mais alguém ou mais do que uma vez. Para uma exploração rápida, basta anotar os problemas vistos.
      avaliar:
      - Registo completo das alterações
      - Métricas antes e depois
      - Amostra revista por especialista
      - Reutilização bem-sucedida por terceiros
    termos:
    - termo: Perfil de dados
      def: Descrição sistemática dos valores, vazios e formatos de um conjunto.
    - termo: Vocabulário controlado
      def: Lista de termos autorizados, com relações e definições.
    - termo: Ciclo de vida dos dados
      def: Sequência de fases, da conceção à reutilização ou eliminação [@higgins2008].
    - termo: Viagem dos dados
      def: Deslocação de dados entre contextos, com retirada e reposição de informação [@leonelli2016].
    - termo: Coluna derivada
      def: Campo novo com o valor normalizado, mantendo o original.
    seminario:
    - Que alteração desta lição pode ofender quem fez o catálogo? Como a discutirias?
    - '"Vazio" tem três sentidos na tua tabela. Como os distingues sem inventar informação?'
    - Descreve o trabalho invisível por trás de um conjunto de dados que usaste. Quem o fez?
    leituras:
    - phopenrefine
  investigacao-reprodutivel:
    seccoes:
    - tipo: historia
      titulo: Um geofísico cansado de ser enganado por si mesmo
      md: |
        No início dos anos 1990, Jon Claerbout, geofísico em Stanford, notou que nem o seu próprio grupo conseguia refazer figuras de anos anteriores. Propôs que um artigo eletrónico permitisse gerar cada figura com um comando [@claerbout1992]. A ideia que ficou é que um artigo computacional é apenas a **publicidade** da investigação, que está nos dados e no programa.

        Vinte anos depois, @peng2011 apresentou a reprodutibilidade como padrão mínimo quando a repetição completa é cara demais. Em 2015, uma grande colaboração tentou repetir cem estudos de psicologia e obteve resultados significativos em cerca de 36%, contra 97% nos originais [@osc2015].
    - tipo: teoria
      titulo: Reproduzir, replicar, reinterpretar
      md: |
        O relatório das academias norte-americanas fixou uma distinção útil [@nasem2019]. **Reprodutibilidade**: obter resultados consistentes com os mesmos dados, passos e código. **Replicabilidade**: obter resultados consistentes em estudos novos, com dados próprios. A primeira é uma propriedade do trabalho publicado; a segunda diz algo sobre o mundo.

        @schoch2023rr alarga o quadro às humanidades digitais e organiza um espaço de possibilidades segundo o que se mantém ou muda: pergunta, dados, método, equipa. Repetir com o mesmo corpus e outro método é uma **reanálise**, com outro corpus é uma **reinvestigação**. O ganho está em saber o que cada repetição pode provar.
    - tipo: metodo
      titulo: Deixar o caminho feito
      md: |
        1. **Uma pasta, uma estrutura:** dados originais, dados tratados, código, resultados, texto.
        2. **Tudo por código,** da limpeza às figuras. O que for manual é descrito passo a passo.
        3. **Versões** do código com mensagens que explicam o porquê [@wilson2017].
        4. **Ambiente registado:** linguagem, bibliotecas e números de versão.
        5. **Acaso controlado:** sementes fixas, e resultados com várias sementes.
        6. **Um comando** que refaz tudo, testado noutra máquina.
        7. **Somas de verificação** dos dados de entrada e dos resultados.
        8. **Depósito** com licença, DOI e instruções curtas.

        O manual comunitário da *Turing Way* desenvolve cada ponto com exemplos [@turingway].
    - tipo: debate
      titulo: As humanidades devem replicar?
      md: |
        @peels2018 defendem que sim: a replicação é possível em muitos estudos empíricos das humanidades, e desejável pelas mesmas razões que noutros campos. @penders2019 respondem que a exigência pressupõe um tipo de conhecimento. Onde o valor está na interpretação situada, repetir não testa nada, e impor a norma pode desvalorizar outras formas de rigor, como a transparência sobre o percurso ou o confronto entre leituras.

        Há espaço para os dois. Uma contagem de palavras tem de ser reproduzível. A leitura do seu significado tem de ser **discutível**, o que exige que outra pessoa possa chegar ao mesmo ponto de partida.
    - tipo: caso
      titulo: Setenta e três equipas, os mesmos dados
      md: |
        @breznau2022 pediram a 73 equipas que testassem a mesma hipótese, a de que a imigração reduz o apoio às políticas sociais, com os mesmos dados. As conclusões dividiram-se entre efeitos negativos, positivos e nenhum. Cada equipa tomou dezenas de decisões documentadas, e nem essas decisões, nem a experiência, nem as convicções prévias explicaram grande parte da variação.

        Cada trabalho podia ser perfeitamente reprodutível. O estudo mostra que isso não chega para confiar numa resposta: há um **universo de incerteza** nas escolhas legítimas de análise. A reprodutibilidade é o que permite vê-lo.
    - tipo: tendencias
      titulo: Do depósito à execução
      md: |
        A investigação sobre código depositado revela uma distância entre disponível e executável: a maioria dos ficheiros de R examinados num grande repositório falhava à primeira [@trisovic2022], e os cadernos em Python têm problemas semelhantes [@pimentel2019]. As causas são banais, como caminhos absolutos, bibliotecas em falta e versões por indicar.

        As respostas técnicas são os contentores, que congelam o ambiente, e revistas que executam o código durante a avaliação. A resposta cultural é valorizar quem o faz. Trabalhar no navegador, como nesta aplicação, resolve parte do problema por outra via: o ambiente é o mesmo para toda a gente e fica na página.
    codigo:
      titulo: Uma análise que se verifica sozinha
      md: |
        Regista o que entrou, com que versão e que resultado saiu. Se alguém repetir e algo mudar, o manifesto diz **o quê**. A última linha simula uma alteração invisível nos dados.
      code: |
        import csv, hashlib, io, json, random, sys

        def impressao(texto):
            return hashlib.sha256(texto.encode("utf-8")).hexdigest()[:12]

        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            BRUTO = f.read()

        def analise(bruto, semente=2026, reamostras=500):
            linhas = [l for l in csv.DictReader(io.StringIO(bruto)) if l["satisfacao"].isdigit()]
            valores = [int(l["satisfacao"]) for l in linhas]
            rng = random.Random(semente)                    # gerador próprio: não depende de outro código
            medias = sorted(sum(rng.choices(valores, k=len(valores))) / len(valores) for _ in range(reamostras))
            return {"n": len(valores), "media": round(sum(valores) / len(valores), 3),
                    "intervalo": [round(medias[int(0.025 * reamostras)], 3), round(medias[int(0.975 * reamostras)], 3)]}

        def manifesto(bruto, **parametros):
            r = analise(bruto, **parametros)
            return {"python": sys.version.split()[0], "dados": impressao(bruto), "parametros": parametros or "por omissão",
                    "resultado": r, "impressao_resultado": impressao(json.dumps(r, sort_keys=True))}

        publicado = manifesto(BRUTO)
        print(json.dumps(publicado, ensure_ascii=False, indent=1))

        def comparar(outro):
            return [k for k in publicado if publicado[k] != outro[k]] or "tudo igual"

        print("\\nRepetição idêntica:       ", comparar(manifesto(BRUTO)))
        print("Outra semente:            ", comparar(manifesto(BRUTO, semente=7)))
        alterado = BRUTO.replace(",1120,2,", ",1120,3,", 1)
        print("Um valor mudado nos dados:", comparar(manifesto(alterado)))
    ficha:
      fundamentos: Norma científica da verificabilidade, aplicada à computação. Um resultado é crível na medida em que o percurso que o produziu pode ser refeito e discutido por outra pessoa.
      objetivos: Permitir verificar, corrigir, ensinar e prolongar uma investigação computacional.
      pressupostos:
      - Dados partilháveis ou descritos
      - Passos automatizados
      - Ambiente registado
      - Tempo previsto para documentar
      procedimento:
      - Organizar o projeto
      - Automatizar
      - Versionar
      - Fixar ambiente e sementes
      - Testar de raiz noutra máquina
      - Descrever o que é manual
      - Depositar com DOI e licença
      ferramentas: Git, Quarto e Jupyter, renv, conda ou uv, Docker; Zenodo e OSF para depósito.
      vantagens:
      - Deteta erros cedo
      - Facilita colaborar e regressar ao trabalho
      - Aumenta a confiança
      limites:
      - Não garante que a conclusão seja verdadeira
      - Dados sensíveis não se podem partilhar
      - Os ambientes envelhecem
      escolher: 'Em qualquer trabalho com código. A profundidade varia: um guião comentado para um ensaio, um contentor para um artigo com simulações.'
      avaliar:
      - Outra pessoa refaz os resultados com um comando
      - Resultados iguais ou diferenças explicadas
      - Instruções testadas
      - Depósito persistente
    termos:
    - termo: Reprodutibilidade
      def: Obtenção de resultados consistentes com os mesmos dados, código e condições [@nasem2019].
    - termo: Replicabilidade
      def: Obtenção de resultados consistentes com dados novos e a mesma pergunta.
    - termo: Reanálise
      def: Aplicação de outro método aos mesmos dados.
    - termo: Semente
      def: Valor inicial que torna repetível uma sequência pseudoaleatória.
    - termo: Contentor
      def: Pacote que inclui o programa e todo o ambiente de que precisa.
    seminario:
    - Coloca três estudos da tua área no espaço definido por Schöch. Que tipo de repetição faria sentido em cada um?
    - Peels e Bouter ou Penders e colegas? Constrói o melhor argumento contra a posição que preferes.
    - Os teus dados não podem ser partilhados por lei. Que versão da reprodutibilidade ainda podes oferecer?
    leituras:
    - turingway
`;export{e as default};