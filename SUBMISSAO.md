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
| Capturas: telemóvel e tablet Android, iPhone 6,9" e iPad 13" | `fastlane/metadata/android/pt-PT/images/`, `fastlane/screenshots/pt-PT/` |
| Ícone 512 × 512 e gráfico de destaque 1024 × 500 (Google Play) | `fastlane/metadata/android/pt-PT/images/` |
| Política de privacidade e página de suporte | `public/privacidade.html`, `public/suporte.html` (publicadas no GitHub Pages) |
| Apagar conta ou perfil de convidado dentro da app (exigido pela Apple) | Perfil → Apagar conta |
| Entrar sem registo, para quem usa e para quem revê | botão «Começar agora» |
| Lembrete diário opcional (notificação local, desligada por omissão) | Perfil → Lembrete diário |
| Manifesto de privacidade iOS, declaração de encriptação | `ios/App/App/PrivacyInfo.xcprivacy`, `Info.plist` |
| Compilação, assinatura e envio automáticos | `.github/workflows/apps-moveis.yml` |
| Envio de textos e capturas | `fastlane/Fastfile` |

> **Antes de submeter:** junta este ramo ao `main`, para que a
> [política de privacidade](https://oliveirapedrojoao.github.io/Meseu-App/privacidade.html) e a
> [página de suporte](https://oliveirapedrojoao.github.io/Meseu-App/suporte.html) fiquem online:
> as lojas verificam esses endereços.

> **O identificador da app é definitivo** depois do primeiro envio. Se quiseres outro (por exemplo,
> com um domínio teu), muda-o agora em `capacitor.config.json`, `android/app/build.gradle`
> (`namespace` e `applicationId`), no Xcode (*Bundle Identifier*), em `fastlane/Appfile` e no
> workflow, e corre `npx cap sync`.

---

## 1. Contas de programador (só tu podes criar)

- **Google Play Console** — <https://play.google.com/console/signup> · taxa única de 25 USD ·
  verificação de identidade. Contas pessoais novas têm de fazer um **teste fechado com pelo menos
  12 testadores durante 14 dias** antes de poderem publicar em produção.
- **Apple Developer Program** — <https://developer.apple.com/programs/enroll/> · 99 USD/ano.

## 2. Google Play

### 2.1 Chave de carregamento (uma vez)

```bash
keytool -genkeypair -v -keystore humancode-upload.jks -alias humancode \
  -keyalg RSA -keysize 2048 -validity 10000
```

Guarda o ficheiro `.jks` e as palavras-passe num gestor de palavras-passe. **Nunca** os ponhas no Git
(o `.gitignore` já os exclui). A Google Play guarda a chave de assinatura final (*Play App Signing*);
esta é só a chave de carregamento.

### 2.2 Segredos no GitHub

Em *Settings → Secrets and variables → Actions → New repository secret*:

| Segredo | Valor |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | resultado de `base64 -w0 humancode-upload.jks` (macOS: `base64 -i humancode-upload.jks`) |
| `ANDROID_KEYSTORE_PASSWORD` | palavra-passe do keystore |
| `ANDROID_KEY_ALIAS` | `humancode` |
| `ANDROID_KEY_PASSWORD` | palavra-passe da chave |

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
7. **Público-alvo**: 18 anos ou mais (a app destina-se ao ensino superior; não é dirigida a crianças).
8. **Segurança dos dados**:
   - "A app recolhe ou partilha algum dos tipos de dados de utilizador necessários?" → **Não**
     (os dados ficam apenas no dispositivo; o que é tratado só no dispositivo não conta como recolha).
   - Encriptação em trânsito: não se aplica (não há transmissão).
   - Os utilizadores podem pedir que os dados sejam eliminados → sim, na app (Perfil → Apagar conta).
9. **App governamental / financeira / saúde**: não.
10. **Permissões**: a app pede apenas `POST_NOTIFICATIONS` (quando a pessoa liga o lembrete). Não usa
    alarmes exatos, por isso não há declaração a preencher.

### 2.4 Primeiro carregamento (manual)

A Google só aceita envios automáticos depois do primeiro AAB carregado à mão:

1. Cria uma tag e envia-a: `git tag v2.2.0 && git push origin v2.2.0` (ou corre o workflow
   *Apps móveis* manualmente). O AAB assinado fica nos *Artifacts* da execução.
2. Na Play Console: *Testes → Testes internos → Criar versão* → carrega o AAB → notas da versão de
   `changelogs/default.txt`.
3. Depois, passa a **Teste fechado** (12 testadores, 14 dias, se a conta for pessoal) e pede o acesso
   à produção.

### 2.5 Envios automáticos (opcional, depois do 1.º)

1. Play Console → *Configuração → Acesso à API* → cria uma conta de serviço no Google Cloud com a
   função *Release manager* (ou permissões de lançamento para esta app).
2. Guarda o JSON da conta de serviço no segredo `PLAY_SERVICE_ACCOUNT_JSON`.
3. Cada tag `v*` passa a enviar o AAB para os testes internos.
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
- **Classificação etária**: responde "nenhum" a todos os temas → **4+**.
- **Privacidade da app** → "Não recolhemos dados desta app" (*Data Not Collected*).
  Política de privacidade: `https://oliveirapedrojoao.github.io/Meseu-App/privacidade.html`.
- **Informações para revisão**: o teu nome, telefone e email (obrigatórios); conta de demonstração
  `demo@humancode.app` / `humancode`; notas em `fastlane/metadata/review_information/notes.txt`
  (em inglês, explicam a execução de código local — diretriz 2.5.2 — e como apagar a conta).
- **Conformidade de exportação**: já declarada no `Info.plist` (`ITSAppUsesNonExemptEncryption = NO`).
- Preço: gratuito; disponibilidade: todos os países (ou os que preferires).

### 3.4 Submeter

No App Store Connect, escolhe a compilação que chegou ao TestFlight, testa-a num iPhone/iPad
(TestFlight), e carrega em **Adicionar para revisão → Submeter**.

## 4. Atualizações

1. Altera `version` em `package.json` (ex.: `2.0.1`) e `MARKETING_VERSION` em
   `ios/App/App.xcodeproj/project.pbxproj`, e escreve a novidade em
   `fastlane/metadata/android/pt-PT/changelogs/default.txt` e `fastlane/metadata/pt-PT/release_notes.txt`.
2. `git tag v2.0.1 && git push origin v2.0.1` → o workflow compila, assina e envia para os testes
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

- **Apple 4.2 (funcionalidade mínima)**: a app não é um atalho para um site — funciona sem rede,
  executa código no dispositivo, tem um percurso de lições, revisão espaçada, lembretes e certificados.
- **Marcas de terceiros**: os textos, a personagem (Glifo) e o aspeto são próprios da HumanCode. Não
  refiras outras apps de aprendizagem nos textos ou palavras-chave das lojas: ambas o proíbem.
- **Apple 2.5.2 (código executável)**: o código que a pessoa escreve corre localmente, para fins de
  ensino; nenhum código é descarregado (os interpretadores vão dentro da app). Está explicado nas
  notas para o revisor.
- **Apple 5.1.1(v) (apagar conta)**: Perfil → Apagar conta.
- **Google Play — contas pessoais novas**: teste fechado obrigatório (12 testadores, 14 dias).
