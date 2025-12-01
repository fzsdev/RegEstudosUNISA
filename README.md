# Sistema de Registro de Tempo de Estudos

Pequeno sistema web para registrar horas de estudo por matéria, usando HTML/CSS/JavaScript e armazenamento em localStorage.

Arquivos:

- `index.html` - interface principal
- `css/style.css` - estilos (moved to `css/`)
- `js/script.js` - lógica e persistência via localStorage (moved to `js/`)
- `unisa-logo.png` - logo usada no cabeçalho
- `assets/` - pasta sugerida para recursos (ainda vazia aqui; você pode mover `unisa-logo.png` para `assets/unisa-logo.png` se preferir)

## Como executar localmente

1. Abra a pasta do projeto no seu navegador (arraste `index.html` para o navegador ou rode um servidor local simples).
2. Preencha o formulário e clique em "Registrar". Os dados ficam salvos no LocalStorage do navegador.

Comandos úteis (terminal, zsh):

python3 -m http.server 8000

Depois abra no navegador: <http://localhost:8000>

Observações:

- O projeto agora inclui uma grade de matérias do curso e um botão de alternância de tema (Modo escuro). A preferência do tema é salva no localStorage e aplicada automaticamente.
- Estrutura de pastas atualizada para deployment web tradicional: `css/`, `js/`, imagem em `unisa-logo.png`.
- Estrutura de pastas atualizada para deployment web tradicional: `css/`, `js/`, `assets/` (sugerido para imagens e recursos estáticos).

Mover a imagem `unisa-logo.png` para `assets/` (opcional, recomendado):

```bash
mv unisa-logo.png assets/unisa-logo.png
```

Se você rodar o comando acima, a referência em `index.html` já foi atualizada para `assets/unisa-logo.png`.

Links simulados de repositório GitHub:

- Repositório: <https://github.com/usuario-simulado/registro-tempo-estudos>
- Página do projeto: <https://usuario-simulado.github.io/registro-tempo-estudos>

Licença: uso educacional
