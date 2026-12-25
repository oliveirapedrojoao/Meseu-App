# Licença dos conteúdos pedagógicos

O **código** do HumanCode está licenciado sob a [licença MIT](LICENSE).

Os **conteúdos pedagógicos** — cursos, lições, exercícios, projetos e desafios em
[`content/`](content/) — e os **conjuntos de dados de exemplo** em
[`public/dados/`](public/dados/) estão licenciados sob a
[Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.pt).

Podes copiar, adaptar e redistribuir estes materiais, incluindo para fins comerciais, desde que:

- **atribuas** a autoria ("HumanCode — Programming for the Human Sciences") com uma ligação a este
  repositório e indiques se fizeste alterações;
- **partilhes** as adaptações sob a mesma licença.

## Dados de exemplo

Todos os dados em `public/dados/` são **fictícios**: inquiridos, entrevistas, discursos, pessoas,
cartas e objetos foram inventados para fins pedagógicos. Qualquer semelhança com pessoas reais é
coincidência. Os dados são gerados por `scripts/gerar_dados.py` e `scripts/gerar_dados_dh.py`.

## Bibliotecas de terceiros

A aplicação usa bibliotecas com licenças próprias (por exemplo Pyodide — MPL 2.0; sql.js — MIT;
@xmldom/xmldom — MIT; xpath — MIT; Sval — MIT; CodeMirror — MIT; React — MIT). A lista completa está
em `package.json` e as respetivas licenças em `node_modules/` após `npm install`.
