# Registro de Tempo de Estudos

Este projeto é uma aplicação web simples para registrar e visualizar o tempo dedicado aos estudos por matéria. Foi desenvolvida como uma ferramenta pedagógica e como um artefato de portfólio — útil para estudantes acompanharem seu progresso e para professores visualizarem a rotina de estudos.

O que a aplicação faz (descrição detalhada):

- Registra sessões de estudo: o usuário informa a matéria, a data e a duração (em minutos ou horas) e salva cada sessão como um registro independente.
- Persiste localmente: todos os registros são salvos no navegador usando LocalStorage, permitindo que os dados permaneçam entre sessões sem precisar de servidor.
- Lista e organiza registros: a interface exibe os registros em ordem, com opções para excluir entradas individuais ou limpar todos os registros.
- Soma total por sessão: o cabeçalho mostra o total acumulado de tempo estudado (soma das durações), oferecendo um panorama rápido do esforço.
- Filtro/seleção por matéria (UX): a lista de matérias vem preenchida com as disciplinas do curso, facilitando a seleção; o usuário também pode inserir matérias personalizadas dependendo da versão.
- Tema escuro e responsividade: a interface conta com alternância de tema (claro/escuro) que é persistida, além de um layout responsivo que funciona bem em desktop e mobile.

Por que isto representa algo relevante:

- Ferramenta pedagógica: transforma comportamento de estudo em dados concretos, permitindo reflexão e ajuste de hábitos.
- Simplicidade orientada ao usuário: sem cadastro, login ou servidor — ideal para uso rápido em contexto educacional ou pessoal.
- Exemplo técnico claro: demonstra boas práticas para uma SPA estática (HTML/CSS/JS), com armazenamento local, separação de responsabilidades e deploy via GitHub Pages.

Decisões técnicas principais (visão rápida):

- Front-end: HTML5 + CSS3 (variáveis, media queries) e JavaScript vanilla para lógica e DOM.
- Persistência: LocalStorage com chaves previstas para registros e preferência de tema.
- Deploy: hospedagem estática via GitHub Pages (site público do projeto disponível).

Onde encontrar os arquivos mais importantes:

- `index.html` — estrutura e marcação da interface
- `css/style.css` — estilos principais (tema, layout)
- `js/script.js` — lógica: adicionar/excluir registros, renderizar lista, persistir em LocalStorage, salvar tema

Demo pública:

<https://fzsdev.github.io/RegEstudosUNISA/>

Desenvolvido por: [Camila S.](https://github.com/c-camila) e [Felipe Z.](https://github.com/fzsdev)
