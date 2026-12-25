# Política de Segurança

## Versões suportadas

O HumanCode está em desenvolvimento ativo (versão 0.x). Só a versão mais recente do ramo
principal recebe correções de segurança.

## Como reportar uma vulnerabilidade

**Não abras uma *issue* pública.** Usa o relatório privado do GitHub:

1. vai ao separador **Security** do repositório;
2. escolhe **Report a vulnerability**;
3. descreve o problema, os passos para o reproduzir e o impacto que antecipas.

Procuramos responder em 7 dias e manter-te a par da correção. Pedimos que não divulgues o problema
publicamente até existir uma correção.

## Modelo de segurança

Vale a pena conhecê-lo antes de reportar:

- **Execução de código do aluno:** todo o código (Python, SQL, XML/TEI, XPath, JavaScript) corre
  **no navegador do próprio utilizador**, dentro de Web Workers, nunca no servidor.
  - Python: Pyodide (WebAssembly), com `input()` desativado e um limite de 10 s por execução
    (o worker é terminado e recriado quando o limite é ultrapassado).
  - JavaScript: interpretador Sval, sem `eval`, com `fetch`, `XMLHttpRequest`, `WebSocket`,
    `importScripts` e `postMessage` bloqueados.
  - SQL: SQLite em WebAssembly sobre uma cópia nova da base de dados a cada execução.
  - O HTML gerado pelo aluno é mostrado num `iframe` com `sandbox` vazio (sem scripts).
- **Servidor:** palavras-passe com scrypt; sessão num cookie `httpOnly` (e `Secure` em produção);
  validação dos pedidos à API.
- **Tutor de IA:** a chave da API Anthropic fica só no servidor (variável de ambiente), nunca no
  cliente. O tutor recebe o contexto da página (código, erro, enunciado).
- **Versão estática (`docs/`):** não tem servidor; contas e progresso ficam no `localStorage` do
  navegador e servem apenas para demonstração.

São especialmente relevantes relatórios sobre: fuga do isolamento dos workers ou do interpretador
de JavaScript, XSS na interface, acesso a dados de outros utilizadores, ou exposição de
credenciais.

Nunca coloques chaves, palavras-passe ou dados pessoais em *issues*, *commits* ou ficheiros do
repositório. O ficheiro `.env` está no `.gitignore`; usa `.env.example` como modelo.
