# Submeter a HumanCode à Google Play e à App Store

A aplicação móvel é a mesma app web, empacotada com [Capacitor](https://capacitorjs.com) para Android e iOS.
Funciona **sem internet**: o Python (Pyodide), o SQL e os dados de exemplo vão dentro da app.

Tudo o que se pode preparar no repositório já está feito. Falta o que só o titular das contas pode
fazer: criar as contas de programador, gerar as chaves de assinatura e preencher os formulários das lojas.

## O que já está pronto

| Peça | Onde |
| --- | --- |
| Projeto Android (Gradle, AAB assinável) | `android/` |
| Projeto iOS (Xcode, Swift Package Manager) | `ios/` |
| Identificador da app | `io.github.oliveirapedrojoao.humancode` (`capacitor.config.json`) |
| Versão | `2.2.0` (de `package.json`; no iOS, `MARKETING_VERSION` do projeto Xcode); número de compilação = n.º da execução do GitHub Actions |
| Ícones (adaptável no Android) e ecrã inicial | gerados a partir de `store/fonte/` |
| Textos das lojas em português europeu | `fastlane/metadata/` |
| 8 capturas por aparelho: telemóvel e tablet Android, iPhone 6,9" e iPad 13" | `fastlane/metadata/android/pt-PT/images/`, `fastlane/screenshots/pt-PT/` |
| Ícone 512 × 512 e gráfico de destaque 1024 × 500 (Google Play) | `fastlane/metadata/android/pt-PT/images/` |
| Páginas de privacidade, de suporte e para apagar a conta | `public/privacidade.html`, `public/suporte.html`, `public/apagar-conta.html` (publicadas no GitHub Pages) |
| Apagar conta ou perfil de convidado dentro da app (exigido pela Apple) | Perfil → Apagar conta |
| Entrar sem registo, para quem usa e para quem revê | botão «Começar agora» |
| Lembrete diário opcional (notificação local, desligada por omissão) | Perfil → Lembrete diário |
| Manifesto de privacidade iOS, declaração de encriptação | `ios/App/App/PrivacyInfo.xcprivacy`, `Info.plist` |
| Compilação, assinatura e envio automáticos | `.github/workflows/apps-moveis.yml` |
| Criação da chave Android e dos segredos | `scripts/chave-android.sh` |
| Verificação do AAB em cada compilação | `scripts/verificar-aab.mjs` |
| Envio de textos e capturas | `fastlane/Fastfile` |

> **Antes de submeter:** confirma que estas páginas abrem, porque as lojas verificam os endereços:
> [privacidade](https://oliveirapedrojoao.github.io/Meseu-App/privacidade.html),
> [suporte](https://oliveirapedrojoao.github.io/Meseu-App/suporte.html) e
> [apagar a conta](https://oliveirapedrojoao.github.io/Meseu-App/apagar-conta.html).
> Se alguma faltar, junta primeiro o ramo com as alterações ao `main`.

> **O identificador da app é definitivo** depois do primeiro envio. Se quiseres outro (por exemplo,
> com um domínio teu), muda-o agora em `capacitor.config.json`, `android/app/build.gradle`
> (`namespace` e `applicationId`), no Xcode (*Bundle Identifier*), em `fastlane/Appfile` e no
> workflow, e corre `npx cap sync`.

---

## Por onde começar

1. **Cria as contas** de programador (secção 1). A verificação de identidade pode demorar dias.
2. **Cria a chave Android** e guarda os quatro segredos no GitHub (2.1 e 2.2). Para o iOS, guarda os
   quatro segredos da Apple (3.2).
3. **Gera as versões**: no GitHub, *Releases → Draft a new release*, tag nova `v2.2.0`, destino `main`,
   *Publish release*. O workflow *Apps móveis* compila e assina as duas apps e envia a de iOS para o TestFlight.
4. **Google Play**: carrega o primeiro AAB à mão (2.4) e preenche a ficha (2.3).
5. **App Store**: preenche a ficha (3.3) e submete (3.4).

Faz o passo 2 antes do 3: sem os segredos, a tag só compila e não assina nem envia.

## 1. Contas de programador (só tu podes criar)

- **Google Play Console** — <https://play.google.com/console/signup> · taxa única de 25 USD ·
  verificação de identidade. Contas pessoais novas têm de fazer um **teste fechado com pelo menos
  12 testadores durante 14 dias** antes de poderem publicar em produção.
  A regra aplica-se às contas pessoais criadas depois de 13 de novembro de 2023
  ([Google](https://support.google.com/googleplay/android-developer/answer/14151465)).
- **Apple Developer Program** — <https://developer.apple.com/programs/enroll/> · 99 USD/ano.
- **Estatuto de comerciante na União Europeia**: as duas lojas perguntam se és comerciante (*trader*), por
  causa do Regulamento dos Serviços Digitais. Sem resposta, a Apple não distribui a app na UE. Se fores
  comerciante, a morada, o telefone e o email ficam públicos. Quem decide és tu: uma app gratuita, sem anúncios
  e sem atividade profissional associada costuma ser declarada como **não comerciante**, mas em caso de dúvida
  pede aconselhamento.

## 2. Google Play

### 2.1 Chave de carregamento (uma vez)

No teu computador, na pasta do repositório (Terminal no macOS e no Linux, Git Bash no Windows):

```bash
bash scripts/chave-android.sh
```

O comando cria a pasta `humancode-chave` na tua pasta pessoal, com dois ficheiros:

- `humancode-upload.jks`: a chave de carregamento;
- `segredos-github.txt`: os quatro valores a copiar no passo seguinte.

Guarda os dois num gestor de palavras-passe. **Nunca** os ponhas no Git nem os envies por mensagem. A Google
Play guarda a chave de assinatura final (*Play App Signing*); esta é só a chave de carregamento e pode ser
substituída, a pedido, se a perderes.

### 2.2 Segredos no GitHub

Em *Settings → Secrets and variables → Actions → New repository secret*:

| Segredo | Valor |
| --- | --- |
| `ANDROID_KEYSTORE_PASSWORD` | 1.º valor de `segredos-github.txt` |
| `ANDROID_KEY_ALIAS` | `humancode` |
| `ANDROID_KEY_PASSWORD` | 3.º valor (igual ao primeiro) |
| `ANDROID_KEYSTORE_BASE64` | a última linha, que é muito longa: copia-a inteira |

### 2.3 Criar a app na Play Console

1. *Criar app* → nome **HumanCode: Aprende a programar**, idioma predefinido **Português (Portugal)**, App, Gratuita.
2. **Ficha da loja**: copia `fastlane/metadata/android/pt-PT/` (título, descrição breve, descrição
   completa), carrega `images/icon.png`, `images/featureGraphic.png`, as capturas de
   `phoneScreenshots/` e de `tenInchScreenshots/`. Categoria: **Educação**. Email de contacto: o teu.
3. **Política de privacidade**: `https://oliveirapedrojoao.github.io/Meseu-App/privacidade.html`
4. **Acesso à app**: "Todas as funcionalidades estão disponíveis sem restrições" (a app usa-se sem
   registo). A conta `demo@humancode.app` / `humancode` abre um perfil com progresso de exemplo.
5. **Anúncios**: não contém anúncios. **Compras na app**: não tem (os cristais só se ganham a aprender).
6. **Classificação de conteúdo** (questionário IARC): categoria *Referência, notícias ou educação*;
   responde "não" a violência, sexo, linguagem imprópria, drogas, jogos de azar (não há prémios aleatórios), interação entre
   utilizadores e partilha de localização. Resultado esperado: *PEGI 3 / Everyone*.
   Só há ligações para sites externos na bibliografia, e abrem no navegador.
7. **Público-alvo**: 18 anos ou mais (a app destina-se ao ensino superior; não é dirigida a crianças).
8. **Segurança dos dados**:
   - "A app recolhe ou partilha algum dos tipos de dados de utilizador necessários?" → **Não**
     (os dados ficam apenas no dispositivo; o que é tratado só no dispositivo não conta como recolha).
   - Encriptação em trânsito: não se aplica (não há transmissão).
   - **Criação de contas**: a app permite uma conta opcional com email e palavra-passe, guardada só no
     dispositivo. Indica *nome de utilizador e palavra-passe* e, no endereço para eliminar a conta,
     `https://oliveirapedrojoao.github.io/Meseu-App/apagar-conta.html`. As regras da Google não falam de contas
     que só existem no dispositivo; esta é a resposta mais prudente.
9. **App governamental / financeira / saúde**: não.
10. **Permissões**: a app pede apenas `POST_NOTIFICATIONS` (quando a pessoa liga o lembrete). Não usa
    alarmes exatos, por isso não há declaração a preencher.

### 2.4 Primeiro carregamento (manual)

A Google só aceita envios automáticos depois do primeiro AAB carregado à mão:

1. Com os segredos já guardados, cria a tag `v2.2.0` (*Releases → Draft a new release*, destino `main`) ou
   corre o workflow *Apps móveis* à mão (*Actions → Apps móveis → Run workflow*). O AAB assinado fica nos
   *Artifacts* da execução, em `humancode-android-N`. Se o nome acabar em `-sem-assinatura`, faltam os segredos.
2. Na Play Console: *Testes → Testes internos → Criar versão* → carrega o AAB → notas da versão de
   `changelogs/default.txt`.
3. Depois, passa a **Teste fechado** (12 testadores, 14 dias, se a conta for pessoal) e pede o acesso
   à produção.

### 2.5 Envios automáticos (opcional, depois do 1.º)

1. Play Console → *Configuração → Acesso à API* → cria uma conta de serviço no Google Cloud com a
   função *Release manager* (ou permissões de lançamento para esta app).
2. Guarda o JSON da conta de serviço no segredo `PLAY_SERVICE_ACCOUNT_JSON`.
3. Cada tag `v*` passa a enviar o AAB e as notas da versão para os testes internos.
   Se o envio falhar com *"Only releases with status draft may be created on draft app"*, a ficha da app ainda
   não está completa: em *Settings → Secrets and variables → Actions → Variables*, cria
   `PLAY_RELEASE_STATUS` com o valor `draft` e apaga-a depois da primeira aprovação.
4. Para atualizar textos e imagens a partir do repositório: `SUPPLY_JSON_KEY=caminho.json bundle exec fastlane android metadata`.

## 3. App Store (iOS e iPadOS)

### 3.1 Identificador e app no App Store Connect

1. <https://developer.apple.com/account/resources/identifiers> → *+* → App IDs → App →
   Bundle ID explícito **`io.github.oliveirapedrojoao.humancode`** (sem capacidades extra).
2. <https://appstoreconnect.apple.com> → *Apps → +* → Nova app: iOS, nome **HumanCode**, idioma
   principal **Português (Portugal)**, o Bundle ID acima, SKU `humancode`.

### 3.2 Chave da API do App Store Connect (para o envio automático)

*Utilizadores e acesso → Integrações → App Store Connect API → +* → função **Admin** (necessária para
o Xcode criar os certificados de distribuição automaticamente). Descarrega o `.p8` (só é possível uma
vez) e cria os segredos no GitHub:

| Segredo | Valor |
| --- | --- |
| `APPLE_TEAM_ID` | Team ID (canto superior direito em developer.apple.com → *Membership*) |
| `ASC_KEY_ID` | Key ID da chave |
| `ASC_ISSUER_ID` | Issuer ID (no topo da página das chaves) |
| `ASC_KEY_P8_BASE64` | resultado de `base64 -i AuthKey_XXXX.p8` |

Com isto, cada tag `v*` compila, assina e envia a app para o **TestFlight** (num Mac do GitHub
Actions — não precisas de um Mac). Em alternativa, num Mac com Xcode: `npm run cap:ios` →
*Product → Archive → Distribute App*.

### 3.3 Ficha da app

Copia de `fastlane/metadata/pt-PT/` (ou envia tudo com
`APP_STORE_CONNECT_API_KEY_PATH=chave.json bundle exec fastlane ios metadata`):

- Nome, subtítulo, texto promocional, descrição, palavras-chave, URL de suporte, URL de marketing.
- Capturas: `fastlane/screenshots/pt-PT/` — `iphone69-*` (iPhone 6,9") e `ipad13-*` (iPad 13").
- Categoria principal **Educação**, secundária **Referência**.
- Copyright: `2026` seguido do teu nome.
- **Classificação etária**: responde "nenhum" a todos os temas e "não" às capacidades (redes sociais,
  conteúdo de utilizadores, mensagens, publicidade, partilha de localização, acesso livre à web) → **4+**.
  O que se escreve na app fica no dispositivo e ninguém mais o vê. Desde setembro de 2026, as perguntas sobre
  redes sociais são obrigatórias ([Apple](https://developer.apple.com/news/?id=tlur8uvi)).
- **Privacidade da app** → "Não recolhemos dados desta app" (*Data Not Collected*).
  Política de privacidade: `https://oliveirapedrojoao.github.io/Meseu-App/privacidade.html`.
- **Informações para revisão**: o teu nome, telefone e email (obrigatórios); conta de demonstração
  `demo@humancode.app` / `humancode`; notas em `fastlane/metadata/review_information/notes.txt`
  (em inglês, explicam a execução de código local — diretriz 2.5.2 — e como apagar a conta).
- **Novidades desta versão**: o campo não aparece na primeira versão; usa `release_notes.txt` nas seguintes.
- **Conformidade de exportação**: já declarada no `Info.plist` (`ITSAppUsesNonExemptEncryption = NO`).
- Preço: gratuito; disponibilidade: todos os países (ou os que preferires).

### 3.4 Submeter

No App Store Connect, escolhe a compilação que chegou ao TestFlight, testa-a num iPhone/iPad
(TestFlight), e carrega em **Adicionar para revisão → Submeter**.

## 4. Atualizações

1. Altera `version` em `package.json` (ex.: `2.2.1`), em `CITATION.cff` e `MARKETING_VERSION` em
   `ios/App/App.xcodeproj/project.pbxproj` (`npm test` confirma que são iguais), e escreve a novidade em
   `fastlane/metadata/android/pt-PT/changelogs/default.txt` e `fastlane/metadata/pt-PT/release_notes.txt`.
2. Cria a tag (`v2.2.1`) → o workflow compila, assina e envia para os testes
   internos (Google Play) e para o TestFlight.
3. Promove a versão para produção em cada consola.

## 5. Desenvolver e testar localmente

Requer Node.js 24 (a linha de comandos do Capacitor exige-o), Android Studio (Android) e, para iOS,
um Mac com Xcode.

```bash
npm ci
npm run cap:android        # compila a app web, sincroniza e abre o Android Studio
npm run cap:ios            # o mesmo para o Xcode (macOS)
npm run test:e2e           # percorre a app e resolve as 107 lições (depois de npm run build:app)
npm run store:screenshots  # volta a gerar as capturas das lojas (depois de npm run build:app)
node scripts/store-render-assets.cjs && npm run store:assets   # volta a gerar ícones e ecrã inicial
```

Para assinar localmente o Android, cria `android/keystore.properties` (excluído do Git):

```properties
storeFile=/caminho/para/humancode-upload.jks
storePassword=...
keyAlias=humancode
keyPassword=...
```

e corre `cd android && ./gradlew bundleRelease`.

## 6. Pontos de atenção na revisão

- **Google Play, API de destino**: a app aponta para a API 37; desde 31 de agosto de 2026 é exigida a 36
  ([Google](https://developer.android.com/google/play/requirements/target-sdk)). A verificação do AAB falha se
  este valor descer.
- **Google Play, registo do nome do pacote**: é obrigatório e costuma ser automático; confirma o estado na
  página inicial da Play Console ([Google](https://developer.android.com/developer-verification/guides/google-play-console)).
- **Apple 4.2 (funcionalidade mínima)**: a app não é um atalho para um site — funciona sem rede,
  executa código no dispositivo, tem um percurso de lições, revisão espaçada, lembretes e certificados.
- **Marcas de terceiros**: os textos, a personagem (Glifo) e o aspeto são próprios da HumanCode. Não
  refiras outras apps de aprendizagem nos textos ou palavras-chave das lojas: ambas o proíbem.
- **Apple 2.5.2 (código executável)**: o código que a pessoa escreve corre localmente, para fins de
  ensino; nenhum código é descarregado (os interpretadores vão dentro da app). Está explicado nas
  notas para o revisor.
- **Apple 5.1.1(v) (apagar conta)**: Perfil → Apagar conta.
- **Google Play — contas pessoais novas**: teste fechado obrigatório (12 testadores, 14 dias).
