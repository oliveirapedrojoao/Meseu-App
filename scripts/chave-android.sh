#!/usr/bin/env bash
# Cria a chave de carregamento da Google Play e prepara os quatro segredos do GitHub Actions.
# Uso: bash scripts/chave-android.sh [pasta]     (por omissão: ~/humancode-chave)
# Só precisa do OpenSSL, que já vem no macOS, no Linux e no Git Bash (Windows).
set -euo pipefail
umask 077
export MSYS_NO_PATHCONV=1 # no Git Bash, "/CN=…" não é um caminho

pasta="${1:-$HOME/humancode-chave}"
chave="$pasta/humancode-upload.jks"
segredos="$pasta/segredos-github.txt"

repo="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$pasta"
if [ -e "$repo/capacitor.config.json" ]; then
  case "$(cd "$pasta" && pwd)/" in
    "$repo"/*) echo "Escolhe uma pasta fora do repositório: a chave nunca pode ir para o Git." >&2; exit 1 ;;
  esac
fi
if [ -e "$chave" ]; then
  echo "Já existe uma chave em $chave. Não a substituo: as atualizações da app dependem dela." >&2
  exit 1
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
senha="$(openssl rand -hex 16)"
openssl req -x509 -newkey rsa:4096 -sha256 -days 10950 -nodes -subj "/CN=HumanCode" \
  -keyout "$tmp/chave.pem" -out "$tmp/cert.pem" 2>/dev/null
SENHA="$senha" openssl pkcs12 -export -name humancode -inkey "$tmp/chave.pem" -in "$tmp/cert.pem" \
  -out "$chave" -passout env:SENHA

cat > "$segredos" <<TXT
Segredos do GitHub: Settings > Secrets and variables > Actions > New repository secret.
Cria um segredo por cada nome e cola a linha que está por baixo.

ANDROID_KEYSTORE_PASSWORD
$senha

ANDROID_KEY_ALIAS
humancode

ANDROID_KEY_PASSWORD
$senha

ANDROID_KEYSTORE_BASE64
$(openssl base64 -A -in "$chave")
TXT

echo "Chave criada:      $chave"
echo "Segredos a copiar: $segredos"
echo "Guarda os dois ficheiros num gestor de palavras-passe. Quem os tiver pode assinar a tua app."
