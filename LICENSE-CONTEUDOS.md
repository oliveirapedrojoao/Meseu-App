# Licença dos conteúdos pedagógicos

O **código** do HumanCode está licenciado sob a [licença MIT](LICENSE).

Os **conteúdos pedagógicos** — cursos, lições, aprofundamentos, exercícios, projetos e desafios em
[`content/`](content/) — e os **conjuntos de dados de exemplo** em
[`public/dados/`](public/dados/) estão licenciados sob a
[Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.pt).

Podes copiar, adaptar e redistribuir estes materiais, incluindo para fins comerciais, desde que:

- **atribuas** a autoria ("HumanCode — Programming for the Human Sciences") com uma ligação a este
  repositório e indiques se fizeste alterações;
- **partilhes** as adaptações sob a mesma licença.

## Créditos

Os cursos 14 a 17 (recolha, preparação, redes e modelos) seguem a organização e os temas de
[*Introduction to Computational Social Science methods with Python*](https://github.com/gesiscss/css_methods_python),
de Haiko Lietz, N. Gizem Bacaksizlar Turbic, Pouria Mirelmi, Olga Zagovora e Nicolò Gozzi (GESIS –
Leibniz Institute for the Social Sciences, projeto Social ComQuant), publicado com a licença
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt). **Foram feitas alterações:** os
textos, o código, os exercícios e os dados do HumanCode são originais e em português. Os autores do
curso do GESIS não participaram nesta versão nem a aprovaram.

As obras citadas na área *Aprofundar* são dos respetivos autores e não são reproduzidas aqui. Os
resumos e as interpretações são do HumanCode, e os eventuais erros também.

## Dados de exemplo

Todos os dados em `public/dados/` são **fictícios**: inquiridos, entrevistas, discursos, pessoas,
cartas e objetos foram inventados para fins pedagógicos. Qualquer semelhança com pessoas reais é
coincidência. Os dados são gerados pelos programas `scripts/gerar_dados*.py`.

## Bibliotecas de terceiros

A aplicação usa bibliotecas com licenças próprias (por exemplo Pyodide — MPL 2.0; NumPy,
pandas e NetworkX — BSD; Beautiful Soup — MIT; sql.js — MIT;
@xmldom/xmldom — MIT; xpath — MIT; Sval — MIT; CodeMirror — MIT; React — MIT). A lista completa está
em `package.json` e as respetivas licenças em `node_modules/` após `npm install`.
